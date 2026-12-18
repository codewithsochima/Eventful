
import { Router, Response } from "express"
import mongoose from "mongoose"
import Ticket from "../models/Ticket.js"
import Event from "../models/Event.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"
import authorize from "../middleware/authorize.js"

const router = Router()

router.post(
  "/verify",
  authenticate,
  authorize("creator"),
  async (req: AuthRequest, res: Response) => {
    try {
      const { eventId, ticketCode } = req.body

      if (
        typeof eventId !== "string" ||
        !mongoose.isValidObjectId(eventId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID"
        })
      }

      if (
        typeof ticketCode !== "string" ||
        !ticketCode.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "A valid ticket code is required"
        })
      }

      const event = await Event.findOne({
        _id: eventId,
        creator: req.userId
      })

      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Event not found or you do not own this event"
        })
      }

      if (event.status !== "published") {
        return res.status(400).json({
          success: false,
          message: "Tickets cannot be verified for this event"
        })
      }

      const ticket = await Ticket.findOne({
        ticketCode: ticketCode.trim(),
        event: event._id
      })

      if (!ticket) {
        return res.status(404).json({
          success: false,
          message: "Invalid ticket or ticket does not belong to this event"
        })
      }

      if (ticket.status === "used") {
        return res.status(409).json({
          success: false,
          message: "This ticket has already been used"
        })
      }

      if (ticket.status !== "confirmed") {
        return res.status(400).json({
          success: false,
          message: "This ticket has not been confirmed by payment"
        })
      }

      const verifiedTicket = await Ticket.findOneAndUpdate(
        {
          _id: ticket._id,
          status: "confirmed"
        },
        {
          $set: {
            status: "used",
            verifiedAt: new Date()
          }
        },
        {
          new: true
        }
      )

      if (!verifiedTicket) {
        return res.status(409).json({
          success: false,
          message: "This ticket has already been used"
        })
      }

      return res.status(200).json({
        success: true,
        message: "Ticket verified successfully. Entry granted.",
        ticket: {
          ticketCode: verifiedTicket.ticketCode,
          status: verifiedTicket.status,
          verifiedAt: verifiedTicket.verifiedAt,
          event: event.title
        }
      })
    } catch (error) {
      console.error("Ticket verification error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while verifying the ticket"
      })
    }
  }
)

export default router
