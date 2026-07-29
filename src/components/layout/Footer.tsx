import Link from 'next/link';

const links = [
  { label: 'Services',   href: '#services' },
  { label: 'Gallery',    href: '#gallery' },
  { label: 'Process',    href: '#process' },
  { label: 'Reviews',    href: '#testimonials' },
  { label: 'FAQ',        href: '#faq' },
  { label: 'Contact',    href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#16181D] border-t border-white/[0.06]">
      <div className="container-luxury py-16 md:py-20">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-16">

          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-flex flex-col leading-none mb-5">
              <span className="text-lg font-serif font-bold tracking-[0.07em] text-white uppercase">
                Mahathi Mithra
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase font-sans text-[#D4AF37]">
                Arts &amp; Crafts
              </span>
            </Link>
            <p className="text-sm font-sans text-[#A8A8A8] leading-relaxed max-w-xs">
              Premium machine embroidery &amp; designer Aari works from Perunthotam, Mayiladuthurai.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-[11px] font-sans font-semibold tracking-[0.14em] uppercase text-[#5C5C5C] mb-6">
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm font-sans text-[#A8A8A8] hover:text-white transition-colors duration-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-sans font-semibold tracking-[0.14em] uppercase text-[#5C5C5C] mb-6">
              Contact
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="https://wa.me/917845088080"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-sans text-[#A8A8A8] hover:text-[#D4AF37] transition-colors duration-300"
                >
                  WhatsApp: +91 78450 88080
                </a>
              </li>
              <li>
                <a
                  href="mailto:mahathimithraarts@gmail.com"
                  className="text-sm font-sans text-[#A8A8A8] hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Email: mahathimithraarts@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://share.google/z7umhFv6jwgUZVNz9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-sans text-[#A8A8A8] hover:text-[#D4AF37] transition-colors duration-300"
                >
                  Google Business Profile
                </a>
              </li>
              <li className="text-sm font-sans text-[#A8A8A8]">
                Perunthotam, Mayiladuthurai, Tamil Nadu
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-[#5C5C5C]">
            &copy; {year} Mahathi Mithra Arts &amp; Crafts. All rights reserved.
          </p>
          <p className="text-xs font-sans text-[#5C5C5C]">
            Crafted with precision &mdash; Mayiladuthurai
          </p>
        </div>

      </div>
    </footer>
  );
}
