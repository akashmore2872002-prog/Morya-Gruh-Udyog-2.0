import { NextResponse } from "next/server";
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
    const body = await request.json();

    const { id, orderStatus } = body;

    const allowedStatuses = [
      "new",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (!id || !orderStatus) {
      return NextResponse.json(
        {
          error: "Order ID and status are required",
        },
        {
          status: 400,
        }
      );
    }

    if (!allowedStatuses.includes(orderStatus)) {
      return NextResponse.json(
        {
          error: "Invalid order status",
        },
        {
          status: 400,
        }
      );
    }

    const orders = getOrders();

    const orderIndex = orders.findIndex(
      (order: { id: string }) => order.id === id
    );

    if (orderIndex === -1) {
      return NextResponse.json(
        {
          error: "Order not found",
        },
        {
          status: 404,
        }
      );
    }

    orders[orderIndex].orderStatus = orderStatus;

    saveOrders(orders);

    return NextResponse.json({
      success: true,
      order: orders[orderIndex],
    });
  } catch (error) {
    console.error(
      "Order status update error:",
      error
    );

    return NextResponse.json(
      {
        error: "Unable to update order status",
      },
      {
        status: 500,
      }
    );
  }
}