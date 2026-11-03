// Structured portfolio content. Add a project here and it appears in /our-work,
// (its case-study page at /case-studies/[slug]) and the homepage (if `featured`) — no page redesign needed.
//
// ACCURACY RULES (from the brief): only `published: true` entries are shown.
// Copy below is carried over from the existing LemontaKode site and has been
// simplified. TODO(owner): confirm status, ownership and public visibility of
// each project, and supply real screenshots / approved outcomes where available.

// Display order matters: the portfolio carousel follows this array (True Path Foundation and TPF Admin first, Flow India last).
export const PROJECT_FILTERS = ["All", "Healthcare", "Logistics", "Operations"];

export const PROJECTS = [
  {
    slug: "true-path-foundation",
    published: true,
    featured: true,
    name: "True Path Foundation",
    category: "Healthcare",
    kind: "Public website",
    summary: "A public platform that makes medical aid programmes easier to find, follow and support.",
    problem:
      "Medical aid work generates a lot of moving parts — donors, campaigns, and the people who need help. When they live in separate places, it is hard for the public to see what is happening and hard for the team to keep up.",
    built:
      "A transparent web platform where donors can follow campaigns and the public can reach medical aid programmes directly, with donor tracking and campaign management behind it.",
    capabilities: ["Donor tracking", "Campaign management", "Public access to aid programmes"],
    media: { type: "video", src: "/tpfvideo.mp4", alt: "Screen recording of the True Path Foundation website" },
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
    summary: "The private control room behind True Path Foundation's field and campaign work.",
    problem:
      "Running campaigns and disbursements across a field team means a lot of tracking. Doing that by hand makes it slow to know where things stand.",
    built:
      "A secure, role-based dashboard where the team manages disbursements, publishes campaigns and reviews field activity in one place.",
    capabilities: ["Role-based access", "Disbursement tracking", "Campaign publishing", "Field analytics"],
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
    summary: "An international shipping service with quoting, customs support and tracking in one place.",
    problem:
      "Sending a parcel abroad involves rates, paperwork and customs. Customers want to know the cost up front and where their package is.",
    built:
      "A shipping platform where customers can get a rate, handle customs documentation and follow their package.",
    capabilities: ["Rate calculation", "Customs clearance support", "Package tracking"],
    media: {
      type: "video",
      src: "/tte-video.mp4",
      poster: "/tte-home.jpg",
      alt: "Screen recording of The Trace Express website",
    },
    liveUrl: "https://thetraceexpress.com",
    theme: { bg: "#65a83b", fg: "#081d3a" },
    ratio: "16/10",
    related: ["flow-india"],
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
