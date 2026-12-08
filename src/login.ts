import { LoginChallengeError, LoginFlowError } from './errors.js';
import type { HttpClient } from './http.js';

/**
 * The Android app drives login through the generic "onboarding" task engine:
 *   POST /1.1/onboarding/task.json?flow_name=login   -> { flow_token, subtasks[] }
 *   POST /1.1/onboarding/task.json { flow_token, subtask_inputs[] } -> next subtasks
 * Each subtask object carries one payload key named after its type
 * (EnterTextSubtask -> "enter_text", EnterPasswordSubtask -> "enter_password", ...).
 */

export interface Subtask {
  subtask_id: string;
  [payloadKey: string]: unknown;
}

interface TaskResponse {
  flow_token: string;
  status?: string;
  subtasks?: Subtask[];
}

export interface LoginParams {
  /** Screen name, email or phone number. */
  identifier: string;
  password: string;
  /** Asked when X wants an additional identifier (email/phone) to confirm the account. */
  alternateIdentifier?: () => Promise<string> | string;
  /** Asked for a 2FA / one-time code. */
  twoFactorCode?: () => Promise<string> | string;
  /** Called for every subtask before it is handled. Useful for debugging. */
  onSubtask?: (s: Subtask) => void;
}

export interface LoginResult {
  userId: string;
  screenName?: string;
  oauthToken: string;
  oauthTokenSecret: string;
  knownDeviceToken?: string;
}

/** Payload keys of subtasks that verify a real device or human. Never automated. */
const CHALLENGE_KEYS = new Set([
  'js_instrumentation',
  'app_attestation',
  'enter_recaptcha',
  'arkose_challenge',
  'web_modal',
  'open_external_link',
]);

const SUBTASK_VERSIONS = {
  action_list: 2,
  alert_dialog: 1,
  check_logged_in_account: 1,
  choice_selection: 3,
  cta: 7,
  end_flow: 1,
  enter_password: 5,
  enter_text: 5,
  menu_dialog: 1,
  open_account: 2,
  open_home_timeline: 1,
};

export function payloadKey(s: Subtask): string {
  return Object.keys(s).find(k => k !== 'subtask_id' && k !== 'subtask_back_navigation') ?? '';
}

export async function login(http: HttpClient, p: LoginParams): Promise<LoginResult> {
  if (!http.session.guestToken) await http.activateGuest();

  let res = await post(http, { query: { flow_name: 'login' } }, {
    input_flow_data: { flow_context: { start_location: { location: 'splash_screen' } } },
    subtask_versions: SUBTASK_VERSIONS,
  });

  for (let step = 0; step < 30; step++) {
    const subtask = res.subtasks?.[0];
    if (!subtask) throw new LoginFlowError(`Login flow ended without an account (status=${res.status})`, res);
    p.onSubtask?.(subtask);
    const key = payloadKey(subtask);
    const id = subtask.subtask_id;

    if (CHALLENGE_KEYS.has(key)) throw new LoginChallengeError(id, key);

    if (key === 'open_account') return toResult(subtask[key] as Record<string, any>);

    let input: Record<string, unknown>;
    if (key === 'enter_text') {
      input = { enter_text: { text: await textFor(id, subtask, p), link: 'next_link' } };
    } else if (key === 'enter_password') {
      input = { enter_password: { password: p.password, link: 'next_link' } };
    } else if (key === 'check_logged_in_account') {
      input = { check_logged_in_account: { link: 'AccountDuplicationCheck_false' } };
    } else if (key === 'alert_dialog' || key === 'cta') {
      input = { [key]: { link: 'next_link' } };
    } else {
      throw new LoginFlowError(`Unhandled login subtask "${id}" (${key})`, subtask);
    }

    res = await post(http, {}, { flow_token: res.flow_token, subtask_inputs: [{ subtask_id: id, ...input }] });
  }
  throw new LoginFlowError('Login flow did not finish within 30 steps');
}

/**
 * Decide what an enter_text subtask wants from its subtask_id only. The payload's
 * prompt/help text is free-form and may mention "code" etc. on an identifier screen.
 */
export async function textFor(id: string, s: Subtask, p: LoginParams): Promise<string> {
  const hint = id.toLowerCase();
  if (/twofactor|two_factor|2fa|otp|acid|verificationcode|confirmationcode/.test(hint)) {
    if (!p.twoFactorCode) throw new LoginFlowError(`"${id}" asks for a verification code; pass twoFactorCode`, s);
    return p.twoFactorCode();
  }
  if (/alternate/.test(hint)) {
    if (!p.alternateIdentifier) throw new LoginFlowError(`"${id}" asks for your email/phone; pass alternateIdentifier`, s);
    return p.alternateIdentifier();
  }
  return p.identifier;
}

function toResult(a: Record<string, any>): LoginResult {
  const userId = a.user?.id_str ?? a.user?.id?.toString();
  if (!a.oauth_token || !a.oauth_token_secret || !userId) throw new LoginFlowError('open_account did not contain tokens', a);
  return {
    userId,
    screenName: a.user?.screen_name,
    oauthToken: a.oauth_token,
    oauthTokenSecret: a.oauth_token_secret,
    knownDeviceToken: a.known_device_token,
  };
}

async function post(http: HttpClient, opts: { query?: Record<string, string> }, json: unknown): Promise<TaskResponse> {
  const { data } = await http.request<TaskResponse>('/1.1/onboarding/task.json', { method: 'POST', auth: 'app', json, query: opts.query });
  return data;
}
