import { z } from "zod";

export const DiscordLoginSchema = z.object({
    token: z.string().optional()
});

export const SendMessageSchema = z.object({
    channelId: z.string(),
    message: z.string(),
    replyToMessageId: z.string().optional()
});

export const GetForumChannelsSchema = z.object({
    guildId: z.string()
});

export const CreateForumPostSchema = z.object({
    forumChannelId: z.string(),
    title: z.string(),
    content: z.string(),
    tags: z.array(z.string()).optional()
});

export const GetForumPostSchema = z.object({
    threadId: z.string()
});

export const ReplyToForumSchema = z.object({
    threadId: z.string(),
    message: z.string()
});

export const CreateTextChannelSchema = z.object({
    guildId: z.string(),
    channelName: z.string(),
    topic: z.string().optional(),
    reason: z.string().optional()
});

// Category schemas
export const CreateCategorySchema = z.object({
    guildId: z.string(),
    name: z.string(),
    position: z.number().optional(),
    reason: z.string().optional()
});

export const EditCategorySchema = z.object({
    categoryId: z.string(),
    name: z.string().optional(),
    position: z.number().optional(),
    reason: z.string().optional()
});

export const DeleteCategorySchema = z.object({
    categoryId: z.string(),
    reason: z.string().optional()
});

export const DeleteChannelSchema = z.object({
    channelId: z.string(),
    reason: z.string().optional()
});

export const ReadMessagesSchema = z.object({
    channelId: z.string(),
    limit: z.number().min(1).max(100).optional().default(50),
    before: z.string().optional(),
    after: z.string().optional(),
    around: z.string().optional()
});

export const GetServerInfoSchema = z.object({
    guildId: z.string()
});

export const AddReactionSchema = z.object({
    channelId: z.string(),
    messageId: z.string(),
    emoji: z.string()
});

export const AddMultipleReactionsSchema = z.object({
    channelId: z.string(),
    messageId: z.string(),
    emojis: z.array(z.string())
});

export const RemoveReactionSchema = z.object({
    channelId: z.string(),
    messageId: z.string(),
    emoji: z.string(),
    userId: z.string().optional()
});

export const ListForumThreadsSchema = z.object({
    forumChannelId: z.string(),
    includeArchived: z.boolean().optional().default(true),
    limit: z.number().min(1).max(100).optional().default(100)
});

export const DeleteForumPostSchema = z.object({
    threadId: z.string(),
    reason: z.string().optional()
});

export const DeleteMessageSchema = z.object({
    channelId: z.string(),
    messageId: z.string(),
    reason: z.string().optional()
});

export const CreateWebhookSchema = z.object({
    channelId: z.string(),
    name: z.string(),
    avatar: z.string().optional(),
    reason: z.string().optional()
});

export const SendWebhookMessageSchema = z.object({
    webhookId: z.string(),
    webhookToken: z.string(),
    content: z.string(),
    username: z.string().optional(),
    avatarURL: z.string().optional(),
    threadId: z.string().optional()
});

export const EditWebhookSchema = z.object({
    webhookId: z.string(),
    webhookToken: z.string().optional(),
    name: z.string().optional(),
    avatar: z.string().optional(),
    channelId: z.string().optional(),
    reason: z.string().optional()
});

export const DeleteWebhookSchema = z.object({
    webhookId: z.string(),
    webhookToken: z.string().optional(),
    reason: z.string().optional()
});

export const ListServersSchema = z.object({});

export const SearchMessagesSchema = z.object({
  guildId: z.string().min(1, "guildId is required"),
  // Optional filters
  content: z.string().optional(),
  authorId: z.string().optional(),
  mentions: z.string().optional(),
  has: z.enum(['link','embed','file','poll','image','video','sound','sticker','snapshot']).optional(),
  maxId: z.string().optional(),
  minId: z.string().optional(),
  channelId: z.string().optional(),
  pinned: z.boolean().optional(),
  authorType: z.enum(['user','bot','webhook']).optional(),
  sortBy: z.enum(['timestamp','relevance']).optional(),
  sortOrder: z.enum(['desc','asc']).optional(),
  limit: z.number().min(1).max(100).default(25).optional(),
  offset: z.number().min(0).default(0).optional()
});

// Channel management schemas
export const FindChannelSchema = z.object({
  guildId: z.string(),
  name: z.string().optional(),
  type: z.enum(['GuildText', 'GuildVoice', 'GuildCategory', 'GuildAnnouncement', 'GuildForum', 'GuildStageVoice']).optional()
});

