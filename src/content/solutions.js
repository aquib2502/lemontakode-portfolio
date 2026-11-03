export const PROCESS_STEPS = [
  { title: "Understand", body: "We learn how you work, what takes up your time, and what needs to improve.", doing: "Conversations, walk-throughs and a clear written picture of the problem." },
  { title: "Design", body: "We map out the solution and shape how it will look and work, before anything is built.", doing: "A plan and interface designs you can react to early." },
  { title: "Build", body: "We develop the system around your actual requirements, in stages you can see.", doing: "Working software, delivered in steps rather than one big reveal." },
  { title: "Launch", body: "We test, deploy, and help you get comfortable using the system.", doing: "Testing, go-live and hands-on help for your team." },
  { title: "Improve", body: "We keep supporting and improving the solution as your needs change.", doing: "Fixes, support and new features as your work evolves." },
];

// The eight services, ordered by how often they solve a real problem. Each has a plain-language
// description, concrete examples and the technical scope (shown second, as small tags).
export const SERVICES = [
  {
    id: "automation",
    name: "Business Process Automation",
    plain: "Routine tasks that happen on their own, so nobody has to remember them.",
    examples: ["Invoice created and sent when an order is confirmed", "Reminders that go out without anyone sending them", "Data entered once, carried to every place it is needed"],
    tech: ["Workflows", "Scheduled jobs", "Notifications", "Approvals"],
    theme: { bg: "#ffc928", fg: "#081d3a", hl: "#ffffff" },
  },
  {
    id: "custom",
    name: "Custom Software",
    plain: "Software shaped around how your team already works, not the other way around.",
    examples: ["Approval steps that match your real process", "Screens that show each person only what they need", "One place for work that lives in spreadsheets today"],
    tech: ["Web back-ends", "Databases", "APIs", "Testing"],
    theme: { bg: "#087bcb", fg: "#ffffff", hl: "#ffc928" },
  },
  {
    id: "erp",
    name: "CRM, ERP & Management Systems",
    plain: "One organised place for customers, orders, stock, staff and day-to-day operations.",
    examples: ["Every customer conversation and follow-up in one list", "Stock levels that update as items are sold", "Team records, tasks and responsibilities that are easy to find"],
    tech: ["CRM", "Inventory", "HR & finance workflows", "Reporting"],
    theme: { bg: "#081d3a", fg: "#ffffff", hl: "#ffc928" },
  },
  {
    id: "ai",
    name: "AI-Powered Solutions",
    plain: "AI that reads, sorts and drafts so people can focus on decisions — only where it genuinely helps.",
    examples: ["Key details pulled out of documents and messages", "First-draft replies for a person to check", "Patterns spotted in records that are hard to see by eye"],
    tech: ["Data extraction", "Assistants", "Classification", "Summaries"],
    theme: { bg: "#65a83b", fg: "#081d3a", hl: "#ffc928" },
  },
  {
    id: "webmobile",
    name: "Web & Mobile Apps",
    plain: "Websites and apps for your customers, your team and your users.",
    examples: ["A customer portal to book, order or track", "A mobile app for staff working in the field", "A public website that brings in enquiries"],
    tech: ["Responsive web apps", "Mobile apps", "Customer portals", "Websites"],
    theme: { bg: "#f5f4ef", fg: "#081d3a", hl: "#ffc928" },
  },
  {
    id: "integration",
    name: "System Integration",
    plain: "Make the tools you already use share information instead of living apart.",
    examples: ["Website, accounts and inventory sharing the same data", "Spreadsheets replaced by something that updates itself", "Forms and messages feeding straight into your records"],
    tech: ["API integrations", "Data migration", "Synchronisation"],
    theme: { bg: "#081d3a", fg: "#ffffff", hl: "#65a83b" },
  },
  {
    id: "saas",
    name: "SaaS Product Development",
    plain: "Turn an idea into a product people can sign up for, use and pay for.",
    examples: ["Accounts, teams and permissions from day one", "Subscriptions and billing that run themselves", "An admin view to see who is using what"],
    tech: ["Multi-tenant architecture", "Subscriptions & billing", "Admin consoles"],
    theme: { bg: "#ffc928", fg: "#081d3a", hl: "#087bcb" },
  },
  {
    id: "personal",
    name: "Personal Tools & Apps",
    plain: "A small, exact tool for one person's routine — the kind off-the-shelf apps never quite do.",
    examples: ["Tasks and records kept the way you think about them", "A weekly routine that is done for you", "Receipts, warranties and documents in one place"],
    tech: ["Mobile & web", "Made for one person"],
    theme: { bg: "#087bcb", fg: "#ffffff", hl: "#ffc928" },
  },
];

export const BUSINESS_OUTCOMES = [
  "Automate repetitive processes",
  "Bring scattered operations together",
  "Manage customers, teams, orders and records",
  "Get a clearer view of business activity",
  "Reduce unnecessary manual work",
];

export const PERSONAL_OUTCOMES = [
  "Custom apps for everyday needs",
  "Personal task and record management",
  "Tools that simplify daily routines",
  "Systems designed around individual requirements",
  "Less time spent managing small tasks",
];

// TODO(owner): FAQ answers are drafts. Only publish answers LemontaKode can stand behind —
// confirm pricing, timelines, ownership and support terms before launch.
export const FAQ = [
  {
    q: "How much does a project cost?",
    a: "It depends on what needs to be built, so we do not publish a fixed price list. After a first conversation we give you a written estimate and explain what drives it. Tell us your rough budget early — we will say honestly what is realistic.",
  },
  {
    q: "How long does it take?",
    a: "A small tool can take a few weeks; a larger system takes longer. We agree on a timeline once we understand the work, and we break bigger projects into stages so you can start using something early.",
  },
  {
    q: "Who owns the software once it is built?",
    a: "This is agreed in writing before work begins. We will explain the options plainly so there are no surprises.",
  },
  {
    q: "Do you support the system after launch?",
    a: "Yes. Launch is not the end — we help your team get comfortable, and we continue to fix, support and improve the system as your needs change.",
  },
  {
    q: "I am not technical. Is that a problem?",
    a: "Not at all. You do not need to know how software works — only what is slowing you down. We handle the technical decisions and explain them in plain language.",
  },
  {
    q: "Can you build something for me personally, not a company?",
    a: "Yes. We build custom tools for individuals too — for example a way to manage tasks, records or a routine that off-the-shelf apps do not handle well.",
  },
  {
    q: "What happens after I send an enquiry?",
    a: "You get an acknowledgement straight away, and someone from our team reads your message and replies to talk through what you need. There is no obligation.",
  },
];
