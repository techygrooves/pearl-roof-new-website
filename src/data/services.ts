/**
 * SERVICES — drives /services/ and all /services/[slug]/ pages (13 pages).
 *
 * Editing guide:
 *  • `slug` MUST stay identical to the live canonical URL — do not rename.
 *  • `title` / `description` are the SEO <title> and meta description.
 *  • Keep copy factual. Do NOT add prices, warranties, or lifespan guarantees.
 *  • `related` / `climate` / `signs` may be tailored per service.
 */

export interface ProcessStep {
  title: string;
  body: string;
}

export interface Service {
  slug: string;
  /** Short menu / card label. */
  label: string;
  /** SEO <title> (no "#1" spam). */
  title: string;
  description: string;
  /** On-page H1. */
  h1: string;
  /** One-line card summary. */
  summary: string;
  /** Hero sub-headline. */
  intro: string;
  icon: string;
  /** Category tag used for grouping/filtering. */
  category: 'residential' | 'commercial' | 'repair' | 'protection' | 'system';
  /** Feature flag: show emergency call-out module prominently. */
  urgent?: boolean;
  overview: string[];
  /** Warning signs / problems this service addresses. */
  signs: string[];
  /** How Pearl Roofing approaches the work. */
  approach: string[];
  /** Roof or property types this suits. */
  suitableFor: string[];
  /** South Florida climate considerations. */
  climate: string;
  process?: ProcessStep[];
  faqs: { q: string; a: string }[];
  /** Slugs of related services. */
  related: string[];
}

const defaultProcess: ProcessStep[] = [
  {
    title: 'Free inspection & estimate',
    body: 'We assess the roof in person, document conditions with photos, and give you a clear written estimate — no obligation.',
  },
  {
    title: 'Clear scope & options',
    body: 'You get an honest recommendation with the options explained in plain language, so you can decide what makes sense for your property and budget.',
  },
  {
    title: 'Professional installation',
    body: 'Our crews work cleanly and safely, protect your property, and keep the site tidy from start to finish.',
  },
  {
    title: 'Final walkthrough',
    body: 'We review the completed work with you, confirm cleanup, and make sure you understand how to care for your roof going forward.',
  },
];

