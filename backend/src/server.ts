
import dotenv from "dotenv"
import app from "./app.js"
import connectDatabase from "./config/database.js"
import { startReminderScheduler } from "./services/reminderScheduler.js"

dotenv.config()

const PORT = process.env.PORT || 5000

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase()

    startReminderScheduler()

    app.listen(PORT, () => {
      console.log(`Eventful server is running on port ${PORT}`)
    })
  } catch (error) {
    console.error("Failed to start Eventful:", error)
    process.exit(1)
  }
}

startServer()
