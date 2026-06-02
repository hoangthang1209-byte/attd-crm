import { client } from "@/lib/sanity/client";
import { LEADS_QUERY } from "@/lib/queries/leads";

import { CrmLayout } from "@/components/layout/crm-layout";
import { LeadKanban } from "@/components/leads/lead-kanban";

import { CreateLeadButton } from "@/components/leads/create-lead-button";

export default async function LeadsPage() {
  const leads = await client.fetch(
    LEADS_QUERY
  );

  return (
    <CrmLayout>

      <div className="mb-6 flex items-start justify-between">

        <div>

          <h1 className="text-3xl font-bold">
            Leads Pipeline
          </h1>

          <p className="mt-2 text-gray-500">
            Manage leads through the sales pipeline
          </p>

        </div>

        <CreateLeadButton />

      </div>

      <LeadKanban leads={leads} />

    </CrmLayout>
  );
}