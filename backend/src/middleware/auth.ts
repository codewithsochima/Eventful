import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

export interface AuthRequest extends Request {
  userId?: string
}

const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authorization = req.headers.authorization

    if (!authorization || !authorization.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Authentication token is required"
      })
      return
    }

    const token = authorization.split(" ")[1]
    const secret = process.env.JWT_SECRET

    if (!secret) {
      res.status(500).json({
        success: false,
        message: "Server authentication configuration error"
      })
      return
    }

    const decoded = jwt.verify(token, secret) as jwt.JwtPayload

    if (typeof decoded.userId !== "string") {
      res.status(401).json({
        success: false,
        message: "Invalid authentication token"
      })
      return
    }

    req.userId = decoded.userId

    next()
  } catch {
    res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token"
    })
  }
}

export default authenticate