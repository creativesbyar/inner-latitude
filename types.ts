
export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Facilitator {
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface PricingOption {
  type: string;
  amount: string;
  description: string;
  highlight?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
