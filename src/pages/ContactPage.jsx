import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SALON_INFO } from '../data/siteData';

export function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    occasion: 'Bridal Makeup Enquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    SALON_INFO.whatsappPrefill
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="pb-20">
      <section className="border-b border-[#C79A4B]/25 bg-[#F4EAE2]/65 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6736] uppercase">
            Get In Touch
          </p>
          <h1 className="mt-2 font-serif-display text-4xl font-semibold text-[#1F1719] sm:text-5xl">
            Contact T&amp;D Parlour
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E4D52] sm:text-base">
            Have a bridal date, saree pre-pleating drop-off, or studio enquiry? Call, message on
            WhatsApp, or send a note below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#C79A4B]/30 bg-white p-6 shadow-sm">
              <h2 className="font-serif-display text-2xl font-semibold text-[#1F1719]">
                Direct Channels
              </h2>
              <div className="mt-5 space-y-4">
                <a
                  href={SALON_INFO.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-[#C79A4B]/25 bg-[#FBF6F1] p-4 transition hover:border-[#5B1526]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5B1526] text-[#DFBD7C]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#8C6736] uppercase">
                      Phone
                    </span>
                    <span className="text-sm font-semibold text-[#1F1719]">
                      {SALON_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-[#C79A4B]/25 bg-[#FBF6F1] p-4 transition hover:border-[#25D366]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#8C6736] uppercase">
                      WhatsApp
                    </span>
                    <span className="text-sm font-semibold text-[#1F1719]">
                      Chat with T&amp;D Kompally
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-xl border border-[#C79A4B]/25 bg-[#FBF6F1] p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3E0C18] text-[#DFBD7C]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#8C6736] uppercase">
                      Email
                    </span>
                    <span className="text-sm italic text-[#7D6167]">{SALON_INFO.email}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#C79A4B]/20 pt-5">
                <p className="text-xs font-semibold tracking-widest text-[#8C6736] uppercase">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#5B1526] px-4 py-2 text-xs font-semibold text-[#FBF6F1]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#DFBD7C]" />
                    Instagram ({SALON_INFO.instagramHandle})
                  </a>
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C79A4B]/45 px-4 py-2 text-xs font-semibold text-[#5B1526]"
                  >
                    Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="mt-3 text-xs italic text-[#7D6167]">
                  Facebook: {SALON_INFO.facebookUrl}
                </p>
              </div>
            </div>
          </div>

          {/* Demo Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#C79A4B]/30 bg-white p-7 shadow-sm sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif-display text-3xl font-semibold text-[#1F1719]">
                  Send an Enquiry
                </h2>
                <span className="rounded-full bg-[#F4EAE2] px-3 py-1 text-[11px] font-medium text-[#5B1526]">
                  Demo Contact Form (No Backend)
                </span>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#C79A4B]/40 bg-[#FBF6F1] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#5B1526]" />
                  <h3 className="mt-3 font-serif-display text-2xl font-semibold text-[#1F1719]">
                    Thank you, {formState.name}!
                  </h3>
                  <p className="mt-2 text-sm text-[#5E4D52]">
                    Your demo enquiry for <strong>{formState.occasion}</strong> has been recorded
                    locally. For immediate assistance, please call {SALON_INFO.phoneDisplay} or
                    message us on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        phone: '',
                        occasion: 'Bridal Makeup Enquiry',
                        message: '',
                      });
                    }}
                    className="mt-5 rounded-full bg-[#5B1526] px-6 py-2.5 text-xs font-semibold text-[#FBF6F1]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Enter your name"
                        className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-occasion"
                      className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-occasion"
                      value={formState.occasion}
                      onChange={(e) => setFormState({ ...formState, occasion: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                    >
                      <option>Bridal Makeup Enquiry</option>
                      <option>Saree Pre-Pleating &amp; Draping</option>
                      <option>Party / Reception Makeup</option>
                      <option>Hair, Facial &amp; Everyday Care</option>
                      <option>On-Site / Outdoor Booking</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Share your preferred date, saree count, or questions..."
                      className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#5B1526] px-7 py-3 text-xs font-semibold tracking-wider text-[#FBF6F1] uppercase shadow-sm transition hover:bg-[#3E0C18]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#DFBD7C]" />
                    Submit Demo Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
