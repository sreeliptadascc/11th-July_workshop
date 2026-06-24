import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROBLEMS_LIST } from '../data';
import { RegistrationData, Ticket } from '../types';
import { 
  User, Mail, Phone, Briefcase, HelpCircle, Check, ChevronDown, 
  CreditCard, ShieldCheck, Ticket as TicketIcon, Loader2, Sparkles, AlertCircle
} from 'lucide-react';

interface RegistrationFormProps {
  onRegistrationSuccess: (ticket: Ticket) => void;
}

export default function RegistrationForm({ onRegistrationSuccess }: RegistrationFormProps) {
  // Booking Form State
  const [formData, setFormData] = useState<RegistrationData>({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    selectedProblems: [],
    passType: 'premium'
  });

  // UI States
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('Processing simulated transaction...');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Credit Card Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  // Handle problem selection toggles
  const handleToggleProblem = (problemId: string) => {
    setFormData(prev => {
      const isSelected = prev.selectedProblems.includes(problemId);
      const updated = isSelected 
        ? prev.selectedProblems.filter(id => id !== problemId)
        : [...prev.selectedProblems, problemId];
      return { ...prev, selectedProblems: updated };
    });
  };

  // Pricing helper
  const ticketPrices = {
    premium: 1999,
    cofounder: 3499
  };

  // Form Validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email address";
    if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = "Enter a valid 10-digit mobile number";
    if (!formData.companyName.trim()) newErrors.companyName = "Startup / Company name is required";
    if (formData.selectedProblems.length === 0) newErrors.problems = "Select at least 1 challenge you are facing";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Begin Checkout Simulation
  const handleProceedToCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setCheckoutOpen(true);
    }
  };

  // Handle Simulated Payment Completion & AI Action Plan Generation
  const handleCompletePayment = async () => {
    // Validate Card fields if card selected
    if (paymentMethod === 'card') {
      if (cardNumber.length < 16 || cardExpiry.length < 4 || cardCvc.length < 3) {
        alert("Please complete the card fields to simulate the checkout securely.");
        return;
      }
    }

    setIsSubmitting(true);
    setSubmitStatus("Processing simulated transaction...");

    try {
      // Simulate standard payment gateway lag (1.5s)
      await new Promise(resolve => setTimeout(resolve, 1500));

      setSubmitStatus("Analyzing bottlenecks & generating warm-up action plan with Gemini...");

      // Map selected problem IDs to their human-readable labels
      const selectedProblemLabels = formData.selectedProblems.map(id => {
        const problem = PROBLEMS_LIST.find(p => p.id === id);
        return problem ? problem.label : id;
      });

      const response = await fetch('/api/generate-action-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          attendeeName: formData.name,
          companyName: formData.companyName,
          selectedProblems: selectedProblemLabels
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned error: ${response.statusText}`);
      }

      const actionPlan = await response.json();

      setIsSubmitting(false);
      setCheckoutOpen(false);

      // Construct final premium digital ticket pass
      const price = ticketPrices[formData.passType];
      const newTicket: Ticket = {
        ticketId: `BAI-${Math.floor(100000 + Math.random() * 900000)}`,
        attendeeName: formData.name,
        email: formData.email,
        phone: formData.phone,
        companyName: formData.companyName,
        selectedProblems: formData.selectedProblems,
        passType: formData.passType,
        pricePaid: price,
        qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BAI-TICKET-${formData.email}-${formData.passType}`,
        registeredAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        actionPlan: actionPlan
      };

      onRegistrationSuccess(newTicket);
    } catch (err: any) {
      console.error('Registration processing error:', err);
      alert(`Registration failed: ${err.message || 'Server error'}. Please try again.`);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="registration-section" className="py-24 px-4 md:px-8 bg-neutral-950 text-white relative border-t border-white/10">
      
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 right-10 w-[300px] h-[300px] bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-teal-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3"
          >
            Apply for Membership
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter text-neutral-100"
          >
            Secure Your Seat in the Room
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-neutral-400 text-sm md:text-base font-sans"
          >
            Fill out your details and submit the challenges you want answered. Choose your pass tier and unlock elite brand & AI automation workflows.
          </motion.p>
        </div>

        {/* Dual Layout: Form on Left, Pricing Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Form Fields Panel */}
          <div className="lg:col-span-7 bg-neutral-900/40 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md">
            <form onSubmit={handleProceedToCheckout} className="space-y-6">
              
              {/* Field: Full Name */}
              <div>
                <label className="block text-xs font-semibold text-neutral-400 font-mono uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/20 transition-all"
                    placeholder="Alekhya Sen"
                  />
                </div>
                {errors.name && <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.name}</p>}
              </div>

              {/* Grid: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 font-mono uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-500">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-neutral-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/20 transition-all"
                      placeholder="founder@startup.com"
                    />
                  </div>
                  {errors.email && <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 font-mono uppercase tracking-wider mb-2">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-500">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-neutral-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/20 transition-all"
                      placeholder="9876543210"
                    />
                  </div>
                  {errors.phone && <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.phone}</p>}
                </div>
              </div>

              {/* Field: Company / Startup Name */}
              <div>
                <label className="block text-xs font-semibold text-neutral-400 font-mono uppercase tracking-wider mb-2">
                  Startup / Organization Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-500">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-neutral-950 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/20 transition-all"
                    placeholder="VibeTech Solutions"
                  />
                </div>
                {errors.companyName && <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.companyName}</p>}
              </div>

              {/* Field: Dropdown Multi-Select for Problems */}
              <div className="relative">
                <label className="block text-xs font-semibold text-neutral-400 font-mono uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  Challenges Faced (These will be solved live)
                  <span className="text-[10px] text-neutral-500 lowercase">({formData.selectedProblems.length} selected)</span>
                </label>
                
                {/* Input-style Trigger Button */}
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl py-3 px-4 text-sm text-left text-neutral-300 flex items-center justify-between hover:border-neutral-700 transition-colors cursor-pointer focus:outline-none"
                >
                  <span className="truncate flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {formData.selectedProblems.length === 0 
                      ? "Select your current bottlenecks..." 
                      : `Selected ${formData.selectedProblems.length} challenges`}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Box */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.2 }}
                      className="absolute z-30 mt-2 w-full bg-neutral-900 border border-white/10 rounded-xl shadow-2xl p-2 max-h-60 overflow-y-auto"
                    >
                      <p className="text-[10px] text-neutral-500 px-3 py-1.5 font-mono uppercase tracking-widest border-b border-white/10 mb-1">
                        Select multiple problems you face:
                      </p>
                      
                      {PROBLEMS_LIST.map((prob) => {
                        const isChecked = formData.selectedProblems.includes(prob.id);
                        return (
                          <button
                            key={prob.id}
                            type="button"
                            onClick={() => handleToggleProblem(prob.id)}
                            className="w-full text-left px-3 py-2.5 rounded-lg text-xs md:text-sm text-neutral-300 hover:bg-neutral-950 flex items-start gap-3 transition-colors cursor-pointer"
                          >
                            <span className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${isChecked ? 'bg-emerald-400 border-emerald-400 text-neutral-950' : 'border-neutral-700 text-transparent'}`}>
                              <Check className="w-3.5 h-3.5 stroke-[3px]" />
                            </span>
                            <span className={isChecked ? "text-white font-bold" : "text-neutral-400"}>
                              {prob.label}
                            </span>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                {errors.problems && <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" />{errors.problems}</p>}
                <p className="mt-1.5 text-[10.5px] text-neutral-500 leading-normal font-sans">
                  *Alekhya and Ravi will conduct a detailed live Hotseat audit answering these specific challenges in the final 1-hour workshop segment.
                </p>
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                className="w-full mt-4 py-3.5 rounded-xl font-black bg-emerald-400 hover:bg-emerald-350 text-black shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all cursor-pointer flex items-center justify-center gap-2 group text-sm md:text-base uppercase tracking-widest"
              >
                Proceed to Checkout
                <TicketIcon className="w-5 h-5 group-hover:rotate-12 transition-transform stroke-[2]" />
              </button>

            </form>
          </div>

          {/* Pricing Passes Info Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Ticket Selector Block */}
            <div className="bg-neutral-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
              <h3 className="text-sm font-semibold text-neutral-300 font-mono uppercase tracking-wider mb-4">
                Select Your Pass Tier
              </h3>

              <div className="space-y-4">
                
                {/* Tier 1: Premium Pass */}
                <div 
                  onClick={() => setFormData({ ...formData, passType: 'premium' })}
                  className={`relative p-4 rounded-xl border cursor-pointer transition-all ${formData.passType === 'premium' ? 'border-emerald-400 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'border-white/10 bg-neutral-950/40 hover:border-neutral-700'}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display font-black uppercase tracking-tight text-neutral-100 flex items-center gap-2 text-sm sm:text-base">
                        Single Founder Pass
                        {formData.passType === 'premium' && <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-400 text-black font-mono uppercase font-bold">SELECTED</span>}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1">Admit 1 Guest</p>
                    </div>
                    <span className="font-display text-lg sm:text-xl font-black text-neutral-100">
                      ₹1,999
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1 text-[11px] text-neutral-500">
                    <li className="flex items-center gap-1.5">• Full 5-Hour Mastermind Access</li>
                    <li className="flex items-center gap-1.5">• High-Level Networking Lunch Included</li>
                    <li className="flex items-center gap-1.5">• Live Problem/Profile Hotseat Audit</li>
                  </ul>
                </div>

                {/* Tier 2: Co-Founder Double Pass */}
                <div 
                  onClick={() => setFormData({ ...formData, passType: 'cofounder' })}
                  className={`relative p-4 rounded-xl border cursor-pointer transition-all ${formData.passType === 'cofounder' ? 'border-emerald-400 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'border-white/10 bg-neutral-950/40 hover:border-neutral-700'}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display font-black uppercase tracking-tight text-neutral-100 flex items-center gap-2 text-sm sm:text-base">
                        Co-Founders Double Pass
                        {formData.passType === 'cofounder' && <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-400 text-black font-mono uppercase font-bold">SELECTED</span>}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1">Admit 2 Guests (Save 12%)</p>
                    </div>
                    <span className="font-display text-lg sm:text-xl font-black text-neutral-100">
                      ₹3,499
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1 text-[11px] text-neutral-500">
                    <li className="flex items-center gap-1.5">• Admission for 2 Team Members</li>
                    <li className="flex items-center gap-1.5">• Networking Lunch for Both Partners</li>
                    <li className="flex items-center gap-1.5">• Comprehensive Business AI Workflow Audits</li>
                  </ul>
                </div>

              </div>

              {/* Booking Summary breakdown */}
              <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                <div className="flex justify-between text-xs text-neutral-400">
                  <span>Pass Type:</span>
                  <span className="font-medium text-neutral-300 capitalize">{formData.passType === 'premium' ? 'Single Founder Pass' : 'Co-Founders Double Pass'}</span>
                </div>
                <div className="flex justify-between text-xs text-neutral-400">
                  <span>GST (Simulated):</span>
                  <span className="text-neutral-500 font-mono">₹0.00 (Inclusive)</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-neutral-200 pt-1 border-t border-white/10">
                  <span>Total Investment:</span>
                  <span className="text-emerald-400 font-mono font-black">₹{ticketPrices[formData.passType].toLocaleString('en-IN')}</span>
                </div>
              </div>

            </div>

            {/* Security trust indicators */}
            <div className="p-4 bg-neutral-900/20 border border-white/10 rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-neutral-300">Secure simulated processing</h5>
                <p className="text-[10px] text-neutral-500 leading-normal mt-0.5 font-sans">
                  Your seat configuration is encrypted. Simulated receipt, digital passes, and reservation metrics will be available immediately after checkout verification.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* CHECKOUT MODAL WINDOW (SIMULATOR) */}
      <AnimatePresence>
        {checkoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="w-full max-w-md bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative"
            >
              
              {/* Top accent line */}
              <div className="h-1.5 w-full bg-emerald-400" />
              
              {/* Close Button */}
              <button 
                onClick={() => setCheckoutOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-full bg-neutral-950 hover:bg-neutral-800 border border-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <span className="sr-only">Close</span>
                <span className="font-sans text-sm px-1.5 font-bold">✕</span>
              </button>

              {/* Checkout Content */}
              <div className="p-6">
                <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/20 text-[10px] font-mono uppercase tracking-wider text-emerald-400 mb-2">
                  Sandbox Checkout Mode
                </span>
                
                <h3 className="text-xl font-display font-black uppercase text-neutral-100">
                  Complete Your Order
                </h3>
                
                <p className="text-xs text-neutral-400 mt-1 font-sans">
                  Investing in: <span className="text-neutral-200 capitalize font-bold">{formData.passType === 'premium' ? 'Single Pass' : 'Double Pass'}</span> (₹{ticketPrices[formData.passType].toLocaleString('en-IN')})
                </p>

                {/* Simulated Payment Methods */}
                <div className="mt-6 grid grid-cols-2 gap-3 font-sans">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentMethod === 'card' ? 'border-emerald-400 bg-emerald-500/5 text-neutral-100' : 'border-white/10 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'}`}
                  >
                    <CreditCard className="w-4 h-4 text-emerald-400" />
                    Credit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentMethod === 'upi' ? 'border-emerald-400 bg-emerald-500/5 text-neutral-100' : 'border-white/10 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'}`}
                  >
                    <span className="font-mono text-xs text-emerald-400">UPI</span>
                    PhonePe / GPay
                  </button>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 min-h-[160px] flex flex-col justify-between">
                  {isSubmitting ? (
                    /* Loading Processing Animation */
                    <div className="flex flex-col items-center justify-center py-6 text-center">
                      <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mb-4" />
                      <h4 className="text-sm font-semibold text-neutral-200">Processing Mastermind Admission</h4>
                      <p className="text-xs text-neutral-400 mt-2 max-w-[320px] leading-relaxed font-mono">
                        {submitStatus}
                      </p>
                    </div>
                  ) : paymentMethod === 'card' ? (
                    /* CREDIT CARD SCHEME FIELDS */
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 font-mono uppercase tracking-wider mb-1">
                          Card Number
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                            setCardNumber(val);
                          }}
                          className="w-full bg-neutral-950 border border-white/10 rounded-lg py-2 px-3 text-xs text-neutral-200 font-mono placeholder-neutral-750 focus:outline-none focus:border-emerald-400"
                          placeholder="4111 2222 3333 4444"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 font-sans">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-500 font-mono uppercase tracking-wider mb-1">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => {
                              let val = e.target.value.replace(/\//g, '');
                              if (val.length > 2) {
                                val = val.substring(0, 2) + '/' + val.substring(2);
                              }
                              setCardExpiry(val);
                            }}
                            className="w-full bg-neutral-950 border border-white/10 rounded-lg py-2 px-3 text-xs text-neutral-200 font-mono placeholder-neutral-750 focus:outline-none focus:border-emerald-400"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-500 font-mono uppercase tracking-wider mb-1">
                            CVC / CVV
                          </label>
                          <input
                            type="password"
                            required
                            maxLength={3}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                            className="w-full bg-neutral-950 border border-white/10 rounded-lg py-2 px-3 text-xs text-neutral-200 font-mono placeholder-neutral-750 focus:outline-none focus:border-emerald-400"
                            placeholder="•••"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* UPI SCHEME QR CODE / ACTION */
                    <div className="flex flex-col items-center justify-center py-4 bg-neutral-950/60 rounded-xl border border-white/10 p-4 font-sans">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=upi://pay?pa=ravi.kiran@oksbi%26am=${ticketPrices[formData.passType]}%26tn=MastermindTicket%26cu=INR`}
                        alt="Simulated GPay QR Code"
                        className="w-24 h-24 p-1.5 bg-white rounded-lg shadow-md mb-2.5"
                      />
                      <p className="text-[11px] font-semibold text-neutral-200">
                        Scan with GPay, PhonePe, or BHIM
                      </p>
                      <p className="text-[10px] text-neutral-500 font-mono mt-0.5">
                        Amount: ₹{ticketPrices[formData.passType].toLocaleString('en-IN')}
                      </p>
                    </div>
                  )}

                  {/* Sandbox Checkout Trigger Action Button */}
                  {!isSubmitting && (
                    <button
                      type="button"
                      onClick={handleCompletePayment}
                      className="w-full py-3 mt-6 rounded-xl font-black bg-emerald-400 text-black text-xs md:text-sm tracking-widest uppercase cursor-pointer transition-all hover:scale-[1.01] flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    >
                      <Sparkles className="w-4 h-4 stroke-[2.5]" />
                      Authorize Payment of ₹{ticketPrices[formData.passType].toLocaleString('en-IN')}
                    </button>
                  )}
                </div>

                {/* Footer security badge */}
                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-center gap-1.5 text-[10px] text-neutral-500 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>SIMULATION ENVIRONMENT • NO REAL MONEY TRANSFERRED</span>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
