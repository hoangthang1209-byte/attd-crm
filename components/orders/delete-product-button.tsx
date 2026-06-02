"use client";

interface Props {
  orderId: string;
  productKey: string;
}

export function DeleteProductButton({
  orderId,
  productKey,
}: Props) {
  async function handleDelete() {
    const confirmed = confirm(
      "Delete product?"
    );

    if (!confirmed) return;

    const response =
      await fetch(
        "/api/orders/delete-product",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            orderId,
            productKey,
          }),
        }
      );

    const data =
      await response.json();

    if (!data.success) {
      alert("Delete failed");
      return;
    }

    window.location.reload();
  }

  return (
    <button
      onClick={handleDelete}
      className="
        text-sm
        font-medium
        text-red-600
        hover:text-red-700
      "
    >
      Delete
    </button>
  );
}