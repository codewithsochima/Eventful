
import { Router, Response } from "express"
import mongoose from "mongoose"
import Reminder from "../models/Reminder.js"
import Event, { ReminderTiming } from "../models/Event.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"
import authorize from "../middleware/authorize.js"

const router = Router()

const allowedReminders: ReminderTiming[] = [
  "1_hour",
  "1_day",
  "1_week"
]

router.put(
  "/event/:eventId",
  authenticate,
  authorize("eventee"),
  async (req: AuthRequest, res: Response) => {
    try {
      const { eventId } = req.params
      const { reminderTimes } = req.body

      if (!mongoose.isValidObjectId(eventId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID"
        })
      }

      if (
        !Array.isArray(reminderTimes) ||
        reminderTimes.some(
          (timing) =>
            typeof timing !== "string" ||
            !allowedReminders.includes(timing as ReminderTiming)
        ) ||
        new Set(reminderTimes).size !== reminderTimes.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid and unique reminder timings"
        })
      }

      const event = await Event.findOne({
        _id: eventId,
        status: "published",
        startDate: { $gt: new Date() }
      })

      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Upcoming published event not found"
        })
      }

      const reminder = await Reminder.findOneAndUpdate(
        {
          event: event._id,
          eventee: req.userId
        },
        {
          $set: {
            reminderTimes,
            sentReminders: []
          },
          $setOnInsert: {
            event: event._id,
            eventee: req.userId
          }
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true
        }
      )

      return res.status(200).json({
        success: true,
        message: reminderTimes.length
          ? "Event reminders saved successfully"
          : "Event reminders disabled successfully",
        reminder
      })
    } catch (error) {
      console.error("Reminder update error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while saving event reminders"
      })
    }
  }
)

router.get(
  "/my",
  authenticate,
  authorize("eventee"),
  async (req: AuthRequest, res: Response) => {
    try {
      const reminders = await Reminder.find({
        eventee: req.userId
      })
        .populate(
          "event",
          "title description venue startDate endDate status"
        )
        .sort({ updatedAt: -1 })

      return res.status(200).json({
        success: true,
        message: "Your reminders retrieved successfully",
        count: reminders.length,
        reminders
      })
    } catch (error) {
      console.error("Reminder retrieval error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while retrieving your reminders"
      })
    }
  }
)

router.delete(
  "/event/:eventId",
  authenticate,
  authorize("eventee"),
  async (req: AuthRequest, res: Response) => {
    try {
      const { eventId } = req.params

      if (!mongoose.isValidObjectId(eventId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID"
        })
      }

      const reminder = await Reminder.findOneAndDelete({
        event: eventId,
        eventee: req.userId
      })

      if (!reminder) {
        return res.status(404).json({
          success: false,
          message: "Reminder not found"
        })
      }

      return res.status(200).json({
        success: true,
        message: "Event reminder deleted successfully"
      })
    } catch (error) {
      console.error("Reminder deletion error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while deleting the reminder"
      })
    }
  }
)

export default router
