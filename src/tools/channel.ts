import { z } from "zod";
import { ChannelType } from "discord.js";
import { ToolContext, ToolResponse } from "./types.js";
import { resolveSnowflakeOrDate } from "../utils/snowflake.js";
import {
  CreateTextChannelSchema,
  DeleteChannelSchema,
  ReadMessagesSchema,
  CreateCategorySchema,
  EditCategorySchema,
  DeleteCategorySchema,
  FindChannelSchema,
  ListChannelsSchema,
  RenameChannelSchema,
  MoveChannelToCategorySchema,
  FindCategorySchema,
  ListCategoriesSchema,
  EditTextChannelSchema,
  CreateVoiceChannelSchema,
  EditVoiceChannelSchema,
  CreateForumChannelSchema,
  EditForumChannelSchema,
  CreateStageChannelSchema,
  CreateAnnouncementChannelSchema
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

  // Category creation handler
export async function createCategoryHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, position, reason } = CreateCategorySchema.parse(args);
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
    const options: any = { name, type: ChannelType.GuildCategory };
    if (typeof position === "number") options.position = position;
    if (reason) options.reason = reason;
    const category = await guild.channels.create(options);
    return {
      content: [{ type: "text", text: `Successfully created category "${name}" with ID: ${category.id}` }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Category edit handler
export async function editCategoryHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { categoryId, name, position, reason } = EditCategorySchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }
    const category = await context.client.channels.fetch(categoryId);
    if (!category || category.type !== ChannelType.GuildCategory) {
      return {
        content: [{ type: "text", text: `Cannot find category with ID: ${categoryId}` }],
        isError: true
      };
    }
    const update: any = {};
    if (name) update.name = name;
    if (typeof position === "number") update.position = position;
    if (reason) update.reason = reason;
    await category.edit(update);
    return {
      content: [{ type: "text", text: `Successfully edited category with ID: ${categoryId}` }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Category deletion handler
export async function deleteCategoryHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { categoryId, reason } = DeleteCategorySchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }
    const category = await context.client.channels.fetch(categoryId);
    if (!category || category.type !== ChannelType.GuildCategory) {
      return {
        content: [{ type: "text", text: `Cannot find category with ID: ${categoryId}` }],
        isError: true
      };
    }
    await category.delete(reason || "Category deleted via API");
    return {
      content: [{ type: "text", text: `Successfully deleted category with ID: ${categoryId}` }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

  // Text channel creation handler
export async function createTextChannelHandler(
  args: unknown, 
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, channelName, topic, reason } = CreateTextChannelSchema.parse(args);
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

    // Create the text channel
    const channelOptions: any = {
      name: channelName,
      type: ChannelType.GuildText
    };
    if (topic) channelOptions.topic = topic;
    if (reason) channelOptions.reason = reason;
    const channel = await guild.channels.create(channelOptions);

    return {
      content: [{ 
        type: "text", 
        text: `Successfully created text channel "${channelName}" with ID: ${channel.id}` 
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Channel deletion handler
export async function deleteChannelHandler(
  args: unknown, 
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, reason } = DeleteChannelSchema.parse(args);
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

    // Check if channel can be deleted (has delete method)
    if (!('delete' in channel)) {
      return {
        content: [{ type: "text", text: `This channel type does not support deletion or the bot lacks permissions` }],
        isError: true
      };
    }

    // Delete the channel
    await channel.delete(reason || "Channel deleted via API");

    return {
      content: [{ 
        type: "text", 
        text: `Successfully deleted channel with ID: ${channelId}` 
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Message reading handler
export async function readMessagesHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, limit, before, after, around } = ReadMessagesSchema.parse(args);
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

    // Check if channel has messages (text channel, thread, etc.)
    if (!channel.isTextBased() || !('messages' in channel)) {
      return {
        content: [{ type: "text", text: `Channel type does not support reading messages` }],
        isError: true
      };
    }

    const fetchOptions: { limit: number; before?: string; after?: string; around?: string } = { limit };
    if (before) fetchOptions.before = resolveSnowflakeOrDate(before);
    if (after) fetchOptions.after = resolveSnowflakeOrDate(after);
    if (around) fetchOptions.around = resolveSnowflakeOrDate(around);

    const messages = await channel.messages.fetch(fetchOptions);

    if (messages.size === 0) {
      return {
        content: [{ type: "text", text: `No messages found in channel` }]
      };
    }

    // Format messages
    const formattedMessages = messages.map(msg => ({
      id: msg.id,
      content: msg.content,
      author: {
        id: msg.author.id,
        username: msg.author.username,
        bot: msg.author.bot
      },
      timestamp: msg.createdAt,
      attachments: msg.attachments.size,
      embeds: msg.embeds.length,
      replyTo: msg.reference ? msg.reference.messageId : null
    })).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          channelId,
          messageCount: formattedMessages.length,
          messages: formattedMessages
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Find channel handler
export async function findChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, type } = FindChannelSchema.parse(args);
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

    const channels = await guild.channels.fetch();
    let filteredChannels = Array.from(channels.values()).filter(c => c !== null);

    // Filter by name (case-insensitive partial match)
    if (name) {
      const searchName = name.toLowerCase();
      filteredChannels = filteredChannels.filter(c =>
        c!.name.toLowerCase().includes(searchName)
      );
    }

    // Filter by type
    if (type) {
      const channelType = ChannelType[type as keyof typeof ChannelType];
      filteredChannels = filteredChannels.filter(c => c!.type === channelType);
    }

    const channelInfo = filteredChannels.map(channel => ({
      id: channel!.id,
      name: channel!.name,
      type: ChannelType[channel!.type],
      categoryId: channel!.parentId,
      position: channel!.position
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          found: channelInfo.length,
          channels: channelInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// List channels handler
export async function listChannelsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, type } = ListChannelsSchema.parse(args);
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

    const channels = await guild.channels.fetch();
    let filteredChannels = Array.from(channels.values()).filter(c => c !== null);

    // Filter by type if specified
    if (type) {
      const channelType = ChannelType[type as keyof typeof ChannelType];
      filteredChannels = filteredChannels.filter(c => c!.type === channelType);
    }

    const channelInfo = filteredChannels.map(channel => ({
      id: channel!.id,
      name: channel!.name,
      type: ChannelType[channel!.type],
      categoryId: channel!.parentId,
      position: channel!.position,
      topic: 'topic' in channel! ? channel!.topic : null
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          total: channelInfo.length,
          channels: channelInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Rename channel handler
export async function renameChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, newName, reason } = RenameChannelSchema.parse(args);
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

    if (!('setName' in channel)) {
      return {
        content: [{ type: "text", text: `This channel type does not support renaming` }],
        isError: true
      };
    }

    await channel.setName(newName, reason);

    return {
      content: [{
        type: "text",
        text: `Successfully renamed channel to "${newName}"`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Move channel to category handler
export async function moveChannelToCategoryHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, categoryId, reason } = MoveChannelToCategorySchema.parse(args);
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

    // Verify category exists if not null
    if (categoryId) {
      const category = await context.client.channels.fetch(categoryId);
      if (!category || category.type !== ChannelType.GuildCategory) {
        return {
          content: [{ type: "text", text: `Cannot find category with ID: ${categoryId}` }],
          isError: true
        };
      }
    }

    if (!('setParent' in channel)) {
      return {
        content: [{ type: "text", text: `This channel type does not support moving to categories` }],
        isError: true
      };
    }

    await channel.setParent(categoryId, { reason });

    return {
      content: [{
        type: "text",
        text: categoryId
          ? `Successfully moved channel to category ${categoryId}`
          : `Successfully removed channel from category`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Find category handler
export async function findCategoryHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name } = FindCategorySchema.parse(args);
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

    const channels = await guild.channels.fetch();
    let categories = Array.from(channels.values()).filter(c =>
      c !== null && c.type === ChannelType.GuildCategory
    );

    // Filter by name (case-insensitive partial match)
    if (name) {
      const searchName = name.toLowerCase();
      categories = categories.filter(c =>
        c!.name.toLowerCase().includes(searchName)
      );
    }

    const categoryInfo = categories.map(category => ({
      id: category!.id,
      name: category!.name,
      position: category!.position
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          found: categoryInfo.length,
          categories: categoryInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// List categories handler
export async function listCategoriesHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, includeChannels } = ListCategoriesSchema.parse(args);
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

    const channels = await guild.channels.fetch();
    const categories = Array.from(channels.values()).filter(c =>
      c !== null && c.type === ChannelType.GuildCategory
    );

    const categoryInfo = categories.map(category => {
      const info: any = {
        id: category!.id,
        name: category!.name,
        position: category!.position
      };

      if (includeChannels) {
        const childChannels = Array.from(channels.values()).filter(c =>
          c !== null && c.parentId === category!.id
        );
        info.channels = childChannels.map(ch => ({
          id: ch!.id,
          name: ch!.name,
          type: ChannelType[ch!.type],
          position: ch!.position
        }));
      }

      return info;
    });

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          guildId,
          total: categoryInfo.length,
          categories: categoryInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Edit text channel handler
export async function editTextChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, name, topic, nsfw, slowmode, reason } = EditTextChannelSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || channel.type !== ChannelType.GuildText) {
      return {
        content: [{ type: "text", text: `Cannot find text channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const updates: any = { reason };
    if (name !== undefined) updates.name = name;
    if (topic !== undefined) updates.topic = topic;
    if (nsfw !== undefined) updates.nsfw = nsfw;
    if (slowmode !== undefined) updates.rateLimitPerUser = slowmode;

    await channel.edit(updates);

    return {
      content: [{
        type: "text",
        text: `Successfully edited text channel ${channelId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Create voice channel handler
export async function createVoiceChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, bitrate, userLimit, parentId, reason } = CreateVoiceChannelSchema.parse(args);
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

    const channelOptions: any = {
      name,
      type: ChannelType.GuildVoice,
      reason
    };
    if (bitrate !== undefined) channelOptions.bitrate = bitrate;
    if (userLimit !== undefined) channelOptions.userLimit = userLimit;
    if (parentId) channelOptions.parent = parentId;

    const channel = await guild.channels.create(channelOptions);

    return {
      content: [{
        type: "text",
        text: `Successfully created voice channel "${name}" with ID: ${channel.id}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Edit voice channel handler
export async function editVoiceChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, name, bitrate, userLimit, reason } = EditVoiceChannelSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || channel.type !== ChannelType.GuildVoice) {
      return {
        content: [{ type: "text", text: `Cannot find voice channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const updates: any = { reason };
    if (name !== undefined) updates.name = name;
    if (bitrate !== undefined) updates.bitrate = bitrate;
    if (userLimit !== undefined) updates.userLimit = userLimit;

    await channel.edit(updates);

    return {
      content: [{
        type: "text",
        text: `Successfully edited voice channel ${channelId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Create forum channel handler
export async function createForumChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, topic, parentId, reason } = CreateForumChannelSchema.parse(args);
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

    const channelOptions: any = {
      name,
      type: ChannelType.GuildForum,
      reason
    };
    if (topic) channelOptions.topic = topic;
    if (parentId) channelOptions.parent = parentId;

    const channel = await guild.channels.create(channelOptions);

    return {
      content: [{
        type: "text",
        text: `Successfully created forum channel "${name}" with ID: ${channel.id}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Edit forum channel handler
export async function editForumChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, name, topic, reason } = EditForumChannelSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || channel.type !== ChannelType.GuildForum) {
      return {
        content: [{ type: "text", text: `Cannot find forum channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const updates: any = { reason };
    if (name !== undefined) updates.name = name;
    if (topic !== undefined) updates.topic = topic;

    await channel.edit(updates);

    return {
      content: [{
        type: "text",
        text: `Successfully edited forum channel ${channelId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Create stage channel handler
export async function createStageChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, topic, parentId, reason } = CreateStageChannelSchema.parse(args);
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

    const channelOptions: any = {
      name,
      type: ChannelType.GuildStageVoice,
      reason
    };
    if (topic) channelOptions.topic = topic;
    if (parentId) channelOptions.parent = parentId;

    const channel = await guild.channels.create(channelOptions);

    return {
      content: [{
        type: "text",
        text: `Successfully created stage channel "${name}" with ID: ${channel.id}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Create announcement channel handler
export async function createAnnouncementChannelHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { guildId, name, topic, parentId, reason } = CreateAnnouncementChannelSchema.parse(args);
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

    const channelOptions: any = {
      name,
      type: ChannelType.GuildAnnouncement,
      reason
    };
    if (topic) channelOptions.topic = topic;
    if (parentId) channelOptions.parent = parentId;

    const channel = await guild.channels.create(channelOptions);

    return {
      content: [{
        type: "text",
        text: `Successfully created announcement channel "${name}" with ID: ${channel.id}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
