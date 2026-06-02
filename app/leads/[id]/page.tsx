import { client } from "@/lib/sanity/client";
import { LEAD_DETAIL_QUERY } from "@/lib/queries/leads";
import { ConvertLeadButton } from "@/components/leads/convert-lead-button";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function LeadDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const lead = await client.fetch(
    LEAD_DETAIL_QUERY,
    { id }
  );

  if (!lead) {
    return (
      <main className="p-8">
        <div className="rounded-xl border bg-white p-6">
          Lead not found
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              {lead.companyName}
            </h1>

            <p className="mt-2 text-gray-500">
              Lead Detail
            </p>
          </div>

          <ConvertLeadButton
            leadId={lead._id}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          <div className="rounded-xl border bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">
              Contact Information
            </h2>

            <div className="space-y-3">

              <div>
                <span className="font-medium">
                  Contact:
                </span>{" "}
                {lead.contactPerson || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Phone:
                </span>{" "}
                {lead.phone || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Email:
                </span>{" "}
                {lead.email || "-"}
              </div>

            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">
              Lead Information
            </h2>

            <div className="space-y-3">

              <div>
                <span className="font-medium">
                  Brand:
                </span>{" "}
                {lead.brand?.code || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Source Website:
                </span>{" "}
                {lead.sourceWebsite || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Source Channel:
                </span>{" "}
                {lead.sourceChannel || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Owner:
                </span>{" "}
                {lead.owner || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Priority:
                </span>{" "}
                {lead.priority || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Stage:
                </span>{" "}
                {lead.stage || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Estimated Value:
                </span>{" "}
                {lead.estimatedValue
                  ? `${lead.estimatedValue.toLocaleString(
                      "vi-VN"
                    )} đ`
                  : "-"}
              </div>

            </div>
          </div>

        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Requested Products
          </h2>

          <p>
            {lead.requestedProducts || "-"}
          </p>
        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Notes
          </h2>

          <p>
            {lead.notes || "-"}
          </p>
        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Follow Up
          </h2>

          <div className="space-y-3">

            <div>
              <span className="font-medium">
                Last Contact:
              </span>{" "}
              {lead.lastContactAt
                ? new Date(
                    lead.lastContactAt
                  ).toLocaleString("vi-VN")
                : "-"}
            </div>

            <div>
              <span className="font-medium">
                Next Follow-up:
              </span>{" "}
              {lead.nextFollowUpAt
                ? new Date(
                    lead.nextFollowUpAt
                  ).toLocaleString("vi-VN")
                : "-"}
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}