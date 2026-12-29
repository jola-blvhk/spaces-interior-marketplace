import { Review } from "@/app/types/reviewTypes";
import { Product } from "./allProducts";

// MOCK DATA: these reviews and people are made up for the demo. Set this to
// false (or delete this file) before real customers use the shop.
export const SHOW_MOCK_REVIEWS = true;

type Line = [title: string, text: string];
type Lines = { 5: Line[]; 4: Line[]; 3: Line[] };

const groups: { kinds: string[]; lines: Lines }[] = [
  {
    kinds: ["sofa", "sectional", "loveseat", "armchair", "recliner", "beanbag", "office chair", "bar stool", "dining chair", "stool", "ottoman"],
    lines: {
      5: [
        ["So comfortable", "I sat here for most of the weekend and my back has no complaints."],
        ["Looks even better at home", "The colour is true to the photo and it lifted the whole room."],
        ["Solid and well made", "No creaks or wobbles. It feels like it will last for years."],
        ["Everyone wants this seat", "Visitors head straight for it. We may need a second one."],
        ["Exactly what I hoped for", "Great shape, neat stitching and just the right firmness."],
      ],
      4: [
        ["Very happy with it", "Comfortable and good looking. It was a little firm for the first week, then it softened."],
        ["Lovely, but measure first", "Beautiful piece. It is slightly bigger than I pictured, so check your space."],
        ["Great value", "Feels more expensive than it was. I only wish there were more colours."],
        ["Nice finish", "Sturdy and easy to wipe down. Putting it together took a bit of patience."],
      ],
      3: [
        ["Good, not perfect", "Looks great, but I would like a bit more padding."],
        ["Decent for the price", "Comfortable enough for short sits. The colour is slightly darker in person."],
      ],
    },
  },
  {
    kinds: ["desk", "bookcase", "filing cabinet", "dining table", "sideboard", "nightstand", "dresser", "shelf", "storage", "bed", "headboard"],
    lines: {
      5: [
        ["Beautiful piece", "The finish is lovely and it feels really sturdy. Worth every naira."],
        ["Transformed the room", "It fits perfectly and makes everything look more put together."],
        ["Easy to put together", "Clear instructions and all the parts were there. Done in under an hour."],
        ["Better than expected", "I was nervous about buying furniture online, but the quality surprised me."],
        ["Strong and stylish", "We use it every day and it still looks brand new."],
      ],
      4: [
        ["Really pleased", "Looks just like the photo. One screw was fiddly, but it is rock solid now."],
        ["Great quality", "Well made and heavy, so have someone help you move it."],
        ["Good buy", "Lovely finish. I would have liked felt pads for the floor in the box."],
        ["Smart and practical", "Does the job and looks good. The shade is a touch lighter than I expected."],
      ],
      3: [
        ["Nice, but takes time", "Good once it was up, though putting it together took me most of the evening."],
        ["It is okay", "Looks smart from the front. The back panel is a bit thin."],
      ],
    },
  },
  {
    kinds: ["rug", "cushion", "sheets", "duvet", "pillow", "towels", "bath mat", "basket"],
    lines: {
      5: [
        ["Wonderfully soft", "Feels lovely to touch and has held up well to regular use."],
        ["Gorgeous colour", "Rich and true to the photo. It ties the whole room together."],
        ["Washes well", "Still looks new after several washes. No fading so far."],
        ["Feels like a hotel", "Such a simple change, but it makes home feel special."],
        ["Bought a second", "I liked the first so much that I ordered another for my sister."],
      ],
      4: [
        ["Lovely quality", "Soft and well finished. It shed a little at first, then stopped."],
        ["Very nice", "Good weight and a pretty finish. Delivery took a day longer than planned."],
        ["Happy with this", "Looks great. The size came up slightly smaller than I imagined."],
        ["Good value", "Comfortable and nicely made. I hope more colours are coming."],
      ],
      3: [
        ["Pretty, but thinner than expected", "The design is lovely. I just wanted something a little thicker."],
        ["Fine for the price", "Looks good, but it creases easily."],
      ],
    },
  },
  {
    kinds: ["lamp", "desk lamp"],
    lines: {
      5: [
        ["Such a warm glow", "It makes evenings feel calm. I switch off the main light now."],
        ["A real statement", "Looks far more expensive than it was. Everyone asks about it."],
        ["Perfect size", "Just right for my corner and gives enough light to read by."],
        ["Well packed and beautiful", "Arrived without a scratch and looks exactly like the photo."],
      ],
      4: [
        ["Lovely light", "Soft and cosy. I would not use it as the only light in a big room."],
        ["Very pretty", "Great design and good weight. The cable could be a little longer."],
        ["Really nice", "Suits my room well. Slightly smaller than I pictured."],
      ],
      3: [
        ["Nice, but a bit dim", "Lovely to look at. I was hoping for more brightness."],
      ],
    },
  },
  {
    kinds: ["pan", "dutch oven", "plates", "glassware", "cutlery", "jar"],
    lines: {
      5: [
        ["Used every single day", "Good weight, easy to clean and still looks new."],
        ["Dinner feels special now", "Even plain rice looks fancy. I love having these out on the table."],
        ["Excellent quality", "Nothing flimsy here. You can tell it was made with care."],
        ["Perfect gift", "I gave this to newlyweds and they were delighted."],
        ["Great in a busy kitchen", "Survives my children and the washing up, which says a lot."],
      ],
      4: [
        ["Very good", "Well made and nice to use. A little heavier than I am used to."],
        ["Lovely to use", "Looks smart and cleans up fast. The packaging was a bit much."],
        ["Solid choice", "Good quality for the price. I would like a few extra pieces in the set."],
      ],
      3: [
        ["Does the job", "Works well, but it marks easily if you do not dry it straight away."],
        ["Alright", "Nice design. I expected it to be slightly larger."],
      ],
    },
  },
  {
    kinds: ["mirror", "vase", "planter", "wall art", "clock", "ornament", "candle", "bath"],
    lines: {
      5: [
        ["The finishing touch", "My room finally looks complete. So happy with this."],
        ["Even prettier in person", "The photo does not do it justice. Lovely detail."],
        ["Compliments every time", "Guests always notice it and ask where I found it."],
        ["Arrived safely", "Very well wrapped, not a mark on it, and it looks beautiful."],
      ],
      4: [
        ["Lovely piece", "Looks great at home. A little lighter than I expected, but well made."],
        ["Really like it", "Nice detail and good quality. Check the measurements before you order."],
        ["Great accent", "Adds character to a plain corner. The colour is slightly softer in daylight."],
      ],
      3: [
        ["Nice, but small", "Pretty design. I should have checked the size more carefully."],
      ],
    },
  },
  {
    // Anything not listed above: taps, rails, holders, bins and organisers.
    kinds: [],
    lines: {
      5: [
        ["Simple and well made", "Feels sturdy and looks smart. It does exactly what I needed."],
        ["Great upgrade", "A small change that makes the room feel new."],
        ["Easy to set up", "Took me a few minutes and has been perfect since."],
        ["Still like new", "Months of daily use and no marks or loose parts."],
      ],
      4: [
        ["Good quality", "Nice finish and feels solid. The instructions could be clearer."],
        ["Happy customer", "Looks good and works well. It shows fingerprints a little."],
        ["Would buy again", "Neat design at a fair price. Delivery was quick too."],
      ],
      3: [
        ["Works fine", "Does what it should, though it feels a bit lighter than I expected."],
      ],
    },
  },
];

