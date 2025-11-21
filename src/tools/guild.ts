import { ToolContext, ToolResponse } from "./types.js";
import {
  EditServerSettingsSchema,
  CreateInviteSchema,
  ListInvitesSchema,
  DeleteInviteSchema,
  GetAuditLogsSchema
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";
import { AuditLogEvent } from "discord.js";

// Edit server settings handler
export async function editServerSettingsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, description, icon, banner, verificationLevel, defaultMessageNotifications, explicitContentFilter, reason } = EditServerSettingsSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const guild = await context.client.guilds.fetch(guildId);
    if (!guild) {
      return {
        content: [{ type: "text", text: `Cannot find guild with ID: ${guildId}` }],
        isError: true
      };
    }

    const updateData: any = { reason };
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (icon !== undefined) updateData.icon = icon;
    if (banner !== undefined) updateData.banner = banner;
    if (verificationLevel !== undefined) updateData.verificationLevel = verificationLevel;
    if (defaultMessageNotifications !== undefined) updateData.defaultMessageNotifications = defaultMessageNotifications;
    if (explicitContentFilter !== undefined) updateData.explicitContentFilter = explicitContentFilter;

    await guild.edit(updateData);

    return {
      content: [{
        type: "text",
        text: `Successfully updated server settings for "${guild.name}"`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Create invite handler
export async function createInviteHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, maxAge, maxUses, temporary, unique, reason } = CreateInviteSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel) {
      return {
        content: [{ type: "text", text: `Cannot find channel with ID: ${channelId}` }],
        isError: true
      };
    }

    if (!('createInvite' in channel)) {
      return {
        content: [{ type: "text", text: `This channel type does not support creating invites` }],
        isError: true
      };
    }

    const inviteOptions: any = { reason };
    if (maxAge !== undefined) inviteOptions.maxAge = maxAge;
    if (maxUses !== undefined) inviteOptions.maxUses = maxUses;
    if (temporary !== undefined) inviteOptions.temporary = temporary;
    if (unique !== undefined) inviteOptions.unique = unique;

    const invite = await channel.createInvite(inviteOptions);

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          code: invite.code,
          url: invite.url,
          maxAge: invite.maxAge,
          maxUses: invite.maxUses,
          temporary: invite.temporary,
          uses: invite.uses,
          expiresAt: invite.expiresAt
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// List invites handler
export async function listInvitesHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId } = ListInvitesSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const guild = await context.client.guilds.fetch(guildId);
    if (!guild) {
      return {
        content: [{ type: "text", text: `Cannot find guild with ID: ${guildId}` }],
        isError: true
      };
    }

    const invites = await guild.invites.fetch();
    const inviteInfo = invites.map(invite => ({
      code: invite.code,
      url: invite.url,
      channelId: invite.channelId,
      channelName: invite.channel?.name,
      inviter: invite.inviter ? {
        id: invite.inviter.id,
        username: invite.inviter.username
      } : null,
      uses: invite.uses,
      maxUses: invite.maxUses,
      maxAge: invite.maxAge,
      temporary: invite.temporary,
      createdAt: invite.createdAt,
      expiresAt: invite.expiresAt
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          total: inviteInfo.length,
          invites: inviteInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Delete invite handler
export async function deleteInviteHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { inviteCode, reason } = DeleteInviteSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const invite = await context.client.fetchInvite(inviteCode);
    await invite.delete(reason);

    return {
      content: [{
        type: "text",
        text: `Successfully deleted invite: ${inviteCode}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Get audit logs handler
export async function getAuditLogsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, limit, userId, actionType } = GetAuditLogsSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const guild = await context.client.guilds.fetch(guildId);
    if (!guild) {
      return {
        content: [{ type: "text", text: `Cannot find guild with ID: ${guildId}` }],
        isError: true
      };
    }

    const options: any = { limit };
    if (userId) options.user = userId;
    if (actionType !== undefined) {
      // Convert action type number to AuditLogEvent
      options.type = actionType;
    }

    const auditLogs = await guild.fetchAuditLogs(options);

    const logEntries = auditLogs.entries.map(entry => ({
      id: entry.id,
      actionType: entry.actionType,
      executor: entry.executor ? {
        id: entry.executor.id,
        username: entry.executor.username
      } : null,
      target: entry.target ? {
        id: (entry.target as any).id,
        name: (entry.target as any).name || (entry.target as any).username
      } : null,
      reason: entry.reason,
      changes: entry.changes,
      createdAt: entry.createdAt
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          total: logEntries.length,
          entries: logEntries
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
