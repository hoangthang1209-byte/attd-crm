import { NextResponse } from "next/server";

import { writeClient } from "@/lib/sanity/write-client";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    await writeClient
      .patch(body.orderId)
      .setIfMissing({
        products: [],
      })
      .append("products", [
        {
          _key:
            crypto.randomUUID(),

          _type:
            "orderItem",

          productName:
            body.productName,

          quantity: Number(
            body.quantity
          ),

          unitPrice: Number(
            body.unitPrice
          ),

          note:
            body.note || "",
        },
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