import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";

const dataDir = path.join(
  process.cwd(),
  "order-data"
);

const dataFile = path.join(
  dataDir,
  "orders.json"
);

function getOrders() {
  if (!fs.existsSync(dataFile)) {
    return [];
  }

  try {
    const data =
      fs.readFileSync(
        dataFile,
        "utf8"
      );

    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveOrders(orders: unknown[]) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, {
      recursive: true,
    });
  }

  fs.writeFileSync(
    dataFile,
    JSON.stringify(
      orders,
      null,
      2
    ),
    "utf8"
  );
}

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const {
      orderId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    } = body;

    if (
      !orderId ||
      !razorpayOrderId ||
      !razorpayPaymentId ||
      !razorpaySignature
    ) {
      return NextResponse.json(
        {
          error:
            "Payment information is incomplete.",
        },
        {
          status: 400,
        }
      );
    }

    const keySecret =
      process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      return NextResponse.json(
        {
          error:
            "Payment system is not configured.",
        },
        {
          status: 500,
        }
      );
    }

    const orders = getOrders();

    const orderIndex =
      orders.findIndex(
        (order: {
          id?: string;
        }) =>
          order.id === orderId
      );

    if (orderIndex === -1) {
      return NextResponse.json(
        {
          error:
            "Morya order not found.",
        },
        {
          status: 404,
        }
      );
    }

    const order =
      orders[orderIndex];

    /*
     * IMPORTANT:
     *
     * We use the Razorpay Order ID
     * stored on OUR SERVER.
     *
     * We do NOT trust the browser
     * for this value.
     */
    if (
      order.razorpayOrderId !==
      razorpayOrderId
    ) {
      return NextResponse.json(
        {
          error:
            "Razorpay order mismatch.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Create HMAC SHA256 signature.
     */
    const generatedSignature =
      crypto
        .createHmac(
          "sha256",
          keySecret
        )
        .update(
          `${order.razorpayOrderId}|${razorpayPaymentId}`
        )
        .digest("hex");

    /*
     * Timing-safe comparison.
     */
    const expectedBuffer =
      Buffer.from(
        generatedSignature,
        "utf8"
      );

    const receivedBuffer =
      Buffer.from(
        razorpaySignature,
        "utf8"
      );

    if (
      expectedBuffer.length !==
      receivedBuffer.length
    ) {
      return NextResponse.json(
        {
          error:
            "Payment verification failed.",
        },
        {
          status: 400,
        }
      );
    }

    const validSignature =
      crypto.timingSafeEqual(
        expectedBuffer,
        receivedBuffer
      );

    if (!validSignature) {
      /*
       * NEVER mark this order as paid.
       */
      orders[orderIndex] = {
        ...order,

        paymentStatus: "failed",

        orderStatus:
          "payment_failed",
      };

      saveOrders(orders);

      return NextResponse.json(
        {
          error:
            "Payment verification failed.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * PAYMENT VERIFIED
     *
     * Now and ONLY now do we
     * mark the order as paid.
     */
    orders[orderIndex] = {
      ...order,

      paymentStatus: "paid",

      orderStatus:
        "confirmed",

      razorpayPaymentId,

      razorpaySignature,

      paidAt:
        new Date().toISOString(),
    };

    saveOrders(orders);

    return NextResponse.json({
      success: true,

      order: {
        id:
          orders[orderIndex].id,

        paymentStatus:
          orders[orderIndex]
            .paymentStatus,

        orderStatus:
          orders[orderIndex]
            .orderStatus,

        total:
          orders[orderIndex]
            .total,
      },
    });
  } catch (error) {
    console.error(
      "Payment verification error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to verify payment.",
      },
      {
        status: 500,
      }
    );
  }
} 