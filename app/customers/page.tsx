import Link from "next/link";

import { client } from "@/lib/sanity/client";
import { CUSTOMERS_QUERY } from "@/lib/queries/customers";

import { CrmLayout } from "@/components/layout/crm-layout";

export default async function CustomersPage() {
  const customers = await client.fetch(
    CUSTOMERS_QUERY
  );

  return (
    <CrmLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Customers
        </h1>

        <p className="mt-2 text-gray-500">
          Customer Management
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-4 text-left">
                Company
              </th>

              <th className="p-4 text-left">
                Contact
              </th>

              <th className="p-4 text-left">
                Brand
              </th>

              <th className="p-4 text-left">
                Owner
              </th>

              <th className="p-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.map(
              (customer: any) => (
                <tr
                  key={customer._id}
                  className="
                    border-b
                    hover:bg-gray-50
                  "
                >
                  <td className="p-4">
                    <Link
                      href={`/customers/${customer._id}`}
                      className="
                        font-medium
                        text-blue-600
                        hover:underline
                      "
                    >
                      {customer.companyName}
                    </Link>
                  </td>

                  <td className="p-4">
                    {customer.contactPerson ||
                      "-"}
                  </td>

                  <td className="p-4">
                    {customer.brand?.code ||
                      "-"}
                  </td>

                  <td className="p-4">
                    {customer.owner || "-"}
                  </td>

                  <td className="p-4">
                    {customer.status || "-"}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </CrmLayout>
  );
}