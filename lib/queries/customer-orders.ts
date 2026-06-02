export const CUSTOMER_ORDERS_QUERY = `
*[
  _type == "order" &&
  customer._ref == $customerId
]
| order(createdAt desc)
{
  _id,

  orderCode,

  stage,

  productionStatus,

  createdAt,

  products[]{
    quantity,
    unitPrice
  }
}
`;