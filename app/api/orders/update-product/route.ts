import { NextResponse } from "next/server";
import { writeClient } from "@/lib/sanity/write-client";
import { client } from "@/lib/sanity/client";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const order =
      await client.fetch(
        `
        *[
          _type=="order" &&
          _id==$orderId
        ][0]{
          products
        }
        `,
        {
          orderId:
            body.orderId,
        }
      );

    const products =
      order.products.map(
        (item: any) => {
          if (
            item._key !==
            body.productKey
          ) {
            return item;
          }

          return {
            ...item,

            productName:
              body.productName,

            quantity:
              Number(
                body.quantity
              ),

            unitPrice:
              Number(
                body.unitPrice
              ),

            note:
              body.note || "",
          };
        }
      );

    const totalQuantity =
      products.reduce(
        (
          sum: number,
          item: any
        ) =>
          sum +
          (item.quantity || 0),
        0
      );

    const orderValue =
      products.reduce(
        (
          sum: number,
          item: any
        ) =>
          sum +
          (item.quantity || 0) *
            (item.unitPrice || 0),
        0
      );

    await writeClient
      .patch(body.orderId)
      .set({
        products,

        totalQuantity,

        orderValue,
      })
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