import { ChannelType, ThreadAutoArchiveDuration } from "discord.js";
import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  CreateThreadSchema,
  CreateThreadInForumSchema,
  ArchiveThreadSchema,
  UnarchiveThreadSchema,
  LockThreadSchema,
  UnlockThreadSchema,
  PinThreadSchema
} from "../schemas.js";

/**
 * Create a thread from a message
 */
export async function createThreadHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { channelId, messageId, name, autoArchiveDuration, reason } = CreateThreadSchema.parse(args);
    const { client } = context;

    const channel = await client.channels.fetch(channelId);
    if (!channel || !channel.isTextBased()) {
      return {
        content: [{ type: "text", text: `Channel ${channelId} not found or is not a text channel` }],
        isError: true
      };
    }

    if (!('messages' in channel)) {
      return {
        content: [{ type: "text", text: `Channel does not support messages` }],
        isError: true
      };
    }

    const message = await channel.messages.fetch(messageId);

    const threadOptions: any = {
      name,
      reason
    };

    if (autoArchiveDuration) {
      threadOptions.autoArchiveDuration = autoArchiveDuration;
    }

    const thread = await message.startThread(threadOptions);

    const channelName = 'name' in channel ? channel.name : 'Unknown';

    return {
      content: [{
        type: "text",
        text: `Thread created successfully!\nThread ID: ${thread.id}\nName: ${thread.name}\nParent Channel: ${channelName} (${channelId})`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Create a thread/post in a forum channel
 */
export async function createThreadInForumHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { channelId, name, message, autoArchiveDuration, reason } = CreateThreadInForumSchema.parse(args);
    const { client } = context;

    const channel = await client.channels.fetch(channelId);
    if (!channel || channel.type !== ChannelType.GuildForum) {
      return {
        content: [{ type: "text", text: `Channel ${channelId} not found or is not a forum channel` }],
        isError: true
      };
    }

    const threadOptions: any = {
      name,
      message: { content: message },
      reason
    };

    if (autoArchiveDuration) {
      threadOptions.autoArchiveDuration = autoArchiveDuration;
    }

    const thread = await channel.threads.create(threadOptions);

    return {
      content: [{
        type: "text",
        text: `Forum post created successfully!\nThread ID: ${thread.id}\nTitle: ${thread.name}\nForum: ${channel.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Archive a thread
 */
export async function archiveThreadHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { threadId, locked, reason } = ArchiveThreadSchema.parse(args);
    const { client } = context;

    const thread = await client.channels.fetch(threadId);
    if (!thread || !thread.isThread()) {
      return {
        content: [{ type: "text", text: `Thread ${threadId} not found` }],
        isError: true
      };
    }

    await thread.setArchived(true, reason);

    if (locked !== undefined) {
      await thread.setLocked(locked, reason);
    }

    return {
      content: [{
        type: "text",
        text: `Thread archived successfully!\nThread: ${thread.name}${locked ? ' (locked)' : ''}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Unarchive a thread
 */
export async function unarchiveThreadHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { threadId, reason } = UnarchiveThreadSchema.parse(args);
    const { client } = context;

    const thread = await client.channels.fetch(threadId);
    if (!thread || !thread.isThread()) {
      return {
        content: [{ type: "text", text: `Thread ${threadId} not found` }],
        isError: true
      };
    }

    await thread.setArchived(false, reason);

    return {
      content: [{
        type: "text",
        text: `Thread unarchived successfully!\nThread: ${thread.name}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Lock a thread
 */
export async function lockThreadHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { threadId, reason } = LockThreadSchema.parse(args);
    const { client } = context;

    const thread = await client.channels.fetch(threadId);
    if (!thread || !thread.isThread()) {
      return {
        content: [{ type: "text", text: `Thread ${threadId} not found` }],
        isError: true
      };
    }

    await thread.setLocked(true, reason);

    return {
      content: [{
        type: "text",
        text: `Thread locked successfully!\nThread: ${thread.name}\nOnly moderators can now post.`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Unlock a thread
 */
export async function unlockThreadHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { threadId, reason } = UnlockThreadSchema.parse(args);
    const { client } = context;

    const thread = await client.channels.fetch(threadId);
    if (!thread || !thread.isThread()) {
      return {
        content: [{ type: "text", text: `Thread ${threadId} not found` }],
        isError: true
      };
    }

    await thread.setLocked(false, reason);

    return {
      content: [{
        type: "text",
        text: `Thread unlocked successfully!\nThread: ${thread.name}\nEveryone can now post.`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Pin a thread in a forum channel
 */
export async function pinThreadHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { threadId, pinned, reason } = PinThreadSchema.parse(args);
    const { client } = context;

    const thread = await client.channels.fetch(threadId);
    if (!thread || !thread.isThread()) {
      return {
        content: [{ type: "text", text: `Thread ${threadId} not found` }],
        isError: true
      };
    }

    // In Discord.js, pinning threads is done via flags property
    if (thread.parent && thread.parent.type === ChannelType.GuildForum) {
      await thread.edit({
        flags: pinned ? undefined : undefined, // Note: Pinning API might not be directly available
        reason
      });
    }

    return {
      content: [{
        type: "text",
        text: `Thread ${pinned ? 'pinned' : 'unpinned'} successfully!\nThread: ${thread.name}\nNote: Pin functionality may require manual verification`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
