import { client } from "@/lib/sanity/client";

export async function generateOrderCode(
  brandCode: string
) {
  const orders = await client.fetch(
    `
    *[
      _type == "order" &&
      orderCode match $prefix
    ]{
      orderCode
    }
    `,
    {
      prefix: `${brandCode}-*`,
    }
  );

  let max = 0;

  for (const order of orders) {
    const parts =
      order.orderCode?.split("-");

    const current = Number(
      parts?.[1] || 0
    );

    if (current > max) {
      max = current;
    }
  }

  const next = max + 1;

  return `${brandCode}-${String(
    next
  ).padStart(6, "0")}`;
}