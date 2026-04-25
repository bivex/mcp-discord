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
    name: "discord_list_forum_threads",
    description: "Lists threads in a forum channel, including active and optionally archived threads",
    inputSchema: {
      type: "object",
      properties: {
        forumChannelId: { type: "string" },
        includeArchived: { type: "boolean", default: true },
        limit: {
          type: "number",
          minimum: 1,
          maximum: 100,
          default: 100
        }
      },
      required: ["forumChannelId"]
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
    description: "Retrieves messages from a Discord text channel with a configurable limit. Supports date-based filtering via before/after/around parameters (accepts snowflake IDs or ISO date strings).",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string" },
        limit: {
          type: "number",
          minimum: 1,
          maximum: 100,
          default: 50
        },
        before: {
          type: "string",
          description: "Get messages before this message ID or ISO date string"
        },
        after: {
          type: "string",
          description: "Get messages after this message ID or ISO date string"
        },
        around: {
          type: "string",
          description: "Get messages around this message ID or ISO date string"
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
  },
  {
    name: "discord_edit_text_channel",
    description: "Edit text channel settings (topic, slowmode, NSFW status)",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the text channel to edit" },
        name: { type: "string", description: "New channel name" },
        topic: { type: "string", description: "New channel topic" },
        nsfw: { type: "boolean", description: "NSFW status" },
        slowmode: { type: "number", description: "Slowmode in seconds (0-21600, 0 to disable)" },
        reason: { type: "string", description: "Reason for the change (appears in audit log)" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_create_voice_channel",
    description: "Create a voice channel with bitrate and user limit settings",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Voice channel name" },
        bitrate: { type: "number", description: "Audio bitrate in bps (8000-384000)" },
        userLimit: { type: "number", description: "Maximum users allowed (0-99, 0 for unlimited)" },
        parentId: { type: "string", description: "Category ID to place the channel in" },
        reason: { type: "string", description: "Reason for creation (appears in audit log)" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_edit_voice_channel",
    description: "Edit voice channel settings (bitrate, user limit, name)",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the voice channel to edit" },
        name: { type: "string", description: "New channel name" },
        bitrate: { type: "number", description: "Audio bitrate in bps (8000-384000)" },
        userLimit: { type: "number", description: "Maximum users allowed (0-99, 0 for unlimited)" },
        reason: { type: "string", description: "Reason for the change (appears in audit log)" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_create_forum_channel",
    description: "Create a forum channel for discussions and threads",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Forum channel name" },
        topic: { type: "string", description: "Forum description/guidelines" },
        parentId: { type: "string", description: "Category ID to place the forum in" },
        reason: { type: "string", description: "Reason for creation (appears in audit log)" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_edit_forum_channel",
    description: "Edit forum channel settings (name, topic)",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the forum channel to edit" },
        name: { type: "string", description: "New forum name" },
        topic: { type: "string", description: "New forum description/guidelines" },
        reason: { type: "string", description: "Reason for the change (appears in audit log)" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_create_stage_channel",
    description: "Create a stage channel for events and presentations",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Stage channel name" },
        topic: { type: "string", description: "Stage topic/description" },
        parentId: { type: "string", description: "Category ID to place the stage in" },
        reason: { type: "string", description: "Reason for creation (appears in audit log)" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_create_announcement_channel",
    description: "Create an announcement/news channel that can be followed by other servers",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Announcement channel name" },
        topic: { type: "string", description: "Channel topic" },
        parentId: { type: "string", description: "Category ID to place the channel in" },
        reason: { type: "string", description: "Reason for creation (appears in audit log)" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_edit_message",
    description: "Edit a message sent by the bot",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel containing the message" },
        messageId: { type: "string", description: "The ID of the message to edit" },
        content: { type: "string", description: "New message content" }
      },
      required: ["channelId", "messageId", "content"]
    }
  },
  {
    name: "discord_pin_message",
    description: "Pin an important message to the channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        messageId: { type: "string", description: "The ID of the message to pin" },
        reason: { type: "string", description: "Reason for pinning (appears in audit log)" }
      },
      required: ["channelId", "messageId"]
    }
  },
  {
    name: "discord_unpin_message",
    description: "Unpin a message from the channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        messageId: { type: "string", description: "The ID of the message to unpin" },
        reason: { type: "string", description: "Reason for unpinning (appears in audit log)" }
      },
      required: ["channelId", "messageId"]
    }
  },
  {
    name: "discord_get_pinned_messages",
    description: "Get all pinned messages in a channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_bulk_delete_messages",
    description: "Delete multiple messages at once (2-100 messages, max 14 days old)",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        messageIds: { type: "array", items: { type: "string" }, description: "Array of specific message IDs to delete" },
        amount: { type: "number", description: "Number of recent messages to delete (2-100)" },
        filterBots: { type: "boolean", description: "Only delete messages from bots" },
        filterUsers: { type: "boolean", description: "Only delete messages from users (not bots)" },
        reason: { type: "string", description: "Reason for bulk delete (appears in audit log)" }
      },
      required: ["channelId"]
    }
  },
  {
    name: "discord_crosspost_message",
    description: "Crosspost (publish) a message from an announcement channel to following servers",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the announcement channel" },
        messageId: { type: "string", description: "The ID of the message to crosspost" }
      },
      required: ["channelId", "messageId"]
    }
  },
  {
    name: "discord_get_member_info",
    description: "Get detailed information about a server member",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_list_members",
    description: "List server members with pagination",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        limit: { type: "number", description: "Maximum number of members to return (1-1000, default 100)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_set_nickname",
    description: "Change a user's nickname on the server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user" },
        nickname: { type: "string", description: "New nickname (null to clear)" },
        reason: { type: "string", description: "Reason for the change (appears in audit log)" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_timeout_user",
    description: "Temporarily mute a user (timeout) - they cannot send messages, react, or join voice",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user to timeout" },
        duration: { type: "number", description: "Timeout duration in seconds (1-2419200, max 28 days)" },
        reason: { type: "string", description: "Reason for timeout (appears in audit log)" }
      },
      required: ["guildId", "userId", "duration"]
    }
  },
  {
    name: "discord_remove_timeout",
    description: "Remove timeout from a user, restoring their permissions",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user" },
        reason: { type: "string", description: "Reason for removing timeout (appears in audit log)" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_get_member_roles",
    description: "Get all roles assigned to a server member with their permissions",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_move_member_voice",
    description: "Move a user between voice channels or disconnect them from voice",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user (must be in a voice channel)" },
        channelId: { type: "string", description: "Target voice channel ID (null to disconnect user)" },
        reason: { type: "string", description: "Reason for moving (appears in audit log)" }
      },
      required: ["guildId", "userId"]
    }
  },
  // Thread Management
  {
    name: "discord_create_thread",
    description: "Create a thread from an existing message",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the text channel" },
        messageId: { type: "string", description: "The ID of the message to create a thread from" },
        name: { type: "string", description: "Thread name (1-100 characters)" },
        autoArchiveDuration: { type: "number", description: "Archive after inactivity (60, 1440, 4320, 10080 minutes)" },
        reason: { type: "string", description: "Reason for creating thread (appears in audit log)" }
      },
      required: ["channelId", "messageId", "name"]
    }
  },
  {
    name: "discord_create_thread_in_forum",
    description: "Create a new post/thread in a forum channel",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the forum channel" },
        name: { type: "string", description: "Post title (1-100 characters)" },
        message: { type: "string", description: "Initial message content" },
        autoArchiveDuration: { type: "number", description: "Archive after inactivity (60, 1440, 4320, 10080 minutes)" },
        reason: { type: "string", description: "Reason for creating post (appears in audit log)" }
      },
      required: ["channelId", "name", "message"]
    }
  },
  {
    name: "discord_archive_thread",
    description: "Archive a thread (hide from active threads list)",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string", description: "The ID of the thread" },
        locked: { type: "boolean", description: "Also lock the thread (prevent new messages)" },
        reason: { type: "string", description: "Reason for archiving (appears in audit log)" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_unarchive_thread",
    description: "Unarchive a thread (make it active again)",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string", description: "The ID of the thread" },
        reason: { type: "string", description: "Reason for unarchiving (appears in audit log)" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_lock_thread",
    description: "Lock a thread (only moderators can post)",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string", description: "The ID of the thread" },
        reason: { type: "string", description: "Reason for locking (appears in audit log)" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_unlock_thread",
    description: "Unlock a thread (everyone can post)",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string", description: "The ID of the thread" },
        reason: { type: "string", description: "Reason for unlocking (appears in audit log)" }
      },
      required: ["threadId"]
    }
  },
  {
    name: "discord_pin_thread",
    description: "Pin or unpin a thread in a forum channel",
    inputSchema: {
      type: "object",
      properties: {
        threadId: { type: "string", description: "The ID of the thread" },
        pinned: { type: "boolean", description: "true to pin, false to unpin" },
        reason: { type: "string", description: "Reason for pinning/unpinning (appears in audit log)" }
      },
      required: ["threadId", "pinned"]
    }
  },
  // Emoji & Stickers
  {
    name: "discord_list_emojis",
    description: "List all custom emojis in a server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_create_emoji",
    description: "Create a custom emoji (requires image URL or file path)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Emoji name (2-32 characters, alphanumeric + underscores)" },
        imageUrl: { type: "string", description: "URL or file path to emoji image (PNG, JPG, GIF)" },
        reason: { type: "string", description: "Reason for creating emoji (appears in audit log)" }
      },
      required: ["guildId", "name", "imageUrl"]
    }
  },
  {
    name: "discord_delete_emoji",
    description: "Delete a custom emoji",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        emojiId: { type: "string", description: "The ID of the emoji to delete" },
        reason: { type: "string", description: "Reason for deleting emoji (appears in audit log)" }
      },
      required: ["guildId", "emojiId"]
    }
  },
  {
    name: "discord_list_stickers",
    description: "List all stickers in a server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  // Scheduled Events
  {
    name: "discord_create_event",
    description: "Create a scheduled event (for community activities)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Event name (1-100 characters)" },
        description: { type: "string", description: "Event description (max 1000 characters)" },
        scheduledStartTime: { type: "string", description: "Start time (ISO 8601 format)" },
        scheduledEndTime: { type: "string", description: "End time (ISO 8601 format, required for external events)" },
        channelId: { type: "string", description: "Voice/Stage channel ID (for voice events)" },
        location: { type: "string", description: "External location (for external events, max 100 chars)" },
        reason: { type: "string", description: "Reason for creating event (appears in audit log)" }
      },
      required: ["guildId", "name", "scheduledStartTime"]
    }
  },
  {
    name: "discord_edit_event",
    description: "Edit a scheduled event",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        eventId: { type: "string", description: "The ID of the event to edit" },
        name: { type: "string", description: "New event name (1-100 characters)" },
        description: { type: "string", description: "New event description (max 1000 characters)" },
        scheduledStartTime: { type: "string", description: "New start time (ISO 8601 format)" },
        scheduledEndTime: { type: "string", description: "New end time (ISO 8601 format)" },
        channelId: { type: "string", description: "New voice/stage channel ID" },
        location: { type: "string", description: "New external location (max 100 chars)" },
        reason: { type: "string", description: "Reason for editing (appears in audit log)" }
      },
      required: ["guildId", "eventId"]
    }
  },
  {
    name: "discord_delete_event",
    description: "Delete a scheduled event",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        eventId: { type: "string", description: "The ID of the event to delete" },
        reason: { type: "string", description: "Reason for deleting (appears in audit log)" }
      },
      required: ["guildId", "eventId"]
    }
  },
  {
    name: "discord_list_events",
    description: "List all scheduled events in a server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_get_event_users",
    description: "Get list of users interested in an event (RSVPs)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        eventId: { type: "string", description: "The ID of the event" },
        limit: { type: "number", description: "Maximum number of users to fetch (1-100, default 100)" }
      },
      required: ["guildId", "eventId"]
    }
  },
  // Advanced Moderation
  {
    name: "discord_list_bans",
    description: "List all banned users in a server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        limit: { type: "number", description: "Maximum number of bans to fetch (1-1000)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_get_ban_info",
    description: "Get detailed information about a specific ban",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the banned user" }
      },
      required: ["guildId", "userId"]
    }
  },
  {
    name: "discord_list_active_timeouts",
    description: "List all members currently timed out (muted)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  // Poll Creation
  {
    name: "discord_create_poll",
    description: "Create a poll/survey in a channel with multiple answer choices",
    inputSchema: {
      type: "object",
      properties: {
        channelId: { type: "string", description: "The ID of the channel" },
        question: { type: "string", description: "Poll question (1-300 characters)" },
        answers: { type: "array", items: { type: "string" }, description: "Answer options (2-10 answers, 1-55 chars each)" },
        duration: { type: "number", description: "Poll duration in hours (1-168, default 24)" },
        allowMultiselect: { type: "boolean", description: "Allow multiple answer selection (default false)" }
      },
      required: ["channelId", "question", "answers"]
    }
  },
  // Role Extensions
  {
    name: "discord_set_role_position",
    description: "Change role position in the role hierarchy",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        roleId: { type: "string", description: "The ID of the role" },
        position: { type: "number", description: "New position (0 = bottom)" },
        reason: { type: "string", description: "Reason for change (appears in audit log)" }
      },
      required: ["guildId", "roleId", "position"]
    }
  },
  {
    name: "discord_get_role_members",
    description: "Get all members who have a specific role",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        roleId: { type: "string", description: "The ID of the role" },
        limit: { type: "number", description: "Maximum members to return (1-1000)" }
      },
      required: ["guildId", "roleId"]
    }
  },
  {
    name: "discord_bulk_assign_role",
    description: "Assign a role to multiple users at once",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        roleId: { type: "string", description: "The ID of the role to assign" },
        userIds: { type: "array", items: { type: "string" }, description: "Array of user IDs (1-100)" },
        reason: { type: "string", description: "Reason for assignment (appears in audit log)" }
      },
      required: ["guildId", "roleId", "userIds"]
    }
  },
  // Voice Moderation
  {
    name: "discord_mute_user",
    description: "Server mute/unmute a user in voice channel",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user (must be in voice)" },
        muted: { type: "boolean", description: "true to mute, false to unmute" },
        reason: { type: "string", description: "Reason for muting (appears in audit log)" }
      },
      required: ["guildId", "userId", "muted"]
    }
  },
  {
    name: "discord_deafen_user",
    description: "Server deafen/undeafen a user in voice channel",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        userId: { type: "string", description: "The ID of the user (must be in voice)" },
        deafened: { type: "boolean", description: "true to deafen, false to undeafen" },
        reason: { type: "string", description: "Reason for deafening (appears in audit log)" }
      },
      required: ["guildId", "userId", "deafened"]
    }
  },
  {
    name: "discord_get_voice_channel_members",
    description: "Get list of all members currently in a voice channel with their voice states",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        channelId: { type: "string", description: "The ID of the voice channel" }
      },
      required: ["guildId", "channelId"]
    }
  },
  {
    name: "discord_create_stage_instance",
    description: "Start a stage instance (live event) in a stage channel",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        channelId: { type: "string", description: "The ID of the stage channel" },
        topic: { type: "string", description: "Stage topic (1-120 characters)" },
        sendStartNotification: { type: "boolean", description: "Send notification to server (default false)" },
        reason: { type: "string", description: "Reason for starting (appears in audit log)" }
      },
      required: ["guildId", "channelId", "topic"]
    }
  },
  {
    name: "discord_edit_stage_instance",
    description: "Edit an active stage instance topic",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        channelId: { type: "string", description: "The ID of the stage channel" },
        topic: { type: "string", description: "New stage topic (1-120 characters)" },
        reason: { type: "string", description: "Reason for editing (appears in audit log)" }
      },
      required: ["guildId", "channelId", "topic"]
    }
  },
  // Server Customization
  {
    name: "discord_set_server_icon",
    description: "Change server icon",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        iconUrl: { type: "string", description: "URL or file path to new icon image" },
        reason: { type: "string", description: "Reason for change (appears in audit log)" }
      },
      required: ["guildId", "iconUrl"]
    }
  },
  {
    name: "discord_set_server_banner",
    description: "Change server banner (requires boost level 2+)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        bannerUrl: { type: "string", description: "URL or file path to new banner image" },
        reason: { type: "string", description: "Reason for change (appears in audit log)" }
      },
      required: ["guildId", "bannerUrl"]
    }
  },
  {
    name: "discord_get_server_integrations",
    description: "List all integrations connected to the server (bots, webhooks, etc.)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  // Server Configuration
  {
    name: "discord_get_server_preview",
    description: "Get public preview information about a server",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_get_vanity_url",
    description: "Get server's vanity URL code (requires partnered/verified or boost level 3)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_set_vanity_url",
    description: "Set server's vanity URL code (requires partnered/verified or boost level 3)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        code: { type: "string", description: "Vanity URL code (2-32 characters, alphanumeric + dashes)" },
        reason: { type: "string", description: "Reason for change (appears in audit log)" }
      },
      required: ["guildId", "code"]
    }
  },
  {
    name: "discord_get_widget_settings",
    description: "Get server widget settings",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_set_widget_settings",
    description: "Configure server widget (embed for websites)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        enabled: { type: "boolean", description: "Enable/disable widget" },
        channelId: { type: "string", description: "Invite channel ID (optional)" },
        reason: { type: "string", description: "Reason for change (appears in audit log)" }
      },
      required: ["guildId", "enabled"]
    }
  },
  {
    name: "discord_get_welcome_screen",
    description: "Get welcome screen configuration",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_set_welcome_screen",
    description: "Configure welcome screen shown to new members",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        enabled: { type: "boolean", description: "Enable/disable welcome screen" },
        description: { type: "string", description: "Welcome description (max 140 chars)" },
        welcomeChannels: {
          type: "array",
          items: {
            type: "object",
            properties: {
              channelId: { type: "string" },
              description: { type: "string" },
              emojiId: { type: "string" },
              emojiName: { type: "string" }
            }
          },
          description: "Welcome channels (max 5)"
        },
        reason: { type: "string", description: "Reason for change (appears in audit log)" }
      },
      required: ["guildId", "enabled"]
    }
  },
  {
    name: "discord_create_server_template",
    description: "Create a template from the server for others to use",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        name: { type: "string", description: "Template name (1-100 characters)" },
        description: { type: "string", description: "Template description (max 120 chars)" }
      },
      required: ["guildId", "name"]
    }
  },
  {
    name: "discord_get_onboarding",
    description: "Get server onboarding configuration (requires Community)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" }
      },
      required: ["guildId"]
    }
  },
  {
    name: "discord_set_onboarding",
    description: "Configure server onboarding (requires Community, limited API support)",
    inputSchema: {
      type: "object",
      properties: {
        guildId: { type: "string", description: "The ID of the Discord server (guild)" },
        enabled: { type: "boolean", description: "Enable/disable onboarding" },
        prompts: { type: "array", description: "Onboarding prompts" },
        defaultChannelIds: { type: "array", items: { type: "string" }, description: "Default channel IDs" },
        reason: { type: "string", description: "Reason for change (appears in audit log)" }
      },
      required: ["guildId", "enabled"]
    }
  }
]; 