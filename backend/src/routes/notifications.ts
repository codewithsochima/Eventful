
import { Router, Response } from "express"
import mongoose from "mongoose"
import Notification from "../models/Notification.js"
import authenticate, { AuthRequest } from "../middleware/auth.js"

const router = Router()

router.get(
  "/my",
  authenticate,
  async (req: AuthRequest, res: Response) => {
    try {
      const notifications = await Notification.find({
        recipient: req.userId
      })
        .populate("event", "title venue startDate")
        .sort({ createdAt: -1 })

      const unreadCount = notifications.filter(
        notification => !notification.readAt
      ).length

      return res.status(200).json({
        success: true,
        message: "Notifications retrieved successfully",
        count: notifications.length,
        unreadCount,
        notifications
      })
    } catch (error) {
      console.error("Notification retrieval error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while retrieving notifications"
      })
    }
  }
)

router.patch(
  "/:id/read",
  authenticate,
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid notification ID"
        })
      }

      const notification = await Notification.findOneAndUpdate(
        {
          _id: id,
          recipient: req.userId
        },
        {
          $set: {
            readAt: new Date()
          }
        },
        {
          new: true
        }
      )

      if (!notification) {
        return res.status(404).json({
          success: false,
          message: "Notification not found"
        })
      }

      return res.status(200).json({
        success: true,
        message: "Notification marked as read",
        notification
      })
    } catch (error) {
      console.error("Notification update error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating the notification"
      })
    }
  }
)

router.patch(
  "/read-all",
  authenticate,
  async (req: AuthRequest, res: Response) => {
    try {
      const result = await Notification.updateMany(
        {
          recipient: req.userId,
          readAt: { $exists: false }
        },
        {
          $set: {
            readAt: new Date()
          }
        }
      )

      return res.status(200).json({
        success: true,
        message: "All notifications marked as read",
        modifiedCount: result.modifiedCount
      })
    } catch (error) {
      console.error("Bulk notification update error:", error)

      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating notifications"
      })
    }
  }
)

export default router

