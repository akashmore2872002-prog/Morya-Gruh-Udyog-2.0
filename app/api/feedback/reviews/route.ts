import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

type Review = {
  id: number;
  name: string;
  city?: string;
  product?: string;
  title?: string;
  rating: number;
  feedback: string;
  date: string;
  approved: boolean;
  verified?: boolean;
};

const defaultReviews: Review[] = [];

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "feedback-data",
      "feedback.json"
    );

    console.log("Reading reviews file:", filePath);

    if (!fs.existsSync(filePath)) {
      console.warn(
        "feedback.json not found. Returning empty reviews."
      );

      return NextResponse.json(defaultReviews, {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      });
    }

    const file = fs.readFileSync(filePath, "utf8");

    const reviews = JSON.parse(file);

    if (!Array.isArray(reviews)) {
      console.warn(
        "feedback.json does not contain an array."
      );

      return NextResponse.json(defaultReviews, {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      });
    }

    return NextResponse.json(reviews, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error(
      "Reviews loading error:",
      error
    );

    return NextResponse.json(defaultReviews, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }
}