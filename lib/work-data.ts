/** Real projects from the studio's public code. Media lives in /public/work. */

export const liveSite = {
  name: "Deepak Collection",
  url: "https://deepakcollection93.vercel.app",
  host: "deepakcollection93.vercel.app",
  video: "/work/deepak-desktop.mp4",
  mobileVideo: "/work/deepak-mobile.mp4",
  chapters: [
    {
      label: "The shop",
      title: "A phone store in Fort, Mumbai",
      text: "Deepak Collection sells smartphones and accessories, and repairs what breaks. The counter needed a website with the same energy.",
    },
    {
      label: "The idea",
      title: "Scrolling became the demo",
      text: "One 3D phone carries the whole page. It turns, charges from 1% to 100% and opens up on the repair bench as the visitor scrolls.",
    },
    {
      label: "The result",
      title: "The same film in your pocket",
      text: "Phones get their own framing of every scene, with a call button always within reach. It is live right now, so try it yourself.",
    },
  ],
};

export interface AppScreen {
  image: string;
  title: string;
  text: string;
}

export interface AppStory {
  id: string;
  name: string;
  type: string;
  problem: string;
  build: string;
  tags: string[];
  glow: string;
  /** Wide screen: a recording, or a tall page that scrolls inside the frame. */
  wide?: { video?: string; page?: string; label: string };
  /** Phone recordings. */
  phones?: Array<{ video: string; label: string }>;
  /** The app's own onboarding screens. */
  screens?: { items: AppScreen[]; background: string; ink: string; accent: string };
}

export const appStories: AppStory[] = [
  {
    id: "campus-autopilot",
    name: "Campus Autopilot",
    type: "Web console + mobile app",
    problem: "Some classrooms sit empty while others overflow, and one broken room throws off the whole timetable.",
    build:
      "An admin console plans every room with a constraint solver and 14 AI agents. Students, faculty and parents see each change in one mobile app.",
    tags: ["Flutter app", "React console", "OR-Tools solver"],
    glow: "rgba(249,115,22,0.42)",
    wide: { video: "/work/campus-dash.mp4", label: "Campus Autopilot admin console" },
    phones: [
      { video: "/work/campus-student.mp4", label: "Campus Autopilot student app" },
      { video: "/work/campus-faculty.mp4", label: "Campus Autopilot faculty and parent app" },
    ],
  },
  {
    id: "saferoute-saheli",
    name: "SafeRoute Saheli",
    type: "Safety app + wearable",
    problem: "Getting home safely should never depend on luck, or on finding a phone in a bag at the wrong moment.",
    build:
      "A smart wearable raises an SOS by touch. The app plans the safer route and lets trusted guardians follow the journey live.",
    tags: ["Flutter app", "ESP32 wearable", "Live GPS"],
    glow: "rgba(56,130,246,0.45)",
    screens: {
      background: "#0b1026",
      ink: "#ffffff",
      accent: "#fb7185",
      items: [
        { image: "/work/saheli-iot.webp", title: "Your Safety, Always Connected", text: "Smart wearable sensors, touch SOS and motion analysis." },
        { image: "/work/saheli-route.webp", title: "Navigate Safest City Corridors", text: "Routes weighed by street light, CCTV and police proximity." },
        { image: "/work/saheli-guardian.webp", title: "Loved Ones Always Connected", text: "Live tracking and alerts for your trusted circle." },
        { image: "/work/saheli-sos.webp", title: "Immediate Help When You Need It", text: "Touch, triple clap or the hardware SOS button." },
      ],
    },
  },
  {
    id: "saarthi",
    name: "Saarthi",
    type: "Smart glasses + dashboard",
    problem: "Assistive technology for people with low vision often costs more than most families can spend.",
    build:
      "Smart glasses speak up when an obstacle is near, and a guardian dashboard shows every alert. The hardware is designed to stay under ₹3,000.",
    tags: ["IoT hardware", "Voice alerts", "Guardian dashboard"],
    glow: "rgba(217,70,239,0.4)",
    wide: { page: "/work/saarthi.webp", label: "Saarthi guardian dashboard" },
  },
  {
    id: "naturale",
    name: "Naturale",
    type: "Shopping app",
    problem: "Dry fruits and spices sell by weight, and most store apps only understand single items.",
    build:
      "Every product carries its own packs from 100g to 1kg, each with its own price and stock, in a calm app that lets the food do the talking.",
    tags: ["Flutter app", "React admin", "Weight-based catalog"],
    glow: "rgba(255,164,91,0.45)",
    screens: {
      background: "#f8e5d6",
      ink: "#292929",
      accent: "#ff812e",
      items: [
        { image: "/work/naturale-dryfruits.webp", title: "Dry Fruits Boost Health & Mind", text: "Premium dry fruits, selected for everyday health and vitality." },
        { image: "/work/naturale-spices.webp", title: "Authentic Flavours, Naturally", text: "Whole and blended spices for your kitchen." },
        { image: "/work/naturale-cereals.webp", title: "Healthy Choices, Delivered", text: "Cereals, golden millets, quinoa and superfoods." },
      ],
    },
  },
];
