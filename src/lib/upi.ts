/**
 * UPI support, for visitors in India. The page shows only the QR code, never the ID
 * as text, by the owner's choice. (Scanning the code still reveals it.)
 */
const UPI_ID = "srajangupta220-1@okicici";
const PAYEE_NAME = "Marvel Timeline";

/** What the QR code holds, and what opens a UPI app on a phone. The payer types the amount. */
const UPI_LINK = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&cu=INR`;

/** The payment link for visitors in India, or null. Goes by the device's time zone setting. */
export function getUpiLink() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const inIndia = zone === "Asia/Kolkata" || zone === "Asia/Calcutta";
  return inIndia ? UPI_LINK : null;
}
