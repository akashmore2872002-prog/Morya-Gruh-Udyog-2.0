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
    const feedbackDir = path.join(
      process.cwd(),
      "feedback-data"
    );

    const filePath = path.join(
      feedbackDir,
      "feedback.json"
    );

    // Create folder if it does not exist
    if (!fs.existsSync(feedbackDir)) {
      fs.mkdirSync(feedbackDir, {
        recursive: true,
      });
    }

    // Create JSON file if it does not exist
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(
        filePath,
        JSON.stringify(defaultReviews, null, 2),
        "utf8"
      );
    }

    const file = fs.readFileSync(
      filePath,
      "utf8"
    );

    const reviews = JSON.parse(file);

    if (!Array.isArray(reviews)) {
      return NextResponse.json(
        defaultReviews,
        {
          status: 200,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      reviews,
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "Reviews API error:",
      error
    );

    return NextResponse.json(
      defaultReviews,
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}