import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "order-data");
const dataFile = path.join(dataDir, "orders.json");

function setupFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]", "utf8");
  }
}

function getOrders() {
  setupFile();

  try {
    const data = fs.readFileSync(dataFile, "utf8");

    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function GET() {
  try {
    const orders = getOrders();

    return NextResponse.json(orders);
  } catch (error) {
    console.error("GET /api/orders error:", error);

    return NextResponse.json(
      {
        error: "Could not load orders",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const orders = getOrders();

    const newOrder = {
      id: `MGU-${Date.now()}`,

      customer: body.customer,

      items: body.items || [],

      total: Number(body.total) || 0,

      paymentStatus:
        body.paymentStatus === "paid"
          ? "paid"
          : "pending",

      orderStatus: "new",

      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);

    setupFile();

    fs.writeFileSync(
      dataFile,
      JSON.stringify(orders, null, 2),
      "utf8"
    );

    return NextResponse.json(
      {
        success: true,
        order: newOrder,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);

    return NextResponse.json(
      {
        error: "Could not create order",
      },
      {
        status: 500,
      }
    );
  }
}