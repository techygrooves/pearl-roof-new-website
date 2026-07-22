/**
 * ROOFING TYPES — drives /roofing-types/ and /roofing-types/[slug]/ (4 pages).
 * Comparison-style pages. Keep claims qualitative — no specific lifespan,
 * warranty or cost figures unless the owner verifies them.
 */

export interface RoofingType {
  slug: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  icon: string;
  intro: string;
  overview: string[];
  bestFor: string[];
  advantages: string[];
  considerations: string[];
  appearance: string;
  /** Relative, qualitative budget level. */
  budget: 'Value' | 'Mid-range' | 'Premium';
  /** Qualitative maintenance level. */
  maintenance: 'Low' | 'Moderate' | 'Higher';
  suitability: string;
  faqs: { q: string; a: string }[];
  /** Related service slugs. */
  relatedServices: string[];
}

export const roofingTypes: RoofingType[] = [
  {
    slug: 'shingle-roofs',
    label: 'Shingle Roofs',
    title: 'Shingle Roofs in South Florida | Pearl Roofing',
    description:
      'Asphalt shingle roofs for South Florida homes — versatile, cost-effective and available in many styles. Compare the pros, cons and best uses. Free estimate.',
    h1: 'Shingle Roofs',
    summary: 'Versatile and cost-effective, with a wide range of colors and styles.',
    icon: 'shingle',
    intro:
      'Asphalt shingles are the most widely used residential roofing material, offering a practical balance of cost, appearance and performance.',
    overview: [
      'Asphalt shingle roofs are popular for good reason: they are cost-effective, come in a huge range of colors and styles, and install efficiently. For many South Florida homeowners, they hit the sweet spot between budget and appearance.',
      'In our climate, the important factors are the shingle’s wind rating and how well the roof is installed and ventilated. A quality shingle installed correctly performs far better and longer than a cheap one installed poorly.',
    ],
    bestFor: ['Cost-conscious homeowners', 'Sloped residential roofs', 'A wide variety of home styles'],
    advantages: [
      'Lower up-front cost than tile or metal',
      'Wide selection of colors and profiles',
      'Efficient to install and repair',
      'Architectural shingles offer a more dimensional, premium look',
    ],
    considerations: [
      'Shorter service life than tile or metal in general',
      'Wind rating and ventilation matter a great deal in our climate',
      'Quality varies widely — the shingle and the installation both count',
    ],
    appearance:
      'From classic three-tab to dimensional architectural shingles, shingle roofs suit a broad range of home styles and come in many colors.',
    budget: 'Value',
    maintenance: 'Moderate',
    suitability:
      'A solid choice for South Florida homes when a high wind-rated shingle is chosen and the roof is installed with proper ventilation and detailing.',
    faqs: [
      {
        q: 'Are shingle roofs a good choice for South Florida?',
        a: 'They can be an excellent, cost-effective choice when you select a high wind-rated shingle and have it installed correctly with proper ventilation. The material and installation quality make all the difference here.',
      },
    ],
    relatedServices: ['shingle-roofing', 'roof-replacement', 'roof-repair'],
  },
  {
    slug: 'tile-roofs',
    label: 'Tile Roofs',
    title: 'Tile Roofs in South Florida | Pearl Roofing',
    description:
      'Concrete and clay tile roofs for South Florida homes — durable, classic and climate-appropriate. Compare the pros, cons and best uses. Free estimate.',
    h1: 'Tile Roofs',
    summary: 'Durable and classic, a signature look for South Florida architecture.',
    icon: 'tile',
    intro:
      'Tile roofs are a hallmark of South Florida homes — enduring, distinctive and well-matched to the region’s architecture and climate.',
    overview: [
      'Concrete and clay tile roofs are a signature of South Florida’s Mediterranean and Spanish-influenced architecture. They are durable, handle sun and heat well, and give a home a distinctive, high-end look.',
      'The critical thing to understand about tile is that the tiles themselves are only part of the system. The underlayment beneath them does the real waterproofing, so the longevity of a tile roof depends heavily on the quality of what is underneath.',
    ],
    bestFor: ['Mediterranean & Spanish-style homes', 'Higher-value residential properties', 'Homeowners wanting a long-lasting, classic roof'],
    advantages: [
      'Very durable and long-lasting when properly maintained',
      'Handles sun and heat well',
      'Distinctive, premium appearance',
      'Available in concrete and clay',
    ],
    considerations: [
      'Higher up-front cost than shingle',
      'Heavier — the structure must be suitable',
      'The underlayment beneath needs eventual attention even when tiles last',
      'Individual tiles can crack and need replacing',
    ],
    appearance:
      'Rich, dimensional profiles in the barrel and flat tile styles associated with classic South Florida architecture, in a range of earth-toned colors.',
    budget: 'Premium',
    maintenance: 'Moderate',
    suitability:
      'Excellent for South Florida when installed with quality underlayment and proper flashing. Well-matched to the region’s architecture and climate.',
    faqs: [
      {
        q: 'Why can a tile roof leak when the tiles look perfect?',
        a: 'Because the tiles shed most of the water, but the underlayment beneath them is the true waterproof layer. When that underlayment ages or fails, the roof can leak even with intact tiles. It is why the system beneath the tile matters so much.',
      },
    ],
    relatedServices: ['tile-roofing', 'roof-replacement', 'roof-repair'],
  },
  {
    slug: 'metal-roofs',
    label: 'Metal Roofs',
    title: 'Metal Roofs in South Florida | Pearl Roofing',
    description:
      'Metal roofs for South Florida homes and businesses — durable, wind-resistant and energy-efficient. Compare the pros, cons and best uses. Free estimate.',
    h1: 'Metal Roofs',
    summary: 'Durable, wind-resistant and energy-efficient, with a clean modern look.',
    icon: 'metal',
    intro:
      'Metal roofing has become an increasingly popular choice in South Florida for its durability, wind resistance and reflective, energy-efficient performance.',
    overview: [
      'Metal roofs are prized for durability and performance. They stand up well to wind, reflect heat rather than absorbing it, and offer a clean, modern appearance that suits both contemporary and traditional homes.',
      'In a high-wind, high-sun region like South Florida, those strengths are especially valuable. A well-installed metal roof is one of the most resilient options available, and its reflectivity can help with cooling costs.',
    ],
    bestFor: ['Homeowners prioritizing durability and wind resistance', 'Modern and coastal homes', 'Energy-conscious owners', 'Commercial buildings'],
    advantages: [
      'Excellent durability and wind resistance',
      'Reflects heat, supporting energy efficiency',
      'Clean, modern appearance',
      'Long service life when properly installed',
    ],
    considerations: [
      'Higher up-front cost than shingle',
      'Installation quality is critical — details and fastening matter',
      'Style should suit the home’s architecture',
    ],
    appearance:
      'Sleek standing-seam and metal profiles in a range of finishes, from bold modern looks to more traditional colors.',
    budget: 'Premium',
    maintenance: 'Low',
    suitability:
      'Very well-suited to South Florida’s wind and sun. Wind resistance and reflectivity are exactly the qualities that matter most here.',
    faqs: [
      {
        q: 'Is a metal roof a good choice for a coastal South Florida home?',
        a: 'Metal roofs perform well against wind and reflect heat, which are both valuable near the coast. The right material and a quality installation are important, especially in salt-air environments. We can advise on the best approach for your location.',
      },
    ],
    relatedServices: ['roof-replacement', 'residential-roofing', 'roof-repair'],
  },
  {
    slug: 'flat-roofs',
    label: 'Flat Roofs',
    title: 'Flat Roofs in South Florida | Pearl Roofing',
    description:
      'Flat and low-slope roofs for South Florida homes and commercial buildings — practical and cost-effective when drainage is done right. Free estimate.',
    h1: 'Flat Roofs',
    summary: 'Practical and cost-effective for homes and commercial buildings, when drainage is done right.',
    icon: 'grid',
    intro:
      'Flat and low-slope roofs are common across South Florida on both homes and commercial buildings, valued for their practicality and cost-effectiveness.',
    overview: [
      'Flat and low-slope roofs are everywhere in South Florida. They are practical, cost-effective, and make sense for many modern homes and nearly all commercial buildings.',
      'The trade-off is that water does not run off a flat roof as readily as a sloped one, so drainage, seams and detailing are everything. A flat roof that is installed with proper slope to drains and well-sealed seams performs reliably; one that is not will pond and leak.',
    ],
    bestFor: ['Commercial buildings', 'Modern flat-roof homes', 'Low-slope sections and additions'],
    advantages: [
      'Cost-effective, especially over large areas',
      'Practical for commercial use and rooftop equipment',
      'Suits modern architecture',
      'Can be restored with a coating when still sound',
    ],
    considerations: [
      'Drainage must be correct to avoid ponding',
      'Seams and penetrations are the vulnerable points',
      'Membrane condition needs periodic attention',
    ],
    appearance:
      'A clean, low-profile look suited to modern homes and standard for commercial buildings, often finished with a reflective coating.',
    budget: 'Value',
    maintenance: 'Higher',
    suitability:
      'Well-suited to South Florida when drainage is designed correctly and the surface is kept sealed and reflective. Common and practical across the region.',
    faqs: [
      {
        q: 'Do flat roofs leak more than sloped roofs?',
        a: 'They do not have to, but they are less forgiving. Because water drains slowly, a flat roof depends on correct slope, good drainage and well-sealed seams. Done right, a flat roof performs reliably; the failures usually trace back to drainage or detailing.',
      },
    ],
    relatedServices: ['flat-roofing', 'roof-coating', 'waterproofing', 'commercial-roofing'],
  },
];

export const roofingTypeMap: Record<string, RoofingType> = Object.fromEntries(
  roofingTypes.map((t) => [t.slug, t]),
);
