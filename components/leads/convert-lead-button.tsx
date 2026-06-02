"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  leadId: string;
}

export function ConvertLeadButton({
  leadId,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  async function handleConvert() {
    const confirmed =
      window.confirm(
        "Convert lead này thành customer?"
      );

    if (!confirmed) return;

    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/leads/convert",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              leadId,
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {
        alert(
          data.message ||
            "Convert failed"
        );

        return;
      }

      alert(
        "Customer created successfully"
      );

      router.push("/customers");

      router.refresh();
    } catch (error) {
      console.error(error);

      alert(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleConvert}
      disabled={loading}
      className="
        rounded-lg
        bg-green-600
        px-4
        py-2
        text-white
        hover:bg-green-700
        disabled:opacity-50
      "
    >
      {loading
        ? "Converting..."
        : "Convert To Customer"}
    </button>
  );
}