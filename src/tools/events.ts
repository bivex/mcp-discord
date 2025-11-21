import { GuildScheduledEventEntityType, GuildScheduledEventPrivacyLevel } from "discord.js";
import { ToolContext, ToolResponse } from "./types.js";
import { handleDiscordError } from "../errorHandler.js";
import {
  CreateEventSchema,
  EditEventSchema,
  DeleteEventSchema,
  ListEventsSchema,
  GetEventUsersSchema
} from "../schemas.js";

/**
 * Create a scheduled event
 */
export async function createEventHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, name, description, scheduledStartTime, scheduledEndTime, channelId, location, reason } = CreateEventSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);

    const eventOptions: any = {
      name,
      scheduledStartTime: new Date(scheduledStartTime),
      privacyLevel: GuildScheduledEventPrivacyLevel.GuildOnly,
      reason
    };

    if (description) {
      eventOptions.description = description;
    }

    if (scheduledEndTime) {
      eventOptions.scheduledEndTime = new Date(scheduledEndTime);
    }

    if (channelId) {
      eventOptions.channel = channelId;
      eventOptions.entityType = GuildScheduledEventEntityType.StageInstance;
    } else if (location) {
      eventOptions.entityMetadata = { location };
      eventOptions.entityType = GuildScheduledEventEntityType.External;
    } else {
      return {
        content: [{ type: "text", text: "Either channelId or location must be provided" }],
        isError: true
      };
    }

    const event = await guild.scheduledEvents.create(eventOptions);

    return {
      content: [{
        type: "text",
        text: `Event created successfully!\nEvent ID: ${event.id}\nName: ${event.name}\nStarts: ${event.scheduledStartAt?.toISOString()}\n${location ? `Location: ${location}` : `Channel: <#${channelId}>`}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Edit a scheduled event
 */
export async function editEventHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, eventId, name, description, scheduledStartTime, scheduledEndTime, channelId, location, reason } = EditEventSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const event = await guild.scheduledEvents.fetch(eventId);

    if (!event) {
      return {
        content: [{ type: "text", text: `Event ${eventId} not found` }],
        isError: true
      };
    }

    const updates: any = { reason };

    if (name) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (scheduledStartTime) updates.scheduledStartTime = new Date(scheduledStartTime);
    if (scheduledEndTime) updates.scheduledEndTime = new Date(scheduledEndTime);
    if (channelId) updates.channel = channelId;
    if (location) updates.entityMetadata = { location };

    await event.edit(updates);

    return {
      content: [{
        type: "text",
        text: `Event updated successfully!\nEvent: ${event.name}\nUpdated fields: ${Object.keys(updates).filter(k => k !== 'reason').join(', ')}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Delete a scheduled event
 */
export async function deleteEventHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, eventId, reason } = DeleteEventSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const event = await guild.scheduledEvents.fetch(eventId);

    if (!event) {
      return {
        content: [{ type: "text", text: `Event ${eventId} not found` }],
        isError: true
      };
    }

    const eventName = event.name;
    await event.delete();

    return {
      content: [{
        type: "text",
        text: `Event deleted successfully!\nDeleted: ${eventName}`
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * List all scheduled events
 */
export async function listEventsHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId } = ListEventsSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const events = await guild.scheduledEvents.fetch();

    if (events.size === 0) {
      return {
        content: [{
          type: "text",
          text: `No scheduled events found in ${guild.name}`
        }]
      };
    }

    const eventList = events.map(event => ({
      id: event.id,
      name: event.name,
      description: event.description,
      scheduledStart: event.scheduledStartAt?.toISOString(),
      scheduledEnd: event.scheduledEndAt?.toISOString(),
      status: event.status,
      userCount: event.userCount,
      location: event.entityMetadata?.location,
      channelId: event.channelId
    }));

    return {
      content: [{
        type: "text",
        text: `Found ${eventList.length} scheduled events in ${guild.name}:\n\n` +
          eventList.map(e =>
            `**${e.name}** (${e.id})\n` +
            `  Status: ${e.status}\n` +
            `  Start: ${e.scheduledStart}\n` +
            `  ${e.location ? `Location: ${e.location}` : `Channel: <#${e.channelId}>`}\n` +
            `  Interested: ${e.userCount || 0} users`
          ).join('\n\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}

/**
 * Get users interested in an event
 */
export async function getEventUsersHandler(
  args: unknown,
  context: ToolContext
): Promise<ToolResponse> {
  try {
    const { guildId, eventId, limit } = GetEventUsersSchema.parse(args);
    const { client } = context;

    const guild = await client.guilds.fetch(guildId);
    const event = await guild.scheduledEvents.fetch(eventId);

    if (!event) {
      return {
        content: [{ type: "text", text: `Event ${eventId} not found` }],
        isError: true
      };
    }

    const users = await event.fetchSubscribers({ limit: limit || 100 });

    if (users.size === 0) {
      return {
        content: [{
          type: "text",
          text: `No users interested in "${event.name}" yet.`
        }]
      };
    }

    const userList = users.map(subscriber => ({
      id: subscriber.user.id,
      username: subscriber.user.username,
      tag: subscriber.user.tag
    }));

    return {
      content: [{
        type: "text",
        text: `${users.size} users interested in "${event.name}":\n\n` +
          userList.map(u => `${u.tag} (${u.id})`).join('\n')
      }]
    };
  } catch (error) {
    return handleDiscordError(error);
  }
}
