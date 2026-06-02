export const DASHBOARD_STATS_QUERY = `
{
  "leadCount": count(*[_type == "lead"]),

  "customerCount": count(*[_type == "customer"]),

  "orderCount": count(*[_type == "order"]),

  "productionCount": count(
    *[
      _type == "order" &&
      productionStatus != "completed"
    ]
  ),

  "wonOrders": *[
    _type == "order" &&
    stage == "won"
  ]{
    orderValue
  },

  "allOrders": *[
    _type == "order"
  ]{
    orderValue
  }
}
`;