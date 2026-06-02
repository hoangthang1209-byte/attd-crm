import { LeadCard } from "./lead-card";

const columns = [
  "new",
  "contacted",
  "quoted",
  "negotiation",
  "won",
  "lost",
];

interface Lead {
  _id: string;

  companyName: string;
  contactPerson?: string;

  stage?: string;
  priority?: string;

  estimatedValue?: number;

  sourceChannel?: string;
  sourceWebsite?: string;

  brand?: {
    _id?: string;
    name?: string;
    code?: string;
  };
}

interface Props {
  leads: Lead[];
}

export function LeadKanban({ leads }: Props) {
  return (
    <div className="overflow-x-auto">
      <div className="flex gap-4 pb-4">
        {columns.map((column) => {
          const items = leads.filter(
            (lead) => lead.stage === column
          );

          return (
            <div
              key={column}
              className="w-[320px] shrink-0 rounded-xl bg-gray-100 p-3"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wide">
                  {column}
                </h2>

                <span className="rounded-full bg-white px-2 py-1 text-xs font-medium shadow-sm">
                  {items.length}
                </span>
              </div>

              <div className="min-h-[600px] space-y-3">
                {items.map((lead) => (
                  <LeadCard
                    key={lead._id}
                    id={lead._id}
                    companyName={lead.companyName}
                    contactPerson={lead.contactPerson}
                    stage={lead.stage}
                    priority={lead.priority}
                    estimatedValue={lead.estimatedValue}
                    sourceChannel={lead.sourceChannel}
                    brand={lead.brand}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}