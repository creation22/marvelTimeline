/* What this browser can do with a picture. Only call these in the browser. */

export const cardFile = (picture: Blob, slug: string) => new File([picture], `${slug}-card.jpg`, { type: "image/jpeg" });

/** The share menu of the phone or computer takes pictures */
export function canShareFiles() {
  const file = cardFile(new Blob(["x"], { type: "image/jpeg" }), "test");
  return typeof navigator.share === "function" && !!navigator.canShare?.({ files: [file] });
}

/** Phones and tablets, where the share menu lists WhatsApp, Instagram and the rest */
export const isTouch = () => matchMedia("(pointer: coarse)").matches;

export const canCopyPictures = () => typeof ClipboardItem === "function" && !!navigator.clipboard?.write;
