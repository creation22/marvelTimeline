import type { EmblemId } from "@/components/showcase/shop-art/emblems";
import type { ObjectId } from "@/components/showcase/shop-art/objects";
import { SHOP_CATEGORIES, type ShopCategoryId, type ShopProduct } from "@/data/shop-products";

/**
 * Chooses the picture for each product: which object it is, whose emblem is on
 * it, and in which colours. Everything comes from the product's own words, so a
 * new product gets a fitting picture without any extra work.
 */
export interface ProductLook {
  object: ObjectId;
  emblem: EmblemId;
  /** Main colour */
  a: string;
  /** Second colour */
  b: string;
  /** Emblem colour on top of `a`, when `b` would not stand out */
  e?: string;
  /** Emblem colour when it stands alone, when `a` would not suit */
  solo?: string;
  /** Picks between the cover backgrounds */
  variant: number;
}

type Style = Pick<ProductLook, "emblem" | "a" | "b" | "e" | "solo">;

const INK = "#1a1a1a";
const RED = "#e11d2e";
const GOLD = "#ffc62e";

const STYLES = {
  spider: { emblem: "spider", a: RED, b: "#2b6cff", e: INK },
  miles: { emblem: "spider", a: "#2b2b33", b: RED },
  gwen: { emblem: "spider", a: "#f7f7fb", b: "#ff5fa2", e: "#d6247a" },
  future: { emblem: "spider", a: "#1f3fbf", b: RED, e: "#ff5a66" },
  noir: { emblem: "spider", a: "#55555f", b: "#b9b9c2", e: INK },
  venom: { emblem: "venom", a: "#7c5cd6", b: "#2b2b33" },
  carnage: { emblem: "claws", a: "#d7263d", b: "#2b2b33" },
  goblin: { emblem: "devil", a: "#4caf50", b: "#7c3aed", e: "#4a1d96" },
  iron: { emblem: "reactor", a: "#c8102e", b: GOLD },
  war: { emblem: "reactor", a: "#8b95a1", b: "#3b3b46" },
  cap: { emblem: "shield", a: "#3b63c9", b: "#d7263d" },
  thor: { emblem: "hammer", a: "#5aa9e6", b: "#d7263d", e: "#eef2f5", solo: "#8b95a1" },
  axe: { emblem: "axe", a: "#5aa9e6", b: "#d7263d", e: "#eef2f5", solo: "#8b95a1" },
  hulk: { emblem: "fist", a: "#5cbf60", b: "#7c3aed", e: "#14532d" },
  widow: { emblem: "hourglass", a: "#2b2b33", b: RED },
  hawkeye: { emblem: "arrow", a: "#7c3aed", b: INK, e: GOLD },
  doom: { emblem: "doom", a: "#57b27c", b: "#c9ced3", e: "#14532d", solo: "#2f7d4f" },
  strange: { emblem: "eye", a: "#c8102e", b: "#1f4e8c", e: GOLD, solo: "#c98a00" },
  wanda: { emblem: "crown", a: "#b3121f", b: "#ff9fbb", e: "#ffd0dc" },
  vision: { emblem: "gem", a: "#2f9e73", b: "#b3121f", e: GOLD },
  panther: { emblem: "panther", a: "#2b2b33", b: "#a78bfa" },
  bucky: { emblem: "redstar", a: "#9aa4af", b: "#3b3b46" },
  falcon: { emblem: "wings", a: "#d7263d", b: "#2349b5", e: "#fff" },
  loki: { emblem: "horns", a: "#1f7a4d", b: GOLD, solo: "#c98a00" },
  thanos: { emblem: "gauntlet", a: "#7c3aed", b: GOLD, solo: "#e0a100" },
  wolverine: { emblem: "claws", a: "#ffd400", b: "#2349b5", e: INK },
  deadpool: { emblem: "deadpool", a: "#d7202f", b: "#2b2b33", e: "#d7202f" },
  four: { emblem: "four", a: "#3ba7f0", b: "#1f2a5a", e: "#fff" },
  surfer: { emblem: "surf", a: "#3d4f8f", b: "#8fb8d6", e: "#e8f1f7" },
  cosmic: { emblem: "planet", a: "#3a2f86", b: "#ff5fa2", e: GOLD },
  cyclops: { emblem: "visor", a: "#3b63c9", b: GOLD },
  phoenix: { emblem: "flame", a: "#14713f", b: GOLD },
  storm: { emblem: "bolt", a: "#2b3a78", b: "#c9ced3", e: GOLD },
  rogue: { emblem: "ex", a: "#2f8f4e", b: GOLD },
  gambit: { emblem: "card", a: "#7a2f68", b: "#ff8fc0", e: RED },
  magneto: { emblem: "magnet", a: "#c8102e", b: "#7c3aed", e: "#3b1470" },
  xmen: { emblem: "ex", a: "#ffd400", b: "#2349b5", e: INK },
  starlord: { emblem: "starlord", a: "#c45a3c", b: "#3b4a5a", e: "#c9ced3", solo: "#8b95a1" },
  groot: { emblem: "leaf", a: "#b98556", b: "#4caf50", e: "#c4f58a", solo: "#1f6b3a" },
  rocket: { emblem: "raccoon", a: "#ff9a2e", b: "#3b4a5a", e: "#e9dccb" },
  ant: { emblem: "ant", a: "#c8102e", b: INK },
  carol: { emblem: "burst", a: "#2349b5", b: "#d7263d", e: GOLD },
  kamala: { emblem: "bolt", a: "#d7263d", b: "#2349b5", e: GOLD },
  daredevil: { emblem: "devil", a: "#d02030", b: "#2b1216" },
  punisher: { emblem: "skull", a: "#2b2b33", b: "#f1f1f1" },
  moon: { emblem: "moon", a: "#f1f1ee", b: "#9aa4af", e: INK, solo: INK },
  rider: { emblem: "rider", a: "#2b2b33", b: "#ff8a00" },
  blade: { emblem: "sword", a: "#55555f", b: RED, e: "#eef2f5", solo: "#fff" },
  bat: { emblem: "bat", a: "#7a2f4c", b: "#2b2b33", e: "#ffb3c1", solo: "#ff5a6e" },
  shehulk: { emblem: "fist", a: "#8b5cf6", b: "#5cbf60", e: "#b6f2a5" },
  yelena: { emblem: "hourglass", a: "#f1f1ee", b: RED },
  sun: { emblem: "sun", a: "#2349b5", b: GOLD },
  rings: { emblem: "rings", a: "#c8102e", b: GOLD },
  witch: { emblem: "hat", a: "#6b3fa0", b: "#d3b8ff", e: INK },
  time: { emblem: "clock", a: "#e2762b", b: "#6b3a10", e: "#4a2608" },
  robot: { emblem: "robot", a: "#9aa4af", b: "#b3121f", e: "#3b3b46" },
  squirrel: { emblem: "acorn", a: "#ffe0a8", b: "#7a4a22" },
  ironfist: { emblem: "fist", a: "#2f8f4e", b: GOLD },
  cage: { emblem: "fist", a: "#ffd400", b: INK },
  detective: { emblem: "eye", a: "#8b74bd", b: "#3b2a66", e: "#efe6ff" },
  elektra: { emblem: "sword", a: "#d7263d", b: "#5c0a14", e: "#fff" },
  nova: { emblem: "burst", a: "#1f2a5a", b: GOLD },
  hunter: { emblem: "paw", a: "#d99a4e", b: "#5a3312" },
  cat: { emblem: "panther", a: "#2b2b33", b: "#f1f1f1" },
  alien: { emblem: "eye", a: "#57b27c", b: "#4a1d96", e: "#eaffd9" },
  krakoa: { emblem: "leaf", a: "#7fce6a", b: "#2349b5", e: "#1f6b3a" },
  pirate: { emblem: "skull", a: "#2b2b33", b: "#ff8fc0", e: "#fff" },
  zombie: { emblem: "skull", a: "#86b85a", b: "#3b4a1f" },
  avengers: { emblem: "team", a: "#3a3f9e", b: "#c9ced3", e: "#fff" },
  pow: { emblem: "pow", a: RED, b: GOLD },
} satisfies Record<string, Style>;