// Close-ups for one review of each of these products, by product id.
const reviewPhotos: Record<string, string> = {
  "1": "velvet-sofa",
  "2": "botanical-cushion",
  "5": "fringed-rug",
  "8": "lounge-chair",
  "9": "topiary-tree",
  "11": "shell-chair",
  "13": "globe-lamp",
  "14": "ladder-shelf",
  "15": "cactus-planters",
  "16": "bathtub",
  "20": "cushion-sofa",
  "22": "lagos-linen-three-seater",
  "33": "navy-loop-bath-rug",
  "34": "forest-green-corner-sofa",
  "37": "walnut-drawer-nightstand",
  "40": "cognac-leather-loveseat",
  "41": "leather-cushion",
  "43": "rustic-seven-drawer-dresser",
  "53": "brushed-stone-vase",
  "55": "navy-pinch-pleat-set",
  "65": "quatrefoil-wool-rug",
  "66": "slatted-walnut-sideboard",
  "78": "teal-cast-iron-pot",
  "79": "seaside-stripe-duvet-set",
  "83": "striped-leather-trim-cushion",
  "84": "mustard-dining-chair",
  "85": "tall-oak-chest",
  "88": "dark-leather-corner-sofa",
  "90": "faceted-dining-table",
  "91": "plum-flat-sheet",
  "94": "navy-track-loveseat",
  "97": "tufted-linen-look-bed",
  "99": "chenille-bath-mat",
  "106": "round-storage-ottoman",
  "107": "ocean-glaze-vase",
  "117": "sage-towel-set",
  "118": "flared-arm-sofa",
  "129": "grey-towel-set",
  "132": "weathered-sideboard",
  "133": "seafoam-sateen-duvet-set",
  "135": "sunny-bath-mat",
  "139": "teal-velvet-bed",
  "142": "swivel-lounge-chair",
  "145": "open-bedside-table",
  "159": "cocoa-bath-towels",
  "163": "camel-knit-throw",
  "170": "honey-folding-bookcase",
  "178": "navy-velvet-corner-sofa",
  "180": "cast-iron-camp-pot",
  "183": "slate-towel-bundle",
  "184": "olive-weave-loveseat",
  "187": "floating-drawer-nightstand",
  "190": "chaise-end-sofa",
  "193": "aqua-scroll-comforter",
  "199": "grey-velvet-bed",
  "202": "tufted-blue-sofa-bed",
  "208": "saddle-swivel-chair",
  "209": "black-lattice-rug",
  "211": "louvred-cherry-dresser",
  "213": "crimson-towel-set",
  "215": "milk-churn-planter",
  "222": "blue-shell-dining-chair",
  "226": "drum-storage-stool",
  "227": "teal-floral-cushion",
  "232": "sage-u-shape-sectional",
  "237": "mustard-two-seat-bench",
  "241": "banded-grey-bath-mat",
  "246": "navy-towel-set",
  "247": "cherry-red-sofa",
  "256": "teal-geometric-cushion",
  "257": "damask-quilt-set",
  "259": "aqua-medallion-rug",
  "264": "mudcloth-lumbar-cushion",
};

