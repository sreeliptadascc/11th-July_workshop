import React from 'react';
import { motion } from 'motion/react';
import { BENTO_TRACKS, WORKSHOP_TIMELINE } from '../data';
import { Sparkles, Cpu, Megaphone, CalendarRange, Clock, Coffee, ChevronRight, CheckCircle } from 'lucide-react';

// Map icon string names to real Lucide components to prevent React/TypeScript runtime crashes
const iconMap: Record<string, React.ComponentType<any>> = {
  Sparkles: Sparkles,
  Cpu: Cpu,
  Megaphone: Megaphone,
  CalendarRange: CalendarRange,
};

export default function Curriculum() {
  return (
    <section id="curriculum-section" className="py-24 px-4 md:px-8 bg-neutral-950 text-white relative border-t border-white/10">
      
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[350px] h-[350px] bg-teal-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3"
          >
            The Masterclass Blueprint
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter text-neutral-100"
          >
            Syllabus Engineered for Brand Dominance
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-neutral-400 text-sm md:text-base font-sans"
          >
            No fluff, no abstract formulas. Over 5 practical hours, we will map out complete systems to grow your influence, automate content, and capture high-intent leads.
          </motion.p>
        </div>

        {/* 1. Bento Grid - Key Tracks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {BENTO_TRACKS.map((track, index) => {
            const IconComponent = iconMap[track.icon] || Sparkles;
            return (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-2xl border border-white/10 p-6 md:p-8 bg-gradient-to-br ${track.color} transition-all duration-300 hover:scale-[1.01]`}
              >
                {/* Visual grid light effect */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/2 rounded-full blur-xl pointer-events-none" />

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-neutral-950 border border-white/10 rounded-xl text-neutral-100 shadow-md">
                    <IconComponent className="w-6 h-6 text-emerald-400" />
                  </div>
                  
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Track 0{index + 1}</span>
                    <h3 className="text-xl font-display font-black uppercase tracking-tight text-neutral-100 mt-1">{track.title}</h3>
                    <p className="text-sm font-semibold text-neutral-400 mt-1">{track.subtitle}</p>
                    <p className="text-xs md:text-sm text-neutral-500 mt-3 leading-relaxed">{track.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 2. Horizontal split for Timeline / Schedule */}
        <div className="bg-neutral-900/40 border border-white/10 rounded-3xl p-6 md:p-12 backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Timeline Left Intro info */}
            <div className="lg:col-span-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">The Agenda</span>
                <h3 className="text-2xl md:text-3xl font-display font-black uppercase tracking-tight text-neutral-100 mt-2">What happens on July 11th?</h3>
                <p className="text-sm text-neutral-400 mt-4 leading-relaxed font-sans">
                  We start sharp at 11:30 AM at the Waltair Club. Make sure to arrive 15 minutes early to grab your entry pass and take your seat.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Interactive Q&A Session Included</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>1-Hour Gourmet Lunch & Networking</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Real-World Case Studies & PDF Materials</span>
                </div>
              </div>
            </div>

            {/* Timeline Vertical Timeline */}
            <div className="lg:col-span-2 relative border-l border-white/10 ml-2 pl-6 sm:pl-8 space-y-10">
              {WORKSHOP_TIMELINE.map((item, index) => {
                const isBreak = item.title.includes("Networking Break");
                return (
                  <motion.div
                    key={item.time}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative"
                  >
                    {/* Time node marker */}
                    <div className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 sm:w-8 h-6 sm:h-8 rounded-full border bg-neutral-950 flex items-center justify-center text-[10px] sm:text-xs font-black font-mono ${isBreak ? 'border-amber-500/80 text-amber-400' : 'border-emerald-500/80 text-emerald-400'}`}>
                      {isBreak ? <Coffee className="w-3 sm:w-4 h-3 sm:h-4 text-amber-400" /> : index + 1}
                    </div>

                    <div className="bg-neutral-950/40 rounded-xl p-4 sm:p-5 border border-white/10 hover:border-emerald-400/30 transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-neutral-900 border border-white/10 text-[10px] sm:text-xs font-semibold text-neutral-400 font-mono w-max">
                          {item.time}
                        </span>
                        <span className={`text-[11px] sm:text-xs font-mono font-semibold ${isBreak ? 'text-amber-400' : 'text-emerald-400'}`}>
                          Led by: {item.speaker}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-display font-bold text-neutral-100 mt-2">
                        {item.title}
                      </h4>
                      <p className="text-neutral-400 text-xs sm:text-sm mt-1.5 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
}
