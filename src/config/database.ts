
import mongoose from "mongoose"

const connectDatabase = async (): Promise<void> => {
  try {
    const databaseUrl = process.env.MONGODB_URI

    if (!databaseUrl) {
      throw new Error("MONGODB_URI is missing from environment variables")
    }

    await mongoose.connect(databaseUrl, {
      dbName: "eventful"
    })

    console.log("Eventful database connected successfully")
  } catch (error) {
    console.error("Database connection failed:", error)
    process.exit(1)
  }
}

export default connectDatabase
