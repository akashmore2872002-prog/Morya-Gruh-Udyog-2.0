import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(request: NextRequest) {
  try {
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

    // Convert rupees → paise
    const amountInPaise = Math.round(
      amount * 100
    );

    // Create Razorpay order
    const razorpayOrder =
      await razorpay.orders.create({
        amount: amountInPaise,
        currency,
        receipt: orderId,
      });

    return NextResponse.json({
      success: true,

      orderId,

      razorpayOrderId:
        razorpayOrder.id,

      amount: razorpayOrder.amount,

      currency:
        razorpayOrder.currency,

      keyId:
        process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error(
      "Create Razorpay order error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to create payment order.",
      },
      {
        status: 500,
      }
    );
  }
}