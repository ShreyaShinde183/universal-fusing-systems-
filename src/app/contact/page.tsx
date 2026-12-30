import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact Universal Fusing Systems | Dhayari, Pune, Maharashtra',
  description:
    'Contact Universal Fusing Systems in Dhayari, Pune, Maharashtra. Call +91 7498843126, WhatsApp, email, or submit an online enquiry for PVC ID card machines.',
  path: '/contact',
  keywords: [
    'Universal Fusing Systems Pune',
    'PVC ID card machinery supplier Pune',
  ],
});

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    'Aryan Green Park, Raykar Mala Road, Dhayari, Pune 411041, Maharashtra, India'
  );

  return (
    <main className="bg-surface">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact Us', path: '/contact' }]} />
      <section className="bg-navy text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">Get In Touch</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact Universal Fusing Systems
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            We are looking forward to great business with you. Reach out for quotes, machine selection guidance, or technical support.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-sm">
              <h2 className="text-xl font-extrabold text-navy">Direct Contact</h2>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-royal shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Phone</p>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="text-base font-bold text-navy hover:text-royal"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-royal shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-bold text-navy hover:text-royal break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-royal shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">Address</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-royal px-4 py-2.5 text-xs font-bold text-white hover:bg-navy"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Maps Integration */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <iframe
                title="Universal Fusing Systems Location Map"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-navy mb-5">Send an Enquiry</h2>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
