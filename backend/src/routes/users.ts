import { Router, Response } from "express"
import User from "../models/User.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"

const router = Router()

router.get("/me", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("fullName email role createdAt")

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Profile retrieved successfully",
      user
    })
  } catch (error) {
    console.error("Profile retrieval error:", error)

    return res.status(500).json({
      success: false,
      message: "Something went wrong while retrieving your profile"
    })
  }
})

router.put("/me", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { fullName } = req.body

    if (typeof fullName !== "string" || !fullName.trim()) {
      return res.status(400).json({
        success: false,
        message: "A valid full name is required"
      })
    }

    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found"
      })
    }

    user.fullName = fullName.trim()
    await user.save()

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error("Profile update error:", error)

    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating your profile"
    })
  }
})

export default router