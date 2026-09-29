/** A calendar month, e.g. { year: 2022, month: 4 } for April 2022 (month is 1-12). */
export type YearMonth = { year: number; month: number };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const toDate = (ym: YearMonth) => new Date(ym.year, ym.month - 1, 1);
const fromDate = (d: Date): YearMonth => ({ year: d.getFullYear(), month: d.getMonth() + 1 });

/** Whole years elapsed since `start` (rolls over on the anniversary of the start month). */
export function fullYearsSince(start: YearMonth, now: Date = new Date()): number {
  const from = toDate(start);
  let years = now.getFullYear() - from.getFullYear();
  const beforeAnniversary =
    now.getMonth() < from.getMonth() || (now.getMonth() === from.getMonth() && now.getDate() < from.getDate());
  if (beforeAnniversary) years--;
  return Math.max(0, years);
}

/** Months spanned by a role, counting both the start and end month (Apr 2022 – Mar 2024 = 24). */
export function monthsInclusive(start: YearMonth, end: YearMonth): number {
  return Math.max(1, (end.year - start.year) * 12 + (end.month - start.month) + 1);
}

/** Human duration like "2 yrs 7 mos"; `end` defaults to the current month for ongoing roles. */
export function formatDuration(start: YearMonth, end?: YearMonth, now: Date = new Date()): string {
  const total = monthsInclusive(start, end ?? fromDate(now));
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ');
}

export const formatMonth = (ym: YearMonth) => `${MONTHS[ym.month - 1]} ${ym.year}`;

/** Earliest start month across roles — the career start that "years of experience" counts from. */
export function earliestStart(roles: { start: YearMonth }[]): YearMonth {
  return roles.map(r => r.start).reduce((a, b) => (toDate(a) <= toDate(b) ? a : b));
}
