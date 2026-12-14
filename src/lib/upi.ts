/**
 * UPI support, for visitors in India. The page shows only the QR code, never the ID
 * as text, by the owner's choice. (Scanning the code still reveals it.)
 *
 * The ID comes from NEXT_PUBLIC_UPI_ID, because this repository is public: don't write
 * it here. Without it the UPI option is hidden. It is read at build time, so redeploy
 * after changing it.
 */
const UPI_ID = process.env.NEXT_PUBLIC_UPI_ID;
const PAYEE_NAME = "Marvel Timeline";

/** What the QR code holds, and what opens a UPI app on a phone. The payer types the amount. */
const UPI_LINK = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&cu=INR`;

/** The payment link for visitors in India, or null. Goes by the device's time zone setting. */
export function getUpiLink() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const inIndia = zone === "Asia/Kolkata" || zone === "Asia/Calcutta";
  return UPI_ID && inIndia ? UPI_LINK : null;
}
