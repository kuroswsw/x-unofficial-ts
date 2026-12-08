# x-unofficial-ts

X (旧Twitter) Android アプリの通信を解析して作った、**非公式** TypeScript クライアントです。
LINE 向けの CHRLINE のように、アプリと同じ API（`api.x.com` の REST v1.1 / v2 と GraphQL）を直接叩きます。

> ⚠️ **注意**
> - X 社とは無関係の非公式ライブラリです。API は予告なく変わります。
> - 自動化は X の利用規約に抵触し、アカウントが凍結される可能性があります。自己責任で、自分のアカウントにだけ使ってください。
> - スパム・大量アカウント運用・スクレイピングには使わないでください。

## 何を解析したか

対象: `com.twitter.android` 12.48.0-prod.01 (312480001)

| 項目 | 内容 |
| --- | --- |
| ベース URL | `https://api.x.com/` |
| GraphQL | `POST /graphql` — アプリには GraphQL 文書が平文で約590件埋め込まれている（query 344 / mutation 246） |
| ログイン | `POST /1.1/onboarding/task.json?flow_name=login`（サブタスク型の汎用フロー） |
| ゲスト | `POST /1.1/guest/activate.json` → `X-Guest-Token` |
| 認証 | ログイン後は OAuth 1.0a（`oauth_token` / `oauth_token_secret`） |
| 主なヘッダー | `X-Twitter-Client`, `X-Twitter-Client-Version`, `X-Twitter-Client-DeviceID`, `X-Client-UUID`, `X-Twitter-API-Version`, `X-Twitter-Active-User`, `Timezone`, `kdt` |

## このリポジトリに含めないもの

- **X 社の秘密情報**（アプリの bearer token、consumer key/secret）。自分で用意して `app` に渡してください。
- **X 社の GraphQL 文書**。下記の `x-extract-operations` で、手元のアプリから自分で抽出します（`operations.json` は gitignore 済み）。
- **bot 判定の回避**。ログイン中に `AppAttestationSubtask`（端末証明 / `X-Attest-*`）、`JsInstrumentationSubtask`、`EnterRecaptchaSubtask`、Arkose などが返ってきた場合は `LoginChallengeError` を投げて止まります。その場合は公式アプリかブラウザでログインしてください。

## 使い方

```bash
npm install
npm run build
# 自分の X アプリ (.apk / .xapk) から GraphQL 文書を抽出
node dist/cli/extract-operations.js path/to/x.xapk operations.json
```

```ts
import { XClient, LoginChallengeError } from 'x-unofficial-ts';

const x = new XClient({
  app: {
    bearerToken: process.env.X_BEARER!,
    consumerKey: process.env.X_CONSUMER_KEY!,
    consumerSecret: process.env.X_CONSUMER_SECRET!,
  },
  operations: 'operations.json',
});

try {
  await x.login({
    identifier: 'your_screen_name',
    password: process.env.X_PASSWORD!,
    twoFactorCode: () => prompt('2FA code: ')!,
  });
  x.saveSession('session.json'); // 秘密情報。コミットしないこと
} catch (e) {
  if (e instanceof LoginChallengeError) console.error('公式アプリでログインしてください:', e.subtaskType);
  throw e;
}

await x.tweet('hello from x-unofficial-ts');
const home = await x.homeTimeline(20);

// 抽出済みの任意のオペレーションを名前で呼べる
await x.graphql('BookmarkAddMutation', { tweet_id: '1234567890' });
```

保存したセッションの再利用:

```ts
const x = new XClient({ app, operations: 'operations.json', session: XClient.loadSession('session.json') });
```

### 用意したメソッド

| メソッド | GraphQL オペレーション |
| --- | --- |
| `tweet(text, {replyTo, quoteUrl, mediaIds})` | `CreatePost` |
| `deleteTweet` | `DeletePostMutation` |
| `like` / `unlike` | `FavoriteMutation` / `UnfavoriteMutation` |
| `retweet` / `unretweet` | `CreateRepostMutation` / `DeleteRepostMutation` |
| `bookmark` / `unbookmark` | `BookmarkAddMutation` / `BookmarkRemoveMutation` |
| `getTweets(ids)` | `GetPostsByIds` |
| `conversation(id)` | `ConversationTimeline` |
| `getUsersByIds` / `getUsersByScreenNames` | `GetUsersByIds` / `GetUsersByScreenNameForXChat` |
| `follow` / `unfollow` | `FollowUser` / `UnfollowUser` |
| `userTweets(userId)` | `UserWithProfileTweetsQueryV2` |
| `userLikes(userId?)` ※ | `UserProfileFavoritesTimelineQuery` |
| `userReposts(userId)` | `UserProfileRepostsTimelineQuery` |
| `friendsFollowing(userId)` | `GetFriendsFollowingTimeline` |
| `likers(id)` ※ / `reposters(id)` | `FavouritersTimelineQuery` / `RepostersTimelineQuery` |
| `editHistory(id)` | `EditHistoryTimeline` |
| `dislike` / `undoDislike` | `DislikePost` / `UndoDislikePost` |
| `homeTimeline` / `latestTimeline` | `HomeTimeline` / `HomeTimelineLatest` |
| `search(q, {type})` | `SearchTimelineQuery` |
| `notifications` | `NotificationTimelineQuery` |

※ X は 2024年6月にいいねを非公開化しています。`userLikes` は自分のID、`likers` は自分の投稿でしか結果が返らない可能性が高いです（未検証）。

それ以外は `x.graphql(name, variables)` と `x.rest(path, opts)` で呼べます。

