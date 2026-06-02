"use client";

export function CreateLeadButton() {
  async function createLead() {
    const companyName =
      prompt("Company Name");

    if (!companyName) return;

    const contactPerson =
      prompt(
        "Contact Person"
      ) || "";

    const phone =
      prompt("Phone") || "";

    const email =
      prompt("Email") || "";

    await fetch(
      "/api/leads/create",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          companyName,

          contactPerson,

          phone,

          email,
        }),
      }
    );

    window.location.reload();
  }

  return (
    <button
      onClick={createLead}
      className="
        rounded-lg
        bg-blue-600
        px-4
        py-2
        text-white
      "
    >
      + New Lead
    </button>
  );
}