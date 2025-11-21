import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  ListEmojisSchema,
  CreateEmojiSchema,
  DeleteEmojiSchema,
  ListStickersSchema
} from "../schemas.js";

/**
 * List all emojis in a server
 */
export async function listEmojisHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = ListEmojisSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const emojis = await guild.emojis.fetch();

    const emojiList = emojis.map(emoji => ({
      id: emoji.id,
      name: emoji.name,
      animated: emoji.animated || false,
      managed: emoji.managed,
      requiresColons: emoji.requiresColons,
      url: emoji.url,
      createdAt: emoji.createdAt?.toISOString()
    }));

    return {
      content: [{
        type: "text",
        text: `Found ${emojiList.length} emojis in ${guild.name}:\n\n` +
          emojiList.map(e =>
            `${e.animated ? '<a:' : '<:'}${e.name}:${e.id}> - ${e.name}${e.managed ? ' (managed)' : ''}`
          ).join('\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Create a custom emoji
 */
export async function createEmojiHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, name, imageUrl, reason } = CreateEmojiSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    const emoji = await guild.emojis.create({
      attachment: imageUrl,
      name,
      reason
    });

    return {
      content: [{
        type: "text",
        text: `Emoji created successfully!\nEmoji: ${emoji.animated ? '<a:' : '<:'}${emoji.name}:${emoji.id}>\nName: ${emoji.name}\nID: ${emoji.id}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Delete a custom emoji
 */
export async function deleteEmojiHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, emojiId, reason } = DeleteEmojiSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const emoji = await guild.emojis.fetch(emojiId);

    if (!emoji) {
      return {
        content: [{ type: "text", text: `Emoji ${emojiId} not found` }],
        isError: true
      };
    }

    const emojiName = emoji.name;
    await guild.emojis.delete(emojiId, reason);

    return {
      content: [{
        type: "text",
        text: `Emoji deleted successfully!\nDeleted: ${emojiName} (${emojiId})`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * List all stickers in a server
 */
export async function listStickersHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = ListStickersSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const stickers = await guild.stickers.fetch();

    const stickerList = stickers.map(sticker => ({
      id: sticker.id,
      name: sticker.name,
      description: sticker.description,
      tags: sticker.tags,
      format: sticker.format,
      url: sticker.url
    }));

    return {
      content: [{
        type: "text",
        text: `Found ${stickerList.length} stickers in ${guild.name}:\n\n` +
          stickerList.map(s =>
            `**${s.name}** (${s.id})\n  Description: ${s.description || 'None'}\n  Tags: ${s.tags || 'None'}`
          ).join('\n\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
