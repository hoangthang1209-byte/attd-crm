export const TODAY_TASKS_QUERY = `
*[
  _type == "activity" &&
  completed != true
]
| order(activityDate asc)
{
  _id,

  title,

  type,

  note,

  activityDate,

  completed,

  customer->{
    _id,
    companyName
  }
}
`;