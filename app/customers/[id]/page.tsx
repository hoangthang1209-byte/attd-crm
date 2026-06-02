import Link from "next/link";

import { client } from "@/lib/sanity/client";

import { CUSTOMER_DETAIL_QUERY } from "@/lib/queries/customers";
import { CUSTOMER_ORDERS_QUERY } from "@/lib/queries/customer-orders";

import {
  CUSTOMER_ACTIVITIES_QUERY,
} from "@/lib/queries/activities";

import { CreateOrderButton } from "@/components/customers/create-order-button";

import { ActivityTimeline } from "@/components/activities/activity-timeline";
import { CreateActivityButton } from "@/components/activities/create-activity-button";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function CustomerDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const customer = await client.fetch(
    CUSTOMER_DETAIL_QUERY,
    { id }
  );

  if (!customer) {
    return (
      <main className="p-8">
        <div className="rounded-xl border bg-white p-6">
          Customer not found
        </div>
      </main>
    );
  }

  const orders = await client.fetch(
    CUSTOMER_ORDERS_QUERY,
    {
      customerId: id,
    }
  );

  const activities =
    await client.fetch(
      CUSTOMER_ACTIVITIES_QUERY,
      {
        customerId: id,
      }
    );

  const totalRevenue =
    orders.reduce(
      (
        total: number,
        order: any
      ) => {
        const value =
          order.products?.reduce(
            (
              sum: number,
              item: any
            ) =>
              sum +
              (item.quantity || 0) *
                (item.unitPrice || 0),
            0
          ) || 0;

        return total + value;
      },
      0
    );

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex items-start justify-between">

          <div>

            <h1 className="text-3xl font-bold">
              {customer.companyName}
            </h1>

            <p className="mt-2 text-gray-500">
              Customer Detail
            </p>

            <div className="mt-4 grid gap-4 md:grid-cols-3">

              <div className="rounded-lg border bg-white p-4">

                <div className="text-sm text-gray-500">
                  Orders
                </div>

                <div className="mt-2 text-2xl font-bold">
                  {orders.length}
                </div>

              </div>

              <div className="rounded-lg border bg-white p-4">

                <div className="text-sm text-gray-500">
                  Revenue
                </div>

                <div className="mt-2 text-2xl font-bold">
                  {totalRevenue.toLocaleString(
                    "vi-VN"
                  )}{" "}
                  đ
                </div>

              </div>

              <div className="rounded-lg border bg-white p-4">

                <div className="text-sm text-gray-500">
                  Latest Order
                </div>

                <div className="mt-2 text-lg font-bold">
                  {orders[0]?.orderCode ||
                    "-"}
                </div>

              </div>

            </div>

          </div>

          <div className="flex gap-3">

            <CreateOrderButton
              customerId={customer._id}
            />

            <CreateActivityButton
              customerId={customer._id}
            />

          </div>

        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          <div className="rounded-xl border bg-white p-6">

            <h2 className="mb-4 text-lg font-semibold">
              Contact Information
            </h2>

            <div className="space-y-3">

              <div>
                <span className="font-medium">
                  Contact:
                </span>{" "}
                {customer.contactPerson ||
                  "-"}
              </div>

              <div>
                <span className="font-medium">
                  Phone:
                </span>{" "}
                {customer.phone || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Email:
                </span>{" "}
                {customer.email || "-"}
              </div>

            </div>

          </div>

          <div className="rounded-xl border bg-white p-6">

            <h2 className="mb-4 text-lg font-semibold">
              Business Information
            </h2>

            <div className="space-y-3">

              <div>
                <span className="font-medium">
                  Brand:
                </span>{" "}
                {customer.brand?.code ||
                  "-"}
              </div>

              <div>
                <span className="font-medium">
                  Owner:
                </span>{" "}
                {customer.owner || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Status:
                </span>{" "}
                {customer.status || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Priority:
                </span>{" "}
                {customer.priority || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Estimated Value:
                </span>{" "}
                {customer.estimatedValue
                  ? `${customer.estimatedValue.toLocaleString(
                      "vi-VN"
                    )} đ`
                  : "-"}
              </div>

              <div>
                <span className="font-medium">
                  Source Website:
                </span>{" "}
                {customer.sourceWebsite ||
                  "-"}
              </div>

              <div>
                <span className="font-medium">
                  Source Channel:
                </span>{" "}
                {customer.sourceChannel ||
                  "-"}
              </div>

            </div>

          </div>

        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">

          <h2 className="mb-4 text-lg font-semibold">
            Follow Up
          </h2>

          <div className="space-y-3">

            <div>
              <span className="font-medium">
                Last Contact:
              </span>{" "}
              {customer.lastContactAt
                ? new Date(
                    customer.lastContactAt
                  ).toLocaleString(
                    "vi-VN"
                  )
                : "-"}
            </div>

            <div>
              <span className="font-medium">
                Next Follow-up:
              </span>{" "}
              {customer.nextFollowUpAt
                ? new Date(
                    customer.nextFollowUpAt
                  ).toLocaleString(
                    "vi-VN"
                  )
                : "-"}
            </div>

          </div>

        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">

          <h2 className="mb-4 text-lg font-semibold">
            Order History
          </h2>

          <div className="space-y-3">

            {orders.length ? (
              orders.map(
                (order: any) => (
                  <div
                    key={order._id}
                    className="
                      flex
                      items-center
                      justify-between
                      rounded-lg
                      border
                      p-4
                    "
                  >
                    <div>

                      <Link
                        href={`/orders/${order._id}`}
                        className="
                          font-medium
                          text-blue-600
                          hover:underline
                        "
                      >
                        {order.orderCode}
                      </Link>

                      <div className="text-sm text-gray-500">
                        {order.stage}
                      </div>

                    </div>

                    <div className="text-sm text-gray-500">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString(
                        "vi-VN"
                      )}
                    </div>

                  </div>
                )
              )
            ) : (
              <div className="text-gray-500">
                No orders yet
              </div>
            )}

          </div>

        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">

          <h2 className="mb-4 text-lg font-semibold">
            Activity Timeline
          </h2>

          <ActivityTimeline
            activities={activities}
          />

        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">

          <h2 className="mb-4 text-lg font-semibold">
            Notes
          </h2>

          <p>
            {customer.notes || "-"}
          </p>

        </div>

      </div>
    </main>
  );
}