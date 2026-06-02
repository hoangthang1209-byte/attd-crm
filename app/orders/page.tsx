import Link from "next/link";

import { client } from "@/lib/sanity/client";
import { ORDERS_QUERY } from "@/lib/queries/orders";

import { CrmLayout } from "@/components/layout/crm-layout";

export default async function OrdersPage() {
  const orders = await client.fetch(
    ORDERS_QUERY
  );

  return (
    <CrmLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Orders
        </h1>

        <p className="mt-2 text-gray-500">
          Order Management
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-4 text-left">
                Order
              </th>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Brand
              </th>

              <th className="p-4 text-left">
                Value
              </th>

              <th className="p-4 text-left">
                Stage
              </th>

              <th className="p-4 text-left">
                Production
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order: any) => (
              <tr
                key={order._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4 font-medium">
                  <Link
                    href={`/orders/${order._id}`}
                    className="
                      text-blue-600
                      hover:underline
                    "
                  >
                    {order.orderCode}
                  </Link>
                </td>

                <td className="p-4">
                  {order.customer
                    ?.companyName || "-"}
                </td>

                <td className="p-4">
                  {order.brand?.code || "-"}
                </td>

                <td className="p-4">
                  {order.orderValue
                    ? order.orderValue.toLocaleString(
                        "vi-VN"
                      )
                    : "-"}
                </td>

                <td className="p-4">
                  <span
                    className="
                      rounded-full
                      bg-blue-100
                      px-3
                      py-1
                      text-xs
                      font-medium
                      text-blue-700
                    "
                  >
                    {order.stage}
                  </span>
                </td>

                <td className="p-4">
                  <span
                    className="
                      rounded-full
                      bg-amber-100
                      px-3
                      py-1
                      text-xs
                      font-medium
                      text-amber-700
                    "
                  >
                    {order.productionStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CrmLayout>
  );
}