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
  listCategoriesHandler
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
  removeRoleFromUserHandler
} from './members.js';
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
  resetPermissionsHandler
};

// Export common types
export { ToolResponse, ToolContext, ToolHandler };

// Create tool context
export function createToolContext(client: Client): ToolContext {
  return { client };
} 