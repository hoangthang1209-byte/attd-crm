import { NextResponse } from "next/server";

import { writeClient } from "@/lib/sanity/write-client";

export async function POST(
  request: Request
) {
  try {
    const {
      orderId,
      productKey,
    } = await request.json();

    await writeClient
      .patch(orderId)
      .unset([
        `products[_key=="${productKey}"]`,
      ])
      .commit();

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