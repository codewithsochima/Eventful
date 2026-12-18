import { Router, Response } from "express"
import Event, { ReminderTiming, EventStatus } from "../models/Event.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"
import authorize from "../middleware/authorize.js"

const router = Router()

router.get("/", async (req, res) => {
  try {
    const events = await Event.find({
      status: "published",
      endDate: { $gte: new Date() }
    }).sort({ startDate: 1 })

    return res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      count: events.length,
      events
    })
  } catch (error) {
    console.error("Event retrieval error:", error)

    return res.status(500).json({
      success: false,
      message: "Something went wrong while retrieving events"
    })
  }
})

router.get(
  "/my",
  authenticate,
  authorize("creator"),
  async (req: AuthRequest, res: Response) => {
    try {
      const events = await Event.find({
        creator: req.userId
      }).sort({ createdAt: -1 })

      return res.status(200).json({
        success: true,
        message: "Your events retrieved successfully",
        count: events.length,
        events
      })
    } catch (error) {
      console.error("Creator events retrieval error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while retrieving your events"
      })
    }
  }
)

router.post(
  "/",
  authenticate,
  authorize("creator"),
  async (req: AuthRequest, res: Response) => {
    try {
      const {
        title,
        description,
        venue,
        startDate,
        endDate,
        ticketPrice,
        totalTickets,
        creatorReminderTimes,
        status
      } = req.body

      if (
        !title?.trim() ||
        !description?.trim() ||
        !venue?.trim() ||
        !startDate ||
        !endDate ||
        ticketPrice === undefined ||
        totalTickets === undefined
      ) {
        return res.status(400).json({
          success: false,
          message: "All required event fields must be provided"
        })
      }

      const parsedStartDate = new Date(startDate)
      const parsedEndDate = new Date(endDate)

      if (
        Number.isNaN(parsedStartDate.getTime()) ||
        Number.isNaN(parsedEndDate.getTime()) ||
        parsedEndDate <= parsedStartDate
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid event dates"
        })
      }

      if (
        typeof ticketPrice !== "number" ||
        !Number.isFinite(ticketPrice) ||
        ticketPrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Ticket price must be a valid non-negative number"
        })
      }

      if (
        typeof totalTickets !== "number" ||
        !Number.isInteger(totalTickets) ||
        totalTickets < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Total tickets must be a positive whole number"
        })
      }

      const allowedReminders: ReminderTiming[] = [
        "1_hour",
        "1_day",
        "1_week"
      ]

      const reminders = creatorReminderTimes ?? ["1_day"]

      if (
        !Array.isArray(reminders) ||
        reminders.some(
          (reminder) => !allowedReminders.includes(reminder)
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid creator reminder timing"
        })
      }

      const allowedStatuses: EventStatus[] = ["draft", "published"]

      const eventStatus = status ?? "draft"

      if (!allowedStatuses.includes(eventStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event status"
        })
      }

      const event = await Event.create({
        title: title.trim(),
        description: description.trim(),
        venue: venue.trim(),
        startDate: parsedStartDate,
        endDate: parsedEndDate,
        ticketPrice,
        totalTickets,
        creator: req.userId,
        creatorReminderTimes: reminders,
        status: eventStatus
      })

      return res.status(201).json({
        success: true,
        message: "Event created successfully",
        event
      })
    } catch (error) {
      console.error("Event creation error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating the event"
      })
    }
  }
)

export default router
