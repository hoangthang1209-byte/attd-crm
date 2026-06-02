import { NextResponse } from "next/server";

import { writeClient } from "@/lib/sanity/write-client";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const lead =
      await writeClient.create({
        _type: "lead",

        companyName:
          body.companyName,

        contactPerson:
          body.contactPerson,

        phone:
          body.phone,

        email:
          body.email,

        stage: "new",

        priority: "medium",
      });

    return NextResponse.json(
      lead
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Cannot create lead",
      },
      {
        status: 500,
      }
    );
  }
}