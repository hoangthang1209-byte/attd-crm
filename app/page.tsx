import Link from "next/link";

import { client } from "@/lib/sanity/client";
import { DASHBOARD_QUERY } from "@/lib/queries/dashboard";

export default async function HomePage() {
  const stats =
    await client.fetch(
      DASHBOARD_QUERY
    );

  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            ATTD CRM
          </h1>

          <p className="mt-2 text-gray-500">
            Áo Thun Thông Điệp
          </p>
        </div>

        <div className="mb-10 grid gap-4 md:grid-cols-4">

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Leads
            </div>

            <div className="mt-2 text-3xl font-bold">
              {stats.totalLeads}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Customers
            </div>

            <div className="mt-2 text-3xl font-bold">
              {stats.totalCustomers}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Orders
            </div>

            <div className="mt-2 text-3xl font-bold">
              {stats.totalOrders}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-500">
              Pipeline Value
            </div>

            <div className="mt-2 text-2xl font-bold">
              {(
                stats.pipelineValue || 0
              ).toLocaleString(
                "vi-VN"
              )} đ
            </div>
          </div>

        </div>

        <div className="mb-10 grid gap-4 md:grid-cols-3">

          <div className="rounded-xl border bg-yellow-50 p-6">
            <div className="text-sm">
              Báo giá
            </div>

            <div className="mt-2 text-3xl font-bold">
              {stats.quotedOrders}
            </div>
          </div>

          <div className="rounded-xl border bg-blue-50 p-6">
            <div className="text-sm">
              Đang sản xuất
            </div>

            <div className="mt-2 text-3xl font-bold">
              {
                stats.productionOrders
              }
            </div>
          </div>

          <div className="rounded-xl border bg-green-50 p-6">
            <div className="text-sm">
              Hoàn thành
            </div>

            <div className="mt-2 text-3xl font-bold">
              {
                stats.completedOrders
              }
            </div>
          </div>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <Link
            href="/leads"
            className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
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
            className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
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
            className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md"
          >
            <h2 className="text-xl font-semibold">
              Orders
            </h2>

            <p className="mt-2 text-gray-500">
              Order Management
            </p>
          </Link>

        </div>

      </div>
    </main>
  );
}