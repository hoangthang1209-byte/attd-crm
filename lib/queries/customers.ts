export const CUSTOMERS_QUERY = `
*[_type == "customer"] | order(_createdAt desc) {
  _id,

  companyName,
  contactPerson,

  owner,
  status,

  priority,

  estimatedValue,

  brand->{
    _id,
    name,
    code
  }
}
`;

export const CUSTOMER_DETAIL_QUERY = `
*[_type == "customer" && _id == $id][0]{
  _id,

  companyName,
  contactPerson,

  phone,
  email,

  status,
  priority,

  owner,

  estimatedValue,

  sourceWebsite,
  sourceChannel,

  lastContactAt,
  nextFollowUpAt,

  notes,

  brand->{
    _id,
    name,
    code
  }
}
`;