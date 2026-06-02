"use client";

interface Props {
  customerId: string;
}

export function CreateActivityButton({
  customerId,
}: Props) {
  async function createActivity(
    type: string
  ) {
    const title = prompt(
      "Activity title"
    );

    if (!title) return;

    const note =
      prompt("Note") || "";

    try {
      await fetch(
        "/api/activities/create",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            customerId,

            title,

            note,

            type,
          }),
        }
      );

      window.location.reload();
    } catch (error) {
      console.error(error);

      alert(
        "Cannot create activity"
      );
    }
  }

  return (
    <div className="flex flex-wrap gap-2">

      <button
        onClick={() =>
          createActivity("call")
        }
        className="
          rounded-lg
          bg-blue-600
          px-4
          py-2
          text-white
        "
      >
        + Call
      </button>

      <button
        onClick={() =>
          createActivity(
            "meeting"
          )
        }
        className="
          rounded-lg
          bg-green-600
          px-4
          py-2
          text-white
        "
      >
        + Meeting
      </button>

      <button
        onClick={() =>
          createActivity(
            "quotation"
          )
        }
        className="
          rounded-lg
          bg-purple-600
          px-4
          py-2
          text-white
        "
      >
        + Quotation
      </button>

      <button
        onClick={() =>
          createActivity(
            "followup"
          )
        }
        className="
          rounded-lg
          bg-orange-600
          px-4
          py-2
          text-white
        "
      >
        + Follow Up
      </button>

    </div>
  );
}