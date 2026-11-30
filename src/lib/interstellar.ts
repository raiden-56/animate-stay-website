const U = "https://images.unsplash.com/photo-";

export const PLANET_IMG = `${U}1630839437035-dac17da580d0?w=1800&q=80`;

export type Partner = {
  name: string;
  rating: number;
  date: string;
  /** Wordmark styling, so each partner reads like its own logo. */
  mark: string;
};

export const PARTNERS: Partner[] = [
  {
    name: "NASA",
    rating: 4.5,
    date: "November 2689",
    mark: "font-black italic tracking-[-0.04em] text-[1.35rem]",
  },
  {
    name: "SPACEX",
    rating: 4.5,
    date: "April 2702",
    mark: "font-semibold tracking-[0.18em] text-[1.05rem]",
  },
  {
    name: "Orbital",
    rating: 4.5,
    date: "February 2697",
    mark: "font-bold italic tracking-tight text-[1.3rem] [font-family:Georgia,serif]",
  },
  {
    name: "GALACTIC",
    rating: 4.5,
    date: "December 2701",
    mark: "font-medium tracking-[0.08em] text-[1.1rem]",
  },
];

export type Feature = {
  eyebrow: string;
  title: string;
  img: string;
  alt: string;
  /** Spans both columns on desktop. */
  wide?: boolean;
  /** object-position for the photo, to keep the subject in frame. */
  focus?: string;
};

export const FEATURES: Feature[] = [
  {
    eyebrow: "Variety of Destinations",
    title: "The Universe is Your Oyster",
    img: `${U}1614728894747-a83421e2b9c9?w=1400&q=80`,
    alt: "The dusty orange disc of Mars against black space",
  },
  {
    eyebrow: "Powerful Shuttles",
    title: "The Most Advanced Shuttles in the Universe",
    img: `${U}1517976487492-5750f3195933?w=1400&q=80`,
    alt: "A heavy-lift rocket clearing the tower on a column of fire",
  },
  {
    eyebrow: "Loyalty Program",
    title: "Exclusive Benefits for Our Loyal Customers",
    img: `${U}1446776811953-b23d57bd21aa?w=1400&q=80`,
    alt: "A space station module drifting above the clouds of Earth",
  },
  {
    eyebrow: "Facilities",
    title: "State-of-the-art Equipments",
    img: `${U}1457364559154-aa2644600ebb?w=1400&q=80`,
    alt: "Launch towers wrapped in exhaust clouds at ignition",
  },
  {
    eyebrow: "Comprehensive Insurance",
    title: "Travel to the Stars with Peace of Mind",
    img: `${U}1541873676-a18131494184?w=2000&q=80`,
    alt: "An astronaut in a white suit standing on the lunar surface",
    wide: true,
    focus: "center 30%",
  },
];
