
import axios from "axios"

interface PaystackResponse<T> {
  status: boolean
  message: string
  data: T
}

interface InitializePaymentData {
  authorization_url: string
  access_code: string
  reference: string
}

interface VerifyPaymentData {
  status: string
  reference: string
  amount: number
  currency: string
  paid_at: string | null
  customer: {
    email: string
  }
}

const getPaystackHeaders = () => {
  const secretKey = process.env.PAYSTACK_SECRET_KEY

  if (!secretKey) {
    throw new Error("PAYSTACK_SECRET_KEY is missing from environment variables")
  }

  return {
    Authorization: `Bearer ${secretKey}`,
    "Content-Type": "application/json"
  }
}

export const initializePayment = async (
  email: string,
  amount: number,
  reference: string
): Promise<InitializePaymentData> => {
  const frontendUrl = (
    process.env.FRONTEND_URL || "http://localhost:5173"
  ).replace(/\/$/, "")

  const response = await axios.post<PaystackResponse<InitializePaymentData>>(
    "https://api.paystack.co/transaction/initialize",
    {
      email,
      amount,
      reference,
      currency: "NGN",
      callback_url: `${frontendUrl}/payment/callback`
    },
    {
      headers: getPaystackHeaders()
    }
  )

  if (!response.data.status) {
    throw new Error(response.data.message || "Payment initialization failed")
  }

  return response.data.data
}

export const verifyPayment = async (
  reference: string
): Promise<VerifyPaymentData> => {
  const response = await axios.get<PaystackResponse<VerifyPaymentData>>(
    `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
    {
      headers: getPaystackHeaders()
    }
  )

  if (!response.data.status) {
    throw new Error(response.data.message || "Payment verification failed")
  }

  return response.data.data
}
