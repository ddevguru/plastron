import { projectPhotos } from "@/lib/photo";
import { tours, type RealProject } from "@/lib/projects";
import type { ServiceDefinition, ServiceItemDetail } from "@/lib/services-data";

/** How a service turns a product into the finished piece. Drawn by components/film/making.tsx. */
export type Craft =
  | "photo"
  | "design"
  | "video"
  | "model"
  | "ai"
  | "store"
  | "listing"
  | "interface"
  | "quick"
  | "web"
  | "app";

export interface Shot {
  /** Short name on the timeline. */
  chapter: string;
  title: string;
  text?: string;
  seconds: number;
  /** Footage: an .mp4 with a .webp poster of the same name. */
  clip?: string;
  /** Part of the footage to keep in view on narrow screens (object-position). */
  focus?: string;
  photo?: string;
  /** "problem": the picture before our work, drained of colour. */
  look?: "problem";
  /** The product stands right of the caption instead of behind it. */
  aside?: boolean;
  /** A wide studio picture with the product on its right half: shown full width. */
  studio?: boolean;
  /** Where to read more about this step. */
  link?: { href: string; label: string };
  /** A recording of a real website or app, drawn inside its device. */
  screen?: { id: string; n: number; project: RealProject };
  /** The making-of scene. photos[0] is the product itself. */
  making?: { craft: Craft; photos: string[]; name: string; studio?: boolean; backdrop?: string };
  /** Closing scene: finished products side by side. */
  wall?: string[];
  chips?: string[];
}

type Line = [chapter: string, title: string, text: string];

interface ServiceScript {
  craft: Craft;
  /** One line per clip in /public/films/<slug>-1..5.mp4: the opening, then four working steps. */
  lines: [Line, Line, Line, Line, Line];
  making: Line;
  /** `focus` of the opening clip. */
  focus?: string;
}

