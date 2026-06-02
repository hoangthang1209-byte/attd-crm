import Link from "next/link";

interface Props {
  tasks: any[];
}

export function TodayTasks({
  tasks,
}: Props) {
  if (!tasks.length) {
    return (
      <div className="rounded-xl border bg-white p-6">
        <h2 className="text-xl font-bold">
          Today's Tasks
        </h2>

        <p className="mt-3 text-gray-500">
          No pending tasks
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-white p-6">

      <h2 className="mb-4 text-xl font-bold">
        Today's Tasks
      </h2>

      <div className="space-y-3">

        {tasks.map(
          (task) => (
            <div
              key={task._id}
              className="
                rounded-lg
                border
                p-4
              "
            >
              <div className="flex items-center justify-between">

                <div>

                  <div className="font-semibold">
                    {task.title}
                  </div>

                  <div className="text-sm text-gray-500">
                    {task.customer
                      ?.companyName || "-"}
                  </div>

                </div>

                {task.customer?._id && (
                  <Link
                    href={`/customers/${task.customer._id}`}
                    className="
                      text-blue-600
                      hover:underline
                    "
                  >
                    Open
                  </Link>
                )}

              </div>

              {task.note && (
                <div className="mt-2 text-sm text-gray-600">
                  {task.note}
                </div>
              )}

            </div>
          )
        )}

      </div>

    </div>
  );
}