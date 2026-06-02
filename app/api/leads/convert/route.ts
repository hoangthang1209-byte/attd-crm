import { NextResponse } from "next/server";

import { client } from "@/lib/sanity/client";
import { writeClient } from "@/lib/sanity/write-client";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Convert API Ready",
  });
}

export async function POST(
  request: Request
) {
  try {
    const { leadId } = await request.json();

    if (!leadId) {
      return NextResponse.json(
        {
          success: false,
          message: "Lead ID is required",
        },
        {
          status: 400,
        }
      );
    }

    const lead = await client.fetch(
      `
      *[_type == "lead" && _id == $leadId][0]
      `,
      {
        leadId,
      }
    );

    if (!lead) {
      return NextResponse.json(
        {
          success: false,
          message: "Lead not found",
        },
        {
          status: 404,
        }
      );
    }

    const customer =
      await writeClient.create({
        _type: "customer",

        companyName:
          lead.companyName,

        contactPerson:
          lead.contactPerson,

        phone: lead.phone,

        email: lead.email,

        owner: lead.owner,

        priority:
          lead.priority,

        sourceWebsite:
          lead.sourceWebsite,

        sourceChannel:
          lead.sourceChannel,

        estimatedValue:
          lead.estimatedValue,

        brand: {
          _type: "reference",
          _ref: lead.brand?._ref,
        },

        notes: lead.notes,
      });

    return NextResponse.json({
      success: true,

      customerId:
        customer._id,

      customerName:
        customer.companyName,
    });
  } catch (error) {
    console.error(
      "Convert Lead Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to convert lead",
      },
      {
        status: 500,
      }
    );
  }
}