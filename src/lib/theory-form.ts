import { CONTACT_EMAIL } from "@/lib/site";

/**
 * The fields of the "Send your theory" form, shared by the form and the server so
 * both check the same limits.
 */
export const THEORY_LIMITS = {
  name: 40,
  title: 90,
  theory: 3000,
  why: 2000,
  email: 120,
} as const;

/** A theory shorter than this is usually a one-liner we could not publish. */
export const MIN_THEORY_LENGTH = 40;

export interface TheoryFields {
  /** The name to show. Empty means "a reader". */
  name: string;
  title: string;
  /** Slug from TIMELINE_CATALOG, or "" when it is about nothing in particular. */
  about: string;
  theory: string;
  why: string;
  /** Only to tell them it was published. Never shown on the site. */
  email: string;
}

export interface StoredTheory extends TheoryFields {
  id: string;
  /** Milliseconds since 1970. */
  at: number;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trims every field and gives the first problem in words a reader understands, or null when it is fine. */
export function checkTheory(raw: Record<string, unknown>): { fields: TheoryFields; problem: string | null } {
  const text = (key: keyof TheoryFields) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");
  const fields: TheoryFields = {
    name: text("name"),
    title: text("title"),
    about: text("about"),
    theory: text("theory"),
    why: text("why"),
    email: text("email"),
  };
  let problem: string | null = null;
  if (!fields.title) problem = "Give your theory a short title.";
  else if (fields.theory.length < MIN_THEORY_LENGTH) problem = `Tell us a bit more: at least ${MIN_THEORY_LENGTH} characters.`;
  else if (fields.email && !EMAIL.test(fields.email)) problem = "That email address doesn't look right.";
  else {
    for (const [key, max] of Object.entries(THEORY_LIMITS)) {
      if (fields[key as keyof TheoryFields].length > max) {
        problem = `That is too long. Keep it under ${max} characters.`;
        break;
      }
    }
  }
  return { fields, problem };
}

const EMAIL_BODY = `The name to show with my theory:

Which movies or shows it is about:

My theory:

Why I think so:
`;

/** An email to us with the same fields, for when saving is switched off. */
export const SUBMIT_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("My Marvel fan theory")}&body=${encodeURIComponent(EMAIL_BODY)}`;
