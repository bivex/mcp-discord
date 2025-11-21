import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  ListBansSchema,
  GetBanInfoSchema,
  ListActiveTimeoutsSchema
} from "../schemas.js";

/**
 * List all bans in a server
 */
export async function listBansHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, limit } = ListBansSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const bans = await guild.bans.fetch({ limit: limit || 100 });

    if (bans.size === 0) {
      return {
        content: [{
          type: "text",
          text: `No bans found in ${guild.name}`
        }]
      };
    }

    const banList = bans.map(ban => ({
      userId: ban.user.id,
      username: ban.user.username,
      tag: ban.user.tag,
      reason: ban.reason || 'No reason provided'
    }));

    return {
      content: [{
        type: "text",
        text: `Found ${banList.length} bans in ${guild.name}:\n\n` +
          banList.map(b =>
            `**${b.tag}** (${b.userId})\n  Reason: ${b.reason}`
          ).join('\n\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get detailed information about a specific ban
 */
export async function getBanInfoHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, userId } = GetBanInfoSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    try {
      const ban = await guild.bans.fetch(userId);

      return {
        content: [{
          type: "text",
          text: `Ban information for ${ban.user.tag} (${ban.user.id}):\n\n` +
            `Username: ${ban.user.username}\n` +
            `Discriminator: ${ban.user.discriminator}\n` +
            `Bot: ${ban.user.bot ? 'Yes' : 'No'}\n` +
            `Reason: ${ban.reason || 'No reason provided'}\n` +
            `Avatar: ${ban.user.displayAvatarURL()}`
        }]
      };
    } catch (err) {
      return {
        content: [{
          type: "text",
          text: `User ${userId} is not banned in ${guild.name}`
        }],
        isError: false
      };
    }
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * List all members with active timeouts
 */
export async function listActiveTimeoutsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = ListActiveTimeoutsSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const members = await guild.members.fetch();

    const timedOutMembers = members.filter(member =>
      member.communicationDisabledUntil &&
      member.communicationDisabledUntil > new Date()
    );

    if (timedOutMembers.size === 0) {
      return {
        content: [{
          type: "text",
          text: `No members are currently timed out in ${guild.name}`
        }]
      };
    }

    const timeoutList = timedOutMembers.map(member => {
      const timeoutUntil = member.communicationDisabledUntil!;
      const timeRemaining = timeoutUntil.getTime() - Date.now();
      const minutesRemaining = Math.ceil(timeRemaining / 60000);

      return {
        userId: member.user.id,
        username: member.user.username,
        tag: member.user.tag,
        displayName: member.displayName,
        timeoutUntil: timeoutUntil.toISOString(),
        minutesRemaining
      };
    });

    return {
      content: [{
        type: "text",
        text: `Found ${timeoutList.length} members with active timeouts in ${guild.name}:\n\n` +
          timeoutList.map(m =>
            `**${m.tag}** (${m.displayName})\n` +
            `  User ID: ${m.userId}\n` +
            `  Timeout until: ${m.timeoutUntil}\n` +
            `  Time remaining: ${m.minutesRemaining} minutes`
          ).join('\n\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
