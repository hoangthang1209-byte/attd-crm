"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  customerId: string;
}

export function CreateOrderButton({
  customerId,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  async function handleCreate() {
    try {
      setLoading(true);

      const response =
        await fetch(
          "/api/orders/create",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              customerId,
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {
        alert(
          "Create order failed"
        );

        return;
      }

      alert(
        `Created ${data.orderCode}`
      );

      router.push(
        `/orders/${data.orderId}`
      );

      router.refresh();
    } catch (error) {
      console.error(error);

      alert(
        "Cannot create order"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleCreate}
      disabled={loading}
      className="
        rounded-lg
        bg-blue-600
        px-4
        py-2
        text-white
        hover:bg-blue-700
        disabled:cursor-not-allowed
        disabled:opacity-50
      "
    >
      {loading
        ? "Creating..."
        : "Create Order"}
    </button>
  );
}