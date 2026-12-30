import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
        'Hello Universal Fusing Systems, I would like to enquire about your PVC ID card machines.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Universal Fusing Systems"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-xl hover:bg-emerald-700 hover:scale-105 transition-all"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
