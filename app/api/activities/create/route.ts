import { NextResponse }
from "next/server";

import { writeClient }
from "@/lib/sanity/write-client";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const activity =
      await writeClient.create({
        _type: "activity",

        title: body.title,

        note: body.note,

        type: body.type,

        activityDate:
          new Date().toISOString(),

        completed: true,

        customer: {
          _type: "reference",

          _ref:
            body.customerId,
        },
      });

    return NextResponse.json(
      activity
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Cannot create activity",
      },
      {
        status: 500,
      }
    );
  }
}