
import mongoose, { Document, Schema } from "mongoose"

export type EventStatus = "draft" | "published" | "cancelled"

export type ReminderTiming = "1_hour" | "1_day" | "1_week"

export const EVENT_CATEGORIES = [
  "Music",
  "Nightlife",
  "Arts",
  "Holidays",
  "Hobbies",
  "Business",
  "Food & Drink",
  "Other"
] as const

export type EventCategory = (typeof EVENT_CATEGORIES)[number]

export interface IEvent extends Document {
  title: string
  description: string
  venue: string
  imageUrl?: string
  category?: EventCategory
  city?: string
  state?: string
  startDate: Date
  endDate: Date
  ticketPrice: number
  totalTickets: number
  creator: mongoose.Types.ObjectId
  creatorReminderTimes: ReminderTiming[]
  status: EventStatus
}

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    venue: {
      type: String,
      required: true,
      trim: true
    },
    imageUrl: {
      type: String,
      trim: true,
      maxlength: 2048
    },
    category: {
      type: String,
      enum: EVENT_CATEGORIES
    },
    city: {
      type: String,
      trim: true,
      maxlength: 80
    },
    state: {
      type: String,
      trim: true,
      maxlength: 80
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    ticketPrice: {
      type: Number,
      required: true,
      min: 0
    },
    totalTickets: {
      type: Number,
      required: true,
      min: 1
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    creatorReminderTimes: {
      type: [String],
      enum: ["1_hour", "1_day", "1_week"],
      default: ["1_day"]
    },
    status: {
      type: String,
      enum: ["draft", "published", "cancelled"],
      default: "draft"
    }
  },
  {
    timestamps: true
  }
)

const Event = mongoose.model<IEvent>("Event", eventSchema)

export default Event
