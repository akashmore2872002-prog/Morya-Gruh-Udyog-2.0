import { NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "order-data");
const dataFile = path.join(dataDir, "orders.json");

function getOrders() {
  if (!fs.existsSync(dataFile)) {
    return [];
  }

  try {
    const data = fs.readFileSync(dataFile, "utf8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveOrders(orders: unknown[]) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  fs.writeFileSync(
    dataFile,
    JSON.stringify(orders, null, 2),
    "utf8"
  );
}

export async function POST(request: Request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error: "Razorpay credentials are not configured.",
        },
        {
          status: 500,
        }
      );
    }

    const body = await request.json();

    const {
      moryaOrderId,
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
    } = body;

    if (
      !moryaOrderId ||
      !razorpay_payment_id ||
      !razorpay_order_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        {
          error: "Payment verification information is incomplete.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Find the Morya order.
     */

    const orders = getOrders();

    const orderIndex = orders.findIndex(
      (order: { id?: string }) =>
        order.id === moryaOrderId
    );

    if (orderIndex === -1) {
      return NextResponse.json(
        {
          error: "Morya order not found.",
        },
        {
          status: 404,
        }
      );
    }

    const order = orders[orderIndex];

    /*
     * If already paid, don't process it again.
     */

    if (order.paymentStatus === "paid") {
      return NextResponse.json({
        success: true,
        alreadyPaid: true,
        order,
      });
    }

    /*
     * Verify Razorpay signature.
     *
     * Razorpay signature is generated from:
     *
     * razorpay_order_id + "|" + razorpay_payment_id
     */

    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(
        `${razorpay_order_id}|${razorpay_payment_id}`
      )
      .digest("hex");

    const signaturesMatch = crypto.timingSafeEqual(
      Buffer.from(generatedSignature),
      Buffer.from(razorpay_signature)
    );

    if (!signaturesMatch) {
      console.error(
        "Invalid Razorpay payment signature."
      );

      return NextResponse.json(
        {
          error: "Payment verification failed.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Connect to Razorpay.
     */

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    /*
     * Fetch the Razorpay order from Razorpay's server.
     */

    const razorpayOrder =
      await razorpay.orders.fetch(
        razorpay_order_id
      );

    /*
     * Make sure this Razorpay order belongs
     * to the Morya order we created.
     */

    if (
      razorpayOrder.receipt !== moryaOrderId
    ) {
      return NextResponse.json(
        {
          error:
            "Razorpay order does not match the Morya order.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Make sure the amount matches.
     *
     * Morya stores rupees.
     * Razorpay stores paise.
     */

    const expectedAmount = Math.round(
      Number(order.total) * 100
    );

    if (
      Number(razorpayOrder.amount) !==
      expectedAmount
    ) {
      return NextResponse.json(
        {
          error:
            "Payment amount does not match the order amount.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Fetch the actual payment from Razorpay.
     */

    const payment =
      await razorpay.payments.fetch(
        razorpay_payment_id
      );

    /*
     * We only confirm the order after the payment
     * has actually been captured.
     */

    if (payment.status !== "captured") {
      return NextResponse.json(
        {
          error:
            `Payment has not been captured. Current status: ${payment.status}`,
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Everything has been verified.
     *
     * NOW we mark the Morya order as paid.
     */

    orders[orderIndex] = {
      ...order,

      paymentStatus: "paid",

      orderStatus: "confirmed",

      razorpayOrderId: razorpay_order_id,

      razorpayPaymentId:
        razorpay_payment_id,

      paymentVerifiedAt:
        new Date().toISOString(),
    };

    saveOrders(orders);

    return NextResponse.json({
      success: true,

      order: orders[orderIndex],
    });
  } catch (error) {
    console.error(
      "POST /api/payment/verify error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to verify the payment.",
      },
      {
        status: 500,
      }
    );
  }
}