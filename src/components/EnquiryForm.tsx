'use client';

import { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { MACHINES } from '@/data/machines';
import { COMPANY_INFO } from '@/data/company';

interface EnquiryFormProps {
  defaultProduct?: string;
  compact?: boolean;
}

export function EnquiryForm({ defaultProduct = '', compact = false }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('India');
  const [product, setProduct] = useState(defaultProduct || MACHINES[0].name);
  const [capacity, setCapacity] = useState('');
  const [message, setMessage] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (defaultProduct) setProduct(defaultProduct);
  }, [defaultProduct]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          companyName,
          mobile,
          email,
          country,
          product,
          capacity,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

      setStatus('success');
      setFeedback(
        'Thank you! Your enquiry has been recorded. Our team will reach out shortly, or you can message us directly on WhatsApp below.'
      );
      setFullName('');
      setCompanyName('');
      setMobile('');
      setEmail('');
      setCapacity('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please contact us via WhatsApp or phone.'
      );
    }
  }

  function handleWhatsApp() {
    const text = [
      'Hello Universal Fusing Systems,',
      `Name: ${fullName || 'N/A'}`,
      companyName ? `Company: ${companyName}` : null,
      `Mobile: ${mobile || 'N/A'}`,
      email ? `Email: ${email}` : null,
      `Country: ${country || 'India'}`,
      `Product Interested In: ${product}`,
      capacity ? `Required Capacity: ${capacity}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Rajesh Sharma"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
          />
        </div>

        <div>
          <label htmlFor="enq-company" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Company Name
          </label>
          <input
            id="enq-company"
            type="text"
            autoComplete="organization"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Apex ID Solutions"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Mobile Number *
          </label>
          <input
            id="enq-mobile"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
          />
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-country" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Country *
          </label>
          <input
            id="enq-country"
            type="text"
            required
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="India"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
          />
        </div>

        <div>
          <label htmlFor="enq-product" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Product Interested In *
          </label>
          <select
            id="enq-product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
          >
            {MACHINES.map((m) => (
              <option key={m.slug} value={m.name}>
                {m.name} ({m.dailyCapacity})
              </option>
            ))}
            <option value="Complete ID Card Plant / Multiple Machines">
              Complete ID Card Plant / Multiple Machines
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-capacity" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Required Production Capacity
        </label>
        <input
          id="enq-capacity"
          type="text"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          placeholder="e.g. 3,000 – 10,000 cards per day"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
        />
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Message
        </label>
        <textarea
          id="enq-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your card types, delivery city, or any technical questions..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
        />
      </div>

      {status === 'success' && (
        <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-sm text-rose-800">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-rose-600" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-royal px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-navy disabled:opacity-60 transition-colors"
        >
          <Send className="h-4 w-4" />
          <span>{status === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Enquiry</span>
        </button>
      </div>
    </form>
  );
}
