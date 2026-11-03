// Plain-language solution areas, used on the homepage and /what-we-do.
export const SOLUTION_AREAS = [
  {
    id: "business-automation",
    name: "Business Automation",
    summary: "Make routine tasks happen on their own, with less manual effort.",
    examples: [
      "Invoices created and sent when an order is confirmed",
      "Reminders that go out without someone remembering to send them",
      "Data entered once, then carried to every place it is needed",
    ],
  },
  {
    id: "custom-business-software",
    name: "Custom Business Software",
    summary: "Systems designed around the way a business actually operates.",
    examples: [
      "One place for orders, customers and records",
      "Approval steps that match how your team already works",
      "Screens that show each person only what they need",
    ],
  },
  {
    id: "ai-powered-solutions",
    name: "AI-Powered Solutions",
    summary: "AI that works with your information and reduces repetitive tasks — where it genuinely helps.",
    examples: [
      "Pulling key details out of documents and messages",
      "Drafting first replies for a person to check",
      "Spotting patterns in records that are hard to see by eye",
    ],
    note: "Not every problem needs AI. We will tell you when a simpler approach is better.",
  },
  {
    id: "web-mobile-applications",
    name: "Web & Mobile Applications",
    summary: "Websites and apps for your customers, your team and your users.",
    examples: [
      "A customer portal to book, order or track",
      "A mobile app for staff working in the field",
      "A public website that explains what you do and brings in enquiries",
    ],
  },
  {
    id: "crm-erp-management",
    name: "CRM, ERP & Management Systems",
    summary: "Manage customers, employees, inventory, orders and operations in a more organised way.",
    examples: [
      "A customer list with every conversation and follow-up in one place",
      "Stock levels that update as items are sold",
      "Team records, tasks and responsibilities that are easy to find",
    ],
  },
  {
    id: "system-integration",
    name: "System Integration",
    summary: "Make the different software tools you already use work together.",
    examples: [
      "Your website, accounts and inventory sharing the same data",
      "Spreadsheets replaced by something that updates itself",
      "Messages and forms feeding straight into your records",
    ],
  },
];

export const PROCESS_STEPS = [
  { title: "Understand", body: "We learn how you work, what takes up your time, and what needs to improve.", doing: "Conversations, walk-throughs and a clear written picture of the problem." },
  { title: "Design", body: "We map out the solution and shape how it will look and work, before anything is built.", doing: "A plan and interface designs you can react to early." },
  { title: "Build", body: "We develop the system around your actual requirements, in stages you can see.", doing: "Working software, delivered in steps rather than one big reveal." },
  { title: "Launch", body: "We test, deploy, and help you get comfortable using the system.", doing: "Testing, go-live and hands-on help for your team." },
  { title: "Improve", body: "We keep supporting and improving the solution as your needs change.", doing: "Fixes, support and new features as your work evolves." },
];

// TODO(owner): confirm the exact meaning of "MaaS" — the description below is a neutral placeholder.
export const SERVICES = [
  { id: "saas", name: "SaaS Product Development", plain: "Turn an idea into a product people can sign up for, use and pay for.", tech: "Multi-tenant architecture, accounts and roles, subscriptions and billing, admin consoles.", theme: { bg: "#ffc928", fg: "#081d3a", hl: "#ffffff" } },
  { id: "maas", name: "MaaS Solutions", plain: "A ready-to-use service delivered for you, so you don't have to run the technology yourself.", tech: "Managed hosting, monitoring and ongoing operation, delivered as a service.", theme: { bg: "#087bcb", fg: "#ffffff", hl: "#ffc928" } },
  { id: "erp", name: "ERP & Business Management Systems", plain: "One organised place for customers, staff, stock, orders and day-to-day operations.", tech: "Modular systems for CRM, inventory, HR and finance workflows with role-based access and reporting.", theme: { bg: "#081d3a", fg: "#ffffff", hl: "#ffc928" } },
  { id: "ai", name: "AI-Powered Applications", plain: "AI that reads, sorts and drafts so people can focus on decisions — only where it genuinely helps.", tech: "Document and data extraction, assistants, classification and summarisation, wired into your own systems.", theme: { bg: "#65a83b", fg: "#081d3a", hl: "#ffc928" } },
  { id: "automation", name: "Business Process Automation", plain: "Routine tasks that happen on their own, with no one needing to remember them.", tech: "Event-driven workflows, scheduled jobs, notifications, approvals and data sync between steps.", theme: { bg: "#ffc928", fg: "#081d3a", hl: "#087bcb" } },
  { id: "custom", name: "Custom Software Development", plain: "Software designed around the way you actually work, not the other way around.", tech: "Bespoke web back-ends and front-ends, APIs, databases and the testing around them.", theme: { bg: "#f5f4ef", fg: "#081d3a", hl: "#ffc928" } },
  { id: "webmobile", name: "Web & Mobile Applications", plain: "Websites and apps for your customers, your team and your users.", tech: "Responsive web apps, mobile apps, customer portals and public websites.", theme: { bg: "#087bcb", fg: "#ffffff", hl: "#ffc928" } },
  { id: "integration", name: "System Integration", plain: "Make the tools you already use share information instead of living apart.", tech: "API integrations, data migration and synchronisation between existing systems.", theme: { bg: "#081d3a", fg: "#ffffff", hl: "#65a83b" } },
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
