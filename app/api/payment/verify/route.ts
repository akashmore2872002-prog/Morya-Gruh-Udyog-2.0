import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";

const dataDir =
  path.join(
    process.cwd(),
    "order-data"
  );

const dataFile =
  path.join(
    dataDir,
    "orders.json"
  );

function setupFile() {
  if (
    !fs.existsSync(dataDir)
  ) {
    fs.mkdirSync(
      dataDir,
      {
        recursive: true,
      }
    );
  }

  if (
    !fs.existsSync(dataFile)
  ) {
    fs.writeFileSync(
      dataFile,
      "[]",
      "utf8"
    );
  }
}

function getOrders(): any[] {
  setupFile();

  try {
    const data =
      fs.readFileSync(
        dataFile,
        "utf8"
      );

    const parsed =
      JSON.parse(data);

    return Array.isArray(
      parsed
    )
      ? parsed
      : [];
  } catch {
    return [];
  }
}

function saveOrders(
  orders: any[]
) {
  setupFile();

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

    /*
     * =========================
     * VALIDATE INPUT
     * =========================
     */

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

    /*
     * =========================
     * SECRET
     * =========================
     */

    const keySecret =
      process.env
        .RAZORPAY_KEY_SECRET;

    if (
      !keySecret ||
      keySecret ===
        "YOUR_TEST_SECRET"
    ) {
      return NextResponse.json(
        {
          error:
            "Razorpay secret is not configured correctly.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * =========================
     * LOAD ORDER
     * =========================
     */

    const orders =
      getOrders();

    const orderIndex =
      orders.findIndex(
        (item) =>
          item.id ===
          orderId
      );

    if (
      orderIndex === -1
    ) {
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
      orders[
        orderIndex
      ];

    /*
     * =========================
     * CHECK RAZORPAY ORDER ID
     * =========================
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
     * =========================
     * DUPLICATE PAYMENT
     * =========================
     */

    if (
      order.paymentStatus ===
      "paid"
    ) {
      return NextResponse.json({
        success: true,

        alreadyPaid:
          true,

        order: {
          id:
            order.id,

          paymentStatus:
            order.paymentStatus,

          orderStatus:
            order.orderStatus,

          total:
            order.total,
        },
      });
    }

    /*
     * =========================
     * GENERATE SIGNATURE
     * =========================
     */

    const generatedSignature =
      crypto
        .createHmac(
          "sha256",
          keySecret
        )
        .update(
          `${razorpayOrderId}|${razorpayPaymentId}`
        )
        .digest("hex");

    /*
     * =========================
     * SAFE COMPARISON
     * =========================
     */

    const expected =
      Buffer.from(
        generatedSignature,
        "utf8"
      );

    const received =
      Buffer.from(
        razorpaySignature,
        "utf8"
      );

    if (
      expected.length !==
      received.length
    ) {
      orders[
        orderIndex
      ] = {
        ...order,

        paymentStatus:
          "failed",

        orderStatus:
          "payment_failed",
      };

      saveOrders(
        orders
      );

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

    const valid =
      crypto.timingSafeEqual(
        expected,
        received
      );

    /*
     * =========================
     * INVALID PAYMENT
     * =========================
     */

    if (!valid) {
      orders[
        orderIndex
      ] = {
        ...order,

        paymentStatus:
          "failed",

        orderStatus:
          "payment_failed",
      };

      saveOrders(
        orders
      );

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
     * =========================
     * PAYMENT VERIFIED
     * =========================
     */

    orders[
      orderIndex
    ] = {
      ...order,

      paymentStatus:
        "paid",

      orderStatus:
        "confirmed",

      razorpayOrderId,

      razorpayPaymentId,

      razorpaySignature,

      paidAt:
        new Date().toISOString(),
    };

    saveOrders(
      orders
    );

    /*
     * =========================
     * SUCCESS
     * =========================
     */

    return NextResponse.json({
      success: true,

      order: {
        id:
          orders[
            orderIndex
          ].id,

        paymentStatus:
          orders[
            orderIndex
          ].paymentStatus,

        orderStatus:
          orders[
            orderIndex
          ].orderStatus,

        total:
          orders[
            orderIndex
          ].total,
      },
    });
  } catch (error) {
    console.error(
      "POST /api/payment/verify error:",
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