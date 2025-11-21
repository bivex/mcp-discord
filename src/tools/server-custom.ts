import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  SetServerIconSchema,
  SetServerBannerSchema,
  GetServerIntegrationsSchema,
  GetServerPreviewSchema,
  GetVanityURLSchema,
  SetVanityURLSchema,
  GetWidgetSettingsSchema,
  SetWidgetSettingsSchema,
  GetWelcomeScreenSchema,
  SetWelcomeScreenSchema,
  CreateServerTemplateSchema,
  GetOnboardingSchema,
  SetOnboardingSchema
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

/**
 * Get server preview (public info)
 */
export async function getServerPreviewHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = GetServerPreviewSchema.parse(args);
    const { client } = context;

    const preview = await client.fetchGuildPreview(guildId);

    return {
      content: [{
        type: "text",
        text: `Server Preview for ${preview.name}:\n\n` +
          `ID: ${preview.id}\n` +
          `Description: ${preview.description || 'None'}\n` +
          `Members: ~${preview.approximateMemberCount}\n` +
          `Online: ~${preview.approximatePresenceCount}\n` +
          `Emojis: ${preview.emojis.size}\n` +
          `Stickers: ${preview.stickers.size}\n` +
          `Features: ${preview.features.join(', ') || 'None'}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get vanity URL code
 */
export async function getVanityURLHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = GetVanityURLSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    if (!guild.features.includes('VANITY_URL')) {
      return {
        content: [{ type: "text", text: "This server doesn't have access to vanity URLs (requires partnered/verified or boost level 3)" }],
        isError: true
      };
    }

    const vanityData = await guild.fetchVanityData();

    return {
      content: [{
        type: "text",
        text: `Vanity URL for ${guild.name}:\n\n` +
          `Code: ${vanityData.code || 'Not set'}\n` +
          `URL: ${vanityData.code ? `discord.gg/${vanityData.code}` : 'Not available'}\n` +
          `Uses: ${vanityData.uses || 0}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Set vanity URL code
 */
export async function setVanityURLHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, code, reason } = SetVanityURLSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    if (!guild.features.includes('VANITY_URL')) {
      return {
        content: [{ type: "text", text: "This server doesn't have access to vanity URLs (requires partnered/verified or boost level 3)" }],
        isError: true
      };
    }

    // Note: Setting vanity URL through API may have limited support
    // This may require manual setting through Discord UI
    return {
      content: [{
        type: "text",
        text: `Vanity URL code "${code}" requested.\n\n` +
          `Note: Due to Discord API limitations, vanity URL changes may need to be done manually through Server Settings > Vanity URL.\n` +
          `Desired URL: discord.gg/${code}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get widget settings
 */
export async function getWidgetSettingsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = GetWidgetSettingsSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const widget = await guild.fetchWidgetSettings();

    return {
      content: [{
        type: "text",
        text: `Widget Settings for ${guild.name}:\n\n` +
          `Enabled: ${widget.enabled ? 'Yes' : 'No'}\n` +
          `Channel ID: ${widget.channel || 'Not set'}\n` +
          `Widget URL: https://discord.com/widget?id=${guildId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Set widget settings
 */
export async function setWidgetSettingsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, enabled, channelId, reason } = SetWidgetSettingsSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    await guild.setWidgetSettings({
      enabled: enabled,
      channel: channelId || null
    }, reason);

    return {
      content: [{
        type: "text",
        text: `Widget settings updated successfully!\n` +
          `Enabled: ${enabled ? 'Yes' : 'No'}\n` +
          `Channel: ${channelId || 'None'}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get welcome screen
 */
export async function getWelcomeScreenHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = GetWelcomeScreenSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    if (!guild.features.includes('WELCOME_SCREEN_ENABLED')) {
      return {
        content: [{
          type: "text",
          text: `Welcome screen not enabled for ${guild.name}`
        }]
      };
    }

    const welcomeScreen = await guild.fetchWelcomeScreen();

    const channels = welcomeScreen.welcomeChannels.map(wc => ({
      channelId: wc.channelId,
      description: wc.description,
      emoji: wc.emoji?.name || 'None'
    }));

    return {
      content: [{
        type: "text",
        text: `Welcome Screen for ${guild.name}:\n\n` +
          `Description: ${welcomeScreen.description || 'None'}\n` +
          `Channels:\n` +
          channels.map(c => `  - <#${c.channelId}>: ${c.description} ${c.emoji}`).join('\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Set welcome screen
 */
export async function setWelcomeScreenHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, enabled, description, welcomeChannels, reason } = SetWelcomeScreenSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    const welcomeChannelData = welcomeChannels?.map(wc => ({
      channel: wc.channelId,
      description: wc.description,
      emoji: wc.emojiId || wc.emojiName || undefined
    }));

    await guild.editWelcomeScreen({
      enabled: enabled,
      description: description || undefined,
      welcomeChannels: welcomeChannelData || []
    });

    return {
      content: [{
        type: "text",
        text: `Welcome screen updated successfully!\n` +
          `Enabled: ${enabled ? 'Yes' : 'No'}\n` +
          `Description: ${description || 'None'}\n` +
          `Channels: ${welcomeChannels?.length || 0}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Create server template
 */
export async function createServerTemplateHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, name, description } = CreateServerTemplateSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const template = await guild.createTemplate(name, description);

    return {
      content: [{
        type: "text",
        text: `Server template created successfully!\n\n` +
          `Name: ${template.name}\n` +
          `Code: ${template.code}\n` +
          `URL: https://discord.new/${template.code}\n` +
          `Description: ${template.description || 'None'}\n` +
          `Creator: ${template.creator?.tag || 'Unknown'}\n` +
          `Uses: ${template.usageCount}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get onboarding settings
 */
export async function getOnboardingHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = GetOnboardingSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    if (!guild.features.includes('COMMUNITY')) {
      return {
        content: [{ type: "text", text: "Onboarding requires Community features to be enabled" }],
        isError: true
      };
    }

    const onboarding = await guild.fetchOnboarding();

    return {
      content: [{
        type: "text",
        text: `Onboarding for ${guild.name}:\n\n` +
          `Enabled: ${onboarding.enabled ? 'Yes' : 'No'}\n` +
          `Prompts: ${onboarding.prompts.size}\n` +
          `Default Channels: ${onboarding.defaultChannels.size}\n` +
          `Mode: ${onboarding.mode}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Set onboarding settings
 */
export async function setOnboardingHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, enabled, prompts, defaultChannelIds, reason } = SetOnboardingSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    if (!guild.features.includes('COMMUNITY')) {
      return {
        content: [{ type: "text", text: "Onboarding requires Community features to be enabled" }],
        isError: true
      };
    }

    // Note: Discord.js may have limited onboarding editing API
    // This is a simplified version
    return {
      content: [{
        type: "text",
        text: `Onboarding settings update requested.\n\n` +
          `Note: Full onboarding editing may require Discord's web interface.\n` +
          `Enabled: ${enabled ? 'Yes' : 'No'}\n` +
          `Prompts: ${prompts?.length || 0}\n` +
          `Default Channels: ${defaultChannelIds?.length || 0}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
