import { NextResponse } from "next/server";

import { client } from "@/lib/sanity/client";
import { writeClient } from "@/lib/sanity/write-client";

import { generateOrderCode } from "@/lib/orders/generate-order-code";

export async function POST(
  request: Request
) {
  try {
    const { customerId } =
      await request.json();

    const customer =
      await client.fetch(
        `
        *[
          _type == "customer" &&
          _id == $customerId
        ][0]{
          _id,

          companyName,
          contactPerson,

          phone,

          owner,

          brand->{
            _id,
            code
          }
        }
        `,
        {
          customerId,
        }
      );

    if (!customer) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Customer not found",
        },
        {
          status: 404,
        }
      );
    }

    const orderCode =
      await generateOrderCode(
        customer.brand.code
      );

    const order =
      await writeClient.create({
        _type: "order",

        orderCode,

        customer: {
          _type: "reference",
          _ref: customer._id,
        },

        brand: {
          _type: "reference",
          _ref: customer.brand._id,
        },

        salesOwner:
          customer.owner,

        contactPerson:
          customer.contactPerson,

        phone:
          customer.phone,

        stage: "lead",

        productionStatus:
          "pending",
      });

    return NextResponse.json({
      success: true,

      orderId: order._id,

      orderCode,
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