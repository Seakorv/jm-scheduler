// Claude generated tests
import { describe, expect, it } from "vitest";
import { defaultEventDate } from "./eventDate";

describe("defaultEventDate", () => {
  // May 1 falls on every weekday across these years, so each branch of the
  // "Thursday of the week before" math gets exercised.
  it.each([
    ["2025 (May 1 is a Thursday)", new Date(2025, 0, 1), "2025-04-24"],
    ["2026 (May 1 is a Friday)", new Date(2026, 0, 1), "2026-04-23"],
    ["2027 (May 1 is a Saturday)", new Date(2027, 0, 1), "2027-04-22"],
    ["2022 (May 1 is a Sunday)", new Date(2022, 0, 1), "2022-04-21"],
    ["2028 (May 1 is a Monday)", new Date(2028, 0, 1), "2028-04-27"],
  ])("%s", (_label, today, expected) => {
    expect(defaultEventDate(today)).toBe(expected);
  });

  it("uses this year's date the day before the event", () => {
    expect(defaultEventDate(new Date(2026, 3, 22))).toBe("2026-04-23");
  });

  it("uses this year's date on the event day itself, even late in the day", () => {
    expect(defaultEventDate(new Date(2026, 3, 23, 23, 59))).toBe("2026-04-23");
  });

  it("rolls over to next year the day after the event", () => {
    expect(defaultEventDate(new Date(2026, 3, 24))).toBe("2027-04-22");
  });

  it("rolls over to next year in December", () => {
    expect(defaultEventDate(new Date(2026, 11, 6))).toBe("2027-04-22");
  });

  it("works without an argument and returns YYYY-MM-DD", () => {
    expect(defaultEventDate()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
