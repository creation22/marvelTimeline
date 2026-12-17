/** The GLYTCH raffle on /raffle. The page stops taking entries by itself once `closesAt` has passed. */
export const RAFFLE = {
  winners: 4,
  /** Extra chances from friends who enter. pick_winners.py has the same numbers. */
  maxExtra: 5,
  /** Extra chances for a tweet, and the same again for an Instagram story */
  perPost: 3,
  /** Extra chances for a post on any other app, sent to us by email. Worth the most. */
  otherApp: 5,
  /** 11:59 pm Eastern on 24 December 2026 */
  closesAt: "2026-12-24T23:59:59-05:00",
  closesLabel: "Thursday, December 24, 2026 at 11:59 pm Eastern",
  /** Noon Eastern. The random number comes from this moment, see https://drand.love */
  drawLabel: "December 26, 2026 at noon Eastern",
  /** Accounts to tag */
  x: "_creation22",
  instagram: "srajangupta.x",
  flavors: ["Fire Watermelon", "Strawberries & Cream", "Cotton Candy", "Blue Raspberry", "Guava Passionfruit"],
  emailSubject: "GLYTCH raffle entry",
};
