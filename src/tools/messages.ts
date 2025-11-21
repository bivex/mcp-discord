import { ToolContext, ToolResponse } from "./types.js";
import {
  EditMessageSchema,
  PinMessageSchema,
  UnpinMessageSchema,
  GetPinnedMessagesSchema,
  BulkDeleteMessagesSchema,
  CrosspostMessageSchema,
  CreatePollSchema
} from "../schemas.js";
import { handleDiscordError } from "../errorHandler.js";

// Edit message handler
export async function editMessageHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, messageId, content } = EditMessageSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased()) {
      return {
        content: [{ type: "text", text: `Cannot find text channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const message = await channel.messages.fetch(messageId);
    if (!message) {
      return {
        content: [{ type: "text", text: `Cannot find message with ID: ${messageId}` }],
        isError: true
      };
    }

    // Check if bot is the author
    if (message.author.id !== context.client.user?.id) {
      return {
        content: [{ type: "text", text: "Can only edit messages sent by the bot" }],
        isError: true
      };
    }

    await message.edit(content);

    return {
      content: [{
        type: "text",
        text: `Successfully edited message ${messageId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Pin message handler
export async function pinMessageHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, messageId, reason } = PinMessageSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased()) {
      return {
        content: [{ type: "text", text: `Cannot find text channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const message = await channel.messages.fetch(messageId);
    if (!message) {
      return {
        content: [{ type: "text", text: `Cannot find message with ID: ${messageId}` }],
        isError: true
      };
    }

    await message.pin(reason);

    return {
      content: [{
        type: "text",
        text: `Successfully pinned message ${messageId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Unpin message handler
export async function unpinMessageHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, messageId, reason } = UnpinMessageSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased()) {
      return {
        content: [{ type: "text", text: `Cannot find text channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const message = await channel.messages.fetch(messageId);
    if (!message) {
      return {
        content: [{ type: "text", text: `Cannot find message with ID: ${messageId}` }],
        isError: true
      };
    }

    await message.unpin(reason);

    return {
      content: [{
        type: "text",
        text: `Successfully unpinned message ${messageId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Get pinned messages handler
export async function getPinnedMessagesHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId } = GetPinnedMessagesSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased()) {
      return {
        content: [{ type: "text", text: `Cannot find text channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const pinnedMessages = await channel.messages.fetchPinned();

    if (pinnedMessages.size === 0) {
      return {
        content: [{ type: "text", text: "No pinned messages in this channel" }]
      };
    }

    const messageInfo = pinnedMessages.map(msg => ({
      id: msg.id,
      content: msg.content,
      author: {
        id: msg.author.id,
        username: msg.author.username,
        bot: msg.author.bot
      },
      createdAt: msg.createdAt,
      attachments: msg.attachments.size,
      embeds: msg.embeds.length
    }));

    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          channelId,
          pinnedCount: messageInfo.length,
          messages: messageInfo
        }, null, 2)
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Bulk delete messages handler
export async function bulkDeleteMessagesHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, messageIds, amount, filterBots, filterUsers, reason } = BulkDeleteMessagesSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased() || !('bulkDelete' in channel)) {
      return {
        content: [{ type: "text", text: `Cannot find text channel or channel doesn't support bulk delete with ID: ${channelId}` }],
        isError: true
      };
    }

    let deletedCount = 0;

    // Delete specific message IDs if provided
    if (messageIds && messageIds.length > 0) {
      if (messageIds.length > 100) {
        return {
          content: [{ type: "text", text: "Cannot delete more than 100 messages at once" }],
          isError: true
        };
      }
      const deleted = await channel.bulkDelete(messageIds, true);
      deletedCount = deleted.size;
    }
    // Or delete by amount with filters
    else if (amount) {
      if (amount < 2 || amount > 100) {
        return {
          content: [{ type: "text", text: "Amount must be between 2 and 100" }],
          isError: true
        };
      }

      const messages = await channel.messages.fetch({ limit: amount });
      let filteredMessages = Array.from(messages.values());

      if (filterBots !== undefined) {
        filteredMessages = filteredMessages.filter(msg => msg.author.bot === filterBots);
      }
      if (filterUsers !== undefined) {
        filteredMessages = filteredMessages.filter(msg => !msg.author.bot === filterUsers);
      }

      if (filteredMessages.length === 0) {
        return {
          content: [{ type: "text", text: "No messages match the filters" }]
        };
      }

      const deleted = await channel.bulkDelete(filteredMessages, true);
      deletedCount = deleted.size;
    } else {
      return {
        content: [{ type: "text", text: "Must provide either messageIds or amount" }],
        isError: true
      };
    }

    return {
      content: [{
        type: "text",
        text: `Successfully deleted ${deletedCount} message(s) from channel ${channelId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Crosspost message handler (for announcement channels)
export async function crosspostMessageHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, messageId } = CrosspostMessageSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased()) {
      return {
        content: [{ type: "text", text: `Cannot find channel with ID: ${channelId}` }],
        isError: true
      };
    }

    const message = await channel.messages.fetch(messageId);
    if (!message) {
      return {
        content: [{ type: "text", text: `Cannot find message with ID: ${messageId}` }],
        isError: true
      };
    }

    if (!('crosspost' in message)) {
      return {
        content: [{ type: "text", text: "This message cannot be crossposted (not in an announcement channel)" }],
        isError: true
      };
    }

    await message.crosspost();

    return {
      content: [{
        type: "text",
        text: `Successfully crossposted message ${messageId}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

// Create poll handler
export async function createPollHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  const { channelId, question, answers, duration, allowMultiselect } = CreatePollSchema.parse(args);
  try {
    if (!context.client.isReady()) {
      return {
        content: [{ type: "text", text: "Discord client not logged in." }],
        isError: true
      };
    }

    const channel = await context.client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased()) {
      return {
        content: [{ type: "text", text: `Cannot find text channel with ID: ${channelId}` }],
        isError: true
      };
    }

    if (!('send' in channel)) {
      return {
        content: [{ type: "text", text: "Cannot send messages to this channel type" }],
        isError: true
      };
    }

    // Create poll using Discord's poll system
    const pollAnswers = answers.map((answer) => ({
      text: answer
    }));

    const message = await channel.send({
      poll: {
        question: { text: question },
        answers: pollAnswers,
        duration: duration || 24, // Default 24 hours
        allowMultiselect: allowMultiselect || false
      }
    });

    return {
      content: [{
        type: "text",
        text: `Poll created successfully!\nMessage ID: ${message.id}\nQuestion: ${question}\nAnswers: ${answers.length}\nDuration: ${duration || 24} hours`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
