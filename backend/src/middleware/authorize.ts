import { Response, NextFunction } from "express"
import User, { UserRole } from "../models/User.js"
import { AuthRequest } from "./auth.js"

const authorize = (...allowedRoles: UserRole[]) => {
  return async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.userId) {
        res.status(401).json({
          success: false,
          message: "Authentication required"
        })
        return
      }

      const user = await User.findById(req.userId).select("role")

      if (!user) {
        res.status(401).json({
          success: false,
          message: "User account not found"
        })
        return
      }

      if (!allowedRoles.includes(user.role)) {
        res.status(403).json({
          success: false,
          message: "You do not have permission to access this resource"
        })
        return
      }

      next()
    } catch (error) {
      next(error)
    }
  }
}

export default authorize