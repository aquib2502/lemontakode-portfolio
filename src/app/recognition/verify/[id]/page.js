import Image from "next/image";
import { notFound } from "next/navigation";
import { BadgeCheck, Download } from "lucide-react";
import { allCertificates, getCertificate } from "@/content/certificates";
import { SITE } from "@/content/site";

// Only issued certificates exist; any other id is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allCertificates().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const cert = getCertificate(id);
  if (!cert) return {};
  const title = `${cert.name}: ${cert.title}`;
  const description = `Verification of certificate ${cert.id}, issued by ${SITE.name} to ${cert.name}.`;
  const path = `/recognition/verify/${cert.id}`;
  return {
    title,
    description,
    alternates: { canonical: path, languages: null },
    // Personal records: reachable by link or QR code, kept out of search results.
    robots: { index: false, follow: false },
    openGraph: { title, description, url: path, images: [`/certificates/${cert.id}.webp`] },
  };
}

function Detail({ label, children }) {
  return (
    <div>
      <dt className="eyebrow !text-white/60">{label}</dt>
      <dd className="mt-1 break-words">{children}</dd>
    </div>
  );
}

export default async function VerifyCertificatePage({ params }) {
  const { id } = await params;
  const cert = getCertificate(id);
  if (!cert) notFound();

  const preview = `/certificates/${cert.id}.webp`;
  const pdf = `/certificates/${cert.id}.pdf`;

  return (
    <article className="grid pt-[4.5rem] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="on-dark bg-night px-5 py-12 text-white sm:px-10 lg:py-16">
        <div className="mx-auto max-w-xl">
          <p className="eyebrow !text-white/60">Certificate of training completion</p>
          <h1 className="display-m mt-4">{cert.name}</h1>
          <p className="mt-4 flex items-center gap-2 font-semibold text-lemon">
            <BadgeCheck aria-hidden className="size-5" /> Verified
          </p>

          <a href={preview} target="_blank" rel="noopener noreferrer" className="mt-8 block rounded-md bg-white p-2">
            <Image
              src={preview}
              alt={`Certificate awarded to ${cert.name} for ${cert.title}`}
              width={1684}
              height={1191}
              sizes="(min-width: 1024px) 36rem, 100vw"
              loading="eager"
              className="h-auto w-full"
            />
          </a>
          <a href={pdf} download={`${cert.id}.pdf`} className="btn btn-yellow mt-5">
            <Download aria-hidden className="size-4" /> Download PDF
          </a>

          <dl className="mt-10 grid gap-6 border-t border-night-line pt-8 sm:grid-cols-2">
            <Detail label="Issued date"><time dateTime={cert.isoDate}>{cert.date}</time></Detail>
            <Detail label="Issued for">{cert.name}</Detail>
            <Detail label="Issued by">{SITE.name}</Detail>
            <Detail label="Certificate ID">{cert.id}</Detail>
          </dl>
        </div>
      </div>

      <div className="px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
        <div className="max-w-3xl">
          <header className="flex items-start justify-between gap-6 border-b-2 border-ink pb-8">
            <h2 className="display-l">{cert.title}</h2>
            <Image src="/logo-light-bg-transparent.png" alt={SITE.name} width={96} height={112} className="h-auto w-16 shrink-0 sm:w-24" />
          </header>

          <section className="mt-10">
            <h3 className="text-xl">Description</h3>
            <p className="eyebrow mt-3">Training programme · 20 hours</p>
            <p className="mt-4 text-muted">{cert.description}</p>
          </section>

          <section className="mt-10">
            <h3 className="text-xl">Skills</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {cert.skills.map((skill) => (
                <li key={skill} className="rounded-full border border-line-strong px-4 py-1.5 text-[0.92rem]">{skill}</li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h3 className="text-xl">Outcomes</h3>
            <ul className="mt-4 grid list-disc gap-x-10 gap-y-3 pl-5 text-muted marker:text-blue sm:grid-cols-2">
              {cert.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