## Web 版（ブラウザのログイン状態を使う）

Android 版のログインは公式アプリの認証情報が必要なため、実用上はこちらを使います。パスワードはライブラリを通りません。

1. 普段のブラウザで x.com に**手動で**ログインし、F12 → Network タブを開いた状態で、ホーム・プロフィール・いいね欄・検索などを開く
2. Network タブで「Export HAR (with sensitive data)」を選び、`x.com.har` として保存
3. 取り込む（`web-session.json` と `web-operations.json` ができる。どちらも gitignore 済み）

```bash
node dist/cli/web.js import-har x.com.har   # 取り込んだら HAR は削除する
node dist/cli/web.js check                  # 読み取り専用の動作確認
```

```ts
import { XWebClient } from 'x-unofficial-ts';
const x = new XWebClient({ session: 'web-session.json', operations: 'web-operations.json' });
await x.userByScreenName('X');
```

- HAR に記録されたリクエストの URL・メソッド・パラメータ構成をそのまま再現します。x.com のクライアントが変わっても、HAR を取り直せば追従できます。
- `x-client-transaction-id`（リクエストごとの bot 判定ヘッダー）は HAR から記録しません。各リクエストごとに新しいランダム値を生成して付与します。Web 版は実際のブラウザと同じ形式（70 バイトのランダムバイト列の base64）を生成します（Android 版クライアントは UUID）。
- `capture`（自動操作の Edge を開く方式）も残していますが、自動操作ブラウザからのログインは X に一時制限されることがあります。

### 複数アカウント・VPS 用ブラウザログイン（`tmp-login-browser.mjs`）

実ブラウザ（Edge / Chromium）でログインしてセッションを取得するスクリプトです。セッションは**アカウントごとに `web-session-<name>.json`** で保存され、`sessions.json` に全アカウントのインデックス（ファイル名・ログイン日時・userId）が記録されます。

- **自動入力モード**（ローカル推奨）: `X_ID` / `X_PASSWORD` を渡すとスクリプトがログインを代行します（`X_2FA` で 2FA 対応）。
- **リモートモード**（ヘッドレス VPS 向け）: `X_REMOTE=1 node tmp-login-browser.mjs` で起動すると URL を表示します。それをスマホやラップトップで開くと、VPS 上のブラウザのライブスクリーンショットが表示され、タップでクリック・テキストボックスで入力してログインできます（最大10分待機、`auth_token` 取得で自動保存・終了）。
- アカウント名（セッションファイルの `<name>`）は `X_NAME`、無い場合は `X_ID`、それも無い場合は twid から `u<userId>`。リモートモードでは `X_NAME` を渡すことを推奨します。
- VPS では `X_BROWSER=/usr/bin/chromium` でブラウザを指定します。`X_PORT`（デフォルト 8377）・`X_HOST`（表示するアクセス URL、例: タンネル URL）で調整できます。

取得したセッションを使う:

```bash
X_ACCOUNT=stderr_log node dist/cli/web.js check   # web-session-stderr_log.json を使う
```

```ts
const x = new XWebClient({ session: 'web-session-stderr_log.json', operations: 'web-operations.json' });
```

`XWebClient` の `relogin` フック（344 自動再ログイン）からこのスクリプトを起動すれば、セッション切れもアカウントごとに自動復旧します。

### 実サーバーでの確認結果（Web 版、2026-12-05）

| メソッド | 結果 |
| --- | --- |
| `me`（Viewer）/ `userByScreenName` / `userTweets` / `homeTimeline` / `latestTimeline` / `following` / `bookmarks` | ✓ |
| `userLikes`（自分） | ✓ |
| `userLikes`（他人） | ✓ ただし中身は空（いいね非公開化のため） |
| `search` | ✓（GET だと空の 404。Web アプリは POST で送るので、クライアントは空 404 のとき POST にリトライする） |
| `followers` | ✓（現在の Web アプリは `BlueVerifiedFollowers` を使う。古い `Followers` の queryId は空の 404。レスポンス形状は同じ） |
| `userById` | ✗ Cloudflare の 403 でブロック（2026-12-05 時点でも継続） |
| REST `/1.1/account/settings.json` | ✗ 404（Web セッションでは廃止。`me()` は Viewer に変更） |
| `like` / `unlike` | ✓ |
| `retweet` / `unretweet` | ✓（mutation の POST ボディは `features` / `fieldToggles` キーが空 `{}` でも必ず含める必要があり、欠落すると空の 404） |
| `follow` / `unfollow`（REST） | ✓ |
| `tweet` / `deleteTweet` | ✓（テスト文案は英語で投稿→削除まで確認） |

`tweet` は当初 344（1日あたりの投稿上限）→ HTTP 200 + 空の `tweet_results`（サイレント拒否）で失敗していた。原因は `x-client-transaction-id` の形式で、ブラウザは 70 バイトのランダムバイト列の base64 を送っており、UUID ではサイレント拒否されていた。base64 形式に修正して成功。

## 未検証の点

静的解析（dex の文字列テーブル）だけで作っており、実機の通信はまだキャプチャしていません。次の点は実通信で確認が必要です。

- `/graphql` に送るボディの形（現在は `{ operationName, query, variables }`。ハッシュ化された persisted query の可能性あり）
- `CreatePost` の `reply` / `media` 入力の正確なフィールド名
- ログインフローで実際に返るサブタスクの順序

PR 歓迎です。

## 開発

```bash
npm run build && npm test
```

## License

MIT
