import express from "express"
import cors from "cors"
import authRouter from "./routes/auth.js"
import authenticate, { AuthRequest } from "./middleware/auth.js"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Eventful API"
  })
})

app.use("/api/auth", authRouter)

app.get("/api/protected", authenticate, (req: AuthRequest, res) => {
  res.status(200).json({
    success: true,
    message: "You have accessed a protected route",
    userId: req.userId
  })
})

export default app