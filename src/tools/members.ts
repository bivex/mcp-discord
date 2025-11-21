import { ToolContext, ToolResponse } from "./types.js";
import {
  GetUserIdByNameSchema,
  KickUserSchema,
  BanUserSchema,
  UnbanUserSchema,
  AddRoleToUserSchema,
  RemoveRoleFromUserSchema,
  GetMemberInfoSchema,
  ListMembersSchema,
  SetNicknameSchema,
  TimeoutUserSchema,
  RemoveTimeoutSchema,
  GetMemberRolesSchema,
  MoveMemberVoiceSchema
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

// Get user ID by name handler
export async function getUserIdByNameHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, username, discriminator } = GetUserIdByNameSchema.parse(args);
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

    // Fetch all members
    const members = await guild.members.fetch();

    // Search for members matching the username
    const searchUsername = username.toLowerCase();
    let matchingMembers = Array.from(members.values()).filter(member => {
      const memberUsername = member.user.username.toLowerCase();
      const memberDisplayName = member.displayName.toLowerCase();
      return memberUsername.includes(searchUsername) || memberDisplayName.includes(searchUsername);
    });

    // If discriminator is provided, filter by that
    if (discriminator) {
      matchingMembers = matchingMembers.filter(member =>
        member.user.discriminator === discriminator
      );
    }

    const userInfo = matchingMembers.map(member => ({
      id: member.user.id,
      username: member.user.username,
      discriminator: member.user.discriminator,
      displayName: member.displayName,
      bot: member.user.bot,
      joinedAt: member.joinedAt
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          found: userInfo.length,
          users: userInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Kick user handler
export async function kickUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, reason } = KickUserSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    await member.kick(reason);

    return {
      content: [{
        type: "text",
        text: `Successfully kicked user ${member.user.username} (${userId})`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Ban user handler
export async function banUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, reason, deleteMessageSeconds } = BanUserSchema.parse(args);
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

    await guild.members.ban(userId, {
      reason,
      deleteMessageSeconds
    });

    return {
      content: [{
        type: "text",
        text: `Successfully banned user ${userId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Unban user handler
export async function unbanUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, reason } = UnbanUserSchema.parse(args);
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

    await guild.members.unban(userId, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully unbanned user ${userId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Add role to user handler
export async function addRoleToUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, roleId, reason } = AddRoleToUserSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    const role = await guild.roles.fetch(roleId);
    if (!role) {
      return {
        content: [{ type: "text", text: `Cannot find role with ID: ${roleId}` }],
        isError: true
      };
    }

    await member.roles.add(roleId, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully added role "${role.name}" to ${member.user.username}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Remove role from user handler
export async function removeRoleFromUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, roleId, reason } = RemoveRoleFromUserSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    const role = await guild.roles.fetch(roleId);
    if (!role) {
      return {
        content: [{ type: "text", text: `Cannot find role with ID: ${roleId}` }],
        isError: true
      };
    }

    await member.roles.remove(roleId, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully removed role "${role.name}" from ${member.user.username}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Get member info handler
export async function getMemberInfoHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId } = GetMemberInfoSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    const memberInfo = {
      id: member.id,
      username: member.user.username,
      discriminator: member.user.discriminator,
      displayName: member.displayName,
      nickname: member.nickname,
      bot: member.user.bot,
      joinedAt: member.joinedAt,
      premiumSince: member.premiumSince,
      roles: member.roles.cache.map(role => ({
        id: role.id,
        name: role.name,
        color: role.hexColor,
        position: role.position
      })),
      avatar: member.user.displayAvatarURL(),
      communicationDisabledUntil: member.communicationDisabledUntil,
      pending: member.pending
    };

    return {
      content: [{
        type: "text",
        text: JSON.stringify(memberInfo, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// List members handler
export async function listMembersHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, limit } = ListMembersSchema.parse(args);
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

    const members = await guild.members.fetch({ limit });

    const memberList = members.map(member => ({
      id: member.id,
      username: member.user.username,
      displayName: member.displayName,
      nickname: member.nickname,
      bot: member.user.bot,
      joinedAt: member.joinedAt,
      roles: member.roles.cache.size - 1 // Exclude @everyone
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          total: memberList.length,
          members: memberList
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Set nickname handler
export async function setNicknameHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, nickname, reason } = SetNicknameSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    await member.setNickname(nickname, reason);

    return {
      content: [{
        type: "text",
        text: nickname
          ? `Successfully set nickname to "${nickname}" for ${member.user.username}`
          : `Successfully cleared nickname for ${member.user.username}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Timeout user handler
export async function timeoutUserHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, duration, reason } = TimeoutUserSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    const timeoutUntil = new Date(Date.now() + duration * 1000);
    await member.timeout(duration * 1000, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully timed out ${member.user.username} for ${duration} seconds (until ${timeoutUntil.toISOString()})`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Remove timeout handler
export async function removeTimeoutHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, reason } = RemoveTimeoutSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    await member.timeout(null, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully removed timeout from ${member.user.username}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Get member roles handler
export async function getMemberRolesHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId } = GetMemberRolesSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    const roles = member.roles.cache
      .filter(role => role.id !== guild.id) // Exclude @everyone
      .map(role => ({
        id: role.id,
        name: role.name,
        color: role.hexColor,
        position: role.position,
        permissions: role.permissions.toArray()
      }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          userId,
          username: member.user.username,
          roleCount: roles.length,
          roles
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Move member voice channel handler
export async function moveMemberVoiceHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, userId, channelId, reason } = MoveMemberVoiceSchema.parse(args);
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

    const member = await guild.members.fetch(userId);
    if (!member) {
      return {
        content: [{ type: "text", text: `Cannot find member with ID: ${userId}` }],
        isError: true
      };
    }

    if (!member.voice.channel) {
      return {
        content: [{ type: "text", text: `Member ${member.user.username} is not in a voice channel` }],
        isError: true
      };
    }

    // If channelId is null, disconnect the user
    if (channelId === null) {
      await member.voice.disconnect(reason);
      return {
        content: [{
          type: "text",
          text: `Successfully disconnected ${member.user.username} from voice`
        }]
      };
    }

    // Otherwise move to the specified channel
    const targetChannel = await guild.channels.fetch(channelId);
    if (!targetChannel || !targetChannel.isVoiceBased()) {
      return {
        content: [{ type: "text", text: `Cannot find voice channel with ID: ${channelId}` }],
        isError: true
      };
    }

    await member.voice.setChannel(channelId, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully moved ${member.user.username} to ${targetChannel.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
