import Link from 'next/link';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

export function Footer() {
  return (
    <footer className="sticky bottom-0 z-0 bg-navy text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/images/logo-uf.webp"
                alt="Universal Fusing Systems (UFS) Logo"
                width={44}
                height={37}
                className="h-9 w-auto rounded bg-white p-0.5"
              />
              <div>
                <span className="block text-base font-bold text-white">
                  {COMPANY_INFO.name}
                </span>
                <span className="block text-xs text-cyan font-semibold">
                  Since {COMPANY_INFO.established}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Manufacturer of heavy-duty hydraulic PVC ID card fusing machines and automatic motorized ID card cutters in Pune, Maharashtra.
            </p>
            <p className="text-xs text-slate-400">
              GST: <span className="text-slate-200 font-mono">{COMPANY_INFO.gst}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-cyan transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-cyan transition-colors">About Us</Link></li>
              <li><Link href="/why-choose-us" className="hover:text-cyan transition-colors">Why Choose Us</Link></li>
              <li><Link href="/applications" className="hover:text-cyan transition-colors">Applications</Link></li>
              <li><Link href="/gallery" className="hover:text-cyan transition-colors">Machine Gallery</Link></li>
              <li><Link href="/blog" className="hover:text-cyan transition-colors">Guides &amp; Blog</Link></li>
              <li><Link href="/quote" className="hover:text-cyan transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/pvc-id-card-fusing-machines" className="hover:text-cyan transition-colors">
                  PVC ID Card Fusing Machines
                </Link>
              </li>
              <li>
                <Link href="/products/ufs-a5" className="hover:text-cyan transition-colors">
                  UFS A5 &amp; A4 Series
                </Link>
              </li>
              <li>
                <Link href="/products/ufs-a3" className="hover:text-cyan transition-colors">
                  UFS A3 Industrial Series
                </Link>
              </li>
              <li>
                <Link href="/products/automatic-id-card-cutter" className="hover:text-cyan transition-colors">
                  Automatic Motorized ID Card Cutter
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-cyan transition-colors">
                  View All 12 Models
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-cyan shrink-0 mt-0.5" />
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="hover:text-cyan transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-cyan shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-cyan transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="h-4 w-4 text-cyan shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.domain}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-cyan shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">{COMPANY_INFO.address}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-slate-800 px-2.5 py-1 text-xs font-medium hover:bg-royal hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={COMPANY_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-slate-800 px-2.5 py-1 text-xs font-medium hover:bg-royal hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-slate-800 px-2.5 py-1 text-xs font-medium hover:bg-royal hover:text-white transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {COMPANY_INFO.established}–2026 {COMPANY_INFO.name}. All rights reserved.</p>
          <p>Made in India &bull; {COMPANY_INFO.socialHandle}</p>
        </div>
      </div>
    </footer>
  );
}
