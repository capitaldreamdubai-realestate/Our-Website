const u = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=85`

export type Article = {
  id: string
  slug: string
  title: string
  dateLabel: string
  author: string
  image: string
  alt: string
  excerpt: string
}

/**
 * Source of truth for the journal. The live `articles` table is synced from
 * this file (see scripts/articles-to-sql.ts), so keep copy Dubai/UAE-specific.
 * Order: first two render as featured (wide row); remainder as three-up.
 */
export const articles: Article[] = [
  {
    id: "off-plan-unit-smaller-than-contract-dubai",
    slug: 'off-plan-unit-smaller-than-contract-dubai',
    title: "Off-plan home smaller than the contract in Dubai: the 5% rule and what to do",
    dateLabel: "2 Jan 2027",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-unit-size-measuring.jpg",
    alt: "A woman holds a small laser measuring device against the wall of an empty, newly plastered apartment while a man beside her holds a sheet of paper, with a hazy skyline through the window",
    excerpt: "If your new Dubai home is delivered smaller than your SPA says, compensation depends on one figure: 5% of the net area. This guide shows which sizes to compare, how to do the sum and how to raise it, with a worked AED example."
  },
  {
    id: "off-plan-expression-of-interest-eoi-dubai",
    slug: 'off-plan-expression-of-interest-eoi-dubai',
    title: "Paying an EOI for a Dubai off-plan launch: refunds, escrow and what you are signing",
    dateLabel: "1 Jan 2027",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-eoi-form-couple.jpg",
    alt: "A woman and a man sit at a pale wood table in a quiet lounge reading a cream form, his pen held above it, with a white model of an apartment block in front of them",
    excerpt: "An expression of interest puts you in the queue for a launch, not on the title. This guide covers where the money should go, which refund terms to get in writing and what happens if you change your mind, with a worked AED example."
  },
  {
    id: "off-plan-property-residence-visa-dubai",
    slug: 'off-plan-property-residence-visa-dubai',
    title: "Can an off-plan home get you a Dubai residence visa? What to expect before and after handover",
    dateLabel: "31 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/property-investor-visa-finished-home.jpg",
    alt: "A couple stand in a bright, newly finished apartment holding a navy folder and looking out of tall windows at a hazy city skyline",
    excerpt: "Dubai’s new online service makes property visas quicker to apply for, but the home usually has to be finished first. This guide covers the property-owner permit, the Golden Visa, joint ownership, costs and renewal, with a worked AED example."
  },
  {
    id: "gift-off-plan-property-dubai",
    slug: 'gift-off-plan-property-dubai',
    title: "Can you gift an off-plan property in Dubai? Fees, family rules and the payment plan",
    dateLabel: "31 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-gift-family-model.jpg",
    alt: "A mother and her adult daughter sit at a pale wood table in a bright apartment, looking at a white scale model of an apartment block",
    excerpt: "You can give an off-plan home to a spouse, child or parent before it is finished. This guide covers who qualifies, what the Dubai Land Department charges, what to ask the developer and who pays the remaining instalments, with a worked AED example."
  },
  {
    id: "off-plan-agent-commission-dubai",
    slug: 'off-plan-agent-commission-dubai',
    title: "Agent commission on off-plan property in Dubai: who pays, and when you might",
    dateLabel: "29 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-agent-commission-meeting.jpg",
    alt: "A property adviser and a couple sit at a round oak table in a sunlit office, talking across a white scale model of an apartment block",
    excerpt: "On a new launch the developer normally pays the agent. This guide explains the Dubai rule behind that, the paperwork that can leave a buyer owing a fee, how resales differ and what to ask before you sign, with a worked AED example."
  },
  {
    id: "dubai-off-plan-escrow-law",
    slug: 'dubai-off-plan-escrow-law',
    title: "Dubai’s off-plan escrow law: where your money goes and when the developer gets it",
    dateLabel: "28 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/dubai-off-plan-escrow-construction-site.jpg",
    alt: "A site engineer in a white helmet and high-visibility vest looks up at a half-built concrete apartment block with scaffolding and a crane in soft evening light",
    excerpt: "Law No. 8 of 2007 ring-fences what you pay for an off-plan home. This guide explains what goes into the escrow account, what the developer can take out and when, what is held back for defects, and what escrow does not protect, with a worked AED example."
  },
  {
    id: "dubai-first-time-home-buyer-programme",
    slug: 'dubai-first-time-home-buyer-programme',
    title: "Dubai’s First-Time Home Buyer Programme: who qualifies and what it really saves",
    dateLabel: "27 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/dubai-first-home-buyers-hero.jpg",
    alt: "A couple seen from behind in an empty new apartment with packing boxes, looking out of the window at low-rise homes and palm trees",
    excerpt: "The programme is free to join, but it is not a grant or a fee waiver. This guide covers who qualifies, how the QR code works, the off-plan mortgage limit and how to test an offer with a worked AED example."
  },
  {
    id: "dubai-service-charges-new-buildings",
    slug: 'dubai-service-charges-new-buildings',
    title: "Service charges on new buildings in Dubai: who sets them, when they start and what to budget",
    dateLabel: "26 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/dubai-service-charges-hero.jpg",
    alt: "A maintenance worker skims leaves from the shared pool in the planted courtyard of a pale stone mid-rise apartment building",
    excerpt: "A new building has no service charge history. This guide explains what the charge covers, how RERA approves it, when an off-plan buyer starts paying and how to estimate the bill, with a worked AED example."
  },
  {
    id: "oqood-registration-dubai-off-plan",
    slug: 'oqood-registration-dubai-off-plan',
    title: "Oqood registration in Dubai: what it is, what it costs and how to check yours",
    dateLabel: "25 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/oqood-registration-hero.jpg",
    alt: "A mid-rise apartment building under construction with scaffolding, safety netting and a tower crane, seen across a fenced sandy site in early morning light",
    excerpt: "Oqood puts your off-plan purchase on the Dubai Land Department’s interim register. This guide covers who files it, the 90-day deadline, the DLD fees with a worked AED example, how to check your certificate and how it becomes a title deed."
  },
  {
    id: "can-foreigners-buy-property-dubai-freehold",
    slug: 'can-foreigners-buy-property-dubai-freehold',
    title: "Can foreigners buy property in Dubai? Freehold areas, leases and off-plan rules",
    dateLabel: "24 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/foreign-buyer-dubai-freehold-hero.jpg",
    alt: "A traveller’s suitcase and passport wallet on the floor of a bright, empty apartment with floor-to-ceiling windows and a hazy coastal city skyline beyond",
    excerpt: "Foreigners can buy in Dubai without a visa, but only in designated areas and not always freehold. What the law allows, how freehold differs from a 99-year lease and from a free zone, and a worked AED example of the registration fee."
  },
  {
    id: "off-plan-handover-delay-dubai",
    slug: 'off-plan-handover-delay-dubai',
    title: "Off-plan handover delayed in Dubai: your rights, refunds and next steps",
    dateLabel: "24 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-handover-delay-hero.jpg",
    alt: "A half-built concrete residential tower with an idle tower crane and site hoarding beside an empty road, under a pale evening sky",
    excerpt: "Why a late handover is not an automatic refund, how to tell a slow project from a stalled or cancelled one, and what you can do at each stage. Includes a worked AED example of what a nine-month delay costs."
  },
  {
    id: "off-plan-handover-snagging-dubai",
    slug: 'off-plan-handover-snagging-dubai',
    title: "Off-plan handover in Dubai: snagging, defects and the warranty clock",
    dateLabel: "24 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-handover-empty-apartment.jpg",
    alt: "An empty, newly finished high-rise apartment living room with pale stone floor tiles, white walls and floor-to-ceiling windows looking out over a hazy city skyline in soft afternoon light",
    excerpt: "What happens between the completion notice and your title deed, what to test when you snag the unit, and how long the developer must fix defects under Dubai law. Includes a worked AED example of what falls due at handover."
  },
  {
    id: "check-off-plan-project-dubai",
    slug: 'check-off-plan-project-dubai',
    title: "How to check an off-plan project in Dubai before you pay a deposit",
    dateLabel: "24 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-project-checks-hero.jpg",
    alt: "A residential tower under construction with a tower crane, rising above a low-rise neighbourhood of sand-coloured villas in warm evening light",
    excerpt: "Five checks to run on any Dubai off-plan project before you pay: DLD project status, the escrow account, the developer, the advert and broker, and how much you will have paid against how much is built. Includes a worked AED example."
  },
  {
    id: "off-plan-rental-yield-dubai",
    slug: 'off-plan-rental-yield-dubai',
    title: "Rental yield on Dubai off-plan property: how to work out gross and net",
    dateLabel: "24 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-rental-yield-hero.jpg",
    alt: "An empty, newly finished apartment living room with floor-to-ceiling windows looking out over a city of mid-rise towers in warm evening light",
    excerpt: "How to calculate gross and net rental yield on a Dubai off-plan unit: what goes on the cost side, what comes off the rent, why handover timing matters, with a worked AED 1.5 million example."
  },
  {
    id: "off-plan-mortgage-dubai",
    slug: 'off-plan-mortgage-dubai',
    title: "Off-plan mortgages in Dubai: the 50% limit, handover finance and what banks check",
    dateLabel: "24 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-mortgage-hero.jpg",
    alt: "A residential tower nearing completion with a crane and scaffolding on its upper floors, seen from a quiet landscaped street in soft morning light",
    excerpt: "How mortgages work on Dubai off-plan property: the Central Bank’s 50% cap, borrowing at handover instead, the affordability test and fees, with a worked AED 1.6 million example."
  },
  {
    id: "off-plan-vs-ready-property-dubai",
    slug: 'off-plan-vs-ready-property-dubai',
    title: "Off-plan vs ready property in Dubai: cash, finance, income and risk compared",
    dateLabel: "24 Dec 2026",
    author: "Capital Dreams",
    image: "/images/articles/off-plan-vs-ready-hero.jpg",
    alt: "A finished residential building with planted balconies beside a similar building still under construction with a crane, in warm evening light",
    excerpt: "Off-plan or ready? How the two compare on cash before the keys, mortgage limits, rental income, risk and the Golden Visa, with a worked AED 1.5 million example."
  },
  {
    id: 'dubai-off-plan-payment-plans-explained',
    slug: 'dubai-off-plan-payment-plans-explained',
    title: 'Dubai off-plan payment plans explained: 60/40, monthly and post-handover',
    dateLabel: '14 Dec 2026',
    author: 'Capital Dreams',
    image: '/images/articles/off-plan-payment-plans-hero.jpg',
    alt: 'Residential tower under construction in Dubai with cranes and the Burj Khalifa on the skyline',
    excerpt:
      'How Dubai developers structure off-plan payment plans, what you pay at booking, a worked AED example, where your instalments go and how to compare two plans.',
  },
  {
    id: 'selling-off-plan-property-before-handover-dubai',
    slug: 'selling-off-plan-property-before-handover-dubai',
    title: 'Selling off-plan property in Dubai before handover: rules, costs and timing',
    dateLabel: '14 Dec 2026',
    author: 'Capital Dreams',
    image: '/images/articles/off-plan-resale-handover-hero.jpg',
    alt: 'A completed Dubai apartment building lit at dusk beside a construction site with a crane',
    excerpt:
      'When a developer lets you resell an off-plan unit, how the NOC and Oqood transfer work, who pays which fees, and a worked example of your real return.',
  },
  {
    id: 'dubai-property-buying-costs',
    slug: 'dubai-property-buying-costs',
    title: 'Buying property in Dubai: what it really costs beyond the price',
    dateLabel: '2 Nov 2026',
    author: 'Capital Dreams',
    image: u('photo-1512453979798-5ea266f8880c', 1600, 1000),
    alt: 'Sheikh Zayed Road and the Burj Khalifa at sunset, Dubai',
    excerpt:
      'The 4% DLD transfer fee, agency commission, mortgage charges and service charges: a line-by-line budget for buying a ready home in Dubai.',
  },
  {
    id: 'dubai-off-plan-buying-guide',
    slug: 'dubai-off-plan-buying-guide',
    title: 'Buying off-plan in Dubai: payment plans, escrow and handover',
    dateLabel: '2 Nov 2026',
    author: 'Capital Dreams',
    image: u('photo-1526495124232-a04e1849168c', 1600, 1000),
    alt: 'Dubai towers along Sheikh Zayed Road at dusk',
    excerpt:
      'How off-plan purchases work in Dubai, where your instalments go, what Oqood registration means, and the checks to run before you sign an SPA.',
  },
  {
    id: 'renting-in-dubai-guide',
    slug: 'renting-in-dubai-guide',
    title: 'Renting in Dubai: Ejari, deposits and rent increases explained',
    dateLabel: '2 Nov 2026',
    author: 'Capital Dreams',
    image: u('photo-1580674684081-7617fbf3d745', 1200, 750),
    alt: 'Downtown Dubai apartment towers beside the Burj Khalifa',
    excerpt:
      'Upfront costs, Ejari registration, how the DLD rental index caps increases, and the notice rules that protect tenants and landlords.',
  },
  {
    id: 'uae-golden-visa-through-property',
    slug: 'uae-golden-visa-through-property',
    title: 'The UAE Golden Visa through property: what qualifies',
    dateLabel: '2 Nov 2026',
    author: 'Capital Dreams',
    image: u('photo-1518684079-3c830dcef090', 1200, 750),
    alt: 'Aerial view of the Dubai coastline and Burj Al Arab',
    excerpt:
      'The AED 2 million threshold, mortgaged and off-plan property, family sponsorship, and the documents to prepare for a 10-year residence visa.',
  },
  {
    id: 'living-in-meydan-guide',
    slug: 'living-in-meydan-guide',
    title: 'Living in Meydan: a neighbourhood guide for buyers and tenants',
    dateLabel: '2 Nov 2026',
    author: 'Capital Dreams',
    image: u('photo-1582672060674-bc2bd808a8b5', 1200, 750),
    alt: 'Burj Khalifa framed by palm trees, a short drive from Meydan',
    excerpt:
      'Where Meydan sits in MBR City, the communities around it, commute times to Downtown and the airport, and who the area suits.',
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}
