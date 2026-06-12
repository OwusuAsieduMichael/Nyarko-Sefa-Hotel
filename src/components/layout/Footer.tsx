import { siteConfig, navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-charcoal">
      <div className="section-padding container-luxury">
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h3 className="mb-4 font-serif text-2xl">{siteConfig.name}</h3>
            <p className="mb-6 text-sm leading-relaxed text-ivory/60">
              An iconic luxury destination on Ghana&apos;s Atlantic coast, where African elegance
              meets world-class hospitality.
            </p>
            <div className="gold-line" />
          </div>

          <div>
            <h4 className="mb-6 text-xs tracking-[0.25em] text-gold uppercase">Explore</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ivory/60 luxury-transition hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-xs tracking-[0.25em] text-gold uppercase">Contact</h4>
            <address className="space-y-3 text-sm not-italic text-ivory/60">
              <p>{siteConfig.address}</p>
              <p>
                <a href={`tel:${siteConfig.phone}`} className="luxury-transition hover:text-ivory">
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="luxury-transition hover:text-ivory"
                >
                  {siteConfig.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h4 className="mb-6 text-xs tracking-[0.25em] text-gold uppercase">Follow</h4>
            <div className="flex gap-6">
              {["Instagram", "Facebook", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-ivory/60 luxury-transition hover:text-gold"
                  aria-label={`Follow us on ${social}`}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 md:flex-row">
          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-ivory/40">
            <a href="#" className="luxury-transition hover:text-ivory/60">
              Privacy Policy
            </a>
            <a href="#" className="luxury-transition hover:text-ivory/60">
              Terms of Service
            </a>
            <a href="#" className="luxury-transition hover:text-ivory/60">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
