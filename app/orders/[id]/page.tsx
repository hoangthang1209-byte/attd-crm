import { client } from "@/lib/sanity/client";
import { ORDER_DETAIL_QUERY } from "@/lib/queries/orders";

import { UpdateStage } from "@/components/orders/update-stage";
import { UpdateProductionStatus } from "@/components/orders/update-production-status";
import { AddProductModal } from "@/components/orders/add-product-modal";
import { DeleteProductButton } from "@/components/orders/delete-product-button";
import { EditProductModal } from "@/components/orders/edit-product-modal";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const order = await client.fetch(
    ORDER_DETAIL_QUERY,
    { id }
  );

  if (!order) {
    return (
      <main className="p-8">
        <div className="rounded-xl border bg-white p-6">
          Order not found
        </div>
      </main>
    );
  }

  const totalQuantity =
    order.products?.reduce(
      (
        sum: number,
        item: any
      ) =>
        sum +
        (item.quantity || 0),
      0
    ) || 0;

  const totalValue =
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

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex items-start justify-between">

          <div>

            <h1 className="text-3xl font-bold">
              {order.orderCode}
            </h1>

            <p className="mt-2 text-gray-500">
              Order Detail
            </p>

            <div className="mt-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
                Sales Pipeline
              </h3>

              <UpdateStage
                orderId={order._id}
                currentStage={order.stage}
              />
            </div>

            <div className="mt-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
                Production Status
              </h3>

              <UpdateProductionStatus
                orderId={order._id}
                currentStatus={
                  order.productionStatus
                }
              />
            </div>

          </div>

          <AddProductModal
            orderId={order._id}
          />

        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          <div className="rounded-xl border bg-white p-6">

            <h2 className="mb-4 text-lg font-semibold">
              Customer Information
            </h2>

            <div className="space-y-3">

              <div>
                <span className="font-medium">
                  Company:
                </span>{" "}
                {order.customer?.companyName ||
                  "-"}
              </div>

              <div>
                <span className="font-medium">
                  Contact:
                </span>{" "}
                {order.contactPerson ||
                  order.customer
                    ?.contactPerson ||
                  "-"}
              </div>

              <div>
                <span className="font-medium">
                  Phone:
                </span>{" "}
                {order.phone ||
                  order.customer?.phone ||
                  "-"}
              </div>

              <div>
                <span className="font-medium">
                  Email:
                </span>{" "}
                {order.customer?.email ||
                  "-"}
              </div>

            </div>

          </div>

          <div className="rounded-xl border bg-white p-6">

            <h2 className="mb-4 text-lg font-semibold">
              Order Information
            </h2>

            <div className="space-y-3">

              <div>
                <span className="font-medium">
                  Brand:
                </span>{" "}
                {order.brand?.code || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Sales Owner:
                </span>{" "}
                {order.salesOwner || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Stage:
                </span>{" "}
                {order.stage || "-"}
              </div>

              <div>
                <span className="font-medium">
                  Production:
                </span>{" "}
                {order.productionStatus ||
                  "-"}
              </div>

              <div>
                <span className="font-medium">
                  Value:
                </span>{" "}
                {totalValue.toLocaleString(
                  "vi-VN"
                )} đ
              </div>

              <div>
                <span className="font-medium">
                  Quantity:
                </span>{" "}
                {totalQuantity.toLocaleString(
                  "vi-VN"
                )}
              </div>

              <div>
                <span className="font-medium">
                  Deadline:
                </span>{" "}
                {order.deadline
                  ? new Date(
                      order.deadline
                    ).toLocaleDateString(
                      "vi-VN"
                    )
                  : "-"}
              </div>

              <div>
                <span className="font-medium">
                  Created:
                </span>{" "}
                {order.createdAt
                  ? new Date(
                      order.createdAt
                    ).toLocaleDateString(
                      "vi-VN"
                    )
                  : "-"}
              </div>

            </div>

          </div>

        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">

          <div className="mb-4 flex items-center justify-between">

            <h2 className="text-lg font-semibold">
              Products
            </h2>

            <AddProductModal
              orderId={order._id}
            />

          </div>

          <div className="space-y-3">

            {order.products?.length ? (
              order.products.map(
                (
                  item: any,
                  index: number
                ) => (
                  <div
                    key={index}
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

                    <div className="font-medium">
  {item.productName}
</div>

                      {item.note && (
                        <div className="mt-1 text-sm text-gray-500">
                          {item.note}
                        </div>
                      )}

                      {item.unitPrice && (
                        <div className="mt-1 text-sm text-gray-500">
                          {item.unitPrice.toLocaleString(
                            "vi-VN"
                          )} đ / cái
                        </div>
                      )}

                    </div>

                    <div className="text-right">

<div className="font-semibold">
  {item.quantity}
</div>

{item.unitPrice && (
  <div className="text-sm font-medium text-green-600">
    {(
      item.quantity *
      item.unitPrice
    ).toLocaleString(
      "vi-VN"
    )} đ
  </div>
)}

<div className="mt-2 flex justify-end gap-3">

  <EditProductModal
    orderId={order._id}
    productKey={item._key}
    productName={item.productName}
    quantity={item.quantity}
    unitPrice={item.unitPrice}
    note={item.note}
  />

  <DeleteProductButton
    orderId={order._id}
    productKey={item._key}
  />

</div>

</div>

                  </div>
                )
              )
            ) : (
              <div className="text-gray-500">
                No products
              </div>
            )}

          </div>

        </div>

        <div className="mt-6 rounded-xl border bg-white p-6">

          <h2 className="mb-4 text-lg font-semibold">
            Notes
          </h2>

          <p>
            {order.notes || "-"}
          </p>

        </div>

      </div>
    </main>
  );
}