const scripts: Record<string, ServiceScript> = {
  "product-photography": {
    craft: "photo",
    lines: [
      ["The studio", "Every great listing starts in the studio", "You send us the product. We plan the shots, the angles and the mood."],
      ["Set", "We build a set for your product", "Backdrop, surface and props are chosen to match your category."],
      ["Focus", "We light it and find the focus", "Lenses and lights are tuned until every texture reads clearly."],
      ["Shoot", "We shoot every angle", "White-background masters first, then details and lifestyle frames."],
      ["Models", "We bring in models", "So shoppers can see how it looks and feels in real life."],
    ],
    making: ["Retouch", "Then we finish every frame", "From a dark set to a clean, marketplace-ready picture."],
  },
  "graphic-design": {
    craft: "design",
    lines: [
      ["The idea", "Every design starts as a rough line", "We listen to your brand story and put the first ideas on paper."],
      ["Plan", "We decide what matters most", "What should a shopper read first, second and third?"],
      ["Artwork", "We draw the artwork", "Illustration, type and layout come together on screen."],
      ["Colour", "We tune the colour", "Shades are matched so the brand looks the same everywhere."],
      ["Print", "We prepare it for print", "Bleed, dielines and proofs are checked before anything is printed."],
    ],
    making: ["Finish", "From line work to finished design", "The same piece, drawn, laid out and coloured."],
  },
  "product-videography": {
    craft: "video",
    lines: [
      ["Action", "Your product becomes the hero of a film", "We write a short story around the one thing buyers must remember."],
      ["Camera", "We set up the camera", "Every move is planned so the product always looks its best."],
      ["Set", "We light and shoot the scene", "Product and model shots are filmed on a controlled set."],
      ["Edit", "We cut the story", "The strongest seconds go first, so viewers stop scrolling."],
      ["Grade", "We grade the colour", "One look across the full film, the reel and the ad."],
    ],
    making: ["Finish", "From raw footage to final film", "Flat footage, then the edit, then the finished look."],
  },
  "a-plus-branding": {
    craft: "store",
    focus: "88% 50%",
    lines: [
      ["The shopper", "Shoppers decide in a few seconds", "A plain listing gets skipped. A clear story gets read."],
      ["Plan", "We plan the story of your page", "Which questions does a buyer have, and in which order?"],
      ["Design", "We design every module", "Banners, features and comparison charts in one brand look."],
      ["Mobile", "We make it easy to read on a phone", "Each module gets its own version for small screens."],
      ["Store", "We build your brand store", "All your products under one roof, easy to browse."],
    ],
    making: ["Build", "Watch a page come together", "Hero banner, story modules, then the comparison table."],
  },
  "3d-modeling": {
    craft: "model",
    lines: [
      ["The workshop", "We build your product in 3D", "From a CAD file, drawings or the product itself."],
      ["Measure", "We match every measurement", "Shape, thickness and joints are modelled to be accurate."],
      ["Light", "We place it in a digital studio", "Virtual lights and cameras can go where real ones cannot."],
      ["Inside", "We show what is inside", "Layers and parts open up to explain how it works."],
      ["Animate", "We bring it to life", "Spins, exploded views and loops for product pages and ads."],
    ],
    making: ["Render", "From wireframe to final render", "First the mesh, then the clay model, then real materials."],
  },
  "ai-imaging": {
    craft: "ai",
    lines: [
      ["The product", "It starts with one real photo", "Your actual product stays exactly as it is."],
      ["Protect", "We lock the product", "Shape, logo and label are protected before AI touches the scene."],
      ["Imagine", "We generate new worlds", "Many backgrounds and seasons are explored without a new shoot."],
      ["Refine", "We refine the best ones", "Our team picks, corrects and improves every scene."],
      ["Light", "We match light and shadow", "So the product truly looks like it was there."],
    ],
    making: ["Finish", "Watch a scene appear", "A rough idea becomes a sharp campaign picture."],
  },
  "ecommerce-management": {
    craft: "listing",
    lines: [
      ["The store", "You make the product. We run the store", "Catalog, ads, stock and account health in one team."],
      ["Listings", "We write and fix your listings", "Clear titles, the right category and clean variations."],
      ["Ads", "We manage your ads", "Budget moves to the searches that bring real buyers."],
      ["Reports", "We review the numbers with you", "You always know what is working and what comes next."],
      ["Delivery", "We keep products in stock", "So orders ship on time and rankings stay safe."],
    ],
    making: ["Result", "A listing, set up the right way", "Catalog first, then the page, then ads and stock."],
  },
  "ui-ux-design": {
    craft: "interface",
    lines: [
      ["The user", "We start with what users see", "Where do they look, where do they stop, why do they leave?"],
      ["Sketch", "We sketch the idea", "Quick drawings help us try many ideas early."],
      ["Flow", "We map every step", "From the first tap to the final payment, nothing extra."],
      ["Design", "We design the screens", "Buttons, colours and type become one design system."],
      ["Test", "We test it on real devices", "A clickable version is checked before any code is written."],
    ],
    making: ["Finish", "From wireframe to final screen", "Grey boxes first, then components, then the real design."],
  },
  "quick-commerce": {
    craft: "quick",
    lines: [
      ["The shelf", "Your product, ready for 10-minute delivery", "We take brands live on Blinkit, Zepto and Instamart."],
      ["Papers", "We get the listing approved", "Barcode, FSSAI, MRP and catalog details are checked for you."],
      ["Stock", "We plan the dark-store stock", "The right quantity in the right area before peak hours."],
      ["On the way", "The order goes out", "Shoppers find it fast because the photo is easy to read."],
      ["Delivered", "And it reaches the door", "We watch what sells and plan the next refill."],
    ],
    making: ["In the app", "From packshot to basket", "A clear photo, a clear tile, and one tap to add."],
  },
  "web-development": {
    craft: "web",
    lines: [
      ["The team", "We build websites that sell", "First we understand your products, customers and goals."],
      ["Build", "We write clean code", "Every page is built for your brand, piece by piece."],
      ["Connect", "We connect your tools", "Payments, stock and orders all talk to each other."],
      ["Host", "We put it on fast servers", "Your site stays quick, even on a busy sale day."],
      ["Care", "We keep it running", "Updates, checks and new features after launch too."],
    ],
    making: ["Launch", "From code to live page", "Watch a store page being built and going live."],
  },
  "app-development": {
    craft: "app",
    lines: [
      ["The app", "We put your brand in their pocket", "One team builds your app for iPhone and Android."],
      ["Use", "We plan around the thumb", "Every important action is one easy tap away."],
      ["Pay", "We make paying simple", "UPI, cards and wallets with a safe, short checkout."],
      ["Browse", "We test on real phones", "Speed, scrolling and small details are checked by hand."],
      ["Return", "We bring customers back", "Helpful notifications lead straight to the right product."],
    ],
    making: ["Launch", "From first screen to final app", "Screens, checkout, then the notification that brings them back."],
  },
};

/** What we do in this service and how we work: about 40 seconds. */
export function serviceFilm(service: ServiceDefinition): Shot[] {
  const { craft, lines, making, focus } = scripts[service.slug];
  const tour = tours[service.slug];
  if (tour) {
    const [chapter, title, text] = lines[0];
    return [
      { chapter, title, text, seconds: 4.5, clip: `/films/${service.slug}-1.mp4`, focus },
      ...tour.map(([name, heading, copy, item, n]) => ({
        chapter: name,
        title: heading,
        text: copy,
        seconds: 6,
        screen: { id: item.id, n, project: item.project },
        link: { href: `/services/${service.slug}/${item.id}`, label: item.title },
      })),
    ];
  }
  const lead = service.items[0];
  return [
    ...lines.map(([chapter, title, text], i) => ({
      chapter,
      title,
      text,
      seconds: 5,
      clip: `/films/${service.slug}-${i + 1}.mp4`,
      ...(i === 0 && { focus }),
      ...(chapter === "Models" && { clip: "/films/shoots/photography-models.mp4", focus: "66% 50%" }),
    })),
    {
      chapter: making[0],
      title: making[1],
      text: making[2],
      seconds: 7,
      making: { craft, name: lead.title, photos: [lead.image, ...projectPhotos(lead.id).gallery] },
    },
    {
      chapter: "The work",
      title: "And this is what you get",
      text: "Scroll down to open the sample products and see how each one was made.",
      seconds: 6,
      wall: service.items.slice(0, 3).map((item) => item.image),
    },
  ];
}

