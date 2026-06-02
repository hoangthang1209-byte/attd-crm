import { ActivityStatus }
from "./activity-status";

interface Props {
  activities: any[];
}

export function ActivityTimeline({
  activities,
}: Props) {
  if (!activities.length) {
    return (
      <div className="text-gray-500">
        No activities
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {activities.map(
        (activity) => (
          <div
            key={activity._id}
            className="
              rounded-xl
              border
              bg-white
              p-4
            "
          >
            <div className="flex items-start justify-between">

              <div>

                <div className="font-semibold">
                  {activity.title}
                </div>

                <div className="mt-1 text-xs text-gray-500">
                  {activity.type}
                </div>

              </div>

              <ActivityStatus
                activityId={
                  activity._id
                }
                completed={
                  activity.completed
                }
              />

            </div>

            <div className="mt-3 text-sm">
              {activity.note}
            </div>

            <div className="mt-3 text-xs text-gray-400">
              {new Date(
                activity.activityDate
              ).toLocaleString(
                "vi-VN"
              )}
            </div>

          </div>
        )
      )}

    </div>
  );
}