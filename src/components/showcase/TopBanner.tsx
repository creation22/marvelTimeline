import { CONTACT_EMAIL, CONTACT_X_HANDLE, CONTACT_X_URL } from "@/lib/site";

function BannerChunk({ extra }: { extra?: string }) {
  return (
    <>
      <span className="font-bold">Open for sale or contact us to advertise</span>
      <span aria-hidden className="mx-1 opacity-50">
        {" /// "}
      </span>
      <a
        href={CONTACT_X_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-2 underline-offset-2 hover:bg-[var(--pt-ink)] hover:text-[var(--pt-lime)]"
      >
        @{CONTACT_X_HANDLE}
      </a>
      <span aria-hidden className="mx-1 opacity-50">
        {" /// "}
      </span>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="underline decoration-2 underline-offset-2 hover:bg-[var(--pt-ink)] hover:text-[var(--pt-lime)]"
      >
        {CONTACT_EMAIL}
      </a>
      {extra ? (
        <>
          <span aria-hidden className="mx-1 opacity-50">
            {" /// "}
          </span>
          <span>{extra}</span>
        </>
      ) : null}
      <span aria-hidden className="mx-1 opacity-50">
        {" /// "}
      </span>
    </>
  );
}

/** Lime top ticker — for sale / advertise CTA + X + email (and optional page line). */
export function TopBanner({ extra }: { extra?: string }) {
  return (
    <aside className="pt-marquee" aria-label="For sale and advertising">
      <div className="pt-marquee-track">
        <span className="inline-flex items-center">
          <BannerChunk extra={extra} />
          <BannerChunk extra={extra} />
        </span>
        {/* Second copy only exists for the seamless loop: hide it from screen
            readers AND from Tab, or keyboard users hit every link twice more. */}
        <span className="inline-flex items-center" aria-hidden inert>
          <BannerChunk extra={extra} />
          <BannerChunk extra={extra} />
        </span>
      </div>
    </aside>
  );
}