/** How one product was made, told with its own brief, photos and result. */
export function projectFilm(service: ServiceDefinition, item: ServiceItemDetail): Shot[] {
  const { project } = item;
  if (project) {
    return project.scenes.map(([chapter, title, text], i) => ({
      chapter,
      title,
      text,
      seconds: 6,
      screen: { id: item.id, n: i + 1, project },
    }));
  }
  const { gallery } = projectPhotos(item.id);
  const { craft } = scripts[service.slug];
  return [
    {
      chapter: "The product",
      title: item.title,
      text: item.description,
      seconds: 6,
      ...(withoutClip.has(item.id) ? { photo: gallery[0] } : { clip: `/films/p/${item.id}.mp4` }),
    },
    { chapter: "The problem", title: item.challenge, seconds: 6.5, photo: item.image, look: "problem", aside: true },
    {
      chapter: "How we solved it",
      title: item.solution,
      seconds: 7.5,
      making: { craft, name: item.title, photos: [item.image, ...gallery] },
    },
    ...item.details.slice(0, 3).map((detail, i) => ({
      chapter: `Step ${i + 1}`,
      title: detail,
      seconds: 5.5,
      photo: gallery[i],
    })),
    {
      chapter: "The result",
      title: "The finished work",
      seconds: 6,
      photo: item.image,
      aside: true,
      chips: [item.metric, `Delivered in ${item.turnaround}`],
    },
  ];
}

/** Products with no matching footage open on their own photo. */
const withoutClip = new Set(["leather-tote-atelier-ai", "portable-speaker-mesh-cgi"]);

const shoot = (path: string) => `/shoots/${path}.webp`;

/** The landing page film: one product goes through our services, step by step. */
export const landingFilm: Shot[] = [
  {
    chapter: "The product",
    title: "One product. Follow it through our studio",
    text: "A small camera, a plain page, and one question: how do we make people want it?",
    seconds: 5.5,
    photo: "/photos/b/cason-camera.webp",
    studio: true,
  },
  {
    chapter: "Photography",
    title: "First, we photograph it",
    text: "We set the light, find the angle and finish every frame.",
    seconds: 7,
    making: { craft: "photo", name: "Digital Camera", photos: ["/photos/b/cason-camera.webp"], studio: true },
    link: { href: "/services/product-photography", label: "Product Photography" },
  },
  {
    chapter: "Video",
    title: "Then we film it",
    text: "A short film shows in seconds what a page of text cannot.",
    seconds: 5,
    clip: "/films/shoots/home-filming.mp4",
    focus: "58% 50%",
    link: { href: "/services/product-videography", label: "Product Videography" },
  },
  {
    chapter: "3D",
    title: "We build it in 3D",
    text: "So it can turn, open up and be seen from any side.",
    seconds: 7,
    making: { craft: "model", name: "Digital Camera", photos: ["/photos/b/cason-camera.webp"], studio: true },
    link: { href: "/services/3d-modeling", label: "3D Model & Animations" },
  },
  {
    chapter: "Model shoot",
    title: "Clothes get a model shoot",
    text: "Shoppers see the fit, the fall and the feel. This one is from Trasa.",
    seconds: 5,
    clip: "/films/shoots/home-models.mp4",
    focus: "57% 50%",
    link: { href: "/shoots/trasa", label: "The Trasa Shoot" },
  },
  {
    chapter: "Listing",
    title: "Next, we build the listing",
    text: "Photos, title, search words and ads, ready for Amazon and Flipkart.",
    seconds: 7,
    making: {
      craft: "listing",
      name: "48MP Digital Camera with Rotating Screen",
      photos: [66, 72, 75, 0].map((n) => shoot(`cason/${n}`)),
      backdrop: "/photos/b/cason-camera.webp",
    },
    link: { href: "/services/ecommerce-management", label: "Store Management" },
  },
  {
    chapter: "Website",
    title: "Then we build the website",
    text: "A home of its own, from the first line of code to a live store.",
    seconds: 7,
    making: {
      craft: "web",
      name: "Made for your story",
      photos: [69, 74, 24, 1].map((n) => shoot(`cason/${n}`)),
      backdrop: "/photos/b/cason-radio.webp",
    },
    link: { href: "/services/web-development", label: "Website Development" },
  },
  {
    chapter: "Your brand",
    title: "One team, from first photo to first order",
    text: "Fashion, gadgets or home: every brand gets its own story.",
    seconds: 6,
    wall: ["trasa", "cason", "docoss"].map((brand) => `/photos/b/home-wall-${brand}.webp`),
    link: { href: "#brands", label: "Brand Shoots" },
  },
];
