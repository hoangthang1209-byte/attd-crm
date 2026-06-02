export const LEADS_QUERY = `
*[_type == "lead"] | order(_createdAt desc) {
  _id,

  companyName,
  contactPerson,

  stage,
  priority,

  estimatedValue,

  sourceChannel,

  brand->{
    _id,
    name,
    code
  }
}
`;

export const LEAD_DETAIL_QUERY = `
*[_type == "lead" && _id == $id][0]{
  _id,

  companyName,
  contactPerson,

  phone,
  email,

  stage,
  priority,

  estimatedValue,

  requestedProducts,

  sourceWebsite,
  sourceChannel,

  owner,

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

export const LEAD_ACTIVITIES_QUERY = `
*[
  _type == "activity" &&
  references($leadId)
]
| order(activityDate desc)
{
  _id,

  title,

  type,

  note,

  activityDate,

  dueDate,

  completed
}
`;