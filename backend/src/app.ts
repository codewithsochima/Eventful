
import express from "express"
import cors from "cors"
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./config/swagger.js"
import authRouter from "./routes/auth.js"
import usersRouter from "./routes/users.js"
import eventsRouter from "./routes/events.js"
import ticketsRouter from "./routes/tickets.js"
import attendanceRouter from "./routes/attendance.js"
import analyticsRouter from "./routes/analytics.js"
import remindersRouter from "./routes/reminders.js"
import notificationsRouter from "./routes/notifications.js"
import authenticate, { AuthRequest } from "./middleware/auth.js"
import authorize from "./middleware/authorize.js"
import rateLimiter from "./middleware/rateLimiter.js"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Eventful API"
  })
})

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use("/api", rateLimiter)

app.use("/api/auth", authRouter)
app.use("/api/users", usersRouter)
app.use("/api/events", eventsRouter)
app.use("/api/tickets", ticketsRouter)
app.use("/api/attendance", attendanceRouter)
app.use("/api/analytics", analyticsRouter)
app.use("/api/reminders", remindersRouter)
app.use("/api/notifications", notificationsRouter)

app.get("/api/protected", authenticate, (req: AuthRequest, res) => {
  res.status(200).json({
    success: true,
    message: "You have accessed a protected route",
    userId: req.userId
  })
})

app.get("/api/creator-only", authenticate, authorize("creator"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Creator access granted"
  })
})

app.get("/api/eventee-only", authenticate, authorize("eventee"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Eventee access granted"
  })
})

export default app
