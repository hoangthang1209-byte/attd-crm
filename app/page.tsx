import Link from "next/link";

import { client } from "@/lib/sanity/client";

import { DASHBOARD_STATS_QUERY } from "@/lib/queries/dashboard";
import { BRAND_STATS_QUERY } from "@/lib/queries/dashboard-brand";

import {
  SEARCH_LEADS_QUERY,
  SEARCH_CUSTOMERS_QUERY,
  SEARCH_ORDERS_QUERY,
} from "@/lib/queries/search";

import { FOLLOWUPS_QUERY } from "@/lib/queries/followups";
import { TODAY_TASKS_QUERY } from "@/lib/queries/today-tasks";

import { GlobalSearch } from "@/components/search/global-search";
import { Followups } from "@/components/dashboard/followups";
import { TodayTasks } from "@/components/dashboard/today-tasks";

export default async function HomePage() {
  const [
    dashboard,
    brandStats,
    leads,
    customers,
    orders,
    followups,
    todayTasks,
  ] = await Promise.all([
    client.fetch(
      DASHBOARD_STATS_QUERY
    ),

    client.fetch(
      BRAND_STATS_QUERY
    ),

    client.fetch(
      SEARCH_LEADS_QUERY
    ),

    client.fetch(
      SEARCH_CUSTOMERS_QUERY
    ),

    client.fetch(
      SEARCH_ORDERS_QUERY
    ),

    client.fetch(
      FOLLOWUPS_QUERY
    ),

    client.fetch(
      TODAY_TASKS_QUERY
    ),
  ]);

  const estimatedRevenue =
    dashboard.allOrders.reduce(
      (
        sum: number,
        order: any
      ) =>
        sum +
        (order.orderValue || 0),
      0
    );

  const wonRevenue =
    dashboard.wonOrders.reduce(
      (
        sum: number,
        order: any
      ) =>
        sum +
        (order.orderValue || 0),
      0
    );

  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            ATTD CRM
          </h1>

          <p className="mt-3 text-gray-500">
            Internal CRM Dashboard
          </p>

          <div className="mt-6">
            <GlobalSearch
              leads={leads}
              customers={customers}
              orders={orders}
            />
          </div>

        </div>

        {/* KPI */}

        <div className="grid gap-6 md:grid-cols-3 xl:grid-cols-6">

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Leads
            </div>

            <div className="mt-3 text-4xl font-bold">
              {dashboard.leadCount}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Customers
            </div>

            <div className="mt-3 text-4xl font-bold">
              {dashboard.customerCount}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Orders
            </div>

            <div className="mt-3 text-4xl font-bold">
              {dashboard.orderCount}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              In Production
            </div>

            <div className="mt-3 text-4xl font-bold">
              {dashboard.productionCount}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Pipeline Value
            </div>

            <div className="mt-3 text-xl font-bold">
              {estimatedRevenue.toLocaleString(
                "vi-VN"
              )}{" "}
              đ
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Won Revenue
            </div>

            <div className="mt-3 text-xl font-bold text-green-600">
              {wonRevenue.toLocaleString(
                "vi-VN"
              )}{" "}
              đ
            </div>
          </div>

        </div>

        {/* Navigation */}

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <Link
            href="/leads"
            className="
              rounded-xl
              border
              bg-white
              p-6
              shadow-sm
              transition
              hover:shadow-md
            "
          >
            <h2 className="text-xl font-semibold">
              Leads
            </h2>

            <p className="mt-2 text-gray-500">
              Sales Pipeline
            </p>
          </Link>

          <Link
            href="/customers"
            className="
              rounded-xl
              border
              bg-white
              p-6
              shadow-sm
              transition
              hover:shadow-md
            "
          >
            <h2 className="text-xl font-semibold">
              Customers
            </h2>

            <p className="mt-2 text-gray-500">
              Customer Management
            </p>
          </Link>

          <Link
            href="/orders"
            className="
              rounded-xl
              border
              bg-white
              p-6
              shadow-sm
              transition
              hover:shadow-md
            "
          >
            <h2 className="text-xl font-semibold">
              Orders
            </h2>

            <p className="mt-2 text-gray-500">
              Order Management
            </p>
          </Link>

        </div>

        {/* Today Tasks */}

        <div className="mt-10">
          <TodayTasks
            tasks={todayTasks}
          />
        </div>

        {/* Follow Ups */}

        <div className="mt-10">
          <Followups
            customers={followups}
          />
        </div>

        {/* Brand Performance */}

        <div className="mt-10">

          <h2 className="mb-4 text-2xl font-bold">
            Brand Performance
          </h2>

          <div className="grid gap-6 md:grid-cols-3">

            {brandStats.brands.map(
              (brand: any) => (
                <div
                  key={brand._id}
                  className="
                    rounded-xl
                    border
                    bg-white
                    p-6
                  "
                >
                  <div className="text-3xl font-bold">
                    {brand.code}
                  </div>

                  <div className="mt-1 text-gray-500">
                    {brand.name}
                  </div>

                  <div className="mt-6 space-y-2">

                    <div>
                      Customers:{" "}
                      <span className="font-semibold">
                        {brand.customerCount}
                      </span>
                    </div>

                    <div>
                      Orders:{" "}
                      <span className="font-semibold">
                        {brand.orderCount}
                      </span>
                    </div>

                  </div>

                </div>
              )
            )}

          </div>

        </div>

      </div>
    </main>
  );
}