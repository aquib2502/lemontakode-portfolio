/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Permanent (308) redirects from retired URLs. Individual project pages stay at /case-studies/[slug].
  async redirects() {
    return [
      { source: "/business-solutions", destination: "/solutions#business", permanent: true },
      { source: "/personal-solutions", destination: "/solutions#individuals", permanent: true },
      { source: "/case-studies", destination: "/our-work", permanent: true },
    ];
  },
};

export default nextConfig;
