/* What this browser can do with a picture. Only call these in the browser. */

export const cardFile = (picture: Blob, slug: string) => new File([picture], `${slug}-card.jpg`, { type: "image/jpeg" });

/** The share menu of the phone or computer takes pictures */
export function canShareFiles() {
  const file = cardFile(new Blob(["x"], { type: "image/jpeg" }), "test");
  return typeof navigator.share === "function" && !!navigator.canShare?.({ files: [file] });
}

/** Phones and tablets, where the share menu lists WhatsApp, Instagram and the rest */
export const isTouch = () => matchMedia("(pointer: coarse)").matches;

/** iPads say they are a Mac, but no Mac has a touch screen */
export const isIOS = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/** A browser inside another app. "; wv)" is how Android marks them. These often ignore downloads. */
export const isInAppBrowser = () =>
  /; wv\)|FBAN|FBAV|FB_IAB|Instagram|\bLine\/|MicroMessenger|Snapchat|Twitter|TikTok|musical_ly|BytedanceWebview|Pinterest|LinkedInApp/.test(
    navigator.userAgent
  );

export const canCopyPictures = () => typeof ClipboardItem === "function" && !!navigator.clipboard?.write;
