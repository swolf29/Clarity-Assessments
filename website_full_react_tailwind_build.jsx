/*
Updated React + Tailwind website scaffold
- Removed Testimonials section
- Font integration: uses Google Font "Merriweather" (serif like Colorado CAC)
- Color palette: deep blue, soft gray-blue, muted accent
- Typography scale + spacing: larger headings, balanced white space, refined line-height

Tailwind config addition:
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1B365D',
          light: '#E8EEF5',
          accent: '#6C91BF',
        },
      },
      fontFamily: {
        serif: ['Merriweather', 'serif'],
      },
      lineHeight: {
        relaxed: '1.75',
      },
      spacing: {
        18: '4.5rem',
      },
      fontSize: {
        'heading-xl': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-lg': ['2.25rem', { lineHeight: '1.25' }],
        'heading-md': ['1.5rem', { lineHeight: '1.4' }],
      },
    },
  },
}
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Mail, Phone, MapPin } from 'lucide-react';

const HERO_IMAGE_URL = '/hero.jpg';
const LOGO_TEXT = 'YourBrand';

function Nav({ onOpen }) {
  return (
    <header className="bg-white/90 backdrop-blur sticky top-0 z-40 font-serif shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-brand-blue flex items-center justify-center text-white font-bold">YB</div>
          <div className="font-semibold text-xl text-brand-blue tracking-tight">{LOGO_TEXT}</div>
        </div>
        <nav className="hidden md:flex gap-8 items-center text-base text-brand-blue font-medium">
          <a href="#home" className="hover:text-brand-accent">Home</a>
          <a href="#services" className="hover:text-brand-accent">Services</a>
          <a href="#about" className="hover:text-brand-accent">About</a>
          <a href="#contact" className="hover:text-brand-accent">Contact</a>
          <a href="#pricing" className="px-5 py-2.5 rounded-md bg-brand-blue text-white hover:bg-brand-accent transition">Get Started</a>
        </nav>
        <button onClick={onOpen} className="md:hidden p-2 text-brand-blue">
          <Menu />
        </button>
      </div>
    </header>
  );
}

function MobileNav({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 z-50 font-serif">
      <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="absolute right-0 top-0 w-80 h-full bg-white p-8 text-brand-blue">
        <div className="flex items-center justify-between">
          <div className="font-semibold text-lg">{LOGO_TEXT}</div>
          <button onClick={onClose}><X /></button>
        </div>
        <nav className="mt-8 flex flex-col gap-6 text-base">
          <a href="#home" onClick={onClose}>Home</a>
          <a href="#services" onClick={onClose}>Services</a>
          <a href="#about" onClick={onClose}>About</a>
          <a href="#contact" onClick={onClose}>Contact</a>
          <a href="#pricing" className="mt-6 px-5 py-2.5 rounded-md bg-brand-blue text-white hover:bg-brand-accent transition">Get Started</a>
        </nav>
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="bg-brand-light font-serif">
      <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-heading-xl font-extrabold text-brand-blue">Professional neuropsychology and assessment services you can trust</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mt-8 text-lg text-gray-700 leading-relaxed max-w-xl">Compassionate, thorough, and evidence-based care tailored to children, adolescents, and adults. Our practice is modeled for clarity, accessibility, and patient-first values.</motion.p>

          <div className="mt-10 flex gap-5">
            <a href="#contact" className="px-7 py-3 rounded-md bg-brand-blue text-white hover:bg-brand-accent transition font-medium">Request Appointment</a>
            <a href="#services" className="px-7 py-3 rounded-md border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white transition font-medium">Our Services</a>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src={HERO_IMAGE_URL} alt="Hero" className="w-full h-96 object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    { title: 'Neuropsychological Assessments', desc: 'Comprehensive evaluations for learning, memory, attention, and development.' },
    { title: 'Autism & Developmental Testing', desc: 'Specialized assessments for autism spectrum and other developmental concerns.' },
    { title: 'Psychological Evaluations', desc: 'Assessments for mood, behavior, and emotional well-being.' },
    { title: 'Consultation & Support', desc: 'Guidance for families, schools, and healthcare providers.' },
  ];
  return (
    <section id="services" className="py-24 bg-white font-serif">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-sm uppercase tracking-wide text-brand-accent font-semibold">Services</h3>
          <h2 className="text-heading-lg font-bold text-brand-blue">Our Areas of Expertise</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((it, idx) => (
            <motion.div key={idx} whileHover={{ y: -6 }} className="bg-brand-light p-8 rounded-xl shadow-sm transition">
              <div className="font-semibold text-brand-blue text-lg">{it.title}</div>
              <div className="mt-3 text-gray-700 text-sm leading-relaxed">{it.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (res.ok) setStatus('sent'); else setStatus('error');
    } catch (err) { setStatus('error'); }
  }

  return (
    <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow max-w-2xl mx-auto font-serif space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border p-3.5 rounded border-gray-300 focus:ring-2 focus:ring-brand-accent outline-none" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border p-3.5 rounded border-gray-300 focus:ring-2 focus:ring-brand-accent outline-none" />
      </div>
      <textarea required placeholder="How can we help?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border p-3.5 rounded h-40 border-gray-300 focus:ring-2 focus:ring-brand-accent outline-none" />
      <div className="flex items-center justify-between">
        <button type="submit" className="px-7 py-3 rounded-md bg-brand-blue text-white hover:bg-brand-accent transition font-medium">Send message</button>
        <div className="text-sm text-gray-500">{status === 'sending' ? 'Sending...' : status === 'sent' ? 'Thanks! We got it.' : status === 'error' ? 'Error. Try again.' : ''}</div>
      </div>
    </form>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-blue text-gray-200 py-16 font-serif">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <div className="font-semibold text-white text-lg mb-3">{LOGO_TEXT}</div>
          <p className="text-sm leading-relaxed">Neuropsychology and developmental assessment services with care and clarity.</p>
        </div>
        <div>
          <div className="font-semibold text-white text-lg">Contact</div>
          <div className="mt-4 flex flex-col gap-2 text-sm leading-relaxed">
            <div className="flex items-center gap-2"><Phone size={14}/> (555) 555-5555</div>
            <div className="flex items-center gap-2"><Mail size={14}/> info@yourbrand.com</div>
            <div className="flex items-center gap-2"><MapPin size={14}/> Rochester, MN</div>
          </div>
        </div>
        <div>
          <div className="font-semibold text-white text-lg">Links</div>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
      <div className="mt-10 text-center text-xs text-gray-400">© {new Date().getFullYear()} {LOGO_TEXT}. All rights reserved.</div>
    </footer>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="antialiased text-slate-900 font-serif">
      <Nav onOpen={() => setMobileOpen(true)} />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <main>
        <Hero />
        <Services />

        <section id="about" className="py-24 bg-brand-light font-serif">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-heading-lg font-bold text-brand-blue">About Us</h2>
              <p className="mt-6 text-gray-700 leading-relaxed text-lg">We are dedicated to providing comprehensive, compassionate, and evidence-based assessments. Inspired by leading practices in neuropsychology and developmental services, our approach emphasizes clarity, accessibility, and collaboration with families and providers.</p>
              <ul className="mt-6 list-disc ml-6 text-gray-700 space-y-2">
                <li>Comprehensive, individualized evaluations</li>
                <li>Family-centered recommendations</li>
                <li>Collaborative approach with schools & healthcare providers</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src="/about.jpg" alt="About" className="w-full h-80 object-cover" />
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 bg-white font-serif">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h3 className="text-sm uppercase tracking-wide text-brand-accent font-semibold">Contact</h3>
              <h2 className="text-heading-lg font-bold text-brand-blue">Schedule an Appointment</h2>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
