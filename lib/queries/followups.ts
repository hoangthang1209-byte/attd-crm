export const FOLLOWUPS_QUERY = `
*[
  _type == "customer" &&
  defined(nextFollowUpAt)
]
| order(nextFollowUpAt asc)
{
  _id,

  companyName,

  contactPerson,

  nextFollowUpAt,

  owner,

  status
}
`;