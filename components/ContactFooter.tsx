import Link from "next/link";
import { siteConfig } from "../config/site";
import type { Social } from "../typings";

type Props = { closingLine: string; socials: Social[] };

export default function ContactFooter({ closingLine, socials }: Props) {
  const linkStyle = "inline-block py-2.5 underline underline-offset-[5px] hover:decoration-2";

  return (
    <footer id="contact" className="relative overflow-hidden bg-sunrise text-night-panel">
      <img
        src="/scenes/sunrise.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute bottom-0 left-0 h-[clamp(380px,38.2vw,1000px)] w-full object-cover object-[72%_100%]"
      />
      <div className="page-width relative flex flex-wrap items-start justify-between gap-x-16 gap-y-8 pb-[clamp(240px,23vw,620px)] pt-[clamp(48px,6vw,88px)]">
        <div className="min-w-0 flex-[2_1_300px]">
          <h2 className="display mb-4 text-[clamp(34px,4.6vw,66px)] leading-[1.03] tracking-[-0.025em]">
            {closingLine}
          </h2>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-block py-2 text-[clamp(20px,2vw,26px)] underline underline-offset-[6px] hover:decoration-2"
          >
            {siteConfig.email}
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-1">
          {socials.map((social) => (
            <li key={social._id}>
              <a href={social.url} className={linkStyle}>
                {social.title}
              </a>
            </li>
          ))}
          <li>
            <Link href={siteConfig.resumePath} className={linkStyle}>
              Résumé
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
