"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const statuses = [
  "pending",
  "design",
  "printing",
  "sewing",
  "packing",
  "completed",
];

interface Props {
  orderId: string;
  currentStatus: string;
}

export function UpdateProductionStatus({
  orderId,
  currentStatus,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  async function updateStatus(
    productionStatus: string
  ) {
    try {
      setLoading(true);

      await fetch(
        "/api/orders/update-production-status",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            orderId,
            productionStatus,
          }),
        }
      );

      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {statuses.map((status) => (
        <button
          key={status}
          disabled={loading}
          onClick={() =>
            updateStatus(status)
          }
          className={`
            rounded-lg
            px-3
            py-2
            text-sm
            ${
              currentStatus === status
                ? "bg-green-600 text-white"
                : "bg-gray-100"
            }
          `}
        >
          {status}
        </button>
      ))}
    </div>
  );
}