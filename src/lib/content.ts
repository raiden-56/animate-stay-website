const U = "https://images.unsplash.com/photo-";
const Q = "?auto=format&fit=crop&q=80&w=1600";
const img = (id: string) => `${U}${id}${Q}`;

export const HERO_IMG = img("1470071459604-3b5ec3a7fe05");

export const TICKER = [
  "Six rooms",
  "2,140 m above the sea",
  "Wood-fired mornings",
  "No television",
  "Valley-facing verandah",
  "Home-grown kitchen",
];

export const STATS = [
  { value: 9, suffix: "", decimals: 0, label: "Years keeping the fire lit" },
  { value: 6, suffix: "", decimals: 0, label: "Rooms, never a seventh" },
  { value: 4.9, suffix: "", decimals: 1, label: "Average guest rating" },
  { value: 72, suffix: "%", decimals: 0, label: "Guests who come back" },
];

export const STAYS = [
  {
    no: "01",
    name: "The Cedar Room",
    blurb:
      "Corner room on the first floor, two windows meeting at the valley. Wakes up first and holds the light the longest.",
    specs: ["2 guests", "34 sq m", "Valley-facing", "Wood stove"],
    price: "7,400",
    image: img("1505693416388-ac5ce068fe85"),
  },
  {
    no: "02",
    name: "The Long Verandah",
    blurb:
      "A suite that opens straight onto the shared verandah. Best for anyone who intends to read outside all day.",
    specs: ["3 guests", "48 sq m", "Private deck", "Claw-foot tub"],
    price: "11,200",
    image: img("1596394516093-501ba68a0ba6"),
  },
  {
    no: "03",
    name: "The Attic",
    blurb:
      "Under the eaves, low beams, one skylight pointed at the north sky. The room people ask for by name.",
    specs: ["2 guests", "28 sq m", "Skylight", "Reading nook"],
    price: "6,100",
    image: img("1615874959474-d609969a20ed"),
  },
  {
    no: "04",
    name: "The Orchard Cottage",
    blurb:
      "Standalone stone cottage past the plum trees. Its own kitchen, its own fire, nobody walking past your window.",
    specs: ["4 guests", "72 sq m", "Full kitchen", "Outdoor bath"],
    price: "16,800",
    image: img("1587061949409-02df41d5e562"),
  },
];

export const EXPERIENCES = [
  {
    no: "01",
    title: "Forest Walks",
    copy: "Guided at six, unguided whenever. Oak, rhododendron and a ridge that clears above the cloud.",
    tags: ["Daily", "Free", "All levels"],
    image: img("1441974231531-c6227db76b6e"),
  },
  {
    no: "02",
    title: "The Kitchen Table",
    copy: "One menu, cooked from the garden and whatever the valley sent up that morning. Eaten together.",
    tags: ["Breakfast", "Supper", "Vegetarian first"],
    image: img("1414235077428-338989a2e8c0"),
  },
  {
    no: "03",
    title: "Slow Mornings",
    copy: "Coffee on the verandah before the mist burns off. No schedule attached to it.",
    tags: ["Every day", "Included"],
    image: img("1445116572660-236099ec97a0"),
  },
  {
    no: "04",
    title: "Fire and Stories",
    copy: "The courtyard fire is lit at dusk between October and March. Chairs are pulled up without asking.",
    tags: ["Seasonal", "Evenings"],
    image: img("1475483768296-6163e08872a1"),
  },
  {
    no: "05",
    title: "Dark Sky Nights",
    copy: "We kill the outdoor lights at ten. On a clear new moon you can read the Milky Way from the lawn.",
    tags: ["Clear nights", "Telescope"],
    image: img("1444080748397-f442aa95c3e5"),
  },
  {
    no: "06",
    title: "Stillness Room",
    copy: "A bare room with cushions, a window and nothing else. Yoga at seven if enough people want it.",
    tags: ["Optional", "Mornings"],
    image: img("1506126613408-eca07ce68773"),
  },
];

export const GALLERY = [
  img("1476231682828-37e571bc172f"),
  img("1470770903676-69b98201ea1c"),
  img("1432405972618-c60b0225b8f9"),
  img("1447752875215-b2761acb3c5d"),
  img("1465146344425-f00d5f5c8f07"),
  img("1510798831971-661eb04b3739"),
  img("1418065460487-3e41a6c84dc5"),
];

