/** A guess from the device's time zone, so it costs no lookup. Only call it in the browser. */
export function isInIndia(): boolean {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return zone === "Asia/Kolkata" || zone === "Asia/Calcutta";
}

/** Time zones of the 50 states and DC */
const US_ZONES = new Set([
  ...["New_York", "Detroit", "Chicago", "Menominee", "Denver", "Boise", "Phoenix", "Los_Angeles"],
  ...["Anchorage", "Juneau", "Sitka", "Metlakatla", "Yakutat", "Nome", "Adak", "Louisville", "Indianapolis"],
]);

/** Same guess, for the US. */
export function isInUS(): boolean {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return (
    zone === "Pacific/Honolulu" ||
    /^(US|America\/(Indiana|Kentucky|North_Dakota))\//.test(zone) ||
    (zone.startsWith("America/") && US_ZONES.has(zone.slice("America/".length)))
  );
}
