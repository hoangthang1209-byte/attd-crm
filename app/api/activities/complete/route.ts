import { NextResponse } from "next/server";

import { writeClient } from "@/lib/sanity/write-client";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    await writeClient
      .patch(body.activityId)
      .set({
        completed:
          body.completed,
      })
      .commit();

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Cannot update activity",
      },
      {
        status: 500,
      }
    );
  }
}