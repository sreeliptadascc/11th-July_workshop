import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar, Clock, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  onScrollToRegister: () => void;
}

export default function Hero({ onScrollToRegister }: HeroProps) {
  // Target: 2026-07-11T11:30:00 (since current year is 2026 in metadata)
  const targetDate = new Date('2026-07-11T11:30:00');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft(prev => ({ ...prev, isOver: true }));
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isOver: false
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-height-[95vh] flex flex-col items-center justify-center pt-28 pb-20 px-4 md:px-8 overflow-hidden bg-neutral-950 text-white">
      {/* Mesh gradients for depth */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Decorative background lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-75 pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center">
        {/* Event Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-900 border border-white/10 text-neutral-300 text-xs md:text-sm font-mono uppercase tracking-widest mb-8"
        >
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE IN VISAKHAPATNAM • WALTAIR CLUB</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl md:text-[98px] font-black uppercase tracking-tighter leading-[0.85] bg-gradient-to-b from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent max-w-5xl text-center"
          id="hero-title"
        >
          BRAND & AI <br />
          <span className="text-emerald-400">ACCELERATOR</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-neutral-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed font-sans"
        >
          An elite 5-hour masterclass for local founders and startup owners to multiply brand equity and leverage bleeding-edge AI models. Commanded by <span className="text-emerald-400 font-bold italic">Alekhya Rakhecha</span> & <span className="text-emerald-400 font-bold italic">Ravi Kiran</span>.
        </motion.p>

        {/* Quick Details Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-neutral-900/60 border border-white/10 rounded-xl backdrop-blur-md">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">DATE</p>
              <p className="text-sm font-black text-neutral-200 uppercase">Saturday, July 11th</p>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 bg-neutral-900/60 border border-white/10 rounded-xl backdrop-blur-md">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">TIME (5 Hours)</p>
              <p className="text-sm font-black text-neutral-200 uppercase">11:30 AM – 4:30 PM</p>
            </div>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 bg-neutral-900/60 border border-white/10 rounded-xl backdrop-blur-md">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">VENUE</p>
              <p className="text-sm font-black text-neutral-200 uppercase">Waltair Club, Vizag</p>
            </div>
          </div>
        </motion.div>

        {/* Countdown Timer */}
        {!timeLeft.isOver && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-col items-center"
          >
            <p className="text-xs tracking-widest text-neutral-500 font-mono mb-4 uppercase">Mastermind Seat Reservation Closes In</p>
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="flex flex-col items-center px-4 py-3 bg-neutral-900 border border-white/10 rounded-xl min-w-[70px] sm:min-w-[85px]">
                <span className="font-display text-2xl sm:text-4xl font-black text-emerald-400">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="text-[9px] text-neutral-500 font-mono mt-0.5 font-bold">DAYS</span>
              </div>
              <span className="text-neutral-700 text-xl font-black font-mono">:</span>
              <div className="flex flex-col items-center px-4 py-3 bg-neutral-900 border border-white/10 rounded-xl min-w-[70px] sm:min-w-[85px]">
                <span className="font-display text-2xl sm:text-4xl font-black text-emerald-400">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[9px] text-neutral-500 font-mono mt-0.5 font-bold">HOURS</span>
              </div>
              <span className="text-neutral-700 text-xl font-black font-mono">:</span>
              <div className="flex flex-col items-center px-4 py-3 bg-neutral-900 border border-white/10 rounded-xl min-w-[70px] sm:min-w-[85px]">
                <span className="font-display text-2xl sm:text-4xl font-black text-emerald-400">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[9px] text-neutral-500 font-mono mt-0.5 font-bold">MINS</span>
              </div>
              <span className="text-neutral-700 text-xl font-black font-mono">:</span>
              <div className="flex flex-col items-center px-4 py-3 bg-neutral-900 border border-white/10 rounded-xl min-w-[70px] sm:min-w-[85px]">
                <span className="font-display text-2xl sm:text-4xl font-black text-rose-500">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[9px] text-neutral-500 font-mono mt-0.5 font-bold">SECS</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          <button
            onClick={onScrollToRegister}
            id="cta-primary-btn"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-black bg-emerald-400 text-black shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] hover:bg-emerald-350 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2 group uppercase tracking-widest text-sm"
          >
            Secure Exclusive Pass
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
          </button>
          
          <button
            onClick={() => {
              const el = document.getElementById('curriculum-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 transition-colors cursor-pointer uppercase tracking-wider text-sm"
          >
            View Mastery Tracks
          </button>
        </motion.div>

        {/* trust/exclusive badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-xs text-neutral-500 flex items-center gap-1.5 font-mono uppercase tracking-wider"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Strictly limited to 45 seats for elite founder networking & live hotseats.</span>
        </motion.div>
      </div>
    </section>
  );
}
