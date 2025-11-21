import { ToolContext, ToolResponse } from "./types.js";
import {
  GetUserIdByNameSchema,
  KickUserSchema,
  BanUserSchema,
  UnbanUserSchema,
  AddRoleToUserSchema,
  RemoveRoleFromUserSchema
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
