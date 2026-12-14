import { CONTACT_EMAIL, CONTACT_X_URL } from "@/lib/site";

/** Skip link, then the lime top bar: a button to follow us on X, then the for sale / advertise line with a Gmail link. */
export function TopBanner() {
  return (
    <>
      {/* The target sits at the end of PremiumNav, so every page has it */}
      <a href="#content" className="pt-skip">
        Skip to content
      </a>
      <aside className="pt-top-banner" aria-label="Follow and advertising">
        <a
          href={CONTACT_X_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pt-follow"
        >
          <span className="pt-follow-button">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden>
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>
              Follow me<span className="sr-only"> on X (opens in a new tab)</span>
            </span>
          </span>
        </a>
        {/* Drops words on phones to stay on one line */}
        <span className="whitespace-nowrap">
          <span className="max-[429px]:sr-only">Open </span>
          <span className="max-[374px]:sr-only">for sale or </span>
          advertise
        </span>
        <a href={`mailto:${CONTACT_EMAIL}`} aria-label={`Email ${CONTACT_EMAIL}`} title={CONTACT_EMAIL}>
          <svg viewBox="52 42 88 66" className="h-4 w-[21px]" aria-hidden>
            <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
            <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
            <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
            <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
            <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
          </svg>
        </a>
      </aside>
    </>
  );
}
