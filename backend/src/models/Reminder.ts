
import mongoose, { Document, Schema } from "mongoose"
import { ReminderTiming } from "./Event.js"

export interface IReminder extends Document {
  event: mongoose.Types.ObjectId
  eventee: mongoose.Types.ObjectId
  reminderTimes: ReminderTiming[]
  sentReminders: ReminderTiming[]
}

const reminderSchema = new Schema<IReminder>(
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
    reminderTimes: {
      type: [String],
      enum: ["1_hour", "1_day", "1_week"],
      default: ["1_day"]
    },
    sentReminders: {
      type: [String],
      enum: ["1_hour", "1_day", "1_week"],
      default: []
    }
  },
  {
    timestamps: true
  }
)

reminderSchema.index(
  { event: 1, eventee: 1 },
  { unique: true }
)

const Reminder = mongoose.model<IReminder>("Reminder", reminderSchema)

export default Reminder

