export const toolList = [
  {
    name: "discord_create_category",
    description: "Creates a new category in a Discord server.",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" },
        name: { type: "string" },
        position: { type: "number" },
        reason: { type: "string" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_edit_category",
    description: "Edits an existing Discord category (name and position).",
    inputSchema: {
      type: "object",
      properties: {
        categoryId: { type: "string" },
        name: { type: "string" },
        position: { type: "number" },
        reason: { type: "string" }
      },
      required: ["categoryId"]
    }
  },
  {
    name: "discord_delete_category",
    description: "Deletes a Discord category by ID.",
    inputSchema: {
      type: "object",
      properties: {
        categoryId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["categoryId"]
    }
  },
  {
    name: "discord_login",
    description: "Logs in to Discord using the configured token",
    inputSchema: {
      type: "object",
      properties: {
        token: { type: "string" }
      },
      required: []
    }
  },
  {
    name: "discord_send",
    description: "Sends a message to a specified Discord text channel. Optionally reply to another message by providing its message ID.",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        message: { type: "string" },
        replyToMessageId: { type: "string" }
      },
      required: ["channelId", "message"]
    }
  },
  {
    name: "discord_get_forum_channels",
    description: "Lists all forum channels in a specified Discord server (guild)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_create_forum_post",
    description: "Creates a new post in a Discord forum channel with optional tags",
    inputSchema: {
      type: "object",
      properties: {
        forumChannelId: { type: "string" },
        title: { type: "string" },
        content: { type: "string" },
        tags: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["forumChannelId", "title", "content"]
    }
  },
  {
    name: "discord_get_forum_post",
    description: "Retrieves details about a forum post including its messages",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_reply_to_forum",
    description: "Adds a reply to an existing forum post or thread",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string" },
        message: { type: "string" }
      },
      required: ["threadId", "message"]
    }
  },
  {
    name: "discord_create_text_channel",
    description: "Creates a new text channel in a Discord server with an optional topic",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" },
        channelName: { type: "string" },
        topic: { type: "string" }
      },
      required: ["guildId", "channelName"]
    }
  },
  {
    name: "discord_delete_channel",
    description: "Deletes a Discord channel with an optional reason",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_read_messages",
    description: "Retrieves messages from a Discord text channel with a configurable limit",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        limit: {
          type: "number",
          minimum: 1,
          maximum: 100,
          default: 50
        }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_get_server_info",
    description: "Retrieves detailed information about a Discord server including channels and member count",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_add_reaction",
    description: "Adds an emoji reaction to a specific Discord message",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        emoji: { type: "string" }
      },
      required: ["channelId", "messageId", "emoji"]
    }
  },
  {
    name: "discord_add_multiple_reactions",
    description: "Adds multiple emoji reactions to a Discord message at once",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        emojis: {
          type: "array",
          items: { type: "string" }
        }
      },
      required: ["channelId", "messageId", "emojis"]
    }
  },
  {
    name: "discord_remove_reaction",
    description: "Removes a specific emoji reaction from a Discord message",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        emoji: { type: "string" },
        userId: { type: "string" }
      },
      required: ["channelId", "messageId", "emoji"]
    }
  },
  {
    name: "discord_delete_forum_post",
    description: "Deletes a forum post or thread with an optional reason",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_delete_message",
    description: "Deletes a specific message from a Discord text channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        messageId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["channelId", "messageId"]
    }
  },
  {
    name: "discord_create_webhook",
    description: "Creates a new webhook for a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        name: { type: "string" },
        avatar: { type: "string" },
        reason: { type: "string" }
      },
      required: ["channelId", "name"]
    }
  },
  {
    name: "discord_send_webhook_message",
    description: "Sends a message to a Discord channel using a webhook",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: { type: "string" },
        webhookToken: { type: "string" },
        content: { type: "string" },
        username: { type: "string" },
        avatarURL: { type: "string" },
        threadId: { type: "string" }
      },
      required: ["webhookId", "webhookToken", "content"]
    }
  },
  {
    name: "discord_edit_webhook",
    description: "Edits an existing webhook for a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: { type: "string" },
        webhookToken: { type: "string" },
        name: { type: "string" },
        avatar: { type: "string" },
        channelId: { type: "string" },
        reason: { type: "string" }
      },
      required: ["webhookId"]
    }
  },
  {
    name: "discord_delete_webhook",
    description: "Deletes an existing webhook for a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: { type: "string" },
        webhookToken: { type: "string" },
        reason: { type: "string" }
      },
      required: ["webhookId"]
    }
  },
  {
    name: "discord_list_servers",
    description: "Lists all Discord servers the bot is a member of",
    inputSchema: {
      type: "object",
      properties: {},
      required: []
    }
  },
  {
    name: "discord_search_messages",
    description: "Searches for messages in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild) to search within" },
        content: { type: "string", description: "Search for messages containing specific text" },
        authorId: { type: "string", description: "Filter messages by a specific user ID" },
        mentions: { type: "string", description: "Filter messages that mention a specific user ID" },
        has: { type: "string", description: "Filter messages that contain specific content types (e.g., link, embed, file, poll, image, video, sound, sticker, snapshot)", enum: ["link", "embed", "file", "poll", "image", "video", "sound", "sticker", "snapshot"] },
        maxId: { type: "string", description: "Filter messages with IDs less than this value (messages before this ID)" },
        minId: { type: "string", description: "Filter messages with IDs greater than this value (messages after this ID)" },
        channelId: { type: "string", description: "Filter messages within a specific channel ID" },
        pinned: { type: "boolean", description: "Filter messages based on whether they are pinned" },
        authorType: { type: "string", description: "Filter messages by author type (user, bot, webhook)", enum: ["user", "bot", "webhook"] },
        sortBy: { type: "string", description: "Sort results by 'timestamp' or 'relevance'", enum: ["timestamp", "relevance"] },
        sortOrder: { type: "string", description: "Sort order: 'desc' for descending or 'asc' for ascending", enum: ["desc", "asc"] },
        limit: { type: "number", description: "Maximum number of messages to return (default 25, max 100)" },
        offset: { type: "number", description: "Number of messages to skip (for pagination)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_find_channel",
    description: "Find channels in a Discord server by name or type",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Channel name to search for (partial match, case-insensitive)" },
        type: { type: "string", description: "Channel type filter", enum: ["GuildText", "GuildVoice", "GuildCategory", "GuildAnnouncement", "GuildForum", "GuildStageVoice"] }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_list_channels",
    description: "List all channels in a Discord server, optionally filtered by type",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        type: { type: "string", description: "Filter channels by type", enum: ["GuildText", "GuildVoice", "GuildCategory", "GuildAnnouncement", "GuildForum", "GuildStageVoice"] }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_rename_channel",
    description: "Rename a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel to rename" },
        newName: { type: "string", description: "The new name for the channel" },
        reason: { type: "string", description: "Reason for the rename (appears in audit log)" }
      },
      required: ["channelId", "newName"]
    }
  },
  {
    name: "discord_move_channel_to_category",
    description: "Move a channel to a category or remove it from a category",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel to move" },
        categoryId: { type: "string", description: "The ID of the target category (null to remove from category)" },
        reason: { type: "string", description: "Reason for the move (appears in audit log)" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_find_category",
    description: "Find categories in a Discord server by name",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Category name to search for (partial match, case-insensitive)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_list_categories",
    description: "List all categories in a Discord server, optionally with their channels",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        includeChannels: { type: "boolean", description: "Include channels within each category" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_get_user_id_by_name",
    description: "Find user ID by username in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        username: { type: "string", description: "Username or display name to search for" },
        discriminator: { type: "string", description: "Optional discriminator (#1234) to filter results" }
      },
      required: ["guildId", "username"]
    }
  },
  {
    name: "discord_kick_user",
    description: "Kick a user from a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user to kick" },
        reason: { type: "string", description: "Reason for the kick (appears in audit log)" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_ban_user",
    description: "Ban a user from a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user to ban" },
        reason: { type: "string", description: "Reason for the ban (appears in audit log)" },
        deleteMessageSeconds: { type: "number", description: "Number of seconds of messages to delete (0-604800)" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_unban_user",
    description: "Unban a user from a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user to unban" },
        reason: { type: "string", description: "Reason for the unban (appears in audit log)" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_add_role_to_user",
    description: "Add a role to a user in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user" },
        roleId: { type: "string", description: "The ID of the role to add" },
        reason: { type: "string", description: "Reason for adding the role (appears in audit log)" }
      },
      required: ["guildId", "userId", "roleId"]
    }
  },
  {
    name: "discord_remove_role_from_user",
    description: "Remove a role from a user in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user" },
        roleId: { type: "string", description: "The ID of the role to remove" },
        reason: { type: "string", description: "Reason for removing the role (appears in audit log)" }
      },
      required: ["guildId", "userId", "roleId"]
    }
  },
  {
    name: "discord_list_roles",
    description: "List all roles in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_create_role",
    description: "Create a new role in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "The name of the role" },
        color: { type: "number", description: "The color of the role as a decimal number" },
        hoist: { type: "boolean", description: "Whether to display the role separately in the member list" },
        mentionable: { type: "boolean", description: "Whether the role can be mentioned" },
        permissions: { type: "array", items: { type: "string" }, description: "Array of permission strings" },
        reason: { type: "string", description: "Reason for creating the role (appears in audit log)" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_edit_role",
    description: "Edit an existing role in a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        roleId: { type: "string", description: "The ID of the role to edit" },
        name: { type: "string", description: "The new name of the role" },
        color: { type: "number", description: "The new color of the role as a decimal number" },
        hoist: { type: "boolean", description: "Whether to display the role separately in the member list" },
        mentionable: { type: "boolean", description: "Whether the role can be mentioned" },
        permissions: { type: "array", items: { type: "string" }, description: "Array of permission strings" },
        reason: { type: "string", description: "Reason for editing the role (appears in audit log)" }
      },
      required: ["guildId", "roleId"]
    }
  },
  {
    name: "discord_delete_role",
    description: "Delete a role from a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        roleId: { type: "string", description: "The ID of the role to delete" },
        reason: { type: "string", description: "Reason for deleting the role (appears in audit log)" }
      },
      required: ["guildId", "roleId"]
    }
  },
  {
    name: "discord_edit_server_settings",
    description: "Edit Discord server settings (name, icon, verification level, etc.)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "The new server name" },
        description: { type: "string", description: "The new server description" },
        icon: { type: "string", description: "The new server icon (base64 or URL)" },
        banner: { type: "string", description: "The new server banner (base64 or URL)" },
        verificationLevel: { type: "number", description: "Verification level (0=None, 1=Low, 2=Medium, 3=High, 4=Highest)" },
        defaultMessageNotifications: { type: "number", description: "Default notification level (0=All messages, 1=Only mentions)" },
        explicitContentFilter: { type: "number", description: "Explicit content filter (0=Disabled, 1=Members without roles, 2=All members)" },
        reason: { type: "string", description: "Reason for the changes (appears in audit log)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_create_invite",
    description: "Create an invite link for a Discord channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel to create an invite for" },
        maxAge: { type: "number", description: "Time until the invite expires in seconds (0 for never, default 86400)" },
        maxUses: { type: "number", description: "Maximum number of uses (0 for unlimited, default 0)" },
        temporary: { type: "boolean", description: "Whether the invite grants temporary membership" },
        unique: { type: "boolean", description: "Whether to create a unique invite (don't reuse similar invites)" },
        reason: { type: "string", description: "Reason for creating the invite (appears in audit log)" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_list_invites",
    description: "List all active invites for a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_delete_invite",
    description: "Delete an invite link",
    inputSchema: {
      type: "object",
      properties: {
        inviteCode: { type: "string", description: "The invite code to delete (e.g., 'abc123')" },
        reason: { type: "string", description: "Reason for deleting the invite (appears in audit log)" }
      },
      required: ["inviteCode"]
    }
  },
  {
    name: "discord_get_audit_logs",
    description: "Get audit logs for a Discord server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        limit: { type: "number", description: "Maximum number of entries to return (1-100, default 50)" },
        userId: { type: "string", description: "Filter logs by the user who performed the action" },
        actionType: { type: "number", description: "Filter logs by action type (see Discord audit log events)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_set_channel_permissions",
    description: "Set permission overwrites for a role or user in a channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        targetId: { type: "string", description: "The ID of the role or user" },
        targetType: { type: "string", description: "Whether the target is a 'role' or 'member'", enum: ["role", "member"] },
        allow: { type: "array", items: { type: "string" }, description: "Array of permission strings to allow (e.g., ['SendMessages', 'ViewChannel'])" },
        deny: { type: "array", items: { type: "string" }, description: "Array of permission strings to deny" },
        reason: { type: "string", description: "Reason for the permission change (appears in audit log)" }
      },
      required: ["channelId", "targetId", "targetType"]
    }
  },
  {
    name: "discord_reset_permissions",
    description: "Reset/remove all permission overwrites for a role or user in a channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        targetId: { type: "string", description: "The ID of the role or user" },
        reason: { type: "string", description: "Reason for resetting permissions (appears in audit log)" }
      },
      required: ["channelId", "targetId"]
    }
  }
]; 