export function formatEventDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (year === undefined || month === undefined || day === undefined) {
    return date;
  }

  const eventDate = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("fi-FI").format(eventDate);
}
