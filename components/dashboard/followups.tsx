interface Props {
    customers: any[];
  }
  
  export function Followups({
    customers,
  }: Props) {
    const now = new Date();
  
    return (
      <div className="rounded-xl border bg-white p-6">
  
        <h2 className="mb-4 text-xl font-bold">
          Follow Ups
        </h2>
  
        <div className="space-y-3">
  
          {customers.map(
            (customer) => {
              const followDate =
                new Date(
                  customer.nextFollowUpAt
                );
  
              const overdue =
                followDate < now;
  
              return (
                <div
                  key={customer._id}
                  className="
                    rounded-lg
                    border
                    p-4
                  "
                >
                  <div className="font-medium">
                    {customer.companyName}
                  </div>
  
                  <div className="text-sm text-gray-500">
                    {customer.contactPerson}
                  </div>
  
                  <div
                    className={`mt-2 text-sm ${
                      overdue
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {followDate.toLocaleDateString(
                      "vi-VN"
                    )}
                  </div>
  
                </div>
              );
            }
          )}
  
        </div>
  
      </div>
    );
  }