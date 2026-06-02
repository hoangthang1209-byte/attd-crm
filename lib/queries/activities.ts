export const CUSTOMER_ACTIVITIES_QUERY = `
*[
  _type == "activity" &&
  customer._ref == $customerId
]
| order(activityDate desc)
{
  _id,

  title,

  type,

  note,

  activityDate,

  completed
}
`;

export const ORDER_ACTIVITIES_QUERY = `
*[
  _type == "activity" &&
  order._ref == $orderId
]
| order(activityDate desc)
{
  _id,

  title,

  type,

  note,

  activityDate,

  completed
}
`;