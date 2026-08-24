import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(request: NextRequest) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    // Check Razorpay configuration
    if (!keyId || !keySecret) {
      console.error("Razorpay credentials are not configured.");

      return NextResponse.json(
        {
          error:
            "Online payment is currently unavailable. Please use WhatsApp ordering.",
        },
        {
          status: 503,
        }
      );
    }

    // Initialize Razorpay only when the API is actually called
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const body = await request.json();

    const {
      orderId,
      amount,
      currency = "INR",
    } = body;

    // Validate internal order ID
    if (!orderId) {
      return NextResponse.json(
        {
          error: "Order ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    // Validate amount
    if (
      typeof amount !== "number" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return NextResponse.json(
        {
          error: "Invalid payment amount.",
        },
        {
          status: 400,
        }
      );
    }

    // Convert rupees to paise
    const amountInPaise = Math.round(amount * 100);

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,
      currency,
      receipt: String(orderId),
    });

    return NextResponse.json({
      success: true,
      orderId,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId,
    });
  } catch (error) {
    console.error("Create Razorpay order error:", error);

    return NextResponse.json(
      {
        error: "Unable to create payment order.",
      },
      {
        status: 500,
      }
    );
  }
}