export const ListChannelsSchema = z.object({
  guildId: z.string(),
  type: z.enum(['GuildText', 'GuildVoice', 'GuildCategory', 'GuildAnnouncement', 'GuildForum', 'GuildStageVoice']).optional()
});

export const RenameChannelSchema = z.object({
  channelId: z.string(),
  newName: z.string(),
  reason: z.string().optional()
});

export const MoveChannelToCategorySchema = z.object({
  channelId: z.string(),
  categoryId: z.string().nullable(),
  reason: z.string().optional()
});

export const FindCategorySchema = z.object({
  guildId: z.string(),
  name: z.string().optional()
});

export const ListCategoriesSchema = z.object({
  guildId: z.string(),
  includeChannels: z.boolean().optional().default(false)
});

// Member management schemas
export const GetUserIdByNameSchema = z.object({
  guildId: z.string(),
  username: z.string(),
  discriminator: z.string().optional()
});

export const KickUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string().optional()
});

export const BanUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string().optional(),
  deleteMessageSeconds: z.number().optional()
});

export const UnbanUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string().optional()
});

export const AddRoleToUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  roleId: z.string(),
  reason: z.string().optional()
});

export const RemoveRoleFromUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  roleId: z.string(),
  reason: z.string().optional()
});

// Role management schemas
export const ListRolesSchema = z.object({
  guildId: z.string()
});

export const CreateRoleSchema = z.object({
  guildId: z.string(),
  name: z.string(),
  color: z.number().optional(),
  hoist: z.boolean().optional(),
  mentionable: z.boolean().optional(),
  permissions: z.array(z.string()).optional(),
  reason: z.string().optional()
});

export const EditRoleSchema = z.object({
  guildId: z.string(),
  roleId: z.string(),
  name: z.string().optional(),
  color: z.number().optional(),
  hoist: z.boolean().optional(),
  mentionable: z.boolean().optional(),
  permissions: z.array(z.string()).optional(),
  reason: z.string().optional()
});

export const DeleteRoleSchema = z.object({
  guildId: z.string(),
  roleId: z.string(),
  reason: z.string().optional()
});

// Guild/Server management schemas
export const EditServerSettingsSchema = z.object({
  guildId: z.string(),
  name: z.string().optional(),
  description: z.string().optional(),
  icon: z.string().optional(),
  banner: z.string().optional(),
  verificationLevel: z.number().min(0).max(4).optional(),
  defaultMessageNotifications: z.number().min(0).max(1).optional(),
  explicitContentFilter: z.number().min(0).max(2).optional(),
  reason: z.string().optional()
});

export const CreateInviteSchema = z.object({
  channelId: z.string(),
  maxAge: z.number().optional(),
  maxUses: z.number().optional(),
  temporary: z.boolean().optional(),
  unique: z.boolean().optional(),
  reason: z.string().optional()
});

export const ListInvitesSchema = z.object({
  guildId: z.string()
});

export const DeleteInviteSchema = z.object({
  inviteCode: z.string(),
  reason: z.string().optional()
});

export const GetAuditLogsSchema = z.object({
  guildId: z.string(),
  limit: z.number().min(1).max(100).optional().default(50),
  userId: z.string().optional(),
  actionType: z.number().optional()
});

// Permission management schemas
export const SetChannelPermissionsSchema = z.object({
  channelId: z.string(),
  targetId: z.string(),
  targetType: z.enum(['role', 'member']),
  allow: z.array(z.string()).optional(),
  deny: z.array(z.string()).optional(),
  reason: z.string().optional()
});

export const ResetPermissionsSchema = z.object({
  channelId: z.string(),
  targetId: z.string(),
  reason: z.string().optional()
});

// Advanced channel schemas
export const EditTextChannelSchema = z.object({
  channelId: z.string(),
  name: z.string().optional(),
  topic: z.string().optional(),
  nsfw: z.boolean().optional(),
  slowmode: z.number().min(0).max(21600).optional(),
  reason: z.string().optional()
});

export const CreateVoiceChannelSchema = z.object({
  guildId: z.string(),
  name: z.string(),
  bitrate: z.number().min(8000).max(384000).optional(),
  userLimit: z.number().min(0).max(99).optional(),
  parentId: z.string().optional(),
  reason: z.string().optional()
});

export const EditVoiceChannelSchema = z.object({
  channelId: z.string(),
  name: z.string().optional(),
  bitrate: z.number().min(8000).max(384000).optional(),
  userLimit: z.number().min(0).max(99).optional(),
  reason: z.string().optional()
});

