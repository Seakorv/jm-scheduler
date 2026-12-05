function eventThursday(year: number): Date {
  const mayFirst = new Date(year, 4, 1);
  const daysSinceMonday = (mayFirst.getDay() + 6) % 7;
  return new Date(year, 4, 1 - daysSinceMonday - 4);
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function defaultEventDate(today: Date = new Date()): string {
  const currentYearEventDate = eventThursday(today.getFullYear());
  const currentDayMidnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  let eventDate;

  if (currentYearEventDate < currentDayMidnight) {
    eventDate = eventThursday(today.getFullYear() + 1);
  } else {
    eventDate = currentYearEventDate;
  }

  return formatDate(eventDate);
}
