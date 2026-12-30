import type { ServiceItemDetail } from "@/lib/services-data";

/** One recorded step of a project's story: /public/work/p/<id>/<n>.mp4, in this order. */
export type ProjectScene = [chapter: string, title: string, text: string];

export interface RealProject {
  /** What the recordings show, and so the frame they are drawn in. */
  device: "browser" | "phone";
  /** Shown in the address bar. */
  address?: string;
  /** Opens the real thing. */
  link: { href: string; label: string };
  /** Colour of the light behind the device. */
  glow: string;
  scenes: ProjectScene[];
}

export type ProjectItem = ServiceItemDetail & { project: RealProject };

const GITHUB = "https://github.com/ddevguru";

export const clipOf = (id: string, n: number) => `/work/p/${id}/${n}.mp4`;

export const webProjects: ProjectItem[] = [
  {
    id: "trasa-website",
    sku: "Live website",
    title: "Trasa",
    categoryTag: "Fashion Store",
    description:
      "An online store for women's active, ethnic and everyday wear. Films of real outfits open the page, and every product is a click away.",
    image: "/photos/p/trasa-website.webp",
    specs: ["Online store", "Video-first home page", "Works on phones"],
    metric: "Live at trasa.in",
    turnaround: "",
    details: [
      "The home page opens on moving outfit films, with a reel picker right below.",
      "Seven short motion reels show how each fabric stretches and falls.",
      "Best sellers sit on the home page with price, rating and a buy link.",
      "Collections split a wide range into active, top, bottom, ethnic, maternity and intimate wear.",
    ],
    challenge: "Leggings and activewear look alike in still photos. Shoppers want to see the stretch, the fit and the fall before they buy.",
    solution: "The store leads with motion: outfit films first, short reels next, and then clean product cards with prices.",
    project: {
      device: "browser",
      address: "trasa.in",
      link: { href: "https://trasa.in/", label: "Open trasa.in" },
      glow: "rgba(159,38,72,0.6)",
      scenes: [
        ["Home", "Trasa opens with outfits in motion", "Pick a reel at the bottom and the whole screen changes with it."],
        ["Pick a reel", "One tap changes the whole look", "Gym, lounge or ethnic wear: each has its own film."],
        ["Reels", "Short films show the real fit", "Stretch, waistband and fabric, seen on a person and not on a hanger."],
        ["Best sellers", "Top products are ready to buy", "Price, rating and the Amazon link sit on every card."],
      ],
    },
  },
  {
    id: "cason-website",
    sku: "Live website",
    title: "Cason",
    categoryTag: "Gadget Store",
    description:
      "A dark, cinematic store for cameras, audio, binoculars and everyday tech, with a community space for photos shot on Cason.",
    image: "/photos/p/cason-website.webp",
    specs: ["Shopify store", "Eight categories", "Community gallery"],
    metric: "Live at cason.in",
    turnaround: "",
    details: [
      "Eight illustrated category tiles take shoppers from the first screen to the right shelf.",
      "A video collage shows the gear outdoors, where it is meant to be used.",
      "Featured cameras carry sale prices right on the home page.",
      "A contest and an affiliate page invite customers to share what they shoot.",
    ],
    challenge: "Cameras, scales, radios and car accessories are very different things. One home page has to make sense of all of them.",
    solution: "One dark look ties the range together, and big category tiles do the sorting before anyone needs the search box.",
    project: {
      device: "browser",
      address: "cason.in",
      link: { href: "https://cason.in/", label: "Open cason.in" },
      glow: "rgba(202,224,20,0.34)",
      scenes: [
        ["Home", "Cason starts with a view worth capturing", "One big picture, one promise, and the shelves right below."],
        ["Categories", "Eight tiles sort the whole range", "From cameras and audio to car accessories and kids' gadgets."],
        ["On the road", "Video shows the gear in real use", "A mountain bike ride sits next to the products made for it."],
        ["Cameras", "Featured cameras, with prices up front", "Shoppers can compare four models without leaving the page."],
        ["Product", "Then one camera gets the full stage", "Photos, price and options, ready for the cart."],
      ],
    },
  },
  {
    id: "docoss-website",
    sku: "Live website",
    title: "Docoss",
    categoryTag: "Home & Lifestyle Store",
    description:
      "A warm, bright store for clever home, kitchen and travel gadgets, built around large studio pictures and simple collections.",
    image: "/photos/p/docoss-website.webp",
    specs: ["Shopify store", "Studio banners", "Shop by collection"],
    metric: "Live at docoss.in",
    turnaround: "",
    details: [
      "A full-width studio scene introduces the range in one picture.",
      "Best sellers come straight after, with colours and sale prices.",
      "Four short reasons explain what the brand stands for.",
      "Large collection banners lead to home, travel, hooks, torches and more.",
    ],
    challenge: "Small gadgets are easy to scroll past. The store has to feel like a brand, not like another list of products.",
    solution: "Soft light, one colour family and generous pictures give simple gadgets the feeling of a well-kept home.",
    project: {
      device: "browser",
      address: "docoss.in",
      link: { href: "https://docoss.in/", label: "Open docoss.in" },
      glow: "rgba(196,150,82,0.5)",
      scenes: [
        ["Home", "Docoss welcomes you with one warm scene", "A diffuser, a lock and a travel iron share the same soft light."],
        ["Best sellers", "The favourites come first", "Four products with colours and prices, one scroll away."],
        ["The brand", "Four reasons, told in a few words", "Practical, convenient, versatile and simple by design."],
        ["Collections", "Big banners lead to every collection", "Home electronics, travel, hooks, torches and more."],
        ["Community", "The story goes on after the store", "Instagram and YouTube show the products in daily life."],
      ],
    },
  },
  {
    id: "nilmint-medical",
    sku: "Design preview",
    title: "Nilmint Medical Store",
    categoryTag: "Pharmacy Website",
    description:
      "A pharmacy website where 3D medicine packs float past as you scroll, from the first capsule to the last shelf. The products and prices in it are samples.",
    image: "/photos/p/nilmint-medical.webp",
    specs: ["3D scroll scenes", "Prescription upload", "Nine categories"],
    metric: "Live preview",
    turnaround: "",
    details: [
      "Scrolling flies the visitor through an arch of 3D medicine packs.",
      "Nine categories open one after another like books on a shelf.",
      "Products slide past sideways with price and stock on every card.",
      "A capsule bursts into tiny beads that form the store's three promises.",
    ],
    challenge: "Pharmacy websites are mostly long lists. This one had to feel calm, modern and trustworthy from the first second.",
    solution: "Every section is its own small scene, in one mint and navy palette, so visitors keep scrolling to see what comes next.",
    project: {
      device: "browser",
      address: "nimit-medical-shop.vercel.app",
      link: { href: "https://nimit-medical-shop.vercel.app", label: "Open the Preview" },
      glow: "rgba(110,214,190,0.42)",
      scenes: [
        ["Fly in", "Scroll, and you fly into the store", "3D medicine packs drift past the camera."],
        ["Categories", "Nine shelves open one by one", "Each category unfolds and shows what is inside."],
        ["Products", "Medicines glide across the screen", "Name, price and stock are always readable."],
        ["Services", "The pharmacist's help gets its own scene", "Availability, guidance and order support, told on a real shelf."],
        ["The capsule", "One capsule turns into a promise", "It opens, the beads scatter, and they spell out the service."],
        ["The end", "Night turns into morning", "A quiet last scene that leads to the contact page."],
      ],
    },
  },
  {
    id: "neomotors-website",
    sku: "From our GitHub",
    title: "NeoMotors",
    categoryTag: "Collector Car Store",
    description:
      "A showroom website for 1:64 scale model cars, with a film opening, a turning ring of cars and a page for every model.",
    image: "/photos/p/neomotors-website.webp",
    specs: ["Next.js", "GSAP & Framer Motion", "Cart & wishlist"],
    metric: "Next.js storefront",
    turnaround: "",
    details: [
      "The first screen plays a film of a car at dusk behind the headline.",
      "A ring of cars turns with the scroll, like a display case.",
      "Collections split the range into Mainline, Premium and Silver Series.",
      "Every model has its own page with photos, details, cart and wishlist.",
    ],
    challenge: "A model car fits in your palm. Online, it needs to feel as big and as desirable as the real one.",
    solution: "The website borrows the language of car films: wide type, dark rooms, slow light and one car at a time.",
    project: {
      device: "browser",
      address: "neomotors",
      link: { href: `${GITHUB}/neomotors`, label: "See the Code" },
      glow: "rgba(190,24,60,0.5)",
      scenes: [
        ["Opening", "NeoMotors opens like a car film", "A real car at dusk, and a headline about small machines."],
        ["The ring", "Then the collection starts to turn", "Every card in the ring is a car, and the scroll drives it."],
        ["Collections", "Three series, three moods", "Mainline, Premium and Silver Series tilt towards the cursor."],
        ["One car", "Click a car and step closer", "Its own page brings photos, details and the cart."],
        ["The brand", "The story behind the scale", "Why each tiny car is made the way it is."],
      ],
    },
  },
];

