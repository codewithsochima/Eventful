
import mongoose, { Document, Schema } from "mongoose"
import { ReminderTiming } from "./Event.js"

export type NotificationType =
  | "creator_event_reminder"
  | "eventee_event_reminder"

export interface INotification extends Document {
  recipient: mongoose.Types.ObjectId
  event: mongoose.Types.ObjectId
  type: NotificationType
  reminderTiming: ReminderTiming
  message: string
  scheduledFor: Date
  readAt?: Date
}

const notificationSchema = new Schema<INotification>(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    event: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    type: {
      type: String,
      enum: ["creator_event_reminder", "eventee_event_reminder"],
      required: true
    },
    reminderTiming: {
      type: String,
      enum: ["1_hour", "1_day", "1_week"],
      required: true
    },
    message: {
      type: String,
      required: true,
      trim: true
    },
    scheduledFor: {
      type: Date,
      required: true
    },
    readAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
)

notificationSchema.index(
  { recipient: 1, event: 1, type: 1, reminderTiming: 1 },
  { unique: true }
)

const Notification = mongoose.model<INotification>(
  "Notification",
  notificationSchema
)

export default Notification
