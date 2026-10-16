// Abstract submission closes at this moment. Absolute timestamp with the IST
// offset so it's unambiguous regardless of the viewer's timezone.
export const ABSTRACT_DEADLINE = new Date("2026-10-16T00:00:00+05:30");
export const ABSTRACT_CLOSED_MSG = "Abstract Submission is Now Closed❗️";

export function isAbstractClosed() {
  return Date.now() >= ABSTRACT_DEADLINE.getTime();
}
