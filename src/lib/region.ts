/** A guess from the device's time zone, so it costs no lookup. Only call it in the browser. */
export function isInIndia(): boolean {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return zone === "Asia/Kolkata" || zone === "Asia/Calcutta";
}
