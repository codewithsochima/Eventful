
import mongoose, { Document, Schema } from "mongoose"
import { randomUUID } from "crypto"

export type TicketStatus = "pending" | "confirmed" | "used"

export interface ITicket extends Document {
  event: mongoose.Types.ObjectId
  eventee: mongoose.Types.ObjectId
  amount: number
  currency: string
  paymentReference?: string
  status: TicketStatus
  ticketCode: string
  qrCode?: string
  verifiedAt?: Date
}

const ticketSchema = new Schema<ITicket>(
  {
    event: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    eventee: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: "NGN",
      uppercase: true
    },
    paymentReference: {
      type: String,
      unique: true,
      sparse: true
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "used"],
      default: "pending"
    },
    ticketCode: {
      type: String,
      required: true,
      unique: true,
      default: () => randomUUID()
    },
    qrCode: {
      type: String
    },
    verifiedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
)

const Ticket = mongoose.model<ITicket>("Ticket", ticketSchema)

export default Ticket
