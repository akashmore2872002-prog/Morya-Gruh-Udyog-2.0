import { NextResponse } from "next/server";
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

function getOrders(): any[] {
  if (
    !fs.existsSync(dataFile)
  ) {
    return [];
  }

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

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const orderId =
      body.orderId;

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
            "Morya order not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (
      !order.razorpayOrderId
    ) {
      return NextResponse.json(
        {
          error:
            "Razorpay order is not attached to this Morya order.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      order.paymentStatus ===
      "paid"
    ) {
      return NextResponse.json(
        {
          error:
            "This order has already been paid.",
        },
        {
          status: 400,
        }
      );
    }

    const keyId =
      process.env
        .RAZORPAY_KEY_ID;

    if (!keyId) {
      return NextResponse.json(
        {
          error:
            "Razorpay credentials are not configured.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * This endpoint NO LONGER creates
     * another Razorpay order.
     *
     * It only returns the existing
     * Razorpay order attached to the
     * Morya order.
     */

    return NextResponse.json({
      success: true,

      moryaOrderId:
        order.id,

      keyId,

      razorpayOrder: {
        id:
          order.razorpayOrderId,

        amount:
          Math.round(
            Number(order.total) *
              100
          ),

        currency:
          "INR",
      },
    });
  } catch (error) {
    console.error(
      "POST /api/payment/create-order error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load Razorpay order.",
      },
      {
        status: 500,
      }
    );
  }
}