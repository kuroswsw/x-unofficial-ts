# X Android 12.48.0-prod.01 API カタログ

dex の文字列テーブルから機械的に抽出した一覧です。実サーバーでの動作は未検証。GraphQL 文書の本体は含みません。

- GraphQL オペレーション: 590
- REST パス: 73
- ヘッダー: 171
- オンボーディングのサブタスク型: 66

## GraphQL query (344)

| オペレーション | ルートフィールド | 変数 |
| --- | --- | --- |
| `AboutProfileByScreenNameQuery` | `user_result_by_screen_name` | $screen_name: String! |
| `AboutProfileQuery` | `user_result_by_rest_id` | $rest_id: NumericString! |
| `AdsStatsForViewerQuery` | `viewer_v2` | $startTimestampMsec: NumericString!, $endTimestampMsec: NumericString! |
| `AllSubscribedListsTimelineQuery` | `user_by_rest_id` | $userId: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ArticleContent` | `article_result_by_rest_id` | $article_id: NumericString!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `ArticleLinkCard` | `card_by_card_uri` | $url: String! |
| `AudioCategoriesQuery` | `get_audio_categories` | $kind: AudioCategoryKind!, $limit: Int, $cursor: String |
| `AudioFeedByCategoryQuery` | `get_audio_feed_by_category` | $category_id: NumericString!, $limit: Int, $cursor: String |
| `AudioFeedQuery` | `get_audio_feed` | $feed: AudioFeedKind!, $limit: Int, $cursor: String |
| `AudioPreviewQuery` | `get_audio_preview` | $audio_id: NumericString! |
| `AudiospaceByRestId` | `audio_space_by_rest_id` | $audio_space_id: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `AudioSpaceSharings` | `audio_space_by_rest_id` | $audio_space_id: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `AudioSpacesSearch` | `search_by_raw_query` | $query: String!, $filter: AudioSpacesSearchFilterInput!, $num_results: Int, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `AudiosQuery` | `get_audios` | $ids: [NumericString!]!, $include_download: Boolean |
| `AuthenticatePeriscope` |  | — |
| `BirdwatchHomePageQuery` | `viewer_v2` | — |
| `BookingLinksQuery` | `calendar_booking_links` | — |
| `BookingLinkTimesQuery` | `calendar_booking_times` | $id: String!, $pin: String, $from_min: NumericString!, $to_min: NumericString! |
| `BookmarkCollectionTimelineQuery` | `timelineResponse` | $collectionId: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `BookmarksSearchTimelineQuery` | `search` | $query: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `BookmarksTimelineQuery` | `timelineResponse` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `BroadcastByRestId` | `broadcast_by_rest_id` | $rest_id: String! |
| `BroadcastCohostInviteQuery` | `broadcast_cohost_invite_gql` | $broadcast_id: String! |
| `BrowseSpaceTopics` | `browse_space_topics` | $seed_category_id: NumericString |
| `CalendarListEvents` | `calendar_list_events` | $from_min: NumericString, $to_min: NumericString, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `CommunitiesSearchQuery` | `communities_search_slice` | $query: String!, $count: Int, $cursor: String |
| `CommunitiesTimelineQuery` | `viewer` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false, $view_filter: TimelineViewFilterInput |
| `CommunityDetailTimelineQuery` | `community_by_rest_id` | $rest_id: NumericString!, $community_timeline_display_location: CommunityTimelineDisplayLocationInput, $ranking_mode: TimelineRankingModeInput, $view_filter: TimelineViewFilterInput, $time_filter: TimelineTimeFilterInput, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString! = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `CommunityHashtagSearchQuery` | `community_by_rest_id` | $rest_id: NumericString!, $hashtag: [String!]!, $query_string: String, $timeline_ranking_mode: TimelineRankingModeInput!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString! = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `CommunityMediaTimelineQuery` | `community_by_rest_id` | $rest_id: NumericString!, $community_timeline_display_location: CommunityTimelineDisplayLocationInput, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString! = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ConnectTabTimelineQuery` | `connect_tab_timeline` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ConversationTimeline` | `timelineResponse` | $postId: NumericString!, $cursor: String, $ranking_mode: TimelineRankingModeInput, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = true, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false, $dsp_client_context: DspClientContextInput = null |
| `CreateMediaMetadata` | `create_metadata` | $media_id: String!, $metadata: UserDefinedMetadataInput! |
| `CreatorSubsManageInfoQuery` | `user_result` | $rest_id: NumericString! |
| `CreatorSubsProductQuery` | `viewer_v2` | $creator_id: NumericString! |
| `DeviceFollowPostsTimelineQuery` | `user_result` | $userId: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $notificationTimelineType: TweetNotificationTimelineTypeInput!, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `DmAvPermissionsQuery` | `get_av_permissions` | $recipient_ids: [NumericString!]! |
| `DmSettingsQuery` | `dm_settings` | — |
| `EditHistoryTimeline` | `tweet_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ElectionBroadcastQuery` | `broadcast_by_election` | $election_rest_id: NumericString! |
| `ElectionChamberOverviewsQuery` | `election` | $election_rest_id: NumericString!, $chamber_rest_id: NumericString |
| `ElectionKeyRacesQuery` | `election` | $election_rest_id: NumericString! |
| `ElectionLiveResultsQuery` | `election_live_results` | $election_rest_id: NumericString!, $updated_since_ms: NumericString, $cursor: String, $limit: Int |
| `ElectionPollAveragesQuery` | `election_poll_averages` | $race_rest_id: NumericString!, $from_date: String |
| `ElectionRaceDetailsQuery` | `election_races` `election_polls` | $election_rest_id: NumericString!, $candidate_rest_id: NumericString!, $race_rest_id: NumericString! |
| `ElectionRaceLivePulseQuery` | `election_races` | $election_rest_id: NumericString!, $candidate_rest_id: NumericString! |
| `ElectionRaceMapQuery` | `election_races` | $election_rest_id: NumericString!, $candidate_rest_id: NumericString! |
| `ElectionRaceQuery` | `election_race` | $rest_id: NumericString! |
| `ElectionRaceReportingUnitsQuery` | `election_races` | $election_rest_id: NumericString!, $candidate_rest_id: NumericString!, $cursor: String |
| `ElectionRacesQuery` | `election_races` | $election_rest_id: NumericString!, $chamber_rest_id: NumericString, $geography_rest_id: NumericString, $level: String, $marquee_only: Boolean, $order_by: String, $cursor: String, $limit: Int |
| `ElectionsAdSlotsQuery` | `elections_ad_slots` | $election_rest_id: NumericString! |
| `ElectionsChatStateQuery` | `elections_chat_state` | $election_rest_id: NumericString! |
| `ElectionsDecisionDeskQuery` | `decision_desk_election_data` | — |
| `ElectionsElectionQuery` | `election` | $rest_id: NumericString! |
| `ElectionsHubQuery` | `elections_hub` | $country_code: String |
| `ElectionsLiveEventTimelinesQuery` | `live_event_timelines` | $event_rest_id: NumericString! |
| `ElectionsViewerBeatQuery` | `live_event_heartbeat` | $election_rest_id: NumericString! |
| `EmailNotificationSettingsQuery` | `viewer_v2` | — |
| `Explore` | `explore_page` | — |
| `ExploreCommunitiesTimelineQuery` | `viewer` | $topic_id: NumericString, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `F1FavoritesQuery` | `sports_product_f1_favorites` | — |
| `F1GridQuery` | `f1_drivers` `f1_teams` | $season_year: Int |
| `F1HomeScheduleQuery` | `sports_product_league_schedule` | — |
| `F1SeasonScheduleQuery` | `f1_season` `f1_event_schedule_v2` | $season_year: Int |
| `F1SessionHydrateQuery` | `f1_session_v2` | $rest_id: NumericString!, $include_laps: Boolean! |
| `F1SessionLapsQuery` | `f1_session_v2` | $rest_id: NumericString!, $from_lap: Int |
| `F1SessionPlaysQuery` | `f1_session_v2` | $rest_id: NumericString!, $since_sequence: NumericString, $include_plays: Boolean! |
| `F1StandingsQuery` | `f1_standings` `f1_leaders` `f1_season` | $season_year: Int |
| `FavouritersTimelineQuery` | `timeline_response` | $postId: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $enable_ranking: Boolean = false, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `FetchPopularCommunitiesByTopicQuery` | `fetch_popular_communities` | $topicId: NumericString!, $count: Int, $cursor: String |
| `FetchSelfCustodyBackupQuery` | `fetch_self_custody_backup` | — |
| `FetchUserCommunityTopicsQuery` | `fetch_user_community_topics` | — |
| `FinanceAssetData` | `finance_asset_data` | $asset_symbol: String!, $currency_code: String, $at_timestamp_ms: NumericString |
| `FinanceChartData` | `finance_chart_data` | $asset_symbol: String!, $timeframe: String!, $candle_size: String, $currency_code: String, $from_timestamp_ms: NumericString, $to_timestamp_ms: NumericString |
| `FinanceChartDataCandlesBatch` | `chart_1d_30m` `chart_1d_1h` `chart_1w_1h` `chart_1w_4h` `chart_1m_4h` `chart_1m_1d` `chart_1y_1w` `chart_1y_2w` `chart_1y_1m` `chart_all_2w` `chart_all_1m` `chart_all_1y` | $asset_symbol: String!, $currency_code: String |
| `FinanceChartDataLinesBatch` | `chart_1w` `chart_1m` `chart_1y` `chart_all` | $asset_symbol: String!, $currency_code: String |
| `FinanceSearchTags` | `finance_search_tags` | $query: String!, $page_size: Int53, $currency_code: String |
| `FinanceTradablePlatforms` | `finance_tradable_platforms` | $asset_symbol: String!, $installed_platforms: [String!]! |
| `FinishPaymentTwoFactorAuthChallenge` | `viewer_v2` | $challenge_id: String!, $login_request_id: String!, $challenge_response: String! |
| `GetAccountLabelQuery` | `user_result_by_rest_id` | $rest_id: NumericString! |
| `GetAiTrendById` | `ai_trend_by_rest_id` | $trendId: NumericString! |
| `GetAutoTranslateLanguageEnabled` | `viewer_v2` | $language: String! |
| `GetBookmarkCollectionsQuery` | `viewer` | $cursor: String = null, $count: Int = 20, $tweet_id: NumericString = null |
| `GetCardPreview` | `card_by_card_uri` | $card_uri: String! |
| `GetCardPreviewOrJetfuelFromUrlQuery` | `card_by_card_uri` `jetfuel_attachment_composer` | $url: String! |
| `GetClaims` | `viewer` | — |
| `GetCommunity` | `community_results_by_rest_id` | $community_rest_id: NumericString! |
| `GetConnectPage` | `connect_page` | $contextual_user_id: NumericString!, $address_book_permission: Boolean! |
| `GetConversationControlSettings` | `get_conversation_control_settings` | — |
| `GetConversationEntryDetailsQuery` | `get_conversation_entry_details` | $conversation_id: String! |
| `GetConversationPageQuery` | `get_conversation_page` | $conversation_id: String, $min_local_sequence_id: NumericString!, $min_conversation_key_version: NumericString!, $query_settings: XChatPageQuerySettingsInput |
| `GetConversationRecoveryDataQuery` | `get_conversation_recovery_data` | $queries: [XChatConversationKeyChangeEventsQueryInput!]!, $include_user_public_keys: Boolean! = false, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean! = false, $include_all_group_member_user_objects: Boolean! = true, $include_participants_results_for_inbox_preview: Boolean! = false |
| `GetCreatorSubscriptionsStatusQuery` | `subscriptions_by_author_id` | $author_id: NumericString! |
| `GetDangerousLinkDomainsQuery` | `get_dangerous_link_domains` | $digest: String |
| `GetDraftPosts` | `viewer_v2` | $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `GetEditablePosts` | `editable_viewer` | $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `GetEmbedMediaPreview` | `tweet_result_by_rest_id` | $rest_id: NumericString! |
| `GetExternalAppIntegrationsQuery` | `get_external_app_integrations` | — |
| `GetFaceLivenessSessionResults` | `get_face_liveness_session_results` | $session_id: String! |
| `GetFriendsFollowingTimeline` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $context: String, $cards_platform: String, $autoplay_enabled: Boolean = false, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `GetGrokComposePromptRevisions` | `grok_config` | — |
| `GetGroupJoinRequestsQuery` | `chat_by_conversation_id` | $conversation_id: String!, $cursor: XChatGetGroupJoinRequestsPageContinueCursorInput, $include_user_public_keys: Boolean = false, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean = false |
| `GetInboxPageConversationDataQuery` | `get_inbox_page_conversation_data` | $conversation_ids: [String!]!, $include_user_public_keys: Boolean!, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean! = false, $include_all_group_member_user_objects: Boolean! = true, $include_participants_results_for_inbox_preview: Boolean! = false |
| `GetInboxPageRequestQuery` | `get_inbox_page` | $continue_cursor: XChatGetInboxPageContinueCursorInput!, $query_settings: XChatPageQuerySettingsInput, $include_user_public_keys: Boolean! = false, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean! = false, $include_all_group_member_user_objects: Boolean! = false, $include_participants_results_for_inbox_preview: Boolean! = true |
| `GetInitialXChatPageQuery` | `get_initial_chat_page` | $max_local_sequence_id: NumericString, $query_settings: XChatPageQuerySettingsInput, $message_pull_version: Int, $include_user_public_keys: Boolean! = false, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean! = false, $include_all_group_member_user_objects: Boolean! = false, $include_participants_results_for_inbox_preview: Boolean! = true |
| `GetJetfuelAttachmentComposer` | `jetfuel_attachment_composer` | $view: String! |
| `GetJoinedCommunities` | `user_result_by_rest_id` | $user_id: NumericString!, $count: Int, $cursor: String = null |
| `GetMessageEventsBySequenceIdQuery` | `get_message_events_by_sequence_id` | $sequence_ids: [String!]! |
| `GetMessageEventsPageQuery` | `get_message_events_page` | $continue_cursor: XChatGetMessageEventsPageContinueCursorInput, $query_settings: XChatPageQuerySettingsInput |
| `GetMessageReadTimestampsQuery` | `get_message_read_timestamps` | $conversation_id: String!, $sequence_id: NumericString! |
| `GetMessageRequestsPageQuery` | `get_message_requests_page` | $cursor: XChatGetMessageRequestsPageContinueCursorInput!, $query_settings: XChatPageQuerySettingsInput, $inbox_type: MessageRequestTypeInput |
| `GetParodyLabelSettings` | `get_parody_label_settings` | — |
| `GetPasskeysQuery` | `user_result` | $rest_id: NumericString! |
| `GetPaymentInvitationDetails` | `get_payments_invitation_details` | — |
| `GetPaymentRecentParticipants` | `get_payments_recent_participants` | $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `GetPaymentTransferLinkDetails` | `get_transfer_link_details` | $link_id: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `GetPaymentUser` | `viewer_v2` | — |
| `GetPinnedMessagesPageQuery` | `get_pinned_messages_page` | $conversation_id: String!, $cursor: XChatGetPinnedMessagesPageContinueCursorInput |
| `GetPostById` | `tweet_result_by_rest_id` | $rest_id: NumericString!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = true, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `GetPostsByIds` | `tweet_results_by_rest_ids` | $rest_ids: [NumericString!]!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = true, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `GetProfileConnectionPage` | `user_result` | $rest_id: NumericString!, $initial_page: InitialConnectionPageInput |
| `GetProfileConnectionPageByScreenName` | `user_result` | $screen_name: String!, $initial_page: InitialConnectionPageInput |
| `GetProfileModules` | `user_result` | $rest_id: NumericString! |
| `GetPublicKeysQuery` | `user_results_by_rest_ids` | $ids: [NumericString!]!, $include_juicebox_tokens: Boolean = false |
| `GetSubscriberAssociatedGroupChatQuery` | `subscriber_associated_group_chat` | — |
| `GetSubscriberChatOverviewQuery` | `subscriber_chat_overview` | $conversation_id: String! |
| `GetTopicPage` | `topic_by_rest_id` | $rest_id: String! |
| `GetToxicReplyFilterSettings` | `viewer_v2` | — |
| `GetUnsyncedDraftPosts` | `unsynced_viewer` | $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `GetUserByScreenNameQuery` | `user_result` | $screen_name: String!, $include_profile_info: Boolean = true, $include_can_pay: Boolean = false, $include_work_experience: Boolean = true |
| `GetUserProfilesByIds` | `user_results_by_rest_ids` | $ids: [NumericString!]!, $include_profile_info: Boolean = true, $include_can_pay: Boolean = false, $include_work_experience: Boolean = true |
| `GetUserQuery` | `user_result` | $rest_id: NumericString!, $include_profile_info: Boolean = true, $include_can_pay: Boolean = false, $include_work_experience: Boolean = true |
| `GetUsersAvatarsByIds` | `user_results_by_rest_ids` | $ids: [NumericString!]! |
| `GetUsersByIds` | `user_results_by_rest_ids` | $ids: [NumericString!]!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `GetUsersByIdsForXChat` | `get_member_results` | $ids: [NumericString!]!, $include_user_public_keys: Boolean = false, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean = false, $with_social_proof: Boolean! = false |
| `GetUsersByScreenNameForXChat` | `get_member_results_by_screen_name` | $screen_names: [String!]!, $include_user_public_keys: Boolean = false, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean = false |
| `GetVerificationInfoQuery` | `user_result_by_rest_id` | $rest_id: NumericString!, $include_identity_verification_status: Boolean!, $include_identity_verified_label_hidden: Boolean!, $include_identity_verification_process_info: Boolean! |
| `GetXChatNumberCopyQuery` | `user_result_by_rest_id` | $rest_id: NumericString! |
| `GetXChatNumberQuery` | `xchat_x_number` | — |
| `GetXListById` | `list` | $rest_id: String!, $isMemberTargetUserId: NumericString! = "0", $include_list_details: Boolean = true |
| `GetXMoneyApiAccountExchangePreview` | `get_x_money_api_account_exchange_preview` | $token: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `GetXMoneyApiCheckoutSessionPreview` | `get_x_money_api_checkout_session_preview` | $token: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `GifEnumerateCategoryQuery` | `gif_enumerate_category_slice` | $category: String!, $image_format: GifImageFormatInput, $product: GifProductInput |
| `GifSearchQuery` | `gif_search_slice` | $query: String!, $image_format: GifImageFormatInput, $product: GifProductInput |
| `GrokAccountJwt` | `grok_account_jwt` | — |
| `GrokAccounts` | `grok_accounts` | $oauthToken: String |
| `GrokBotInXChatSettings` | `grok_bot_in_x_chat_settings` | — |
| `GrokHistory` | `grok_conversation_history` | $cursor: String |
| `GrokHomeQuery` | `grok_home` | — |
| `GrokMediaHistory` | `grok_media_history` | $cursor: String |
| `GroupInviteDetailsQuery` | `chat_by_conversation_id` | $conversation_id: String!, $token: String! |
| `HomeTimeline` | `timeline_response` | $count: Int53, $cursor: String, $request_context: String, $autoplay_enabled: Boolean, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $push_to_home_tweet_id: NumericString = null, $seen_tweet_ids: [NumericString!], $isMemberTargetUserId: NumericString = "0", $topic_ids: [NumericString!], $tag: String, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $display_size: DisplaySizeInput = null, $include_tombstone_pivot: Boolean! = false, $dsp_client_context: DspClientContextInput = null, $device_status: DeviceStatusInput = null |
| `HomeTimelineFilters` | `viewer_v2` | — |
| `HomeTimelineLatest` | `timeline_response` | $count: Int53, $cursor: String, $request_context: String, $autoplay_enabled: Boolean, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $seen_tweet_ids: [NumericString!], $isMemberTargetUserId: NumericString = "0", $enable_ranking: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $display_size: DisplaySizeInput = null, $include_tombstone_pivot: Boolean! = false, $dsp_client_context: DspClientContextInput = null |
| `HomeTimelineSubscriptions` | `timeline_response` | $count: Int53, $cursor: String, $request_context: String, $autoplay_enabled: Boolean, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $seen_tweet_ids: [NumericString!], $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $display_size: DisplaySizeInput = null, $include_tombstone_pivot: Boolean! = false |
| `IdentityVerificationStatusQuery` | `user_result_by_rest_id` | $rest_id: NumericString!, $verification_flow: String! |
| `ImmersiveViewerExploreMixerTimeline` | `timeline_response` | $pinned_tweet_id: NumericString = null, $include_pinned_tweet: Boolean = false, $page_name: String! = "video", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $dsp_client_context: DspClientContextInput = null, $immersive_client_metadata: ImmersiveClientMetadataInput!, $device_orientation: ImmersiveDeviceOrientationInput = null, $device_status: DeviceStatusInput = null, $raw_query: String = null, $session_page_id: Int53 = null, $cursor: String, $count: Int53, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ImmersiveViewerProfileMixerTimeline` | `timeline_response` | $pinned_tweet_id: NumericString, $cursor: String, $include_pinned_tweet: Boolean = false, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `IsPostHighlighted` | `tweet_result` | $postId: NumericString! |
| `JobSearchQuery` | `job_search` | $count: Int, $cursor: String, $searchParams: JobSearchParamsInput |
| `ListCreateRecommendedUsersTimeline` | `list` | $rest_id: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $cards_platform: String, $context: String, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ListEditRecommendedUsersTimeline` | `list` | $rest_id: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $cards_platform: String, $context: String, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ListManagementTimelineQuery` | `viewer_v2` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ListMembershipQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $cards_platform: String, $context: String, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ListMembersTimelineQuery` | `list` | $rest_id: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ListOwnershipsTimelineQuery` | `user_by_rest_id` | $userId: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ListProductSubscriptions` | `viewer` | — |
| `ListsTimelineQuery` | `list` | $rest_id: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString! = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ListSubscribersTimelineQuery` | `list` | $rest_id: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `LiveChatReactionCatalogQuery` | `live_chat_reaction_catalog_gql` | $input: LiveChatReactionCatalogGqlInput! |
| `LiveChatReportReasonsQuery` | `live_chat_report_reasons_gql` | — |
| `LiveEventPageQuery` | `live_event_by_rest_id` | $rest_id: NumericString! |
| `LocationTypeAhead` | `location_type_ahead` | $query: String |
| `MemeReply` | `meme_reply` | $memeReplyId: String! |
| `MentionSettings` | `user_result_by_rest_id` | $rest_id: NumericString! |
| `MlbAthleteProfileQuery` | `mlb_player` | $rest_id: NumericString! |
| `MlbGameHydrateQuery` | `mlb_game` | $rest_id: NumericString! |
| `MlbGameOddsQuery` | `mlb_game` | $rest_id: NumericString! |
| `MlbInjuriesQuery` | `mlb_injuries` | $team_rest_id: NumericString |
| `MlbLeadersQuery` | `mlb_leaders` | $season_year: Int, $category: String, $league: String, $limit: Int |
| `MlbLeagueScheduleQuery` | `sports_product_league_schedule` | — |
| `MlbLiveGameQuery` | `mlb_game` | $rest_id: NumericString!, $since_sequence: NumericString |
| `MlbMatchupSeasonQuery` | `away_team` `home_team` | $away_team_rest_id: NumericString!, $home_team_rest_id: NumericString!, $recent_start_ms: NumericString, $recent_end_ms: NumericString |
| `MlbPlayerHotZonesQuery` | `mlb_player` | $rest_id: NumericString! |
| `MlbPostseasonQuery` | `mlb_postseason` | — |
| `MlbScheduleQuery` | `mlb_schedule` | $start_ms: NumericString, $end_ms: NumericString, $team_rest_id: NumericString, $limit: Int, $cursor: String |
| `MlbStandingsQuery` | `mlb_standings` | $season_year: Int, $season_type: String |
| `MlbTeamRosterQuery` | `mlb_team` | $rest_id: NumericString!, $season_year: Int, $season_type: String |
| `MlbTeamsQuery` | `mlb_teams` | — |
| `ModeratedTweetTimelineQuery` | `tweet_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `NbaAthleteProfileQuery` | `nba_player` | $rest_id: NumericString! |
| `NbaGameHydrateQuery` | `nba_game` | $rest_id: NumericString! |
| `NbaGameOddsQuery` | `nba_game` | $rest_id: NumericString! |
| `NbaLeadersQuery` | `nba_leaders` | $season_year: Int, $limit: Int |
| `NbaLeagueScheduleQuery` | `sports_product_league_schedule` | — |
| `NbaLiveGameQuery` | `nba_game` | $rest_id: NumericString!, $since_sequence: NumericString |
| `NbaMatchupSeasonQuery` | `away_team` `home_team` | $away_team_rest_id: NumericString!, $home_team_rest_id: NumericString!, $season_year: Int, $recent_start_ms: NumericString, $recent_end_ms: NumericString |
| `NbaScheduleQuery` | `nba_schedule` | $start_ms: NumericString, $end_ms: NumericString, $limit: Int |
| `NbaStandingsQuery` | `nba_standings` | $season_year: Int |
| `NbaTeamsQuery` | `nba_teams` | — |
| `NcaafbGameHydrateQuery` | `ncaafb_game` | $rest_id: NumericString! |
| `NcaafbGameOddsQuery` | `ncaafb_game` | $rest_id: NumericString! |
| `NcaafbGamePollRankingsQuery` | `ncaafb_game` | $rest_id: NumericString! |
| `NcaafbLeagueScheduleQuery` | `sports_product_league_schedule` | — |
| `NcaafbLiveGameQuery` | `ncaafb_game` | $rest_id: NumericString! |
| `NcaafbScheduleQuery` | `ncaafb_schedule` | $start_time: NumericString, $end_time: NumericString |
| `NcaafbSeasonStatsQuery` | `ncaafb_season_stats` | — |
| `NcaafbStandingsQuery` | `ncaafb_standings` `ncaafb_rankings` | $withRankings: Boolean! |
| `NcaafbTeamSeasonLeadersQuery` | `ncaafb_game` | $game_rest_id: NumericString! |
| `NflAthleteProfileQuery` | `nfl_player_by_rest_id` | $rest_id: NumericString!, $prior_season_1: NumericString, $prior_season_2: NumericString, $prior_season_3: NumericString |
| `NflFollowedTeamsQuery` | `sports_product_followed_teams_v2` | — |
| `NflGameCarouselQuery` | `nfl_schedule` | $start_time: NumericString, $end_time: NumericString |
| `NflGameHydrateQuery` | `nfl_game` | $rest_id: NumericString! |
| `NflGameOddsQuery` | `nfl_game` | $rest_id: NumericString! |
| `NflGameStatsQuery` | `nfl_game` | $rest_id: NumericString! |
| `NflHubAdPostLogoQuery` | `tweet_result_by_rest_id` | $rest_id: NumericString! |
| `NflLeagueScheduleQuery` | `sports_product_league_schedule` | — |
| `NflLiveGameQuery` | `nfl_game` | $rest_id: NumericString! |
| `NflPlayPostsQuery` | `tweet_results_by_rest_ids` | $rest_ids: [NumericString!]! |
| `NflPlayVideosQuery` | `tweet_results_by_rest_ids` | $rest_ids: [NumericString!]! |
| `NflProfileRosterQuery` | `user_result` | $rest_id: NumericString! |
| `NflScheduleQuery` | `nfl_schedule` | $start_time: NumericString, $end_time: NumericString |
| `NflSeasonIdsQuery` | `first` `second` `third` | $first_start_time: NumericString, $first_end_time: NumericString, $second_start_time: NumericString, $second_end_time: NumericString, $third_start_time: NumericString, $third_end_time: NumericString |
| `NflSeasonStatsQuery` | `nfl_season_stats` | — |
| `NflStandingsQuery` | `nfl_standings` | — |
| `NflTeamSeasonLeadersQuery` | `away_team` `home_team` | $away_team_rest_id: NumericString!, $home_team_rest_id: NumericString!, $season_id: NumericString! |
| `NflTeamSeasonStatsBoardQuery` | `nfl_team_season_stats` | — |
| `NflTeamSeasonStatsQuery` | `away_team` `home_team` | $away_team_rest_id: NumericString!, $home_team_rest_id: NumericString!, $season_id: NumericString! |
| `NflTeamsQuery` | `sports_product_nfl_teams` | — |
| `NflTop100Query` | `nfl_top100` | $year: Int, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `NflTransactionPlayerQuery` | `nfl_player_by_rest_id` | $rest_id: NumericString! |
| `NflWeeklyInjuriesQuery` | `weekly_injuries` | — |
| `NhlAthleteProfileQuery` | `nhl_player` | $rest_id: NumericString! |
| `NhlGameHydrateQuery` | `nhl_game` | $rest_id: NumericString! |
| `NhlGameOddsQuery` | `nhl_game` | $rest_id: NumericString! |
| `NhlLeadersQuery` | `nhl_leaders` | $season_year: Int, $limit: Int |
| `NhlLeagueScheduleQuery` | `sports_product_league_schedule` | — |
| `NhlLiveGameQuery` | `nhl_game` | $rest_id: NumericString!, $since_sequence: NumericString |
| `NhlMatchupSeasonQuery` | `away_team` `home_team` | $away_team_rest_id: NumericString!, $home_team_rest_id: NumericString!, $season_year: Int, $recent_start_ms: NumericString, $recent_end_ms: NumericString |
| `NhlScheduleQuery` | `nhl_schedule` | $start_ms: NumericString, $end_ms: NumericString, $limit: Int |
| `NhlStandingsQuery` | `nhl_standings` | $season_year: Int |
| `NotificationDetailTimelineQuery` | `user_result` | $userId: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $notification_id: String!, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `NotificationTimelineQuery` | `user_result` | $userId: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean = false, $cards_platform: String = null, $context: String = null, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $notificationTimelineType: NotificationTimelineTypeInput!, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `OfflineArticleContent` | `article_result_by_rest_id` | $article_id: NumericString! |
| `PinnableTimelinesQuery` | `pinnable_timelines` | $isMemberTargetUserId: NumericString = "0", $include_list_details: Boolean = false |
| `PinnedTimelinesQuery` | `pinned_timelines` | $isMemberTargetUserId: NumericString = "0", $include_list_details: Boolean = false |
| `PremiumHubQuery` | `premiumHubConfig` `viewer_v2` | — |
| `PremiumProductCatalogQuery` | `viewer_v2` | — |
| `ProfileAnalyticsQuery` | `user_result_by_rest_id` | $rest_id: NumericString!, $requested_metrics: [AnalyticsMetricTypeInput!]!, $to_time: String!, $from_time: String! |
| `ProfileSeasonScheduleQuery` | `user_result` | $rest_id: NumericString! |
| `ProfileTeamRosterQuery` | `user_result` | $rest_id: NumericString! |
| `ProfileUserPromotedTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `PublicJobsOfCompanyQuery` | `user_result` | $screen_name: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `QuickPromoteAdAccountsQuery` | `quick_promote_advertiser_accounts` | — |
| `QuickPromoteAudienceEstimatesQuery` | `quick_promote_audience_estimation_v3` | $userId: NumericString!, $accountId: String!, $dailyBudgetMicros: NumericString!, $totalBudgetMicros: NumericString!, $placement: NumericString!, $locationId: String!, $locationName: String!, $ageBucket: AdsAgeBucketInput!, $gender: AdsGenderInput! |
| `QuickPromoteBillingPaymentMethodsQuery` | `viewer_v2` | $adsAccountId: String!, $fundingInstrumentId: String! |
| `QuickPromoteBoostContentCheck` | `tweet_result` | $postId: NumericString! |
| `QuickPromoteBudgetsByCurrencyQuery` | `viewer_v2` | $currencyCode: String! |
| `QuickPromoteBudgetsQuery` | `viewer_v2` | $countryCode: String! |
| `QuickPromoteDefaultLocationQuery` | `country_by_code` `country_by_name` | $adsAccountId: NumericString!, $countryCode: String!, $countryName: String!, $languageCode: String! |
| `QuickPromoteIapProductsQuery` | `viewer_v2` | — |
| `QuickPromoteLocationSearchQuery` | `quick_promote_location_targeting` | $adsAccountId: NumericString!, $query: String!, $languageCode: String!, $numResults: Int! = 20 |
| `QuickPromoteXMoneyEnrolledQuery` |  | — |
| `RankedCommunitiesTimelineQuery` | `viewer` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `RepostersTimelineQuery` | `timeline_response` | $postId: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $enable_ranking: Boolean = false, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ScheduledPostList` | `viewer_v2` | $states: [ScheduledTweetStateInput!]! = [], $limit: Short, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `SearchAudioQuery` | `search_audio` | $query: String!, $limit: Int, $cursor: String |
| `SearchComposerMentionTypeaheadQuery` | `search_by_raw_query` | $query: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `SearchHashtagTypeahead` | `search_by_raw_query` | $query: String!, $request_source: String = "compose" |
| `SearchPaymentTypeahead` | `payments_typeahead` | $query: String!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `SearchPlaceName` | `place_name_search` | $place_name: String, $latitude: Float, $longitude: Float, $max_places: Int |
| `SearchTimelineQuery` | `search` | $query: String!, $timeline_type: SearchProductInput = Latest, $query_source: String!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `SearchTypeahead` | `search_by_raw_query` | $query: String!, $max_count: Int, $cursor: String = null, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `ShareAttributionPreferenceGet` | `user_preferences` | — |
| `SmartTagInfo` | `smart_tag_by_rest_id` | $rest_id: String! |
| `SoccerAthleteProfileQuery` | `soccer_player` | $rest_id: NumericString!, $league: String! |
| `SoccerGameOddsQuery` | `soccer_game` | $rest_id: NumericString! |
| `SoccerGamePregameQuery` | `soccer_game` | $rest_id: NumericString!, $league: String |
| `SoccerGameQuery` | `soccer_game` | $rest_id: NumericString! |
| `SoccerLeadersQuery` | `soccer_season_leaders_v2` | $league: String! |
| `SoccerMatchweeksQuery` | `soccer_matchweeks` | $league: String! |
| `SoccerScheduleQuery` | `soccer_games_schedule` | $league: String, $start_ms: NumericString, $end_ms: NumericString, $limit: Int |
| `SoccerStandingsQuery` | `soccer_standings_v2` | $league: String! |
| `SpacesTabFeed` | `get_spaces_tab_feed_gql` | $languages: [String!]!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `SportsChatActivityQuery` | `sports_product_chat_activity` | $league: String!, $game_rest_ids: [NumericString!]! |
| `SportsFavoriteGamesQuery` | `sports_product_followed_teams_v2` `sports_product_widget_games` | $limit: Int!, $leagues: [String!]! |
| `SportsFollowedTeamIdsQuery` | `sports_product_followed_teams_v2` | — |
| `SportsGameRemindersQuery` | `sports_product_game_reminders` | $filter: String, $limit: NumericString |
| `SportsGameReminderStatusQuery` | `sports_product_game_reminder_status` | $league: String!, $game_rest_id: NumericString! |
| `SportsGamesLiveViewersQuery` | `sports_product_live_viewers_for_games` | $league: String!, $game_rest_ids: [NumericString!]! |
| `SportsGameTimelineIdsQuery` | `sports_timelines` | $game_rest_id: NumericString! |
| `SportsGameViewerBeatQuery` | `sports_product_live_viewers_for_game` | $league: String!, $game_rest_id: NumericString! |
| `SportsHubBySportQuery` | `sports_hub_by_sport` | $league: String |
| `SportsLeagueTeamsQuery` | `sports_product_league_teams` | $league: String! |
| `SportsProductAdSlotsQuery` | `sports_product_ad_slots` | $league: String |
| `SportsProductChatStateQuery` | `sports_product_chat_state` | $league: String!, $game_rest_id: NumericString! |
| `SportsProductGameInfoQuery` | `sports_product_game_info` | $league: String!, $game_id: NumericString! |
| `SportsProductLeagueMediaSeriesQuery` | `sports_product_league_media_series` `sports_product_team_broadcasts` | $league: String!, $series_key: String, $recent_limit: Int, $posts_cursor: String, $include_broadcasts: Boolean = true |
| `SportsProductPlayerBioQuery` | `sports_product_player_bio` | $league: String!, $player_id: NumericString! |
| `SportsProductSettingsQuery` | `sports_product_settings` | — |
| `SportsProductSportsHubQuery` | `sports_product_sports_hub` | — |
| `SportsProductTeamDepthChartQuery` | `sports_product_team_depth_chart` | $league: String!, $team_id: NumericString! |
| `SportsProductTeamInjuriesQuery` | `sports_product_team_injuries` | $league: String!, $team_id: NumericString! |
| `SportsProductTeamPickerQuery` | `sports_product_team_picker` | $league: String!, $game_rest_id: NumericString! |
| `SportsProductTeamProfileQuery` | `sports_product_team_profile` | $league: String!, $team_id: NumericString! |
| `SportsProductTeamTalliesQuery` | `sports_product_team_tallies` | $league: String!, $game_rest_id: NumericString! |
| `SportsProductTeamTransactionsQuery` | `sports_product_team_transactions` | $league: String!, $team_id: NumericString!, $limit: Int |
| `SportsTeamLastGameHighlightsQuery` | `sports_product_last_game_highlights` | $league: String!, $team_id: NumericString! |
| `SportsTeamNotificationSettingsQuery` | `sports_product_team_notification_settings` | — |
| `SportsTimelinePinStateQuery` | `custom_timeline_by_slug` `pinned_timelines` | $slug: String! |
| `StartPaymentTwoFactorAuthChallenge` | `viewer_v2` | $challenge_id: String! |
| `StoriesByTopicForYou` | `story_topic` | $restId: String!, $limit: Int! |
| `SubscriptionPaywallDataQuery` | `subscriptions_by_author_id` | $author_id: NumericString!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `SuggestedListsTimelineQuery` | `timeline_response` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $isMemberTargetUserId: NumericString!, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `TimelineByIdQuery` | `timeline` | $timelineId: ID!, $count: Int53, $cursor: String, $context: String, $cards_platform: String, $autoplay_enabled: Boolean = false, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false, $dsp_client_context: DspClientContextInput = null, $sort_by_most_liked: Boolean |
| `TranslatePostQuery` | `tweet_result` | $tweet_id: NumericString! |
| `TwoFactorAuthSettingsQuery` | `two_factor_auth_settings_v2` | — |
| `TypeaheadUsersSearchQuery` | `search_by_raw_query` | $query: String!, $count: Int!, $cursor: String, $include_profile_info: Boolean = true, $include_can_pay: Boolean = false, $include_work_experience: Boolean = true |
| `TypeaheadXChatQuery` | `search_by_raw_query` | $query: String!, $include_group_check: Boolean, $conv_id: String, $surface: TypeaheadSurfaceInput, $max_count: Int, $include_user_public_keys: Boolean! = false, $include_username_change: Boolean! = false, $include_juicebox_tokens: Boolean! = false, $include_x_number: Boolean! = false, $include_follow_relationship: Boolean! = false |
| `UserIncomingFriendshipsQuery` | `viewer_v2` | $count: Int53 = 30, $cursor: String, $context: String = null, $cards_platform: String = null, $autoplay_enabled: Boolean = false, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserPreferencesGet` | `user_preferences` | — |
| `UserProfileAffiliatesTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $team_name: String = "NotAssigned", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileArticlesTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileFavoritesTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileHighlightsTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false, $sort_by_most_liked: Boolean |
| `UserProfileLiveTimelineEntryIds` | `user_result` | $rest_id: NumericString!, $count: Int53! |
| `UserProfileLiveTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileMediaTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileNewRepliesTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileOriginalsTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false, $dsp_client_context: DspClientContextInput = null, $sort_by_most_liked: Boolean |
| `UserProfilePhotosTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileRepliesTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileRepostsTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileSuperFollowersTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserProfileVideosTimelineQuery` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `UserWithProfileTweetsQueryV2` | `user_result` | $rest_id: NumericString!, $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false, $dsp_client_context: DspClientContextInput = null, $sort_by_most_liked: Boolean |
| `ViewerBlockingTimeline` | `viewer` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ViewerMutingTimeline` | `viewer` | $count: Int53, $cursor: String, $autoplay_enabled: Boolean, $context: String, $cards_platform: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString = "0", $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `ViewerUserQuery` | `viewer_v2` | $include_profile_info: Boolean = true, $include_can_pay: Boolean = false, $include_work_experience: Boolean = true |
| `XCallsUpcomingCallsQuery` | `calendar_list_events` | $from_min: NumericString!, $to_min: NumericString! |
| `XChatGetCallPreJoinData` | `xchat_get_call_pre_join_data` | $call_id: String! |
| `XChatGrokSearchPageQuery` | `get_grok_search_page` | $search_response_id: String! |
| `XChatListGrokBotsQuery` | `xchat_list_grok_bots` | — |
| `XChatTypeaheadQuery` | `xchat_typeahead` | $query: String!, $conv_id: String, $surface: XChatTypeaheadSurface, $max_count: Int, $include_grok_bots: Boolean, $include_user_public_keys: Boolean! = false, $include_username_change: Boolean! = false, $include_juicebox_tokens: Boolean! = false, $include_x_number: Boolean! = false |

## GraphQL mutation (246)

| オペレーション | ルートフィールド | 変数 |
| --- | --- | --- |
| `AcceptFollowRequestMutation` | `accept_follow_request` | $user_id: NumericString! |
| `AcceptMessageRequestMutation` | `user_add_trust` | $targetUserId: NumericString!, $send_mce: XChatSendMessageCreateEventRequestInput, $add_ckey: AddEncryptedConversationKeyRequestInput |
| `AddAsAdminMutation` | `xchat_add_group_admins` | $conversation_id: String!, $user_id: NumericString!, $action_signatures: [ActionSignatureInput!] |
| `AddContentDisclosure` |  | $tweet_id: NumericString!, $advertising_disclosure: AdvertisingDisclosureOptionsInput, $ai_generated_disclosure: AiGeneratedDisclosureOptionsInput |
| `AddEncryptedConversationKeysMutation` | `xchat_add_encrypted_conversation_key` | $conversation_id: String!, $conversation_key_version: NumericString!, $conversation_participant_keys: [ApiConversationParticipantKeyInput!]!, $action_signatures: [ActionSignatureInput!], $ttl_msec: NumericString, $rotated_pmk_bundle: [XChatApiPmkBundleEntryInput!] |
| `AddGroupMembersMutation` | `xchat_add_group_members` | $conversation_id: String!, $user_ids: [NumericString!]!, $conversation_key_version: NumericString, $conversation_participant_keys: [ApiConversationParticipantKeyInput!], $rotated_pmk_bundle: [XChatApiPmkBundleEntryInput!], $encrypted_avatar_url: String, $encrypted_title: String, $encrypted_description: String, $action_signatures: [ActionSignatureInput!], $screen_capture_blocking_enabled: Boolean!, $ttl_msec: NumericString, $group_invite_enable: XChatGroupInviteEnableInput |
| `AddSuperFollowerPrivacyMutation` | `add_super_follower_privacy` | $user_id: NumericString! |
| `AddWelcomeMessageToConversationMutation` | `add_api_welcome_message_to_conversation` | $conversation_id: String! |
| `AddXChatPublicKeyMutation` | `user_add_public_key` | $version: NumericString!, $generate_version: Boolean, $public_key: XChatPublicKeyInput! |
| `ArchiveConversationMutation` | `xchat_archive_conversation` | $conversationId: String!, $action_signatures: [ActionSignatureInput!] |
| `AudioSpaceAddSharingMutation` | `audiospace_add_sharing` | $audio_space_id: String!, $sharing: AudioSpaceSharingInput! |
| `AudioSpaceDeleteSharingMutation` |  | $audio_space_id: String!, $sharing_id: NumericString! |
| `BeginBiometricLivenessSessionMutation` | `begin_face_id_liveness_session` | — |
| `BeginPalmVerificationMutation` | `begin_palm_verification` | $token: String |
| `BlockUser` | `block_by_rest_id` | $target_user_id: NumericString! |
| `BookBookingLinkTimeMutation` | `calendar_book_time` | $id: String!, $pin: String, $start_min: NumericString!, $replace_start_min: NumericString |
| `BookmarkAddMutation` |  | $tweet_id: NumericString! |
| `BookmarkAllDeleteMutation` |  | — |
| `BookmarkCollectionTweetDelete` |  | $bookmark_collection_id: NumericString!, $tweet_id: NumericString! |
| `BookmarkRemoveMutation` |  | $tweet_id: NumericString! |
| `BroadcastCreateMutation` | `broadcast_create_gql` | $input: BroadcastCreateGqlInput! |
| `BroadcastEndMutation` | `broadcast_end_gql` | $input: BroadcastEndGqlInput! |
| `BroadcastReplayEditMutation` | `broadcast_replay_edit_gql` | $broadcast_id: String!, $title: String! |
| `BroadcastRespondToCohostInviteMutation` | `broadcast_respond_to_cohost_invite_gql` | $broadcast_id: String!, $accept: Boolean! |
| `BroadcastSetPostMutation` | `broadcast_set_post_gql` | $input: BroadcastSetPostGqlInput! |
| `BroadcastSetupMutation` | `broadcast_setup_gql` | — |
| `CalendarCancelEvent` | `calendar_cancel_event` | $event_id: NumericString!, $occurrence_start_min: NumericString, $scope: CalendarEventScope!, $email_guests: Boolean |
| `CalendarRefreshExternal` | `calendar_refresh_external` | $from_min: NumericString, $to_min: NumericString |
| `CalendarRespondExternalEvent` | `calendar_respond_external_event` | $provider: ExternalCalendarProvider!, $external_id: String!, $status: CalendarRsvpStatus!, $all_occurrences: Boolean! |
| `CalendarRsvpEvent` | `calendar_rsvp_event` | $event_id: NumericString!, $occurrence_start_min: NumericString, $scope: CalendarEventScope!, $status: CalendarRsvpStatus!, $from_min: NumericString, $to_min: NumericString |
| `CalendarScheduleEvent` | `calendar_schedule_event` | $event: CalendarEventInput, $email_guests: Boolean, $from_min: NumericString, $to_min: NumericString, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `CalendarSetEventMetadata` | `calendar_set_event_metadata` | $event_id: NumericString!, $occurrence_start_min: NumericString, $scope: CalendarEventScope!, $metadata: String, $from_min: NumericString, $to_min: NumericString |
| `CalendarSetEventReminder` | `calendar_set_event_reminder` | $event_id: NumericString!, $occurrence_start_min: NumericString, $scope: CalendarEventScope!, $notify_before_min: Int!, $from_min: NumericString, $to_min: NumericString |
| `CalendarUpdateEvent` | `calendar_update_event` | $event_id: NumericString!, $occurrence_start_min: NumericString, $scope: CalendarEventScope!, $event: CalendarEventPatchInput, $email_guests: Boolean, $from_min: NumericString, $to_min: NumericString |
| `CancelBookingLinkBookingMutation` | `calendar_cancel_booking` | $id: String!, $start_min: NumericString! |
| `CancelFollowRequest` | `cancel_follow_request` | $target_user_id: NumericString! |
| `ClearGrokConversations` | `clear_grok_conversations` | $safetyLevel: SafetyLevelInput! |
| `ConversationControlDeleteMutation` |  | $tweet_id: NumericString! |
| `ConversationControlPutMutation` |  | $tweet_id: NumericString!, $mode: ConversationControlModeInput!, $allowed_country_codes: [String!] |
| `ConversationDeleteMutation` | `xchat_delete_conversation` | $conversation_id: String!, $action_signatures: [ActionSignatureInput!] |
| `CreateBookmarkCollection` | `bookmark_collection_create` | $name: String! |
| `CreateDraftPost` | `post` | $post: PostTweetRequestInput! |
| `CreateFaceLivenessSession` | `create_face_liveness_session` | — |
| `CreateFeedbackReport` |  | $title: String!, $values: [XPaymentsInternalReportItemInput!] |
| `CreateGroupConversationMutation` | `xchat_create_group` | $admin_user_ids: [NumericString!]!, $member_user_ids: [NumericString!]!, $conversation_key_version: NumericString, $conversation_participant_keys: [ApiConversationParticipantKeyInput!], $group_title: String, $avatar_url: String, $action_signatures: [ActionSignatureInput!], $conversation_id: String!, $ttl_msec: NumericString, $group_type: XChatGroupTypeInput |
| `CreateMemeReply` | `create_meme_reply` | $postId: String! |
| `CreateNotePost` | `notetweet_create` | $post_text: String!, $reply: TweetReplyInput, $media: TweetMediaInput, $attachment_url: String, $exclusive_tweet_control_options: ExclusiveTweetControlOptionsInput, $semantic_core_ids: [TweetAnnotationInput!], $conversation_control: TweetConversationControlInput, $broadcast_to_followers: Boolean, $card_uri: String, $cashtag_attachment_options: [CashtagAttachmentOptionsInput!], $edit_options: EditOptionsInput, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $geo: TweetGeoInput, $richtext_options: NoteTweetRichtextOptionsInput, $content_disclosure_options: ContentDisclosureOptionsInput, $narrowcast_place_options: NarrowcastPlaceOptionsInput, $engagement_request: EngagementRequestInput, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `CreatePaymentAuthToken` | `create_x_payments_auth_token` | $provider_tokens: XPaymentsAuthProviderTokensInput |
| `CreatePost` | `create_tweet` | $post_text: String!, $reply: TweetReplyInput, $media: TweetMediaInput, $attachment_url: String, $exclusive_tweet_control_options: ExclusiveTweetControlOptionsInput, $semantic_core_ids: [TweetAnnotationInput!], $conversation_control: TweetConversationControlInput, $broadcast_to_followers: Boolean, $card_uri: String, $cashtag_attachment_options: [CashtagAttachmentOptionsInput!], $edit_options: EditOptionsInput, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false, $geo: TweetGeoInput, $content_disclosure_options: ContentDisclosureOptionsInput, $narrowcast_place_options: NarrowcastPlaceOptionsInput, $reaction_context_options: ReactionContextOptionsInput, $engagement_request: EngagementRequestInput, $periscope: TweetPeriscopeContextInput, $include_cta: Boolean! = false, $include_boost_progress: Boolean! = false, $cta_display_location: CtaDisplayLocationInput! = Unknown, $include_tombstone_pivot: Boolean! = false |
| `CreateRepostMutation` | `create_retweet` | $tweet_id: NumericString!, $engagement_request: EngagementRequestInput |
| `CreateScheduledPost` | `created` | $post: PostTweetRequestInput!, $execute_at: Int53! |
| `CreateShareLink` | `create_share_link` | $url: String! |
| `CreateTransferPaymentTransaction` | `create_transfer` | $idempotency_key: String, $source_account_id: String, $amount_local_micro: NumericString!, $currency: XPaymentsCurrencyCodeInput!, $receiver_user_id: NumericString!, $additional_funding_source: XPaymentsAdditionalFundingSourceInput, $description: String, $entrypoint: XPaymentsTransferEntrypointInput, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `CreateWorkExperience` | `create_work_experience` | $entry: WorkExperienceInput! |
| `DeleteBookingLinkMutation` | `calendar_delete_booking_link` | $id: String! |
| `DeleteBookmarkCollectionMutation` |  | $bookmark_collection_id: NumericString! |
| `DeleteContentDisclosure` |  | $tweet_id: NumericString! |
| `DeleteDraftPosts` |  | $post_ids: [NumericString!]! |
| `DeleteMessageMutation` | `xchat_delete_messages` | $sequence_ids: [String!], $conversation_id: String, $delete_message_action: DeleteMessageActionInput, $action_signatures: [ActionSignatureInput!] |
| `DeleteMessageRequestInboxMutation` | `xchat_delete_message_request_inbox` | $inbox_type: MessageRequestTypeInput!, $action_signatures: [ActionSignatureInput!]! |
| `DeletePostMutation` | `delete_tweet` | $tweet_id: NumericString! |
| `DeleteRepostMutation` | `unretweet` | $tweet_id: NumericString! |
| `DeleteScheduledPost` |  | $scheduled_tweet_id: NumericString! |
| `DeleteSelfCustodyBackupMutation` | `user_delete_self_custody_backup` | — |
| `DeleteWorkExperience` | `delete_work_experience` | $id: String! |
| `DeleteXChatPublicKeyMutation` | `user_delete_public_key` | $version: NumericString!, $clearSigningPublicKeyOnly: Boolean! |
| `DenyFollowRequestMutation` | `deny_follow_request` | $user_id: NumericString! |
| `DeviceFollowMutation` | `device_follow` | $target_user_id: NumericString! |
| `DeviceUnfollowMutation` | `device_unfollow` | $target_user_id: NumericString! |
| `DisableGroupInviteMutation` | `xchat_disable_group_invite` | $conversation_id: String!, $action_signatures: [ActionSignatureInput!] |
| `DisableScreenCaptureBlockingMutation` | `xchat_disable_screen_capture_blocking` | $conversationId: String!, $action_signatures: [ActionSignatureInput!] |
| `DisableUserAccountLabel` |  | — |
| `DisconnectExternalAppIntegrationMutation` | `xchat_disconnect_external_app_integration` | $client_application_id: NumericString |
| `DislikePost` | `create_downvote` | $post_id: NumericString! |
| `DismissInboxSuggestionMutation` | `xchat_dismiss_inbox_suggestion` | $user_id: NumericString! |
| `DmBlockMutation` | `user_dm_block` | $recipient_ids: [NumericString!]! |
| `DmUnblockMutation` | `user_dm_unblock` | $recipient_ids: [NumericString!]!, $include_user_public_keys: Boolean! = false, $include_username_change: Boolean! = true, $include_juicebox_tokens: Boolean! = false |
| `EditDraftPost` |  | $post_id: NumericString!, $data: PostTweetRequestInput! |
| `EditGroupConversationMutation` | `xchat_edit_group` | $conversation_id: String!, $conversation_key_version: NumericString!, $conversation_participant_keys: [ApiConversationParticipantKeyInput!], $avatar_url: String, $group_name: String, $group_description: String, $modified_fields: [EditGroupFieldNameInput!], $action_signatures: [ActionSignatureInput!], $rotated_pmk_bundle: [XChatApiPmkBundleEntryInput!] |
| `EditScheduledPost` |  | $scheduled_tweet_id: NumericString!, $post: PostTweetRequestInput!, $execute_at: Int53! |
| `EnableGrokBotInXChatMutation` | `xchat_enable_grok_bot_in_x_chat` | — |
| `EnableGroupInviteMutation` | `xchat_enable_group_invite` | $conversation_id: String!, $duration_msec: NumericString, $affiliate_user_id: NumericString, $welcome_message: String, $action_signatures: [ActionSignatureInput!], $invite_url: String!, $validity_expiry_timestamp_msec: NumericString, $decrypted_title: String, $decrypted_avatar_url: String |
| `EnableScreenCaptureBlockingMutation` | `xchat_enable_screen_capture_blocking` | $conversationId: String!, $action_signatures: [ActionSignatureInput!] |
| `ExchangeClientDataForAttestationTokenMutation` | `exchange_android_attestation_for_token` | $client_data_base64: String!, $signed_client_data_hash_base64: String!, $key_identifier: String! |
| `ExclusivePostFollowMutation` | `exclusive_tweet_follow` | $target_user_id: NumericString! |
| `ExclusivePostUnfollowMutation` | `exclusive_tweet_unfollow` | $target_user_id: NumericString! |
| `FavoriteMutation` |  | $tweet_id: NumericString!, $engagement_request: EngagementRequestInput |
| `FinalizeXChatMediaUploadMutation` | `xchat_finalize_media_upload` | $conversation_id: String!, $message_id: String!, $media_hash_key: String!, $resume_id: NumericString!, $num_parts: NumericString!, $ttl_msec: NumericString, $is_public: Boolean |
| `FinishBiometricLivenessSessionMutation` | `finish_face_id_liveness_session` | $nonce: String!, $face_id_passed: Boolean! |
| `FinishPalmVerificationMutation` | `finish_palm_verification` | $nonce: String!, $palm_passed: Boolean!, $token: String |
| `FollowF1ConstructorMutation` | `sports_product_follow_f1_constructor` | $rest_id: NumericString! |
| `FollowF1DriverMutation` | `sports_product_follow_f1_driver` | $rest_id: NumericString! |
| `FollowRetweets` | `follow_retweets` | $target_user_id: NumericString! |
| `FollowUser` | `follow_by_rest_id_v2` | $target_user_id: NumericString! |
| `GenerateAttestationNonce` | `generate_attestation_nonce` | — |
| `GenerateAttestationTokenV2` | `verify_play_integrity_attestation_v2` | $account_id: String!, $attestation_object: String!, $signed_attestation_object: String!, $device_id: String!, $user_agent: String! |
| `GenerateXChatTokenMutation` | `user_get_x_chat_auth_token` | — |
| `GetPaymentEligibility` | `check_transfers_eligibility` | — |
| `GetUsernameAvailabilityAndSuggestions` | `get_username_availability_and_suggestions` | $username: String! |
| `GrokDeleteConversationMutation` | `delete_grok_conversation` | $conversationId: NumericString! |
| `GrokDeleteMessageMutation` | `delete_grok_message` | $conversationId: NumericString!, $chatItemId: NumericString! |
| `GrokRenameConversationMutation` | `grokconversation_edit` | $conversationId: NumericString!, $title: String! |
| `InitializeGroupConversationMutation` | `xchat_initialize_group` | — |
| `InitializeXChatMediaUploadMutation` | `xchat_initialize_media_upload` | $conversation_id: String!, $message_id: String!, $total_bytes: NumericString!, $is_public: Boolean, $content_type: String |
| `JoinCommunity` | `community_join` | $community_id: NumericString! |
| `LeaveCommunityMutation` | `community_leave` | $community_id: NumericString! |
| `LinkGrokAccount` | `link_grok_account` | $authorizationCode: LinkGrokAuthorizationCodeInput, $linkToken: String, $method: LinkGrokAccountMethod!, $oauthToken: String |
| `ListCreate` | `list` | $list_name: String!, $is_private: Boolean!, $description: String, $include_list_details: Boolean = false, $isMemberTargetUserId: NumericString = "0" |
| `ListDelete` |  | $list_id: NumericString! |
| `ListDeleteBannerMedia` | `list` | $list_id: NumericString! |
| `ListMemberAdd` | `list` | $list_id: NumericString!, $user_id: NumericString!, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString! |
| `ListMemberRemove` | `list` | $list_id: NumericString!, $user_id: NumericString!, $include_list_details: Boolean = true, $isMemberTargetUserId: NumericString! |
| `ListPutBannerMedia` | `list` | $list_id: NumericString!, $media_id: NumericString! |
| `ListUpdate` | `list` | $list_id: NumericString!, $is_private: Boolean, $new_list_name: String, $new_list_description: String |
| `LiveChatReactToMessageMutation` | `live_chat_react_to_message_gql` | $input: LiveChatReactToMessageGqlInput! |
| `LiveChatReportMessageMutation` | `live_chat_report_message_gql` | $input: LiveChatReportMessageGqlInput! |
| `LiveEventNotificationSubscribe` |  | $event_id: NumericString!, $is_subscribe: Boolean! |
| `LiveFollowMutation` | `live_follow` | $target_user_id: NumericString! |
| `LiveUnfollowMutation` | `live_unfollow` | $target_user_id: NumericString! |
| `LogActionsMutation` |  | $raw_json_string: String! |
| `MarkMessageRequestsSeenMutation` | `xchat_mark_message_requests_seen` | $seen_until_sequence_id: NumericString! |
| `ModerateTweetMutation` |  | $tweet_id: NumericString! |
| `MuteConversationMutation` | `xchat_mute_conversation` | $conversationIds: [String!], $action_signatures: [ActionSignatureInput!] |
| `MuteUser` | `mute_user_by_rest_id` | $target_user_id: NumericString! |
| `NflFollowTeam` | `sports_product_follow_team` | $semantic_core_id: NumericString! |
| `NflUnfollowTeam` | `sports_product_unfollow_team` | $semantic_core_id: NumericString! |
| `PaymentsLinkPayoutAccount` | `xpayments_link_payout_account` | $destination_account_id: String, $payout_types: [XPaymentsPayoutTypeInput!] |
| `PaymentsSendPhoneVerificationCode` | `send_payments_phone_verification_code` | $phone_number: String! |
| `PaymentsVerifyPhone` | `verify_payments_phone` | $phone_number: String!, $pin: String! |
| `PinPostMutation` | `pin_tweet` | $tweet_id: NumericString! |
| `PinTimeline` | `pin_timeline` | $pinned_timeline_item: PinnedTimelineItemInput!, $include_list_details: Boolean = false, $isMemberTargetUserId: NumericString = "0" |
| `PostHighlightsAddMutation` | `tweet_highlights_put` | $tweet_id: NumericString! |
| `PostHighlightsDeleteMutation` | `tweet_highlights_delete` | $tweet_id: NumericString! |
| `PremiumObfuscatedIdQuery` | `in_app_purchase_obfuscated_id_redeem` | — |
| `QuickPromoteBillingConfirmCardMutation` | `quick_promote_billing_confirm_card` | $adsAccountId: String!, $setupIntentId: String!, $fundingInstrumentId: String, $email: String, $name: String, $billingAddress: QuickPromoteBillingAddressInput |
| `QuickPromoteBillingDeletePaymentMethodMutation` | `quick_promote_billing_delete_payment_method` | $ads_account_id: String!, $payment_method_id: String!, $funding_instrument_id: String!, $stripe_customer_id: String |
| `QuickPromoteBillingSetupIntentMutation` | `quick_promote_billing_setup_intent` | $adsAccountId: String! |
| `QuickPromoteBillingSwitchDefaultCardMutation` | `quick_promote_billing_switch_default_card` | $adsAccountId: String!, $stripePaymentMethodId: String!, $stripeCustomerId: String!, $fundingInstrumentId: String! |
| `QuickPromoteCampaignMutation` | `quick_promote_campaign_v3` | $tweetId: NumericString!, $userId: NumericString!, $adsAccountId: NumericString!, $budget: QuickPromotePromotionBudgetInput!, $platform: EasypromotePlatformInput!, $targetingOverrides: EasypromoteTargetingOverridesInput, $objective: QuickPromoteObjectiveInput, $fundingInstrumentId: NumericString, $cta: BoostCtaInput |
| `QuickPromoteIapRedeemMutation` | `user_in_app_purchase_redeem_v2` | $externalProductId: String!, $packageName: String!, $token: String!, $quickPromoteMetadata: QuickPromoteMetadataInput! |
| `QuickPromoteXMoneyCheckoutSessionMutation` | `create_checkout_session` | $lineItems: [XPaymentsLineItemArgInput!]!, $metadata: XPaymentsCheckoutSessionMetadataInput!, $successUrl: String!, $failureUrl: String! |
| `RejectJoinGroupMutation` | `xchat_reject_join_group` | $conversation_id: String!, $user_ids: [NumericString!]!, $action_signatures: [ActionSignatureInput!] |
| `RemoveAsAdminMutation` | `xchat_remove_group_admins` | $conversation_id: String!, $user_id: NumericString!, $action_signatures: [ActionSignatureInput!] |
| `RemoveConversationTTLMutation` | `xchat_remove_conversation_message_duration` | $conversationId: String!, $action_signatures: [ActionSignatureInput!] |
| `RemoveFromGroupMutation` | `xchat_remove_group_members` | $conversation_id: String!, $user_ids: [NumericString!]!, $action_signatures: [ActionSignatureInput!], $group_key_rotation_data: XChatGroupKeyRotationDataInput |
| `RemoveSuperFollowerPrivacyMutation` | `remove_super_follower_privacy` | $user_id: NumericString! |
| `ReplyDeviceFollowMutation` | `reply_device_follow` | $target_user_id: NumericString! |
| `ReplyDeviceUnfollowMutation` | `reply_device_unfollow` | $target_user_id: NumericString! |
| `ReportAudioUsageMutation` | `report_audio_usage` | $post_id: NumericString!, $audio_id: NumericString! |
| `ReportFrankedMessageMutation` | `xchat_report_franked_message` | $conversation_id: String!, $message_id: String!, $sequence_id: String!, $sender_id: String!, $message_bytes_base64: String, $franking_nonce_base64: String, $message_key_base64: String, $original_message_id: String, $original_message_key_base64: String, $media_attachments: [XChatMediaAttachmentInput!], $media_upload_keys: [String!] |
| `ReportSpamPost` |  | $post_id: NumericString! |
| `RequestToJoinGroupMutation` | `xchat_request_join_group` | $conversation_id: String!, $token: String!, $action_signatures: [ActionSignatureInput!] |
| `RequestTransferPaymentTransaction` | `request_transfer` | $idempotency_key: String, $destination_account_id: String, $amount_local_micro: NumericString!, $currency: XPaymentsCurrencyCodeInput!, $sender_user_id: NumericString!, $description: String, $include_profile_info: Boolean = false, $include_can_pay: Boolean = false, $include_work_experience: Boolean = false |
| `ResetPasscodeMutation` | `xchat_reset_passcode` | — |
| `RotateXChatNumberMutation` | `xchat_rotate_x_number` | — |
| `SaveBookingLinkMutation` | `calendar_save_booking_link` | $id: String, $title: String!, $duration_min: Int!, $tz: String!, $windows: [CalendarBookingWindowInput!]!, $require_pin: Boolean!, $notice_min: Int, $horizon_days: Int, $trusted_only: Boolean!, $pin: String |
| `SendLiveChatMutation` | `live_chat_send_chat_gql` | $input: LiveChatSendChatGqlInput! |
| `SendMessageCreateMutation` | `xchat_send_create_message_event` | $conversation_id: String!, $message_id: String!, $conversation_token: String, $encoded_message_create_event: String, $encoded_message_event_signature: String |
| `SendMessageEventMutation` | `xchat_send_message_event` | $encoded_message_event: String! |
| `SendPostToGrokBot` | `send_post_to_grok_bot` | $postId: String! |
| `SendSubscriberChatSignupInvitationsMutation` | `send_subscriber_chat_signup_invitations` | — |
| `SendUrtFeedback` |  | $encoded_feedback_request: String!, $is_undo: Boolean! |
| `SetAudioBookmarkMutation` | `set_audio_bookmark` | $audio_id: NumericString!, $is_bookmarked: Boolean! |
| `SetGrokPreferences` | `set_grok_preferences` | $grokMode: GrokModeInput, $grokModelId: String |
| `SetNotificationLastSeenCursor` | `user_set_notification_last_seen_cursor` | $cursor: String!, $timeline_type: NotificationTimelineTypeInput |
| `SetToxicReplyFilterSettings` |  | $userId: NumericString!, $enabled: Boolean! |
| `SportsCreateGameReminder` | `sports_product_create_game_reminder` | $league: String!, $game_rest_id: NumericString! |
| `SportsDeleteGameReminder` | `sports_product_delete_game_reminder` | $league: String!, $game_rest_id: NumericString! |
| `SportsFollowTeam` | `sports_product_follow_team` | $semantic_core_id: NumericString! |
| `SportsOptInTeamNotifications` | `sports_product_opt_in_team_notifications` | $semantic_core_id: NumericString!, $category: String |
| `SportsOptOutTeamNotifications` | `sports_product_opt_out_team_notifications` | $semantic_core_id: NumericString!, $category: String |
| `SportsProductSetTeamPickMutation` | `sports_product_set_team_pick` | $league: String!, $game_rest_id: NumericString!, $team_id: NumericString |
| `SportsProductUpdateSettings` | `sports_product_update_settings` | $input: SportsProductSettingsInput! |
| `SportsSnoozeGameReminder` | `sports_product_snooze_game_reminder` | $league: String!, $game_rest_id: NumericString! |
| `SportsUnfollowTeam` | `sports_product_unfollow_team` | $semantic_core_id: NumericString! |
| `StartIdentityVerification` | `start_identity_verification` | $verification_flow: String, $success_url: String, $error_url: String |
| `StartSelfieAgeVerificationMutation` | `start_selfie_age_verification` | $imageId: String! |
| `StartSelfieAgeVerificationStatus` | `selfie_age_verification_status` | $transactionId: String! |
| `SubscriberConsentMutation` | `subscriber_consent` | $creator_id: NumericString, $consented: Boolean!, $metadata: [VerifiedProgramSubscriberConsentDataInput!] |
| `SubscribeToScheduledSpaceMutation` |  | $audio_space_id: String! |
| `SubscriptionJourneyConfig` | `journeys_to_route_path` | $occurred_moment: SubscriptionJourneyMomentInput!, $by_occurred_moment: JourneysByOccurredMomentArgumentInput!, $include_all_moments_config: Boolean! |
| `TweetAddToBookmarkCollectionMutation` |  | $bookmark_collection_id: NumericString!, $tweet_id: NumericString! |
| `UnarchiveConversationMutation` | `xchat_unarchive_conversation` | $conversationId: String!, $action_signatures: [ActionSignatureInput!] |
| `UnblockUser` | `unblock_by_rest_id` | $target_user_id: NumericString! |
| `UndoDislikePost` | `delete_downvote` | $post_id: NumericString! |
| `UnfavoriteMutation` |  | $tweet_id: NumericString!, $engagement_request: EngagementRequestInput |
| `UnfollowF1ConstructorMutation` | `sports_product_unfollow_f1_constructor` | $rest_id: NumericString! |
| `UnfollowF1DriverMutation` | `sports_product_unfollow_f1_driver` | $rest_id: NumericString! |
| `UnfollowRetweets` | `unfollow_retweets` | $target_user_id: NumericString! |
| `UnfollowUser` | `unfollow_by_rest_id_v2` | $target_user_id: NumericString! |
| `UnlockXChatNumberMutation` | `xchat_unlock_x_number` | $number: String! |
| `UnmentionUserMutation` |  | $tweet_id: NumericString! |
| `UnmoderateTweetMutation` |  | $tweet_id: NumericString! |
| `UnmuteConversationMutation` | `xchat_unmute_conversation` | $conversationIds: [String!], $action_signatures: [ActionSignatureInput!] |
| `UnmuteUser` | `unmute_user_by_rest_id` | $target_user_id: NumericString! |
| `UnpinPostMutation` | `unpin_tweet` | $tweet_id: NumericString! |
| `UnpinTimeline` | `unpin_timeline` | $pinned_timeline_item: PinnedTimelineItemInput!, $include_list_details: Boolean = false, $isMemberTargetUserId: NumericString = "0" |
| `UnsubscribeFromScheduledSpaceMutation` |  | $audio_space_id: String! |
| `UpdateAudienceRewardsEntity` | `update_audience_rewards_entity` | $entity_type: AudienceRewardsEntityInput! |
| `UpdateAutoTranslateLanguageControl` |  | $language: String!, $enable: Boolean! |
| `UpdateBookmarkCollectionMutation` | `bookmark_collection_update` | $bookmark_collection_id: NumericString!, $name: String! |
| `UpdateBroadcastViewerSessionMutation` | `broadcast_update_viewer_session` | $lifecycle_token: String!, $action: BroadcastViewerSessionActionInput! |
| `UpdateBusinessLocationPreference` |  | $aboutThisAccountUserPreferences: AboutThisAccountUserPreferencesInput! |
| `UpdateConversationTTLMutation` | `xchat_update_conversation_message_duration` | $conversationId: String!, $ttlMsec: NumericString!, $action_signatures: [ActionSignatureInput!] |
| `UpdateDmSettingsMutation` | `xchat_update_dm_settings` | $allow_dms_from: String, $always_allow_dms_from_subscribers: Boolean, $av_settings: XChatAvSettingsInput, $dm_receipt_settings: String |
| `UpdateEmailNotificationSettingsMutation` |  | $userId: NumericString!, $settings: EmailNotificationSettingsInput! |
| `UpdateGrokBotInXChatSettings` | `update_grok_bot_in_x_chat_settings` | $allBotsPushEnabled: Boolean! |
| `UpdateGroupAdminSettingsMutation` | `xchat_update_group_admin_settings` | $conversationId: String!, $addMember: Boolean, $editGroupInfo: Boolean, $sendMessage: Boolean, $startCall: Boolean, $editMessageTtl: Boolean, $blockScreenCapture: Boolean, $action_signatures: [ActionSignatureInput!] |
| `UpdateGroupPmkBundleMutation` | `xchat_update_group_pmk_bundle` | $conversation_id: String!, $conversation_key_version: NumericString!, $pmk_bundle: [XChatApiPmkBundleEntryInput!]!, $action_signatures: [ActionSignatureInput!] |
| `UpdateHideVerificationInfoPreference` |  | $user_id: NumericString!, $is_identity_verified_label_hidden: Boolean! |
| `UpdateInferredLocationResolutionPreference` |  | $inferredLocationResolutionPreference: InferredLocationResolutionInput! |
| `UpdateMentionSettings` |  | $allow_mentions: Boolean!, $option: MentionAllowOptionInput! |
| `UpdateParodyLabel` | `update_parody_label` | $label: PCFLabelInput! |
| `UpdatePinnedTimelines` | `update_pinned_timelines` | $pinned_timeline_items: [PinnedTimelineItemInput!]!, $include_list_details: Boolean = false, $isMemberTargetUserId: NumericString = "0" |
| `UpdateSharingSpacesListeningDataMutation` |  | $userId: NumericString!, $sharingListeningDataWithFollowers: Boolean! |
| `UpdateUserPreferencesForYouRecommendations` |  | $allowForYouRecommendations: Boolean! |
| `UpdateUserPreferencesGrokMemory` |  | $allowGrokMemory: Boolean! |
| `UpdateUserPreferencesShareAttribution` |  | $enableShareAttribution: Boolean! |
| `UpdateUserPreferencesVideoDownloads` |  | $allowVideoDownloads: Boolean! |
| `UpdateUserPreferencesXaiDataSharing` |  | $allowXaiDataSharing: Boolean! |
| `UpdateUserPreferencesXaiPersonalization` |  | $allowXaiPersonalization: Boolean! |
| `UpdateWorkExperience` | `update_work_experience` | $id: String!, $entry: WorkExperienceInput! |
| `UpdateXChatNumberPermissionsMutation` | `xchat_update_x_number_permissions` | $enabled: Boolean!, $privilege: XNumberPrivilege!, $visibility: XNumberVisibility |
| `UpdateXChatUserRealmStateMutation` | `xchat_update_user_key_version_realm_state` | $keyVersionRealmStates: [XChatKeyVersionRealmStateInput!] |
| `UserInAppPurchaseRedeemV2` | `user_in_app_purchase_redeem_v2` | $external_product_id: String!, $package_name: String!, $token: String! |
| `UserListMute` |  | $list_id: NumericString! |
| `UserListSubscribe` | `list` | $list_id: NumericString! |
| `UserListUnmute` |  | $list_id: NumericString! |
| `UserListUnsubscribe` | `list` | $list_id: NumericString! |
| `VerifyAndroidAttestationKeysMutation` |  | $certificate_chain_base64: String!, $attestation_public_key_base64: String!, $key_identifier: String!, $uuid: String! |
| `VerifyXChatNumberMutation` | `xchat_verify_x_number` | $number: String!, $target_user_id: NumericString! |
| `WriteUserInstalledApps` | `write_user_installed_apps` | $slugs: [String!]! |
| `XChatAcceptEnrollmentMutation` | `xchat_accept_enrollment` | $enrollment_id: String!, $enrolled_device_public_key: String! |
| `XChatCompleteEnrollmentMutation` | `xchat_complete_enrollment` | $enrollment_id: String! |
| `XChatCreateEnrollmentSessionMutation` | `xchat_create_enrollment_session` | $public_key_hash: String!, $device_descriptor: XChatDeviceDescriptorInput |
| `XChatDenyEnrollmentMutation` | `xchat_deny_enrollment` | $enrollment_id: String! |
| `XChatGetEnrollmentSessionMutation` | `xchat_get_enrollment_session` | $enrollment_id: String! |
| `XChatInitiatePasscodeRetrievalMutation` | `xchat_initiate_passcode_retrieval` | $token: String! |
| `XChatInviteUserMutation` | `xchat_invite_user` | $user_id: NumericString! |
| `XChatInvokeGrokBotMutation` | `xchat_invoke_grok_bot` | $conversation_id: String, $agent_id: String!, $messages_json: String!, $reply_to_sequence_id: String, $reply_to_message_id: String |
| `XChatLeaveCall` | `xchat_leave_call` | $call_id: String!, $media_session_id: String |
| `XChatSendCallEvent` | `xchat_send_call_event` | $encoded_payload: String! |
| `XChatSendEnrollmentEncryptedKeysMutation` | `xchat_send_enrollment_encrypted_keys` | $enrollment_id: String!, $encrypted_key_material: String! |
| `XChatSendEnrollmentPublicKeyMutation` | `xchat_send_enrollment_public_key` | $enrollment_id: String!, $new_device_public_key: String! |
| `XChatSendGrokMessagePlaintextMutation` | `xchat_send_grok_message` | $conversation_id: String!, $messages_json: String!, $reply_to_sequence_id: String, $reply_to_message_id: String |
| `XChatStartCallLinkMutation` | `xchat_start_call` | — |

## REST パス (/1.1, /2 ほか) (69)

- `/1.1/`
- `/1.1/account/backup_code.json`
- `/1.1/account/deactivate.json`
- `/1.1/account/remove_profile_banner.json`
- `/1.1/account/settings.json`
- `/1.1/account/update_profile.json`
- `/1.1/account/update_profile_banner.json`
- `/1.1/account/update_profile_image.json`
- `/1.1/contacts/destroy/all.json`
- `/1.1/contacts/upload.json`
- `/1.1/feedback/dismiss/{feedbackId}.json`
- `/1.1/feedback/submit/{feedbackId}.json`
- `/1.1/friends/following/list.json`
- `/1.1/friends/following/list.json?skip_status=true&include_user_entities=false&with_total_count=true`
- `/1.1/friends/ids.json?type=sms%2Clive`
- `/1.1/friends/list.json?type=sms%2Clive&skip_status=false&include_ext_is_blue_verified=1&include_ext_verified_type=1`
- `/1.1/guest/activate.json`
- `/1.1/help/settings.json`
- `/1.1/jot/ces/p2`
- `/1.1/jot/client_event`
- `/1.1/live_video_stream/status/{mediaKey}.json`
- `/1.1/media/media_tags/delete.json`
- `/1.1/mutes/advanced_filters.json`
- `/1.1/mutes/conversations/create.json`
- `/1.1/mutes/conversations/destroy.json`
- `/1.1/mutes/keywords/create.json`
- `/1.1/mutes/keywords/destroy.json`
- `/1.1/mutes/keywords/list.json`
- `/1.1/mutes/keywords/update.json`
- `/1.1/notifications/settings/checkin.json`
- `/1.1/notifications/settings/login.json`
- `/1.1/notifications/settings/logout.json`
- `/1.1/notifications/settings/save.json`
- `/1.1/oauth/authenticate_periscope`
- `/1.1/oauth/logout`
- `/1.1/onboarding/begin_verification.json`
- `/1.1/onboarding/bounce.json`
- `/1.1/onboarding/task.json`
- `/1.1/people_discovery/profile_follow.json`
- `/1.1/promoted_content/log.json`
- `/1.1/report/flow.json`
- `/1.1/strato/column/None/{userId},{deviceId},{permissionName}/clients/permissionsState`
- `/1.1/strato/column/User/{userId}/account-security/twoFactorAuthSettings2`
- `/1.1/strato/column/User/{userId}/search/searchSafety`
- `/1.1/strato/column/User/{userId}/search/searchSafetyReadonly`
- `/1.1/timelines/feedback.json`
- `/2/grok/add_response.json`
- `/2/grok/attachment.json`
- `/2/grok/translation.json`
- `/2/guide/explore_locations_with_auto_complete.json`
- `/2/guide/get_explore_settings.json`
- `/2/guide/set_explore_settings.json`
- `/2/notifications/device_follow.json`
- `/2/notifications/subscriber_device_follow.json`
- `/2/notifications/verified_device_follow.json`
- `/2/onboarding/fetch_user_recommendations_urt.json`
- `/fleets/v1/avatar_content`
- `/fleets/v1/fleetline`
- `/graphql/`
- `/oauth2/token`
- `1.1/device/unregister.json`
- `1.1/hashflags.json`
- `1.1/jot/client_event`
- `1.1/live_event/1/{eventId}/timeline.json`
- `1.1/onboarding/`
- `1.1/onboarding/{path}`
- `1.1/search/typeahead.json`
- `1.1/traffic/beacon-list.json`
- `1.1/users/email_phone_info.json`

## その他の .json パス (4)

- `/.well-known/tx-receipts-jwks.json`
- `/i/account/change_password.json`
- `/i/users/email_available.json`
- `x-games/manifest.json`

## HTTP ヘッダー（広告・決済など同梱SDKのものも混在） (171)

- `X-Accept-Response-Streaming`
- `X-Active-User-Request`
- `X-Ad-Event-Value`
- `X-Afma-Ad-Event-Value`
- `X-Afma-Creative-Resource-Urls`
- `X-Afma-Is-Html-Response`
- `X-Amz-Algorithm`
- `X-Amz-Credential`
- `X-Amz-Date`
- `X-Amz-Expires`
- `X-Amz-Security-Token`
- `X-Amz-Signature`
- `X-Amz-SignedHeaders`
- `X-Android-Cert`
- `X-Android-Package`
- `X-Android-Selected-Transport`
- `X-Attest-Signature`
- `X-Attest-Token`
- `X-B3-Flags`
- `X-B3-SpanId`
- `X-B3-TraceId`
- `X-Braze-Api-Key`
- `X-Braze-Auth-Signature`
- `X-Braze-BannersRequest`
- `X-Braze-ContentCardsRequest`
- `X-Braze-DataRequest`
- `X-Braze-Ept-Req-Tokens-Remaining`
- `X-Braze-FeatureFlagsRequest`
- `X-Braze-Last-Req-Ms-Ago`
- `X-Braze-Rec-Auth-Code`
- `X-Braze-Req-Attempt`
- `X-Braze-Req-Tokens-Remaining`
- `X-Braze-Request-Initiated-By`
- `X-Braze-TriggersRequest`
- `X-CRASHLYTICS-API-CLIENT-TYPE`
- `X-CRASHLYTICS-API-CLIENT-VERSION`
- `X-CRASHLYTICS-DEVELOPER-TOKEN`
- `X-CRASHLYTICS-DEVICE-MODEL`
- `X-CRASHLYTICS-GOOGLE-APP-ID`
- `X-CRASHLYTICS-INSTALLATION-ID`
- `X-CRASHLYTICS-OS-BUILD-VERSION`
- `X-CRASHLYTICS-OS-DISPLAY-VERSION`
- `X-Castle-Request-Token`
- `X-Client-Data`
- `X-Client-UUID`
- `X-Crashlytics-API-Client-Version`
- `X-Crashlytics-Device-Model`
- `X-Crashlytics-Installation-ID`
- `X-Crashlytics-OS-Build-Version`
- `X-Crashlytics-OS-Display-Version`
- `X-DCM-HMN-MODE`
- `X-Firebase-AppCheck`
- `X-Firebase-RC-Fetch-Type`
- `X-GOOGLE-TALK`
- `X-Goog-Api-Key`
- `X-Goog-FieldMask`
- `X-Goog-Firebase-Installations-Auth`
- `X-Google-GFE-Can-Retry`
- `X-Guest-Token`
- `X-IRMC-N`
- `X-Juicebox-Version`
- `X-PHONETIC-FIRST-NAME`
- `X-PHONETIC-LAST-NAME`
- `X-PHONETIC-MIDDLE-NAME`
- `X-Places-Android-Sdk`
- `X-Polling-Request`
- `X-SDK-VERSION`
- `X-SKYPE-USERNAME`
- `X-Sentry-Auth`
- `X-Sentry-Token`
- `X-Socure-Client-Name`
- `X-Socure-Client-Version`
- `X-Socure-DocVTransaction-Token`
- `X-Socure-Session-Token`
- `X-Socure-User-Agent`
- `X-Stripe-Client-User-Agent`
- `X-Stripe-User-Agent`
- `X-TIMESTAMP-MAP`
- `X-Twitter-API-Version`
- `X-Twitter-Active-User`
- `X-Twitter-Client`
- `X-Twitter-Client-AdID`
- `X-Twitter-Client-Device-Ad-Id`
- `X-Twitter-Client-DeviceID`
- `X-Twitter-Client-Flavor`
- `X-Twitter-Client-Language`
- `X-Twitter-Client-Limit-Ad-Tracking`
- `X-Twitter-Client-Version`
- `X-Twitter-Polling`
- `X-VeryAI-SDK-Key`
- `X-XAI-Token-Auth`
- `X-XPayments-Trace-Id`
- `att`
- `kdt`
- `x-active-auth-required`
- `x-amz-server-side-encryption`
- `x-amz-user-agent`
- `x-api-key`
- `x-app-id`
- `x-app-language`
- `x-app-name`
- `x-app-timezone`
- `x-app-version`
- `x-apple-aspen-config`
- `x-b3-traceid`
- `x-canon-crw`
- `x-client-data`
- `x-device-model`
- `x-device-vendor`
- `x-firebase-client`
- `x-goog-api-key`
- `x-goog-fis-android-iid-migration-auth`
- `x-grok-host-app`
- `x-grok-host-app-version`
- `x-growthbook-attributes`
- `x-grpc-web`
- `x-gtm-server-preview`
- `x-jf-client-theme`
- `x-jf-sec-tok`
- `x-jf-v`
- `x-limited-auth-sufficient`
- `x-mini-profile-child`
- `x-money-challenge`
- `x-ms-wax`
- `x-ms-wma`
- `x-ms-wmv`
- `x-network-request-metrics-call-id`
- `x-notification-mark-read`
- `x-organization-id`
- `x-os-name`
- `x-os-version`
- `x-post-share-notifications-nudge`
- `x-rate-limit-reset`
- `x-request-id`
- `x-response-time`
- `x-sdk-dispatchid`
- `x-sdk-implemented-features`
- `x-sdk-key`
- `x-sdk-request-date`
- `x-sdk-retry-attempt`
- `x-served-by`
- `x-set-jf-sec-tok`
- `x-share-sheet-child`
- `x-shockwave-flash`
- `x-signaling-jwt`
- `x-stack-mini-profile`
- `x-stack-share-sheet`
- `x-team-id`
- `x-transaction-id`
- `x-tw-cdn`
- `x-user-country`
- `x-user-email`
- `x-user-handle`
- `x-user-id`
- `x-user-language`
- `x-user-locale`
- `x-user-segment`
- `x-user-subscription`
- `x-user-type`
- `x-voice-error-code`
- `x-windows-949`
- `x-www-form-urlencoded`
- `x-xai-app`
- `x-xai-request-id`
- `x-xp-auth-token`
- `x-xp-forwarded-with`
- `x-xp-kdt`
- `x-xp-region`
- `x-xpayments-challenge-id`
- `x-xpayments-idempotency-key`
- `x-xpayments-known-device-token`

## オンボーディングのサブタスク型 (66)

- `ActionListSubtask`
- `AlertDialogSubtask`
- `AppAttestationSubtask`
- `AppDownloadCtaSubtask`
- `AppLocaleUpdateSubtask`
- `BrowsableNuxSubtask`
- `ChoiceSelectionSubtask`
- `ConditionalBranchSubtask`
- `ConnectTabDeepLinkSubtask`
- `ContactsLiveSyncPermissionPromptSubtask`
- `ContactsUsersListSubtask`
- `CtaSubtask`
- `CuratedSpaceHostsSubtask`
- `DeregisterDeviceSubtask`
- `EmailContactsSyncSubtask`
- `EmailVerificationSubtask`
- `EndFlowSubtask`
- `EnterAccountIdentifierSubtask`
- `EnterDateSubtask`
- `EnterEmailSubtask`
- `EnterPasswordSubtask`
- `EnterPhoneSubtask`
- `EnterRecaptchaSubtask`
- `EnterTextSubtask`
- `FetchPersistedDataSubtask`
- `FetchTemporaryPasswordSubtask`
- `GenericUrtSubtask`
- `InAppNotificationSubtask`
- `InstructionInjectionSubtask`
- `InterestPickerSubtask`
- `JsInstrumentationSubtask`
- `LocationPermissionSubtask`
- `MenuDialogSubtask`
- `MessageInjectionSubtask`
- `MultipleChoicePickerSubtask`
- `NotificationsPermissionPromptSubtask`
- `OneTapSubtask`
- `OpenAccountSubtask`
- `OpenExternalLinkSubtask`
- `OpenHomeTimelineSubtask`
- `OpenLinkSubtask`
- `PasskeySubtask`
- `PhoneVerificationSubtask`
- `PrivacyOptionsSubtask`
- `SecurityKeySubtask`
- `SelectAvatarSubtask`
- `SelectBannerSubtask`
- `SelectMediaSubtask`
- `SettingsListSubtask`
- `ShowCodeSubtask`
- `SignupReviewSubtask`
- `SignupSubtask`
- `SingleSignOnSubtask`
- `StandardSubtask`
- `SurveyChoiceSelectionSubtask`
- `TopicsSelectorSubtask`
- `TweetActionListSubtask`
- `TweetSelectionUrtSubtask`
- `TypeaheadSearchSubtask`
- `UpdateUsersSubtask`
- `UploadImageSubtask`
- `UploadMediaSubtask`
- `UrtUserRecommendationsSubtask`
- `UsernameEntrySubtask`
- `WaitSpinnerSubtask`
- `WebModalSubtask`

## ホスト / URL（X・xAI系ドメインのみ） (259)

- `http://pbs.twimg.com/profile_images/1609367319825842176/GeTQ1KhA_normal.jpg`
- `http://x.ai`
- `https://abs.twimg.com/grok-finance-cards/ticker/`
- `https://abs.twimg.com/grok-sport-cards/`
- `https://abs.twimg.com/images/country-flags/circle/200/`
- `https://abs.twimg.com/responsive-web/client-web/Chirp-Medium.f8e2739a.woff2`
- `https://abs.twimg.com/responsive-web/client-web/Chirp-Regular.80fda27a.woff2`
- `https://abs.twimg.com/x-web/assets/mlb/MLB_Batter_Left_Base_v2.77355319ec4b.png`
- `https://abs.twimg.com/x-web/assets/mlb/MLB_Batter_Left_Team_Layer_v2.77b70ce43a45.png`
- `https://abs.twimg.com/x-web/assets/mlb/MLB_Batter_Right_Base_v2.40d072120fcc.png`
- `https://abs.twimg.com/x-web/assets/mlb/MLB_Batter_Right_Team_Layer_v2.b7d9baff1d2e.png`
- `https://accounts.x.ai/`
- `https://analytics.x.com/`
- `https://api.box.com/2.0/folders`
- `https://api.twitter.com/`
- `https://api.x.com/`
- `https://api.x.com/1.1/media/metadata/create.json`
- `https://api.x.com/2/badge_count/badge_count.json?supports_ntab_urt=1&include_xchat_count=1`
- `https://api.x.com/2/oauth2/authorize`
- `https://api.x.com/graphql`
- `https://app-builder-deployer.grok.com/`
- `https://assets.grok.com/`
- `https://assets.x.ai/`
- `https://auth.x.ai/`
- `https://auth.x.ai/oauth2/authorize?`
- `https://business.x.com/help/troubleshooting/faqs-about-brand-surveys`
- `https://call.x.com/`
- `https://call.x.com/book/`
- `https://call.x.com/preview`
- `https://caps.twitter.com`
- `https://caps.twitter.com/v2/cards/create.json`
- `https://computer-hub.grok.com/`
- `https://docs.x.ai/grok-bot/approvals-security-and-privacy`
- `https://docs.x.ai/grok/faq#usage--limits`
- `https://grok.com`
- `https://grok.com/`
- `https://grok.com/_data/v1/analytics`
- `https://grok.com/_worker/typeahead`
- `https://grok.com/bots/`
- `https://grok.com/connectors-oauth-exchange-code/`
- `https://grok.com/imagine`
- `https://grok.com/imagine/post/`
- `https://handles.x.com/`
- `https://help.twitter.com/en/about-personalization-across-your-devices`
- `https://help.twitter.com/en/safety-and-security/privacy-controls-for-tailored-ads`
- `https://help.twitter.com/forms/account-access/regain-access`
- `https://help.twitter.com/forms/dsa/report`
- `https://help.twitter.com/safety-and-security/email-and-phone-discoverability-settings`
- `https://help.twitter.com/using-twitter/communities`
- `https://help.twitter.com/using-twitter/communities#report-community`
- `https://help.twitter.com/using-twitter/super-follows#sfexpect`
- `https://help.x.com`
- `https://help.x.com/about-personalization-across-your-devices`
- `https://help.x.com/de/using-twitter/twitter-timeline`
- `https://help.x.com/en/managing-your-account/about-x-verified-accounts`
- `https://help.x.com/en/managing-your-account/how-to-use-passkey`
- `https://help.x.com/en/rules-and-policies/account-restoration`
- `https://help.x.com/en/rules-and-policies/real-person`
- `https://help.x.com/en/safety-and-security/report-x-impersonation`
- `https://help.x.com/en/using-x/about-chat`
- `https://help.x.com/en/using-x/about-grok#xchat`
- `https://help.x.com/en/using-x/direct-messages/audio-video-calls`
- `https://help.x.com/forms/privacy`
- `https://help.x.com/managing-your-account/about-twitter-verified-accounts`
- `https://help.x.com/managing-your-account/how-to-change-country-settings`
- `https://help.x.com/managing-your-account/suspended-twitter-accounts`
- `https://help.x.com/managing-your-account/two-factor-authentication`
- `https://help.x.com/managing-your-account/understanding-the-notifications-timeline`
- `https://help.x.com/managing-your-account/work-experience`
- `https://help.x.com/resources/accessibility`
- `https://help.x.com/resources/recommender-systems/for-you-home-timeline-recommendations`
- `https://help.x.com/rules-and-policies/authenticity`
- `https://help.x.com/rules-and-policies/media-policy`
- `https://help.x.com/rules-and-policies/twitter-rules`
- `https://help.x.com/rules-and-policies/verification-policy`
- `https://help.x.com/rules-and-policies/verification-policy#what`
- `https://help.x.com/rules-and-policies/x-cookies`
- `https://help.x.com/rules-and-policies/x-rules`
- `https://help.x.com/safety-and-security/data-through-partnerships`
- `https://help.x.com/safety-and-security/privacy-controls-for-tailored-ads`
- `https://help.x.com/safety-and-security/public-and-protected-posts`
- `https://help.x.com/safety-and-security/remove-x-profile-from-google-search`
- `https://help.x.com/using-twitter/automated-account-labels`
- `https://help.x.com/using-twitter/direct-messages#review-requests`
- `https://help.x.com/using-twitter/mentions-and-replies#hidden-reply`
- `https://help.x.com/using-twitter/spaces`
- `https://help.x.com/using-twitter/twitter-blue-help`
- `https://help.x.com/using-x/about-chat`
- `https://help.x.com/using-x/about-grok`
- `https://help.x.com/using-x/advanced-x-mute-options`
- `https://help.x.com/using-x/picture-descriptions`
- `https://help.x.com/using-x/upload-your-contacts-to-search-for-friends`
- `https://help.x.com/using-x/x-mute`
- `https://help.x.com/using-x/x-videos`
- `https://jf.x.com`
- `https://jf.x.com/images/money/claim.png`
- `https://legal.x.com/`
- `https://legal.x.com/ads-terms/us.html`
- `https://legal.x.com/en/purchaser-terms.html`
- `https://legal.x.com/imprint`
- `https://lite.x.com`
- `https://money.x.com/i/faq`
- `https://money.x.com/licenses`
- `https://pbs.twimg.com/card_img/1875070969682837504/K5cgTDoL?format=jpg&name=280x150`
- `https://pbs.twimg.com/ext_tw_video_thumb/pu/img/GP8oSZTAJAGOy80x.jpg`
- `https://pbs.twimg.com/ext_tw_video_thumb/pu/img/OzvDD-1TWg9sFc-p.jpg`
- `https://pbs.twimg.com/media/`
- `https://pbs.twimg.com/media/1.jpg`
- `https://pbs.twimg.com/media/GSBdORMaEAE19-w.jpg`
- `https://pbs.twimg.com/profile_images/`
- `https://pbs.twimg.com/profile_images/1609367319825842176/GeTQ1KhA_normal.jpg`
- `https://pbs.twimg.com/profile_images/1683899100922511378/5lY42eHs_normal.jpg`
- `https://pbs.twimg.com/profile_images/test2_normal.jpg`
- `https://pbs.twimg.com/profile_images/test_normal.jpg`
- `https://pbs.twimg.com/semantic_core_img/`
- `https://privacy.x.com`
- `https://realm-a.x.com/`
- `https://realm-b.x.com/`
- `https://signer.pscp.tv/`
- `https://support.twitter.com/articles/20170514`
- `https://t.co/`
- `https://t.co/2tikY2ZRu9`
- `https://t.co/AbCdEf1234`
- `https://t.co/LKbL0Asqtl`
- `https://t.co/abc123def456`
- `https://t.co/i7v6ISuba7`
- `https://t.co/media`
- `https://t.co/n0MgOwn8ck`
- `https://t.co/pBuv1ZMyrR`
- `https://t.co/robots.txt`
- `https://ton.twimg.com/spaces/`
- `https://ton.x.com/i/ton/data/xchat_media/`
- `https://ton.x.com/i/ton/data/xchat_media/(.*)/(.*)`
- `https://twitter.com`
- `https://twitter.com/`
- `https://twitter.com/account/authenticate_web_view`
- `https://twitter.com/i/js_inst?native=true`
- `https://twitter.com/i/spaces/`
- `https://twitter.com/lacidofil/status/1810549574064619879/video/1`
- `https://twitter.com/privacy`
- `https://twitter.com/tos#new`
- `https://upload.x.com/1.1/media/upload.json`
- `https://upload.x.com/1.1/media/upload.json?command=APPEND&media_id=`
- `https://upload.x.com/1.1/media/upload2.json`
- `https://video.twimg.com/ext_tw_video/avc1/320x320/a3ov55gbBhNgxa-y.mp4?tag=12`
- `https://video.twimg.com/ext_tw_video/avc1/320x568/1ZoHdaPeC0jFG0Fg.mp4?tag=12`
- `https://www.mapbox.com`
- `https://www.twitter.com/i/account_analytics`
- `https://x.ai/legal/grok-bot-terms`
- `https://x.ai/legal/privacy-policy`
- `https://x.ai/legal/x-subscription-terms-of-service`
- `https://x.ai/privacy-portal/`
- `https://x.com`
- `https://x.com/`
- `https://x.com/%s/status/%s/analytics`
- `https://x.com/account/`
- `https://x.com/account/access`
- `https://x.com/account/authenticate_web_view?redirect_url=%2Fi%2Fwebview-preload`
- `https://x.com/account/subscriptions`
- `https://x.com/fatima_alsaeed/status/1683656350046232600/photo/1`
- `https://x.com/i/`
- `https://x.com/i/account_analytics`
- `https://x.com/i/age_verification/error`
- `https://x.com/i/age_verification/successful`
- `https://x.com/i/article/`
- `https://x.com/i/articles`
- `https://x.com/i/birdwatch/t/`
- `https://x.com/i/broadcasts/`
- `https://x.com/i/broadcasts/0000000000000`
- `https://x.com/i/chat`
- `https://x.com/i/chat/`
- `https://x.com/i/chat/bots/`
- `https://x.com/i/chat/bots/account-oauth/callback`
- `https://x.com/i/chat/bots/default?template=black_friday`
- `https://x.com/i/chat/group_join/`
- `https://x.com/i/communities/`
- `https://x.com/i/communitynotes/contribute/`
- `https://x.com/i/communitynotes/noterequest/`
- `https://x.com/i/communitynotes/u/me`
- `https://x.com/i/connectors/oauth_callback`
- `https://x.com/i/election/`
- `https://x.com/i/election/race/`
- `https://x.com/i/epl/game/`
- `https://x.com/i/epl?page=home`
- `https://x.com/i/events/`
- `https://x.com/i/events?`
- `https://x.com/i/f1/game/`
- `https://x.com/i/f1?page=home`
- `https://x.com/i/grok`
- `https://x.com/i/grok/`
- `https://x.com/i/grok/share/`
- `https://x.com/i/grok?autoSubmit=true&source=xchat_ask_grok`
- `https://x.com/i/grok?conversation=`
- `https://x.com/i/grok?text=`
- `https://x.com/i/jf/`
- `https://x.com/i/jf/cards/finance/cashtagChart?tickers=`
- `https://x.com/i/jf/creators/revenue_sharing`
- `https://x.com/i/jf/creators/stripe_connect?source=money`
- `https://x.com/i/jf/creators/studio`
- `https://x.com/i/jf/creators/studio?source=money`
- `https://x.com/i/jf/creators/subscriptionsv2/dashboard/earnings`
- `https://x.com/i/lists/`
- `https://x.com/i/mlb/game/`
- `https://x.com/i/mlb?page=home`
- `https://x.com/i/money/account-invitation/`
- `https://x.com/i/money/transfer/`
- `https://x.com/i/money/transfer/(\w+)`
- `https://x.com/i/nba/game/`
- `https://x.com/i/nba?page=home`
- `https://x.com/i/ncaafb`
- `https://x.com/i/ncaafb/game/`
- `https://x.com/i/ncaafb?page=home`
- `https://x.com/i/nfl`
- `https://x.com/i/nfl/game/`
- `https://x.com/i/nfl?page=home`
- `https://x.com/i/nhl/game/`
- `https://x.com/i/nhl?page=home`
- `https://x.com/i/premium/benefits/`
- `https://x.com/i/premium_sign_up/successful`
- `https://x.com/i/premium_sign_up?referring_page=`
- `https://x.com/i/radar`
- `https://x.com/i/radar/`
- `https://x.com/i/reports/`
- `https://x.com/i/safety/notifications/appealable_label`
- `https://x.com/i/safety/report_story`
- `https://x.com/i/safety/report_story_start`
- `https://x.com/i/spaces/`
- `https://x.com/i/status/`
- `https://x.com/i/trending/`
- `https://x.com/i/user/`
- `https://x.com/i/web/status/`
- `https://x.com/i/webview-preload`
- `https://x.com/intent/post`
- `https://x.com/intent/user?screen_name=`
- `https://x.com/login`
- `https://x.com/messages`
- `https://x.com/messages/compose?recipient_id=`
- `https://x.com/messages/compose?recipient_id=1399766153053061121`
- `https://x.com/privacy`
- `https://x.com/search?`
- `https://x.com/search?q=`
- `https://x.com/settings/account`
- `https://x.com/settings/account/id_verification`
- `https://x.com/settings/account/id_verification/error`
- `https://x.com/settings/account/id_verification/start`
- `https://x.com/settings/account/login_verification/security_keys`
- `https://x.com/settings/apps_and_sessions`
- `https://x.com/settings/content_you_see`
- `https://x.com/settings/delegate`
- `https://x.com/settings/download_your_data`
- `https://x.com/settings/monetization`
- `https://x.com/settings/profile_customization`
- `https://x.com/settings/search`
- `https://x.com/settings/subscription`
- `https://x.com/settings/your_twitter_data`
- `https://x.com/source/status/99/video/1?t=3,8`
- `https://x.com/tos`
- `https://x.com/unavailable/status/`
- `https://x.com/webview/about-ads?aid=`