export const CreateForumChannelSchema = z.object({
  guildId: z.string(),
  name: z.string(),
  topic: z.string().optional(),
  parentId: z.string().optional(),
  reason: z.string().optional()
});

export const EditForumChannelSchema = z.object({
  channelId: z.string(),
  name: z.string().optional(),
  topic: z.string().optional(),
  reason: z.string().optional()
});

export const CreateStageChannelSchema = z.object({
  guildId: z.string(),
  name: z.string(),
  topic: z.string().optional(),
  parentId: z.string().optional(),
  reason: z.string().optional()
});

export const CreateAnnouncementChannelSchema = z.object({
  guildId: z.string(),
  name: z.string(),
  topic: z.string().optional(),
  parentId: z.string().optional(),
  reason: z.string().optional()
});

// Message management schemas
export const EditMessageSchema = z.object({
  channelId: z.string(),
  messageId: z.string(),
  content: z.string()
});

export const PinMessageSchema = z.object({
  channelId: z.string(),
  messageId: z.string(),
  reason: z.string().optional()
});

export const UnpinMessageSchema = z.object({
  channelId: z.string(),
  messageId: z.string(),
  reason: z.string().optional()
});

export const GetPinnedMessagesSchema = z.object({
  channelId: z.string()
});

export const BulkDeleteMessagesSchema = z.object({
  channelId: z.string(),
  messageIds: z.array(z.string()).optional(),
  amount: z.number().min(2).max(100).optional(),
  filterBots: z.boolean().optional(),
  filterUsers: z.boolean().optional(),
  reason: z.string().optional()
});

export const CrosspostMessageSchema = z.object({
  channelId: z.string(),
  messageId: z.string()
});

// Advanced member schemas
export const GetMemberInfoSchema = z.object({
  guildId: z.string(),
  userId: z.string()
});

export const ListMembersSchema = z.object({
  guildId: z.string(),
  limit: z.number().min(1).max(1000).optional().default(100)
});

export const SetNicknameSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  nickname: z.string().nullable(),
  reason: z.string().optional()
});

export const TimeoutUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  duration: z.number().min(1).max(2419200), // Max 28 days in seconds
  reason: z.string().optional()
});

export const RemoveTimeoutSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  reason: z.string().optional()
});

export const GetMemberRolesSchema = z.object({
  guildId: z.string(),
  userId: z.string()
});

export const MoveMemberVoiceSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  channelId: z.string().nullable(),
  reason: z.string().optional()
});

// Thread management schemas
export const CreateThreadSchema = z.object({
  channelId: z.string(),
  messageId: z.string(),
  name: z.string().min(1).max(100),
  autoArchiveDuration: z.number().optional(),
  reason: z.string().optional()
});

export const CreateThreadInForumSchema = z.object({
  channelId: z.string(),
  name: z.string().min(1).max(100),
  message: z.string(),
  autoArchiveDuration: z.number().optional(),
  reason: z.string().optional()
});

export const ArchiveThreadSchema = z.object({
  threadId: z.string(),
  locked: z.boolean().optional(),
  reason: z.string().optional()
});

export const UnarchiveThreadSchema = z.object({
  threadId: z.string(),
  reason: z.string().optional()
});

export const LockThreadSchema = z.object({
  threadId: z.string(),
  reason: z.string().optional()
});

export const UnlockThreadSchema = z.object({
  threadId: z.string(),
  reason: z.string().optional()
});

export const PinThreadSchema = z.object({
  threadId: z.string(),
  pinned: z.boolean(),
  reason: z.string().optional()
});

// Emoji and sticker schemas
export const ListEmojisSchema = z.object({
  guildId: z.string()
});

export const CreateEmojiSchema = z.object({
  guildId: z.string(),
  name: z.string().min(2).max(32),
  imageUrl: z.string(),
  reason: z.string().optional()
});

export const DeleteEmojiSchema = z.object({
  guildId: z.string(),
  emojiId: z.string(),
  reason: z.string().optional()
});

export const ListStickersSchema = z.object({
  guildId: z.string()
});

// Scheduled event schemas
export const CreateEventSchema = z.object({
  guildId: z.string(),
  name: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  scheduledStartTime: z.string(),
  scheduledEndTime: z.string().optional(),
  channelId: z.string().optional(),
  location: z.string().max(100).optional(),
  reason: z.string().optional()
});

export const EditEventSchema = z.object({
  guildId: z.string(),
  eventId: z.string(),
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(1000).optional(),
  scheduledStartTime: z.string().optional(),
  scheduledEndTime: z.string().optional(),
  channelId: z.string().optional(),
  location: z.string().max(100).optional(),
  reason: z.string().optional()
});

