
import cron from "node-cron"
import Event, { ReminderTiming } from "../models/Event.js"
import Reminder from "../models/Reminder.js"
import Notification, { NotificationType } from "../models/Notification.js"

const reminderOffsets: Record<ReminderTiming, number> = {
  "1_hour": 60 * 60 * 1000,
  "1_day": 24 * 60 * 60 * 1000,
  "1_week": 7 * 24 * 60 * 60 * 1000
}

const createNotification = async (
  recipient: string,
  eventId: string,
  eventTitle: string,
  type: NotificationType,
  timing: ReminderTiming,
  scheduledFor: Date
): Promise<void> => {
  try {
    const timingText: Record<ReminderTiming, string> = {
      "1_hour": "1 hour",
      "1_day": "1 day",
      "1_week": "1 week"
    }

    await Notification.create({
      recipient,
      event: eventId,
      type,
      reminderTiming: timing,
      message: `${eventTitle} starts in ${timingText[timing]}. Get ready!`,
      scheduledFor
    })
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return
    }

    throw error
  }
}

const checkEventReminders = async (): Promise<void> => {
  const now = new Date()
  const windowStart = new Date(now.getTime() - 2 * 60 * 1000)

  const events = await Event.find({
    status: "published",
    startDate: { $gt: now }
  })

  for (const event of events) {
    const creatorTimings = event.creatorReminderTimes || []

    for (const timing of creatorTimings) {
      const scheduledFor = new Date(
        event.startDate.getTime() - reminderOffsets[timing]
      )

      if (scheduledFor >= windowStart && scheduledFor <= now) {
        await createNotification(
          event.creator.toString(),
          event._id.toString(),
          event.title,
          "creator_event_reminder",
          timing,
          scheduledFor
        )
      }
    }

    const eventeeReminders = await Reminder.find({
      event: event._id
    })

    for (const reminder of eventeeReminders) {
      for (const timing of reminder.reminderTimes) {
        const scheduledFor = new Date(
          event.startDate.getTime() - reminderOffsets[timing]
        )

        if (scheduledFor >= windowStart && scheduledFor <= now) {
          await createNotification(
            reminder.eventee.toString(),
            event._id.toString(),
            event.title,
            "eventee_event_reminder",
            timing,
            scheduledFor
          )
        }
      }
    }
  }
}

export const startReminderScheduler = (): void => {
  cron.schedule("* * * * *", async () => {
    try {
      await checkEventReminders()
    } catch (error) {
      console.error("Reminder scheduler error:", error)
    }
  })

  console.log("Eventful reminder scheduler started")
}