export const designProjects: ProjectItem[] = [
  {
    id: "edulens-storybook-ui",
    sku: "From our GitHub",
    title: "EduLens",
    categoryTag: "Learning App UI",
    description:
      "A learning app drawn like a storybook. A student photographs a textbook page and gets a simple explanation and a short quiz, without internet.",
    image: "/photos/p/edulens-storybook-ui.webp",
    specs: ["21 screens", "One theme file", "Student & teacher flows"],
    metric: "21 designed screens",
    turnaround: "",
    details: [
      "Every screen is built around one hand-drawn style illustration.",
      "Large buttons and few words, because the users are children.",
      "Student screens follow the light of a day; teacher screens feel like evening.",
      "Colours, type, spacing and shadows all come from one theme file.",
    ],
    challenge: "Study apps can feel cold and full of text. Children need something they want to open again.",
    solution: "The interface behaves like a picture book: one picture, one idea and one big button on each page.",
    project: {
      device: "phone",
      link: { href: `${GITHUB}/EduLens`, label: "See the Code" },
      glow: "rgba(236,132,104,0.5)",
      scenes: [
        ["Hello", "EduLens opens like a storybook", "A soft dawn sky, one picture and one sentence."],
        ["Profile", "Every child has their own animal", "Pick a card, enter a small PIN, and the desk is ready."],
        ["Scan", "Point the camera at any page", "While it reads, a little owl keeps you company."],
        ["Lesson", "A hard page becomes a simple story", "A leaf is explained as a tiny kitchen, step by step."],
        ["Quiz", "Then a quick quiz checks it", "Right answers glow green and explain why."],
        ["Teacher", "Teachers see who needs help", "A calm evening screen shows the whole class."],
      ],
    },
  },
  {
    id: "glow-salon-website",
    sku: "From our GitHub",
    title: "Glow Beauty Studio",
    categoryTag: "Salon Website UI",
    description:
      "A soft, editorial design for a beauty salon: big quiet headlines, rounded portraits and a booking button that is always close.",
    image: "/photos/p/glow-salon-website.webp",
    specs: ["Next.js", "Three.js particles", "Booking flow"],
    metric: "Website + booking",
    turnaround: "",
    details: [
      "Rounded and arched photo frames repeat on every page as the brand shape.",
      "One plum, one pink and a lot of white keep the screen restful.",
      "Services show time and starting price before any click.",
      "Artists have their own page, so guests can choose a person.",
    ],
    challenge: "A salon sells a feeling. Loud offers and crowded price lists push that feeling away.",
    solution: "We slowed everything down: more space, fewer words, softer shapes and one clear action per screen.",
    project: {
      device: "browser",
      address: "glow beauty studio",
      link: { href: `${GITHUB}/salon-application-`, label: "See the Code" },
      glow: "rgba(214,84,150,0.5)",
      scenes: [
        ["First look", "Glow gives you room to breathe", "One portrait, one headline, and fine particles that drift."],
        ["Rituals", "Services look like a magazine page", "Arched photos, with time and price right below."],
        ["The mood", "Shapes repeat, so it feels like one place", "The same soft arch frames the story and the team."],
        ["Menu", "The full menu stays just as calm", "Every service has the same card, so choosing is easy."],
        ["Artists", "Guests can pick their artist", "A face, a speciality and one button to book."],
      ],
    },
  },
  {
    id: "apnagig-operations-dashboard",
    sku: "From our GitHub",
    title: "ApnaGig Operations",
    categoryTag: "Dashboard UI",
    description:
      "The control room for a home services team: bookings, workers, areas and emergencies in one clean dashboard. The numbers shown are sample data.",
    image: "/photos/p/apnagig-operations-dashboard.webp",
    specs: ["React", "30+ screens", "Live operations view"],
    metric: "30+ dashboard screens",
    turnaround: "",
    details: [
      "The first screen answers one question: is everything all right today?",
      "Emergencies are always one click away in the top bar.",
      "Cards, tables and labels follow one system across more than 30 screens.",
      "Area and demand pages show where more workers are needed.",
    ],
    challenge: "An operations team watches many things at once. A busy screen makes them miss the one that matters.",
    solution: "White space, small labels and very few colours. Colour appears only where someone has to act.",
    project: {
      device: "browser",
      address: "apnagig operations",
      link: { href: `${GITHUB}/apnagig`, label: "See the Code" },
      glow: "rgba(14,148,222,0.5)",
      scenes: [
        ["Overview", "The whole day on one screen", "Bookings, workers and alerts, readable in a glance."],
        ["Live", "See every job as it happens", "Areas on top, and each booking with its worker below."],
        ["Worker ID", "Every worker gets a digital ID", "A clear card with a QR code that can be checked at the door."],
        ["Areas", "Find the areas that need help", "Workers, open jobs and arrival time, side by side."],
        ["Demand", "Look a few months ahead", "The forecast shows when to bring in more people."],
      ],
    },
  },
  {
    id: "futuremap-career-planner",
    sku: "From our GitHub",
    title: "FutureMap",
    categoryTag: "Career Planner UI",
    description:
      "A career guide for students that looks like a game: levels, quests and clear paths from school to a first job.",
    image: "/photos/p/futuremap-career-planner.webp",
    specs: ["React + Vite", "Career paths", "Budget planner"],
    metric: "Career paths, step by step",
    turnaround: "",
    details: [
      "Levels and quests turn long-term planning into small steps.",
      "Each career has a timeline from class 10 to the first job.",
      "A budget slider shows which study paths are within reach.",
      "Two or three careers can be compared side by side.",
    ],
    challenge: "Choosing a career feels heavy, and most guides are long pages of text.",
    solution: "The design borrows from games: neon on dark blue, progress bars, and one next step at a time.",
    project: {
      device: "browser",
      address: "futuremap",
      link: { href: `${GITHUB}/Future-map`, label: "See the Code" },
      glow: "rgba(56,130,246,0.6)",
      scenes: [
        ["Start", "FutureMap feels like a game", "Your level, your quests and one big button to begin."],
        ["For you", "Paths that fit the student", "Each card shows the match, the years and the starting pay."],
        ["The path", "One career, from school to job", "Every step is on a timeline, with different ways to get there."],
        ["Budget", "Move the slider, see the plan change", "Fees, housing and books are split in one simple chart."],
        ["Compare", "Put careers side by side", "Pay, time and cost in one table, so the choice gets easier."],
      ],
    },
  },
];