const names = [
  "Amaka O.", "Tunde A.", "Zainab M.", "Chidi E.", "Funke B.", "Ibrahim S.",
  "Ngozi U.", "Seyi K.", "Halima Y.", "Emeka N.", "Bisi L.", "David O.",
  "Kemi F.", "Uche I.", "Aisha B.", "Femi D.", "Grace T.", "Musa H.",
  "Yetunde R.", "Kelechi A.", "Tomi W.", "Sade J.", "Obinna C.", "Rita E.",
];

const NEWEST = Date.UTC(2026, 11, 20);
const DAY = 24 * 60 * 60 * 1000;

// Same product, same reviews: a small random generator seeded by the id.
const randomFrom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const cache = new Map<string, Review[]>();

export const getMockReviews = (product: Product): Review[] => {
  if (!SHOW_MOCK_REVIEWS) return [];
  const cached = cache.get(product.id);
  if (cached) return cached;

  const random = randomFrom(Number(product.id) * 7919);
  const take = <T,>(items: T[]) =>
    items.splice(Math.floor(random() * items.length), 1)[0];

  const { lines } =
    groups.find(({ kinds }) => kinds.includes(product.kind)) ??
    groups[groups.length - 1];
  const unused = { 5: [...lines[5]], 4: [...lines[4]], 3: [...lines[3]] };
  const unusedNames = [...names];
  // About one product in eight has no reviews yet.
  const count = random() < 0.12 ? 0 : 2 + Math.floor(random() * 6);

  const reviews: Review[] = [];
  for (let i = 0; i < count; i++) {
    const roll = random();
    const wanted = roll < 0.58 ? 5 : roll < 0.9 ? 4 : 3;
    const rating = ([wanted, 5, 4, 3] as const).find(
      (stars) => unused[stars].length > 0
    );
    if (!rating) break;
    const [title, text] = take(unused[rating]);
    reviews.push({
      id: `mock-${product.id}-${i}`,
      productId: product.id,
      name: take(unusedNames),
      rating,
      title,
      text,
      date: new Date(NEWEST - Math.floor(random() * 240) * DAY).toISOString(),
    });
  }
  reviews.sort((a, b) => b.date.localeCompare(a.date));

  // Give the photo to a happy customer rather than always the newest review.
  const photo = reviewPhotos[product.id];
  const happiest =
    reviews.find(({ rating }) => rating === 5) ??
    reviews.find(({ rating }) => rating === 4);
  if (photo && happiest) happiest.photo = `/assets/reviews/${photo}.webp`;

  cache.set(product.id, reviews);
  return reviews;
};
