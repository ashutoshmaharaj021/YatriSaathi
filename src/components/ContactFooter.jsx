import React, { useState } from 'react';
import { MapPin, Phone, Mail, Compass, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { submitContactMessage } from '../lib/inquiriesService';

export default function ContactFooter({ onBookNow }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || email.trim().length < 3) {
      setErrorMsg('Please enter your name and email or mobile number.');
      return;
    }
    try {
      setSending(true);
      await submitContactMessage({
        name: name.trim(),
        contactInfo: email.trim(),
        message: message.trim(),
      });
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send inquiry right now.');
    } finally {
      setSending(false);
    }
  };

  return (
    <footer id="contact" className="mx-auto max-w-[1440px] px-2 pt-4 pb-6 sm:px-4 lg:px-6">
      <div className="overflow-hidden rounded-[28px] bg-[#111814] text-white sm:rounded-[36px]">
        {/* Top Contact Grid */}
        <div className="grid grid-cols-1 gap-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:px-14">
          {/* Brand & Offices */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10">
                <Compass className="h-5 w-5 text-[#B4E61D]" />
              </span>
              <p className="font-display text-xl font-bold tracking-tight text-white">YatriSaathi</p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-white/75">
              Registered Himachal Pradesh tourism operator crafting safe, memorable, and authentic mountain holidays across Himachal &amp; Uttarakhand.
            </p>

            <div className="space-y-3 text-xs text-white/80 sm:text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B4E61D]" />
                <span>
                  <strong className="text-white">Shimla HQ:</strong> 2nd Floor, Scandal Point Arcade, The Mall Road, Shimla, HP 171001
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B4E61D]" />
                <span>
                  <strong className="text-white">Branch Desks:</strong> Aleo Road, Manali (HP) &amp; Rajpur Road, Dehradun (UK)
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B4E61D]" />
                <span>+91 98160 44210 / 0177-2654321 (9 AM – 9 PM IST)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B4E61D]" />
                <span>namaste@yatrisaathi.in</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-3">
            <div>
              <h4 className="font-display text-sm font-bold text-[#B4E61D]">Himachal Tours</h4>
              <ul className="mt-3 space-y-2 text-xs text-white/75 sm:text-sm">
                <li><a href="#packages" className="hover:text-white">Manali &amp; Solang</a></li>
                <li><a href="#packages" className="hover:text-white">Spiti &amp; Chandratal</a></li>
                <li><a href="#packages" className="hover:text-white">Shimla &amp; Mashobra</a></li>
                <li><a href="#packages" className="hover:text-white">Dharamshala &amp; Bir</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-[#B4E61D]">Uttarakhand Tours</h4>
              <ul className="mt-3 space-y-2 text-xs text-white/75 sm:text-sm">
                <li><a href="#packages" className="hover:text-white">Kedarnath &amp; Badrinath</a></li>
                <li><a href="#packages" className="hover:text-white">Rishikesh &amp; Mussoorie</a></li>
                <li><a href="#packages" className="hover:text-white">Nainital &amp; Corbett</a></li>
                <li><a href="#packages" className="hover:text-white">Auli &amp; Chopta Trek</a></li>
              </ul>
            </div>
          </div>

          {/* Contact / Callback Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 lg:col-span-4">
            <h4 className="font-display text-lg font-bold text-white">Send Us a Message</h4>
            <p className="mt-1 text-xs text-white/70">
              Questions on road conditions, senior citizen yatra permits, or group discounts?
            </p>

            {sent ? (
              <div className="mt-4 rounded-2xl border border-[#B4E61D]/40 bg-[#1B271E] p-4 text-xs text-white">
                <CheckCircle2 className="mb-2 h-6 w-6 text-[#B4E61D]" />
                <p className="font-semibold">Dhanyawad! Message received.</p>
                <p className="mt-1 text-white/75">Our Shimla travel desk will reply within 2 hours.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-3 text-xs font-bold text-[#B4E61D] underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-xs text-white placeholder-white/45 outline-none focus:border-[#B4E61D]"
                />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email or Mobile (+91)"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-xs text-white placeholder-white/45 outline-none focus:border-[#B4E61D]"
                />
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your preferred dates & destinations..."
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-xs text-white placeholder-white/45 outline-none focus:border-[#B4E61D]"
                />
                {errorMsg && <p className="text-xs font-semibold text-red-400">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#B4E61D] py-2.5 text-xs font-bold text-[#111814] transition hover:bg-[#c5f336] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{sending ? 'Sending...' : 'Send Inquiry'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-5 text-xs text-white/60 sm:flex-row sm:px-10 lg:px-14">
          <p>© {new Date().getFullYear()} YatriSaathi Holidays Pvt. Ltd. • Himachal Tourism Reg. No. HP-SML-2026-841</p>
          <button
            type="button"
            onClick={onBookNow}
            className="font-semibold text-[#B4E61D] hover:underline"
          >
            Send Inquiry →
          </button>
        </div>
      </div>
    </footer>
  );
}
