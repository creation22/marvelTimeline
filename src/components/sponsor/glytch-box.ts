/** Faces of the GLYTCH box, flattened from the box photo on glytchenergy.com/press. */
const DIR = "/images/sponsors/glytch";

export const BOX_TEXTURES = {
  lidFront: `${DIR}/lid-front.webp`,
  lidSide: `${DIR}/lid-side.webp`,
  baseFront: `${DIR}/base-front.webp`,
  baseSide: `${DIR}/base-side.webp`,
};

/** Fetches the faces first, so the box never falls in blank. */
export function loadBoxTextures() {
  return Promise.all(
    Object.values(BOX_TEXTURES).map((src) => {
      const img = new Image();
      img.src = src;
      return img.decode();
    })
  );
}
