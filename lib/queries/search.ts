export const SEARCH_LEADS_QUERY = `
*[_type == "lead"]{
  _id,
  companyName
}
`;

export const SEARCH_CUSTOMERS_QUERY = `
*[_type == "customer"]{
  _id,
  companyName
}
`;

export const SEARCH_ORDERS_QUERY = `
*[_type == "order"]{
  _id,
  orderCode
}
`;