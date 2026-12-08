// Fresh web login using a REAL browser via playwright-core.
// Logs the account in from a clean profile so we get a brand-new session
// (auth_token / ct0 / twid), then saves it per account to
// web-session-<name>.json (name = X_NAME || X_ID || u<userId>) and records
// it in the sessions.json index. Several accounts can coexist.
//
// Two modes:
//
// 1) Auto-fill (default): the script types username/password itself.
//   $env:X_ID='...'; $env:X_PASSWORD='...'
//   $env:X_2FA='123456'          # only if the account has 2FA on
//   $env:X_NAME='...'            # optional account label for the session file
//   $env:X_HEADLESS='1'          # optional, default is headed (so you can watch / help)
//   node tmp-login-browser.mjs
//
// 2) Remote (for a headless VPS): the script prints a URL; open it on your
//    phone/laptop and perform the login there — the page shows a live
//    screenshot of the VPS browser, tapping clicks, and the text box types.
//   X_REMOTE=1 node tmp-login-browser.mjs
//   $env:X_PORT='8377'           # optional, default 8377
//   $env:X_HOST='https://vps.example.com'  # optional: printed as the access URL
//   $env:X_NAME='...'            # recommended: the account label (X_ID is not known here)
//   (X_ID/X_PASSWORD not needed; the human does the typing. Reaches the
//    10-minute wait for a human, then saves the session and exits.)
//
// Both modes: X_BROWSER overrides the browser executable (VPS: X_BROWSER=/usr/bin/chromium).
// X_SESSION_BASE points at a base session file (HAR import) for the web bearer
// token; it is optional (a built-in fallback is used when it is missing).
import { chromium } from 'playwright-core';
import { writeFileSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';

const REMOTE = process.env.X_REMOTE === '1';
const ID = process.env.X_ID;
const PASSWORD = process.env.X_PASSWORD;
const TWOFA = process.env.X_2FA;
if (!REMOTE && (!ID || !PASSWORD)) { console.error('set X_ID and X_PASSWORD (or use X_REMOTE=1)'); process.exit(1); }
// Headless by default in remote mode (a VPS has no display); explicit X_HEADLESS wins.
const HEADLESS = process.env.X_HEADLESS !== undefined ? process.env.X_HEADLESS === '1' : REMOTE;

// A unique profile dir per run avoids EPERM when a previous browser instance still
// locks the old one (Windows file locking).
const PROFILE = process.env.X_PROFILE || `.x-browser-fresh-${Date.now()}`;
const EXE = process.env.X_BROWSER || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
rmSync(PROFILE, { recursive: true, force: true });

const ctx = await chromium.launchPersistentContext(PROFILE, {
  executablePath: EXE,
  headless: HEADLESS,
  viewport: { width: 1280, height: 900 },
  locale: 'en-US',
  timezoneId: 'America/Los_Angeles',
  args: ['--disable-blink-features=AutomationControlled'],
});
const page = ctx.pages()[0] || (await ctx.newPage());
page.on('dialog', async d => { console.log('dialog:', d.message().slice(0, 80)); await d.dismiss().catch(() => {}); });

// x.com answers 403 to the default headless UA ("...HeadlessChrome..."); swap in
// the regular browser UA before any navigation (verified 2026-12-09: 403 vs 200).
const ua = await page.evaluate(() => navigator.userAgent);
if (/Headless/.test(ua)) ctx.setExtraHTTPHeaders({ 'user-agent': ua.replace('HeadlessChrome', 'Chrome') });

const cookies = () => ctx.cookies('https://x.com');
const hasAuth = async () => (await cookies()).some(c => c.name === 'auth_token' && c.value);
const dump = async label => {
  const btns = await page.locator('button:visible').allTextContents().catch(() => []);
  const inputs = await page.locator('input:visible').evaluateAll(els =>
    els.map(e => `${e.type||'text'}[name=${e.name||''}][ph=${(e.placeholder||'').slice(0,20)}]`)).catch(() => []);
  console.log(`[${label}] url=${page.url()}`);
  console.log(`   buttons: ${JSON.stringify(btns.slice(0, 12))}`);
  console.log(`   inputs:  ${JSON.stringify(inputs.slice(0, 8))}`);
};

// ---- remote viewer ----------------------------------------------------------
let done = false;
let shotChain = Promise.resolve();
let lastShot = null;
const shot = () => {
  // Serialize screenshots; on failure (mid-navigation) reuse the last good one.
  const p = shotChain.then(async () => {
    try { lastShot = await page.screenshot({ type: 'png' }); } catch { /* keep lastShot */ }
    return lastShot;
  });
  shotChain = p.catch(() => {});
  return p;
};

const startViewer = async () => {
  const PORT = +(process.env.X_PORT || 8377);
  const HTML = `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>X login</title>
<style>body{background:#111;color:#eee;font-family:system-ui;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px;margin:0}
img{max-width:100%;border:1px solid #444;cursor:crosshair;border-radius:6px}
.row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
input[type=text]{width:min(420px,80vw);padding:8px;border-radius:6px;border:1px solid #555;background:#222;color:#eee}
button{padding:8px 12px;border-radius:6px;border:0;background:#2b7fff;color:#fff;font-size:14px}
#st{font-size:12px;color:#9f9;max-width:90vw;word-break:break-all;text-align:center}</style>
<img id=s alt=screen>
<div class=row><input id=t type=text placeholder="tap a field in the screen, type here, press Type"><button onclick=type_()>Type</button></div>
<div class=row><button onclick=key_('Enter')">Enter</button><button onclick=key_('Tab')">Tab</button><button onclick=key_('Backspace')>&#9003;</button><button onclick=key_('Escape')">Esc</button></div>
<div id=st>loading&#8230;</div>
<script>
const img=document.getElementById('s');
img.addEventListener('click',e=>{const r=img.getBoundingClientRect();
fetch('/click',{method:'POST',body:JSON.stringify({x:(e.clientX-r.left)*img.naturalWidth/r.width,y:(e.clientY-r.top)*img.naturalHeight/r.height})});});
async function type_(){const t=document.getElementById('t');await fetch('/type',{method:'POST',body:JSON.stringify({text:t.value})});t.value='';}
async function key_(k){await fetch('/key',{method:'POST',body:JSON.stringify({key:k})});}
document.getElementById('t').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();type_();}});
async function tick(){img.src='/shot.png?t='+Date.now();
try{const r=await fetch('/status');const s=await r.json();
document.getElementById('st').textContent=s.auth?'&#10003; logged in &#8212; saving session&#8230;':('page: '+s.url);}catch{}}
setInterval(tick,1000);tick();
</script>`;
  const readBody = req => new Promise(res => { let b = ''; req.on('data', c => (b += c)); req.on('end', () => res(b)); });
  const srv = createServer(async (req, res) => {
    try {
      if (req.method === 'GET' && req.url === '/') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(HTML); }
      if (req.method === 'GET' && req.url.startsWith('/shot.png')) {
        const buf = await shot();
        if (!buf) return res.writeHead(503), res.end();
        res.writeHead(200, { 'content-type': 'image/png', 'cache-control': 'no-store' });
        return res.end(buf);
      }
      if (req.method === 'GET' && req.url === '/status') {
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ auth: done, url: page.url() }));
      }
      if (req.method === 'POST') {
        const body = JSON.parse((await readBody(req)) || '{}');
        if (req.url === '/click') await page.mouse.click(body.x, body.y);
        else if (req.url === '/type') await page.keyboard.type(String(body.text ?? ''), { delay: 30 });
        else if (req.url === '/key') await page.keyboard.press(String(body.key ?? 'Enter'));
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end('{}');
      }
      res.writeHead(404); res.end();
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  });
  await new Promise(r => srv.listen(PORT, '0.0.0.0', r));
  const lan = Object.values(networkInterfaces()).flat().find(i => i && !i.internal && (i.family === 'IPv4' || i.family === 4))?.address;
  const host = process.env.X_HOST;
  console.log(`\n=== remote login: open one of these URLs on your device ===`);
  if (host) console.log(`  ${host}`);
  if (lan) console.log(`  http://${lan}:${PORT}`);
  console.log(`  http://127.0.0.1:${PORT}\n`);
  return srv;
};

