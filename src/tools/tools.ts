import { Client } from "discord.js";
import { z } from "zod";
import { ToolResponse, ToolContext, ToolHandler } from "./types.js";
import { loginHandler } from './login.js';
import { sendMessageHandler } from './send-message.js';
import {
  getForumChannelsHandler,
  createForumPostHandler,
  getForumPostHandler,
  replyToForumHandler,
  listForumThreadsHandler,
  deleteForumPostHandler
} from './forum.js';
import {
  createTextChannelHandler,
  deleteChannelHandler,
  readMessagesHandler,
  createCategoryHandler,
  editCategoryHandler,
  deleteCategoryHandler,
  findChannelHandler,
  listChannelsHandler,
  renameChannelHandler,
  moveChannelToCategoryHandler,
  findCategoryHandler,
  listCategoriesHandler,
  editTextChannelHandler,
  createVoiceChannelHandler,
  editVoiceChannelHandler,
  createForumChannelHandler,
  editForumChannelHandler,
  createStageChannelHandler,
  createAnnouncementChannelHandler
} from './channel.js';
import { 
  getServerInfoHandler, 
  listServersHandler,
  searchMessagesHandler
} from "./server.js";
import {
  addReactionHandler,
  addMultipleReactionsHandler,
  removeReactionHandler,
  deleteMessageHandler
} from './reactions.js';
import {
  createWebhookHandler,
  sendWebhookMessageHandler,
  editWebhookHandler,
  deleteWebhookHandler
} from './webhooks.js';
import {
  getUserIdByNameHandler,
  kickUserHandler,
  banUserHandler,
  unbanUserHandler,
  addRoleToUserHandler,
  removeRoleFromUserHandler,
  getMemberInfoHandler,
  listMembersHandler,
  setNicknameHandler,
  timeoutUserHandler,
  removeTimeoutHandler,
  getMemberRolesHandler,
  moveMemberVoiceHandler
} from './members.js';
import {
  editMessageHandler,
  pinMessageHandler,
  unpinMessageHandler,
  getPinnedMessagesHandler,
  bulkDeleteMessagesHandler,
  crosspostMessageHandler,
  createPollHandler
} from './messages.js';
import {
  createThreadHandler,
  createThreadInForumHandler,
  archiveThreadHandler,
  unarchiveThreadHandler,
  lockThreadHandler,
  unlockThreadHandler,
  pinThreadHandler
} from './threads.js';
import {
  listEmojisHandler,
  createEmojiHandler,
  deleteEmojiHandler,
  listStickersHandler
} from './emojis.js';
import {
  createEventHandler,
  editEventHandler,
  deleteEventHandler,
  listEventsHandler,
  getEventUsersHandler
} from './events.js';
import {
  listBansHandler,
  getBanInfoHandler,
  listActiveTimeoutsHandler
} from './moderation.js';
import {
  setRolePositionHandler,
  getRoleMembersHandler,
  bulkAssignRoleHandler
} from './role-extensions.js';
import {
  muteUserHandler,
  deafenUserHandler,
  getVoiceChannelMembersHandler,
  createStageInstanceHandler,
  editStageInstanceHandler
} from './voice.js';
import {
  setServerIconHandler,
  setServerBannerHandler,
  getServerIntegrationsHandler,
  getServerPreviewHandler,
  getVanityURLHandler,
  setVanityURLHandler,
  getWidgetSettingsHandler,
  setWidgetSettingsHandler,
  getWelcomeScreenHandler,
  setWelcomeScreenHandler,
  createServerTemplateHandler,
  getOnboardingHandler,
  setOnboardingHandler
} from './server-custom.js';
import {
  listRolesHandler,
  createRoleHandler,
  deleteRoleHandler,
  editRoleHandler
} from './roles.js';
import {
  editServerSettingsHandler,
  createInviteHandler,
  listInvitesHandler,
  deleteInviteHandler,
  getAuditLogsHandler
} from './guild.js';
import {
  setChannelPermissionsHandler,
  resetPermissionsHandler
} from './permissions.js';

// Export tool handlers
export {
  loginHandler,
  sendMessageHandler,
  getForumChannelsHandler,
  createForumPostHandler,
  getForumPostHandler,
  replyToForumHandler,
  listForumThreadsHandler,
  deleteForumPostHandler,
  createTextChannelHandler,
  deleteChannelHandler,
  readMessagesHandler,
  getServerInfoHandler,
  addReactionHandler,
  addMultipleReactionsHandler,
  removeReactionHandler,
  deleteMessageHandler,
  createWebhookHandler,
  sendWebhookMessageHandler,
  editWebhookHandler,
  deleteWebhookHandler,
  createCategoryHandler,
  editCategoryHandler,
  deleteCategoryHandler,
  listServersHandler,
  searchMessagesHandler,
  findChannelHandler,
  listChannelsHandler,
  renameChannelHandler,
  moveChannelToCategoryHandler,
  findCategoryHandler,
  listCategoriesHandler,
  getUserIdByNameHandler,
  kickUserHandler,
  banUserHandler,
  unbanUserHandler,
  addRoleToUserHandler,
  removeRoleFromUserHandler,
  listRolesHandler,
  createRoleHandler,
  deleteRoleHandler,
  editRoleHandler,
  editServerSettingsHandler,
  createInviteHandler,
  listInvitesHandler,
  deleteInviteHandler,
  getAuditLogsHandler,
  setChannelPermissionsHandler,
  resetPermissionsHandler,
  editTextChannelHandler,
  createVoiceChannelHandler,
  editVoiceChannelHandler,
  createForumChannelHandler,
  editForumChannelHandler,
  createStageChannelHandler,
  createAnnouncementChannelHandler,
  getMemberInfoHandler,
  listMembersHandler,
  setNicknameHandler,
  timeoutUserHandler,
  removeTimeoutHandler,
  getMemberRolesHandler,
  moveMemberVoiceHandler,
  editMessageHandler,
  pinMessageHandler,
  unpinMessageHandler,
  getPinnedMessagesHandler,
  bulkDeleteMessagesHandler,
  crosspostMessageHandler,
  createThreadHandler,
  createThreadInForumHandler,
  archiveThreadHandler,
  unarchiveThreadHandler,
  lockThreadHandler,
  unlockThreadHandler,
  pinThreadHandler,
  listEmojisHandler,
  createEmojiHandler,
  deleteEmojiHandler,
  listStickersHandler,
  createEventHandler,
  editEventHandler,
  deleteEventHandler,
  listEventsHandler,
  getEventUsersHandler,
  listBansHandler,
  getBanInfoHandler,
  listActiveTimeoutsHandler,
  createPollHandler,
  setRolePositionHandler,
  getRoleMembersHandler,
  bulkAssignRoleHandler,
  muteUserHandler,
  deafenUserHandler,
  getVoiceChannelMembersHandler,
  createStageInstanceHandler,
  editStageInstanceHandler,
  setServerIconHandler,
  setServerBannerHandler,
  getServerIntegrationsHandler,
  getServerPreviewHandler,
  getVanityURLHandler,
  setVanityURLHandler,
  getWidgetSettingsHandler,
  setWidgetSettingsHandler,
  getWelcomeScreenHandler,
  setWelcomeScreenHandler,
  createServerTemplateHandler,
  getOnboardingHandler,
  setOnboardingHandler
};

// Export common types
export { ToolResponse, ToolContext, ToolHandler };

// Create tool context
export function createToolContext(client: Client): ToolContext {
  return { client };
} 