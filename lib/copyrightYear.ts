/** The year for a © line, read from the clock in the company's home time zone (Denver). Never type it by hand. */
export function copyrightYear(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric' }).format(now);
}