export const services: Service[] = [
  {
    slug: 'residential-roofing',
    label: 'Residential Roofing',
    title: 'Residential Roofing in South Florida | Pearl Roofing',
    description:
      'Trusted residential roofing for South Florida homes — repairs, replacements, tile, shingle and metal roofs built for the local climate. Get a free estimate.',
    h1: 'Residential Roofing for South Florida Homes',
    summary: 'Repairs, replacements and new roofs for single-family homes, built to handle the South Florida climate.',
    intro:
      'From a single missing shingle to a full re-roof, we help homeowners protect what matters most with roofing that is done right the first time.',
    icon: 'home',
    category: 'residential',
    overview: [
      'Your roof is the single most important system protecting your home from South Florida’s heat, humidity, sun and storm season. When it is installed and maintained properly, it protects your family, your belongings and your home’s value for years.',
      'Pearl Roofing works with homeowners across South Florida on everything from targeted repairs to complete roof replacements. We install tile, shingle, metal and flat roofing systems, and we help you choose the option that fits your home’s architecture, your priorities and your budget.',
      'We keep the process straightforward: a thorough inspection, an honest recommendation, clean workmanship, and clear communication at every step.',
    ],
    signs: [
      'Cracked, curling, loose or missing shingles or tiles',
      'Water stains on ceilings or in the attic',
      'Granules collecting in gutters or at downspouts',
      'Daylight visible through the roof boards',
      'A roof that is 15+ years old and has never been fully inspected',
    ],
    approach: [
      'We start with a full inspection so the recommendation matches the actual condition of your roof — not a guess.',
      'We explain what we found in plain language, with photos, so you can make an informed decision.',
      'We install using manufacturer-approved methods and materials suited to coastal, high-wind conditions.',
      'We protect your landscaping and property, and leave the site clean.',
    ],
    suitableFor: ['Single-family homes', 'Townhomes', 'Tile roofs', 'Shingle roofs', 'Metal roofs', 'Flat / low-slope sections'],
    climate:
      'South Florida roofs face relentless UV, salt air near the coast, heavy summer rain and hurricane-season wind. We install with proper fastening, underlayment and detailing so your roof is ready for those conditions — not just the day it goes on.',
    faqs: [
      {
        q: 'How long does a residential roof replacement take?',
        a: 'Most homes are completed within a few days, depending on the size and complexity of the roof and the material chosen. We give you a realistic timeline in your written estimate.',
      },
      {
        q: 'Do you offer free estimates for homeowners?',
        a: 'Yes. Every residential estimate is free and comes with no obligation. We inspect the roof, document the condition, and give you a clear written quote.',
      },
      {
        q: 'Can you repair my roof instead of replacing it?',
        a: 'Often, yes. If the underlying structure is sound and the damage is localized, a repair may be the right call. We will always tell you honestly whether a repair or replacement is the better long-term decision.',
      },
    ],
    related: ['roof-replacement', 'roof-repair', 'tile-roofing', 'shingle-roofing'],
  },
  {
    slug: 'commercial-roofing',
    label: 'Commercial Roofing',
    title: 'Commercial Roofing Contractor in South Florida | Pearl Roofing',
    description:
      'Commercial roofing for South Florida businesses, HOAs and property managers — flat roofs, coatings, waterproofing and inspections. Request a free assessment.',
    h1: 'Commercial Roofing for South Florida Businesses',
    summary: 'Flat-roof systems, coatings, waterproofing and maintenance for commercial and multi-unit properties.',
    intro:
      'We help property managers, business owners and HOAs protect their buildings with commercial roofing that minimizes disruption and protects the bottom line.',
    icon: 'building',
    category: 'commercial',
    overview: [
      'Commercial and multi-unit properties have different roofing needs than homes: larger low-slope areas, rooftop equipment, tighter budgets and tenants who cannot afford downtime.',
      'Pearl Roofing works with property managers, business owners, condo and HOA boards across South Florida on flat and low-slope roofing, restorative coatings, waterproofing and scheduled maintenance. We plan the work to keep your operations running and your building protected.',
      'From a single leak over a tenant space to a full roof restoration across a portfolio, we bring the same standard of workmanship and clear communication.',
    ],
    signs: [
      'Ponding water that lingers days after rain',
      'Recurring leaks over tenant or common areas',
      'Blistering, cracking or open seams on a flat roof',
      'Rising cooling costs from a heat-absorbing roof',
      'A roof nearing the end of its service life with no maintenance plan',
    ],
    approach: [
      'We assess the whole roof system, including drainage, seams, flashing and rooftop penetrations.',
      'We give you options — repair, restore with a coating, or replace — with the trade-offs explained.',
      'We schedule work to minimize disruption to tenants and daily operations.',
      'We document the work for your records and your board or ownership group.',
    ],
    suitableFor: ['Retail & office buildings', 'Warehouses', 'Condo & HOA properties', 'Restaurants', 'Flat / low-slope roofs'],
    climate:
      'Flat commercial roofs in South Florida take the full force of the sun and heavy seasonal rain. Proper drainage, reflective coatings and well-sealed details make a large difference in both leaks and cooling costs.',
    faqs: [
      {
        q: 'Do you work with property managers and HOA boards?',
        a: 'Yes. We regularly work with property managers, condo associations and HOA boards, and we provide the documentation and clear estimates those groups need to make decisions.',
      },
      {
        q: 'Can you restore our flat roof instead of replacing it?',
        a: 'If the existing roof is still a good candidate, a restorative coating can extend its service life and improve reflectivity at a lower cost than a full replacement. We assess whether that is the right approach for your building.',
      },
    ],
    related: ['flat-roofing', 'roof-coating', 'waterproofing', 'roof-inspections'],
  },
  {
    slug: 'roof-repair',
    label: 'Roof Repair',
    title: 'Roof Repair in South Florida | Pearl Roofing',
    description:
      'Fast, reliable roof repair across South Florida — leaks, storm damage, cracked tiles and worn shingles fixed right. Get a free repair estimate.',
    h1: 'Roof Repair Across South Florida',
    summary: 'Targeted repairs for leaks, storm damage, cracked tiles and worn shingles — done right, not patched over.',
    intro:
      'A small roofing problem rarely stays small in South Florida. We find the real source and fix it properly so it stops for good.',
    icon: 'wrench',
    category: 'repair',
    overview: [
      'Not every roofing problem calls for a full replacement. When the structure is sound and the damage is contained, a proper repair is the smart, cost-effective choice.',
      'The key word is proper. Many roof leaks show up far from their actual source, and a quick patch over the wrong spot just delays the next leak. We take the time to trace the problem to its origin and repair it correctly.',
      'We repair tile, shingle, metal and flat roofs, and we are always honest about when a repair is the right call versus when a replacement will save you money in the long run.',
    ],
    signs: [
      'A ceiling stain or drip during heavy rain',
      'A few cracked, slipped or missing tiles or shingles',
      'Damaged or lifted flashing around a chimney, vent or skylight',
      'Exposed or worn sealant at roof penetrations',
      'Debris damage after a storm',
    ],
    approach: [
      'We locate the true source of the leak — not just the spot where water appears.',
      'We match materials and colors as closely as possible for a clean repair.',
      'We check the surrounding area for related issues before we close up.',
      'We tell you honestly if a repair is a short-term fix so you can plan ahead.',
    ],
    suitableFor: ['Localized leaks', 'Storm-related damage', 'Aging but sound roofs', 'All roof types'],
    climate:
      'Sun, heat cycling and driving rain work loose sealants, fasteners and flashing over time. Repairs in South Florida need to be done with materials and detailing that hold up to those same conditions.',
    faqs: [
      {
        q: 'How soon can you repair my roof?',
        a: 'For active leaks we prioritize getting out quickly. Contact us with the details and we will schedule the fastest realistic appointment, and advise on temporary steps to limit damage in the meantime.',
      },
      {
        q: 'Will a repair void my roof’s protection?',
        a: 'A proper repair using appropriate materials should not compromise your roof. We work to manufacturer methods so the repaired area performs with the rest of the roof.',
      },
    ],
    related: ['roof-leak-repair', 'emergency-roofing-services', 'roof-inspections', 'roof-replacement'],
  },
  {
    slug: 'roof-replacement',
    label: 'Roof Replacement',
    title: 'Roof Replacement in South Florida | Pearl Roofing',
    description:
      'Full roof replacement for South Florida homes and businesses — tile, shingle, metal and flat systems installed to code. Get a free replacement estimate.',
    h1: 'Roof Replacement Done Right',
    summary: 'Complete re-roofs in tile, shingle, metal and flat systems — installed to code and built to last.',
    intro:
      'When a roof has reached the end of its service life, a proper replacement protects your property and your investment for decades.',
    icon: 'layers',
    category: 'residential',
    overview: [
      'A roof replacement is a significant investment — and one of the most important you can make in your property. Done right, it protects everything underneath it and adds real value to your home or building.',
      'Pearl Roofing installs tile, shingle, metal and flat roofing systems. We help you weigh appearance, durability, budget and how each option performs in the South Florida climate, then install it to code with attention to the details that determine how long a roof actually lasts.',
      'We handle the full process — tear-off, deck inspection, underlayment, installation and cleanup — and keep you informed at each stage.',
    ],
    signs: [
      'A roof at or past its expected service life',
      'Widespread damage rather than isolated spots',
      'Repeated repairs that no longer hold',
      'Sagging areas or a compromised deck',
      'Extensive granule loss, cracking or brittleness',
    ],
    approach: [
      'We inspect the deck once the old roof is removed and address any hidden damage before the new roof goes on.',
      'We install code-compliant underlayment and fastening designed for high-wind zones.',
      'We use materials suited to your home’s style and the local climate.',
      'We protect your property and complete a full cleanup, including a magnetic sweep for nails.',
    ],
    suitableFor: ['End-of-life roofs', 'Homes & commercial buildings', 'Tile, shingle, metal & flat systems'],
    climate:
      'A replacement is your best opportunity to upgrade a roof for South Florida conditions: modern underlayment, proper wind detailing and reflective or impact-rated materials that perform through storm season.',
    process: [
      { title: 'Inspection & written estimate', body: 'A full assessment and a clear, itemized estimate with your material options explained.' },
      { title: 'Tear-off & deck inspection', body: 'We remove the old roof and inspect the deck, repairing any hidden damage before proceeding.' },
      { title: 'Underlayment & installation', body: 'Code-compliant underlayment and your chosen roofing system, installed to manufacturer and high-wind standards.' },
      { title: 'Cleanup & final walkthrough', body: 'A thorough cleanup and a walkthrough so you know exactly what was done and how to care for it.' },
    ],
    faqs: [
      {
        q: 'How do I know if I need a replacement instead of a repair?',
        a: 'It comes down to the roof’s age, the extent of the damage and whether repairs are still holding. We give you an honest assessment so you are not paying for a replacement you do not need — or repeatedly repairing a roof that is done.',
      },
      {
        q: 'What roofing materials do you install?',
        a: 'We install tile, shingle, metal and flat roofing systems, and we help you choose based on your property, style preference, budget and how each performs locally.',
      },
    ],
    related: ['residential-roofing', 'tile-roofing', 'shingle-roofing', 'roof-inspections'],
  },
  {
    slug: 'roof-leak-repair',
    label: 'Roof Leak Repair',
    title: 'Roof Leak Repair in South Florida | Pearl Roofing',
    description:
      'Stop roof leaks for good. Pearl Roofing traces leaks to their true source and repairs them properly across South Florida. Get a free leak assessment.',
    h1: 'Roof Leak Repair That Actually Stops the Leak',
    summary: 'We trace leaks to their real source and fix them properly — no more chasing the same drip.',
    intro:
      'Roof leaks are rarely where they appear. We find the true source and repair it so the leak stops — and stays stopped.',
    icon: 'droplet',
    category: 'repair',
    urgent: true,
    overview: [
      'A roof leak is the most common — and most misdiagnosed — roofing problem. Water can travel a long way along framing before it drips through a ceiling, which is why so many “repaired” leaks come right back.',
      'Pearl Roofing takes the time to trace a leak to its actual origin: a failed flashing, a cracked tile, a worn seal at a penetration, or an underlayment problem. Then we repair it correctly.',
      'If a leak is active and causing damage right now, treat it as urgent — the sooner it is addressed, the less it costs to put right.',
    ],
    signs: [
      'Water stains or discoloration on ceilings or walls',
      'Dripping or damp spots during or after rain',
      'A musty smell or visible mold in the attic',
      'Bubbling paint or sagging drywall',
      'Damp insulation in the attic',
    ],
    approach: [
      'We investigate to find where the water is really getting in, not just where it shows up inside.',
      'We check the usual culprits: flashing, penetrations, valleys, cracked tiles and worn seals.',
      'We repair the source properly and verify the fix.',
      'We flag any related wear so you can address it before it becomes the next leak.',
    ],
    suitableFor: ['Active and intermittent leaks', 'Ceiling and attic water intrusion', 'All roof types'],
    climate:
      'South Florida’s intense, wind-driven rain finds every weakness in a roof. Details like flashing and penetration seals matter enormously here, and they are exactly where leaks tend to start.',
    faqs: [
      {
        q: 'Why does my roof leak in the same spot after it was “fixed”?',
        a: 'Almost always because the original source was never found. Water travels along framing before it drips through, so the leak often starts somewhere other than where it appears. We trace it to the real origin.',
      },
      {
        q: 'What should I do while I wait for a leak repair?',
        a: 'Move valuables away from the area, place a container to catch drips, and if it is safe, put a bucket in the attic under the active spot. Do not go onto a wet roof yourself. Contact us and we will advise.',
      },
    ],
    related: ['roof-repair', 'emergency-roofing-services', 'roof-inspections', 'waterproofing'],
  },
  {
    slug: 'emergency-roofing-services',
    label: 'Emergency Roofing',
    title: 'Emergency Roofing Services in South Florida | Pearl Roofing',
    description:
      'Sudden roof damage or an active leak? Pearl Roofing provides responsive emergency roofing across South Florida to limit damage fast. Call now.',
    h1: 'Emergency Roofing Services',
    summary: 'Responsive help for sudden roof damage, active leaks and storm emergencies — to limit damage fast.',
    intro:
      'When a storm, fallen limb or sudden leak leaves your roof exposed, fast, competent help protects your property from far worse damage.',
    icon: 'alert',
    category: 'repair',
    urgent: true,
    overview: [
      'Roofing emergencies do not wait for business hours. A storm tears off tiles, a limb punches through, or a leak suddenly opens up over your living room — and every hour the roof stays exposed, the interior damage grows.',
      'Pearl Roofing provides responsive emergency roofing across South Florida, focused on getting the roof secured and the water stopped so the damage stops spreading. From there we assess what permanent repairs are needed.',
      'If your roof is actively leaking or exposed, call us right away and, if it is safe, take steps to protect your interior in the meantime.',
    ],
    signs: [
      'Storm damage that has left the roof exposed',
      'A tree limb or debris impact',
      'A sudden, active leak during heavy rain',
      'Tiles or panels blown off in high wind',
      'Water pouring in rather than dripping',
    ],
    approach: [
      'We prioritize getting the roof secured and the water intrusion stopped.',
      'We assess the full extent of the damage once the situation is stabilized.',
      'We give you a clear plan for permanent repairs.',
      'We can document damage to support an insurance claim where relevant.',
    ],
    suitableFor: ['Storm damage', 'Active interior leaks', 'Wind & debris damage', 'All roof types'],
    climate:
      'Hurricane season and sudden tropical downpours are a fact of life in South Florida. Fast emergency response is often the difference between a contained repair and major interior damage.',
    faqs: [
      {
        q: 'What counts as a roofing emergency?',
        a: 'Anything that leaves your roof exposed or is actively letting water into the building — storm damage, a limb through the roof, blown-off tiles or panels, or a leak pouring in during rain.',
      },
      {
        q: 'What should I do first?',
        a: 'Keep everyone safe and away from any sagging ceilings or standing water near electrical fixtures. If it is safe, move valuables and contain drips. Then call us so we can respond and advise.',
      },
    ],
    related: ['storm-damage-roofing', 'roof-leak-repair', 'roof-repair', 'roof-inspections'],
  },
  {
    slug: 'roof-coating',
    label: 'Roof Coating',
    title: 'Roof Coating & Restoration in South Florida | Pearl Roofing',
    description:
      'Extend the life of a sound roof with a professional roof coating — improved reflectivity, waterproofing and protection across South Florida. Free assessment.',
    h1: 'Roof Coating & Restoration',
    summary: 'Restorative coatings that protect a sound roof, improve reflectivity and extend its useful life.',
    intro:
      'When a roof is still a good candidate, a professional coating can protect it, cool the building and add years of service — for less than a replacement.',
    icon: 'shield',
    category: 'protection',
    overview: [
      'A roof coating is a restorative system, not a coat of paint. Applied to a roof that is still fundamentally sound, it seals the surface, improves reflectivity and adds a protective, waterproof layer.',
      'For the right roof — particularly flat and low-slope commercial roofs — a coating can extend the useful life of the existing system and reduce cooling costs, at a lower cost and with less disruption than a full replacement.',
      'The key is choosing the right candidate. We assess the roof honestly and only recommend a coating when it is genuinely the better option for your building.',
    ],
    signs: [
      'A flat or low-slope roof that is aging but still sound',
      'Rising cooling costs from a heat-absorbing roof',
      'Minor surface wear rather than structural failure',
      'A desire to extend the roof’s life before a future replacement',
    ],
    approach: [
      'We evaluate whether the existing roof is a good candidate for coating.',
      'We prepare the surface properly — coatings only perform on a sound, clean, well-prepared roof.',
      'We apply a coating system suited to your roof type and exposure.',
      'We explain what to expect in terms of performance and future maintenance.',
    ],
    suitableFor: ['Flat & low-slope roofs', 'Commercial buildings', 'Sound but aging roofs'],
    climate:
      'Reflective coatings are especially valuable in South Florida, where intense sun drives up cooling costs and heat cycling ages a roof. A well-chosen coating reflects heat and adds a protective waterproof layer.',
    faqs: [
      {
        q: 'Is a roof coating right for every roof?',
        a: 'No. A coating works on a roof that is still fundamentally sound. If the underlying roof has failed, a coating is not a fix. We assess honestly and only recommend it when it is the right choice.',
      },
      {
        q: 'Can a coating lower my energy bills?',
        a: 'A reflective coating can reduce how much heat your roof absorbs, which can help with cooling costs in our climate. The exact benefit depends on the building and the roof.',
      },
    ],
    related: ['waterproofing', 'flat-roofing', 'commercial-roofing', 'roof-inspections'],
  },
  {
    slug: 'waterproofing',
    label: 'Waterproofing',
    title: 'Roof Waterproofing in South Florida | Pearl Roofing',
    description:
      'Professional waterproofing for roofs, flat surfaces and vulnerable details across South Florida — keep water out and protect the structure. Free assessment.',
    h1: 'Roof & Surface Waterproofing',
    summary: 'Protect vulnerable roof areas, flat surfaces and details from water intrusion in our wet climate.',
    intro:
      'In a climate defined by heavy rain, effective waterproofing is one of the smartest investments you can make in a building.',
    icon: 'umbrella',
    category: 'protection',
    overview: [
      'Waterproofing protects the parts of a building most exposed to standing water and driving rain — flat roof areas, decks, parapets and the details where water tends to find its way in.',
      'Pearl Roofing applies waterproofing systems that create a durable, sealed barrier against water intrusion, protecting the structure beneath from the slow, expensive damage that moisture causes over time.',
      'Whether it is a flat commercial roof or a vulnerable detail on a home, we help you keep water where it belongs — outside.',
    ],
    signs: [
      'Standing or ponding water on flat surfaces',
      'Recurring dampness at parapets, seams or transitions',
      'Efflorescence or staining on walls below the roofline',
      'An aging membrane on a flat or low-slope roof',
    ],
    approach: [
      'We identify the areas most vulnerable to water intrusion.',
      'We prepare and detail those areas properly before applying the system.',
      'We use waterproofing suited to the surface and the exposure.',
      'We pay particular attention to seams, transitions and penetrations, where water usually gets in.',
    ],
    suitableFor: ['Flat & low-slope roofs', 'Parapets & transitions', 'Commercial roof details', 'Vulnerable penetrations'],
    climate:
      'South Florida’s rainfall is heavy, frequent and often wind-driven. Waterproofing the vulnerable details of a roof is one of the most effective defenses against leaks and long-term structural damage here.',
    faqs: [
      {
        q: 'How is waterproofing different from a roof coating?',
        a: 'They overlap, but waterproofing focuses specifically on creating a sealed barrier against water intrusion — often at the vulnerable details and flat areas of a roof. We recommend the right system for your situation.',
      },
    ],
    related: ['roof-coating', 'flat-roofing', 'roof-leak-repair', 'commercial-roofing'],
  },
  {
    slug: 'roof-inspections',
    label: 'Roof Inspections',
    title: 'Roof Inspections in South Florida | Pearl Roofing',
    description:
      'Know the true condition of your roof. Pearl Roofing provides thorough roof inspections across South Florida for homeowners, buyers and property managers.',
    h1: 'Roof Inspections',
    summary: 'A clear, honest assessment of your roof’s true condition — for homeowners, buyers and property managers.',
    intro:
      'A good inspection tells you exactly where your roof stands: what is fine, what needs attention, and what to plan for.',
    icon: 'search',
    category: 'protection',
    overview: [
      'A roof inspection should give you clarity: the true condition of your roof, whether there are active concerns, how weather exposure is affecting it, and what steps make the most sense next.',
      'Pearl Roofing provides thorough inspections for homeowners planning ahead, buyers doing due diligence, and property managers maintaining a building or portfolio. We document what we find with photos and explain it in plain language.',
      'Whether your roof needs nothing, a small repair, or a plan for eventual replacement, you will know where you stand — with no pressure.',
    ],
    signs: [
      'You are buying or selling a property',
      'Your roof is 10+ years old and has never been inspected',
      'You have had a leak, even a small one',
      'A recent storm may have caused damage',
      'You want a maintenance plan for a commercial building',
    ],
    approach: [
      'We inspect the roof surface, flashing, penetrations and drainage.',
      'We document conditions with photos for your records.',
      'We explain findings in plain language, prioritized by urgency.',
      'We give honest recommendations — including “your roof is fine” when that is the truth.',
    ],
    suitableFor: ['Home buyers & sellers', 'Homeowners planning ahead', 'Property managers', 'Post-storm assessments'],
    climate:
      'In South Florida, sun, heat and storm exposure age roofs faster than in milder climates. Regular inspection catches small problems while they are still small — and inexpensive.',
    faqs: [
      {
        q: 'What does a roof inspection include?',
        a: 'We assess the roof surface, flashing, penetrations and drainage, document conditions with photos, and give you a clear, prioritized summary of what we found and what we recommend.',
      },
      {
        q: 'How often should I have my roof inspected?',
        a: 'A good rule of thumb is once a year and after any major storm, especially for older roofs. Regular inspection is the cheapest form of roof maintenance there is.',
      },
    ],
    related: ['roof-repair', 'storm-damage-roofing', 'roof-replacement', 'commercial-roofing'],
  },
  {
    slug: 'storm-damage-roofing',
    label: 'Storm Damage Roofing',
    title: 'Storm Damage Roof Repair in South Florida | Pearl Roofing',
    description:
      'Storm-damaged roof? Pearl Roofing assesses and repairs wind, rain and debris damage across South Florida and documents it for your claim. Free assessment.',
    h1: 'Storm Damage Roof Repair',
    summary: 'Assessment and repair of wind, rain and debris damage — with documentation to support your claim.',
    intro:
      'After a storm, a fast, thorough assessment protects your property and gives you the documentation you need to move forward.',
    icon: 'cloud',
    category: 'repair',
    urgent: true,
    overview: [
      'South Florida storms can do obvious damage — blown-off tiles, a limb through the roof — and hidden damage that only shows up as a leak weeks later. Both need to be addressed.',
      'Pearl Roofing assesses storm damage thoroughly, secures the roof against further intrusion, and carries out proper repairs. We also document the damage clearly, which matters when you are dealing with an insurance claim.',
      'If a storm has just passed and you suspect damage, an inspection is worth it even when everything looks fine from the ground — small damage left unaddressed becomes the next leak.',
    ],
    signs: [
      'Missing, cracked or displaced tiles or shingles after a storm',
      'Debris or a fallen limb on the roof',
      'Dented or displaced metal panels or flashing',
      'A new leak following heavy weather',
      'Granules or roofing debris in the yard or gutters',
    ],
    approach: [
      'We assess both the visible and the less-obvious storm damage.',
      'We secure the roof against further water intrusion where needed.',
      'We document the damage thoroughly with photos.',
      'We carry out proper, lasting repairs — not just cosmetic ones.',
    ],
    suitableFor: ['Post-storm damage', 'Wind & debris impact', 'Insurance-related repairs', 'All roof types'],
    climate:
      'With a long storm season and frequent high-wind events, storm damage is one of the most common roofing issues in South Florida. Prompt, documented assessment protects both your building and your options.',
    faqs: [
      {
        q: 'Should I get my roof checked even if it looks fine after a storm?',
        a: 'Yes. A lot of storm damage is not visible from the ground and shows up later as a leak. A quick inspection after a major storm is inexpensive insurance.',
      },
      {
        q: 'Can you help document damage for an insurance claim?',
        a: 'We document what we find with photos and a clear description of the damage, which can support your claim. We are not insurance adjusters, but thorough documentation helps.',
      },
    ],
    related: ['emergency-roofing-services', 'roof-repair', 'roof-inspections', 'roof-leak-repair'],
  },
  {
    slug: 'flat-roofing',
    label: 'Flat Roofing',
    title: 'Flat Roofing in South Florida | Pearl Roofing',
    description:
      'Flat and low-slope roofing for South Florida homes and businesses — installation, repair, coatings and drainage done right. Get a free flat-roof estimate.',
    h1: 'Flat & Low-Slope Roofing',
    summary: 'Installation, repair and restoration of flat and low-slope roofs, with drainage done right.',
    intro:
      'Flat roofs are common on South Florida homes and commercial buildings — and they demand real expertise in drainage, seams and detailing.',
    icon: 'grid',
    category: 'system',
    overview: [
      'Flat and low-slope roofs are everywhere in South Florida, on both homes and commercial buildings. They are practical and cost-effective, but they are also less forgiving than sloped roofs: water does not run off as easily, so drainage, seams and detailing have to be right.',
      'Pearl Roofing installs, repairs and restores flat and low-slope roofing systems. We pay close attention to the things that determine whether a flat roof leaks — proper slope to drains, well-sealed seams, and correctly detailed penetrations.',
      'Whether you need a new flat roof, a repair, or a restorative coating to extend the life of an existing one, we help you get it right.',
    ],
    signs: [
      'Ponding water that lingers after rain',
      'Blistering, cracking or open seams',
      'Recurring leaks over interior spaces',
      'An aging membrane approaching end of life',
    ],
    approach: [
      'We assess slope and drainage — the root cause of most flat-roof problems.',
      'We install or repair with well-sealed seams and properly detailed penetrations.',
      'We recommend a coating or restoration when the existing roof is a good candidate.',
      'We build in proper drainage so water leaves the roof as it should.',
    ],
    suitableFor: ['Flat-roof homes', 'Commercial buildings', 'Low-slope sections', 'Modern architecture'],
    climate:
      'Heavy South Florida rain and intense sun are hard on flat roofs. Good drainage and reflective, well-sealed surfaces are essential to prevent both ponding-related leaks and heat damage.',
    faqs: [
      {
        q: 'Why does my flat roof keep ponding water?',
        a: 'Ponding usually points to a drainage or slope problem. A flat roof still needs a slight slope to move water to drains. We assess the cause and correct it, rather than just sealing over the symptom.',
      },
    ],
    related: ['roof-coating', 'waterproofing', 'commercial-roofing', 'roof-replacement'],
  },
  {
    slug: 'tile-roofing',
    label: 'Tile Roofing',
    title: 'Tile Roofing in South Florida | Pearl Roofing',
    description:
      'Tile roof installation and repair across South Florida — durable, classic tile roofs suited to the local climate and architecture. Get a free estimate.',
    h1: 'Tile Roofing',
    summary: 'Installation and repair of durable, classic tile roofs suited to South Florida homes.',
    intro:
      'Tile roofs are a South Florida signature — beautiful, durable and well-suited to the climate when they are installed correctly.',
    icon: 'tile',
    category: 'system',
    overview: [
      'Tile is one of the most popular and enduring roofing choices in South Florida, and for good reason: it suits the region’s architecture, stands up well to sun and heat, and lasts a long time when installed properly.',
      'Pearl Roofing installs and repairs tile roofs, including concrete and clay tile. The details matter enormously with tile — the underlayment, fastening and flashing are what keep a tile roof watertight, and they are exactly where a poorly installed tile roof fails.',
      'From replacing a few cracked tiles to installing a complete new tile roof, we do the work with the care this material deserves.',
    ],
    signs: [
      'Cracked, slipped or missing tiles',
      'Leaks despite tiles that look intact (often an underlayment issue)',
      'Aging underlayment on an older tile roof',
      'Damaged flashing at valleys or penetrations',
    ],
    approach: [
      'We treat the underlayment and flashing as the real waterproofing layer — because they are.',
      'We match tile profile and color as closely as possible on repairs.',
      'We install to high-wind standards suited to the region.',
      'We handle the weight and detailing of tile with proper technique.',
    ],
    suitableFor: ['Mediterranean & Spanish-style homes', 'Concrete & clay tile', 'Higher-value residential roofs'],
    climate:
      'Tile handles South Florida sun and heat well and offers a classic look. The critical factor is the underlayment beneath the tile, which does the real waterproofing and needs to be installed and maintained correctly.',
    faqs: [
      {
        q: 'My tiles look fine but my roof leaks — how?',
        a: 'With tile roofs, the tiles shed most of the water but the underlayment underneath is the true waterproof layer. When that underlayment ages or fails, the roof can leak even though the tiles look perfect. We assess the whole system.',
      },
    ],
    related: ['roof-replacement', 'residential-roofing', 'roof-repair', 'roof-inspections'],
  },
  {
    slug: 'shingle-roofing',
    label: 'Shingle Roofing',
    title: 'Shingle Roofing in South Florida | Pearl Roofing',
    description:
      'Asphalt shingle roof installation and repair across South Florida — a versatile, cost-effective roofing choice installed to last. Get a free estimate.',
    h1: 'Shingle Roofing',
    summary: 'Versatile, cost-effective asphalt shingle roofs, installed and repaired to perform in our climate.',
    intro:
      'Shingle roofs offer a versatile, cost-effective option for South Florida homes — with a wide range of looks and proven performance when installed well.',
    icon: 'shingle',
    category: 'system',
    overview: [
      'Asphalt shingles are one of the most versatile and cost-effective roofing choices available. They come in a wide range of colors and styles, install efficiently, and perform well when the underlayment, fastening and ventilation are done right.',
      'Pearl Roofing installs and repairs shingle roofs across South Florida. For our climate, the choice of shingle and the quality of installation matter: proper wind detailing and ventilation are what let a shingle roof reach its full life here.',
      'Whether you need a repair or a complete new shingle roof, we install to standards built for heat, sun and high wind.',
    ],
    signs: [
      'Curling, cracked or missing shingles',
      'Granules collecting in gutters',
      'Bald spots where the granule surface has worn away',
      'A shingle roof past its expected service life',
    ],
    approach: [
      'We recommend shingles suited to our high-wind, high-heat climate.',
      'We install with proper underlayment, fastening and ventilation.',
      'We pay attention to the details — valleys, flashing and edges — where shingle roofs leak.',
      'We match existing shingles as closely as possible on repairs.',
    ],
    suitableFor: ['Cost-conscious homeowners', 'A wide range of home styles', 'Sloped residential roofs'],
    climate:
      'For South Florida, wind rating and heat resistance are the key considerations for a shingle roof. Proper attic ventilation also matters — it helps the roof run cooler and last longer in our heat.',
    faqs: [
      {
        q: 'How long does a shingle roof last in South Florida?',
        a: 'It depends heavily on the shingle chosen, the quality of installation and ventilation, and storm exposure. Rather than quote a number, we help you choose a shingle and installation approach built to get the most life in our climate.',
      },
    ],
    related: ['residential-roofing', 'roof-replacement', 'roof-repair', 'roof-inspections'],
  },
];

export const serviceMap: Record<string, Service> = Object.fromEntries(
  services.map((s) => [s.slug, s]),
);

export function getService(slug: string): Service | undefined {
  return serviceMap[slug];
}
