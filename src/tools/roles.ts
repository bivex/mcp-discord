import { ToolContext, ToolResponse } from "./types.js";
import {
  ListRolesSchema,
  CreateRoleSchema,
  DeleteRoleSchema,
  EditRoleSchema
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

// List roles handler
export async function listRolesHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId } = ListRolesSchema.parse(args);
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

    const roles = await guild.roles.fetch();
    const roleInfo = roles.map(role => ({
      id: role.id,
      name: role.name,
      color: role.hexColor,
      position: role.position,
      permissions: role.permissions.toArray(),
      mentionable: role.mentionable,
      hoist: role.hoist,
      managed: role.managed
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          total: roleInfo.length,
          roles: roleInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Create role handler
export async function createRoleHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, color, hoist, mentionable, permissions, reason } = CreateRoleSchema.parse(args);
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

    const roleData: any = {
      name,
      reason
    };

    if (color !== undefined) roleData.color = color;
    if (hoist !== undefined) roleData.hoist = hoist;
    if (mentionable !== undefined) roleData.mentionable = mentionable;
    if (permissions !== undefined) roleData.permissions = permissions;

    const role = await guild.roles.create(roleData);

    return {
      content: [{
        type: "text",
        text: `Successfully created role "${role.name}" with ID: ${role.id}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Edit role handler
export async function editRoleHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, roleId, name, color, hoist, mentionable, permissions, reason } = EditRoleSchema.parse(args);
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

    const role = await guild.roles.fetch(roleId);
    if (!role) {
      return {
        content: [{ type: "text", text: `Cannot find role with ID: ${roleId}` }],
        isError: true
      };
    }

    const roleData: any = { reason };
    if (name !== undefined) roleData.name = name;
    if (color !== undefined) roleData.color = color;
    if (hoist !== undefined) roleData.hoist = hoist;
    if (mentionable !== undefined) roleData.mentionable = mentionable;
    if (permissions !== undefined) roleData.permissions = permissions;

    await role.edit(roleData);

    return {
      content: [{
        type: "text",
        text: `Successfully edited role "${role.name}" (${roleId})`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Delete role handler
export async function deleteRoleHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, roleId, reason } = DeleteRoleSchema.parse(args);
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

    const role = await guild.roles.fetch(roleId);
    if (!role) {
      return {
        content: [{ type: "text", text: `Cannot find role with ID: ${roleId}` }],
        isError: true
      };
    }

    await role.delete(reason);

    return {
      content: [{
        type: "text",
        text: `Successfully deleted role with ID: ${roleId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
