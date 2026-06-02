export const ORDERS_QUERY = `
*[_type == "order"] | order(createdAt desc) {
  _id,

  orderCode,

  totalQuantity,

  orderValue,

  deadline,

  stage,

  productionStatus,

  salesOwner,

  customer->{
    _id,
    companyName,
    contactPerson
  },

  brand->{
    _id,
    name,
    code
  }
}
`;

export const ORDER_DETAIL_QUERY = `
*[_type == "order" && _id == $id][0]{
  _id,

  orderCode,

  totalQuantity,

  orderValue,

  deadline,

  createdAt,

  stage,

  productionStatus,

  salesOwner,

  contactPerson,

  phone,

  notes,

  customer->{
    _id,
    companyName,
    contactPerson,
    phone,
    email
  },

  brand->{
    _id,
    name,
    code
  },

  lead->{
    _id,
    companyName
  },

  products[]{
    _key,
    productName,
    quantity,
    unitPrice,
    note
  },

  attachments[]
}
`;