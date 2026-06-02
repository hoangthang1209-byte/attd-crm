"use client";

interface Props {
  orderId: string;
}

export function AddProductButton({
  orderId,
}: Props) {
  async function handleAdd() {
    const productName =
      prompt(
        "Product Name"
      );

    if (!productName) return;

    const quantity =
      prompt("Quantity");

    const unitPrice =
      prompt("Unit Price");

    await fetch(
      "/api/orders/add-product",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          orderId,

          productName,

          quantity,

          unitPrice,
        }),
      }
    );

    window.location.reload();
  }

  return (
    <button
      onClick={handleAdd}
      className="
        rounded-lg
        bg-green-600
        px-4
        py-2
        text-white
      "
    >
      + Add Product
    </button>
  );
}