export const BRAND_STATS_QUERY = `
{
  "brands": *[
    _type == "brand"
  ]{
    _id,

    name,

    code,

    "customerCount":
      count(
        *[
          _type == "customer" &&
          brand._ref == ^._id
        ]
      ),

    "orderCount":
      count(
        *[
          _type == "order" &&
          brand._ref == ^._id
        ]
      )
  }
}
`;