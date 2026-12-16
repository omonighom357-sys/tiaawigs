import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ATELIER_FAQS } from '../data/catalog';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please complete your name, email, and message');
      return;
    }
    setSent(true);
    showToast('Your message has been sent to our Lagos concierge');
  };

  return (
    <div className="bg-[#FAF8F6] animate-page-enter">
      <section className="border-b border-[#1D181A]/8 bg-gradient-to-b from-[#F2ECE8]/75 to-[#FAF8F6] py-10 sm:py-14">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#B83A64] uppercase">
            Lagos Studio & Client Concierge
          </p>
          <h1 className="mt-2 font-display text-3xl font-normal text-[#1D181A] sm:text-4xl">
            Contact <span className="italic text-[#B83A64]">Us</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#665B5F]">
            Have a sizing question, bespoke color request, or wholesale inquiry? Our Lagos team responds promptly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Obsidian Let's Talk Card */}
          <div className="rounded-2xl bg-[#141112] p-7 text-[#FAF8F6] lg:col-span-5">
            <h2 className="font-display text-2xl font-normal text-white sm:text-3xl">
              Let&apos;s Talk
            </h2>
            <p className="mt-2 text-xs text-[#CFC3C7] leading-relaxed sm:text-sm">
              We would love to hear from you. Reach our Lagos atelier directly through any channel below.
            </p>

            <ul className="mt-7 space-y-4 text-xs sm:text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D8B68B]" />
                <span>0801 234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D8B68B]" />
                <span>WhatsApp Concierge · @tiaawigs</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-[#D8B68B]" />
                <span>Instagram & TikTok · @tiaawigs</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D8B68B]" />
                <span>hello@tiaawigs.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#D8B68B]" />
                <span>Victoria Island & Lekki Dispatch, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#D8B68B]" />
                <span>Monday – Saturday · 9am – 6pm WAT</span>
              </li>
            </ul>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-2xl border border-[#1D181A]/10 bg-white p-6 sm:p-8 lg:col-span-7">
            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#2E6F4E]" />
                <h2 className="mt-3 font-display text-2xl font-normal text-[#1D181A]">
                  Message Received
                </h2>
                <p className="mt-2 mx-auto max-w-md text-xs text-[#665B5F] sm:text-sm">
                  Thank you, {name}. A Tiaa Wigs hair specialist will reply to {email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="mt-5 rounded-full border border-[#1D181A]/15 px-5 py-2 text-xs font-medium text-[#1D181A] hover:bg-[#F2ECE8] cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#1D181A]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#1D181A]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[#1D181A]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Custom Length / Order Inquiry"
                    className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-medium text-[#1D181A]">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="mt-1.5 w-full rounded-xl border border-[#1D181A]/12 bg-[#FAF8F6] px-3.5 py-2.5 text-sm text-[#1D181A] placeholder:text-[#8E7D82] focus:border-[#B83A64] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141112] px-6 py-3 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#B83A64] cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Accordion */}
        <section className="mt-14 border-t border-[#1D181A]/10 pt-12">
          <h2 className="font-display text-2xl font-normal text-[#1D181A] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-[#1D181A]/8 rounded-2xl border border-[#1D181A]/10 bg-white">
            {ATELIER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-medium text-[#1D181A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B83A64] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs leading-relaxed text-[#665B5F] sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </section>
    </div>
  );
};
