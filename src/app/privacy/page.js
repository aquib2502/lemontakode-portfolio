import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import { SITE } from "@/content/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How LemontaKode uses the details you send in an enquiry, and how we measure the website.",
  path: "/privacy",
});

// TODO(owner): have this reviewed against the privacy requirements that apply to your business before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" lines={["How we use", "your details."]} />
      <section className="pb-28">
        <div className="container-page">
          <div className="max-w-2xl space-y-10 text-[1.05rem] text-muted">
            <div>
              <h2 className="display-m !text-[1.4rem] text-ink">Enquiries</h2>
              <p className="mt-3">
                When you send an enquiry we store the name, email, optional phone number and message you provide, along with the date, the page you
                sent it from and the type of enquiry you chose. We use this only to reply to you and to manage your enquiry. We do not sell it or
                share it for marketing.
              </p>
            </div>
            <div>
              <h2 className="display-m !text-[1.4rem] text-ink">Website measurement</h2>
              <p className="mt-3">
                We count page visits, button clicks and completed enquiries to understand which parts of the site are useful. This is aggregate
                only: we do not use cookies for it, and we do not try to identify anonymous visitors.
              </p>
            </div>
            <div>
              <h2 className="display-m !text-[1.4rem] text-ink">Your choices</h2>
              <p className="mt-3">
                You can ask us to see, correct or delete the details you sent at any time by writing to{" "}
                <a className="link-u text-ink" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