type StyleId = keyof typeof STYLES;

/**
 * Whichever name comes first in the title wins, so "Spider-Man vs. Hulk" is a
 * Spider-Man product. The ones starting with ^.* beat a name before them.
 */
const STYLE_WORDS: [RegExp, StyleId][] = [
  [/^.*(miles|into the spider|across the spider)/i, "miles"],
  [/^.*spider-(man 2099|punk)/i, "future"],
  [/^.*noir/i, "noir"],
  [/^.*birth of venom/i, "venom"],
  [/^.*(stacys|goblin)/i, "goblin"],
  [/^.*peni parker/i, "gwen"],
  [/^.*kang dynasty/i, "time"],
  [/^.*future past/i, "time"],
  [/^.*ultron/i, "robot"],
  [/^.*captain america: winter/i, "bucky"],
  [/^.*brave new world/i, "falcon"],
  [/^.*(galactus|full circle)/i, "cosmic"],
  [/^.*(vs\. x-men|second coming|inferno)/i, "phoenix"],
  [/^.*of swords/i, "blade"],
  [/^.*marauders/i, "pirate"],
  [/^.*demon bear/i, "hunter"],
  [/^.*house of x/i, "krakoa"],
  [/^.*god loves/i, "magneto"],
  [/spider-(gwen|woman)/i, "gwen"],
  [/venom|king in black/i, "venom"],
  [/(maximum |absolute )?carnage/i, "carnage"],
  [/kraven|look and find/i, "hunter"],
  [/black cat/i, "cat"],
  [/spider|spidey|daily bugle|clone saga|peni parker|silk|prison transport/i, "spider"],
  [/hulkbuster|iron man|arc reactor|armor wars/i, "iron"],
  [/infamous iron/i, "doom"],
  [/war machine/i, "war"],
  [/captain america|civil war|secret empire|man out of time/i, "cap"],
  [/stormbreaker/i, "axe"],
  [/thor(?!ough)|beta ray|fear itself/i, "thor"],
  [/she-hulk/i, "shehulk"],
  [/hulk/i, "hulk"],
  [/yelena|thunderbolts/i, "yelena"],
  [/black widow/i, "widow"],
  [/hawkeye/i, "hawkeye"],
  [/doomsday|doom|secret wars|time runs out|everything dies|triumph/i, "doom"],
  [/doctor strange|strange sling|sanctum|agamotto|multiverse of madness/i, "strange"],
  [/scarlet witch|house of m|wandavision|disassembled/i, "wanda"],
  [/vision/i, "vision"],
  [/black panther|wakanda/i, "panther"],
  [/winter soldier/i, "bucky"],
  [/sam wilson|falcon|brave new world|shield helicarrier|s\.h\.i\.e\.l\.d|quinjet/i, "falcon"],
  [/loki/i, "loki"],
  [/tva|tempad|kang|avengers forever|1602|advent|calendar|clocks/i, "time"],
  [/thanos|infinity|tesseract/i, "thanos"],
  [/deadpool|dogpool/i, "deadpool"],
  [/wolverine|old man logan|^logan|x-23|weapon x/i, "wolverine"],
  [/fantastic four/i, "four"],
  [/silver surfer/i, "surfer"],
  [/cyclops/i, "cyclops"],
  [/phoenix/i, "phoenix"],
  [/storm(?!breaker)/i, "storm"],
  [/rogue/i, "rogue"],
  [/gambit|trading card|playing card|poker/i, "gambit"],
  [/magneto/i, "magneto"],
  [/star-lord|guardians|milano/i, "starlord"],
  [/groot/i, "groot"],
  [/rocket/i, "rocket"],
  [/x-(men|force|factor|jet|mansion|cutioner)|mutant|apocalypse|messiah|cable/i, "xmen"],
  [/ant-man|little guy/i, "ant"],
  [/captain marvel|the marvels\b/i, "carol"],
  [/ms\. marvel/i, "kamala"],
  [/daredevil/i, "daredevil"],
  [/punisher/i, "punisher"],
  [/moon knight/i, "moon"],
  [/ghost rider/i, "rider"],
  [/blade/i, "blade"],
  [/dracula|werewolf|midnight sons/i, "bat"],
  [/sentry|eternals/i, "sun"],
  [/shang-chi|marvel rings/i, "rings"],
  [/agatha/i, "witch"],
  [/squirrel/i, "squirrel"],
  [/iron fist/i, "ironfist"],
  [/luke cage|power man/i, "cage"],
  [/jessica jones/i, "detective"],
  [/elektra/i, "elektra"],
  [/nova|annihilation|cosmic/i, "cosmic"],
  [/secret invasion|kree|inhumans|black bolt/i, "alien"],
  [/zombies/i, "zombie"],
  [/avengers|ultimates|siege|infinity saga/i, "avengers"],
];

