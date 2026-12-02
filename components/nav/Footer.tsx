"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { BookButton } from "@/components/booking/BookButton";
import { site } from "@/content/site";
import { properties, groupBrand, isRiversidePath } from "@/content/properties";

const riversideExplore = [
  { label: "Stays", href: "/stays" },
  { label: "Experiences", href: "/experiences" },
  { label: "Weddings", href: "/weddings" },
  { label: "Corporate", href: "/corporate" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

/**
 * Path-aware footer (mirrors TopNav): Riverside routes get the bespoke Riverside
 * footer; the group home and every property page get a group footer — group
 * brand, the full property list (cross-branding), and group-level contact. This
 * stops the Riverside address/email/CTA from leaking onto the other properties.
 */
export function Footer() {
  const pathname = usePathname() ?? "/";
  const year = new Date().getFullYear();
  return isRiversidePath(pathname) ? (
    <RiversideFooter year={year} />
  ) : (
    <GroupFooter year={year} />
  );
}

/* Group / property footer — no Riverside-specific address, email or phones. */
function GroupFooter({ year }: { year: number }) {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hi, I'd like to enquire with Bellamonde.",
  )}`;
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-ivory-soft">
      <Container className="relative pb-28 pt-24 md:pb-14 md:pt-32">
        {/* Closing line */}
        <div className="max-w-3xl">
          <p className="eyebrow text-brass-300">
            {groupBrand.name} · {groupBrand.descriptor}
          </p>
          <p className="mt-6 font-display text-display font-medium leading-[1.04] tracking-[-0.02em]">
            One family of resorts. One name to remember.
          </p>
          <div className="mt-9">
            <Link
              href="/#properties"
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400"
            >
              Explore our properties
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="mt-20 grid gap-10 border-t border-ivory-soft/15 pt-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link href="/" className="font-display text-2xl tracking-[-0.02em]">
              {groupBrand.name}
            </Link>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.4em] text-ivory-soft/50">
              {groupBrand.descriptor}
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory-soft/60">
              {groupBrand.tagline}
            </p>
          </div>

          <nav className="md:col-span-4" aria-label="Properties">
            <h2 className="eyebrow text-ivory-soft/50">Properties</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory-soft/80">
              {properties.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={p.href}
                    className="underline-offset-4 transition-colors hover:text-brass-300"
                  >
                    {p.name}
                    {!p.ready && (
                      <span className="text-ivory-soft/40"> · soon</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="eyebrow text-ivory-soft/50">Reach us</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory-soft/80">
              <li>
                <Link href="/#contact" className="hover:text-brass-300">
                  Enquire with the group
                </Link>
              </li>
              <li>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass-300"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex gap-5 pt-2">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass-300"
                >
                  Instagram
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass-300"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-12 flex flex-col gap-2 border-t border-ivory-soft/15 pt-6 text-xs text-ivory-soft/50 md:flex-row md:items-center md:justify-between">
          <span>
            © {year} {groupBrand.name} {groupBrand.descriptor}. Part of Luxe Opera
            Hotels &amp; Resorts.
          </span>
          <Link href="/riverside" className="hover:text-brass-300">
            Bellamonde Riverside →
          </Link>
        </div>
      </Container>
    </footer>
  );
}

/* Riverside's bespoke closing footer (§5.10, peak–end) — unchanged. */
function RiversideFooter({ year }: { year: number }) {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-ivory-soft">
      <Container className="relative pb-28 pt-24 md:pb-14 md:pt-32">
        {/* Closing line */}
        <div className="max-w-3xl">
          <p className="eyebrow text-brass-300">Kosi River · Jim Corbett</p>
          <p className="mt-6 font-display text-display font-medium leading-[1.04] tracking-[-0.02em]">
            The river is still there. Come and sit by it.
          </p>
          <div className="mt-9">
            <BookButton label="Book your stay" source="footer" />
          </div>
        </div>

        {/* Columns */}
        <div className="mt-20 grid gap-10 border-t border-ivory-soft/15 pt-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link
              href="/riverside"
              className="font-display text-2xl tracking-[-0.02em]"
            >
              {site.shortName}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory-soft/60">
              {site.address.full}
            </p>
            <Link
              href="/"
              className="mt-5 inline-block text-[0.66rem] uppercase tracking-[0.24em] text-ivory-soft/50 transition-colors hover:text-brass-300"
            >
              ← All Bellamonde properties
            </Link>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <h2 className="eyebrow text-ivory-soft/50">Explore</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory-soft/80">
              {riversideExplore.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="underline-offset-4 transition-colors hover:text-brass-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-5">
            <h2 className="eyebrow text-ivory-soft/50">Reach us</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory-soft/80">
              <li>
                Reception ·{" "}
                <a
                  href={tel(site.phones.reception)}
                  className="hover:text-brass-300"
                >
                  {site.phones.reception}
                </a>
              </li>
              <li>
                Reservations ·{" "}
                <a
                  href={tel(site.phones.reservations)}
                  className="hover:text-brass-300"
                >
                  {site.phones.reservations}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-brass-300">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-5 pt-2">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass-300"
                >
                  Instagram
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass-300"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-12 flex flex-col gap-2 border-t border-ivory-soft/15 pt-6 text-xs text-ivory-soft/50 md:flex-row md:items-center md:justify-between">
          <span>
            © {year} {site.name}. Part of Luxe Opera Hotels &amp; Resorts.
          </span>
          <span>
            Check-in {site.hours.checkIn} · Check-out {site.hours.checkOut}
          </span>
        </div>
      </Container>
    </footer>
  );
}
