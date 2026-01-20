'use client';

import IphoneScroll from "@/components/IphoneScroll";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <IphoneScroll />

      {/* Features Section - High-End Bento Grid */}
      <section id="features" className="py-40 px-6 md:px-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-32"
          >
            <span className="text-apple-blue font-bold tracking-[0.2em] uppercase text-xs mb-6 block">Intelligence</span>
            <h2 className="text-7xl md:text-8xl font-bold tracking-[-0.04em] text-apple-black leading-[0.95]">
              Built for <br />
              <span className="text-gray-300">Apple Intelligence.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* A18 Chip - Asymmetrical large card */}
            <div className="md:col-span-12 lg:col-span-7 bg-apple-gray rounded-[3rem] p-16 flex flex-col justify-between overflow-hidden group relative border border-black/[0.02] transition-all duration-700 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)]">
              <div className="z-10">
                <h3 className="text-5xl font-bold mb-6 tracking-tight leading-none text-apple-black">A18 Bionic</h3>
                <p className="text-gray-400 text-2xl font-medium max-w-sm leading-tight tracking-tight">
                  The most advanced chip <br className="hidden md:block" /> in a smartphone. Ever.
                </p>
              </div>
              <div className="mt-20">
                <button className="text-apple-blue font-bold text-lg hover:underline transition-all">Learn how &gt;</button>
              </div>
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,#3b82f618,transparent_60%)] group-hover:scale-110 transition-transform duration-1000" />
            </div>

            {/* Camera Control - Minimalist high-impact */}
            <div className="md:col-span-6 lg:col-span-5 bg-apple-black text-white rounded-[3rem] p-16 flex flex-col justify-end group overflow-hidden transition-all duration-700 hover:scale-[1.01]">
              <div className="flex-1 flex items-start">
                <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-white/10 group-hover:scale-125 transition-transform duration-700" />
                </div>
              </div>
              <h3 className="text-4xl font-bold mb-4 tracking-tight">Camera Control</h3>
              <p className="text-gray-400 text-xl font-medium opacity-80">Tactile. Responsive. Instant.</p>
            </div>

            {/* Action Button */}
            <div className="md:col-span-6 lg:col-span-5 bg-apple-blue text-white rounded-[3rem] p-16 flex flex-col justify-between group hover:shadow-2xl hover:shadow-apple-blue/30 transition-all duration-700">
              <div className="w-16 h-16 rounded-3xl bg-white/20 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="stroke-white">
                  <path d="M12 5V19M5 12H19" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-4xl font-bold mb-4 tracking-tight">Action Button</h3>
                <p className="text-blue-100 text-xl font-medium opacity-90">Ready for anything.</p>
              </div>
            </div>

            {/* Battery Life - Technical detail */}
            <div className="md:col-span-12 lg:col-span-7 bg-apple-gray rounded-[3rem] p-16 flex flex-col md:flex-row items-center justify-between group border border-black/[0.02] transition-all duration-700">
              <div className="mb-12 md:mb-0">
                <h3 className="text-5xl font-bold mb-4 tracking-tight text-apple-black">Battery Life</h3>
                <p className="text-gray-400 text-2xl font-medium max-w-xs leading-tight tracking-tight">Go all day. <br className="hidden md:block" /> And all night.</p>
              </div>
              <div className="relative">
                <span className="text-[12rem] font-black text-apple-black/5 leading-none select-none transition-colors group-hover:text-apple-blue/10">27</span>
                <span className="absolute bottom-6 right-0 text-xl font-bold text-gray-400 tracking-widest uppercase">Hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section - Technical Luxury */}
      <section id="specifications" className="py-40 px-6 md:px-20 bg-apple-gray">
        <div className="max-w-4xl mx-auto">
          <div className="mb-32">
            <h2 className="text-6xl md:text-7xl font-bold tracking-tight text-apple-black">General <br className="md:hidden" /> Specs.</h2>
            <div className="w-24 h-2 bg-apple-blue mt-8 rounded-full" />
          </div>

          <div className="space-y-0">
            <SpecRow label="Display" value='6.1" or 6.7" Super Retina XDR' />
            <SpecRow label="Material" value="Aerospace-grade Aluminum" />
            <SpecRow label="Camera" value="48MP Fusion | 12MP Ultra Wide" />
            <SpecRow label="Safety" value="Crash Detection | SOS" />
            <SpecRow label="Connector" value="USB-C (USB 2 support)" />
          </div>
        </div>
      </section>

      {/* Immersive Footer Experince */}
      <section id="experience" className="bg-apple-black min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Abstract light leak */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,#3b82f611,transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,#0071e311,transparent_50%)]" />

        <div className="max-w-5xl mx-auto text-center px-6 relative z-10">
          <motion.h3
            initial={{ opacity: 0, scale: 1.1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-7xl md:text-[10rem] font-bold tracking-[-0.05em] leading-none mb-12 text-white"
          >
            Dive in.
          </motion.h3>
          <p className="text-2xl md:text-3xl text-gray-400 font-medium mb-20 tracking-tight">Available starting 9.20</p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-10">
            <a
              href="https://www.apple.com/in/shop/buy-iphone/iphone-16"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium text-xl shadow-[0_20px_60px_-15px_rgba(0,113,227,0.3)]"
            >
              Order now
            </a>
            <button className="text-white text-xl font-semibold hover:text-apple-blue transition-colors flex items-center gap-2 group">
              Watch the keynote
              <span className="group-hover:translate-x-1 transition-transform">&gt;</span>
            </button>
          </div>
        </div>

        {/* Subtle decorative grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
      </section>
    </main>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex flex-col md:flex-row md:items-baseline justify-between py-12 border-b border-black/[0.05] group cursor-default"
    >
      <span className="text-xs font-bold text-gray-400 mb-4 md:mb-0 uppercase tracking-[0.3em] transition-colors group-hover:text-apple-blue">
        {label}
      </span>
      <span className="text-3xl md:text-4xl font-bold text-apple-black tracking-[-0.03em] transition-all group-hover:translate-x-2">
        {value}
      </span>
    </motion.div>
  );
}
