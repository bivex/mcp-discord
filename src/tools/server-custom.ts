import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  SetServerIconSchema,
  SetServerBannerSchema,
  GetServerIntegrationsSchema
} from "../schemas.js";

/**
 * Set server icon
 */
export async function setServerIconHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, iconUrl, reason } = SetServerIconSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    await guild.setIcon(iconUrl, reason);

    return {
      content: [{
        type: "text",
        text: `Server icon updated successfully!\nServer: ${guild.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Set server banner
 */
export async function setServerBannerHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, bannerUrl, reason } = SetServerBannerSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    if (!guild.features.includes('BANNER')) {
      return {
        content: [{ type: "text", text: "This server doesn't have access to banners (requires boost level 2+)" }],
        isError: true
      };
    }

    await guild.setBanner(bannerUrl, reason);

    return {
      content: [{
        type: "text",
        text: `Server banner updated successfully!\nServer: ${guild.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get server integrations
 */
export async function getServerIntegrationsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = GetServerIntegrationsSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const integrations = await guild.fetchIntegrations();

    if (integrations.size === 0) {
      return {
        content: [{
          type: "text",
          text: `No integrations found in ${guild.name}`
        }]
      };
    }

    const integrationList = integrations.map(integration => ({
      id: integration.id,
      name: integration.name,
      type: integration.type,
      enabled: integration.enabled,
      account: integration.account?.name || 'Unknown'
    }));

    return {
      content: [{
        type: "text",
        text: `Found ${integrationList.length} integrations in ${guild.name}:\n\n` +
          integrationList.map(i =>
            `**${i.name}** (${i.type})\n` +
            `  ID: ${i.id}\n` +
            `  Status: ${i.enabled ? 'Enabled' : 'Disabled'}\n` +
            `  Account: ${i.account}`
          ).join('\n\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
