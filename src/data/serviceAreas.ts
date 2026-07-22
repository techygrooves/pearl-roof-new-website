/**
 * SERVICE AREAS — drives /service-areas/ and each city page (22 cities).
 *
 * ⚠️ CRITICAL: Each city's content is genuinely distinct. Do NOT mass-replace
 * city names between entries. The live site had a bug where the Aventura page
 * carried a "Miramar" browser title — every field below (name, title, h1,
 * metadata) is set per-city to prevent that.
 *
 * URL note: 21 cities live under /service-areas/<slug>/. Aventura is the one
 * exception — its live canonical URL is /aventura-roofing-contractor/ (no
 * /service-areas/ prefix). `pathOverride` preserves that exact URL.
 */

export interface ServiceArea {
  slug: string;
  /** Full canonical path override. If absent, defaults to /service-areas/<slug>/ */
  pathOverride?: string;
  /** Proper city name — used in title, H1, breadcrumbs, metadata, alt text. */
  name: string;
  county: 'Miami-Dade County' | 'Broward County';
  title: string;
  description: string;
  h1: string;
  /** Distinct 2–3 sentence intro referencing the city's actual character. */
  intro: string;
  /** Recognizable neighborhoods, landmarks or districts. */
  neighborhoods: string[];
  /** Property types common in this city. */
  propertyTypes: string[];
  /** Local roofing / climate consideration tailored to this city. */
  localNote: string;
  /** Nearby city slugs for internal linking. */
  nearby: string[];
  /** Optional flag: this is Pearl Roofing's home base. */
  homeBase?: boolean;
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: 'aventura-roofing-contractor',
    pathOverride: '/aventura-roofing-contractor/',
    name: 'Aventura',
    county: 'Miami-Dade County',
    title: 'Aventura Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Aventura, FL. Roof repair, replacement and inspection for Aventura homes, condos and commercial properties. Free estimate.',
    h1: 'Aventura Roofing Contractor',
    intro:
      'Aventura’s mix of waterfront high-rises, luxury condominiums and gated single-family communities calls for roofing expertise that spans everything from flat commercial systems to premium residential roofs. Pearl Roofing serves Aventura with the same care and standards we bring to every South Florida community.',
    neighborhoods: ['Aventura Mall district', 'Williams Island', 'Waterways', 'Hidden Bay', 'gated waterfront communities'],
    propertyTypes: ['Luxury condominiums', 'High-rise buildings', 'Waterfront single-family homes', 'Commercial & retail properties'],
    localNote:
      'Aventura’s coastal, waterfront setting means salt air and exposure are real factors. Roofing here — especially on higher-value homes and condo buildings — benefits from materials and detailing chosen with that exposure in mind.',
    nearby: ['north-miami-roofing-contractor', 'hallandale-beach-roofing-contractor', 'hollywood-roofing-contractor', 'miami-beach-roofing-contractor'],
  },
  {
    slug: 'cooper-city-roofing-contractor',
    name: 'Cooper City',
    county: 'Broward County',
    title: 'Cooper City Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Cooper City, FL. Roof repair, replacement and inspection for Cooper City homes and HOA communities. Get a free estimate.',
    h1: 'Cooper City Roofing Contractor',
    intro:
      'Cooper City is one of South Florida’s most family-oriented suburbs, known for its well-kept single-family neighborhoods and HOA communities. Pearl Roofing helps Cooper City homeowners keep those homes protected with dependable roofing and honest recommendations.',
    neighborhoods: ['Rock Creek', 'Embassy Lakes', 'Country Address', 'Flamingo Gardens area'],
    propertyTypes: ['Single-family homes', 'HOA & master-planned communities', 'Townhomes'],
    localNote:
      'Many Cooper City homes sit within HOA communities with roofing standards and shared expectations. We help homeowners meet those requirements while getting a roof that performs in the local climate.',
    nearby: ['davie-roofing-contractor', 'pembroke-pines-roofing-contractor', 'southwest-ranches-roofing-contractor', 'hollywood-roofing-contractor'],
  },
  {
    slug: 'coral-gables-roofing-contractor',
    name: 'Coral Gables',
    county: 'Miami-Dade County',
    title: 'Coral Gables Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Coral Gables, FL. Expert tile roofing, repair and replacement for the City Beautiful’s historic homes. Get a free estimate.',
    h1: 'Coral Gables Roofing Contractor',
    intro:
      'Coral Gables — the City Beautiful — is defined by its Mediterranean Revival architecture and its signature tile roofs. Roofing here demands genuine care for both appearance and preservation, and Pearl Roofing brings the right expertise to these distinctive homes.',
    neighborhoods: ['Miracle Mile district', 'Biltmore area', 'Coral Gables Riviera', 'Old Cutler corridor'],
    propertyTypes: ['Historic Mediterranean-style homes', 'Tile-roofed estates', 'Luxury residences', 'Commercial buildings'],
    localNote:
      'Tile roofing is central to Coral Gables’ architectural character. Getting tile right — the underlayment, the flashing, the color and profile match — is essential both for waterproofing and for preserving the look these homes are known for.',
    nearby: ['miami-roofing-contractor', 'kendall-roofing-contractor', 'miami-beach-roofing-contractor', 'hialeah-roofing-contractor'],
  },
  {
    slug: 'coral-springs-roofing-contractor',
    name: 'Coral Springs',
    county: 'Broward County',
    title: 'Coral Springs Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Coral Springs, FL. Roof repair, replacement and inspection for Coral Springs homes and HOA communities. Free estimate.',
    h1: 'Coral Springs Roofing Contractor',
    intro:
      'Coral Springs is a planned community known for its orderly neighborhoods, tree-lined streets and strong HOA presence. Pearl Roofing serves Coral Springs homeowners with roofing that meets community standards and stands up to the South Florida climate.',
    neighborhoods: ['Eagle Trace', 'Heron Bay', 'Maplewood', 'Ramblewood'],
    propertyTypes: ['Single-family homes', 'HOA communities', 'Townhomes', 'Master-planned neighborhoods'],
    localNote:
      'With so many homes governed by HOAs, Coral Springs roofing often involves specific standards for materials and appearance. We help homeowners navigate those requirements while making the right long-term choice.',
    nearby: ['margate-roofing-contractor', 'tamarac-roofing-contractor', 'sunrise-roofing-contractor', 'lauderhill-roofing-contractor'],
  },
  {
    slug: 'davie-roofing-contractor',
    name: 'Davie',
    county: 'Broward County',
    title: 'Davie Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Davie, FL. Roof repair, replacement and inspection for Davie homes, ranch properties and larger lots. Get a free estimate.',
    h1: 'Davie Roofing Contractor',
    intro:
      'Davie’s character is unlike anywhere else in South Florida — an unusual blend of suburban neighborhoods, larger lots and an enduring equestrian, ranch-style identity. Pearl Roofing serves the full range of Davie properties, from standard homes to larger ranch-style residences.',
    neighborhoods: ['Nova area', 'Forest Ridge', 'Shenandoah', 'Long Lake Ranches'],
    propertyTypes: ['Single-family homes', 'Ranch-style & larger-lot homes', 'Equestrian properties', 'Townhomes'],
    localNote:
      'Davie’s larger and ranch-style properties can mean bigger roof areas and a mix of roof types. We assess each property on its own terms rather than applying a one-size-fits-all approach.',
    nearby: ['cooper-city-roofing-contractor', 'plantation-roofing-contractor', 'southwest-ranches-roofing-contractor', 'fort-lauderdale-roofing-contractor'],
  },
  {
    slug: 'fort-lauderdale-roofing-contractor',
    name: 'Fort Lauderdale',
    county: 'Broward County',
    title: 'Fort Lauderdale Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Fort Lauderdale, FL. Roof repair, replacement and inspection for coastal homes, waterfront properties and businesses. Free estimate.',
    h1: 'Fort Lauderdale Roofing Contractor',
    intro:
      'Fort Lauderdale spans everything from historic neighborhoods and waterfront estates to a busy downtown and coastal commercial districts. Pearl Roofing serves the whole spectrum, bringing coastal-savvy roofing to one of South Florida’s signature cities.',
    neighborhoods: ['Las Olas', 'Victoria Park', 'Rio Vista', 'Coral Ridge', 'downtown corridor'],
    propertyTypes: ['Waterfront single-family homes', 'Historic homes', 'Condos', 'Downtown & coastal commercial'],
    localNote:
      'Fort Lauderdale’s waterfront and coastal exposure puts extra demand on roofing — salt air, wind and sun all take a toll. Material choice and detailing matter especially on the many waterfront homes here.',
    nearby: ['hollywood-roofing-contractor', 'plantation-roofing-contractor', 'davie-roofing-contractor', 'lauderhill-roofing-contractor'],
  },
  {
    slug: 'hallandale-beach-roofing-contractor',
    name: 'Hallandale Beach',
    county: 'Broward County',
    title: 'Hallandale Beach Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Hallandale Beach, FL. Roofing for oceanfront condos, high-rises and homes near the coast. Get a free estimate.',
    h1: 'Hallandale Beach Roofing Contractor',
    intro:
      'Hallandale Beach packs oceanfront high-rises, condominium towers and coastal homes into a compact, water-facing community. Pearl Roofing serves Hallandale Beach with roofing expertise suited to its dense, coastal mix of properties.',
    neighborhoods: ['Golden Isles', 'Three Islands', 'Gulfstream Park area', 'oceanfront corridor'],
    propertyTypes: ['Oceanfront condominiums', 'High-rise buildings', 'Single-family homes', 'Commercial properties'],
    localNote:
      'Right on the coast, Hallandale Beach roofing contends with salt air and wind exposure. For both condo buildings and homes, materials and detailing chosen for coastal conditions make a meaningful difference.',
    nearby: ['hollywood-roofing-contractor', 'aventura-roofing-contractor', 'north-miami-roofing-contractor', 'miami-beach-roofing-contractor'],
  },
  {
    slug: 'hialeah-roofing-contractor',
    name: 'Hialeah',
    county: 'Miami-Dade County',
    title: 'Hialeah Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Hialeah, FL. Roof repair, replacement and inspection for Hialeah homes and commercial properties. Get a free estimate.',
    h1: 'Hialeah Roofing Contractor',
    intro:
      'Hialeah is one of Miami-Dade’s largest and most densely populated cities, with established residential neighborhoods alongside significant commercial and industrial areas. Pearl Roofing serves Hialeah’s homeowners and property owners across that full range.',
    neighborhoods: ['Hialeah Gardens area', 'Palm Springs', 'West Hialeah', 'Miami Lakes border'],
    propertyTypes: ['Single-family homes', 'Multi-unit residential', 'Commercial & industrial buildings', 'Flat & tile roofs'],
    localNote:
      'Hialeah’s dense mix of homes and commercial buildings means a wide range of roof types, from residential tile and shingle to flat commercial systems. We handle the full range with the right approach for each.',
    nearby: ['miami-roofing-contractor', 'north-miami-roofing-contractor', 'miami-beach-roofing-contractor', 'coral-gables-roofing-contractor'],
  },
  {
    slug: 'hollywood-roofing-contractor',
    name: 'Hollywood',
    county: 'Broward County',
    title: 'Hollywood Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Hollywood, FL. Roofing for beachside homes, historic bungalows, condos and commercial properties. Get a free estimate.',
    h1: 'Hollywood Roofing Contractor',
    intro:
      'Hollywood blends a historic downtown, charming older bungalows and a lively beachfront into one distinctive Broward city. Pearl Roofing serves Hollywood’s varied housing stock, from character homes to condos and commercial buildings.',
    neighborhoods: ['Hollywood Beach', 'Downtown Hollywood', 'Hollywood Lakes', 'Emerald Hills'],
    propertyTypes: ['Historic bungalows', 'Beachside condos', 'Single-family homes', 'Downtown commercial'],
    localNote:
      'Hollywood’s older homes and beachside properties each bring their own roofing considerations — from preserving the character of a historic bungalow to standing up to coastal exposure near the beach.',
    nearby: ['fort-lauderdale-roofing-contractor', 'hallandale-beach-roofing-contractor', 'pembroke-pines-roofing-contractor', 'miramar-roofing-contractor'],
  },
  {
    slug: 'kendall-roofing-contractor',
    name: 'Kendall',
    county: 'Miami-Dade County',
    title: 'Kendall Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Kendall, FL. Roof repair, replacement and inspection for Kendall’s many suburban homes and communities. Free estimate.',
    h1: 'Kendall Roofing Contractor',
    intro:
      'Kendall is one of Miami-Dade’s largest suburban areas, a sprawling expanse of single-family neighborhoods and planned communities west of the city. Pearl Roofing serves Kendall homeowners with dependable roofing across its many residential streets.',
    neighborhoods: ['Dadeland area', 'The Hammocks', 'Kendall Lakes', 'Pinecrest border'],
    propertyTypes: ['Single-family homes', 'Planned communities', 'Townhomes', 'HOA neighborhoods'],
    localNote:
      'Kendall’s vast stretches of suburban homes were built across different eras, which means a range of roof ages and types. An honest inspection is often the best first step to understand where a Kendall roof really stands.',
    nearby: ['miami-roofing-contractor', 'coral-gables-roofing-contractor', 'hialeah-roofing-contractor', 'north-miami-roofing-contractor'],
  },
  {
    slug: 'lauderhill-roofing-contractor',
    name: 'Lauderhill',
    county: 'Broward County',
    title: 'Lauderhill Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Lauderhill, FL. Roof repair, replacement and inspection for Lauderhill homes, condos and communities. Free estimate.',
    h1: 'Lauderhill Roofing Contractor',
    intro:
      'Lauderhill is an established central-Broward community with a mix of single-family homes, condominiums and townhome developments. Pearl Roofing serves Lauderhill with reliable roofing and clear, honest guidance.',
    neighborhoods: ['Inverrary', 'Lauderhill Mall area', 'Environ', 'Castle Gardens'],
    propertyTypes: ['Single-family homes', 'Condominiums', 'Townhomes', 'HOA communities'],
    localNote:
      'With a good deal of condominium and townhome housing, Lauderhill roofing often involves association considerations. We work with homeowners and communities to get roofing done properly and to standard.',
    nearby: ['sunrise-roofing-contractor', 'plantation-roofing-contractor', 'tamarac-roofing-contractor', 'margate-roofing-contractor'],
  },
  {
    slug: 'margate-roofing-contractor',
    name: 'Margate',
    county: 'Broward County',
    title: 'Margate Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Margate, FL. Roof repair, replacement and inspection for Margate homes and communities. Get a free estimate.',
    h1: 'Margate Roofing Contractor',
    intro:
      'Margate is a well-established Broward suburb with a friendly, residential character and a mix of single-family homes and condominium communities. Pearl Roofing helps Margate homeowners protect their properties with dependable roofing.',
    neighborhoods: ['Coral Gate', 'Holiday Springs', 'Oriole Gardens', 'Paradise Gardens'],
    propertyTypes: ['Single-family homes', 'Condominiums', '55+ communities', 'Townhomes'],
    localNote:
      'Many Margate homes and communities were built decades ago, so roofs here are often at the age where a thorough inspection pays off — catching wear before it becomes a leak.',
    nearby: ['coral-springs-roofing-contractor', 'tamarac-roofing-contractor', 'lauderhill-roofing-contractor', 'sunrise-roofing-contractor'],
  },
  {
    slug: 'miami-roofing-contractor',
    name: 'Miami',
    county: 'Miami-Dade County',
    title: 'Miami Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Miami, FL. Residential and commercial roof repair, replacement and inspection across Miami’s diverse neighborhoods. Free estimate.',
    h1: 'Miami Roofing Contractor',
    intro:
      'Miami is as varied as roofing gets — from Brickell’s commercial towers to the historic homes of Coconut Grove and the bungalows of the city’s older neighborhoods. Pearl Roofing serves Miami’s full diversity of homes and buildings with expertise across every roof type.',
    neighborhoods: ['Brickell', 'Coconut Grove', 'Little Havana', 'The Roads', 'Upper Eastside'],
    propertyTypes: ['Historic & modern homes', 'Commercial high-rises', 'Condos', 'Mixed-use buildings'],
    localNote:
      'Miami’s enormous variety means every roofing job is different — tile on a Grove estate, flat systems on a commercial building, shingle on a mid-century home. We bring the right approach to each rather than a template.',
    nearby: ['coral-gables-roofing-contractor', 'miami-beach-roofing-contractor', 'hialeah-roofing-contractor', 'north-miami-roofing-contractor'],
  },
  {
    slug: 'miami-beach-roofing-contractor',
    name: 'Miami Beach',
    county: 'Miami-Dade County',
    title: 'Miami Beach Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Miami Beach, FL. Roofing for oceanfront condos, Art Deco buildings and coastal homes. Get a free estimate.',
    h1: 'Miami Beach Roofing Contractor',
    intro:
      'Miami Beach is a barrier island of Art Deco landmarks, oceanfront condominium towers and coastal homes — a setting where salt air and sun are constant. Pearl Roofing serves Miami Beach with roofing expertise built for that demanding coastal environment.',
    neighborhoods: ['South Beach', 'Mid-Beach', 'North Beach', 'Art Deco district'],
    propertyTypes: ['Oceanfront condominiums', 'Historic Art Deco buildings', 'Coastal single-family homes', 'Commercial & hospitality'],
    localNote:
      'Directly on the ocean, Miami Beach is one of the most demanding roofing environments in the region — intense salt air, sun and wind. Flat roofs are common here, and correct waterproofing and coatings are especially important.',
    nearby: ['miami-roofing-contractor', 'north-miami-roofing-contractor', 'aventura-roofing-contractor', 'hialeah-roofing-contractor'],
  },
  {
    slug: 'miramar-roofing-contractor',
    name: 'Miramar',
    county: 'Broward County',
    title: 'Miramar Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Miramar, FL. Roof repair, replacement and inspection for Miramar’s homes and master-planned communities. Free estimate.',
    h1: 'Miramar Roofing Contractor',
    intro:
      'Miramar has grown into one of South Florida’s larger cities, stretching west with newer master-planned communities alongside its established eastern neighborhoods. Pearl Roofing serves Miramar homeowners across both its newer and older areas.',
    neighborhoods: ['Miramar Parkway corridor', 'Silver Lakes', 'Sunset Lakes', 'Riviera Isles'],
    propertyTypes: ['Single-family homes', 'Master-planned communities', 'Townhomes', 'HOA neighborhoods'],
    localNote:
      'Miramar’s western communities are relatively new, while its eastern neighborhoods are older — so roof ages vary widely across the city. That mix makes an honest, property-specific assessment especially valuable here.',
    nearby: ['pembroke-pines-roofing-contractor', 'hollywood-roofing-contractor', 'hialeah-roofing-contractor', 'davie-roofing-contractor'],
  },
  {
    slug: 'north-miami-roofing-contractor',
    name: 'North Miami',
    county: 'Miami-Dade County',
    title: 'North Miami Roofing Contractor | Pearl Roofing',
    description:
      'Pearl Roofing is based in North Miami, FL, serving local homes and businesses with roof repair, replacement and inspection. Get a free estimate.',
    h1: 'North Miami Roofing Contractor',
    homeBase: true,
    intro:
      'North Miami is home — it’s where Pearl Roofing is based. From the neighborhoods near Biscayne Bay to the established residential streets throughout the city, we know North Miami roofing firsthand and take real pride in serving our own community.',
    neighborhoods: ['Keystone Point', 'Sans Souci', 'Biscayne Bay area', 'North Miami Beach border'],
    propertyTypes: ['Single-family homes', 'Waterfront properties', 'Condos', 'Local commercial buildings'],
    localNote:
      'As a local company based right here, we know North Miami’s neighborhoods, its coastal exposure near the bay, and the roofing conditions that come with them. Being local means we’re close by when you need us.',
    nearby: ['miami-roofing-contractor', 'aventura-roofing-contractor', 'miami-beach-roofing-contractor', 'hialeah-roofing-contractor'],
  },
  {
    slug: 'pembroke-pines-roofing-contractor',
    name: 'Pembroke Pines',
    county: 'Broward County',
    title: 'Pembroke Pines Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Pembroke Pines, FL. Roof repair, replacement and inspection for homes and HOA communities. Get a free estimate.',
    h1: 'Pembroke Pines Roofing Contractor',
    intro:
      'Pembroke Pines is one of South Florida’s largest and most family-focused cities, defined by expansive master-planned communities and well-kept single-family neighborhoods. Pearl Roofing serves Pembroke Pines homeowners with roofing that meets community standards and lasts.',
    neighborhoods: ['Pembroke Falls', 'Chapel Trail', 'SilverLakes', 'Towngate'],
    propertyTypes: ['Single-family homes', 'Master-planned communities', 'HOA neighborhoods', 'Townhomes'],
    localNote:
      'With so much of Pembroke Pines governed by HOAs and community standards, roofing here often involves specific material and appearance requirements. We help homeowners meet those while making a sound long-term choice.',
    nearby: ['miramar-roofing-contractor', 'cooper-city-roofing-contractor', 'southwest-ranches-roofing-contractor', 'hollywood-roofing-contractor'],
  },
  {
    slug: 'plantation-roofing-contractor',
    name: 'Plantation',
    county: 'Broward County',
    title: 'Plantation Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Plantation, FL. Roof repair, replacement and inspection for Plantation’s established homes and businesses. Free estimate.',
    h1: 'Plantation Roofing Contractor',
    intro:
      'Plantation is a mature, green Broward city known for its tree-lined streets and established residential neighborhoods, alongside a solid commercial base. Pearl Roofing serves Plantation’s homes and businesses with roofing built to last.',
    neighborhoods: ['Plantation Acres', 'Jacaranda', 'Plantation Isles', 'Central Plantation'],
    propertyTypes: ['Established single-family homes', 'Larger-lot properties', 'Commercial buildings', 'HOA communities'],
    localNote:
      'Plantation’s mature neighborhoods mean many roofs have some age on them, and the city’s abundant tree cover can add debris and shade-related wear. Regular inspection helps stay ahead of both.',
    nearby: ['davie-roofing-contractor', 'sunrise-roofing-contractor', 'fort-lauderdale-roofing-contractor', 'lauderhill-roofing-contractor'],
  },
  {
    slug: 'southwest-ranches-roofing-contractor',
    name: 'Southwest Ranches',
    county: 'Broward County',
    title: 'Southwest Ranches Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Southwest Ranches, FL. Roofing for large estates, acreage properties and ranch-style homes. Get a free estimate.',
    h1: 'Southwest Ranches Roofing Contractor',
    intro:
      'Southwest Ranches is unlike its neighbors — a deliberately rural, low-density town of large estates, acreage lots and an equestrian way of life. Pearl Roofing serves these substantial properties with roofing suited to their scale and style.',
    neighborhoods: ['Sunshine Ranches', 'Green Meadows', 'Rolling Oaks', 'Landmark Ranch Estates'],
    propertyTypes: ['Large estates', 'Acreage & ranch properties', 'Custom homes', 'Equestrian properties'],
    localNote:
      'The larger estate homes of Southwest Ranches often mean bigger, more complex roofs and a wider range of premium materials. These roofs reward careful, individualized assessment over any cookie-cutter approach.',
    nearby: ['davie-roofing-contractor', 'cooper-city-roofing-contractor', 'pembroke-pines-roofing-contractor', 'weston-roofing-contractor'],
  },
  {
    slug: 'sunrise-roofing-contractor',
    name: 'Sunrise',
    county: 'Broward County',
    title: 'Sunrise Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Sunrise, FL. Roof repair, replacement and inspection for Sunrise homes and communities. Get a free estimate.',
    h1: 'Sunrise Roofing Contractor',
    intro:
      'Sunrise is a busy central-Broward city, well known for Sawgrass Mills and a broad mix of residential neighborhoods and commercial activity. Pearl Roofing serves Sunrise homeowners and property owners across that variety.',
    neighborhoods: ['Sawgrass area', 'Sunrise Lakes', 'Welleby', 'Sunrise Golf Village'],
    propertyTypes: ['Single-family homes', 'Condominiums', '55+ communities', 'Commercial properties'],
    localNote:
      'Sunrise’s mix of housing includes a lot of condominium and 55+ community housing alongside single-family homes, so roofing here spans association projects and individual homes alike. We handle both with the right approach.',
    nearby: ['plantation-roofing-contractor', 'lauderhill-roofing-contractor', 'tamarac-roofing-contractor', 'weston-roofing-contractor'],
  },
  {
    slug: 'tamarac-roofing-contractor',
    name: 'Tamarac',
    county: 'Broward County',
    title: 'Tamarac Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Tamarac, FL. Roof repair, replacement and inspection for Tamarac homes, condos and 55+ communities. Free estimate.',
    h1: 'Tamarac Roofing Contractor',
    intro:
      'Tamarac is an established Broward community with a strong presence of single-family homes, condominiums and active 55+ neighborhoods. Pearl Roofing serves Tamarac with dependable roofing and straightforward, honest guidance.',
    neighborhoods: ['Kings Point', 'Woodmont', 'Mainlands', 'Sabal Palm area'],
    propertyTypes: ['Single-family homes', 'Condominiums', '55+ communities', 'HOA neighborhoods'],
    localNote:
      'Tamarac’s many established and 55+ communities mean a lot of roofs that have been in place for years. A thorough inspection is often the smartest first step to plan ahead and avoid surprises.',
    nearby: ['margate-roofing-contractor', 'sunrise-roofing-contractor', 'lauderhill-roofing-contractor', 'coral-springs-roofing-contractor'],
  },
  {
    slug: 'weston-roofing-contractor',
    name: 'Weston',
    county: 'Broward County',
    title: 'Weston Roofing Contractor | Pearl Roofing',
    description:
      'Trusted roofing contractor serving Weston, FL. Premium roof repair, replacement and inspection for Weston’s master-planned communities. Free estimate.',
    h1: 'Weston Roofing Contractor',
    intro:
      'Weston is one of South Florida’s most polished master-planned cities, known for its manicured communities, tile-roofed homes and high standards. Pearl Roofing serves Weston with the level of care and quality these homes call for.',
    neighborhoods: ['Weston Hills', 'Savanna', 'The Ridges', 'Windmill Ranch Estates'],
    propertyTypes: ['Master-planned communities', 'Tile-roofed homes', 'Upscale single-family homes', 'HOA neighborhoods'],
    localNote:
      'Weston’s HOA communities set high standards, and tile roofing is common on its homes. Getting tile right — and meeting community appearance requirements — is central to roofing done well in Weston.',
    nearby: ['southwest-ranches-roofing-contractor', 'pembroke-pines-roofing-contractor', 'sunrise-roofing-contractor', 'davie-roofing-contractor'],
  },
];

/** Resolve the canonical path for a service-area page. */
export function areaPath(area: ServiceArea): string {
  return area.pathOverride ?? `/service-areas/${area.slug}/`;
}

export const areaMap: Record<string, ServiceArea> = Object.fromEntries(
  serviceAreas.map((a) => [a.slug, a]),
);
