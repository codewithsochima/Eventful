import { Router } from "express"
import User, { UserRole } from "../models/User.js"
import generateToken from "../config/token.js"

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

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      })
    }

    const normalizedEmail = String(email).trim().toLowerCase()

    const user = await User.findOne({ email: normalizedEmail }).select("+password")

    if (!user || !(await user.comparePassword(String(password)))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      })
    }

    const token = generateToken(user._id.toString())

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error("Login error:", error)

    return res.status(500).json({
      success: false,
      message: "Something went wrong during login"
    })
  }
})

export default router
