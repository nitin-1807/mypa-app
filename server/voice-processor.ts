import { storage } from "./storage";
import type { InsertTask, InsertEvent } from "@shared/schema";

interface VoiceCommandResult {
  success: boolean;
  message: string;
  data?: any;
}

export async function processVoiceCommand(text: string): Promise<VoiceCommandResult> {
  const lowerText = text.toLowerCase().trim();

  // Create task patterns
  if (
    lowerText.includes("create task") ||
    lowerText.includes("add task") ||
    lowerText.includes("new task") ||
    lowerText.includes("remind me to")
  ) {
    return await createTaskFromVoice(text);
  }

  // Create event patterns
  if (
    lowerText.includes("schedule") ||
    lowerText.includes("create event") ||
    lowerText.includes("add event") ||
    lowerText.includes("meeting")
  ) {
    return await createEventFromVoice(text);
  }

  // Show tasks patterns
  if (
    lowerText.includes("show") && lowerText.includes("task") ||
    lowerText.includes("what tasks") ||
    lowerText.includes("my tasks") ||
    lowerText.includes("list tasks")
  ) {
    const tasks = await storage.getAllTasks();
    const activeTasks = tasks.filter((t) => !t.completed);
    return {
      success: true,
      message: `You have ${activeTasks.length} active task${activeTasks.length !== 1 ? 's' : ''}. ${
        activeTasks.slice(0, 3).map((t) => t.title).join(", ")
      }`,
    };
  }

  // Show calendar patterns
  if (
    lowerText.includes("calendar") ||
    lowerText.includes("events") ||
    lowerText.includes("schedule")
  ) {
    const events = await storage.getAllEvents();
    const upcomingEvents = events.filter((e) => new Date(e.startTime) >= new Date());
    return {
      success: true,
      message: `You have ${upcomingEvents.length} upcoming event${upcomingEvents.length !== 1 ? 's' : ''}`,
    };
  }

  return {
    success: false,
    message: "I didn't understand that command. Try saying 'create task' or 'show my tasks'.",
  };
}

async function createTaskFromVoice(text: string): Promise<VoiceCommandResult> {
  // Extract task title from various patterns
  let title = text;

  const patterns = [
    /create task (.+)/i,
    /add task (.+)/i,
    /new task (.+)/i,
    /remind me to (.+)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      title = match[1];
      break;
    }
  }

  // Clean up the title
  title = title.replace(/^(called|named|titled)\s+/i, "").trim();

  if (!title || title.length < 2) {
    return {
      success: false,
      message: "I couldn't understand the task name. Please try again.",
    };
  }

  // Determine priority from keywords
  let priority: "low" | "medium" | "high" = "medium";
  if (/\b(urgent|important|critical|asap)\b/i.test(text)) {
    priority = "high";
  } else if (/\b(low|minor|sometime)\b/i.test(text)) {
    priority = "low";
  }

  const taskData: InsertTask = {
    title,
    priority,
    completed: false,
    description: null,
    dueDate: null,
  };

  const task = await storage.createTask(taskData);

  // Create notification
  await storage.createNotification({
    title: "Task Created",
    message: `"${task.title}" has been added to your tasks`,
    type: "success",
    read: false,
    taskId: task.id,
    eventId: null,
  });

  return {
    success: true,
    message: `Task "${title}" created successfully`,
    data: task,
  };
}

async function createEventFromVoice(text: string): Promise<VoiceCommandResult> {
  // Extract event title
  let title = text;

  const patterns = [
    /schedule (.+) (?:at|on|for)/i,
    /create event (.+) (?:at|on|for)/i,
    /add event (.+)/i,
    /meeting (.+)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      title = match[1];
      break;
    }
  }

  title = title.trim();

  if (!title || title.length < 2) {
    return {
      success: false,
      message: "I couldn't understand the event name. Please try again.",
    };
  }

  // For MVP, create event for tomorrow at 10 AM
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);

  const endTime = new Date(tomorrow);
  endTime.setHours(11, 0, 0, 0);

  const eventData: InsertEvent = {
    title,
    description: null,
    location: null,
    startTime: tomorrow,
    endTime: endTime,
  };

  const event = await storage.createEvent(eventData);

  // Create notification
  await storage.createNotification({
    title: "Event Scheduled",
    message: `"${event.title}" has been added to your calendar`,
    type: "success",
    read: false,
    taskId: null,
    eventId: event.id,
  });

  return {
    success: true,
    message: `Event "${title}" scheduled for tomorrow at 10 AM`,
    data: event,
  };
}