export const appProjects: ProjectItem[] = [
  {
    id: "naturale-shopping-app",
    sku: "From our GitHub",
    title: "Naturale",
    categoryTag: "Shopping App",
    description:
      "A shopping app for dry fruits, spices and cereals, where every product is sold by weight, from 100 g to 1 kg.",
    image: "/photos/p/naturale-shopping-app.webp",
    specs: ["Flutter app", "Admin panel", "Weight-based packs"],
    metric: "Flutter app + admin panel",
    turnaround: "",
    details: [
      "Each pack size has its own price, discount and stock.",
      "Four categories open into clear lists of varieties.",
      "The cart shows how much more is needed for free delivery.",
      "A separate admin panel manages products, stock and orders.",
    ],
    challenge: "Dry fruits and spices sell by weight, and most store apps only understand single items.",
    solution: "The weight picker became the centre of the app. Tap a pack and the price follows, all the way to the cart.",
    project: {
      device: "phone",
      link: { href: `${GITHUB}/spices_application`, label: "See the Code" },
      glow: "rgba(255,140,60,0.5)",
      scenes: [
        ["Welcome", "Naturale starts with good food", "Three warm pictures tell you what the app is about."],
        ["Categories", "From dry fruits to cereals", "Open a category and every variety is there."],
        ["Shop", "Find a product in seconds", "Price, pack and rating on every card."],
        ["Pack size", "Choose exactly how much you need", "Each weight has its own price, and one tap adds it."],
        ["Cart", "The cart explains every rupee", "Discount, delivery and total, before you pay."],
      ],
    },
  },
  {
    id: "apnagig-home-services-app",
    sku: "From our GitHub",
    title: "ApnaGig",
    categoryTag: "Home Services App",
    description:
      "Book a plumber, electrician or carpenter from your phone: choose a person, pick a time and pay. The people shown are sample profiles.",
    image: "/photos/p/apnagig-home-services-app.webp",
    specs: ["Flutter app", "OTP login", "Booking & tracking"],
    metric: "Full booking flow",
    turnaround: "",
    details: [
      "Login takes a phone number and a four-digit code.",
      "The best match is marked, with rating, distance and price.",
      "One booking can repeat every week, two weeks or month.",
      "Card, wallet or cash after the work is done.",
    ],
    challenge: "Finding someone reliable for a small repair often means many calls and no fixed time.",
    solution: "The app keeps it to a few taps: who, when, where and how to pay, then a clear confirmation.",
    project: {
      device: "phone",
      link: { href: `${GITHUB}/apnagig`, label: "See the Code" },
      glow: "rgba(20,150,240,0.5)",
      scenes: [
        ["Welcome", "ApnaGig is about people you can trust", "Three friendly screens explain how it works."],
        ["Log in", "In with a phone number", "Type the number, enter the code, done."],
        ["Find help", "See who is free near you", "Every person comes with a rating, distance and price."],
        ["Pick a time", "Choose the day and the hour", "Need it every week? One tap repeats the booking."],
        ["Pay & confirm", "Check, pay and you are booked", "The last screen shows who is coming, and when."],
      ],
    },
  },
  {
    id: "glow-salon-app",
    sku: "From our GitHub",
    title: "Glow",
    categoryTag: "Salon Booking App",
    description:
      "The phone app of Glow Beauty Studio. Guests browse services, choose an artist and book an hour in five small steps. The people shown are sample profiles.",
    image: "/photos/p/glow-salon-app.webp",
    specs: ["Flutter app", "Node & PostgreSQL", "Five-step booking"],
    metric: "Booking in five steps",
    turnaround: "",
    details: [
      "A progress line shows how far the booking has come.",
      "Busy hours are hidden, so only free times can be picked.",
      "The running total stays in the corner from the first choice.",
      "The app and the salon website share one database.",
    ],
    challenge: "Salon bookings mostly happen over calls and chats, and it is easy to mix up the time or the artist.",
    solution: "The app asks one question per screen and sums everything up before the guest confirms.",
    project: {
      device: "phone",
      link: { href: `${GITHUB}/salon-application-`, label: "See the Code" },
      glow: "rgba(150,60,190,0.55)",
      scenes: [
        ["Welcome", "Glow says hello with three portraits", "Quiet pictures and one line each. No sign-up wall first."],
        ["Home", "Services and artists on one page", "Time, price and ratings are there before any tap."],
        ["Menu", "A menu you can browse like a magazine", "Large photos, short descriptions, one button."],
        ["Book", "One question on every screen", "What, with whom and when. The total follows along."],
        ["Confirm", "Check it once, and it is yours", "Guest, artist, time and price on a single card."],
      ],
    },
  },
];

