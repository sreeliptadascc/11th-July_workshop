import React from 'react';
import { motion } from 'motion/react';
import { HOSTS } from '../data';
import { BadgeCheck, Sparkles, Cpu, Award } from 'lucide-react';

export default function Hosts() {
  return (
    <section id="hosts-section" className="py-24 px-4 md:px-8 bg-neutral-950 text-white relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-teal-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3"
          >
            Meet Your Mentors
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter text-neutral-100"
          >
            Commanded by Brand & Tech Authorities
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-neutral-400 text-sm md:text-base font-sans"
          >
            Learn directly from active practitioners who build real-world brands and state-of-the-art AI systems daily. No textbook theories, only proven frameworks.
          </motion.p>
        </div>

        {/* Hosts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          {HOSTS.map((host, index) => {
            const isAlekhya = index === 0;
            return (
              <motion.div
                key={host.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="group relative flex flex-col sm:flex-row gap-6 p-6 rounded-2xl bg-neutral-900/50 border border-white/10 hover:border-emerald-400/30 hover:bg-neutral-900/80 transition-all backdrop-blur-md"
              >
                {/* Visual Glow border on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl bg-emerald-500" />

                {/* Avatar */}
                <div className="relative w-full sm:w-44 h-56 sm:h-auto overflow-hidden rounded-xl bg-neutral-800 flex-shrink-0">
                  <img
                    src={host.avatar}
                    alt={host.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent opacity-60" />
                  
                  {/* Badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-950/80 border border-white/10 backdrop-blur-sm text-[10px] tracking-wider font-mono uppercase text-neutral-300">
                    {isAlekhya ? <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> : <Cpu className="w-3.5 h-3.5 text-emerald-400" />}
                    {isAlekhya ? "BRANDING" : "AI TECH"}
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between flex-grow">
                  <div>
                    {/* Role Title */}
                    <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                      {host.role}
                    </p>
                    
                    {/* Name */}
                    <h3 className="text-xl md:text-2xl font-display font-black uppercase tracking-tight mt-1 text-neutral-100 flex items-center gap-2">
                      {host.name}
                      <Award className="w-5 h-5 text-emerald-400" />
                    </h3>
                    
                    {/* Bio */}
                    <p className="text-neutral-400 text-xs md:text-sm mt-3 leading-relaxed">
                      {host.bio}
                    </p>
                  </div>

                  {/* Expertise Tags */}
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-2 font-bold">Core Competencies</p>
                    <div className="flex flex-wrap gap-1.5">
                      {host.expertise.map((tag) => (
                        <span
                          key={tag}
                          className="flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-md bg-neutral-950/60 border border-white/10 text-neutral-300"
                        >
                          <BadgeCheck className="w-3.5 h-3.5 flex-shrink-0 text-emerald-400" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
