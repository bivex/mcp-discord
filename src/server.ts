import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { Client } from "discord.js";
import { z } from "zod";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { toolList } from './toolList.js';
import {
  // ==== Auth ====
  loginHandler,

  // ==== Messages ====
  sendMessageHandler,
  readMessagesHandler,
  searchMessagesHandler,
  deleteMessageHandler,
  bulkDeleteMessagesHandler,
  editMessageHandler,
  pinMessageHandler,
  unpinMessageHandler,
  getPinnedMessagesHandler,
  crosspostMessageHandler,

  // ==== Reactions ====
  addReactionHandler,
  addMultipleReactionsHandler,
  removeReactionHandler,

  // ==== Channels: Text ====
  createTextChannelHandler,
  editTextChannelHandler,
  deleteChannelHandler,
  listChannelsHandler,
  findChannelHandler,
  renameChannelHandler,
  moveChannelToCategoryHandler,

  // ==== Channels: Voice ====
  createVoiceChannelHandler,
  editVoiceChannelHandler,
  getVoiceChannelMembersHandler,

  // ==== Channels: Forum ====
  getForumChannelsHandler,
  createForumChannelHandler,
  editForumChannelHandler,
  createForumPostHandler,
  getForumPostHandler,
  replyToForumHandler,
  listForumThreadsHandler,
  deleteForumPostHandler,

  // ==== Threads ====
  createThreadHandler,
  createThreadInForumHandler,
  archiveThreadHandler,
  unarchiveThreadHandler,
  lockThreadHandler,
  unlockThreadHandler,
  pinThreadHandler,

  // ==== Categories ====
  createCategoryHandler,
  editCategoryHandler,
  deleteCategoryHandler,
  listCategoriesHandler,
  findCategoryHandler,

  // ==== Server Info & Settings ====
  getServerInfoHandler,
  editServerSettingsHandler,
  listServersHandler,
  getServerPreviewHandler,
  getServerIntegrationsHandler,
  setServerIconHandler,
  setServerBannerHandler,
  getWidgetSettingsHandler,
  setWidgetSettingsHandler,
  getWelcomeScreenHandler,
  setWelcomeScreenHandler,
  getOnboardingHandler,
  setOnboardingHandler,
  createServerTemplateHandler,

  // ==== Invites ====
  createInviteHandler,
  listInvitesHandler,
  deleteInviteHandler,
  getVanityURLHandler,
  setVanityURLHandler,

  // ==== Webhooks ====
  createWebhookHandler,
  sendWebhookMessageHandler,
  editWebhookHandler,
  deleteWebhookHandler,

  // ==== Roles ====
  createRoleHandler,
  deleteRoleHandler,
  editRoleHandler,
  listRolesHandler,
  addRoleToUserHandler,
  removeRoleFromUserHandler,
  setRolePositionHandler,
  bulkAssignRoleHandler,
  getRoleMembersHandler,

  // ==== Users & Moderation ====
  getUserIdByNameHandler,
  getMemberInfoHandler,
  listMembersHandler,
  getMemberRolesHandler,
  kickUserHandler,
  banUserHandler,
  unbanUserHandler,
  listBansHandler,
  getBanInfoHandler,
  timeoutUserHandler,
  removeTimeoutHandler,
  listActiveTimeoutsHandler,
  muteUserHandler,
  deafenUserHandler,
  moveMemberVoiceHandler,
  setNicknameHandler,

  // ==== Permission Management ====
  setChannelPermissionsHandler,
  resetPermissionsHandler,

  // ==== Emojis & Stickers ====
  listEmojisHandler,
  createEmojiHandler,
  deleteEmojiHandler,
  listStickersHandler,

  // ==== Events ====
  createEventHandler,
  editEventHandler,
  deleteEventHandler,
  listEventsHandler,
  getEventUsersHandler,

  // ==== Polls ====
  createPollHandler,

  // ==== Stage Channels ====
  createStageChannelHandler,
  createAnnouncementChannelHandler,
  createStageInstanceHandler,
  editStageInstanceHandler,

  // ==== Audit Logs ====
  getAuditLogsHandler,

  // ==== Context Creation ====
  createToolContext
} from './tools/tools.js';

