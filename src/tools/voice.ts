import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  MuteUserSchema,
  DeafenUserSchema,
  GetVoiceChannelMembersSchema,
  CreateStageInstanceSchema,
  EditStageInstanceSchema
} from "../schemas.js";
import { StageInstancePrivacyLevel } from "discord.js";

/**
 * Mute user in voice channel
 */
export async function muteUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, userId, muted, reason } = MuteUserSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const member = await guild.members.fetch(userId);

    if (!member.voice.channel) {
      return {
        content: [{ type: "text", text: `User ${userId} is not in a voice channel` }],
        isError: true
      };
    }

    await member.voice.setMute(muted, reason);

    return {
      content: [{
        type: "text",
        text: `User ${muted ? 'muted' : 'unmuted'} successfully!\nUser: ${member.user.tag}\nChannel: ${member.voice.channel.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Deafen user in voice channel
 */
export async function deafenUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, userId, deafened, reason } = DeafenUserSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const member = await guild.members.fetch(userId);

    if (!member.voice.channel) {
      return {
        content: [{ type: "text", text: `User ${userId} is not in a voice channel` }],
        isError: true
      };
    }

    await member.voice.setDeaf(deafened, reason);

    return {
      content: [{
        type: "text",
        text: `User ${deafened ? 'deafened' : 'undeafened'} successfully!\nUser: ${member.user.tag}\nChannel: ${member.voice.channel.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get all members in a voice channel
 */
export async function getVoiceChannelMembersHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, channelId } = GetVoiceChannelMembersSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const channel = await guild.channels.fetch(channelId);

    if (!channel || !channel.isVoiceBased()) {
      return {
        content: [{ type: "text", text: `Channel ${channelId} is not a voice channel` }],
        isError: true
      };
    }

    const members = channel.members;

    if (members.size === 0) {
      return {
        content: [{
          type: "text",
          text: `No members in voice channel "${channel.name}"`
        }]
      };
    }

    const memberList = members.map(member => ({
      id: member.user.id,
      username: member.user.username,
      tag: member.user.tag,
      displayName: member.displayName,
      muted: member.voice.mute || false,
      deafened: member.voice.deaf || false,
      selfMuted: member.voice.selfMute || false,
      selfDeafened: member.voice.selfDeaf || false,
      streaming: member.voice.streaming || false,
      video: member.voice.selfVideo || false
    }));

    return {
      content: [{
        type: "text",
        text: `${members.size} members in "${channel.name}":\n\n` +
          memberList.map(m =>
            `**${m.tag}** (${m.displayName})\n` +
            `  ID: ${m.id}\n` +
            `  ${m.muted ? '🔇 Server Muted' : ''} ${m.selfMuted ? '🎤 Self Muted' : ''}\n` +
            `  ${m.deafened ? '🔊 Server Deafened' : ''} ${m.selfDeafened ? '🔊 Self Deafened' : ''}\n` +
            `  ${m.streaming ? '📡 Streaming' : ''} ${m.video ? '📹 Video' : ''}`
          ).join('\n\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Create a stage instance for a stage channel
 */
export async function createStageInstanceHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, channelId, topic, sendStartNotification, reason } = CreateStageInstanceSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const channel = await guild.channels.fetch(channelId);

    if (!channel || channel.type !== 13) { // StageChannel type
      return {
        content: [{ type: "text", text: `Channel ${channelId} is not a stage channel` }],
        isError: true
      };
    }

    const stageInstance = await guild.stageInstances.create(channelId, {
      topic,
      privacyLevel: StageInstancePrivacyLevel.GuildOnly,
      sendStartNotification: sendStartNotification || false
    });

    return {
      content: [{
        type: "text",
        text: `Stage instance created successfully!\nTopic: ${stageInstance.topic}\nChannel: ${channel.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Edit a stage instance
 */
export async function editStageInstanceHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, channelId, topic, reason } = EditStageInstanceSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const stageInstance = await guild.stageInstances.fetch(channelId);

    if (!stageInstance) {
      return {
        content: [{ type: "text", text: `No stage instance found for channel ${channelId}` }],
        isError: true
      };
    }

    await stageInstance.edit({ topic });

    return {
      content: [{
        type: "text",
        text: `Stage instance updated successfully!\nNew Topic: ${topic}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
