"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const stages = [
  "lead",
  "quoted",
  "negotiation",
  "won",
  "production",
  "delivered",
  "completed",
];

interface Props {
  orderId: string;
  currentStage: string;
}

export function UpdateStage({
  orderId,
  currentStage,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  async function updateStage(
    stage: string
  ) {
    try {
      setLoading(true);

      await fetch(
        "/api/orders/update-stage",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            orderId,
            stage,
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

      {stages.map((stage) => (
        <button
          key={stage}
          disabled={loading}
          onClick={() =>
            updateStage(stage)
          }
          className={`
            rounded-lg
            px-3
            py-2
            text-sm
            ${
              currentStage === stage
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }
          `}
        >
          {stage}
        </button>
      ))}

    </div>
  );
}