// ---- login -------------------------------------------------------------------
console.log('=== 1. goto x.com ===');
// /i/flow/login can answer non-2xx to a guest (or redirect to the onboarding page);
// navigate there best-effort after landing on x.com.
await page.goto('https://x.com', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(REMOTE ? 2000 : 4000);
if (REMOTE) await page.goto('https://x.com/i/flow/login', { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
await page.waitForTimeout(2000);
await dump(REMOTE ? 'login-flow' : 'home');

let viewer;
if (REMOTE) viewer = await startViewer();

if (!REMOTE) {
  // Open the login modal.
  console.log('=== 2. open login ===');
  const loginBtn = page.getByRole('button', { name: /log in/i }).first();
  try {
    await loginBtn.waitFor({ timeout: 20000 });
    await loginBtn.click();
  } catch {
    console.log('no "Log in" button found; navigating to /i/flow/login');
    await page.goto('https://x.com/i/flow/login', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(3000);
  }
  await page.waitForTimeout(2500);
  await dump('login-modal');

  // Username.
  console.log('=== 3. enter username ===');
  const user = page.locator('input[autocomplete*="username"], input[name="text"][data-testid="username"]').first();
  await user.waitFor({ timeout: 20000 });
  await user.click();
  await user.fill(ID);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(3000);
  await dump('after-username');

  // Password.
  console.log('=== 4. enter password ===');
  const pass = page.locator('input[type="password"]').first();
  await pass.waitFor({ timeout: 20000 });
  await pass.fill(PASSWORD);
  const submit = page.locator('button[data-testid="LoginForm_Login_Button"]').first();
  if (await submit.count()) { await submit.click(); } else { await page.keyboard.press('Enter'); }
  await page.waitForTimeout(4000);
  await dump('after-password');

  // 2FA (if present).
  if (TWOFA) {
    console.log('=== 5. enter 2FA ===');
    const code = page.locator('input[type="text"][name="text"], input[data-testid="2faInput"], input[inputmode="numeric"]').first();
    try {
      await code.waitFor({ timeout: 8000 });
      await code.fill(TWOFA);
      const next = page.locator('button[data-testid="twoFactorSubmit"], button:has-text("Next"), button:has-text("Verify")').first();
      if (await next.count()) await next.click(); else await page.keyboard.press('Enter');
      await page.waitForTimeout(4000);
      await dump('after-2fa');
    } catch { console.log('2FA field not found (maybe no 2FA challenge)'); }
  }
}

// Poll for the session cookie (10 min in remote mode: a human is doing this).
console.log(`=== ${REMOTE ? '6' : '6'}. wait for auth_token (up to ${REMOTE ? '600s' : '120s'}) ===`);
let ok = false;
for (let i = 0; i < (REMOTE ? 200 : 40); i++) {
  if (await hasAuth()) { ok = true; break; }
  if (!REMOTE) {
    // Detect a captcha / challenge so we can tell the user.
    const body = await page.locator('body').innerText().catch(() => '');
    if (/check your browser|verify you are human|turnstile|recaptcha/i.test(body)) {
      console.log('!! possible captcha/challenge on screen — solve it in the browser window, then the script keeps waiting');
    }
  }
  await page.waitForTimeout(3000);
}
done = ok;
await dump('final');

if (!ok) {
  console.log('NO auth_token in time. Leaving browser open 30s in case you need to finish manually...');
  await page.waitForTimeout(30000);
  ok = await hasAuth();
  done = ok;
}

if (!ok) { console.log('FAILED to log in'); await ctx.close(); process.exit(1); }

// Save the fresh session per account: web-session-<name>.json
// (name = X_NAME || X_ID || u<userId> — in remote mode X_ID is unknown, so
// pass X_NAME to get a meaningful label).
const cs = await cookies();
const by = n => cs.find(c => c.name === n)?.value;
const cookieHeader = cs.map(c => `${c.name}=${c.value}`).join('; ');
const userId = /u(?:%3D|=)(\d+)/.exec(by('twid') ?? '')?.[1];
const name = process.env.X_NAME || ID || (userId ? `u${userId}` : 'unknown');
// The base file (a HAR import) carries the web app's bearer token and
// language. On a clean machine (VPS) it may be missing; the web bearer is a
// public constant from the x.com JS bundle, so fall back to it.
const DEFAULT_BASE = {
  bearerToken: 'AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA',
  language: 'ja',
};
const baseFile = process.env.X_SESSION_BASE || 'web-session.json';
const old = existsSync(baseFile) ? JSON.parse(readFileSync(baseFile, 'utf8')) : DEFAULT_BASE;
// Save the non-Headless UA: the web client sends it as `user-agent`, and x.com 403s HeadlessChrome.
const browserUA = /Headless/.test(ua) ? ua.replace('HeadlessChrome', 'Chrome') : ua;
const session = {
  ...old,
  auth_token: by('auth_token'),
  authToken: by('auth_token'),
  ct0: by('ct0'),
  twid: by('twid'),
  guest_token: by('guest_token'),
  userId,
  userAgent: browserUA,
  cookieHeader,
  loggedInAt: new Date().toISOString(),
};
const outFile = `web-session-${name}.json`;
writeFileSync(outFile, JSON.stringify(session, null, 2), { mode: 0o600 });
// Index of all saved accounts (no secrets beyond the token prefix).
const idxFile = 'sessions.json';
const idx = existsSync(idxFile) ? JSON.parse(readFileSync(idxFile, 'utf8')) : {};
idx[name] = { file: outFile, loggedInAt: session.loggedInAt, userId, auth_token: (session.auth_token || '').slice(0, 12) + '...' };
writeFileSync(idxFile, JSON.stringify(idx, null, 2));
console.log(`SAVED ${outFile} (account: ${name})`);
console.log('auth_token:', (session.auth_token || '').slice(0, 12) + '...');
console.log('ct0:', (session.ct0 || '').slice(0, 12) + '...');
console.log('twid:', session.twid);
await ctx.close();
viewer?.close();
