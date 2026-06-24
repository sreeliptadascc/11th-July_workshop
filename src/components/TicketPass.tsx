import React from 'react';
import { motion } from 'motion/react';
import { Ticket } from '../types';
import { PROBLEMS_LIST } from '../data';
import { 
  Calendar, MapPin, Clock, Download, Share2, Sparkles, CheckCircle2, 
  ArrowLeft, RefreshCw, Smartphone, Award, Coffee, ShieldCheck 
} from 'lucide-react';

interface TicketPassProps {
  ticket: Ticket;
  onReset: () => void;
}

export default function TicketPass({ ticket, onReset }: TicketPassProps) {
  
  // Lookup problem labels by their registered IDs
  const getProblemLabels = () => {
    return ticket.selectedProblems.map(id => {
      const problem = PROBLEMS_LIST.find(p => p.id === id);
      return problem ? problem.label : id;
    });
  };

  const handleDownloadMock = () => {
    alert(`Success! Simulated PDF Ticket ${ticket.ticketId} saved to downloads folder.`);
  };

  const handleShareMock = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Brand & AI Accelerator Mastermind',
        text: `I'm attending the Brand & AI Accelerator at Waltair Club on July 11th!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`I'm attending the Brand & AI Accelerator at Waltair Club on July 11th! Ticket ID: ${ticket.ticketId}`);
      alert("Registration details copied to clipboard!");
    }
  };

  const problemLabels = getProblemLabels();

  return (
    <div className="py-16 px-4 md:px-8 bg-neutral-950 text-white flex flex-col items-center justify-center min-h-[90vh] relative overflow-hidden">
      
      {/* Background Ambience gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-xl w-full relative z-10 flex flex-col items-center">
        
        {/* Success Header Anim */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="flex flex-col items-center text-center mb-8"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold mb-1">Payment Authorized Successfully</span>
          <h2 className="text-2xl sm:text-3xl font-display font-black uppercase tracking-tight text-neutral-100">Your Mastermind Spot is Secured!</h2>
          <p className="text-xs text-neutral-400 mt-2 font-sans max-w-sm">
            We have registered your details. Your customized entry pass is generated below. Please present this pass on July 11th.
          </p>
        </motion.div>

        {/* HIGH-FIDELITY TICKET STUB */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          
          {/* Top glow boundary */}
          <div className="h-2 w-full bg-emerald-400" />

          {/* Ticket Body Content */}
          <div className="p-6 sm:p-8">
            
            {/* Header info */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase">OFFICIAL ACCESS PASS</span>
                <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-neutral-100 mt-0.5">
                  Brand & AI Accelerator
                </h3>
                <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-mono font-semibold mt-0.5">
                  Mastermind Session
                </p>
              </div>
              <div className="text-right font-mono">
                <span className="text-[10px] font-mono text-neutral-500">TICKET ID</span>
                <p className="text-xs sm:text-sm font-bold text-emerald-400 tracking-wide mt-0.5">
                  {ticket.ticketId}
                </p>
              </div>
            </div>

            {/* Date / Time / Venue Details Block */}
            <div className="mt-6 p-3 bg-neutral-950 border border-white/10 rounded-xl grid grid-cols-3 gap-2 text-center text-neutral-200">
              <div className="flex flex-col items-center">
                <Calendar className="w-3.5 h-3.5 text-emerald-400 mb-1" />
                <span className="text-[9px] font-mono text-neutral-500 uppercase">Date</span>
                <span className="text-[10.5px] font-bold mt-0.5">July 11, 2026</span>
              </div>
              <div className="flex flex-col items-center border-x border-white/10">
                <Clock className="w-3.5 h-3.5 text-emerald-400 mb-1" />
                <span className="text-[9px] font-mono text-neutral-500 uppercase">Time</span>
                <span className="text-[10.5px] font-bold mt-0.5">11:30 - 4:30</span>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 mb-1" />
                <span className="text-[9px] font-mono text-neutral-500 uppercase">Venue</span>
                <span className="text-[10.5px] font-bold mt-0.5 truncate max-w-full">Waltair Club</span>
              </div>
            </div>

            {/* Split Tear Line with Notched Holes */}
            <div className="relative my-6">
              <div className="absolute -left-[33px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-950 border-r border-white/10" />
              <div className="border-t border-dashed border-neutral-800 w-full" />
              <div className="absolute -right-[33px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-950 border-l border-white/10" />
            </div>

            {/* Attendee Data */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-4">
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase block">Attendee</span>
                <span className="text-sm font-semibold text-neutral-200 flex items-center gap-1 mt-0.5 font-sans">
                  <Smartphone className="w-3.5 h-3.5 text-neutral-400" />
                  {ticket.attendeeName}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase block">Startup / Company</span>
                <span className="text-sm font-semibold text-neutral-200 block truncate mt-0.5 font-sans">
                  {ticket.companyName}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase block">Pass Tier</span>
                <span className="inline-block text-[11px] font-mono font-bold uppercase mt-1 px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  {ticket.passType === 'premium' ? 'Single Founder Pass' : 'Co-Founder Double Pass'}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase block">Investment</span>
                <span className="text-sm font-bold text-neutral-200 block font-mono mt-0.5">
                  ₹{ticket.pricePaid.toLocaleString('en-IN')} (Paid)
                </span>
              </div>
            </div>

            {/* QR Code and Submission Details */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center gap-6">
              <div className="bg-white p-2 rounded-xl flex-shrink-0 shadow-lg">
                <img
                  src={ticket.qrCodeUrl}
                  alt={`QR Verification Code: ${ticket.ticketId}`}
                  className="w-24 h-24"
                />
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  Customized Hotseat Audit Profile
                </h4>
                <p className="text-[10.5px] text-neutral-500 leading-normal mt-1 font-sans">
                  We have loaded your {ticket.selectedProblems.length} submitted bottleneck challenges. Alekhya Rakhecha and Ravi Kiran will break down solutions for {ticket.companyName} live during the 3:30 PM segment.
                </p>
                <div className="flex flex-wrap gap-1 mt-2.5">
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-neutral-950 border border-white/10 text-neutral-400 rounded">
                    Networking Lunch Included
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 bg-neutral-950 border border-white/10 text-neutral-400 rounded">
                    Waltair Club Lounge Entry
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Ticket Footer details */}
          <div className="bg-neutral-950 px-6 sm:px-8 py-3 border-t border-white/10 flex justify-between items-center text-[10px] text-neutral-500 font-mono">
            <span>Registered: {ticket.registeredAt}</span>
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified
            </span>
          </div>

        </motion.div>

        {/* AI MASTERMIND WARM-UP ACTION PLAN SECTION */}
        {ticket.actionPlan && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full mt-6 bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3)] p-6 sm:p-8 backdrop-blur-md relative"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />

            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block font-bold">Mastermind Preparation</span>
                <h3 className="text-base sm:text-lg font-display font-black uppercase tracking-tight text-neutral-100">
                  Your Gemini AI Warm-up Briefing
                </h3>
              </div>
            </div>

            {/* Strategic Analysis */}
            <div className="mb-6 p-4 bg-neutral-950 border border-white/5 rounded-xl text-left">
              <h4 className="text-xs font-bold text-neutral-400 font-mono uppercase tracking-wider mb-2">
                Strategic Challenge Analysis
              </h4>
              <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-sans">
                {ticket.actionPlan.analysis}
              </p>
            </div>

            {/* 3 Preparation Steps */}
            <div className="mb-6 text-left">
              <h4 className="text-xs font-bold text-neutral-400 font-mono uppercase tracking-wider mb-3">
                3 Immediate Action Steps
              </h4>
              <div className="space-y-3 font-sans">
                {ticket.actionPlan.actionSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-neutral-950/40 border border-white/5 rounded-xl hover:border-emerald-500/20 transition-colors">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-black font-mono mt-0.5 flex-shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-normal">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Personalized Hotseat Question */}
            <div className="p-4 bg-gradient-to-br from-emerald-950/20 to-neutral-950 border border-emerald-500/20 rounded-xl relative overflow-hidden group text-left">
              <div className="absolute top-0 right-0 p-3 text-emerald-500/10 group-hover:scale-110 transition-transform">
                <Award className="w-12 h-12" />
              </div>
              <h4 className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Coffee className="w-3.5 h-3.5" /> Recommended Hotseat Question
              </h4>
              <p className="text-neutral-200 text-xs sm:text-sm italic leading-relaxed font-sans pr-8">
                "{ticket.actionPlan.hotseatQuestion}"
              </p>
              <div className="mt-3.5 flex justify-end">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(ticket.actionPlan?.hotseatQuestion || "");
                    alert("Hotseat question copied! Present this during the Q&A.");
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-400 text-black hover:bg-emerald-350 font-mono text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  Copy Prompt Card
                </button>
              </div>
            </div>

          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-2 gap-4 w-full">
          <button
            onClick={handleDownloadMock}
            className="py-3 px-4 rounded-xl border border-white/10 hover:border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 transition-all font-semibold text-xs md:text-sm flex items-center justify-center gap-2 cursor-pointer font-sans"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            Download Pass
          </button>
          
          <button
            onClick={handleShareMock}
            className="py-3 px-4 rounded-xl border border-white/10 hover:border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 transition-all font-semibold text-xs md:text-sm flex items-center justify-center gap-2 cursor-pointer font-sans"
          >
            <Share2 className="w-4 h-4 text-emerald-400" />
            Share Pass
          </button>
        </div>

        {/* Reset/Back Home */}
        <button
          onClick={onReset}
          className="mt-6 flex items-center gap-1.5 text-xs text-neutral-500 hover:text-zinc-300 transition-colors cursor-pointer font-mono uppercase tracking-wider font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Mastermind Homepage
        </button>

      </div>
    </div>
  );
}
