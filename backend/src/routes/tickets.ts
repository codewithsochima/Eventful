
import { Router, Response } from "express"
import mongoose from "mongoose"
import { randomUUID } from "crypto"
import QRCode from "qrcode"
import Ticket from "../models/Ticket.js"
import Event from "../models/Event.js"
import User from "../models/User.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"
import authorize from "../middleware/authorize.js"
import { initializePayment, verifyPayment } from "../config/paystack.js"

const router = Router()

router.post(
  "/initialize/:eventId",
  authenticate,
  authorize("eventee"),
  async (req: AuthRequest, res: Response) => {
    let ticketId: mongoose.Types.ObjectId | undefined

    try {
      const { eventId } = req.params

      if (typeof eventId !== "string" || !mongoose.isValidObjectId(eventId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID"
        })
      }

      const event = await Event.findOne({
        _id: eventId,
        status: "published",
        endDate: { $gte: new Date() }
      })

      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Event not found or unavailable"
        })
      }

      const user = await User.findById(req.userId)

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User account not found"
        })
      }

      const confirmedTickets = await Ticket.countDocuments({
        event: event._id,
        status: { $in: ["confirmed", "used"] }
      })

      if (confirmedTickets >= event.totalTickets) {
        return res.status(400).json({
          success: false,
          message: "Tickets for this event are sold out"
        })
      }

      const reference = `EVT-${randomUUID()}`

      const ticket = await Ticket.create({
        event: event._id,
        eventee: user._id,
        amount: event.ticketPrice * 100,
        currency: "NGN",
        paymentReference: reference,
        status: "pending"
      })

      ticketId = ticket._id

      const payment = await initializePayment(
        user.email,
        ticket.amount,
        reference
      )

      return res.status(200).json({
        success: true,
        message: "Payment initialized successfully",
        authorizationUrl: payment.authorization_url,
        accessCode: payment.access_code,
        reference: payment.reference
      })
    } catch (error) {
      if (ticketId) {
        await Ticket.findByIdAndDelete(ticketId)
      }

      console.error("Ticket payment initialization error:", error)

      return res.status(500).json({
        success: false,
        message: "Unable to initialize ticket payment"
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
      const tickets = await Ticket.find({
        eventee: req.userId
      })
        .populate(
          "event",
          "title description venue startDate endDate ticketPrice category city state imageUrl"
        )
        .sort({ createdAt: -1 })

      return res.status(200).json({
        success: true,
        message: "Your tickets retrieved successfully",
        count: tickets.length,
        tickets
      })
    } catch (error) {
      console.error("Ticket history retrieval error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while retrieving your tickets"
      })
    }
  }
)

router.get(
  "/verify/:reference",
  authenticate,
  authorize("eventee"),
  async (req: AuthRequest, res: Response) => {
    try {
      const { reference } = req.params

      if (typeof reference !== "string" || !reference.trim()) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment reference"
        })
      }

      const ticket = await Ticket.findOne({
        paymentReference: reference,
        eventee: req.userId
      })

      if (!ticket) {
        return res.status(404).json({
          success: false,
          message: "Ticket not found"
        })
      }

      if (ticket.status === "used") {
        return res.status(400).json({
          success: false,
          message: "This ticket has already been used"
        })
      }

      if (ticket.status === "confirmed") {
        return res.status(200).json({
          success: true,
          message: "Ticket payment was already confirmed",
          ticket
        })
      }

      const payment = await verifyPayment(reference)

      if (
        payment.status !== "success" ||
        payment.reference !== reference ||
        payment.amount !== ticket.amount ||
        payment.currency !== ticket.currency
      ) {
        return res.status(400).json({
          success: false,
          message: "Payment could not be verified"
        })
      }

      const user = await User.findById(req.userId)

      if (!user || payment.customer.email.toLowerCase() !== user.email.toLowerCase()) {
        return res.status(400).json({
          success: false,
          message: "Payment customer does not match the ticket owner"
        })
      }

      const event = await Event.findById(ticket.event)

      if (!event || event.status !== "published") {
        return res.status(400).json({
          success: false,
          message: "This event is no longer available"
        })
      }

      const confirmedTickets = await Ticket.countDocuments({
        event: event._id,
        status: { $in: ["confirmed", "used"] }
      })

      if (confirmedTickets >= event.totalTickets) {
        return res.status(400).json({
          success: false,
          message: "No tickets remain available for this event"
        })
      }

      ticket.status = "confirmed"
      ticket.qrCode = await QRCode.toDataURL(
        JSON.stringify({
          ticketCode: ticket.ticketCode,
          eventId: event._id.toString()
        })
      )

      await ticket.save()

      return res.status(200).json({
        success: true,
        message: "Payment verified and ticket confirmed successfully",
        ticket
      })
    } catch (error) {
      console.error("Ticket payment verification error:", error)

      return res.status(500).json({
        success: false,
        message: "Unable to verify ticket payment"
      })
    }
  }
)

export default router
