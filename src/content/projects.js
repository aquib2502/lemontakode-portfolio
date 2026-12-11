// Structured portfolio content. Add a project here and it appears in /our-work,
// (its case-study page at /case-studies/[slug]) and the homepage (if `featured`) — no page redesign needed.
//
// ACCURACY RULES (from the brief): only `published: true` entries are shown.
// Copy below is carried over from the existing LemontaKode site and has been
// simplified. TODO(owner): confirm status, ownership and public visibility of
// each project, and supply real screenshots / approved outcomes where available.

// Display order matters: the portfolio carousel follows this array (True Path Foundation and TPF Admin first, then the new additions).
export const PROJECT_FILTERS = ["All", "Healthcare", "Logistics", "Operations", "E-commerce", "Media"];

export const PROJECTS = [
  {
    slug: "true-path-foundation",
    published: true,
    featured: true,
    name: "True Path Foundation",
    category: "Healthcare",
    kind: "Public website",
    summary: "An NGO that collected donations through WhatsApp status QR codes and pen-and-paper records, now fully digital and raising ₹1.6 million in under six months.",
    problem:
      "Donations arrived through a QR code shared on WhatsApp status, and every record lived on pen and paper. There was no way for donors to see where money went, and the team could not scale beyond an office and a notebook.",
    built:
      "We digitised the whole organisation: a public donation platform with integrated payment gateways, campaign pages, donor tracking and application state management. In less than six months it collected ₹1.6 million (16 lakh rupees), proof that the system holds up under real money and real traffic.",
    capabilities: ["Payment gateway integration", "Donor tracking", "Campaign management", "Scalable state management"],
    media: { type: "video", src: "/tpfvideo.mp4", poster: "/work/tpf.webp", alt: "Screen recording of the True Path Foundation website" },
    liveUrl: "https://tpfaid.org",
    theme: { bg: "#087bcb", fg: "#ffffff" },
    ratio: "16/10",
    related: ["tpf-admin-dashboard"],
  },
  {
    slug: "tpf-admin-dashboard",
    published: true,
    featured: true,
    name: "TPF Admin Dashboard",
    category: "Operations",
    kind: "Internal system",
    summary: "A 31-module admin system that runs an entire NGO remotely, with no physical office needed.",
    problem:
      "Running an NGO on paper ties every task to an office and a person. Campaigns, donors, disbursements and field work were all tracked by hand, so nothing could be done remotely and it was slow to know where things stood.",
    built:
      "A secure, role-based dashboard with 31 modules covering the whole organisation, from campaigns and donors to disbursements and field activity. Employees now work from anywhere, and the NGO no longer depends on an offline office.",
    capabilities: ["31 admin modules", "Role-based access", "Disbursement tracking", "Campaign publishing", "Remote-ready teams"],
    media: { type: "video", src: "/tpfadmin-video.mp4", alt: "Screen recording of the TPF admin dashboard" },
    liveUrl: null,
    theme: { bg: "#081d3a", fg: "#ffc928" },
    ratio: "4/3",
    related: ["true-path-foundation"],
  },
  {
    slug: "the-trace-express",
    published: true,
    featured: true,
    name: "The Trace Express",
    category: "Logistics",
    kind: "Public website",
    summary: "A shipping platform with many third-party API integrations running through one single backend.",
    problem:
      "Shipping touches many services at once: rates, bookings, customs and tracking, each with its own API, its own payload shape and its own validation rules. Wiring them together usually turns into a tangle.",
    built:
      "One backend that integrates multiple APIs, each with different payloads and validations, behind a single consistent interface. Customers get a rate, handle customs documentation and follow their package without ever seeing the complexity underneath.",
    capabilities: ["Multi-API integration", "Per-API payload validation", "Rate calculation", "Customs support", "Package tracking"],
    media: {
      type: "video",
      src: "/tte-video.mp4",
      poster: "/work/tte.webp",
      alt: "Screen recording of The Trace Express website",
    },
    liveUrl: "https://thetraceexpress.com",
    theme: { bg: "#65a83b", fg: "#081d3a" },
    ratio: "16/10",
    related: ["arna-skincare"],
  },
  {
    slug: "arna-skincare",
    published: true,
    featured: true,
    name: "Arna Skincare",
    category: "E-commerce",
    kind: "Online store",
    summary: "A natural skincare brand's online store, with a product-led storefront that is built to sell.",
    problem:
      "A growing skincare brand with a range of products had no proper storefront. Customers could not browse the range, search for what they needed or buy without going through chat, and the brand's look was not coming through online.",
    built:
      "A full e-commerce site with a product-led hero, search, product catalogue, accounts and cart, plus one-tap WhatsApp contact. Imagery and motion are tuned to the products, so the brand feels as good online as it does in hand.",
    capabilities: ["Product catalogue and search", "Cart and customer accounts", "WhatsApp enquiry", "Brand-led visual design"],
    media: { type: "image", src: "/work/arna.webp", alt: "Hero section of the Arna Skincare website" },
    liveUrl: "https://arnaskincare.in",
    theme: { bg: "#1f6b4e", fg: "#ffffff" },
    ratio: "16/10",
    related: ["tinted-media"],
  },
  {
    slug: "tinted-media",
    published: true,
    featured: true,
    name: "Tinted Media",
    category: "Media",
    kind: "Frontend design",
    summary: "A media agency site where the frontend itself is the showpiece: motion, depth and a showreel built into the page.",
    problem:
      "A creative media agency needs a site that proves its taste in the first few seconds. A template could not carry the polish and energy its work is known for.",
    built:
      "A hand-crafted frontend with a branded loading sequence, a 3D device showreel that plays the agency's content in the hero, and smooth scroll-led motion throughout. Every interaction was designed rather than assembled.",
    capabilities: ["Custom motion design", "3D showreel hero", "Pixel-level frontend craft", "Fast, responsive build"],
    media: { type: "image", src: "/work/tinted.webp", alt: "Hero section of the Tinted Media website" },
    liveUrl: "https://www.tintedmedia.co/",
    theme: { bg: "#0a1b4d", fg: "#ffffff" },
    ratio: "16/10",
    related: ["arna-skincare"],
  },
  {
    slug: "flow-india",
    published: true,
    featured: true,
    name: "Flow India",
    category: "Operations",
    kind: "Business platform",
    summary: "A workflow system that keeps inventory and orders moving across distribution hubs.",
    problem:
      "When stock and orders are spread across several hubs, keeping them in step by hand is slow and easy to get wrong.",
    built:
      "A system that coordinates inventory and order fulfilment across hubs, so everyone works from the same picture.",
    capabilities: ["Inventory coordination", "Order fulfilment", "Multi-hub workflow"],
    media: { type: "video", src: "/flowindiavideo.mp4", alt: "Screen recording of the Flow India platform" },
    liveUrl: null,
    theme: { bg: "#ffc928", fg: "#081d3a" },
    ratio: "4/3",
    related: ["the-trace-express"],
  },

  // ── Candidates from the planning brief. NOT published until status, ownership
  //    and real assets are confirmed. Flip `published` to true when verified. ──
  {
    slug: "shourk",
    published: false,
    name: "Shourk",
    category: "Marketplace",
    summary: "A consultancy marketplace connecting people with experts, with booking and video consultations.",
    tags: ["Marketplace", "Web Application", "Payments", "Video Consultations"],
  },
  {
    slug: "neet720",
    published: false,
    name: "NEET720",
    category: "Education",
    summary: "An education platform to help students practise, find weak concepts and see their progress.",
    tags: ["EdTech", "AI", "Learning Analytics"],
  },
  {
    slug: "alayn",
    published: false,
    name: "ALAYN",
    category: "Operations",
    summary: "Restaurant and food-business management software that brings daily operations together.",
    tags: ["Restaurant SaaS", "Operations", "Management Software"],
  },
  {
    slug: "courier-management-platform",
    published: false,
    name: "Courier Management Platform",
    category: "Logistics",
    summary: "A central system for shipment booking, customer management, KYC, manifests and delivery operations.",
    tags: ["Logistics", "Workflow Automation", "Enterprise Software"],
  },
  {
    slug: "ai-college-discovery-portal",
    published: false,
    name: "AI College Discovery Portal",
    category: "Education",
    summary: "A platform concept to help students explore colleges and make better-informed decisions.",
    tags: ["Education", "AI", "Discovery Platform"],
  },
];

export const publishedProjects = () => PROJECTS.filter((p) => p.published);
export const featuredProjects = () => PROJECTS.filter((p) => p.published && p.featured);
export const getProject = (slug) => publishedProjects().find((p) => p.slug === slug);
