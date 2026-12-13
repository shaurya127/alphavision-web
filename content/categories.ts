export type Category = {
  slug: string;
  name: string;
  live: boolean;
  blurb: string;
  examples: string[];
  image: string;
  description: string;
  whatToExpect: string[];
};

export const categories: Category[] = [
  {
    slug: "cards",
    name: "Trading cards",
    live: true,
    blurb: "Graded slabs, sealed boxes and singles, shown on camera.",
    examples: ["Graded slabs", "Sealed booster boxes", "Promo packs", "Holo rares"],
    image: "/images/cards-stack.jpg",
    description:
      "Live card shows on ZipGrab are where a host holds graded slabs, sealed boxes and singles up to the lens and sells each lot one at a time. You see the corners, the centering and the grade before you bid.",
    whatToExpect: [
      "Every slab is shown front and back before bidding opens.",
      "Sealed product is checked on camera; the seal is part of the video record.",
      "Every lot is sold one at a time, exactly as shown, nothing swapped.",
      "Graded cards ship in their case, inside a rigid sleeve, inside a box.",
    ],
  },
  {
    slug: "jewellery",
    name: "Jewellery",
    live: true,
    blurb: "Hallmarked gold and silver, weighed and shown on camera.",
    examples: ["Hallmarked gold", "Silver", "Gemstone pieces", "Antique and estate"],
    image: "/images/jewellery.jpg",
    description:
      "Jewellery shows put every piece on the scale and under the light before it sells. The hallmark, the weight and the stone are shown to the camera, and the packing video shows the same piece going into the box.",
    whatToExpect: [
      "Weight is shown on a scale in frame before bidding opens.",
      "Hallmarks and certificates are shown to the camera.",
      "Every piece's packing is recorded and sent to the buyer, and it ships insured.",
      "Returns are judged against the packing video, not an argument.",
    ],
  },
  {
    slug: "wellness",
    name: "Wellness",
    live: false,
    blurb: "Coming later.",
    examples: [],
    image: "/images/studio-wide.jpg",
    description: "",
    whatToExpect: [],
  },
  {
    slug: "clothing",
    name: "Clothing",
    live: false,
    blurb: "Coming later.",
    examples: [],
    image: "/images/studio-wide.jpg",
    description: "",
    whatToExpect: [],
  },
];

export const liveCategories = categories.filter((c) => c.live);
export const upcomingCategories = categories.filter((c) => !c.live);