export const DeleteEventSchema = z.object({
  guildId: z.string(),
  eventId: z.string(),
  reason: z.string().optional()
});

export const ListEventsSchema = z.object({
  guildId: z.string()
});

export const GetEventUsersSchema = z.object({
  guildId: z.string(),
  eventId: z.string(),
  limit: z.number().min(1).max(100).optional()
});

// Moderation schemas
export const ListBansSchema = z.object({
  guildId: z.string(),
  limit: z.number().min(1).max(1000).optional()
});

export const GetBanInfoSchema = z.object({
  guildId: z.string(),
  userId: z.string()
});

export const ListActiveTimeoutsSchema = z.object({
  guildId: z.string()
});

// Poll schema
export const CreatePollSchema = z.object({
  channelId: z.string(),
  question: z.string().min(1).max(300),
  answers: z.array(z.string().min(1).max(55)).min(2).max(10),
  duration: z.number().min(1).max(168).optional(), // 1-168 hours (7 days)
  allowMultiselect: z.boolean().optional()
});

// Role extensions schemas
export const SetRolePositionSchema = z.object({
  guildId: z.string(),
  roleId: z.string(),
  position: z.number().min(0),
  reason: z.string().optional()
});

export const GetRoleMembersSchema = z.object({
  guildId: z.string(),
  roleId: z.string(),
  limit: z.number().min(1).max(1000).optional()
});

export const BulkAssignRoleSchema = z.object({
  guildId: z.string(),
  roleId: z.string(),
  userIds: z.array(z.string()).min(1).max(100),
  reason: z.string().optional()
});

// Voice moderation schemas
export const MuteUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  muted: z.boolean(),
  reason: z.string().optional()
});

export const DeafenUserSchema = z.object({
  guildId: z.string(),
  userId: z.string(),
  deafened: z.boolean(),
  reason: z.string().optional()
});

export const GetVoiceChannelMembersSchema = z.object({
  guildId: z.string(),
  channelId: z.string()
});

export const CreateStageInstanceSchema = z.object({
  guildId: z.string(),
  channelId: z.string(),
  topic: z.string().min(1).max(120),
  sendStartNotification: z.boolean().optional(),
  reason: z.string().optional()
});

export const EditStageInstanceSchema = z.object({
  guildId: z.string(),
  channelId: z.string(),
  topic: z.string().min(1).max(120),
  reason: z.string().optional()
});

// Server customization schemas
export const SetServerIconSchema = z.object({
  guildId: z.string(),
  iconUrl: z.string(),
  reason: z.string().optional()
});

export const SetServerBannerSchema = z.object({
  guildId: z.string(),
  bannerUrl: z.string(),
  reason: z.string().optional()
});

export const GetServerIntegrationsSchema = z.object({
  guildId: z.string()
});

// Server preview and vanity schemas
export const GetServerPreviewSchema = z.object({
  guildId: z.string()
});

export const GetVanityURLSchema = z.object({
  guildId: z.string()
});

export const SetVanityURLSchema = z.object({
  guildId: z.string(),
  code: z.string().min(2).max(32),
  reason: z.string().optional()
});

// Widget schemas
export const GetWidgetSettingsSchema = z.object({
  guildId: z.string()
});

export const SetWidgetSettingsSchema = z.object({
  guildId: z.string(),
  enabled: z.boolean(),
  channelId: z.string().optional(),
  reason: z.string().optional()
});

// Welcome screen schemas
export const GetWelcomeScreenSchema = z.object({
  guildId: z.string()
});

export const SetWelcomeScreenSchema = z.object({
  guildId: z.string(),
  enabled: z.boolean(),
  description: z.string().max(140).optional(),
  welcomeChannels: z.array(z.object({
    channelId: z.string(),
    description: z.string().max(50),
    emojiId: z.string().optional(),
    emojiName: z.string().optional()
  })).max(5).optional(),
  reason: z.string().optional()
});

// Template schema
export const CreateServerTemplateSchema = z.object({
  guildId: z.string(),
  name: z.string().min(1).max(100),
  description: z.string().max(120).optional()
});

// Onboarding schemas
export const GetOnboardingSchema = z.object({
  guildId: z.string()
});

export const SetOnboardingSchema = z.object({
  guildId: z.string(),
  enabled: z.boolean(),
  prompts: z.array(z.any()).optional(),
  defaultChannelIds: z.array(z.string()).optional(),
  reason: z.string().optional()
});