/** The three service films: how we work, shown on real projects. [chapter, title, text, project, clip] */
export const tours: Record<string, Array<[string, string, string, ProjectItem, number]>> = {
  "web-development": [
    ["First look", "The first screen has to stop people", "A film, a headline and one clear button.", webProjects[4], 1],
    ["Order", "Then we put the range in order", "Big tiles do the sorting, so nobody gets lost.", webProjects[1], 2],
    ["Motion", "We let the product move", "Short films answer what a photo cannot.", webProjects[0], 3],
    ["Scroll", "Scrolling becomes part of the story", "Every scroll opens the next scene.", webProjects[3], 1],
    ["Shop", "And buying stays simple", "Clear photos, clear prices, one tap to the product.", webProjects[2], 2],
    ["The work", "Now open them yourself", "Scroll down and see how each website works.", webProjects[3], 6],
  ],
  "ui-ux-design": [
    ["Mood", "We give the screens a feeling", "This learning app was drawn like a storybook.", designProjects[0], 2],
    ["Order", "We make busy screens calm", "Colour shows up only where someone has to act.", designProjects[2], 1],
    ["Shape", "One shape, one family", "Repeating a soft arch makes every page feel related.", designProjects[1], 2],
    ["Try it", "We make hard things easy to try", "Move a slider and the whole plan changes.", designProjects[3], 4],
    ["The work", "Now see the full designs", "Scroll down and walk through each one.", designProjects[0], 5],
  ],
  "app-development": [
    ["Welcome", "The first minute feels friendly", "A few warm screens, and you know what the app does.", appProjects[0], 1],
    ["Find", "Finding things takes seconds", "Photos, time and price before any tap.", appProjects[2], 3],
    ["Choose", "Every choice is one tap", "Pick a pack and the price follows.", appProjects[0], 4],
    ["Book", "Booking takes a day and an hour", "Repeating it every week is one more tap.", appProjects[1], 4],
    ["Pay", "Paying holds no surprises", "Discount, delivery and total are on one screen.", appProjects[0], 5],
    ["The work", "Now see the apps in full", "Scroll down and walk through each one.", appProjects[1], 5],
  ],
};
