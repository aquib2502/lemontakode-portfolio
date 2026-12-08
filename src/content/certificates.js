// Certificates issued by LemontaKode. Each id is printed on the certificate and encoded in its QR code.
// Previews and PDFs live in public/certificates/<id>.webp and .pdf
const PROGRAMMES = {
  "IS": {
    "title": "Cybersecurity Essentials for the Workplace",
    "date": "9 October 2026",
    "isoDate": "2026-10-09",
    "description": "An introduction to everyday cybersecurity for working professionals: recognising common threats, protecting accounts and data, and responding sensibly when something looks wrong.",
    "skills": [
      "Phishing Awareness",
      "Password Management",
      "Multi-Factor Authentication",
      "Safe Browsing",
      "Data Protection",
      "Incident Reporting"
    ],
    "outcomes": [
      "Recognise phishing and social engineering attempts.",
      "Protect accounts with strong passwords and multi-factor authentication.",
      "Handle sensitive information safely at work.",
      "Report a suspected security incident promptly and clearly."
    ]
  },
  "AI": {
    "title": "Practical AI Tools for Everyday Productivity",
    "date": "30 October 2026",
    "isoDate": "2026-10-30",
    "description": "A hands-on introduction to using AI tools for routine work such as drafting, summarising and organising information, while checking the results and protecting private data.",
    "skills": [
      "Prompt Writing",
      "AI Assistants",
      "Content Drafting",
      "Summarisation",
      "Workflow Automation",
      "Responsible AI Use"
    ],
    "outcomes": [
      "Write clear prompts that produce useful results.",
      "Use AI assistants to draft and summarise everyday documents.",
      "Check AI output for errors before relying on it.",
      "Decide what information should not be shared with AI tools."
    ]
  },
  "DS": {
    "title": "Data Analysis and Dashboards with Excel and Power BI",
    "date": "6 November 2026",
    "isoDate": "2026-11-06",
    "description": "A practical introduction to cleaning, analysing and presenting data with Excel and Power BI, from raw spreadsheets through to clear dashboards.",
    "skills": [
      "Data Cleaning",
      "Excel Formulas",
      "Pivot Tables",
      "Power BI",
      "Data Visualisation",
      "Dashboard Design"
    ],
    "outcomes": [
      "Prepare raw data for analysis.",
      "Summarise data with formulas and pivot tables.",
      "Choose a suitable chart for the question being asked.",
      "Build a simple interactive dashboard in Power BI."
    ]
  },
  "BC": {
    "title": "Blockchain Fundamentals and Real-World Applications",
    "date": "27 November 2026",
    "isoDate": "2026-11-27",
    "description": "An introduction to how blockchain works and where it is used in practice, including its limits and when a conventional database is the better choice.",
    "skills": [
      "Distributed Ledgers",
      "Blocks and Hashing",
      "Consensus Mechanisms",
      "Digital Wallets",
      "Smart Contracts",
      "Real-World Use Cases"
    ],
    "outcomes": [
      "Explain how a blockchain records and protects transactions.",
      "Describe common consensus mechanisms in plain terms.",
      "Identify practical uses of smart contracts.",
      "Judge when blockchain is, and is not, a suitable solution."
    ]
  }
};

const CERTIFICATES = [
  {
    "id": "LK-2026-IS-001",
    "name": "Akshat Gupta",
    "programme": "IS"
  },
  {
    "id": "LK-2026-AI-001",
    "name": "Akshat Gupta",
    "programme": "AI"
  },
  {
    "id": "LK-2026-DS-001",
    "name": "Akshat Gupta",
    "programme": "DS"
  },
  {
    "id": "LK-2026-BC-001",
    "name": "Akshat Gupta",
    "programme": "BC"
  },
  {
    "id": "LK-2026-IS-002",
    "name": "Aquib Hingwala",
    "programme": "IS"
  },
  {
    "id": "LK-2026-AI-002",
    "name": "Aquib Hingwala",
    "programme": "AI"
  },
  {
    "id": "LK-2026-DS-002",
    "name": "Aquib Hingwala",
    "programme": "DS"
  },
  {
    "id": "LK-2026-BC-002",
    "name": "Aquib Hingwala",
    "programme": "BC"
  },
  {
    "id": "LK-2026-IS-003",
    "name": "Nouman Khan",
    "programme": "IS"
  },
  {
    "id": "LK-2026-AI-003",
    "name": "Nouman Khan",
    "programme": "AI"
  },
  {
    "id": "LK-2026-DS-003",
    "name": "Nouman Khan",
    "programme": "DS"
  },
  {
    "id": "LK-2026-BC-003",
    "name": "Nouman Khan",
    "programme": "BC"
  },
  {
    "id": "LK-2026-IS-004",
    "name": "Faheem Daruwala",
    "programme": "IS"
  },
  {
    "id": "LK-2026-AI-004",
    "name": "Faheem Daruwala",
    "programme": "AI"
  },
  {
    "id": "LK-2026-DS-004",
    "name": "Faheem Daruwala",
    "programme": "DS"
  },
  {
    "id": "LK-2026-BC-004",
    "name": "Faheem Daruwala",
    "programme": "BC"
  },
  {
    "id": "LK-2026-IS-005",
    "name": "Abdul Ahad Khan",
    "programme": "IS"
  },
  {
    "id": "LK-2026-AI-005",
    "name": "Abdul Ahad Khan",
    "programme": "AI"
  },
  {
    "id": "LK-2026-DS-005",
    "name": "Abdul Ahad Khan",
    "programme": "DS"
  },
  {
    "id": "LK-2026-BC-005",
    "name": "Abdul Ahad Khan",
    "programme": "BC"
  }
];

export const allCertificates = () => CERTIFICATES;

export function getCertificate(id) {
  const cert = CERTIFICATES.find((c) => c.id === id);
  return cert ? { ...cert, ...PROGRAMMES[cert.programme] } : null;
}
