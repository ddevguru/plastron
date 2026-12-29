export interface ServiceItemDetail {
  id: string;
  sku: string;
  title: string;
  categoryTag: string;
  description: string;
  image: string;
  specs: string[];
  metric: string;
  turnaround: string;
  details: string[];
  challenge: string;
  solution: string;
}

export interface ServiceDefinition {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  heroImage: string;
  turnaround: string;
  deliverables: Array<{ title: string; desc: string }>;
  hasProductCatalog: boolean;
  items: ServiceItemDetail[];
}

export const servicesData: Record<string, ServiceDefinition> = {
  "product-photography": {
    slug: "product-photography",
    title: "Product & Model Photography",
    category: "Visual & 3D Studio",
    tagline:
      "Studio-grade e-commerce imagery, tactile macro lighting, and curated lifestyle staging built to elevate marketplace conversion.",
    heroImage: "/photos/s/product-photography-0.webp",
    turnaround: "3–5 Business Days",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "Pure White Marketplace Masters",
        desc: "RGB 255/255/255 Amazon and Flipkart compliant hero angles with razor-sharp clipping paths.",
      },
      {
        title: "Multi-Surface Editorial Staging",
        desc: "Travertine, slate, linen, and sunlit countertop sets tailored to your category aesthetic.",
      },
      {
        title: "Specular & Macro Retouching",
        desc: "Focus-stacked optics for reflective metals, frosted glass, and fine jewelry facets.",
      },
      {
        title: "Web & Social Crop Matrix",
        desc: "Pre-exported 1:1, 4:5, and 16:9 sRGB WebP and uncompressed TIFF deliverables.",
      },
    ],
    items: [
      {
        id: "chronos-luxury-watch",
        sku: "PHO-101",
        title: "Chronos Heritage Diver Watch Shoot",
        categoryTag: "Luxury Timepieces",
        description:
          "Reflective brushed-steel case and sapphire crystal photography utilizing custom diffused scrims and dark slate stone pedestals.",
        image: "/photos/photography-watch.webp",
        specs: ["Focus Stacked 12-Shot", "100MP Medium Format", "Zero Glare Control"],
        metric: "+42% PDP CTR",
        turnaround: "4 Days",
        details: [
          "Eliminated harsh ceiling reflections across curved AR-coated sapphire glass.",
          "Individually lit the brushed bezel markers and fluted crown teeth for depth.",
          "Delivered clean dial set at 10:10 with color-calibrated gunmetal casing.",
        ],
        challenge:
          "Polished steel watch cases mirror surrounding studio gear and wash out dial contrast.",
        solution:
          "Engineered a 360-degree black-flag tent with precision softbox feathering to carve crisp highlights along the chamfers.",
      },
      {
        id: "solitaire-diamond-ring",
        sku: "PHO-102",
        title: "Rose-Gold Solitaire Fine Jewelry Macro",
        categoryTag: "Fine Jewelry",
        description:
          "Extreme 1:1 macro study capturing internal diamond fire, pavé gallery craftsmanship, and warm 18k rose-gold reflections.",
        image: "/photos/photography-ring.webp",
        specs: ["Automated Focus Rail", "Natural Stone Prop", "Dust-Free Retouch"],
        metric: "+54% Add-to-Bag",
        turnaround: "5 Days",
        details: [
          "Composited 24 micro-stepped frames for edge-to-edge sharpness across every prong.",
          "Preserved authentic rose-gold warmth without shifting stone neutrality.",
          "Styled on matte volcanic pedestal with directional rim light.",
        ],
        challenge:
          "Shallow depth of field at 2x magnification blurs band engraving while tiny dust particles ruin close-ups.",
        solution:
          "Deployed motorized Helicon rail stacking followed by pixel-level specular cleaning in 16-bit LAB color.",
      },
      {
        id: "botanical-glass-cosmetics",
        sku: "PHO-103",
        title: "Lumiere Botanical Skincare Hero Series",
        categoryTag: "Skincare & Beauty",
        description:
          "Backlit frosted dropper bottles and cream jars staged with organic travertine blocks and morning foliage shadows.",
        image: "/photos/photography-cosmetics.webp",
        specs: ["Gobo Leaf Shadows", "Glass Translucency", "True Shade Lock"],
        metric: "+38% Landing CVR",
        turnaround: "3 Days",
        details: [
          "Punched crisp optical light through frosted glass to make the amber elixir glow naturally.",
          "Maintained legible label typography across curved bottles with polarizers.",
          "Delivered coordinated hero, duo-kit, and texture swatch frames.",
        ],
        challenge:
          "Frosted cosmetic packaging looks muddy under flat flash, while foliage shadows frequently obscure brand lettering.",
        solution:
          "Built a dual-plane lighting setup separating label fill light from warm background sun-gobos.",
      },
      {
        id: "mirrorless-camera-editorial",
        sku: "PHO-104",
        title: "Aperture X1 Mirrorless Body Studio Shoot",
        categoryTag: "Consumer Electronics",
        description:
          "Matte magnesium-alloy chassis and multi-coated glass optics photographed with crisp knurling detail and hard rim separation.",
        image: "/photos/p/mirrorless-camera-editorial.webp",
        specs: ["Lens Flare Control", "Tethered Color Lock", "Multi-Angle Set"],
        metric: "+49% Tech CTR",
        turnaround: "4 Days",
        details: [
          "Highlighted leatherette grip grain and laser-etched dial markings across 8 camera angles.",
          "Captured deep emerald optical lens coatings using subtle angled fill cards.",
          "Produced marketplace hero cutouts alongside moody dark-mode banner frames.",
        ],
        challenge:
          "Black matte camera bodies easily lose silhouette definition against dark backdrops or clip shadows on white.",
        solution:
          "Positioned sculpted strip-boxes behind the grip edges to trace silver-white contours around the chassis.",
      },
      {
        id: "kitchen-espresso-lifestyle",
        sku: "PHO-105",
        title: "Minimalist Culinary & Countertop Lifestyle Set",
        categoryTag: "Home & Kitchen",
        description:
          "Natural oak, brushed utensil, and culinary prep vignette shot with airy window light for home-living brands.",
        image: "/photos/p/kitchen-espresso-lifestyle.webp",
        specs: ["Prop Curation", "Daylight Flash Mix", "4:5 Editorial Crops"],
        metric: "+33% Session Time",
        turnaround: "4 Days",
        details: [
          "Styled brushed steel tools alongside hand-oiled walnut cutting boards and ceramic vessels.",
          "Controlled highlight rolloff across stainless surfaces without artificial composite halos.",
          "Balanced neutral beige room tones for effortless storefront theme matching.",
        ],
        challenge:
          "Mixed kitchen materials—wood grain, ceramic glaze, and steel—create uneven white balance under indoor ambient bulbs.",
        solution:
          "Switched exclusively to high-CRI 5600K strobes bounced through double-diffused studio scrims.",
      },
      {
        id: "gold-cuff-jewelry-set",
        sku: "PHO-106",
        title: "Aurum Minimalist Gold Bracelet Lookbook",
        categoryTag: "Fashion Accessories",
        description:
          "Warm architectural wristwear photography showcasing delicate chain links and satin-gold clasp engineering.",
        image: "/photos/p/gold-cuff-jewelry-set.webp",
        specs: ["Micro-Link Detail", "Warm Skin Calibration", "Campaign Grid"],
        metric: "+46% Social ROAS",
        turnaround: "3 Days",
        details: [
          "Delivered matched wrist-worn lifestyle shots and overhead tabletop flatlays.",
          "Color-graded metallic gold consistently across desktop and mobile OLED displays.",
          "Supplied ready-to-run Meta carousel ratios alongside square catalog thumbnails.",
        ],
        challenge:
          "Fine bracelet links catch skewed ambient colors and blur when photographed on moving models.",
        solution:
          "Froze micro-motion using fast 1/4000s flash duration inside a color-neutral light tent.",
      },
    ],
  },

  "graphic-design": {
    slug: "graphic-design",
    title: "Graphic Designing",
    category: "Brand & Packaging",
    tagline:
      "Print-ready packaging dielines, shelf-dominant label typography, and high-converting campaign visual systems.",
    heroImage: "/photos/s/graphic-design-0.webp",
    turnaround: "2–4 Business Days",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "Print-Ready Mechanical Dielines",
        desc: "Pantone-matched CMYK files with varnish masks, embossing plates, and 3mm bleed.",
      },
      {
        title: "Ad Creative & Performance Sets",
        desc: "Scroll-stopping Meta, Instagram, and marketplace sponsored banner variants.",
      },
      {
        title: "Conversion Infographic Stacks",
        desc: "Ingredient breakdowns, comparison charts, and benefit callout cards for PDPs.",
      },
      {
        title: "Brand Typography & Guides",
        desc: "Packaged vector source files (AI, PDF, SVG) and reusable design components.",
      },
    ],
    items: [
      {
        id: "vitalgreen-box-packaging",
        sku: "GRF-201",
        title: "Vitality Supergreens Rigid Carton & Dieline",
        categoryTag: "D2C Supplement Boxes",
        description:
          "Bespoke botanical folding carton system featuring emerald gradient fields, structured nutrition tables, and embossed logo zones.",
        image: "/photos/graphic-packaging.webp",
        specs: ["Pantone Coated CMYK", "Spot UV Mask", "3mm Cutter Bleed"],
        metric: "+48% Retail Pickup",
        turnaround: "4 Days",
        details: [
          "Engineered custom structural dieline accommodating inner sachet tray tolerances.",
          "Created clear dosage icon system visible at a glance on crowded retail shelves.",
          "Delivered press-proofed PDF/X-4 files alongside digital store front tiles.",
        ],
        challenge:
          "Superfood pouches and cartons often cram dozens of health claims into cluttered blocks that look untrustworthy.",
        solution:
          "Rebuilt hierarchy around 3 hero botanical pillars with generous matte whitespace and restrained gold foil accents.",
      },
      {
        id: "craft-kombucha-can-wrap",
        sku: "GRF-202",
        title: "Fizz Botanical Sparkling Can Sleeve Series",
        categoryTag: "Beverage Identity",
        description:
          "Vibrant 330ml shrink-sleeve label family using punchy flavor color-coding, bold display type, and chilled condensation mockups.",
        image: "/photos/p/craft-kombucha-can-wrap.webp",
        specs: ["360° Seam Grid", "4-Flavor SKU Line", "Metallic Ink Separation"],
        metric: "3.1x Wholesale Leads",
        turnaround: "3 Days",
        details: [
          "Calibrated seam wrap distortion so typography stays undistorted on curved aluminum cans.",
          "Built 4 distinct flavor palettes sharing an unmistakable top wordmark lockup.",
          "Included bar-code placement, nutritional compliance, and outer 6-pack carrier art.",
        ],
        challenge:
          "Standard label templates stretch awkwardly at shrink-sleeve edges and lose legibility in chilled cooler doors.",
        solution:
          "Applied cylindrical pre-warp compensations and high-contrast label bands anchored at eye level.",
      },
      {
        id: "artisanal-bakery-giftbox",
        sku: "GRF-203",
        title: "Crumb & Crust Artisan Bakery Packaging System",
        categoryTag: "Food & Confectionery",
        description:
          "Warm heritage pastry box branding, tissue belly-bands, and seasonal gift stamps tailored for boutique food brands.",
        image: "/photos/p/artisanal-bakery-giftbox.webp",
        specs: ["Food-Safe Soy Ink", "Uncoated Kraft Proof", "Seal Sticker Suite"],
        metric: "+39% Gift Orders",
        turnaround: "3 Days",
        details: [
          "Adapted crisp serif logotypes to hold ink cleanly on textured unbleached kraft board.",
          "Designed perforated tear-strips, inner greeting cards, and tamper-evident seal stickers.",
          "Unified bakery counter signage with online gifting banners.",
        ],
        challenge:
          "Intricate digital artwork bleeds and turns muddy when printed onto absorbent unbleached kraft packaging stock.",
        solution:
          "Simplified stroke weights to 0.75pt minimums and tuned deep espresso ink density curves for uncoated fiber.",
      },
      {
        id: "ceramic-scented-candle-label",
        sku: "GRF-204",
        title: "Nocturne Soy Candle Foil-Stamped Label Kit",
        categoryTag: "Home Fragrance Print",
        description:
          "Minimalist wrap-around labels, scent-note cards, and luxury dust covers celebrating olfactory storytelling.",
        image: "/photos/p/ceramic-scented-candle-label.webp",
        specs: ["Hot Brass Foil Plate", "Cotton Paper Stock", "Scent Index Grid"],
        metric: "+52% Boutique Repeat",
        turnaround: "2 Days",
        details: [
          "Paired blind-debossed border rules with warm brass foil scent titles across 6 SKUs.",
          "Designed top-note, heart-note, and base-note visual scent pyramids on interior lid inserts.",
          "Supplied oil-resistant varnish coatings safe for warm glass vessels.",
        ],
        challenge:
          "Paper candle labels often stain near fragrance oils or peel under vessel heat during long burns.",
        solution:
          "Specified matte-laminated cotton stock paired with wrap margins set strictly within cool vessel zones.",
      },
      {
        id: "matcha-tin-brand-system",
        sku: "GRF-205",
        title: "Uji Ceremonial Matcha Tin & Insert Typography",
        categoryTag: "Specialty Beverage",
        description:
          "Zen-inspired cylindrical tin graphics, whisking guide booklet, and ceremonial harvest seal badges.",
        image: "/photos/p/matcha-tin-brand-system.webp",
        specs: ["Matte Tin Plate", "Brew Guide Card", "Bilingual Label Set"],
        metric: "+44% DTC Bundles",
        turnaround: "3 Days",
        details: [
          "Balanced modern Swiss grid specs with traditional Japanese stamp calligraphy.",
          "Created 3-step froth preparation diagram tucked neatly into a pocket-sized unboxing card.",
          "Delivered matching storefront badge icons for harvest grade and origin tracking.",
        ],
        challenge:
          "Compact 50g matcha tins leave minimal surface area for brewing instructions, origin story, and FDA panels.",
        solution:
          "Offloaded educational storytelling onto a folding circular lid insert while keeping exterior tins iconic and uncluttered.",
      },
    ],
  },

  "product-videography": {
    slug: "product-videography",
    title: "Product & Model Videography",
    category: "Cinema & Motion",
    tagline:
      "4K commercial hero spots, high-speed kinetic reels, and creator-paced product films built to stop the social scroll.",
    heroImage: "/photos/s/product-videography-0.webp",
    turnaround: "5–7 Business Days",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "4K Master Commercial Films",
        desc: "ProRes and H.265 brand anthem cuts graded in DaVinci Resolve for hero banners.",
      },
      {
        title: "9:16 Social & Marketplace Reels",
        desc: "Thumb-stopping vertical edits paced for Meta Ads, Instagram Reels, and Amazon Video.",
      },
      {
        title: "Robotic Motion Control Shots",
        desc: "Silky macro sliders and motorized turntable orbits synchronized to rhythmic sound design.",
      },
      {
        title: "Kinetic Motion Overlays",
        desc: "Feature callout lower-thirds, acoustic wave cues, and crisp CTA end-cards.",
      },
    ],
    items: [
      {
        id: "acoustic-headphone-motion",
        sku: "VID-301",
        title: "Pulse Pro ANC Headphones 360° Motion Spot",
        categoryTag: "Audio Hardware Film",
        description:
          "Cinema-lit orbital commercial highlighting memory-foam earcups, brushed aluminum yokes, and spatial audio cues.",
        image: "/photos/videography-headphones.webp",
        specs: ["4K 120fps RED", "Turntable Slider", "Foley Sound Mix"],
        metric: "3.4x Watch Time",
        turnaround: "6 Days",
        details: [
          "Captured repeatable synchronized sweeps over the earcup mesh in dimly lit fog.",
          "Scored custom bass sub-drops matching every hinge unfold and LED power glow.",
          "Delivered 30s web hero, 15s paid social hook, and 6s bumper variants.",
        ],
        challenge:
          "Consumer audio spots often blur together unless physical build quality and acoustic isolation are visually felt.",
        solution:
          "Juxtaposed silent slow-motion macro orbits with crisp foley clicks whenever controls engage.",
      },
      {
        id: "runner-sneaker-kinetic-reel",
        sku: "VID-302",
        title: "Stride Carbon Runner Slow-Mo Drop Reel",
        categoryTag: "Footwear Campaign",
        description:
          "High-shutter kinetic commercial capturing knit upper breathability, sole compression, and street stride bursts.",
        image: "/photos/p/runner-sneaker-kinetic-reel.webp",
        specs: ["180fps Phantom", "Gimbal Chase", "9:16 & 16:9 Cuts"],
        metric: "2.8x Paid ROAS",
        turnaround: "5 Days",
        details: [
          "Filmed ground-level midsole impact rebounds at 180 frames per second on wet asphalt.",
          "Highlighted ultralight flyknit texture via tight probe-lens passes.",
          "Cut rapid 1.2-second beat hooks engineered to win first-3-second thumbstop rates.",
        ],
        challenge:
          "Static sneaker photos cannot convey heel bounce, tread grip, and lightweight foot wrap in motion.",
        solution:
          "Combined Laowa 24mm probe shots inside wind-blown mesh with dynamic runner footstrike sequences.",
      },
      {
        id: "vinyl-turntable-soundfilm",
        sku: "VID-303",
        title: "Analog Heritage Turntable Brand Film",
        categoryTag: "Luxury Home Audio",
        description:
          "Warm tungsten studio film celebrating tonearm balance, diamond stylus drop, and walnut plinth grain.",
        image: "/photos/p/vinyl-turntable-soundfilm.webp",
        specs: ["Anamorphic Glass", "ASMR Stylus Audio", "Film Grain LUT"],
        metric: "+61% Video Saves",
        turnaround: "7 Days",
        details: [
          "Recorded authentic needle-drop crackle with dual shotgun mics beside the platter.",
          "Lit smoked acrylic dust covers at grazing angles to reveal precision belt drive motion.",
          "Graded in rich Kodachrome contrast for timeless Kickstarter and PDP hero autoplay.",
        ],
        challenge:
          "High-end analog gear feels clinical if filmed under cold fluorescent LED panels with harsh glare.",
        solution:
          "Employed vintage anamorphic primes and warm 3200K practical key lamps for intimate listening-room warmth.",
      },
      {
        id: "styling-dryer-studio-reel",
        sku: "VID-304",
        title: "Ionic Pro Salon Dryer Launch Teaser",
        categoryTag: "Beauty Tech Video",
        description:
          "Airflow visualization and sleek pearl-finish rotation film demonstrating fast smoothing and heat control.",
        image: "/photos/p/styling-dryer-studio-reel.webp",
        specs: ["Vortex Wind Rig", "Magnetic Nozzle Clips", "Subtitled Hook"],
        metric: "+44% PDP Conversion",
        turnaround: "5 Days",
        details: [
          "Visualized precision laminar airflow across silk ribbons and backlit moisture vapor.",
          "Captured rapid snap-on magnetic diffuser attachments with punchy sound effects.",
          "Added bold benefit captions so mobile viewers grasp specs even on mute.",
        ],
        challenge:
          "Invisible ionic airflow claims sound generic unless viewers literally see gentle styling speed in action.",
        solution:
          "Backlit ultra-fine mist plumes and high-speed silk drapes to make airflow velocity unmistakable.",
      },
      {
        id: "streetwear-hoodie-lookfilm",
        sku: "VID-305",
        title: "Heavyweight Fleece Editorial Movement Film",
        categoryTag: "Apparel Lookbook",
        description:
          "Model lookbook reel showcasing 480gsm French terry drape, tonal chain-stitch embroidery, and seasonal colorway switches.",
        image: "/photos/p/streetwear-hoodie-lookfilm.webp",
        specs: ["4K Lookbook Loop", "Color Match Cuts", "Model Framing"],
        metric: "-22% Fit Returns",
        turnaround: "5 Days",
        details: [
          "Tracked 360-degree shoulder drape and hood structure on multiple body types.",
          "Cut rhythmic match-cuts snapping effortlessly between oat, charcoal, and sage drops.",
          "Embedded directly into Shopify PDP galleries for confident sizing evaluation.",
        ],
        challenge:
          "Apparel brands suffer high return rates when buyers cannot judge garment weight, pocket depth, or drape.",
        solution:
          "Scripted deliberate fabric-pinch, sleeve cuff, and walking stride beats showing genuine garment heft.",
      },
    ],
  },

  "a-plus-branding": {
    slug: "a-plus-branding",
    title: "A+ & Brand Store Creation",
    category: "Marketplace Growth",
    tagline:
      "Amazon EBC modules, Premium A+ carousels, and multi-page Flipkart Brand Stores engineered to lower ACoS and lift session CVR.",
    heroImage: "/photos/s/a-plus-branding-0.webp",
    turnaround: "4–6 Business Days",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "Desktop & Mobile Module Pairs",
        desc: "Dual 1464×600 desktop and 600×450 mobile artwork cropped for legibility on small screens.",
      },
      {
        title: "Cross-Sell Comparison Matrices",
        desc: "Clickable multi-ASIN comparison tables keeping shoppers inside your own catalog.",
      },
      {
        title: "Keyword-Indexed Alt Metadata",
        desc: "High-volume backend search terms structured into every image slot (100-char limit).",
      },
      {
        title: "Multi-Page Storefront Architecture",
        desc: "Shoppable hero banners, lifestyle tiles, and category sub-pages built for Amazon Stores.",
      },
    ],
    items: [
      {
        id: "single-origin-roastery-aplus",
        sku: "APL-401",
        title: "Highland Roast Espresso A+ Comparison Suite",
        categoryTag: "Gourmet Coffee Store",
        description:
          "Story-driven Amazon Premium A+ pipeline guiding buyers from high-altitude bean origin to crema roast notes and grind guides.",
        image: "/photos/aplus-coffee.webp",
        specs: ["7 Premium Modules", "Mobile 600px Fit", "4-Roast Comparison"],
        metric: "+34% Session CVR",
        turnaround: "5 Days",
        details: [
          "Structured interactive hotspot modules detailing roast level, acidity, and brew ratios.",
          "Linked Whole Bean, French Press, and Espresso grind ASINs inside one comparison grid.",
          "Eliminated external competitor ad clicks by increasing dwell time below the fold.",
        ],
        challenge:
          "Coffee listings with text-heavy bullet lists fail to explain roast flavor nuance and lose shoppers to sponsored alternatives.",
        solution:
          "Replaced dense copy with scannable tasting wheel graphics and warm crema pouring modules.",
      },
      {
        id: "cold-pressed-olive-oil-story",
        sku: "APL-402",
        title: "Verona Estate Olive Oil Brand Story Banner",
        categoryTag: "Pantry & Culinary",
        description:
          "Harvest-traceability Amazon Brand Story strip showcasing cold-press temperature certs, polyphenol counts, and pairing badges.",
        image: "/photos/p/cold-pressed-olive-oil-story.webp",
        specs: ["Carousel Brand Story", "Harvest Seal Icons", "UV Bottle Cutaways"],
        metric: "-19% PPC ACoS",
        turnaround: "4 Days",
        details: [
          "Highlighted 24-hour cold extraction workflow and acid-level (<0.2%) lab proof in visual cards.",
          "Added recipe pairing tiles encouraging multi-bottle tin upgrades over single-pack buys.",
          "Indexed Mediterranean gourmet search terms across every Brand Story image alt field.",
        ],
        challenge:
          "Premium pantry oils struggle to justify 2x price premiums against commodity supermarket oils.",
        solution:
          "Centered estate heritage storytelling, smoky-point kitchen guidance, and harvest seal badges above technical bullets.",
      },
      {
        id: "ceramic-dinnerware-storefront",
        sku: "APL-403",
        title: "Kiln & Clay Artisan Tableware Brand Store",
        categoryTag: "Home & Dining Store",
        description:
          "Multi-tab Amazon Brand Storefront letting diners shop by collection colorway, bowl size, or full 16-piece hosting bundle.",
        image: "/photos/p/ceramic-dinnerware-storefront.webp",
        specs: ["5-Page Storefront", "Shoppable Table Map", "Kiln Spec Module"],
        metric: "+52% Units/Order",
        turnaround: "6 Days",
        details: [
          "Designed shoppable overhead tablescape banners linking dinner plates, ramen bowls, and mugs.",
          "Featured lead-free glaze certifications, microwave/dishwasher safety seals, and chip resistance stats.",
          "Separated seasonal collections neatly in mobile navigation tiles.",
        ],
        challenge:
          "Shoppers browsing single plates rarely discover matching soup bowls and mugs without intuitive collection navigation.",
        solution:
          "Built curated 'Complete the Table' shoppable hero sections boosting multi-SKU basket building.",
      },
      {
        id: "insulated-bottle-crosssell",
        sku: "APL-404",
        title: "GlacierSeal Vacuum Flask Comparison Matrix",
        categoryTag: "Outdoor Hydration",
        description:
          "Technical cutaway A+ graphics proving 24-hour ice retention, copper inner lining, and cap compatibility across sizes.",
        image: "/photos/p/insulated-bottle-crosssell.webp",
        specs: ["Cutaway Thermal Layer", "Size Volume Guide", "Leak-Proof Callouts"],
        metric: "+41% Average Ticket",
        turnaround: "4 Days",
        details: [
          "Illustrated 18/8 food-grade steel, copper insulation foil, and vacuum chamber walls cleanly.",
          "Compared 500ml commute, 750ml gym, and 1L trail bottles side by side.",
          "Integrated direct cap-accessory cross-links inside the comparison chart.",
        ],
        challenge:
          "Customers often guess bottle capacity wrong and buy cheaper bottles when insulation claims lack engineering visuals.",
        solution:
          "Added real-world cupholder fit tests and layered thermal cross-sections inside Module 2.",
      },
      {
        id: "specialty-loose-tea-aplus",
        sku: "APL-405",
        title: "Darjeeling Reserve Loose Tea Premium A+ Modules",
        categoryTag: "Specialty Beverages",
        description:
          "Calm editorial A+ modules pairing estate flush calendars, steep temperature charts, and plastic-free pyramid sachet notes.",
        image: "/photos/p/specialty-loose-tea-aplus.webp",
        specs: ["Brew Temp Matrix", "Flush Harvest Map", "Gift Tin Tiering"],
        metric: "+36% Subscribe & Save",
        turnaround: "4 Days",
        details: [
          "Visualized First Flush, Second Flush, and Autumnal flavor intensities cleanly.",
          "Designed caffeine-level dots and ideal steeping time icons beside each tea blend.",
          "Showcased airtight tin refill pouches to drive repeat Subscribe & Save enrollments.",
        ],
        challenge:
          "Non-connoisseur shoppers feel intimidated by loose-leaf tea grades and default back to mass-market tea bags.",
        solution:
          "Created approachable flavor-pair charts and clear spoon-to-water brew visuals removing guesswork.",
      },
    ],
  },

  "3d-modeling": {
    slug: "3d-modeling",
    title: "3D Model & Animations",
    category: "3D & CGI Studio",
    tagline:
      "CAD-accurate photoreal CGI renders, exploded engineering breakdowns, and lightweight glTF/USDZ AR viewer assets.",
    heroImage: "/photos/s/3d-modeling-0.webp",
    turnaround: "5–8 Business Days",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "WebAR & Shopify glTF / USDZ",
        desc: "Draco-compressed PBR meshes under 5MB ready for native iOS/Android 3D spin viewers.",
      },
      {
        title: "Exploded Engineering Renders",
        desc: "Internal PCBs, acoustic drivers, hinges, and battery stacks rendered beyond physical lenses.",
      },
      {
        title: "Zero-Reshoot Variant Packs",
        desc: "Swap anodized metals, fabrics, or wood finishes instantly via procedural materials.",
      },
      {
        title: "8K Stills & Loop Animations",
        desc: "Ultra-sharp Blender Cycles / Octane renders ready for billboard and web hero use.",
      },
    ],
    items: [
      {
        id: "anc-earbuds-exploded-cgi",
        sku: "CGI-501",
        title: "SonicPods Exploded Acoustic Assembly Render",
        categoryTag: "Hardware X-Ray CGI",
        description:
          "Translucent acoustic shell reveal isolating 11mm beryllium drivers, beamforming mics, and Qi charging coils.",
        image: "/photos/3d-earbuds.webp",
        specs: ["STEP CAD Import", "4K PBR Maps", "Exploded Sequence"],
        metric: "+57% Tech Trust",
        turnaround: "7 Days",
        details: [
          "Converted native engineering STEP tolerances into smooth subdivision hero surfaces.",
          "Rendered translucent smoked polycarbonate housings to spotlight internal copper traces.",
          "Output both still exploded PDP infographics and 10-second loop animations.",
        ],
        challenge:
          "True wireless earbuds look identical externally, making acoustic upgrades invisible on standard studio photos.",
        solution:
          "Built animated X-ray explode layers proving internal ANC sensor placement and driver size.",
      },
      {
        id: "custom-mechanical-keyboard-cgi",
        sku: "CGI-502",
        title: "Tactile-75 CNC Mechanical Keyboard CAD Render",
        categoryTag: "Custom Peripherals",
        description:
          "Pre-production photoreal renders showcasing PBT keycap sub-legends, gasket-mount layers, and anodized colorway editions.",
        image: "/photos/p/custom-mechanical-keyboard-cgi.webp",
        specs: ["Keycap Legend UVs", "8 Colorways", "Gasket Layer Cut"],
        metric: "Zero Prototype Wait",
        turnaround: "6 Days",
        details: [
          "Generated 8 anodized chassis colorways before factory tooling left the CNC mill.",
          "Built accurate translucent switch housing shaders with Per-Key RGB emissive glow.",
          "Enabled pre-order launch campaigns 6 weeks ahead of physical mass-production stock.",
        ],
        challenge:
          "Photographing 8 limited-edition keycap and case combos physically costs thousands in pre-production samples.",
        solution:
          "Set up node-based procedural aluminum finishes allowing instant batch colorway renders from one CAD file.",
      },
      {
        id: "ergonomic-mouse-gltf",
        sku: "CGI-503",
        title: "AeroGlide Wireless Mouse WebGL Configurator",
        categoryTag: "Interactive 3D Viewer",
        description:
          "Sub-4MB retopologized glTF mesh featuring real-time scroll-wheel rotation and thumb-button inspection on Shopify.",
        image: "/photos/p/ergonomic-mouse-gltf.webp",
        specs: ["3.8MB glTF + USDZ", "Baked AO Normal Maps", "Shopify AR Ready"],
        metric: "+37% Dwell Time",
        turnaround: "5 Days",
        details: [
          "Reduced 4.2M-poly engineering mesh to a razor-clean 45k-tri game-ready topology.",
          "Baked high-frequency sensor lens and micro-switch textures into clean 2K PBR maps.",
          "Tested frame rates across Safari iOS QuickLook and mid-range Android devices.",
        ],
        challenge:
          "Raw CAD meshes freeze mobile browsers (60MB+) and fail marketplace WebAR file-size limits.",
        solution:
          "Hand-retopologized silhouette edges paired with lossless Draco compression and normal baking.",
      },
      {
        id: "architectural-task-lamp-cgi",
        sku: "CGI-504",
        title: "Lumen Arc Anodized Desk Lamp Raytrace",
        categoryTag: "Architectural Lighting",
        description:
          "Physically accurate IES light-beam falloff study across brass, matte black, and brushed champagne finishes.",
        image: "/photos/p/architectural-task-lamp-cgi.webp",
        specs: ["True IES Light Cone", "Articulated Hinge Rig", "5 Metal Shaders"],
        metric: "+43% B2B Inquiries",
        turnaround: "5 Days",
        details: [
          "Simulated genuine LED Kelvin shifts from warm 2700K study glow to crisp 5000K task beam.",
          "Rigged counterweight arm articulations for clean angle demonstrations.",
          "Rendered clean white-background hero shots indistinguishable from studio photography.",
        ],
        challenge:
          "Real studio strobes overpower the lamp's actual beam, making fixture brightness hard to evaluate.",
        solution:
          "Imported exact manufacturer IES photometry curves into Cycles for physically true beam pools.",
      },
      {
        id: "portable-speaker-mesh-cgi",
        sku: "CGI-505",
        title: "Basalt 360 Bluetooth Speaker Material Study",
        categoryTag: "Acoustic Industrial 3D",
        description:
          "Micro-woven acoustic textile shaders and waterproof IP67 water-droplet simulation stills for hero product pages.",
        image: "/photos/p/portable-speaker-mesh-cgi.webp",
        specs: ["Procedural Knit Weave", "Fluid Droplet Sim", "4K Turntable Loop"],
        metric: "+45% Hero Engagement",
        turnaround: "6 Days",
        details: [
          "Wove custom Yarn-level acoustic fabric bump and anisotropic sheen shaders.",
          "Simulated realistic surface-tension water beads across IP67 waterproof speaker grilles.",
          "Rendered passive bass radiator excursion loops synchronized for PDP tabs.",
        ],
        challenge:
          "Flat bump textures fail close-up inspection on tightly woven speaker fabrics and rubberized bumpers.",
        solution:
          "Built genuine strand-geometry micro-tiles instanced seamlessly over curved enclosures.",
      },
    ],
  },

  "ai-imaging": {
    slug: "ai-imaging",
    title: "AI Imaging Services",
    category: "AI Visual Studio",
    tagline:
      "Geometry-locked AI product twins, infinite campaign environments, and virtual editorial shoots at a fraction of studio cost.",
    heroImage: "/photos/s/ai-imaging-0.webp",
    turnaround: "24–72 Hours",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "100% Product-Locked Twins",
        desc: "Strict mask preservation guaranteeing logos, seams, and hardware never hallucinate.",
      },
      {
        title: "Multi-Climate Editorial Worlds",
        desc: "Mediterranean villas, volcanic rock, alpine snow, or sleek architectural studios overnight.",
      },
      {
        title: "Diverse Virtual Lookbooks",
        desc: "AI-composited regional model casting localized for US, EU, and Indian ad markets.",
      },
      {
        title: "4K Upscaled Color Grading",
        desc: "Matched shadow physics, contact reflections, and grain uniformity ready for print or Meta.",
      },
    ],
    items: [
      {
        id: "oud-perfume-obsidian-scene",
        sku: "AI-601",
        title: "Oud Mystique Eau de Parfum Volcanic Twin",
        categoryTag: "Luxury Fragrance AI",
        description:
          "Crystal perfume flacon composited over obsidian basalt shards, drifting amber smoke, and golden hour caustic refraction.",
        image: "/photos/ai-perfume.webp",
        specs: ["Exact Bottle Mask", "Caustic Shadow Match", "12 Ad Environments"],
        metric: "78% Cost Saved",
        turnaround: "24 Hours",
        details: [
          "Preserved etched gold emblem and heavy crystal cap geometry pixel-for-pixel.",
          "Generated coordinated volcano, desert dune, and marbled vanity campaign themes.",
          "Matched glass liquid color refraction naturally to each environment backdrop.",
        ],
        challenge:
          "AI tools typically warp fine perfume typography or alter bottle proportions when synthesizing dramatic backgrounds.",
        solution:
          "Used hybrid depth-locked ControlNet lighting passes followed by untouched original bottle compositing.",
      },
      {
        id: "luxury-lipstick-editorial-ai",
        sku: "AI-602",
        title: "Velvet Crimson Matte Lipstick Editorial Scene",
        categoryTag: "Color Cosmetics AI",
        description:
          "Pigment-accurate lipstick bullets placed across sculptural satin ribbons, terrazzo plinths, and macro beauty lighting.",
        image: "/photos/p/luxury-lipstick-editorial-ai.webp",
        specs: ["Shade Hex Lock", "18 Seasonal Scenes", "A/B Creative Feed"],
        metric: "3.3x Creative Velocity",
        turnaround: "48 Hours",
        details: [
          "Protected exact Pantone pigment value of all 8 lip shades across cool and warm lights.",
          "Produced Valentine, Festive Gold, and Clean Everyday scenes from a single phone snapshot.",
          "Delivered ready-to-launch Meta Advantage+ creative batches weekly.",
        ],
        challenge:
          "Color-cosmetics brands cannot afford AI filters that slightly shift coral, berry, or crimson lip shades.",
        solution:
          "Enforced strict LAB color masking over product pigment pixels while regenerating only external staging.",
      },
      {
        id: "mascara-macro-backdrop-ai",
        sku: "AI-603",
        title: "LashLift Waterproof Mascara Abstract Backdrop",
        categoryTag: "Beauty & Eye Care",
        description:
          "Sculptural water splash, silk drapery, and glossy geometric pedestal worlds surrounding untouched studio packshots.",
        image: "/photos/p/mascara-macro-backdrop-ai.webp",
        specs: ["Splash Physics Gen", "Wand Macro Clarity", "Zero Text Warp"],
        metric: "-72% Shoot Overhead",
        turnaround: "36 Hours",
        details: [
          "Replaced plain white supplier packshots with zero-gravity waterproof splash visuals.",
          "Kept silicon brush bristles and printed tube lettering 100% optical original.",
          "Built coordinated influencer teaser frames matching brand Pantone accents.",
        ],
        challenge:
          "Physical high-speed water splash photography requires tank rigs, strobes, and full-day retouching per SKU.",
        solution:
          "Synthesized specular splash arcs matched precisely to original key-light direction and tube reflections.",
      },
      {
        id: "eyewear-sunlit-concrete-ai",
        sku: "AI-604",
        title: "Solstice Acetate Sunglasses Architectural Light",
        categoryTag: "Eyewear Campaigns",
        description:
          "Tortoise-shell frames placed onto travertine colonnades with crisp Venetian blind shadows and Mediterranean heat haze.",
        image: "/photos/p/eyewear-sunlit-concrete-ai.webp",
        specs: ["Lens Reflection Swap", "Hard Cast Shadows", "Lookbook Batch"],
        metric: "+41% Campaign ROAS",
        turnaround: "48 Hours",
        details: [
          "Generated palm leaf shadows and golden architecture across flat showroom eyewear shots.",
          "Mapped believable palm horizon reflections organically onto curved polarized lenses.",
          "Launched entire summer lookbook across 14 frame silhouettes in two days.",
        ],
        challenge:
          "Studio sunglasses photos reflect indoor umbrellas inside dark lenses, immediately breaking outdoor illusion.",
        solution:
          "Synthesized environment-matched sky and cornice reflections inside lens masks before final grading.",
      },
      {
        id: "leather-tote-atelier-ai",
        sku: "AI-605",
        title: "Florence Pebbled Leather Tote Lifestyle AI Twin",
        categoryTag: "Leather Goods & Travel",
        description:
          "Full-grain handbags placed effortlessly into Parisian cafe terraces, airport lounges, and minimalist marble lobbies.",
        image: "/photos/p/leather-tote-atelier-ai.webp",
        specs: ["Stitching Preservation", "Contact Shadow Cast", "Multilingual Crops"],
        metric: "4x Scene Variety",
        turnaround: "48 Hours",
        details: [
          "Kept pebbled leather pore texture, brass hardware, and contrast stitching completely original.",
          "Placed grounded soft ambient-occlusion shadows beneath bag bases for zero 'cut-and-paste' look.",
          "Generated localized travel backdrops tailored to EU, UK, and US ad audiences.",
        ],
        challenge:
          "On-location European cafe and hotel shoots for 10 leather SKUs require expensive travel and location permits.",
        solution:
          "Relit studio handbag plates under matched afternoon sun and seeded bespoke cafe table environments.",
      },
    ],
  },

  "ecommerce-management": {
    slug: "ecommerce-management",
    title: "E-commerce Store Management",
    category: "Marketplace Growth",
    tagline:
      "End-to-end Amazon, Flipkart, Myntra, and Walmart catalog architecture, Buy-Box defense, and ACOS-disciplined PPC scaling.",
    heroImage: "/photos/s/ecommerce-management-0.webp",
    turnaround: "Ongoing & Sprint Ops",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "SEO Titles & Parent-Child Trees",
        desc: "Browse-node auditing, clean variation merges, and backend search term indexing.",
      },
      {
        title: "Sponsored Ads & ACOS Control",
        desc: "Granular SP, SB, and SBV bid harvesting keeping wasted ad spend near zero.",
      },
      {
        title: "FBA & Inventory Replenishment",
        desc: "IPI score protection, Stranded Inventory triage, and regional FC split planning.",
      },
      {
        title: "Account Health & Suppression Fixes",
        desc: "Rapid escalation handling for stranded ASINs, GTIN exemptions, and Brand Registry.",
      },
    ],
    items: [
      {
        id: "skincare-omnichannel-catalog",
        sku: "ECM-701",
        title: "DermPure Multi-Variant Fulfillment Catalog",
        categoryTag: "Beauty Catalog Ops",
        description:
          "Unified 140+ cleanser, toner, and SPF listings across Amazon, Nykaa, and Flipkart with strict expiry-lot FBA compliance.",
        image: "/photos/p/skincare-omnichannel-catalog.webp",
        specs: ["140 Active SKUs", "FEFO Expiry Tracking", "Brand Registry Shield"],
        metric: "+135% GMV in 90d",
        turnaround: "Active Monthly",
        details: [
          "Merged fragmented 50ml, 100ml, and value-duo listings into high-review Parent trees.",
          "Eliminated unauthorized reseller hijacks via Automated Brand Registry IP monitoring.",
          "Built regional fulfillment forecasts preventing Q4 out-of-stock ranking drops.",
        ],
        challenge:
          "Duplicate listings split customer reviews across isolated ASINs while unmonitored FBA expiry flagged stock.",
        solution:
          "Consolidated variation families via flat-file uploads and configured automated low-DOR restock triggers.",
      },
      {
        id: "living-room-sofa-catalog",
        sku: "ECM-702",
        title: "NordicHome Upholstered Sofa Marketplace SEO",
        categoryTag: "Furniture & Large Parcels",
        description:
          "High-ticket bulky furniture catalog optimization featuring swatch variation selectors, dimension graphics, and freight SLA setups.",
        image: "/photos/p/living-room-sofa-catalog.webp",
        specs: ["Heavy-Bulky Shipping", "Fabric Swatch Matrix", "Return Cut -24%"],
        metric: "4.6x Ad ROAS",
        turnaround: "14 Days Setup",
        details: [
          "Restructured titles around apartment dimension filters (3-seater, Boucle, Modular) buyers search daily.",
          "Embedded crisp Doorway-Clearance & Assembly Guides reducing oversized carrier returns.",
          "Tuned Sponsored Brands Video placements on competitor luxury furniture keywords.",
        ],
        challenge:
          "High freight return penalties wipe out furniture margin whenever buyers misjudge sofa depth or doorway fit.",
        solution:
          "Mandated blueprint dimension callouts in slot 2 alongside clear color-calibrated fabric swatch selectors.",
      },
      {
        id: "accent-chair-fba-inventory",
        sku: "ECM-703",
        title: "Boucle Accent Chair Heavy-Bulky FBA Ops",
        categoryTag: "Marketplace Logistics",
        description:
          "Regional warehouse allocation and dimensional-weight packaging optimization trimming FBA fulfillment fees per unit.",
        image: "/photos/accent-chair.webp",
        specs: ["Dim-Weight Trim", "Multi-FC Restock", "Browse Node Audit"],
        metric: "-18% Fulfillment Cost",
        turnaround: "10 Days Audit",
        details: [
          "Audited box cubic dimensions and knocked-down leg nesting to drop one full oversize tier.",
          "Allocated inventory across West, North, and South fulfillment zones for Next-Day Prime badges.",
          "Recovered suppressed category browse nodes restoring organic Rank #4 positions.",
        ],
        challenge:
          "Slightly oversized carton flaps pushed the chair into an expensive tier, costing an extra \$14 per shipped order.",
        solution:
          "Re-engineered outer carton packing specs and challenged Amazon cubiscan weights with verified measurement tickets.",
      },
      {
        id: "bedside-table-variation-tree",
        sku: "ECM-704",
        title: "Oak & Walnut Nightstand Parent-Child Listing",
        categoryTag: "Catalog Cleanup",
        description:
          "Clean multi-wood finish variation tree, flat-pack assembly badges, and high-intent long-tail bedroom keyword indexing.",
        image: "/photos/p/bedside-table-variation-tree.webp",
        specs: ["Flat-File Merge", "Zero Suppressions", "Competitor Conquest"],
        metric: "+68% Organic Traffic",
        turnaround: "7 Days",
        details: [
          "Unified Oak, Walnut, Ash, and Ebony nightstands under one 480-review shared parent ASIN.",
          "Eliminated duplicate attribute errors blocking Prime Day deal eligibility.",
          "Captured high-intent 'mid-century solid wood nightstand' search impressions.",
        ],
        challenge:
          "Broken CSV attributes stranded 2 popular finishes and excluded the entire catalog from seasonal Lightning Deals.",
        solution:
          "Rebuilt catalog feed schemas cleanly inside Seller Central with compliant GTIN mappings.",
      },
      {
        id: "outdoor-pack-ppc-scaling",
        sku: "ECM-705",
        title: "Alpine 40L Trekking Pack Marketplace Growth",
        categoryTag: "Sports & Travel PPC",
        description:
          "Full-funnel Amazon PPC restructure isolating broad discovery, exact hero rank defense, and defensive ASIN targeting.",
        image: "/photos/p/outdoor-pack-ppc-scaling.webp",
        specs: ["Single-KW Campaigns", "TACoS Tracking", "Peak Season Pacing"],
        metric: "14.2% TACoS",
        turnaround: "Active Monthly",
        details: [
          "Harvested 90-day Search Term Reports, negating bleeding generic luggage clicks immediately.",
          "Pushed exact-match organic rank into Top 3 slots for core 'carry-on trekking backpack' terms.",
          "Deployed Sponsored Display retargeting closing fence-sitting travel shoppers within 14 days.",
        ],
        challenge:
          "Auto campaigns wasted 42% of ad budget on broad 'school bag' terms with under 1% buyer conversion.",
        solution:
          "Rebuilt strict match-type isolation campaigns paired with daily bid rules by conversion rate tier.",
      },
    ],
  },

  "ui-ux-design": {
    slug: "ui-ux-design",
    title: "UI/UX Designing",
    category: "Product & Experience",
    tagline:
      "Figma design systems, mobile-first conversion funnels, and tactile interactive shopping flows built from UX telemetry.",
    heroImage: "/photos/s/ui-ux-design-0.webp",
    turnaround: "4–7 Business Days",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "Tokenized Figma Systems",
        desc: "Variables, responsive Auto-Layout frames, spacing scales, and WCAG AA contrast states.",
      },
      {
        title: "Slide-Out Cart & Upsell Flows",
        desc: "Frictionless drawer carts with progress shipping bars and one-click complementary add-ons.",
      },
      {
        title: "Interactive Variant Configurators",
        desc: "Color swatches, bundle builders, and fit finders validated before front-end code.",
      },
      {
        title: "Interactive Dev Handoff",
        desc: "Clickable Figma prototypes complete with micro-interaction timing specs.",
      },
    ],
    items: [
      {
        id: "omnichannel-checkout-figma",
        sku: "UIX-801",
        title: "LuxCart Modular D2C Design System",
        categoryTag: "Design System",
        description:
          "Unified 64-component Shopify Figma library spanning mega-menus, quick-add cards, slide-out carts, and editorial PDPs.",
        image: "/photos/ui-ux-showcase.webp",
        specs: ["64 Figma Components", "Auto-Layout 5.0", "WCAG AA Verified"],
        metric: "+34% Mobile CVR",
        turnaround: "7 Days",
        details: [
          "Standardized button states, badge chips, and card aspect ratios across light/dark surfaces.",
          "Eliminated full-page cart redirects via an instant slide-over reward drawer.",
          "Reduced engineering UI QA cycles by handing off tokenized JSON CSS variables.",
        ],
        challenge:
          "Patchwork Shopify apps injected conflicting buttons and mismatched fonts, shattering buyer trust mid-checkout.",
        solution:
          "Replaced disconnected widgets with a unified, thumb-reachable Figma component library.",
      },
      {
        id: "tablet-stylus-configurator-ui",
        sku: "UIX-802",
        title: "ProSlate Tablet & Stylus Bundle Configurator UI",
        categoryTag: "Guided Hardware UX",
        description:
          "Step-by-step hardware builder guiding creators through storage capacity, nano-matte glass, and magnetic stylus pairings.",
        image: "/photos/tablet-stylus.webp",
        specs: ["3-Step Spec Wizard", "Live Price Ledger", "Spec Tooltips"],
        metric: "+41% Bundle Attach",
        turnaround: "5 Days",
        details: [
          "Designed sticky summary bars showing compatibility guarantees as specs update live.",
          "Built visual storage comparators translating '256GB vs 1TB' into real illustration project capacity.",
          "Raised magnetic keyboard & spare nib attach rates inside step 3 without modal clutter.",
        ],
        challenge:
          "Shoppers abandoned complex spec dropdowns due to uncertainty over stylus generation compatibility.",
        solution:
          "Auto-filtered compatible accessories inside a guided 3-tap configurator drawer.",
      },
      {
        id: "smartwatch-strap-picker-ux",
        sku: "UIX-803",
        title: "PulseOS Interactive Watch & Band Builder UX",
        categoryTag: "Wearable E-commerce UX",
        description:
          "Tap-to-swap bezel and fluoroelastomer/leather strap studio tuned for instant one-handed mobile browsing.",
        image: "/photos/smartwatch-band.webp",
        specs: ["Bottom Thumb Bar", "Instant Swatch Swap", "Case Size Toggle"],
        metric: "-28% Cart Abandon",
        turnaround: "5 Days",
        details: [
          "Positioned case size (41mm vs 45mm) and band material tabs right above the mobile thumb zone.",
          "Previewed wrist-scale measurements side by side for petite and wide wrists.",
          "Supported 1-click gift engraving previews inline above the Add to Bag CTA.",
        ],
        challenge:
          "Standard horizontal variant pills push mobile users to scroll endlessly to compare case colors against straps.",
        solution:
          "Locked a pinned top watch canvas over a compact horizontal strap carousel.",
      },
      {
        id: "yoga-membership-booking-ui",
        sku: "UIX-804",
        title: "Sattva Movement Kit & Class Flow Redesign",
        categoryTag: "Wellness & Lifestyle UX",
        description:
          "Calm editorial storefront uniting cork mat bundles with instructor-led onboarding playlists and trial pass signups.",
        image: "/photos/p/yoga-membership-booking-ui.webp",
        specs: ["Editorial Grid", "Tiered Mat Finder", "Soft Motion Specs"],
        metric: "+53% Starter Packs",
        turnaround: "6 Days",
        details: [
          "Built a 4-question floor-surface and practice-intensity finder recommending ideal mat grip thickness.",
          "Blended serene editorial typography with clean sticky Add-to-Bag controls.",
          "Paired starter kits seamlessly with zero-friction digital video pass redemption.",
        ],
        challenge:
          "Beginners struggled to choose between 3mm travel, 5mm studio, and grip cork mats using generic spec lists.",
        solution:
          "Introduced an intuitive practice-quiz card leading directly to a pre-bundled kit.",
      },
      {
        id: "botanical-serum-quiz-funnel",
        sku: "UIX-805",
        title: "FloraLab Personal Regimen Quiz & Cart Drawer",
        categoryTag: "Skincare Funnel UX",
        description:
          "High-converting 45-second skin diagnostic quiz outputting AM/PM routine tiers with subscribe-and-save toggles.",
        image: "/photos/p/botanical-serum-quiz-funnel.webp",
        specs: ["60-Sec Skin Quiz", "Routine Tier Cards", "Sub Save Toggle"],
        metric: "+62% Quiz CVR",
        turnaround: "5 Days",
        details: [
          "Designed progress-bar quiz micro-interactions celebrating skin concern clarity without fatigue.",
          "Presented a 3-product routine card alongside a single-click 'Add Full Routine (Save 20%)' CTA.",
          "Clarified 30-day vs 60-day auto-delivery cadence clearly to build subscription trust.",
        ],
        challenge:
          "Long 18-step skincare quizzes caused 65% drop-off before email capture or product reveal.",
        solution:
          "Trimmed questions down to 5 high-signal visual taps delivering an instant custom routine card.",
      },
    ],
  },

  "quick-commerce": {
    slug: "quick-commerce",
    title: "Quick Commerce Onboarding",
    category: "10-Min Delivery Growth",
    tagline:
      "Fast-track Blinkit, Zepto, and Swiggy Instamart onboarding, impulse-ready thumbnails, and hyperlocal dark-store velocity.",
    heroImage: "/photos/s/quick-commerce-0.webp",
    turnaround: "3–5 Business Days",
    hasProductCatalog: true,
    deliverables: [
      {
        title: "Thumb-Scale 120px Packshots",
        desc: "Zero-whitespace hero framing engineered to read pack size and flavor inside dense app grids.",
      },
      {
        title: "Blinkit / Zepto Brand Launch",
        desc: "FSSAI, MRP, GTIN/EAN barcode verification, and dark-store portal catalog readiness.",
      },
      {
        title: "Instant-Occasion Bundle SKUs",
        desc: "Single-serve, party pack, and late-night craving combos maximizing dark-store basket share.",
      },
      {
        title: "City Cluster Demand Heatmaps",
        desc: "Pin-code dark-store inventory allocation prioritizing zero-stockout peak hours.",
      },
    ],
    items: [
      {
        id: "artisan-breakfast-darkstore",
        sku: "QCM-901",
        title: "Morning Ritual Breakfast Kit 10-Min Listing",
        categoryTag: "Breakfast & Dairy",
        description:
          "Clean Blinkit and Zepto packshot framing with large gram-weight callouts crafted for 7 AM morning impulse orders.",
        image: "/photos/p/artisan-breakfast-darkstore.webp",
        specs: ["Dark-Store Ready", "120px Thumb Crop", "Morning Peak Ads"],
        metric: "+64% City Velocity",
        turnaround: "4 Days",
        details: [
          "Enlarged hero jar, granola pouch, and net weight badge to dominate 2-column mobile app rows.",
          "Completed GS1 EAN barcodes, FSSAI compliance overlays, and shelf-life declaration setups.",
          "Activated 6 AM–10 AM keyword bids around 'healthy breakfast' and 'quick oats'.",
        ],
        challenge:
          "Tiny horizontal product photos look indistinguishable on dark-store search screens, losing clicks to big FMCG packs.",
        solution:
          "Cropped at 92% frame fill with sharp front-facing gram-weight badges for instant thumb recognition.",
      },
      {
        id: "fresh-produce-blinkit-sku",
        sku: "QCM-902",
        title: "FarmCrate Organic Greens Cold-Chain Onboarding",
        categoryTag: "Fresh Produce Q-Com",
        description:
          "Hydration-lock hydro-cooled vegetable punnet listings structured for Zepto and Instamart chilled Mother-Hubs.",
        image: "/photos/fresh-grocery-crate.webp",
        specs: ["Chilled Hub Routing", "Harvest Batch Tag", "Zero-Stockout Replenish"],
        metric: "98.4% Fill Rate",
        turnaround: "5 Days",
        details: [
          "Cleared chilled Mother-Hub cold-chain QA thresholds across Tier-1 metro dark-store spokes.",
          "Created clear 'Pesticide-Free • Hydroponic • 250g' pill overlays safe for small grocery cards.",
          "Automated 48-hour spoilage replacement rules protecting fresh category ratings.",
        ],
        challenge:
          "Short-shelf-life greens suffer steep hub rejections if morning PO delivery windows slip even by 90 minutes.",
        solution:
          "Established split morning dock schedules paired with bright moisture-crisp thumbnail upgrades.",
      },
      {
        id: "artisan-gelato-tub-qcom",
        sku: "QCM-903",
        title: "Gelateria Frozen Tub Freezer-Safe Packshots",
        categoryTag: "Frozen Desserts",
        description:
          "Scoop-ready freezer dessert listings and late-night craving flavor carousels lifting impulse evening orders.",
        image: "/photos/p/artisan-gelato-tub-qcom.webp",
        specs: ["-18°C Cold Chain", "Flavor Lid Callouts", "Evening Daypart Bids"],
        metric: "3.2x Weekend Sales",
        turnaround: "3 Days",
        details: [
          "Paired clean lid-off pint scoops beside closed tub branding so shoppers immediately taste flavor richness.",
          "Highlighted 125ml single-indulgence vs 500ml sharing pint price tiers cleanly.",
          "Focused promotional coupon bursts strictly during Friday–Sunday 8 PM–1 AM dessert peaks.",
        ],
        challenge:
          "Closed ice-cream tubs on white backgrounds hide swirl textures and lose late-night dessert browsers.",
        solution:
          "Heroed spoon-dip macro texture inserts right alongside compliant upright tubs.",
      },
      {
        id: "gourmet-ramen-meal-kit",
        sku: "QCM-904",
        title: "Umami Instant Craft Ramen Bowl Q-Com Pack",
        categoryTag: "Ready-to-Eat Meals",
        description:
          "5-minute preparation callouts, spice-meter badges, and late-night ramen bundle architecture across Swiggy Instamart.",
        image: "/photos/gourmet-bowl.webp",
        specs: ["Prep Time Badge", "Spice Level Icon", "2-Pack Saver SKU"],
        metric: "+51% Repeat Rate",
        turnaround: "4 Days",
        details: [
          "Placed unmistakable 'Ready in 4 Mins' clock badge inside carousel frame 2.",
          "Bundled chilli-oil sachets with soft-boiled egg add-on cross-sells in search listings.",
          "Tested dark-store assortment across college hostel and IT park pin-codes first.",
        ],
        challenge:
          "Shoppers comparing \$3 craft noodles against \$0.50 instant packs bail unless garnish and broth quality pop immediately.",
        solution:
          "Showcased steaming bowl topping abundance and clean allergen/spice icons in first 2 swipe slots.",
      },
      {
        id: "pet-treats-10min-essentials",
        sku: "QCM-905",
        title: "TailWag Freeze-Dried Pet Treats Dark-Store SKU",
        categoryTag: "Pet Care Express",
        description:
          "Grain-free dog and cat treat listings sized for emergency pet supply top-ups in 10-minute delivery corridors.",
        image: "/photos/p/pet-treats-10min-essentials.webp",
        specs: ["Breed Age Callout", "Pouch Weight Icon", "Pet Top-Up Ads"],
        metric: "+72% New Buyers",
        turnaround: "3 Days",
        details: [
          "Added bold 'All Breeds • Single Ingredient • 100g' pill overlays readable on compact mobile feeds.",
          "Cleared veterinary nutritional declaration compliance fields across Zepto and Blinkit.",
          "Targeted evening dog-walk hours in dense residential apartment pin-codes.",
        ],
        challenge:
          "Pet parents buy treats impulsively on Q-commerce only when breed suitability and protein source read at a glance.",
        solution:
          "Front-loaded clear dog/cat badge icons and raw protein provenance on image #1.",
      },
    ],
  },

  "web-development": {
    slug: "web-development",
    title: "Website Development & Management",
    category: "Web Engineering",
    tagline:
      "Production Shopify Hydrogen builds, Next.js storefronts, custom B2B portals, and sub-second edge performance engineering.",
    heroImage: "/photos/s/web-development-0.webp",
    turnaround: "2–4 Weeks",
    hasProductCatalog: false,
    deliverables: [
      {
        title: "Custom Next.js & Hydrogen Apps",
        desc: "Edge-rendered TypeScript storefronts achieving 95+ Core Web Vitals on mobile.",
      },
      {
        title: "Headless CMS & ERP Webhooks",
        desc: "Bi-directional inventory, tax, and order fulfillment APIs without brittle middleware.",
      },
      {
        title: "Zero-Downtime Migrations",
        desc: "URL-safe 301 redirect maps protecting organic search equity during platform moves.",
      },
      {
        title: "Continuous Security & Releases",
        desc: "Automated Playwright regression checks, uptime alerting, and weekly feature sprints.",
      },
    ],
    items: [
      {
        id: "headless-shopify-architecture",
        sku: "WEB-1001",
        title: "Headless Shopify Hydrogen Storefront",
        categoryTag: "Storefront Engineering",
        description:
          "Global edge-cached Next.js commerce frontend wired cleanly to Shopify Storefront GraphQL with instant route transitions.",
        image: "/photos/p/headless-shopify-architecture.webp",
        specs: ["Next.js 16 Edge", "GraphQL Storefront", "99 Lighthouse"],
        metric: "0.8s LCP Speed",
        turnaround: "3 Weeks",
        details: [
          "Replaced bloated 24-script Liquid themes with clean modular server components.",
          "Built optimistic cart mutations eliminating full-page spinner delays on cellular data.",
          "Integrated multi-currency edge middleware for US, UK, UAE, and IN visitors.",
        ],
        challenge:
          "Heavy third-party Shopify scripts pushed Time-to-Interactive past 5.4s on mobile ad clicks.",
        solution:
          "Migrated frontend rendering to distributed edge nodes with native image preloading.",
      },
      {
        id: "nextjs-b2b-wholesale-portal",
        sku: "WEB-1002",
        title: "B2B Bulk Order & Tiered Pricing Portal",
        categoryTag: "B2B Commerce",
        description:
          "Gated distributor portal supporting NET-30 invoicing, MOQ matrix ordering, and CSV bulk SKU uploads.",
        image: "/photos/p/nextjs-b2b-wholesale-portal.webp",
        specs: ["SSO Dealer Auth", "Quick-Order Grid", "NET-30 Ledger"],
        metric: "-65% Order Admin",
        turnaround: "4 Weeks",
        details: [
          "Built keyboard-navigable matrix order sheets letting retailers fill 50-line POs in under 60 seconds.",
          "Automated volume discount tiers, GST/VAT tax validation, and PDF pro-forma invoice downloads.",
          "Enabled sales reps to impersonate accounts cleanly for assisted wholesale onboarding.",
        ],
        challenge:
          "Wholesale buyers emailed messy spreadsheets weekly, causing manual SKU typos and slow quote approvals.",
        solution:
          "Launched a self-serve B2B portal synced live with ERP customer credit limits.",
      },
      {
        id: "custom-erp-inventory-sync",
        sku: "WEB-1003",
        title: "Real-Time Warehouse & Order Webhook Engine",
        categoryTag: "Backend Integrations",
        description:
          "Fault-tolerant TypeScript queue synchronizing stock counts between NetSuite, Shiprocket, and D2C channels.",
        image: "/photos/p/custom-erp-inventory-sync.webp",
        specs: ["Idempotent Queues", "Multi-Node Split", "99.98% Uptime"],
        metric: "Zero Oversells",
        turnaround: "2 Weeks",
        details: [
          "Eliminated flash-sale overselling by reserving stock atomically at checkout initiation.",
          "Built automated retry dead-letter queues and Slack alerting for failed tracking pushes.",
          "Split multi-warehouse orders transparently to the closest regional dispatch node.",
        ],
        challenge:
          "Hourly cron scripts lagged during influencer drops, selling out-of-stock SKUs across 4 channels.",
        solution:
          "Replaced polling crons with sub-second event-driven webhook workers.",
      },
      {
        id: "edge-cached-magazine-cms",
        sku: "WEB-1004",
        title: "Global Editorial D2C Publication & Store",
        categoryTag: "Content + Commerce",
        description:
          "Shoppable Sanity CMS editorial platform weaving interactive lookbook stories directly into instant-buy side carts.",
        image: "/photos/p/edge-cached-magazine-cms.webp",
        specs: ["Sanity Studio v3", "Shoppable Hotspot", "ISR Revalidation"],
        metric: "+44% Article CVR",
        turnaround: "3 Weeks",
        details: [
          "Embedded live pricing, stock badges, and variant drawers directly inside magazine blocks.",
          "Configured on-demand ISR so editorial team publishes go live globally in under 3 seconds.",
          "Optimized JSON-LD Article and Product structured data driving rich search snippets.",
        ],
        challenge:
          "Static blog posts stranded readers on disconnected WordPress subdomains with zero path to purchase.",
        solution:
          "Unified editorial content and commerce cart state inside one shared React router.",
      },
      {
        id: "subscription-box-web-platform",
        sku: "WEB-1005",
        title: "Recurring Wellness Portal & Billing Flow",
        categoryTag: "Subscription Engineering",
        description:
          "Self-serve member portal allowing subscribers to swap flavors, skip boxes, or add one-time upgrades frictionlessly.",
        image: "/photos/p/subscription-box-web-platform.webp",
        specs: ["Stripe & Razorpay", "1-Click Skip Flow", "Passwordless OTP"],
        metric: "-31% Monthly Churn",
        turnaround: "3 Weeks",
        details: [
          "Implemented passwordless magic-link login so mobile members adjust orders in two taps.",
          "Built proactive SMS 'Swap Before Charge' windows 72 hours ahead of renewal billing.",
          "Added 1-click impulse add-on tiles exclusively inside upcoming box previews.",
        ],
        challenge:
          "Subscribers frustrated by forced login passwords simply emailed support or issued bank cancellations.",
        solution:
          "Deployed frictionless OTP member links paired with instant box pause/swap controls.",
      },
    ],
  },

  "app-development": {
    slug: "app-development",
    title: "App Development",
    category: "Mobile Engineering",
    tagline:
      "Native-feel iOS and Android React Native commerce apps, offline POS retail companions, and Bluetooth hardware ecosystems.",
    heroImage: "/photos/s/app-development-0.webp",
    turnaround: "3–6 Weeks",
    hasProductCatalog: false,
    deliverables: [
      {
        title: "React Native iOS & Android",
        desc: "60fps gesture navigation compiled cleanly from one shared TypeScript codebase.",
      },
      {
        title: "Native Pay & Biometric Auth",
        desc: "Apple Pay, Google Pay, UPI intent handoffs, and FaceID session locks.",
      },
      {
        title: "Rich Push & Deep Linking",
        desc: "Abandoned-bag notifications and universal links landing directly inside app SKUs.",
      },
      {
        title: "App Store & Play Submission",
        desc: "End-to-end review guidelines, privacy manifests, and OTA patch pipelines.",
      },
    ],
    items: [
      {
        id: "ios-android-loyalty-app",
        sku: "APP-1101",
        title: "React Native VIP Loyalty & Drop App",
        categoryTag: "Mobile Flagship App",
        description:
          "Branded iOS and Android shopping companion rewarding repeat buyers with early-access drop timers and 1-tap Wallet passes.",
        image: "/photos/p/ios-android-loyalty-app.webp",
        specs: ["Apple Pay / UPI", "Universal Links", "Live Drop Countdown"],
        metric: "+66% Repeat AOV",
        turnaround: "5 Weeks",
        details: [
          "Integrated Apple Wallet & Google Wallet member cards with real-time points balances.",
          "Cut checkout to 2 taps using pre-saved shipping profiles and biometric payment sheet.",
          "Sent segmented restock and limited drop alerts achieving 38% average open rates.",
        ],
        challenge:
          "Paid acquisition costs surged while repeat web buyers only purchased when discount emails escaped spam.",
        solution:
          "Built a dedicated mobile flagship app turning best buyers into instant push-notified VIPs.",
      },
      {
        id: "instant-tap-pos-terminal",
        sku: "APP-1102",
        title: "Retail Pop-Up Omnichannel POS Companion",
        categoryTag: "Retail POS Engineering",
        description:
          "Offline-resilient tablet register syncing contactless card taps, store pickups, and digital SMS receipts live to online inventory.",
        image: "/photos/p/instant-tap-pos-terminal.webp",
        specs: ["Offline SQLite Cache", "NFC Tap-to-Pay", "Barcode Camera Scan"],
        metric: "14s Avg Checkout",
        turnaround: "4 Weeks",
        details: [
          "Queued offline pop-up transactions safely in SQLite during trade-show Wi-Fi dropouts.",
          "Awarded omnichannel loyalty points seamlessly across web and physical pop-up registers.",
          "Replaced thermal paper rolls with eco-friendly WhatsApp & email branded receipts.",
        ],
        challenge:
          "Weekend trade-show stalls lost queues whenever congested cellular booths dropped browser checkout tabs.",
        solution:
          "Engineered an offline-first tablet register syncing background batches automatically upon reconnect.",
      },
      {
        id: "connected-home-aroma-app",
        sku: "APP-1103",
        title: "BLE Smart Aroma Diffuser Control App",
        categoryTag: "IoT Companion App",
        description:
          "Bluetooth Low Energy consumer mobile app scheduling scent mist intensity, LED mood hues, and oil refill reminders.",
        image: "/photos/p/connected-home-aroma-app.webp",
        specs: ["BLE 5.3 Pairing", "Scent Schedules", "1-Tap Refill Cart"],
        metric: "4.8★ App Rating",
        turnaround: "6 Weeks",
        details: [
          "Delivered reliable sub-2-second BLE hardware onboarding across iOS and fragmented Android chipsets.",
          "Estimated remaining bottle oil volume by tracking cumulative mist duration hours.",
          "Linked low-oil notifications straight to one-tap fragrance cartridge reorders.",
        ],
        challenge:
          "Hardware diffuser brands often receive 2-star reviews caused purely by clunky third-party OEM control apps.",
        solution:
          "Built a calm, responsive native-feel control app turning device owners into automated refill subscribers.",
      },
      {
        id: "connected-fitness-tracker-app",
        sku: "APP-1104",
        title: "Strength & Kettlebell Workout Telemetry App",
        categoryTag: "Connected Fitness",
        description:
          "Offline-ready training log, rest-interval timer, and guided equipment program player built for home gym brands.",
        image: "/photos/p/connected-fitness-tracker-app.webp",
        specs: ["Haptic Rest Timer", "Apple HealthKit", "Offline Video Cache"],
        metric: "4.2x Weekly Active",
        turnaround: "5 Weeks",
        details: [
          "Streamed adaptive HLS coaching loops synced cleanly with background haptics and voice cues.",
          "Integrated Apple HealthKit and Health Connect session exports with user permission.",
          "Unlocked guided program milestones automatically via equipment QR serial verification.",
        ],
        challenge:
          "Home fitness hardware sees declining accessories spend once buyers run out of structured training routines.",
        solution:
          "Paired physical kettlebell purchases with progressive unlockable programming inside a sleek mobile companion.",
      },
      {
        id: "field-merchandising-tablet-app",
        sku: "APP-1105",
        title: "Cross-Platform Store Audit & Scan App",
        categoryTag: "Enterprise Field App",
        description:
          "Field merchandising utility enabling regional retail reps to capture shelf photos, scan damaged stock, and submit instant POs.",
        image: "/photos/p/field-merchandising-tablet-app.webp",
        specs: ["Camera OCR Scan", "Geo-Tagged Audits", "Offline Sync Queue"],
        metric: "3x Faster Audits",
        turnaround: "4 Weeks",
        details: [
          "Auto-read batch numbers and shelf pricing tags using on-device ML Vision barcode scanning.",
          "Compressed and stamped audit photos with GPS pin and timestamp before background upload.",
          "Generated instant regional out-of-stock heatmaps for supply-chain planners.",
        ],
        challenge:
          "Field auditors juggled WhatsApp photo threads and spreadsheets to report retail shelf stockouts daily.",
        solution:
          "Consolidated camera capture, barcode scanning, and emergency restock drafts inside one offline-first app.",
      },
    ],
  },
};

export const allServicesList = Object.values(servicesData);
