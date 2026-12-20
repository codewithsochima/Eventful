
import { Router, Response } from "express"
import Ticket from "../models/Ticket.js"
import Event from "../models/Event.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"
import authorize from "../middleware/authorize.js"

const router = Router()

router.get(
  "/creator",
  authenticate,
  authorize("creator"),
  async (req: AuthRequest, res: Response) => {
    try {
      const events = await Event.find({
        creator: req.userId
      }).select("_id title status startDate ticketPrice totalTickets")

      const eventIds = events.map(event => event._id)

      const tickets = await Ticket.find({
        event: { $in: eventIds }
      })
        .populate("eventee", "fullName email")
        .sort({ createdAt: -1 })

      const eventMap = new Map(
        events.map(event => [event._id.toString(), event])
      )

      const paymentDetails = tickets.map(ticket => {
        const event = eventMap.get(ticket.event.toString())

        return {
          ticketId: ticket._id,
          ticketCode: ticket.ticketCode,
          eventId: ticket.event.toString(),
          event: event?.title || "Unknown event",
          eventDate: event?.startDate || null,
          eventee: ticket.eventee,
          amountKobo: ticket.amount,
          amountNaira: ticket.amount / 100,
          currency: ticket.currency,
          paymentReference: ticket.paymentReference,
          paymentStatus: ticket.status,
          purchasedAt: ticket.get("createdAt"),
          verifiedAt: ticket.verifiedAt
        }
      })

      const eventAnalytics = events.map(event => {
        const eventTickets = tickets.filter(
          ticket => ticket.event.toString() === event._id.toString()
        )

        const purchasedTickets = eventTickets.filter(
          ticket => ["confirmed", "used"].includes(ticket.status)
        )

        const verifiedTickets = eventTickets.filter(
          ticket => ticket.status === "used"
        )

        const totalRevenue = purchasedTickets.reduce(
          (total, ticket) => total + ticket.amount,
          0
        )

        return {
          eventId: event._id,
          title: event.title,
          status: event.status,
          startDate: event.startDate,
          ticketPrice: event.ticketPrice,
          totalTickets: event.totalTickets,
          ticketsPurchased: purchasedTickets.length,
          attendeesVerified: verifiedTickets.length,
          revenueNaira: totalRevenue / 100
        }
      })

      const totalTicketsPurchased = tickets.filter(
        ticket => ["confirmed", "used"].includes(ticket.status)
      ).length

      const totalAttendees = tickets.filter(
        ticket => ticket.status === "used"
      ).length

      const totalRevenue = tickets
        .filter(ticket => ["confirmed", "used"].includes(ticket.status))
        .reduce((total, ticket) => total + ticket.amount, 0)

      return res.status(200).json({
        success: true,
        message: "Creator analytics retrieved successfully",
        overview: {
          totalEvents: events.length,
          totalTicketsPurchased,
          totalAttendees,
          totalRevenueNaira: totalRevenue / 100,
          currency: "NGN"
        },
        events: eventAnalytics,
        paymentDetails
      })
    } catch (error) {
      console.error("Creator analytics error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while retrieving creator analytics"
      })
    }
  }
)

export default router
