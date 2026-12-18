
import express from "express"
import cors from "cors"
import authRouter from "./routes/auth.js"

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

export default app
