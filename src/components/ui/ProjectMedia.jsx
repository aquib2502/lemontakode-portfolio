import LazyVideo from "./LazyVideo";

/** A project's visual: a screen recording (video) or a hero screenshot (image). */
export default function ProjectMedia({ media, active = true, className = "" }) {
  if (media.type === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={media.src} alt={media.alt} loading="lazy" decoding="async" className={className} />;
  }
  return <LazyVideo src={media.src} poster={media.poster} alt={media.alt} active={active} className={className} />;
}