export const PROCESS = [
  {
    no: "01",
    title: "Write to us",
    copy: "Tell us when, how many, and roughly what you are hoping the week feels like. A person replies, usually the same day.",
  },
  {
    no: "02",
    title: "We hold the room",
    copy: "We block the dates for 48 hours while you decide. No card needed to think about it.",
  },
  {
    no: "03",
    title: "Confirm with a third",
    copy: "Thirty percent holds the booking. The rest is settled at the house when you leave.",
  },
  {
    no: "04",
    title: "Come up the hill",
    copy: "We send directions, a weather note and what to pack. Someone meets you at the gate.",
  },
];

export const TARIFF = [
  {
    name: "Weeknight",
    price: "6,100",
    unit: "per night",
    note: "Sunday to Thursday",
    features: [
      "Room for two",
      "Breakfast at the kitchen table",
      "Forest walk at six",
      "Verandah, library, fire",
    ],
    featured: false,
  },
  {
    name: "The Long Stay",
    price: "32,000",
    unit: "seven nights",
    note: "Our favourite way to be here",
    features: [
      "Any room, seven nights",
      "All meals, all week",
      "One guided ridge hike",
      "Laundry and airport pickup",
      "Late checkout on the last day",
    ],
    featured: true,
  },
  {
    name: "Whole House",
    price: "54,000",
    unit: "per night",
    note: "Six rooms, twelve guests",
    features: [
      "Exclusive use of the house",
      "Menu planned with you",
      "Courtyard fire every evening",
      "Staff on hand, out of sight",
    ],
    featured: false,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "We came for three nights and left on the sixth. Nobody at Emberwood ever made us feel like we were being processed.",
    name: "Ananya Rao",
    role: "Returned four times",
    image: img("1494790108377-be9c29b29330"),
  },
  {
    quote:
      "The attic room, rain on the skylight, and a kitchen that fed us without a menu. I have not slept like that in years.",
    name: "Marcus Hale",
    role: "Stayed nine nights",
    image: img("1507003211169-0a1dd7228f2d"),
  },
  {
    quote:
      "It is run like a home, not a hotel. That difference is the entire point and they have not lost it in nine years.",
    name: "Priya Menon",
    role: "Whole-house booking",
    image: img("1438761681033-6461ffad8d80"),
  },
];

export const FAQS = [
  {
    q: "How do we actually get there?",
    a: "Fly or train to the valley town, then it is a 90-minute climb by road. We arrange the car for 2,800 rupees each way, or send directions if you are driving yourself. The last four kilometres are unpaved but fine in any car.",
  },
  {
    q: "Is there network and wifi?",
    a: "Wifi reaches the main house and the verandah, and it is good enough to work on. Mobile signal is patchy by design of the terrain, not by ours. Most guests stop checking after the second day.",
  },
  {
    q: "Can we bring children?",
    a: "Yes, and they usually do better here than adults. The orchard cottage suits families best. We do not keep cots, so tell us ages and we will sort the bedding.",
  },
  {
    q: "What about food restrictions?",
    a: "The kitchen is vegetarian first, with fish and chicken on request. Tell us about allergies when you book rather than when you arrive, and the cook will plan around them properly.",
  },
  {
    q: "When is the best time to come?",
    a: "March to May for clear ridgelines and flowering oak. October to December for cold nights, the courtyard fire and the best star cover. July and August are monsoon, which some people come specifically for.",
  },
  {
    q: "Do you take pets?",
    a: "Well-behaved dogs are welcome in the orchard cottage. There is a house cat who was here first and will not be negotiating.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Full refund up to 14 days before arrival, half up to 7 days. After that we hold the credit for a year, because weather and life both happen.",
  },
];

export const JOURNAL = [
  {
    date: "Sep 2026",
    title: "The nine-year-old plum tree finally fruited",
    cat: "Orchard",
    image: img("1465146344425-f00d5f5c8f07"),
  },
  {
    date: "Jul 2026",
    title: "What monsoon actually sounds like up here",
    cat: "Season",
    image: img("1476231682828-37e571bc172f"),
  },
  {
    date: "May 2026",
    title: "We rebuilt the verandah from one fallen cedar",
    cat: "The House",
    image: img("1533107862482-0e6974b06ec4"),
  },
];
