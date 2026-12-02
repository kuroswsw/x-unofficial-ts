import { readFileSync, writeFileSync } from 'node:fs';
import { XApiError } from './errors.js';
import { DEFAULT_DEVICE, HttpClient, newSession, type AppCredentials, type DeviceProfile, type Session } from './http.js';
import { login, type LoginParams } from './login.js';
import { getOperation, loadOperations, type OperationSet } from './operations.js';

export interface XClientOptions {
  app: AppCredentials;
  /** Operations from `x-extract-operations`, or a path to that JSON file. */
  operations: OperationSet | string;
  session?: Session;
  device?: Partial<DeviceProfile>;
  fetch?: typeof fetch;
}

export interface GraphQLResponse<T = any> {
  data?: T;
  errors?: { message: string; [k: string]: unknown }[];
}

export class XClient {
  readonly http: HttpClient;
  readonly ops: OperationSet;

  constructor(opts: XClientOptions) {
    this.ops = typeof opts.operations === 'string' ? loadOperations(opts.operations) : opts.operations;
    this.http = new HttpClient(opts.app, opts.session ?? newSession(), { ...DEFAULT_DEVICE, ...opts.device }, opts.fetch);
  }

  get session(): Session {
    return this.http.session;
  }

  // ---- session ------------------------------------------------------------

  /** Log in with ID/password through the onboarding flow. See README for limits. */
  async login(params: LoginParams): Promise<Session> {
    const r = await login(this.http, params);
    Object.assign(this.http.session, {
      userId: r.userId,
      screenName: r.screenName,
      oauthToken: r.oauthToken,
      oauthTokenSecret: r.oauthTokenSecret,
      kdt: r.knownDeviceToken ?? this.http.session.kdt,
      guestToken: undefined,
    });
    return this.session;
  }

  saveSession(file: string): void {
    writeFileSync(file, JSON.stringify(this.session, null, 2), { mode: 0o600 });
  }

  static loadSession(file: string): Session {
    return JSON.parse(readFileSync(file, 'utf8')) as Session;
  }

  // ---- low level ----------------------------------------------------------

  /** Run any extracted GraphQL operation by name. */
  async graphql<T = any>(name: string, variables: Record<string, unknown> = {}): Promise<T> {
    const op = getOperation(this.ops, name);
    const { data } = await this.http.request<GraphQLResponse<T>>('/graphql', {
      method: 'POST',
      json: { operationName: op.name, query: op.document, variables },
    });
    if (data.errors?.length && !data.data) throw new XApiError(data.errors.map(e => e.message).join('; '), 200, data);
    return data.data as T;
  }

  /** Call a REST (v1.1 / v2) endpoint. */
  rest<T = any>(path: string, opts: Parameters<HttpClient['request']>[1] = {}): Promise<T> {
    return this.http.request<T>(path, opts).then(r => r.data);
  }

  // ---- posts --------------------------------------------------------------

  tweet(text: string, opts: { replyTo?: string; quoteUrl?: string; mediaIds?: string[] } = {}) {
    return this.graphql('CreatePost', {
      post_text: text,
      ...(opts.replyTo ? { reply: { in_reply_to_tweet_id: opts.replyTo, exclude_reply_user_ids: [] } } : {}),
      ...(opts.quoteUrl ? { attachment_url: opts.quoteUrl } : {}),
      ...(opts.mediaIds?.length ? { media: { media_entities: opts.mediaIds.map(id => ({ media_id: id, tagged_users: [] })), possibly_sensitive: false } } : {}),
    });
  }
  deleteTweet(tweetId: string) {
    return this.graphql('DeletePostMutation', { tweet_id: tweetId });
  }
  like(tweetId: string) {
    return this.graphql('FavoriteMutation', { tweet_id: tweetId });
  }
  unlike(tweetId: string) {
    return this.graphql('UnfavoriteMutation', { tweet_id: tweetId });
  }
  retweet(tweetId: string) {
    return this.graphql('CreateRepostMutation', { tweet_id: tweetId });
  }
  unretweet(tweetId: string) {
    return this.graphql('DeleteRepostMutation', { tweet_id: tweetId });
  }
  bookmark(tweetId: string) {
    return this.graphql('BookmarkAddMutation', { tweet_id: tweetId });
  }
  unbookmark(tweetId: string) {
    return this.graphql('BookmarkRemoveMutation', { tweet_id: tweetId });
  }
  getTweets(ids: string[]) {
    return this.graphql('GetPostsByIds', { rest_ids: ids });
  }
  conversation(tweetId: string, cursor?: string) {
    return this.graphql('ConversationTimeline', { postId: tweetId, cursor });
  }
  /** Users who liked a post. Likes are private on X, so this likely only works for your own posts. */
  likers(tweetId: string, count = 20, cursor?: string) {
    return this.graphql('FavouritersTimelineQuery', { postId: tweetId, count, cursor });
  }
  reposters(tweetId: string, count = 20, cursor?: string) {
    return this.graphql('RepostersTimelineQuery', { postId: tweetId, count, cursor });
  }
  editHistory(tweetId: string, count = 20, cursor?: string) {
    return this.graphql('EditHistoryTimeline', { rest_id: tweetId, count, cursor });
  }
  dislike(tweetId: string) {
    return this.graphql('DislikePost', { post_id: tweetId });
  }
  undoDislike(tweetId: string) {
    return this.graphql('UndoDislikePost', { post_id: tweetId });
  }

  // ---- users --------------------------------------------------------------

  getUsersByIds(ids: string[]) {
    return this.graphql('GetUsersByIds', { ids });
  }
  getUsersByScreenNames(screenNames: string[]) {
    return this.graphql('GetUsersByScreenNameForXChat', { screen_names: screenNames });
  }
  follow(userId: string) {
    return this.graphql('FollowUser', { target_user_id: userId });
  }
  unfollow(userId: string) {
    return this.graphql('UnfollowUser', { target_user_id: userId });
  }
  userTweets(userId: string, count = 20, cursor?: string) {
    return this.graphql('UserWithProfileTweetsQueryV2', { rest_id: userId, count, cursor });
  }

  /**
   * A user's Likes tab. Defaults to the logged-in user. Likes are private on X
   * since June 2024, so other users' ids will likely return nothing.
   */
  userLikes(userId: string | undefined = this.session.userId, count = 20, cursor?: string) {
    return this.graphql('UserProfileFavoritesTimelineQuery', { rest_id: userId, count, cursor });
  }
  userReposts(userId: string, count = 20, cursor?: string) {
    return this.graphql('UserProfileRepostsTimelineQuery', { rest_id: userId, count, cursor });
  }
  /** People you follow who follow this user. */
  friendsFollowing(userId: string, count = 20, cursor?: string) {
    return this.graphql('GetFriendsFollowingTimeline', { rest_id: userId, count, cursor });
  }

  // ---- timelines ----------------------------------------------------------

  homeTimeline(count = 20, cursor?: string) {
    return this.graphql('HomeTimeline', { count, cursor });
  }
  latestTimeline(count = 20, cursor?: string) {
    return this.graphql('HomeTimelineLatest', { count, cursor });
  }
  search(query: string, opts: { type?: 'Latest' | 'Top' | 'People' | 'Media'; count?: number; cursor?: string } = {}) {
    return this.graphql('SearchTimelineQuery', {
      query,
      timeline_type: opts.type ?? 'Latest',
      query_source: 'typed_query',
      count: opts.count ?? 20,
      cursor: opts.cursor,
    });
  }
  notifications(count = 20, cursor?: string) {
    return this.graphql('NotificationTimelineQuery', { userId: this.session.userId, count, cursor });
  }
}
