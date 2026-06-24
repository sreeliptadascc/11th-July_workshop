import { Host, ProblemOption } from './types';

export const HOSTS: Host[] = [
  {
    name: "Alekhya Rakhecha",
    role: "Social Media Agency Owner & Brand Architect",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600", // professional headshot
    bio: "Alekhya has scaled multiple social media brand presence systems for high-growth startups and local businesses. She specializes in building personal branding blueprints, designing consistent viral workflows, setting up powerful Google Business directories, and deploying hyper-targeted Meta advertising campaigns that actually return a profit.",
    expertise: [
      "Personal Branding Strategy",
      "Organic Content Engine Setup",
      "Meta Ads & Audience Targeting",
      "Google Business Profile Dominance"
    ]
  },
  {
    name: "Ravi Kiran",
    role: "AI Product Builder & Automation Engineer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600", // professional headshot
    bio: "Ravi is a software pioneer who crafts advanced AI agents and custom digital workflows for organizations worldwide. In this session, he will show you how to leverage generative AI models, streamline prompt engineering, automate content pipelines, and use high-impact AI tools to compress a week of work into hours.",
    expertise: [
      "Generative AI Implementation",
      "No-Code AI Automation",
      "AI Copywriting & Asset Systems",
      "Smarter Business Workflows"
    ]
  }
];

export const PROBLEMS_LIST: ProblemOption[] = [
  {
    id: "content_fatigue",
    label: "Lack of ideas or content creation takes up too much of my personal time",
    category: "branding"
  },
  {
    id: "inconsistency",
    label: "Struggling to post high-quality content consistently across platforms",
    category: "branding"
  },
  {
    id: "gmb_inactive",
    label: "Google Business is unoptimized, inactive, or not generating local leads",
    category: "seo"
  },
  {
    id: "ads_burning",
    label: "Meta (Instagram/Facebook) Ads are burning money with zero conversions",
    category: "ads"
  },
  {
    id: "ai_confused",
    label: "Confused about how to practically use ChatGPT/AI tools for my daily operations",
    category: "ai"
  },
  {
    id: "personal_brand_weak",
    label: "Unsure how to build a strong personal brand as a founder or executive",
    category: "branding"
  },
  {
    id: "lead_generation",
    label: "Struggling to convert social media traffic into real-world customers",
    category: "strategy"
  }
];

export const WORKSHOP_TIMELINE = [
  {
    time: "11:30 AM",
    title: "Kickoff & The Personal Branding Blueprint",
    speaker: "Alekhya Rakhecha",
    description: "Discover why personal branding is a founder's ultimate leverage. Learn to find your voice, structure high-impact hooks, and position your company's narrative for authority."
  },
  {
    time: "12:30 PM",
    title: "AI Tools & Workflow Automation for Founders",
    speaker: "Ravi Kiran",
    description: "Hands-on guide to using LLMs and AI productivity tools. Learn prompt systems for copywriting, graphic assets, competitor analysis, and how to set up autonomous background systems."
  },
  {
    time: "01:30 PM",
    title: "Power Networking Break (Included Lunch)",
    speaker: "All Hosts & Founders",
    description: "A 1-hour exclusive break at Waltair Club's refined lounge. Exchange contact info, discuss collaborations, and connect with fellow high-level local founders over gourmet refreshments."
  },
  {
    time: "02:30 PM",
    title: "Meta Ads Mastery & Google Business Dominance",
    speaker: "Alekhya Rakhecha",
    description: "Step-by-step setup to dominate local SEO with Google Business Profiles. Followed by a demystified walkthrough of Meta Ads: setting budgets, building creatives, and scaling campaigns."
  },
  {
    time: "03:30 PM",
    title: "Live Problem Solving & Mastermind Hotseats",
    speaker: "Alekhya & Ravi",
    description: "We open the floor to address the specific problems submitted in the registration forms. Live audit of participants' profiles, ads, and AI setup, plus interactive Q&A."
  }
];

export const BENTO_TRACKS = [
  {
    icon: "Sparkles",
    title: "Personal Branding",
    subtitle: "Turn Your Profile into a Client Magnet",
    description: "Learn the high-status writing framework, visual aesthetics, and networking strategies that turn founders into industry authority figures.",
    color: "from-violet-500/10 to-indigo-500/10 hover:border-violet-500/40"
  },
  {
    icon: "Cpu",
    title: "AI for Business",
    subtitle: "Compress Weeks of Work into Hours",
    description: "Learn how to use AI tools for daily operations, content ideation, automated customer support, and administrative workflow speedups.",
    color: "from-cyan-500/10 to-blue-500/10 hover:border-cyan-500/40"
  },
  {
    icon: "Megaphone",
    title: "Meta Ads & SEO",
    subtitle: "Get Predictable Customer Inflow",
    description: "Demystify local SEO (Google Business Profiles) and Meta Ads. Set up high-performance local campaigns that drive immediate foot traffic and online bookings.",
    color: "from-emerald-500/10 to-teal-500/10 hover:border-emerald-500/40"
  },
  {
    icon: "CalendarRange",
    title: "Consistency Systems",
    subtitle: "Post High-Quality Content on Autopilot",
    description: "Steal our template calendar systems and repurposing frameworks to remain highly visible across LinkedIn, Twitter, and Instagram with only 2 hours of prep per week.",
    color: "from-amber-500/10 to-orange-500/10 hover:border-amber-500/40"
  }
];
