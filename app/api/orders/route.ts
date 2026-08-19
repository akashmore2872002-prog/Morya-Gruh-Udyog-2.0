import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import Razorpay from "razorpay";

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

/*
 * =========================
 * GET ORDER
 * =========================
 */

export async function GET(
  request: Request
) {
  try {
    const {
      searchParams,
    } = new URL(
      request.url
    );

    const orderId =
      searchParams.get(
        "orderId"
      );

    if (!orderId) {
      return NextResponse.json(
        {
          error:
            "Order ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const orders =
      getOrders();

    const order =
      orders.find(
        (item) =>
          item.id ===
          orderId
      );

    if (!order) {
      return NextResponse.json(
        {
          error:
            "Order not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      order: {
        id:
          order.id,

        paymentStatus:
          order.paymentStatus,

        orderStatus:
          order.orderStatus,

        total:
          order.total,

        razorpayOrderId:
          order.razorpayOrderId,
      },
    });
  } catch (error) {
    console.error(
      "GET /api/orders error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Could not load order.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================
 * POST ORDER
 * =========================
 */

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    /*
     * CUSTOMER
     */

    if (
      !body.customer ||
      typeof body.customer !==
        "object"
    ) {
      return NextResponse.json(
        {
          error:
            "Customer information is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * ITEMS
     */

    if (
      !Array.isArray(
        body.items
      ) ||
      body.items.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            "Order must contain at least one item.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * TOTAL
     */

    const total =
      Number(body.total);

    if (
      !Number.isFinite(
        total
      ) ||
      total <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid order total.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * RAZORPAY CREDENTIALS
     */

    const keyId =
      process.env
        .RAZORPAY_KEY_ID;

    const keySecret =
      process.env
        .RAZORPAY_KEY_SECRET;

    if (
      !keyId ||
      !keySecret ||
      keyId ===
        "your_key_id_here" ||
      keySecret ===
        "your_secret_here" ||
      keyId.includes(
        "YOUR_KEY_ID"
      ) ||
      keySecret.includes(
        "YOUR_TEST_SECRET"
      )
    ) {
      console.error(
        "Razorpay credentials are missing or still placeholders."
      );

      return NextResponse.json(
        {
          error:
            "Razorpay payment is not configured. Please add valid Razorpay test credentials to .env.local.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * =========================
     * RAZORPAY
     * =========================
     */

    const razorpay =
      new Razorpay({
        key_id:
          keyId,

        key_secret:
          keySecret,
      });

    /*
     * =========================
     * MORYA ORDER ID
     * =========================
     */

    const moryaOrderId =
      `MGU-${Date.now()}`;

    /*
     * =========================
     * RAZORPAY AMOUNT
     * =========================
     */

    const amountInPaise =
      Math.round(
        total * 100
      );

    /*
     * =========================
     * CREATE ONE RAZORPAY ORDER
     * =========================
     */

    const razorpayOrder =
      await razorpay.orders.create(
        {
          amount:
            amountInPaise,

          currency:
            "INR",

          receipt:
            moryaOrderId,

          notes: {
            moryaOrderId,
          },
        }
      );

    /*
     * =========================
     * SAVE LOCAL ORDER
     * =========================
     */

    const orders =
      getOrders();

    const newOrder = {
      id:
        moryaOrderId,

      customer:
        body.customer,

      items:
        body.items,

      total,

      paymentStatus:
        "pending",

      orderStatus:
        "new",

      razorpayOrderId:
        razorpayOrder.id,

      razorpayPaymentId:
        null,

      razorpaySignature:
        null,

      createdAt:
        new Date().toISOString(),
    };

    orders.push(
      newOrder
    );

    saveOrders(
      orders
    );

    /*
     * =========================
     * RETURN TO BROWSER
     * =========================
     */

    return NextResponse.json(
      {
        success: true,

        order: {
          id:
            newOrder.id,

          total:
            newOrder.total,

          paymentStatus:
            newOrder.paymentStatus,

          orderStatus:
            newOrder.orderStatus,
        },

        razorpay: {
          keyId:
            keyId,

          orderId:
            razorpayOrder.id,

          amount:
            razorpayOrder.amount,

          currency:
            razorpayOrder.currency,
        },
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    console.error(
      "POST /api/orders error:",
      error
    );

    const message =
      error?.error?.description ||
      error?.description ||
      error?.message;

    return NextResponse.json(
      {
        error:
          message ||
          "Could not create payment order.",
      },
      {
        status: 500,
      }
    );
  }
}