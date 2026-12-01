export class XApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body: unknown,
  ) {
    super(message);
    this.name = 'XApiError';
  }
}

/**
 * The login flow reached a step that exists to verify a real device or human
 * (app attestation, JS instrumentation, reCAPTCHA / Arkose, ...). This library
 * intentionally does not automate those. Finish the login in the official app
 * or browser instead, or pass your own session via `XClient.fromSession`.
 */
export class LoginChallengeError extends Error {
  constructor(
    readonly subtaskId: string,
    readonly subtaskType: string,
  ) {
    super(
      `Login requires "${subtaskType}" (${subtaskId}), a device/human verification step that this library does not automate.`,
    );
    this.name = 'LoginChallengeError';
  }
}

export class LoginFlowError extends Error {
  constructor(message: string, readonly response?: unknown) {
    super(message);
    this.name = 'LoginFlowError';
  }
}

export class OperationNotFoundError extends Error {
  constructor(readonly operationName: string) {
    super(
      `GraphQL operation "${operationName}" is not loaded. Run "npx x-extract-operations <your X .apk/.xapk>" and pass the result to XClient.`,
    );
    this.name = 'OperationNotFoundError';
  }
}
