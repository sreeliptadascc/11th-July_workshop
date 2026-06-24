/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Hero from './components/Hero';
import Hosts from './components/Hosts';
import Curriculum from './components/Curriculum';
import RegistrationForm from './components/RegistrationForm';
import TicketPass from './components/TicketPass';
import { Ticket } from './types';
import { Sparkles, Calendar, MapPin, ShieldCheck, Cpu } from 'lucide-react';

export default function App() {
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);

  // Scroll helper to form section
  const handleScrollToRegister = () => {
    const el = document.getElementById('registration-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRegistrationSuccess = (ticket: Ticket) => {
    setActiveTicket(ticket);
    // Scroll smoothly back to top when showing the pass
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans antialiased selection:bg-emerald-400 selection:text-black">
      
      {/* FLOATING TRANSLUCENT HEADER NAVIGATION */}
      <header className="fixed top-0 inset-x-0 z-40 bg-neutral-950/65 backdrop-blur-md border-b border-white/10 px-4 md:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTicket(null)}>
            <div className="p-1.5 bg-emerald-400 rounded-lg text-black font-black">
              <Sparkles className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="font-display font-black text-lg tracking-wider bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent uppercase">
              Brand & AI
            </span>
          </div>

          {/* Quick Header Details - Hidden on very small mobiles */}
          <div className="hidden md:flex items-center gap-6 text-xs text-neutral-400 font-mono uppercase tracking-wider">
            <span className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors">
              <Calendar className="w-4 h-4 text-emerald-400" />
              11th July, 2026
            </span>
            <span className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors">
              <MapPin className="w-4 h-4 text-emerald-400" />
              Waltair Club, Vizag
            </span>
          </div>

          {/* Navbar Right Actions */}
          <div>
            {activeTicket ? (
              <button
                onClick={() => setActiveTicket(null)}
                className="px-4 py-2 rounded-lg text-xs font-black bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 transition-all cursor-pointer uppercase tracking-widest font-mono"
              >
                Back to Home
              </button>
            ) : (
              <button
                onClick={handleScrollToRegister}
                className="px-4.5 py-2 rounded-lg text-xs font-black bg-emerald-400 text-black hover:bg-emerald-350 shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all cursor-pointer uppercase tracking-widest"
              >
                Book Pass
              </button>
            )}
          </div>

        </div>
      </header>

      {/* RENDER ACTIVE SCREEN VIEW */}
      <AnimatePresence mode="wait">
        {activeTicket ? (
          /* DIGITAL ENTRY PASS VIP TICKET COMPONENT */
          <motion.div
            key="ticket-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <TicketPass 
              ticket={activeTicket} 
              onReset={() => {
                setActiveTicket(null);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }} 
            />
          </motion.div>
        ) : (
          /* HIGH-CONVERTING LANDING PAGE HOMEPAGE */
          <motion.div
            key="landing-page-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* HERO MODULE */}
            <Hero onScrollToRegister={handleScrollToRegister} />

            {/* SYLLABUS & SCHEDULE BENTO MODULE */}
            <Curriculum />

            {/* MENTORS / HOSTS PROFILE MODULE */}
            <Hosts />

            {/* APPLICATION / RESERVATION MODULE */}
            <RegistrationForm onRegistrationSuccess={handleRegistrationSuccess} />

            {/* LANDING PAGE FOOTER */}
            <footer className="bg-neutral-950 border-t border-white/10 py-16 px-4 md:px-8 text-center relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[150px] bg-emerald-600/3 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-neutral-400 mb-6 font-mono text-xs uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Exclusive Mastermind Event • Waltair Club Lounge</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1 bg-emerald-400 rounded-md text-black font-black">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <span className="font-display font-black text-sm tracking-wider text-neutral-100 uppercase">
                    Brand & AI Accelerator
                  </span>
                </div>

                <p className="text-neutral-500 text-xs max-w-lg leading-relaxed mb-6 font-sans">
                  This Mastermind is an offline, closed-door growth session tailored for Visakhapatnam's startup scene. We maintain a strict cap of 45 delegates to ensure every attendee receives personalized brand and AI automation hotseats.
                </p>

                <p className="text-neutral-600 text-[10px] font-mono">
                  © 2026 Alekhya Rakhecha & Ravi Kiran. Built for Founders & Growth Practitioners.
                </p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
