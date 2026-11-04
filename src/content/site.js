// Single source of truth for site-wide facts.
// TODO(owner): confirm the public contact details below before launch.
export const SITE = {
  name: "LemontaKode",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lemontakode.com",
  description:
    "LemontaKode builds custom software and intelligent systems that take repetitive work off your hands, simplify complex processes, and make everyday life easier.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@lemontakode.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 63996 85185",
  address: { locality: "Kashipur", region: "Uttarakhand", country: "IN", countryName: "India" },
  // TODO(owner): set these in .env.local — links render only when a real URL is provided.
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/lemontakode",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
};

export const NAV = [
  { href: "/what-we-do", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/our-work", label: "Our Work", also: ["/case-studies"] },
  { href: "/about-us", label: "About" },
];

// Labels and hints are kept short so each option fits on one line in the two-column form.
export const ENQUIRY_TYPES = [
  { value: "automate-processes", label: "Automate my processes", hint: "Cut repetitive, manual work" },
  { value: "custom-business-software", label: "Custom business software", hint: "Built around how you work" },
  { value: "web-or-mobile-app", label: "Website or mobile app", hint: "For customers, teams, users" },
  { value: "ai-solution", label: "AI-powered solution", hint: "Only where it genuinely helps" },
  { value: "personal-tool", label: "A personal tool", hint: "Made around your routine" },
  { value: "something-else", label: "Something else", hint: "Tell us what you have in mind" },
];

export const LEAD_STATUSES = ["New", "Contacted", "Qualified", "Proposal Sent", "Converted", "Lost"];
