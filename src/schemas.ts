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
    limit: z.number().min(1).max(100).optional().default(50)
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