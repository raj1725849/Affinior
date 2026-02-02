
import React from 'react';
import { Layout, Mic, Zap, Globe, Shield, Calendar, BarChart3, Users, Building2, Landmark, Stethoscope, ShoppingBag, Code, Headphones } from 'lucide-react';

export const COLORS = {
  primary: 'from-[#6366F1] to-[#4F46E5]', // Indigo
  cta: 'from-[#10B981] to-[#059669]', // Emerald
  accent: 'from-[#F59E0B] to-[#D97706]', // Amber
  bg: '#FFFFFF'
};

export const NAVIGATION_LINKS = ['Platform', 'Solutions', 'Pricing', 'Resources', 'Customers'];

export const FEATURES_DATA = [
  {
    id: 'lead-mgmt',
    title: 'Lead Management',
    headline: 'Never Lose a Lead Again',
    description: 'A unified hub to capture, score, and distribute leads across all your channels with surgical precision.',
    items: [
      'Multi-channel lead capture',
      'Smart lead scoring',
      'Automated distribution',
      'Pipeline visualization',
      'CRM integration'
    ],
    icon: <Layout className="w-6 h-6" />,
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    id: 'ai-voice',
    title: 'AI Voice Agent',
    headline: 'Your 24/7 Sales Team',
    description: 'Human-like voice agents that handle calls, qualify prospects, and book appointments while you sleep.',
    items: [
      'Natural NLP conversation',
      'Appointment booking',
      'Multi-language support',
      'Call analytics',
      'Human handoff'
    ],
    icon: <Mic className="w-6 h-6" />,
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    id: 'automation',
    title: 'Custom Automation',
    headline: 'Automate Everything.',
    description: 'Connect your entire stack with intelligent workflows that trigger actions based on complex logic.',
    items: [
      'No-code workflow builder',
      '500+ pre-built templates',
      'Zapier & Make integrations',
      'Conditional logic',
      'Email/SMS sequences'
    ],
    icon: <Zap className="w-6 h-6" />,
    color: 'from-amber-500 to-amber-600'
  }
];

export const HOW_IT_WORKS = [
  { step: '01', title: 'Connect', desc: 'Link your existing tools and data sources in minutes with our one-click connectors.', icon: <Zap /> },
  { step: '02', title: 'Configure', desc: 'Customize your workflows and AI behavior to match your unique business processes.', icon: <Layout /> },
  { step: '03', title: 'Convert', desc: 'Sit back as our system captures, qualifies, and nurtures leads into high-paying customers.', icon: <Globe /> }
];

export const USE_CASES = [
  { title: 'Real Estate', metric: '+140% Conversion', icon: <Building2 />, desc: 'Instant follow-ups for every new listing inquiry.' },
  { title: 'Finance', metric: '90% Time Saved', icon: <Landmark />, desc: 'Automated document collection and lead routing.' },
  { title: 'Healthcare', metric: '98% Patient Satisfaction', icon: <Stethoscope />, desc: 'AI-managed appointment scheduling and reminders.' },
  { title: 'E-commerce', metric: '2.5x ROI Increase', icon: <ShoppingBag />, desc: 'Abandoned cart recovery via automated voice outreach.' },
  { title: 'Professional Services', metric: '4.2hrs Saved/Day', icon: <Headphones />, desc: 'Smart lead scoring and automated proposal delivery.' },
  { title: 'Technology', metric: '340% More Meetings', icon: <Code />, desc: 'Qualification agents that handle tech demo bookings.' }
];

export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: '$197',
    features: ['1,000 leads/month', '1 AI Voice Agent', '10 automation workflows', 'Standard email support', 'Basic CRM integration'],
    isPopular: false,
    cta: 'Start Free Trial'
  },
  {
    name: 'Professional',
    price: '$497',
    features: ['5,000 leads/month', '3 AI Voice Agents', 'Unlimited workflows', 'Priority onboarding', 'Advanced analytics dashboard'],
    isPopular: true,
    cta: 'Start Free Trial'
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: ['Unlimited everything', 'Dedicated account manager', 'White-label options', 'Custom API development', 'SLA guarantees'],
    isPopular: false,
    cta: 'Contact Sales'
  }
];

export const FAQS = [
  { question: 'How quickly can I get started?', answer: 'Most users have their first automated workflow running in under 15 minutes. Our onboarding wizard guides you through every step.' },
  { question: 'Do I need technical skills?', answer: 'Absolutely not. Affinior is built with a no-code philosophy. If you can drag and drop, you can build a multi-million dollar business system.' },
  { question: 'Can I customize the AI voice agent?', answer: 'Yes, you can customize the tone, pitch, personality, and even the script. Our AI adapts to your brand voice perfectly.' },
  { question: 'What integrations do you support?', answer: 'We support 500+ direct integrations including HubSpot, Salesforce, Slack, Gmail, and many more through our Zapier and Make bridges.' },
  { question: 'Is my data secure?', answer: 'Security is our top priority. We use enterprise-grade AES-256 encryption and are fully SOC2 Type II compliant.' }
];
