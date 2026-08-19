import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "feedback-data",
      "feedback.json"
    );

    console.log("Reading file:", filePath);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({
        success: false,
        message: "feedback.json not found",
      });
    }

    const file = fs.readFileSync(filePath, "utf8");

    const reviews = JSON.parse(file);

    return NextResponse.json(reviews);

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}