import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  SetRolePositionSchema,
  GetRoleMembersSchema,
  BulkAssignRoleSchema
} from "../schemas.js";

/**
 * Change role position in hierarchy
 */
export async function setRolePositionHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, roleId, position, reason } = SetRolePositionSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const role = await guild.roles.fetch(roleId);

    if (!role) {
      return {
        content: [{ type: "text", text: `Role ${roleId} not found` }],
        isError: true
      };
    }

    await role.setPosition(position, { reason });

    return {
      content: [{
        type: "text",
        text: `Role position updated successfully!\nRole: ${role.name}\nNew Position: ${position}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get all members with a specific role
 */
export async function getRoleMembersHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, roleId, limit } = GetRoleMembersSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const role = await guild.roles.fetch(roleId);

    if (!role) {
      return {
        content: [{ type: "text", text: `Role ${roleId} not found` }],
        isError: true
      };
    }

    // Fetch all members to check roles
    const members = await guild.members.fetch();
    const roleMembers = members.filter(member => member.roles.cache.has(roleId));

    if (roleMembers.size === 0) {
      return {
        content: [{
          type: "text",
          text: `No members have the role "${role.name}"`
        }]
      };
    }

    const limitedMembers = limit
      ? Array.from(roleMembers.values()).slice(0, limit)
      : Array.from(roleMembers.values());

    const memberList = limitedMembers.map(member => ({
      id: member.user.id,
      username: member.user.username,
      tag: member.user.tag,
      displayName: member.displayName,
      joinedAt: member.joinedAt?.toISOString()
    }));

    return {
      content: [{
        type: "text",
        text: `Found ${roleMembers.size} members with role "${role.name}":\n\n` +
          memberList.map(m => `${m.tag} (${m.displayName}) - ${m.id}`).join('\n') +
          (limit && roleMembers.size > limit ? `\n\n(Showing ${limit} of ${roleMembers.size})` : '')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Bulk assign role to multiple users
 */
export async function bulkAssignRoleHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, roleId, userIds, reason } = BulkAssignRoleSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const role = await guild.roles.fetch(roleId);

    if (!role) {
      return {
        content: [{ type: "text", text: `Role ${roleId} not found` }],
        isError: true
      };
    }

    const results = {
      successful: [] as string[],
      failed: [] as string[]
    };

    for (const userId of userIds) {
      try {
        const member = await guild.members.fetch(userId);
        await member.roles.add(roleId, reason);
        results.successful.push(userId);
      } catch (err) {
        results.failed.push(userId);
      }
    }

    return {
      content: [{
        type: "text",
        text: `Bulk role assignment complete!\n` +
          `Role: ${role.name}\n` +
          `Successful: ${results.successful.length}\n` +
          `Failed: ${results.failed.length}\n` +
          (results.failed.length > 0 ? `\nFailed IDs: ${results.failed.join(', ')}` : '')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
