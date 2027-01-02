import Link from "next/link";
import { siteConfig } from "../config/site";

const LINKS = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="page-width flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
      <Link href="/" className="py-2.5 text-xl font-bold">
        {siteConfig.name}
      </Link>
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center gap-x-[clamp(15px,2vw,28px)] gap-y-1"
      >
        {LINKS.map(({ href, label }) => (
          <Link key={href} href={href} className="py-2.5 hover:underline hover:underline-offset-[5px]">
            {label}
          </Link>
        ))}
        <Link href={siteConfig.resumePath} className="text-link">
          Résumé
        </Link>
      </nav>
    </header>
  );
}
