import { ToolContext, ToolResponse } from "./types.js";
import {
  SetChannelPermissionsSchema,
  ResetPermissionsSchema
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";
import { PermissionFlagsBits, ChannelType } from "discord.js";

// Set channel permissions handler
export async function setChannelPermissionsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, targetId, targetType, allow, deny, reason } = SetChannelPermissionsSchema.parse(args);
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

    if (!('permissionOverwrites' in channel)) {
      return {
        content: [{ type: "text", text: `This channel type does not support permission overwrites` }],
        isError: true
      };
    }

    const permissionOptions: any = { reason };
    if (allow) permissionOptions.allow = allow;
    if (deny) permissionOptions.deny = deny;

    // targetType: 'role' or 'member'
    await channel.permissionOverwrites.edit(targetId, permissionOptions);

    return {
      content: [{
        type: "text",
        text: `Successfully set permissions for ${targetType} ${targetId} in channel ${channel.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Reset permissions handler
export async function resetPermissionsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, targetId, reason } = ResetPermissionsSchema.parse(args);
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

    if (!('permissionOverwrites' in channel)) {
      return {
        content: [{ type: "text", text: `This channel type does not support permission overwrites` }],
        isError: true
      };
    }

    await channel.permissionOverwrites.delete(targetId, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully reset permissions for ${targetId} in channel ${channel.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
