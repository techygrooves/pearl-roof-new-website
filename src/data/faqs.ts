/**
 * GLOBAL FAQs — used on /faqs/ and the homepage FAQ section.
 * Per-service and per-roofing-type FAQs live in their own data files.
 * Keep answers factual; avoid unverified prices, warranties or guarantees.
 */

export interface FAQ {
  q: string;
  a: string;
}

export const generalFaqs: FAQ[] = [
  {
    q: 'Is Pearl Roofing licensed and insured?',
    a: 'Yes. Pearl Roofing is a licensed Florida roofing contractor (license CCC1334713) and is insured. We are happy to provide our licensing information on request.',
  },
  {
    q: 'What areas of South Florida do you serve?',
    a: 'We serve communities across Miami-Dade and Broward counties, including Miami, Fort Lauderdale, Hollywood, Pembroke Pines, Coral Gables, Weston, Aventura, North Miami and many more. If you don’t see your city listed, contact us — we likely serve you.',
  },
  {
    q: 'Do you offer free estimates?',
    a: 'Yes. Every estimate is free and comes with no obligation. We inspect the roof, document its condition, and give you a clear written quote so you can make an informed decision.',
  },
  {
    q: 'Do you handle both residential and commercial roofing?',
    a: 'We do. We work with homeowners on residential roofs of every type, and with businesses, property managers and HOA boards on commercial and multi-unit properties.',
  },
  {
    q: 'What roofing materials and systems do you work with?',
    a: 'We install and repair tile, shingle, metal and flat roofing systems, and we provide roof coatings and waterproofing. We help you choose the option that best fits your property, style and budget.',
  },
  {
    q: 'My roof is leaking — how quickly can you help?',
    a: 'Active leaks are a priority for us. Contact us with the details and we’ll schedule the fastest realistic appointment and advise on steps to limit damage in the meantime. For emergencies where the roof is exposed, call us right away.',
  },
  {
    q: 'Should I repair or replace my roof?',
    a: 'It depends on the roof’s age, the extent of the damage, and whether repairs are still holding. We give you an honest assessment so you’re not paying for a replacement you don’t need — or repeatedly repairing a roof that has reached the end of its life.',
  },
  {
    q: 'Do you help with storm damage and insurance documentation?',
    a: 'Yes. We assess storm damage thoroughly and document what we find with photos, which can support an insurance claim. We’re not insurance adjusters, but clear documentation helps.',
  },
];
