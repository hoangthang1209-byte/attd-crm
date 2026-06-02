"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

interface Props {
  leads: any[];
  customers: any[];
  orders: any[];
}

export function GlobalSearch({
  leads,
  customers,
  orders,
}: Props) {
  const [query, setQuery] =
    useState("");

  const results = useMemo(() => {
    if (!query.trim()) {
      return [];
    }

    const keyword =
      query.toLowerCase();

    const leadResults = leads
      .filter((item) =>
        item.companyName
          ?.toLowerCase()
          .includes(keyword)
      )
      .map((item) => ({
        ...item,
        type: "lead",
      }));

    const customerResults =
      customers
        .filter((item) =>
          item.companyName
            ?.toLowerCase()
            .includes(keyword)
        )
        .map((item) => ({
          ...item,
          type: "customer",
        }));

    const orderResults = orders
      .filter((item) =>
        item.orderCode
          ?.toLowerCase()
          .includes(keyword)
      )
      .map((item) => ({
        ...item,
        type: "order",
      }));

    return [
      ...leadResults,
      ...customerResults,
      ...orderResults,
    ].slice(0, 20);
  }, [
    query,
    leads,
    customers,
    orders,
  ]);

  return (
    <div className="relative">

      <input
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
        placeholder="Search..."
        className="
          w-full
          rounded-xl
          border
          bg-white
          p-4
        "
      />

      {!!results.length && (
        <div
          className="
            absolute
            z-50
            mt-2
            w-full
            rounded-xl
            border
            bg-white
            shadow-lg
          "
        >
          {results.map(
            (item: any) => {
              let href = "/";

              if (
                item.type === "lead"
              ) {
                href = `/leads/${item._id}`;
              }

              if (
                item.type ===
                "customer"
              ) {
                href = `/customers/${item._id}`;
              }

              if (
                item.type ===
                "order"
              ) {
                href = `/orders/${item._id}`;
              }

              return (
                <Link
                  key={`${item.type}-${item._id}`}
                  href={href}
                  className="
                    block
                    border-b
                    p-4
                    hover:bg-gray-50
                  "
                >
                  <div className="font-medium">
                    {item.companyName ||
                      item.orderCode}
                  </div>

                  <div className="text-xs text-gray-500">
                    {item.type}
                  </div>
                </Link>
              );
            }
          )}
        </div>
      )}

    </div>
  );
}