import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(
  process.cwd(),
  "feedback-data",
  "feedback.json"
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    let feedbacks: any[] = [];

    if (fs.existsSync(filePath)) {
      const file = fs.readFileSync(filePath, "utf8");

      if (file.trim() !== "") {
        feedbacks = JSON.parse(file);
      }
    }

    const newFeedback = {
      id: Date.now(),

      name: body.name,

      city: body.city,

      product: body.product,

      title: body.title,

      rating: body.rating,

      feedback: body.feedback,

      approved: false,

      verified: true,

      helpful: 0,

      date: new Date().toLocaleDateString("en-IN"),
    };

    feedbacks.push(newFeedback);

    fs.writeFileSync(
      filePath,
      JSON.stringify(feedbacks, null, 2)
    );

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}