
export interface Feature {
  id: string;
  title: string;
  headline: string;
  description: string;
  items: string[];
  visual: string;
}

export interface Testimonial {
  id: string;
  company: string;
  logo: string;
  industry: string;
  before: string;
  after: string;
  metrics: string;
  link: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
