import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd, webPageLd } from "@/lib/seo";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/content/site";

export const metadata = pageMeta({
  title: "Contact LemontaKode: Start a Software Project",
  description:
    "Tell us what's taking up your time. Send a short enquiry about custom software, automation, AI, or an app and the LemontaKode team will reply, wherever you are in the world.",
  path: "/contact",
  keywords: ["hire software developers", "software quote"],
});

const LD = [
  webPageLd({ type: "ContactPage", name: "Contact LemontaKode: Start a Software Project", description: "Tell us what's taking up your time. Send a short enquiry about custom software, automation, AI, or an app and the LemontaKode team will reply, wherever you are in the world.", path: "/contact" }),
  breadcrumbLd([["Home", "/"], ["Contact", "/contact"]]),
];

export default async function ContactPage({ searchParams }) {
  const sp = await searchParams;
  const initialType = typeof sp?.type === "string" ? sp.type : "";
  return (
    <>
      {LD.map((d, i) => <JsonLd key={i} data={d} />)}
    <section className="pt-[calc(4.5rem+3rem)] pb-24 md:pt-[calc(4.5rem+5rem)] md:pb-36">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal y={6} className="eyebrow mb-6">Let&apos;s talk</Reveal>
          <LineReveal lines={["Tell us what's", "taking up your time."]} className="display-l" />
          <Reveal delay={0.4} className="mt-8 max-w-md space-y-4 text-[1.05rem] text-muted">
            <p>
              Maybe it&apos;s a process that takes hours when it should take minutes, or an idea that would make your life easier.
            </p>
            <p className="font-medium text-ink">Let&apos;s find a better way to do it.</p>
          </Reveal>
          <Reveal delay={0.5} className="mt-10 space-y-3 border-t border-line pt-6 text-[0.95rem]">
            <p className="eyebrow">What happens next</p>
            <ol className="space-y-2 text-muted">
              <li>1. You send a short message — two quick steps.</li>
              <li>2. We read it and reply to talk through what you need.</li>
              <li>3. No obligation, no hard sell.</li>
            </ol>
            <p className="pt-4 text-muted">
              Prefer email? <a href={`mailto:${SITE.email}`} className="link-u text-ink">{SITE.email}</a>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="lg:col-span-7">
          <EnquiryForm initialType={initialType} />
        </Reveal>
      </div>
    </section>
    </>
  );
}
