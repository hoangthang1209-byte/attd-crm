"use client";

interface Props {
  activityId: string;
  completed: boolean;
}

export function ActivityStatus({
  activityId,
  completed,
}: Props) {
  async function toggle() {
    await fetch(
      "/api/activities/complete",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          activityId,

          completed:
            !completed,
        }),
      }
    );

    window.location.reload();
  }

  return (
    <button
      onClick={toggle}
      className="
        rounded-lg
        border
        px-3
        py-1
        text-sm
      "
    >
      {completed
        ? "✅ Completed"
        : "⭕ Pending"}
    </button>
  );
}