function styleIn(text: string): StyleId | undefined {
  let best: StyleId | undefined;
  let at = Infinity;
  for (const [word, id] of STYLE_WORDS) {
    const i = text.search(word);
    if (i !== -1 && i < at) {
      best = id;
      at = i;
    }
  }
  return best;
}

/** Comics without a hero in the title take their shelf's emblem */
const SHELF_STYLE: Partial<Record<ShopCategoryId, StyleId>> = {
  doomsday: "doom",
  avengers: "avengers",
  "spider-man": "spider",
  "x-men": "xmen",
  cosmic: "cosmic",
  street: "bat",
};

/** "Marvel mugs" could show anyone, so the heroes take turns */
const TURNS: StyleId[] = [
  "spider", "iron", "cap", "pow", "thor", "hulk", "panther", "wolverine", "deadpool", "avengers", "venom", "carol", "groot", "loki", "strange",
];

/** First match wins */
const OBJECT_WORDS: [RegExp, ObjectId][] = [
  // Collector supplies, before the products they hold
  [/bags and boards|sleeves/i, "cards"],
  [/storage boxes/i, "box"],
  [/pop protectors|display cases/i, "display"],
  [/display frames|comic frames/i, "poster"],
  [/shelves/i, "shelf"],
  [/figure stands|book stands/i, "stand"],
  [/light kits/i, "bulb"],
  [/binders/i, "notebook"],
  // Named kinds of product
  [/advent calendar/i, "advent"],
  [/calendar/i, "calendar"],
  [/^lego.*(tower|bugle|sanctorum|mansion|hall of)/i, "tower"],
  [/^lego.*(jet|milano|helicarrier)/i, "jet"],
  [/^lego.*bust/i, "statue"],
  [/^lego.*(shield|hammer|gauntlet)/i, "prop"],
  [/^lego.*mask/i, "helmet"],
  [/^lego.*(chase|motorcycle|ghost rider)/i, "car"],
  [/^lego.*(figure|groot$)/i, "minibuild"],
  [/^lego(?! marvel('s| super))/i, "brick"],
  [/squishmallows|plush|cosbi|baby groot toys/i, "plush"],
  [/hot wheels|car accessories/i, "car"],
  [/remote control/i, "robotcar"],
  [/pop!/i, "pop"],
  [/hot toys|statues?|gallery|kotobukiya|iron studios/i, "statue"],
  [/legends|figuarts|mafex|select figures|figures/i, "figure"],
  [/helmet|talking head|kids' mask/i, "helmet"],
  [/mask/i, "mask"],
  [/pet costumes/i, "dog"],
  [/costumes/i, "costume"],
  [/kids' shield|kids' hammer|smash fists/i, "prop"],
  [/web shooters|nerf/i, "blaster"],
  [/walkie/i, "walkie"],
  [/tents/i, "tent"],
  [/art sets|pens/i, "pencils"],
  [/kids' puzzles|jigsaw/i, "puzzle"],
  [/bedding/i, "bed"],
  [/friends toys/i, "toy"],
  [/party supplies/i, "balloons"],
  [/cake/i, "cake"],
  [/wrapping/i, "gift"],
  [/ornaments/i, "ornament"],
  [/stockings/i, "stocking"],
  [/vinyl/i, "vinyl"],
  [/hoodie|jacket/i, "hoodie"],
  [/sweater/i, "sweater"],
  [/pyjamas/i, "pyjamas"],
  [/boxer/i, "shorts"],
  [/socks/i, "socks"],
  [/caps$/i, "cap"],
  [/beanies/i, "beanie"],
  [/slippers|shoes/i, "shoe"],
  [/t-shirts|gym wear/i, "tshirt"],
  [/backpack|loungefly/i, "backpack"],
  [/wallet/i, "wallet"],
  [/keychain|lanyard/i, "keychain"],
  [/watches/i, "watch"],
  [/necklace|charms/i, "necklace"],
  [/rings$/i, "ring"],
  [/cufflinks|pins/i, "badge"],
  [/ties$/i, "tie"],
  [/sunglasses/i, "glasses"],
  [/phone (cases|grips)/i, "phone"],
  [/headphones/i, "headphones"],
  [/speakers/i, "speaker"],
  [/suitcases/i, "suitcase"],
  [/laptop/i, "notebook"],
  [/umbrella/i, "umbrella"],
  [/neon/i, "neon"],
  [/poster|canvas|decals|metal signs/i, "poster"],
  [/mugs/i, "mug"],
  [/bottles/i, "bottle"],
  [/drinking glasses/i, "glass"],
  [/lunch/i, "lunchbox"],
  [/waffle/i, "plate"],
  [/kitchen/i, "apron"],
  [/lamp/i, "lamp"],
  [/cushions/i, "pillow"],
  [/blanket|towels/i, "blanket"],
  [/doormats|mouse pads/i, "mat"],
  [/clocks/i, "clock"],
  [/bookends/i, "bookends"],
  [/bookmarks/i, "bookmark"],
  [/piggy/i, "piggy"],
  [/chess/i, "chess"],
  [/magic:|cards|uno|hero packs|heroclix/i, "cards"],
  [/role-playing/i, "book"],
];

const SHELF_OBJECT: Record<ShopCategoryId, ObjectId> = {
  doomsday: "comic",
  avengers: "comic",
  "spider-man": "comic",
  "x-men": "comic",
  cosmic: "comic",
  street: "comic",
  omnibus: "omnibus",
  young: "book",
  lego: "brick",
  legends: "figure",
  funko: "pop",
  props: "prop",
  tabletop: "boardgame",
  "video-games": "game",
  movies: "bluray",
  books: "book",
  clothing: "tshirt",
  accessories: "backpack",
  home: "poster",
  collecting: "box",
  kids: "toy",
  costumes: "costume",
};

/** These shelves hold one kind of thing, whatever the title says ("Iron Man helmet" aside) */
const ONE_KIND = new Set<ShopCategoryId>([
  "avengers", "spider-man", "x-men", "cosmic", "street", "omnibus", "young", "books", "legends",
]);

/** Flat things that look just as right with their two colours the other way round */
const SWAPS = new Set<ObjectId>([
  "comic", "omnibus", "book", "brick", "poster", "bluray", "game", "boardgame", "tower", "cards",
]);

const LOOKS = new Map<ShopProduct, ProductLook>();
/** How often each picture has been used, so repeats can differ */
const used = new Map<string, number>();
for (const category of SHOP_CATEGORIES) {
  category.products.forEach((product, i) => {
    const { title, query } = product;
    const object =
      (!ONE_KIND.has(category.id) && OBJECT_WORDS.find(([word]) => word.test(title))?.[1]) ||
      SHELF_OBJECT[category.id];
    // "Avengers" is in many searches only to keep them on topic, so there the heroes take turns
    const searched = styleIn(query.replace(/avengers/gi, ""));
    const style = styleIn(title) ?? SHELF_STYLE[category.id] ?? searched ?? TURNS[i % TURNS.length];

    const key = `${object} ${style}`;
    const n = used.get(key) ?? 0;
    used.set(key, n + 1);
    const look: ProductLook = { object, variant: n % 3, ...STYLES[style] };
    if (n % 2 && SWAPS.has(object)) {
      const { a, b, solo } = look;
      Object.assign(look, { a: b, b: a, e: solo ?? a });
    }
    LOOKS.set(product, look);
  });
}

export function productLook(product: ShopProduct): ProductLook {
  return LOOKS.get(product)!;
}
