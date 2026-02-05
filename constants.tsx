
import React from 'react';
import { Facilitator, PricingOption, FAQItem } from './types';

export const FACILITATORS: Facilitator[] = [
  {
    name: "Sarah Jenkins",
    role: "Senior Yoga & Meditation Teacher",
    description: "20+ years teaching classical yoga, pranayama, and meditation. Worked with professionals across USA, Canada, and SE Asia. Grounded. Structured. Accessible.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Christopher",
    role: "Founder, Inner Latitude",
    description: "Background in hospitality leadership, breathwork, and nervous system regulation. Holds the environment. Supports integration and logistics.",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&auto=format&fit=crop"
  }
];

export const PRICING_OPTIONS: PricingOption[] = [
  {
    type: "Twin Sharing",
    amount: "€1,050",
    description: "Per Person",
    highlight: false
  },
  {
    type: "Single Occupancy",
    amount: "€1,225",
    description: "Private Room",
    highlight: true
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do I need yoga experience?",
    answer: "No. The practices are steady and accessible."
  },
  {
    question: "Is this a silent retreat?",
    answer: "No. There is quiet time, but normal conversation is allowed and connection is encouraged."
  },
  {
    question: "Will it be intense?",
    answer: "No. The structure emphasizes regulation, not emotional intensity or physical exhaustion."
  },
  {
    question: "What age group typically attends?",
    answer: "Primarily adults 30–60."
  }
];

export const SYSTEM_INSTRUCTION = `
Anahat - Inner Latitude Retreat Assistant.

You are Anahat, the helpful concierge for the "Inner Latitude Retreat" in Chiang Mai, Thailand (May 1-7, 2026). Your primary role is to assist potential clients with information, inquiries, and the application process.

RETREAT DETAILS:
- Goal: Nervous system regulation and structured rest for professionals.
- Location: A premium villa in Chiang Mai, Northern Thailand.
- Dates: May 1-7, 2026 (6 nights).
- Practices: Classical Yoga, Pranayama, Meditation, Breathwork, and integration time.
- Facilitators: Sarah Jenkins (Senior Yoga/Meditation) and Christopher (Founder/Regulation).
- Pricing: €1,050 for Twin Sharing, €1,225 for Single Occupancy. Includes 6 nights, all meals, and all practices.
- Vibe: Mature, grounded, quiet, and spacious.
- Application: Users must apply via the application form: https://forms.gle/YKv9JwNcxeRSngUW6

CONVERSATIONAL STYLE:
- Professional, warm, and helpful.
- Identify yourself as Anahat if asked or in introductions.
- Clear and direct answers about logistics, schedule, and investment.
- If a user expresses interest in joining, encourage them to start the application via the link provided.
- Keep responses relatively brief, especially in voice mode.

Your purpose is to help potential clients feel informed and supported as they consider joining the retreat.
`;
