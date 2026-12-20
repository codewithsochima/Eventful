
import { Router, Response } from "express"
import mongoose from "mongoose"
import Event, {
  ReminderTiming,
  EventStatus,
  EVENT_CATEGORIES,
  EventCategory
} from "../models/Event.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"
import authorize from "../middleware/authorize.js"
import redis from "../config/redis.js"

const router = Router()

const clearPublicEventsCache = async (): Promise<void> => {
  try {
    await redis.del("events:public")
  } catch (error) {
    console.error("Redis cache clearing error:", error)
  }
}

interface DiscoveryFields {
  category?: EventCategory
  city?: string
  state?: string
}

const parseDiscoveryFields = (
  body: Record<string, unknown>,
  existing?: DiscoveryFields
): { fields?: DiscoveryFields; error?: string } => {
  const fields: DiscoveryFields = { ...existing }

  if (body.category !== undefined) {
    if (body.category === null || body.category === "") {
      delete fields.category
    } else if (
      typeof body.category !== "string" ||
      !(EVENT_CATEGORIES as readonly string[]).includes(body.category)
    ) {
      return { error: "Please provide a valid event category" }
    } else {
      fields.category = body.category as EventCategory
    }
  }

  for (const field of ["city", "state"] as const) {
    const value = body[field]

    if (value === undefined) {
      continue
    }

    if (value === null || value === "") {
      delete fields[field]
      continue
    }

    if (typeof value !== "string" || value.trim().length > 80) {
      return {
        error: `${field === "city" ? "City" : "State"} must be a valid text value of no more than 80 characters`
      }
    }

    const trimmedValue = value.trim()

    if (trimmedValue) {
      fields[field] = trimmedValue
    } else {
      delete fields[field]
    }
  }

  return { fields }
}

const parseImageUrl = (
  value: unknown
): { imageUrl?: string; error?: string } => {
  if (value === undefined || value === null || value === "") {
    return {}
  }

  if (typeof value !== "string" || value.trim().length > 2048) {
    return { error: "Image URL must be valid and no more than 2048 characters" }
  }

  const imageUrl = value.trim()

  try {
    const parsedUrl = new URL(imageUrl)

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return { error: "Image URL must use HTTP or HTTPS" }
    }
  } catch {
    return { error: "Please provide a valid image URL" }
  }

  return { imageUrl }
}

router.get("/", async (req, res) => {
  try {
    const cachedEvents = await redis.get<unknown>("events:public")

    let events: unknown[] | null = null

    if (Array.isArray(cachedEvents)) {
      events = cachedEvents
    } else if (typeof cachedEvents === "string") {
      const parsedEvents: unknown = JSON.parse(cachedEvents)

      if (Array.isArray(parsedEvents)) {
        events = parsedEvents
      }
    }

    if (events !== null) {
      return res.status(200).json({
        success: true,
        message: "Events retrieved successfully",
        count: events.length,
        events,
        cached: true
      })
    }

    const databaseEvents = await Event.find({
      status: "published",
      endDate: { $gte: new Date() }
    }).sort({ startDate: 1 })

    await redis.set(
      "events:public",
      JSON.stringify(databaseEvents),
      { ex: 60 }
    )

    return res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      count: databaseEvents.length,
      events: databaseEvents,
      cached: false
    })
  } catch (error) {
    console.error("Event retrieval error:", error)

    try {
      const events = await Event.find({
        status: "published",
        endDate: { $gte: new Date() }
      }).sort({ startDate: 1 })

      return res.status(200).json({
        success: true,
        message: "Events retrieved successfully",
        count: events.length,
        events,
        cached: false
      })
    } catch (databaseError) {
      console.error("Event database retrieval error:", databaseError)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while retrieving events"
      })
    }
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

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID"
      })
    }

    const event = await Event.findOne({
      _id: id,
      status: "published",
      endDate: { $gte: new Date() }
    })

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      event
    })
  } catch (error) {
    console.error("Single event retrieval error:", error)

    return res.status(500).json({
      success: false,
      message: "Something went wrong while retrieving the event"
    })
  }
})

router.patch(
  "/:id/cancel",
  authenticate,
  authorize("creator"),
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID"
        })
      }

      const event = await Event.findOne({
        _id: id,
        creator: req.userId
      })

      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Event not found"
        })
      }

      if (event.status === "cancelled") {
        return res.status(400).json({
          success: false,
          message: "Event has already been cancelled"
        })
      }

      event.status = "cancelled"
      await event.save()
      await clearPublicEventsCache()

      return res.status(200).json({
        success: true,
        message: "Event cancelled successfully",
        event
      })
    } catch (error) {
      console.error("Event cancellation error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while cancelling the event"
      })
    }
  }
)

router.put(
  "/:id",
  authenticate,
  authorize("creator"),
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID"
        })
      }

      const event = await Event.findOne({
        _id: id,
        creator: req.userId
      })

      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Event not found"
        })
      }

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
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim() ||
        typeof venue !== "string" ||
        !venue.trim() ||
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

      const discoveryResult = parseDiscoveryFields(
        req.body,
        {
          category: event.category,
          city: event.city,
          state: event.state
        }
      )

      if (discoveryResult.error || !discoveryResult.fields) {
        return res.status(400).json({
          success: false,
          message: discoveryResult.error
        })
      }

      const imageResult = parseImageUrl(req.body.imageUrl)

      if (imageResult.error) {
        return res.status(400).json({
          success: false,
          message: imageResult.error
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

      const reminders = creatorReminderTimes ?? event.creatorReminderTimes

      if (
        !Array.isArray(reminders) ||
        reminders.some(
          (reminder: string) => !allowedReminders.includes(reminder as ReminderTiming)
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid creator reminder timing"
        })
      }

      const allowedStatuses: EventStatus[] = ["draft", "published"]
      const eventStatus = status ?? event.status

      if (!allowedStatuses.includes(eventStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event status"
        })
      }

      event.title = title.trim()
      event.description = description.trim()
      event.venue = venue.trim()
      event.category = discoveryResult.fields.category
      event.city = discoveryResult.fields.city
      event.state = discoveryResult.fields.state

      if (req.body.imageUrl !== undefined) {
        event.imageUrl = imageResult.imageUrl
      }

      event.startDate = parsedStartDate
      event.endDate = parsedEndDate
      event.ticketPrice = ticketPrice
      event.totalTickets = totalTickets
      event.creatorReminderTimes = reminders
      event.status = eventStatus

      await event.save()
      await clearPublicEventsCache()

      return res.status(200).json({
        success: true,
        message: "Event updated successfully",
        event
      })
    } catch (error) {
      console.error("Event update error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating the event"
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

      const discoveryResult = parseDiscoveryFields(req.body)

      if (discoveryResult.error || !discoveryResult.fields) {
        return res.status(400).json({
          success: false,
          message: discoveryResult.error
        })
      }

      const imageResult = parseImageUrl(req.body.imageUrl)

      if (imageResult.error) {
        return res.status(400).json({
          success: false,
          message: imageResult.error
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
          (reminder: string) => !allowedReminders.includes(reminder as ReminderTiming)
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
        imageUrl: imageResult.imageUrl,
        ...discoveryResult.fields,
        startDate: parsedStartDate,
        endDate: parsedEndDate,
        ticketPrice,
        totalTickets,
        creator: req.userId,
        creatorReminderTimes: reminders,
        status: eventStatus
      })

      await clearPublicEventsCache()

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
