
import "dotenv/config"
import redis from "../config/redis.js"

const testRedis = async (): Promise<void> => {
  try {
    await redis.set("eventful_test", "Redis connection successful")
    const result = await redis.get("eventful_test")

    console.log("Redis test result:", result)
    console.log("Eventful Redis connection successful")
  } catch (error) {
    console.error("Redis connection failed:", error)
    process.exitCode = 1
  }
}

testRedis()
