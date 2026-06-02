import { NextResponse } from "next/server";

import { writeClient } from "@/lib/sanity/write-client";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const result =
      await writeClient
        .patch(body.orderId)
        .setIfMissing({
          products: [],
        })
        .append("products", [
          {
            _type: "orderItem",

            productName:
              body.productName,

            quantity: Number(
              body.quantity
            ),

            unitPrice: Number(
              body.unitPrice
            ),
          },
        ])
        .commit();

    console.log(
      "UPDATED ORDER:",
      result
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