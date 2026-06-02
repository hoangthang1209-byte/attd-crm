import Link from "next/link";

interface LeadCardProps {
  id: string;

  companyName: string;
  contactPerson?: string;
  stage?: string;
  priority?: string;
  estimatedValue?: number;
  sourceChannel?: string;

  brand?: {
    name?: string;
    code?: string;
  };
}

function getPriorityColor(priority?: string) {
  switch (priority) {
    case "vip":
      return "bg-purple-100 text-purple-700";

    case "high":
      return "bg-red-100 text-red-700";

    case "medium":
      return "bg-yellow-100 text-yellow-700";

    case "low":
      return "bg-green-100 text-green-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

export function LeadCard({
  id,
  companyName,
  contactPerson,
  priority,
  estimatedValue,
  sourceChannel,
  brand,
}: LeadCardProps) {
  return (
    <Link href={`/leads/${id}`}>
      <div className="cursor-pointer rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md">
        <div className="flex items-start justify-between">
          <h3 className="text-base font-semibold leading-tight">
            {companyName}
          </h3>

          {brand?.code && (
            <span className="rounded-md bg-neutral-100 px-2 py-1 text-xs font-medium">
              {brand.code}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-gray-500">
          👤 {contactPerson || "No Contact"}
        </p>

        <div className="mt-4 space-y-2 text-sm">
          <div>
            💰{" "}
            {estimatedValue
              ? `${estimatedValue.toLocaleString("vi-VN")} đ`
              : "-"}
          </div>

          <div>
            🌐 {sourceChannel || "-"}
          </div>
        </div>

        <div className="mt-4">
          <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${getPriorityColor(
              priority
            )}`}
          >
            {priority?.toUpperCase() || "MEDIUM"}
          </span>
        </div>
      </div>
    </Link>
  );
}