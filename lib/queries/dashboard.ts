export const DASHBOARD_QUERY = `
{
  "totalLeads":
    count(*[_type=="lead"]),

  "totalCustomers":
    count(*[_type=="customer"]),

  "totalOrders":
    count(*[_type=="order"]),

  "quotedOrders":
    count(*[
      _type=="order" &&
      stage=="quoted"
    ]),

  "productionOrders":
    count(*[
      _type=="order" &&
      productionStatus=="production"
    ]),

  "completedOrders":
    count(*[
      _type=="order" &&
      productionStatus=="completed"
    ]),

  "pipelineValue":
    math::sum(
      *[_type=="order"].orderValue
    )
}
`;