import { MCPTransport } from './transport.js';
import { info, error } from './logger.js';

export class DiscordMCPServer {
  private server: Server;
  private toolContext: ReturnType<typeof createToolContext>;
  private clientStatusInterval: NodeJS.Timeout | null = null;

  constructor(
    private client: Client, 
    private transport: MCPTransport
  ) {
    this.server = new Server(
      {
        name: "MCP-Discord",
        version: "1.0.0"
      },
      {
        capabilities: {
          tools: {}
        }
      }
    );

    this.toolContext = createToolContext(client);
    this.setupHandlers();
  }

  private setupHandlers() {
    // Set up the tool list
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: toolList
      };
    });

    // Handle tool execution requests
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        let toolResponse;
        switch (name) {
          case "discord_create_category":
            toolResponse = await createCategoryHandler(args, this.toolContext);
            return toolResponse;
          case "discord_edit_category":
            toolResponse = await editCategoryHandler(args, this.toolContext);
            return toolResponse;
          case "discord_delete_category":
            toolResponse = await deleteCategoryHandler(args, this.toolContext);
            return toolResponse;

          case "discord_login": toolResponse = await loginHandler(args, this.toolContext);
            this.logClientState("after discord_login handler");
            return toolResponse;

          case "discord_send":
            this.logClientState("before discord_send handler");
            toolResponse = await sendMessageHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_forum_channels":
            this.logClientState("before discord_get_forum_channels handler");
            toolResponse = await getForumChannelsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_forum_post":
            this.logClientState("before discord_create_forum_post handler");
            toolResponse = await createForumPostHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_forum_post":
            this.logClientState("before discord_get_forum_post handler");
            toolResponse = await getForumPostHandler(args, this.toolContext);
            return toolResponse;

          case "discord_reply_to_forum":
            this.logClientState("before discord_reply_to_forum handler");
            toolResponse = await replyToForumHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_forum_post":
            this.logClientState("before discord_delete_forum_post handler");
            toolResponse = await deleteForumPostHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_forum_threads":
            this.logClientState("before discord_list_forum_threads handler");
            toolResponse = await listForumThreadsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_text_channel":
            this.logClientState("before discord_create_text_channel handler");
            toolResponse = await createTextChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_channel":
            this.logClientState("before discord_delete_channel handler");
            toolResponse = await deleteChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_read_messages":
            this.logClientState("before discord_read_messages handler");
            toolResponse = await readMessagesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_server_info":
            this.logClientState("before discord_get_server_info handler");
            toolResponse = await getServerInfoHandler(args, this.toolContext);
            return toolResponse;

          case "discord_add_reaction":
            this.logClientState("before discord_add_reaction handler");
            toolResponse = await addReactionHandler(args, this.toolContext);
            return toolResponse;

          case "discord_add_multiple_reactions":
            this.logClientState("before discord_add_multiple_reactions handler");
            toolResponse = await addMultipleReactionsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_remove_reaction":
            this.logClientState("before discord_remove_reaction handler");
            toolResponse = await removeReactionHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_message":
            this.logClientState("before discord_delete_message handler");
            toolResponse = await deleteMessageHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_webhook":
            this.logClientState("before discord_create_webhook handler");
            toolResponse = await createWebhookHandler(args, this.toolContext);
            return toolResponse;

          case "discord_send_webhook_message":
            this.logClientState("before discord_send_webhook_message handler");
            toolResponse = await sendWebhookMessageHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_webhook":
            this.logClientState("before discord_edit_webhook handler");
            toolResponse = await editWebhookHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_webhook":
            this.logClientState("before discord_delete_webhook handler");
            toolResponse = await deleteWebhookHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_servers":
            this.logClientState("before discord_list_servers handler");
            toolResponse = await listServersHandler(args, this.toolContext);
            return toolResponse;

          case "discord_search_messages":
            this.logClientState("before discord_search_messages handler");
            toolResponse = await searchMessagesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_find_channel":
            toolResponse = await findChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_channels":
            toolResponse = await listChannelsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_rename_channel":
            toolResponse = await renameChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_move_channel_to_category":
            toolResponse = await moveChannelToCategoryHandler(args, this.toolContext);
            return toolResponse;

          case "discord_find_category":
            toolResponse = await findCategoryHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_categories":
            toolResponse = await listCategoriesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_user_id_by_name":
            toolResponse = await getUserIdByNameHandler(args, this.toolContext);
            return toolResponse;

          case "discord_kick_user":
            toolResponse = await kickUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_ban_user":
            toolResponse = await banUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_unban_user":
            toolResponse = await unbanUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_add_role_to_user":
            toolResponse = await addRoleToUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_remove_role_from_user":
            toolResponse = await removeRoleFromUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_roles":
            toolResponse = await listRolesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_role":
            toolResponse = await createRoleHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_role":
            toolResponse = await editRoleHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_role":
            toolResponse = await deleteRoleHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_server_settings":
            toolResponse = await editServerSettingsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_invite":
            toolResponse = await createInviteHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_invites":
            toolResponse = await listInvitesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_invite":
            toolResponse = await deleteInviteHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_audit_logs":
            toolResponse = await getAuditLogsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_channel_permissions":
            toolResponse = await setChannelPermissionsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_reset_permissions":
            toolResponse = await resetPermissionsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_text_channel":
            toolResponse = await editTextChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_voice_channel":
            toolResponse = await createVoiceChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_voice_channel":
            toolResponse = await editVoiceChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_forum_channel":
            toolResponse = await createForumChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_forum_channel":
            toolResponse = await editForumChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_stage_channel":
            toolResponse = await createStageChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_announcement_channel":
            toolResponse = await createAnnouncementChannelHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_message":
            toolResponse = await editMessageHandler(args, this.toolContext);
            return toolResponse;

          case "discord_pin_message":
            toolResponse = await pinMessageHandler(args, this.toolContext);
            return toolResponse;

          case "discord_unpin_message":
            toolResponse = await unpinMessageHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_pinned_messages":
            toolResponse = await getPinnedMessagesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_bulk_delete_messages":
            toolResponse = await bulkDeleteMessagesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_crosspost_message":
            toolResponse = await crosspostMessageHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_member_info":
            toolResponse = await getMemberInfoHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_members":
            toolResponse = await listMembersHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_nickname":
            toolResponse = await setNicknameHandler(args, this.toolContext);
            return toolResponse;

          case "discord_timeout_user":
            toolResponse = await timeoutUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_remove_timeout":
            toolResponse = await removeTimeoutHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_member_roles":
            toolResponse = await getMemberRolesHandler(args, this.toolContext);
            return toolResponse;

          case "discord_move_member_voice":
            toolResponse = await moveMemberVoiceHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_thread":
            toolResponse = await createThreadHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_thread_in_forum":
            toolResponse = await createThreadInForumHandler(args, this.toolContext);
            return toolResponse;

          case "discord_archive_thread":
            toolResponse = await archiveThreadHandler(args, this.toolContext);
            return toolResponse;

          case "discord_unarchive_thread":
            toolResponse = await unarchiveThreadHandler(args, this.toolContext);
            return toolResponse;

          case "discord_lock_thread":
            toolResponse = await lockThreadHandler(args, this.toolContext);
            return toolResponse;

          case "discord_unlock_thread":
            toolResponse = await unlockThreadHandler(args, this.toolContext);
            return toolResponse;

          case "discord_pin_thread":
            toolResponse = await pinThreadHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_emojis":
            toolResponse = await listEmojisHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_emoji":
            toolResponse = await createEmojiHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_emoji":
            toolResponse = await deleteEmojiHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_stickers":
            toolResponse = await listStickersHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_event":
            toolResponse = await createEventHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_event":
            toolResponse = await editEventHandler(args, this.toolContext);
            return toolResponse;

          case "discord_delete_event":
            toolResponse = await deleteEventHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_events":
            toolResponse = await listEventsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_event_users":
            toolResponse = await getEventUsersHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_bans":
            toolResponse = await listBansHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_ban_info":
            toolResponse = await getBanInfoHandler(args, this.toolContext);
            return toolResponse;

          case "discord_list_active_timeouts":
            toolResponse = await listActiveTimeoutsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_poll":
            toolResponse = await createPollHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_role_position":
            toolResponse = await setRolePositionHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_role_members":
            toolResponse = await getRoleMembersHandler(args, this.toolContext);
            return toolResponse;

          case "discord_bulk_assign_role":
            toolResponse = await bulkAssignRoleHandler(args, this.toolContext);
            return toolResponse;

          case "discord_mute_user":
            toolResponse = await muteUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_deafen_user":
            toolResponse = await deafenUserHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_voice_channel_members":
            toolResponse = await getVoiceChannelMembersHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_stage_instance":
            toolResponse = await createStageInstanceHandler(args, this.toolContext);
            return toolResponse;

          case "discord_edit_stage_instance":
            toolResponse = await editStageInstanceHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_server_icon":
            toolResponse = await setServerIconHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_server_banner":
            toolResponse = await setServerBannerHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_server_integrations":
            toolResponse = await getServerIntegrationsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_server_preview":
            toolResponse = await getServerPreviewHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_vanity_url":
            toolResponse = await getVanityURLHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_vanity_url":
            toolResponse = await setVanityURLHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_widget_settings":
            toolResponse = await getWidgetSettingsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_widget_settings":
            toolResponse = await setWidgetSettingsHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_welcome_screen":
            toolResponse = await getWelcomeScreenHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_welcome_screen":
            toolResponse = await setWelcomeScreenHandler(args, this.toolContext);
            return toolResponse;

          case "discord_create_server_template":
            toolResponse = await createServerTemplateHandler(args, this.toolContext);
            return toolResponse;

          case "discord_get_onboarding":
            toolResponse = await getOnboardingHandler(args, this.toolContext);
            return toolResponse;

          case "discord_set_onboarding":
            toolResponse = await setOnboardingHandler(args, this.toolContext);
            return toolResponse;

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        if (error instanceof z.ZodError) {
          return {
            content: [{
              type: "text",
              text: `Invalid arguments: ${error.errors
                .map((e: z.ZodIssue) => `${e.path.join(".")}: ${e.message}`)
                .join(", ")}`
            }],
            isError: true
          };
        }

        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return {
          content: [{ type: "text", text: `Error executing tool: ${errorMessage}` }],
          isError: true
        };
      }
    });
  }

  private logClientState(context: string) {
    info(`Discord client state [${context}]: ${JSON.stringify({
      isReady: this.client.isReady(),
      hasToken: !!this.client.token,
      user: this.client.user ? {
        id: this.client.user.id,
        tag: this.client.user.tag,
      } : null
    })}`);
  }

  async start() {
    // Add client to server context so transport can access it
    (this.server as any)._context = { client: this.client };
    (this.server as any).client = this.client;
    
    // Setup periodic client state logging
    this.clientStatusInterval = setInterval(() => {
      this.logClientState("periodic check");
    }, 10000);
    
    await this.transport.start(this.server);
  }

  async stop() {
    // Clear the periodic check interval
    if (this.clientStatusInterval) {
      clearInterval(this.clientStatusInterval);
      this.clientStatusInterval = null;
    }
    
    await this.transport.stop();
  }
} 
