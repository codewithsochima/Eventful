
import { Router } from "express"
import User, { UserRole } from "../models/User.js"

const router = Router()

router.post("/register", async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body

    if (!fullName || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      })
    }

    if (!["creator", "eventee"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user role"
      })
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long"
      })
    }

    const normalizedEmail = String(email).trim().toLowerCase()

    const existingUser = await User.findOne({ email: normalizedEmail })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists"
      })
    }

    const user = await User.create({
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      password,
      role: role as UserRole
    })

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error("Registration error:", error)

    return res.status(500).json({
      success: false,
      message: "Something went wrong during registration"
    })
  }
})

export default router

