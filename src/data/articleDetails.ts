import { getArticleBySlug, type Article } from './articles'

export type ArticleTocEntry =
  | { id: string; label: string }
  | {
      id: string
      label: string
      subItems: { id: string; label: string }[]
    }

export type ArticleFaq = { question: string; answer: string }

export type ArticleBodySection = {
  id: string
  heading: string
  paragraphs: string[]
  /** Visible Q&A block for this section; also emitted as FAQPage JSON-LD. */
  faqs?: ArticleFaq[]
}

export type ArticleDetailModel = Article & {
  dateLong: string
  lastUpdated: string
  toc: ArticleTocEntry[]
  sections: ArticleBodySection[]
}

const detailsBySlug: Record<
  string,
  {
    dateLong: string
    lastUpdated: string
    toc: ArticleTocEntry[]
    sections: ArticleBodySection[]
  }
> = {
  'dubai-property-buying-costs': {
    dateLong: '2 November 2026',
    lastUpdated: '2 November 2026',
    toc: [
      { id: 'short-answer', label: 'The short answer' },
      { id: 'dld-fee', label: 'Dubai Land Department fees' },
      { id: 'agency', label: 'Agency commission' },
      { id: 'mortgage', label: 'If you are using a mortgage' },
      { id: 'noc-service', label: 'Developer NOC and service charges' },
      { id: 'example', label: 'Worked example: AED 2 million apartment' },
      { id: 'next', label: 'Before you make an offer' },
    ],
    sections: [
      {
        id: 'short-answer',
        heading: 'The short answer',
        paragraphs: [
          'For a cash purchase of a ready home in Dubai, budget roughly 6–7% on top of the agreed price. With a mortgage, add a little over 1% of the loan amount on top of that. The single largest cost is the Dubai Land Department (DLD) transfer fee, and none of these costs can be added to a mortgage, so they must be paid in cash.',
        ],
      },
      {
        id: 'dld-fee',
        heading: 'Dubai Land Department fees',
        paragraphs: [
          'The DLD transfer fee is 4% of the purchase price. By market convention the buyer pays it, although who pays is ultimately set out in the sale contract (Form F). The transfer itself is processed at a Registration Trustee office, which charges a fixed service fee plus VAT; the fee is higher for properties above AED 500,000. A small title deed issuance fee is added on the day.',
          '<p>Fees are set by the DLD and do change. Check the current schedule on the <a href="https://dubailand.gov.ae/en/" target="_blank" rel="noopener noreferrer">Dubai Land Department website</a> before you budget, or see our <a href="/faq">buying FAQ</a> for the questions clients ask most.</p>',
        ],
      },
      {
        id: 'agency',
        heading: 'Agency commission',
        paragraphs: [
          'Agency commission on resale property in Dubai is typically 2% of the purchase price, plus 5% VAT on the commission. It is usually paid on the day of transfer. When you buy off-plan directly from a developer, the developer normally pays the agent, so the buyer does not.',
        ],
      },
      {
        id: 'mortgage',
        heading: 'If you are using a mortgage',
        paragraphs: [
          'Mortgage registration with the DLD costs 0.25% of the loan amount plus an admin fee. Banks also charge an arrangement fee (often up to 1% of the loan) and a valuation fee, usually a few thousand dirhams.',
          'UAE Central Bank rules set the minimum deposit. For an expatriate buying a first home worth up to AED 5 million, the minimum down payment is 20%; above AED 5 million it rises. Non-resident buyers are usually asked for a larger deposit by the lender. Get a pre-approval before you view seriously, so you know your real budget.',
        ],
      },
      {
        id: 'noc-service',
        heading: 'Developer NOC and service charges',
        paragraphs: [
          'Before transfer, the seller must obtain a No Objection Certificate (NOC) from the master developer confirming that service charges are paid up. The developer charges a fee for it, and who pays is agreed in the contract.',
          'After you buy, you pay annual service charges to the owners association, calculated per square foot. Rates for each building are registered with the DLD. Ask for the latest service charge invoice before you make an offer: in some towers it changes the net yield more than the price does.',
        ],
      },
      {
        id: 'example',
        heading: 'Worked example: AED 2 million apartment',
        paragraphs: [
          '<p>An illustrative cash purchase of a ready apartment at AED 2,000,000:</p><ul><li>DLD transfer fee (4%): AED 80,000</li><li>Agency commission (2% + 5% VAT): AED 42,000</li><li>Registration Trustee fee: about AED 4,200 including VAT</li><li>Title deed issuance and DLD admin fees: a few hundred dirhams</li></ul><p>That comes to roughly AED 126,500, or about 6.3% of the price, before any developer NOC fee. With a mortgage, add 0.25% of the loan for registration plus the bank’s own fees.</p>',
        ],
      },
      {
        id: 'next',
        heading: 'Before you make an offer',
        paragraphs: [
          '<p>Ask for the title deed, the Trakheesi permit number on the advert, the latest service charge invoice and the tenancy status if the property is let. Then compare the asking price with recent DLD transactions in the same building. Browse <a href="/for-sale">properties for sale in Dubai</a>, or <a href="/contact-us">speak to our team in Meydan</a> for a full cost sheet on a specific property.</p>',
        ],
      },
    ],
  },
  'dubai-off-plan-buying-guide': {
    dateLong: '2 November 2026',
    lastUpdated: '2 January 2027',
    toc: [
      { id: 'how-it-works', label: 'How off-plan works in Dubai' },
      { id: 'escrow', label: 'Where your money goes: escrow' },
      { id: 'oqood', label: 'Oqood registration and the DLD fee' },
      { id: 'payment-plans', label: 'Reading a payment plan' },
      { id: 'mortgage', label: 'Financing off-plan' },
      { id: 'checks', label: 'Checks before you sign the SPA' },
      { id: 'handover', label: 'Handover and snagging' },
      { id: 'more-guides', label: 'More off-plan guides' },
    ],
    sections: [
      {
        id: 'how-it-works',
        heading: 'How off-plan works in Dubai',
        paragraphs: [
          'Buying off-plan means buying from a developer before the building is finished. You pay a booking deposit, sign a Sale and Purchase Agreement (SPA), and then pay instalments during construction, with the balance due at handover or, on post-handover plans, spread over the years after you get the keys.',
        ],
      },
      {
        id: 'escrow',
        heading: 'Where your money goes: escrow',
        paragraphs: [
          'Dubai law (Law No. 8 of 2007) requires off-plan projects to be registered with the Real Estate Regulatory Agency (RERA) and buyer payments to go into a project escrow account. The developer can only draw from that account as construction progresses.',
          'In practice: pay only into the escrow account named in your SPA, never into an agent’s or an individual’s account. You can check a project’s registration and completion status through the Dubai Land Department’s Dubai REST app.',
        ],
      },
      {
        id: 'oqood',
        heading: 'Oqood registration and the DLD fee',
        paragraphs: [
          'Off-plan sales are registered on the DLD’s interim register, known as Oqood. The 4% DLD fee applies to off-plan purchases too and is normally paid at registration, early in the process. Some launches advertise a full or partial DLD fee waiver; read the SPA to see exactly what the developer covers.',
        ],
      },
      {
        id: 'payment-plans',
        heading: 'Reading a payment plan',
        paragraphs: [
          'Plans are usually described as a split, such as 60/40 (60% during construction, 40% at handover) or 50/50 with a post-handover period. Compare plans on total price and on when the large payments fall, not on the headline down payment. A low entry deposit with a large handover payment needs either cash or a mortgage ready on that date.',
          '<p>For a worked AED example and a checklist for comparing two plans, read <a href="/articles/dubai-off-plan-payment-plans-explained">Dubai off-plan payment plans explained</a>. If you may want to exit before completion, see <a href="/articles/selling-off-plan-property-before-handover-dubai">selling off-plan before handover</a>.</p>',
        ],
      },
      {
        id: 'mortgage',
        heading: 'Financing off-plan',
        paragraphs: [
          'Most UAE banks will not lend on an off-plan unit until it is close to completion, and Central Bank rules cap lending on off-plan property at 50% of its value. Plan to fund construction instalments in cash, and speak to a mortgage adviser well before the handover payment is due.',
        ],
      },
      {
        id: 'checks',
        heading: 'Checks before you sign the SPA',
        paragraphs: [
          '<ul><li><strong>Developer record:</strong> look at how the developer’s previous projects were delivered and how they are holding value. Our <a href="/developers">Dubai developer profiles</a> list current inventory by developer.</li><li><strong>Completion date and delay terms:</strong> what the SPA says happens if handover is late.</li><li><strong>Resale rules:</strong> many SPAs require a minimum percentage paid before you can sell before completion.</li><li><strong>Service charge estimate:</strong> ask for it now, so your rental yield maths is realistic.</li><li><strong>Specification:</strong> make sure finishes, appliances and parking are listed in the SPA, not just the brochure.</li></ul>',
        ],
      },
      {
        id: 'handover',
        heading: 'Handover and snagging',
        paragraphs: [
          '<p>Before handover, inspect the unit and list defects (snagging) for the developer to fix. Once the final payment is made, the Oqood registration is converted into a title deed. To compare current launches and their payment plans, browse <a href="/offplan">off-plan projects in Dubai</a> or <a href="/contact-us">ask our team</a> for the SPA and payment schedule of a specific project.</p>',
        ],
      },
      {
        id: 'more-guides',
        heading: 'More off-plan guides',
        paragraphs: [
          '<ul><li><a href="/articles/off-plan-vs-ready-property-dubai">Off-plan vs ready property in Dubai: cash, finance, income and risk compared</a></li><li><a href="/articles/off-plan-mortgage-dubai">Off-plan mortgages in Dubai: the 50% limit, handover finance and what banks check</a></li><li><a href="/articles/off-plan-rental-yield-dubai">Rental yield on Dubai off-plan property: how to work out gross and net</a></li><li><a href="/articles/check-off-plan-project-dubai">How to check an off-plan project in Dubai before you pay a deposit</a></li><li><a href="/articles/off-plan-handover-snagging-dubai">Off-plan handover in Dubai: snagging, defects and the warranty clock</a></li><li><a href="/articles/off-plan-handover-delay-dubai">Off-plan handover delayed in Dubai: your rights, refunds and next steps</a></li><li><a href="/articles/can-foreigners-buy-property-dubai-freehold">Can foreigners buy property in Dubai? Freehold areas, leases and off-plan rules</a></li><li><a href="/articles/oqood-registration-dubai-off-plan">Oqood registration in Dubai: what it is, what it costs and how to check yours</a></li><li><a href="/articles/dubai-service-charges-new-buildings">Service charges on new buildings in Dubai: who sets them, when they start and what to budget</a></li><li><a href="/articles/dubai-first-time-home-buyer-programme">Dubai’s First-Time Home Buyer Programme: who qualifies and what it really saves</a></li><li><a href="/articles/dubai-off-plan-escrow-law">Dubai’s off-plan escrow law: where your money goes and when the developer gets it</a></li><li><a href="/articles/off-plan-agent-commission-dubai">Agent commission on off-plan property in Dubai: who pays, and when you might</a></li><li><a href="/articles/gift-off-plan-property-dubai">Can you gift an off-plan property in Dubai? Fees, family rules and the payment plan</a></li><li><a href="/articles/off-plan-property-residence-visa-dubai">Can an off-plan home get you a Dubai residence visa? What to expect before and after handover</a></li><li><a href="/articles/off-plan-expression-of-interest-eoi-dubai">Paying an EOI for a Dubai off-plan launch: refunds, escrow and what you are signing</a></li><li><a href="/articles/off-plan-unit-smaller-than-contract-dubai">Off-plan home smaller than the contract in Dubai: the 5% rule and what to do</a></li></ul>',
        ],
      },
    ],
  },
  'renting-in-dubai-guide': {
    dateLong: '2 November 2026',
    lastUpdated: '2 November 2026',
    toc: [
      { id: 'costs', label: 'What you pay upfront' },
      { id: 'checks', label: 'Checks before you pay anything' },
      { id: 'ejari', label: 'Ejari registration' },
      { id: 'increases', label: 'How rent increases work' },
      { id: 'notice', label: 'Notice periods and eviction' },
      { id: 'next', label: 'Finding the right home' },
    ],
    sections: [
      {
        id: 'costs',
        heading: 'What you pay upfront',
        paragraphs: [
          '<ul><li><strong>Rent:</strong> quoted per year and usually paid in one to four cheques. Fewer cheques can help you negotiate a lower rent.</li><li><strong>Security deposit:</strong> commonly 5% of annual rent for unfurnished homes and 10% for furnished, refundable at the end of the tenancy.</li><li><strong>Agency fee:</strong> typically 5% of annual rent plus VAT.</li><li><strong>Ejari registration:</strong> a small fee to register the contract.</li><li><strong>DEWA deposit:</strong> a refundable deposit to connect water and electricity, higher for villas than for apartments.</li></ul>',
        ],
      },
      {
        id: 'checks',
        heading: 'Checks before you pay anything',
        paragraphs: [
          'Ask to see the landlord’s title deed and passport (or a valid power of attorney if someone else is signing). Check that the advert carries a Trakheesi permit number and that your agent holds a RERA broker card. Use the standard Dubai unified tenancy contract and write any agreed extras, such as maintenance or furniture, into the addendum.',
        ],
      },
      {
        id: 'ejari',
        heading: 'Ejari registration',
        paragraphs: [
          'Every tenancy contract in Dubai must be registered with Ejari, the DLD’s tenancy registration system. You need it to connect DEWA, to sponsor family members’ residence visas and to bring any case to the Rental Dispute Centre. Make sure it is done within the first days of the tenancy.',
        ],
      },
      {
        id: 'increases',
        heading: 'How rent increases work',
        paragraphs: [
          'Rent increases at renewal are capped by Decree No. 43 of 2013 and measured against the DLD rental index for comparable homes in the same area. If your rent is already close to the index average, the landlord cannot increase it; the further below the average it is, the larger the permitted increase, in bands of 5% up to a maximum of 20%.',
          'Use the official DLD rental index calculator with your area, property type and current rent to see the exact figure before you negotiate a renewal.',
        ],
      },
      {
        id: 'notice',
        heading: 'Notice periods and eviction',
        paragraphs: [
          'Either party who wants to change the terms of the contract at renewal, including the rent, must give at least 90 days’ written notice before it expires. A landlord who wants the property back at the end of a tenancy, for example to sell it or move in, must give 12 months’ notice through a notary public or registered mail, and only for the reasons the law allows. Disputes go to the Rental Dispute Centre.',
        ],
      },
      {
        id: 'next',
        heading: 'Finding the right home',
        paragraphs: [
          '<p>Browse <a href="/for-rent">properties for rent in Dubai</a>, read our <a href="/faq">FAQ on renting and visas</a>, or <a href="/contact-us">tell us what you need</a> and we will shortlist homes that fit your budget and commute.</p>',
        ],
      },
    ],
  },
  'uae-golden-visa-through-property': {
    dateLong: '2 November 2026',
    lastUpdated: '2 November 2026',
    toc: [
      { id: 'what', label: 'What the Golden Visa gives you' },
      { id: 'threshold', label: 'The AED 2 million threshold' },
      { id: 'mortgage-offplan', label: 'Mortgaged and off-plan property' },
      { id: 'family', label: 'Sponsoring your family' },
      { id: 'documents', label: 'Documents to prepare' },
      { id: 'choosing', label: 'Choosing the property' },
    ],
    sections: [
      {
        id: 'what',
        heading: 'What the Golden Visa gives you',
        paragraphs: [
          'The UAE Golden Visa is a 10-year, renewable residence visa. Property investors qualify through real estate they own in the UAE, and the visa stays valid while you spend long periods outside the country, unlike a standard residence visa.',
        ],
      },
      {
        id: 'threshold',
        heading: 'The AED 2 million threshold',
        paragraphs: [
          'To qualify as a property investor, the property you own must be worth at least AED 2 million. This can be a single property or a portfolio adding up to that value. If you own jointly, the value of your own share is what counts, so check how ownership is recorded on the title deed before you rely on it.',
        ],
      },
      {
        id: 'mortgage-offplan',
        heading: 'Mortgaged and off-plan property',
        paragraphs: [
          'Mortgaged property can qualify; the bank will need to issue a letter supporting the application. Off-plan property bought from approved developers can also qualify in Dubai. The rules for both have changed several times, so confirm the current criteria with the Dubai Land Department before you buy specifically to meet them.',
        ],
      },
      {
        id: 'family',
        heading: 'Sponsoring your family',
        paragraphs: [
          'Golden Visa holders can sponsor their spouse and children, and in many cases domestic staff. Each family member needs their own application, medical test and Emirates ID.',
        ],
      },
      {
        id: 'documents',
        heading: 'Documents to prepare',
        paragraphs: [
          'Expect to need your title deed (or the Oqood certificate for off-plan), a property valuation where required, your passport and photo, health insurance and a medical fitness test inside the UAE. Applications run through the DLD and the immigration authorities, and fees and checklists change, so use the official channel’s current list.',
        ],
      },
      {
        id: 'choosing',
        heading: 'Choosing the property',
        paragraphs: [
          '<p>Buy the property for its own merits first: location, service charges, rental demand and resale liquidity. A home that only makes sense because it crosses AED 2 million is a weak investment. Browse <a href="/for-sale">Dubai properties for sale</a> and <a href="/offplan">off-plan projects</a>, or <a href="/contact-us">ask us</a> which options meet the threshold in your preferred area.</p>',
        ],
      },
    ],
  },
  'living-in-meydan-guide': {
    dateLong: '2 November 2026',
    lastUpdated: '2 November 2026',
    toc: [
      { id: 'where', label: 'Where Meydan is' },
      { id: 'communities', label: 'Communities around Meydan' },
      { id: 'commute', label: 'Getting around' },
      { id: 'lifestyle', label: 'Everyday life' },
      { id: 'suits', label: 'Who Meydan suits' },
    ],
    sections: [
      {
        id: 'where',
        heading: 'Where Meydan is',
        paragraphs: [
          'Meydan sits inside Mohammed Bin Rashid Al Maktoum City (MBR City), between Al Khail Road and Ras Al Khor Road, just south-east of Downtown Dubai. It is built around Meydan Racecourse, home of the Dubai World Cup. Our own office is here, at Rosebay Living in Meydan, so this is the area we know best.',
        ],
      },
      {
        id: 'communities',
        heading: 'Communities around Meydan',
        paragraphs: [
          'The wider MBR City area mixes ready and off-plan homes. Sobha Hartland offers apartments, townhouses and villas around green space and international schools. District One is known for large villas around a man-made lagoon. Apartment communities closer to the racecourse, such as Azizi Riviera, attract tenants and first-time buyers looking for newer stock at lower prices than Downtown.',
        ],
      },
      {
        id: 'commute',
        heading: 'Getting around',
        paragraphs: [
          'Al Khail Road connects Meydan to Business Bay and the rest of the city. Outside rush hour, Downtown Dubai is usually around 10–15 minutes by car and Dubai International Airport around 20 minutes. Most residents drive or use taxis, as metro coverage in the area is limited.',
        ],
      },
      {
        id: 'lifestyle',
        heading: 'Everyday life',
        paragraphs: [
          'Expect quieter streets than Downtown or Dubai Marina, with parks, cycle tracks and community retail within the master plans. The Ras Al Khor Wildlife Sanctuary, known for its flamingos, is close by. Much of MBR City is still being built, so check the construction plans around any building before you commit.',
        ],
      },
      {
        id: 'suits',
        heading: 'Who Meydan suits',
        paragraphs: [
          '<p>Meydan works well for families who want space within a short drive of Downtown, and for investors looking at newer buildings and off-plan launches in a central location. Browse <a href="/all-properties">all our Dubai listings</a>, compare <a href="/offplan">off-plan projects</a>, or <a href="/contact-us">visit us at Rosebay Living</a> for a walk around the area.</p>',
        ],
      },
    ],
  },
  'dubai-off-plan-payment-plans-explained': {
    dateLong: '14 December 2026',
    lastUpdated: '14 December 2026',
    toc: [
      { id: 'short-answer', label: 'The short answer' },
      { id: 'structures', label: 'The four plan structures you will see' },
      { id: 'upfront', label: 'What you pay on day one' },
      { id: 'example', label: 'Worked example: AED 1.8 million apartment' },
      { id: 'escrow', label: 'Where your instalments go' },
      { id: 'finance', label: 'Can a mortgage cover the instalments?' },
      { id: 'missed', label: 'If you miss an instalment' },
      { id: 'compare', label: 'How to compare two payment plans' },
      { id: 'faqs', label: 'Payment plan questions' },
      { id: 'next', label: 'Before you reserve' },
    ],
    sections: [
      {
        id: 'short-answer',
        heading: 'The short answer',
        paragraphs: [
          'A Dubai off-plan payment plan splits the price into a down payment at booking, instalments during construction and a final balance at handover. Some plans also spread part of the price over the years after handover. The split is set by the developer for each project and written into your Sale and Purchase Agreement (SPA). Budget separately for the 4% Dubai Land Department registration fee, which is usually due at booking and does not count towards the price.',
        ],
      },
      {
        id: 'structures',
        heading: 'The four plan structures you will see',
        paragraphs: [
          'Developers describe plans by how much of the price you pay before the keys and how much after. The same project can offer more than one option, sometimes with a different price for each.',
          '<table><thead><tr><th>Plan</th><th>How it works</th><th>Who it suits</th></tr></thead><tbody><tr><td>Construction-linked (e.g. 60/40, 70/30)</td><td>Instalments are triggered by construction milestones. The balance is due at handover, in cash or with a mortgage.</td><td>Buyers who plan to finance the handover payment or hold cash for it.</td></tr><tr><td>Time-based monthly (e.g. "1% a month")</td><td>Fixed monthly or quarterly instalments by date, regardless of progress.</td><td>Salaried buyers who prefer a predictable outgoing.</td></tr><tr><td>Post-handover (e.g. 50/50 over 3–5 years)</td><td>Part of the price is paid after you receive the keys, often while you rent the unit out.</td><td>Investors who want rental income to help fund the balance.</td></tr><tr><td>Front-loaded or cash-discount</td><td>A larger share paid early in exchange for a lower price.</td><td>Cash buyers who would rather reduce the price than spread it.</td></tr></tbody></table>',
          'A plan described as "1% a month" still has a down payment, and usually a lump sum at handover. Read the full schedule, not the headline.',
          '<figure><img src="/images/articles/off-plan-payment-schedule-desk.jpg" alt="A blank property payment schedule on a desk beside a calculator, a pen and a model apartment building" loading="lazy" width="1344" height="752" style="border-radius:1rem;width:100%;height:auto" /><figcaption style="font-size:0.85em;opacity:0.75;margin-top:0.5rem">Ask for the full schedule, with every date or milestone, before you reserve.</figcaption></figure>',
        ],
      },
      {
        id: 'upfront',
        heading: 'What you pay on day one',
        paragraphs: [
          'Most launches ask for a down payment of around 10–20% of the price when you sign the reservation form or SPA. On top of that comes the Oqood registration: the Dubai Land Department (DLD) charges 4% of the price to record your purchase on the interim property register, plus a small admin fee. Some developers pay part or all of it as a launch incentive, so check who pays in the SPA rather than assuming.',
          '<p>Oqood is your proof of ownership until the title deed is issued at handover. Ask for the Oqood certificate after registration and check it on the <a href="https://dubailand.gov.ae/en/" target="_blank" rel="noopener noreferrer">Dubai Land Department</a> channels. Our <a href="/articles/dubai-off-plan-buying-guide">off-plan buying guide</a> walks through the full purchase process.</p>',
        ],
      },
      {
        id: 'example',
        heading: 'Worked example: AED 1.8 million apartment',
        paragraphs: [
          '<p>An illustrative 60/40 construction-linked plan on a price of AED 1,800,000:</p><ul><li>Down payment (20%): AED 360,000</li><li>DLD Oqood registration (4%, if the buyer pays): AED 72,000</li><li>Construction instalments (40%, in four milestones of 10%): AED 720,000 over roughly two to three years</li><li>Balance at handover (40%): AED 720,000</li></ul><p>Cash needed before handover: about AED 1,152,000 including the DLD fee. The same apartment on a 40/60 post-handover plan would need about AED 792,000 before the keys, with the rest spread over the following years. Plans and milestones vary by project; this is not an offer.</p>',
        ],
      },
      {
        id: 'escrow',
        heading: 'Where your instalments go',
        paragraphs: [
          '<p>Under <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html" target="_blank" rel="noopener noreferrer">Dubai Law No. 8 of 2007</a>, payments for off-plan units must go into an escrow account opened for that specific project with an approved bank. The developer can only draw on it as construction progresses. Your SPA names the account. Only pay into that account, never into a personal or general company account, and keep every receipt.</p>',
        ],
      },
      {
        id: 'finance',
        heading: 'Can a mortgage cover the instalments?',
        paragraphs: [
          '<p>Usually not during construction. <a href="https://rulebook.centralbank.ae/en/rulebook/regulations-regarding-mortgage-loans" target="_blank" rel="noopener noreferrer">UAE Central Bank mortgage rules</a> cap lending on off-plan property at 50% of value, and few banks lend before completion. Most buyers pay the construction instalments in cash and take a mortgage for the handover balance, when the home is valued as a ready property. That is why a 60/40 plan is common: the 40% at handover lines up with what a bank will typically lend.</p>',
          'Ask a lender for an in-principle approval before you commit to a plan with a large handover payment. Rates and your eligibility at handover may differ from today.',
        ],
      },
      {
        id: 'missed',
        heading: 'If you miss an instalment',
        paragraphs: [
          '<p>The developer must give formal notice through the DLD before it can cancel the contract. How much of what you have paid the developer may keep depends on how far construction has progressed. The rules are set out in <a href="https://dlp.dubai.gov.ae/Legislation%20Reference/2017/Law%20No.%20(19)%20of%202017%20Amending%20Law%20No.%20(13)%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.html" target="_blank" rel="noopener noreferrer">Law No. 19 of 2017</a>. If your circumstances change, speak to the developer early: many will reschedule rather than terminate.</p>',
        ],
      },
      {
        id: 'compare',
        heading: 'How to compare two payment plans',
        paragraphs: [
          '<ul><li><strong>Cash before keys:</strong> add the down payment, every pre-handover instalment and the DLD fee.</li><li><strong>Price differences:</strong> post-handover plans are sometimes priced higher. Compare the total you pay, not the monthly figure.</li><li><strong>Milestone or date:</strong> construction-linked instalments slip if the project slips; date-based ones do not.</li><li><strong>Resale threshold:</strong> most developers only allow resale once a set share of the price is paid. A slow plan delays when you can sell. See <a href="/articles/selling-off-plan-property-before-handover-dubai">selling off-plan before handover</a>.</li><li><strong>Golden Visa:</strong> qualifying off-plan purchases can count towards the AED 2 million property route. See <a href="/articles/uae-golden-visa-through-property">the Golden Visa through property</a>.</li></ul>',
        ],
      },
      {
        id: 'faqs',
        heading: 'Payment plan questions',
        paragraphs: [],
        faqs: [
          {
            question: 'What does a 60/40 payment plan mean in Dubai?',
            answer: 'You pay 60% of the price before handover (the down payment plus construction instalments) and the remaining 40% when the property is completed and handed over. The 40% can be paid in cash or with a mortgage.',
          },
          {
            question: 'Is the 4% DLD fee part of the payment plan?',
            answer: 'No. The 4% Oqood registration fee is charged by the Dubai Land Department on top of the price, usually at booking. Some developers cover part or all of it as an incentive, so check the SPA.',
          },
          {
            question: 'Can I get a mortgage on an off-plan property in Dubai?',
            answer: 'Lending before completion is limited and capped at 50% of value under UAE Central Bank rules. Most buyers pay construction instalments in cash and use a mortgage for the handover payment.',
          },
          {
            question: 'Are post-handover payment plans more expensive?',
            answer: 'Sometimes. A developer may price units on a long post-handover plan higher than on a standard plan. Compare the total amount payable under each option.',
          },
          {
            question: 'Who holds my instalments while the building is under construction?',
            answer: 'They are paid into a project-specific escrow account under Dubai Law No. 8 of 2007. The developer can only withdraw funds against construction progress.',
          },
          {
            question: 'Can I pay off an off-plan unit early?',
            answer: 'Usually yes, and some developers offer a discount for early settlement. Confirm the terms in writing before you pay ahead of the schedule.',
          },
        ],
      },
      {
        id: 'next',
        heading: 'Before you reserve',
        paragraphs: [
          '<p>Ask for the full payment schedule with dates or milestones, the escrow account details, who pays the DLD fee, the resale threshold and the expected handover date. Then check the developer\'s track record on completed projects. Compare current <a href="/offplan">off-plan projects in Dubai</a>, browse projects by <a href="/developers/emaar">Emaar</a>, <a href="/developers/sobha-realty">Sobha Realty</a> and <a href="/developers/damac">DAMAC</a>, or <a href="/contact-us">ask our team</a> to lay two plans side by side for you.</p>',
        ],
      },
    ],
  },
  'selling-off-plan-property-before-handover-dubai': {
    dateLong: '14 December 2026',
    lastUpdated: '14 December 2026',
    toc: [
      { id: 'short-answer', label: 'The short answer' },
      { id: 'when', label: 'When you are allowed to sell' },
      { id: 'steps', label: 'How an off-plan resale works' },
      { id: 'costs', label: 'Costs on both sides' },
      { id: 'example', label: 'Worked example: what you actually make' },
      { id: 'pricing', label: 'Pricing an off-plan resale' },
      { id: 'risks', label: 'What can go wrong' },
      { id: 'faqs', label: 'Resale questions' },
      { id: 'next', label: 'Before you list' },
    ],
    sections: [
      {
        id: 'short-answer',
        heading: 'The short answer',
        paragraphs: [
          'Yes, you can sell an off-plan property in Dubai before handover. You need the developer\'s No Objection Certificate (NOC), and most developers only issue one once you have paid a set share of the price, commonly 30–40%. The buyer takes over your Oqood registration and the remaining payment plan, and the transfer is recorded by the Dubai Land Department.',
        ],
      },
      {
        id: 'when',
        heading: 'When you are allowed to sell',
        paragraphs: [
          'There is no single Dubai-wide percentage. Each developer sets its own resale threshold, and it is written into your Sale and Purchase Agreement (SPA). Thresholds of 30% to 40% paid are common. Some developers set it higher, or require construction to reach a certain stage. Read the assignment or resale clause in your SPA before you talk to buyers.',
          'You also need to be up to date on your instalments. A developer will not issue an NOC on a unit with overdue payments.',
        ],
      },
      {
        id: 'steps',
        heading: 'How an off-plan resale works',
        paragraphs: [
          '<figure><img src="/images/articles/off-plan-resale-keys.jpg" alt="Apartment keys handed across a stone table in a bright Dubai sales lounge" loading="lazy" width="1344" height="752" style="border-radius:1rem;width:100%;height:auto" /><figcaption style="font-size:0.85em;opacity:0.75;margin-top:0.5rem">The buyer takes over your Oqood and the remaining plan; the keys follow at handover.</figcaption></figure>',
          '<ol><li><strong>Confirm eligibility</strong> with the developer: amount paid, any arrears, the NOC fee and processing time.</li><li><strong>Agree terms</strong> with a buyer and sign a Form F (the standard DLD sale contract) through a registered broker.</li><li><strong>Apply for the NOC.</strong> The developer confirms the payment status and approves the assignment.</li><li><strong>Transfer at a Registration Trustee office.</strong> The buyer pays you the agreed amount (normally what you have paid the developer plus any premium), and the DLD updates the Oqood into the buyer\'s name.</li><li><strong>The buyer takes over the plan.</strong> Remaining instalments are now the buyer\'s, paid into the same project escrow account.</li></ol>',
        ],
      },
      {
        id: 'costs',
        heading: 'Costs on both sides',
        paragraphs: [
          '<table><thead><tr><th>Cost</th><th>Usually paid by</th><th>Notes</th></tr></thead><tbody><tr><td>DLD transfer fee (4% of the resale price)</td><td>Buyer</td><td>Can be negotiated in the Form F.</td></tr><tr><td>Developer NOC / transfer fee</td><td>Seller</td><td>Set by each developer; ask before you price.</td></tr><tr><td>Agency commission (typically 2% + VAT)</td><td>Agreed in the listing</td><td>Often paid by the buyer in Dubai resale; agree it in writing.</td></tr><tr><td>Registration Trustee fee</td><td>Agreed</td><td>Fixed service fee plus VAT.</td></tr></tbody></table>',
          '<p>Check the current fee schedule on the <a href="https://dubailand.gov.ae/en/" target="_blank" rel="noopener noreferrer">Dubai Land Department website</a>. Our <a href="/articles/dubai-property-buying-costs">guide to buying costs</a> explains each fee in detail.</p>',
        ],
      },
      {
        id: 'example',
        heading: 'Worked example: what you actually make',
        paragraphs: [
          '<p>An illustrative unit bought at AED 1,500,000 on a 60/40 plan. You have paid 40% (AED 600,000) plus the 4% DLD fee (AED 60,000). A buyer agrees a resale price of AED 1,650,000.</p><ul><li>The buyer pays you AED 600,000 (refunding what you have paid the developer) plus the AED 150,000 premium.</li><li>The buyer pays the 4% DLD fee on AED 1,650,000 and takes over the remaining AED 900,000 of the plan.</li><li>You pay the developer NOC fee and any agreed commission.</li></ul><p>Your gross gain is AED 150,000 against AED 660,000 of cash put in. Your own original 4% DLD fee is not refunded, so it reduces your net return. Figures are illustrative only.</p>',
        ],
      },
      {
        id: 'pricing',
        heading: 'Pricing an off-plan resale',
        paragraphs: [
          'Buyers compare your price with what the developer is selling remaining units for today, and with the payment plan they would get buying direct. If the developer still has stock on a generous plan, a resale buyer needs a reason to pay a premium: a better floor, view or layout, or a unit in a phase that has sold out.',
          '<p>Look at recent DLD transactions for the project, the developer\'s current price list and comparable launches nearby. We can pull these for you: <a href="/contact-us">request a resale valuation</a>.</p>',
        ],
      },
      {
        id: 'risks',
        heading: 'What can go wrong',
        paragraphs: [
          '<ul><li><strong>A long wait to reach the threshold</strong> on slow payment plans, which delays when you can sell.</li><li><strong>New supply</strong> launched nearby on better terms, which caps the premium you can ask.</li><li><strong>Handover delays</strong> that make buyers more cautious about mid-construction units.</li><li><strong>Taking a payment outside the transfer.</strong> Only exchange funds through the Registration Trustee process, with manager\'s cheques or traceable transfers.</li></ul>',
        ],
      },
      {
        id: 'faqs',
        heading: 'Resale questions',
        paragraphs: [],
        faqs: [
          {
            question: 'How much do I need to pay before I can sell an off-plan property in Dubai?',
            answer: 'It depends on the developer and is set out in your SPA. Thresholds of 30–40% of the price are common, and some developers require more.',
          },
          {
            question: 'Who pays the DLD fee on an off-plan resale?',
            answer: 'By convention the buyer pays the 4% DLD transfer fee on the resale price, but it can be negotiated and is recorded in the Form F.',
          },
          {
            question: 'Do I get my original 4% Oqood fee back when I sell?',
            answer: 'No. The DLD fee you paid at purchase is not refunded, so factor it into your return when you set a price.',
          },
          {
            question: 'What is a developer NOC for an off-plan resale?',
            answer: 'It is the developer\'s written consent to the assignment, confirming your payments are up to date. The DLD will not process the transfer without it.',
          },
          {
            question: 'Can I sell an off-plan unit at a loss?',
            answer: 'Yes. The buyer can pay you less than you have paid the developer, but you remain responsible for the difference and your fees. Get a valuation before you accept an offer.',
          },
          {
            question: 'Does the buyer have to keep the same payment plan?',
            answer: 'Yes. The buyer takes over the remaining instalments on the original schedule, paid into the project escrow account.',
          },
        ],
      },
      {
        id: 'next',
        heading: 'Before you list',
        paragraphs: [
          '<p>Gather your SPA, Oqood certificate, payment receipts and the developer\'s resale terms. If you are still choosing a project, read <a href="/articles/dubai-off-plan-payment-plans-explained">how off-plan payment plans work</a> first, because the plan decides when you can sell. Browse <a href="/offplan">current off-plan projects</a>, or <a href="/contact-us">talk to our team in Meydan</a> about listing your unit.</p>',
        ],
      },
    ],
  },
  'off-plan-vs-ready-property-dubai': {
    dateLong: "24 December 2026",
    lastUpdated: "24 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "compared",
        label: "Off-plan and ready, side by side"
      },
      {
        id: "example",
        label: "Worked example: AED 1.5 million, two ways"
      },
      {
        id: "finance",
        label: "Why the mortgage rules change the maths"
      },
      {
        id: "income",
        label: "Rental income and timing"
      },
      {
        id: "risk",
        label: "What can go wrong with each"
      },
      {
        id: "visa",
        label: "The Golden Visa: both routes count"
      },
      {
        id: "choose",
        label: "Which suits you"
      },
      {
        id: "faqs",
        label: "Off-plan vs ready: common questions"
      },
      {
        id: "next",
        label: "Before you choose"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Buy ready if you want rental income or a home to live in now, and you can fund a deposit of at least 20% plus fees in one go (the <a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">Central Bank</a> caps an expatriate’s first-home loan at 80%). Buy off-plan if you can spread a larger total amount of cash over two to four years, you do not need income from the property until handover, and you are comfortable judging a developer rather than a finished building. Neither is the better investment in itself. The right choice depends on when you need the money to work and how much of it you have today."
        ]
      },
      {
        id: "compared",
        heading: "Off-plan and ready, side by side",
        paragraphs: [
          "The two routes differ less on price than on timing: when you pay, when you can borrow, and when the property starts paying you back.",
          "<table><thead><tr><th></th><th>Off-plan</th><th>Ready (completed)</th></tr></thead><tbody><tr><td>What you buy</td><td>A unit to be built, recorded on the interim register (Oqood)</td><td>A finished home with a title deed</td></tr><tr><td>How you pay</td><td>Developer payment plan: deposit, instalments, balance at handover</td><td>Deposit and balance at transfer, in cash or with a mortgage</td></tr><tr><td>Bank lending</td><td>Capped at 50% of value during construction (<a href=\"https://rulebook.centralbank.ae/en/rulebook/regulations-regarding-mortgage-loans\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE</a>), and few banks lend</td><td>Up to 80% for an expatriate's first home under AED 5 million (<a href=\"https://rulebook.centralbank.ae/en/rulebook/regulations-regarding-mortgage-loans\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE</a>)</td></tr><tr><td>DLD fee</td><td>4% of the price at Oqood registration (<a href=\"https://dubailand.gov.ae/en/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>)</td><td>4% of the price at transfer (<a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>)</td></tr><tr><td>Rental income</td><td>None until handover</td><td>From the first tenancy</td></tr><tr><td>Where your money sits</td><td>Project escrow account (<a href=\"https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 8 of 2007</a>)</td><td>Paid to the seller (and any bank) at transfer</td></tr><tr><td>What you can inspect</td><td>Plans, brochure, show unit, developer track record</td><td>The actual home, building and service charge history</td></tr><tr><td>Main risk</td><td>Delay, specification changes, value at handover</td><td>Condition, overpaying, an existing tenancy</td></tr></tbody></table>"
        ]
      },
      {
        id: "example",
        heading: "Worked example: AED 1.5 million, two ways",
        paragraphs: [
          "Take the same AED 1,500,000 apartment bought by an expatriate first-time buyer. These are illustrative figures, not an offer. Payment plans vary by project, and agency commission, trustee and valuation fees vary by transaction, so they are left out of the totals.",
          "<p><strong>Ready, with a mortgage at the 80% limit:</strong></p><ul><li>Deposit (20%): AED 300,000</li><li>DLD transfer fee (4%): AED 60,000 (<a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>)</li><li>Mortgage registration (0.25% of a AED 1,200,000 loan): AED 3,000 (<a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>)</li></ul><p>Cash needed at the start: about AED 363,000. From the first month you pay the mortgage, and you can let the home straight away.</p>",
          "<p><strong>Off-plan, on an illustrative 60/40 plan:</strong></p><ul><li>Deposit (20%): AED 300,000</li><li>DLD Oqood fee (4%, if the buyer pays it): AED 60,000</li><li>Construction instalments (40%): AED 600,000 over roughly two to three years</li><li>Balance at handover (40%): AED 600,000, in cash or with a mortgage on the completed home</li></ul><p>Cash needed before the keys: about AED 960,000, spread over the build. You pay no interest during construction, but the property earns nothing until it is handed over.</p>",
          "So the ready purchase needs far less cash on day one and starts earning at once, while the off-plan purchase needs more of your own money in total before handover but spreads it out and carries no loan costs while the building goes up. The right comparison is the full cost of each route over the same period: mortgage interest and the rent you would collect on the ready home, against the instalment schedule and the months with no income on the off-plan one."
        ]
      },
      {
        id: "finance",
        heading: "Why the mortgage rules change the maths",
        paragraphs: [
          "<p>The <a href=\"https://rulebook.centralbank.ae/en/rulebook/regulations-regarding-mortgage-loans\" target=\"_blank\" rel=\"noopener noreferrer\">UAE Central Bank mortgage regulations</a> set the maximum loan-to-value. For an expatriate buying a first home, that is 80% of value up to AED 5 million and 70% above it. For property bought off-plan it is 50%, whatever the buyer's category or the price. In practice, most off-plan buyers fund the construction instalments themselves and borrow only for the handover balance, once the home is complete and can be valued as a ready property.</p>",
          "That is the hidden test of an off-plan plan: can you pay every instalment before handover from savings, and will a bank lend you the balance when the keys are ready? Rates, your income and the valuation may all be different by then. Get an in-principle approval early and plan for a lower valuation than the price you paid.",
          "<p>Our guide to <a href=\"/articles/dubai-off-plan-payment-plans-explained\">off-plan payment plans</a> shows how different schedules change the cash you need before handover.</p>"
        ]
      },
      {
        id: "income",
        heading: "Rental income and timing",
        paragraphs: [
          "<p>A ready apartment can be let as soon as the transfer completes. Tenancies are registered through Ejari, and rent increases at renewal are measured against the <a href=\"https://dubailand.gov.ae/en/eservices/rental-index/rental-index/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD rental index</a>. Check the index for the building before you buy, because it tells you what a realistic rent is, not what the listing says. If the home comes with a tenant, the existing lease usually transfers with it. Read it before you agree a price.</p>",
          "Off-plan property produces no income until handover, and the first tenant may take a few weeks to find after snagging and fit-out. Post-handover payment plans let the rent help pay the remaining instalments, but the plan usually ties you to that developer's schedule for several years after the keys.",
          "<figure><img src=\"/images/articles/off-plan-vs-ready-keys-and-plans.jpg\" alt=\"A set of apartment keys beside a rolled floor plan, a calculator and a coffee cup on a light wooden table\" loading=\"lazy\" width=\"1344\" height=\"752\" style=\"border-radius:1rem;width:100%;height:auto\" /><figcaption style=\"font-size:0.85em;opacity:0.75;margin-top:0.5rem\">Ready means keys and income now. Off-plan means a floor plan and a schedule of payments.</figcaption></figure>"
        ]
      },
      {
        id: "risk",
        heading: "What can go wrong with each",
        paragraphs: [
          "<p><strong>Off-plan.</strong> Your payments go into an escrow account opened for that project, and the developer can draw on it only as construction progresses (<a href=\"https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai Law No. 8 of 2007</a>). That protects the money, not the timetable. Projects can finish late, and the finished unit can differ from the brochure within limits set in the SPA. If you stop paying, the developer must follow the notice and termination steps in <a href=\"https://dlp.dubai.gov.ae/Legislation%20Reference/2017/Law%20No.%20(19)%20of%202017%20Amending%20Law%20No.%20(13)%20of%202008%20Regulating%20the%20Interim%20Real%20Property%20Register%20in%20the%20Emirate%20of%20Dubai.html\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 19 of 2017</a>, and how much it may keep depends on how far construction has progressed. You also take the risk that the market at handover is lower than at launch.</p>",
          "<p><strong>Ready.</strong> You can see exactly what you are buying, which removes most completion risk, but adds others: hidden defects, overpaying against recent sales in the same building, service charges higher than expected, and an existing tenancy that limits when you can move in or reset the rent. Commission a snagging or condition survey on older homes and ask the seller for the service charge statements.</p>",
          "<p>The <a href=\"/articles/dubai-off-plan-buying-guide\">off-plan buying guide</a> covers escrow, Oqood and the checks to make on a developer in more detail.</p>"
        ]
      },
      {
        id: "visa",
        heading: "The Golden Visa: both routes count",
        paragraphs: [
          "<p>Property can qualify you for <a href=\"https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa\" target=\"_blank\" rel=\"noopener noreferrer\">UAE golden residency</a> whether it is ready or off-plan. The <a href=\"https://icp.gov.ae/en/services/uae-golden-residency/\" target=\"_blank\" rel=\"noopener noreferrer\">ICP Golden Residency guide</a> lists owning one or more completed properties worth at least AED 2,000,000, and separately, buying one or more off-plan units worth at least AED 2,000,000 from an approved local developer. Mortgaged ready property can count if the loan is from an approved local bank. Dubai applies its own documentation rules on top, so check current criteria before you buy with residency in mind. Our <a href=\"/articles/uae-golden-visa-through-property\">Golden Visa through property</a> guide covers the process.</p>"
        ]
      },
      {
        id: "choose",
        heading: "Which suits you",
        paragraphs: [
          "<ul><li><strong>You want income or a home this year:</strong> ready. Off-plan cannot pay rent or house you until handover.</li><li><strong>You have savings that will arrive in stages:</strong> off-plan. A construction-linked plan matches cash that builds up over time, such as bonuses or another sale.</li><li><strong>You want to borrow most of the price:</strong> ready. Lending is capped at 50% during construction, against up to 80% on a completed first home (<a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE</a>).</li><li><strong>You want a newer building, layout or community:</strong> off-plan often gives you a choice of unit and floor at launch prices.</li><li><strong>You may need to sell within two years:</strong> be careful with off-plan. Most developers allow resale only once a set share of the price is paid. See <a href=\"/articles/selling-off-plan-property-before-handover-dubai\">selling off-plan before handover</a>.</li></ul>"
        ]
      },
      {
        id: "faqs",
        heading: "Off-plan vs ready: common questions",
        paragraphs: [],
        faqs: [
          {
            question: "Is off-plan cheaper than ready property in Dubai?",
            answer: "Not always. Off-plan prices are set by the developer at launch, while ready prices follow recent sales in the same building. Compare the off-plan price per square foot with completed homes nearby, and add the cost of waiting with no income until handover before deciding which is better value."
          },
          {
            question: "Can I get a mortgage on an off-plan property?",
            answer: "Some banks lend on off-plan property, but <a href=\"https://rulebook.centralbank.ae/en/rulebook/regulations-regarding-mortgage-loans\" target=\"_blank\" rel=\"noopener noreferrer\">UAE Central Bank rules</a> cap the loan at 50% of value. Most buyers fund the construction instalments in cash and borrow for the handover balance, when the completed home can be financed at ready-property limits."
          },
          {
            question: "Do I pay the 4% DLD fee on both off-plan and ready property?",
            answer: "Yes. On a ready home the 4% is paid at transfer (<a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>). On off-plan it is paid when the sale is registered on the interim register (Oqood), usually at booking. Some developers cover part or all of it as an incentive, so check the SPA."
          },
          {
            question: "Which is safer, off-plan or ready?",
            answer: "They carry different risks. Off-plan payments are protected in a project escrow account under <a href=\"https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 8 of 2007</a>, but completion can be late. Ready property removes completion risk but leaves condition, price and tenancy risk, which you reduce with a survey and recent sales evidence."
          },
          {
            question: "Does off-plan property qualify for the Golden Visa?",
            answer: "It can. The <a href=\"https://icp.gov.ae/en/services/uae-golden-residency/\" target=\"_blank\" rel=\"noopener noreferrer\">ICP Golden Residency guide</a> lists off-plan units worth at least AED 2,000,000 in total, bought from an approved local developer, as a qualifying route. Completed property of the same value also qualifies. Check current Dubai requirements before you buy."
          },
          {
            question: "When does an off-plan property start earning rent?",
            answer: "Only after handover, once the title deed is issued, snagging is done and a tenant moves in. Until then there is no income, so budget for every instalment from your own funds. A ready home can earn rent from the first tenancy after transfer."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you choose",
        paragraphs: [
          "<ul><li>Write down how much cash you have today and how much will come in over the next three years.</li><li>Get a mortgage in-principle approval and check which limit applies to you.</li><li>For ready homes, compare the price with recent sales in the same building and check the DLD rental index.</li><li>For off-plan, read the payment schedule, the escrow account details in the SPA and the developer's delivery record.</li><li>Check the resale terms if you might sell before handover.</li></ul>",
          "<p>Browse current <a href=\"/offplan\">off-plan projects</a> or <a href=\"/for-sale\">ready homes for sale</a>, compare a launch such as <a href=\"/offplan/emaar-rosehill\">Rosehill by Emaar</a> with completed stock nearby, or read about <a href=\"/developers/emaar\">Emaar</a> and <a href=\"/developers/sobha-realty\">Sobha Realty</a>. For a side-by-side on specific units, <a href=\"/contact-us\">talk to our team</a>.</p>"
        ]
      }
    ]
  },
  'off-plan-mortgage-dubai': {
    dateLong: "24 December 2026",
    lastUpdated: "24 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "rules",
        label: "The lending limits that apply to you"
      },
      {
        id: "when",
        label: "During construction or at handover: when banks actually lend"
      },
      {
        id: "example",
        label: "Worked example: AED 1.6 million apartment, three payment plans"
      },
      {
        id: "affordability",
        label: "Will your income pass the affordability test?"
      },
      {
        id: "costs",
        label: "What a handover mortgage costs on top of the price"
      },
      {
        id: "risks",
        label: "Where handover finance goes wrong"
      },
      {
        id: "faqs",
        label: "Off-plan mortgages: common questions"
      },
      {
        id: "next",
        label: "Before you rely on a handover mortgage"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Yes, you can use a mortgage to buy off-plan in Dubai, but not in the way most first-time buyers expect. UAE Central Bank rules cap any loan on a property bought off-plan at 50% of its value, whoever you are and whatever the price (<a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE mortgage regulations, Article 3</a>). In practice most buyers pay the construction instalments from their own cash and use a mortgage to cover the balance due at handover. Whether that works for you depends on how much of the price falls due at handover, what the bank values the finished unit at, and whether your income passes the bank’s affordability test."
        ]
      },
      {
        id: "rules",
        heading: "1. The lending limits that apply to you",
        paragraphs: [
          "The Central Bank sets maximum loan-to-value (LTV) ratios, which every UAE bank must stay within. A bank can be stricter than these limits, but it cannot lend more.",
          "<table><thead><tr><th>Buyer and property</th><th>Maximum loan</th></tr></thead><tbody><tr><td>Any buyer, property purchased off-plan</td><td>50% of value</td></tr><tr><td>Expatriate, first home, value up to AED 5 million</td><td>80% of value</td></tr><tr><td>Expatriate, first home, value above AED 5 million</td><td>70% of value</td></tr><tr><td>Expatriate, second home or investment property</td><td>60% of value</td></tr><tr><td>UAE national, first home, up to AED 5 million</td><td>85% of value</td></tr><tr><td>UAE national, second home or investment property</td><td>65% of value</td></tr></tbody></table><p style=\"font-size:0.85em;opacity:0.75\">Source: <a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE Regulations Regarding Mortgage Loans, Article 3</a>, checked 18 December 2026.</p>",
          "The same article caps the loan term at 25 years and limits an expatriate’s total borrowing to seven times annual income (<a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE</a>). Interest-only periods are allowed only on investment loans, and for no more than five years from the first drawdown."
        ]
      },
      {
        id: "when",
        heading: "2. During construction or at handover: when banks actually lend",
        paragraphs: [
          "The Dubai Land Department registers mortgages on off-plan units as a provisional mortgage against the Oqood (interim register) record. The DLD lists a developer no-objection certificate, issued through the Dubai REST app, among the documents it needs (<a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD mortgage registration service</a>). So a mortgage before completion needs three parties to agree: you, the bank and the developer.",
          "Bank appetite for lending during construction varies a great deal. Some banks only finance projects from developers on their approved list, some wait until construction reaches a stage they set, and some will not lend until the building is finished. There is no single rule for this, so ask each bank directly which projects it will finance and at what stage.",
          "At handover the unit becomes a completed property with a title deed, and the bank applies its own policy to the loan from that point. Some banks then treat the unit like any ready home, but confirm in writing which limit your bank will use before you rely on it."
        ]
      },
      {
        id: "example",
        heading: "3. Worked example: AED 1.6 million apartment, three payment plans",
        paragraphs: [
          "Take a one-bedroom apartment priced at AED 1,600,000, bought by an expatriate as an investment. The payment plan decides how much you would need to borrow at handover.",
          "<table><thead><tr><th>Payment plan</th><th>Paid in cash before handover</th><th>Due at handover</th><th>Handover balance as % of price</th></tr></thead><tbody><tr><td>60/40</td><td>AED 960,000</td><td>AED 640,000</td><td>40%</td></tr><tr><td>50/50</td><td>AED 800,000</td><td>AED 800,000</td><td>50%</td></tr><tr><td>30/70</td><td>AED 480,000</td><td>AED 1,120,000</td><td>70%</td></tr></tbody></table>",
          "With the 60/40 and 50/50 plans, the handover balance is within both the 50% off-plan cap and the 60% cap for an expatriate’s investment property (<a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE</a>). With the 30/70 plan, the bank could lend at most 60% of value on a completed investment unit, which is AED 960,000. That leaves AED 160,000 to find in cash on top of the AED 480,000 already paid, plus fees. Low deposits can look easy at launch and still leave you with a large cash bill at handover.",
          "The figures also assume the bank values the finished unit at the purchase price. If the valuation comes in lower, the loan is worked out on the lower figure and the gap is yours to fund."
        ]
      },
      {
        id: "affordability",
        heading: "4. Will your income pass the affordability test?",
        paragraphs: [
          "Banks must keep your total monthly debt repayments, including the new mortgage, at or below 50% of your gross income. They must also stress-test the loan at 2 to 4 percentage points above the current rate (<a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE, Article 3</a>). For an investment property they must also deduct at least two months’ rent from the rental income they count, to allow for empty periods.",
          "Using the 60/40 example, a loan of AED 640,000 over 25 years at an illustrative rate of 4.5% costs about AED 3,557 a month. Stressed 2 points higher, at 6.5%, the repayment is about AED 4,321. Under the 50% limit, that would need a gross monthly income of at least about AED 8,650 before counting any car loan, card limit or other debt. These are illustrations only, not a rate quote: ask banks for current offers."
        ]
      },
      {
        id: "costs",
        heading: "5. What a handover mortgage costs on top of the price",
        paragraphs: [
          "<ul><li><strong>Mortgage registration:</strong> 0.25% of the loan amount, paid to the DLD (<a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>). On AED 640,000 that is AED 1,600.</li><li><strong>Trustee service fee:</strong> AED 4,000 plus VAT for an ordinary mortgage, or AED 5,000 plus VAT for a provisional (Oqood) mortgage (<a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>).</li><li><strong>Title deed issuance:</strong> AED 250 per deed (<a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>).</li><li><strong>Bank charges:</strong> arrangement and valuation fees vary by lender. Ask for them in writing with the offer.</li></ul>",
          "Plan to pay registration fees, agency commission and these mortgage costs from your own funds. Banks generally will not add them to the loan. Our <a href=\"/articles/dubai-property-buying-costs\">guide to Dubai buying costs</a> sets out the full list.",
          "<figure><img src=\"/images/articles/off-plan-mortgage-handover-desk.jpg\" alt=\"Loan papers, a calculator, a set of new apartment keys and a pen laid out on a pale stone desk beside a window\" loading=\"lazy\" width=\"1344\" height=\"756\" style=\"border-radius:1rem;width:100%;height:auto\" /><figcaption style=\"font-size:0.85em;opacity:0.75;margin-top:0.5rem\">Line up the bank offer before the developer’s completion notice, not after it.</figcaption></figure>"
        ]
      },
      {
        id: "risks",
        heading: "6. Where handover finance goes wrong",
        paragraphs: [
          "<ul><li><strong>Approval expires.</strong> An in-principle approval is usually valid for a few months, and construction takes years. Apply again when the completion date is confirmed, not at reservation.</li><li><strong>Your circumstances change.</strong> A new job, a lower salary or a new car loan between purchase and handover can cut the amount the bank will lend.</li><li><strong>Valuation shortfall.</strong> If prices in the area fall, the bank’s valuation can come in below the price you agreed.</li><li><strong>Delays.</strong> A later handover pushes back your loan but not always your other plans. Read the completion and delay terms in the SPA.</li><li><strong>Late payment.</strong> If the bank is not ready when the developer’s final call falls due, check the SPA for late-payment penalties and termination rights.</li></ul>",
          "Instalments you pay during construction go into the project’s escrow account under Dubai Law No. 8 of 2007 (<a href=\"https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai Legislation Portal</a>). That protects your cash before completion, but it does not guarantee that a bank will lend at handover."
        ]
      },
      {
        id: "faqs",
        heading: "Off-plan mortgages: common questions",
        paragraphs: [],
        faqs: [
          {
            question: "Can a non-resident get a mortgage on an off-plan property in Dubai?",
            answer: "Some UAE banks lend to non-residents, usually with a larger deposit, proof of income from abroad and stricter checks. Fewer will lend before completion. The Central Bank LTV caps apply to every borrower, and each bank sets its own non-resident policy, so compare several lenders."
          },
          {
            question: "Does the 50% off-plan limit mean I need half the price in cash?",
            answer: "Only if you borrow before completion. The <a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">CBUAE</a> caps lending on property bought off-plan at 50% of value. Most buyers fund the construction instalments themselves and borrow for the handover balance, when the bank applies its own policy for completed homes."
          },
          {
            question: "When should I apply for a handover mortgage?",
            answer: "Start talking to banks around six months before the expected completion date, and apply properly when the developer confirms it. An in-principle approval obtained at reservation will usually have expired by handover, and your income and debts will be checked again anyway."
          },
          {
            question: "What if the bank values the finished unit below my purchase price?",
            answer: "The bank lends a percentage of its own valuation, not of the price you agreed. If the valuation comes in low, you pay the difference in cash. Keep a cash buffer on top of your fees in case this happens."
          },
          {
            question: "Can I use a mortgage to pay construction instalments to the developer?",
            answer: "Only if the bank finances that project before completion and the developer issues a no-objection certificate. The <a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a> registers it as a provisional mortgage against the Oqood. Many buyers find it simpler to pay instalments in cash and borrow at handover."
          },
          {
            question: "Is the mortgage registration fee the same for off-plan and ready property?",
            answer: "The DLD fee is 0.25% of the loan amount in both cases. The trustee service fee differs: AED 5,000 plus VAT for a provisional (Oqood) mortgage and AED 4,000 plus VAT for an ordinary one, according to the <a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD service page</a>."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you rely on a handover mortgage",
        paragraphs: [
          "<ul><li>Work out the handover balance as a percentage of the price, and check it against the LTV that will apply to you.</li><li>Ask at least two banks whether they finance this project and developer, and at what stage.</li><li>Run the affordability test at a rate 2 to 4 points above today’s offer.</li><li>Keep cash for fees, commission and a valuation shortfall.</li><li>Read the SPA for the completion notice period and late-payment terms.</li></ul>",
          "<p>Compare payment plans across current <a href=\"/offplan\">off-plan projects</a>, such as <a href=\"/offplan/emaar-rosehill\">Rosehill by Emaar</a> or <a href=\"/offplan/sobha-hartland-ii\">Sobha Hartland II</a>, or browse <a href=\"/developers/emaar\">Emaar’s projects</a>. Read how <a href=\"/articles/dubai-off-plan-payment-plans-explained\">payment plans work</a> and our <a href=\"/articles/dubai-off-plan-buying-guide\">full off-plan buying guide</a>. To check how a specific plan fits a handover mortgage, <a href=\"/contact-us\">talk to our team</a>.</p>"
        ]
      }
    ]
  },
  'off-plan-rental-yield-dubai': {
    dateLong: "24 December 2026",
    lastUpdated: "24 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "gross-vs-net",
        label: "Gross yield and net yield: the two formulas"
      },
      {
        id: "purchase-costs",
        label: "What goes on the cost side"
      },
      {
        id: "running-costs",
        label: "What comes off the rent"
      },
      {
        id: "example",
        label: "Worked example: AED 1.5 million one-bedroom, let long-term"
      },
      {
        id: "off-plan-timing",
        label: "Why off-plan yields need a time line"
      },
      {
        id: "check-rents",
        label: "How to sanity-check the rent you are using"
      },
      {
        id: "faqs",
        label: "Rental yield on off-plan: common questions"
      },
      {
        id: "next",
        label: "Before you buy off-plan for rental income"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Rental yield is a year’s rent divided by what the property cost you, shown as a percentage. Gross yield uses the full rent and the price alone. Net yield takes off service charges, management, empty months and upkeep, and divides by the price plus your purchase costs. Net is the number to judge an off-plan unit on.",
          "Off-plan adds a timing problem. You earn no rent until handover, so the yield you are quoted only starts once the building is finished and let. We show how to work out both figures below, using sources you can check yourself, with a worked example on an AED 1.5 million apartment."
        ]
      },
      {
        id: "gross-vs-net",
        heading: "Gross yield and net yield: the two formulas",
        paragraphs: [
          "<strong>Gross yield</strong> = annual rent ÷ purchase price × 100. It is quick, and it is the figure most listings and launch brochures use. It ignores every cost of owning and letting the home, so it always flatters.",
          "<strong>Net yield</strong> = (annual rent − annual running costs − an allowance for empty months) ÷ (purchase price + purchase costs) × 100. It tells you what the property actually earns on the money you put in.",
          "Keep the two apart when you compare projects. A brochure’s gross figure set against a resale unit’s net figure is not a fair comparison. Ask which one you are being shown, and whether the rent behind it is an achieved rent or an estimate.",
          "<table><thead><tr><th></th><th>Gross yield</th><th>Net yield</th></tr></thead><tbody><tr><td>Rent used</td><td>Full annual rent</td><td>Rent less running costs and empty months</td></tr><tr><td>Cost used</td><td>Purchase price</td><td>Price plus DLD and other purchase costs</td></tr><tr><td>Where you see it</td><td>Listings, launch material</td><td>Your own spreadsheet</td></tr><tr><td>Use it for</td><td>A first filter</td><td>The decision to buy</td></tr></tbody></table>"
        ]
      },
      {
        id: "purchase-costs",
        heading: "What goes on the cost side",
        paragraphs: [
          "The bottom of the net yield sum is everything it took to own the unit, not the price alone.",
          "<strong>DLD registration fee.</strong> The Dubai Land Department charges 4% of the sale value to register a sale (<a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD fee schedule</a>). Off-plan contracts are registered on the interim register (Oqood). Ask the developer when the fee is collected and whether any of it is waived as a launch incentive, and check that against your SPA.",
          "<strong>Registration and admin fees.</strong> On a resale, the registration trustee charges AED 4,200 where the price is AED 500,000 or more, and the title deed costs AED 250 (<a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>). On off-plan, the developer’s Oqood admin charge replaces the trustee fee and varies by developer. Ask for it in writing before you reserve.",
          "<strong>Mortgage costs, if you borrow.</strong> Registering a mortgage costs 0.25% of the loan (<a href=\"https://dubailand.gov.ae/en/eservices/request-for-mortgage-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD mortgage registration</a>), and banks add their own arrangement and valuation fees. Lending on property bought off-plan is capped at 50% of value under <a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">Central Bank rules</a>, so most buyers borrow at handover instead.",
          "<strong>Fit-out and furnishing.</strong> A new unit is handed over empty. Curtains, white goods (if not included), and furniture for a furnished let all count as part of what you paid."
        ]
      },
      {
        id: "running-costs",
        heading: "What comes off the rent",
        paragraphs: [
          "<strong>Service charges.</strong> These are usually the biggest running cost. They are set per square foot and approved by RERA. Once a building has an approved budget, you can look up the rate for a specific unit in the <a href=\"https://dubailand.gov.ae/en/eservices/service-charge-index-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD Service Charge Index</a>. For an off-plan building there is no approved budget yet, so ask the developer for its estimate. Then compare it with completed buildings of a similar type in the same community.",
          "<strong>Property management.</strong> If you live abroad, a manager will find tenants, collect cheques and handle repairs for a percentage of the rent. Fees vary by firm and by service level, so get two quotes before you model them.",
          "<strong>Empty months.</strong> Allow for at least one month between tenants, and for the first letting after handover. Many units in a new building reach the market at the same time, and that first let can take longer and close lower than you hoped.",
          "<strong>Maintenance and insurance.</strong> The developer must fix defects for a period after completion, as your SPA sets out. Air-conditioning servicing, small repairs and contents or landlord insurance are yours."
        ]
      },
      {
        id: "example",
        heading: "Worked example: AED 1.5 million one-bedroom, let long-term",
        paragraphs: [
          "The figures below are <strong>assumptions for illustration only</strong>, except the DLD fee. They are not a forecast for any project or area. Replace each one with the developer’s figures, the service charge index for comparable buildings and achieved rents before you rely on the result.",
          "<table><thead><tr><th>Line</th><th>Assumption</th><th>AED</th></tr></thead><tbody>\n<tr><td>Purchase price</td><td>800 sq ft one-bedroom, off-plan</td><td>1,500,000</td></tr>\n<tr><td>DLD fee</td><td>4% of price (<a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>)</td><td>60,000</td></tr>\n<tr><td>Admin, Oqood and furnishing allowance</td><td>Illustrative; check your SPA and quotes</td><td>30,000</td></tr>\n<tr><td><strong>Total cost</strong></td><td></td><td><strong>1,590,000</strong></td></tr>\n<tr><td>Annual rent</td><td>Illustrative; check achieved rents nearby</td><td>100,000</td></tr>\n<tr><td>Service charges</td><td>Illustrative AED 18 per sq ft × 800</td><td>−14,400</td></tr>\n<tr><td>Management</td><td>Illustrative 5% of rent</td><td>−5,000</td></tr>\n<tr><td>Empty months</td><td>One month a year</td><td>−8,333</td></tr>\n<tr><td>Maintenance and insurance</td><td>Illustrative allowance</td><td>−4,000</td></tr>\n<tr><td><strong>Net annual income</strong></td><td></td><td><strong>68,267</strong></td></tr>\n</tbody></table>",
          "<strong>Gross yield:</strong> 100,000 ÷ 1,500,000 = <strong>6.7%</strong>. <strong>Net yield:</strong> 68,267 ÷ 1,590,000 = <strong>4.3%</strong>. Running costs, empty months and purchase costs take more than a third off the headline figure. That gap is normal, and it is why a brochure’s gross yield should never be the number you buy on.",
          "Now test it. If the first tenant pays AED 90,000 instead of AED 100,000, net yield falls to about 3.75%. If service charges come in at AED 22 per sq ft rather than AED 18, it falls by another 0.2 points. Run your own sum with a pessimistic rent and the highest service charge you can find for similar buildings, and only buy if you are comfortable with that answer.",
          "<figure><img src=\"/images/articles/off-plan-rental-yield-calculation.jpg\" alt=\"An investor working through figures on a calculator beside a notebook and printed papers on a wooden desk, with a window behind\" loading=\"lazy\" width=\"1920\" height=\"1080\" style=\"border-radius:1rem;width:100%;height:auto\" /><figcaption style=\"font-size:0.85em;opacity:0.75;margin-top:0.5rem\">Run the sum twice: once with the brochure’s numbers and once with a cautious rent and the highest service charge you can find.</figcaption></figure>"
        ]
      },
      {
        id: "off-plan-timing",
        heading: "Why off-plan yields need a time line",
        paragraphs: [
          "A ready unit can earn rent within weeks of transfer. On off-plan, your instalments go into the project’s escrow account during construction (<a href=\"https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(8)%20of%202007.html\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 8 of 2007</a>) and earn you nothing until handover. A 4.3% net yield from year four looks different once you count the three years before it.",
          "<strong>Look at what you will have paid by handover.</strong> On a plan where 60% is paid during construction, most of your cash is invested for years before the first rent cheque. Set that against the lower entry price and easier payment terms that often come with buying off-plan.",
          "<strong>Post-handover plans change the sum.</strong> If part of the price is paid after completion, rent can help cover those instalments. Your yield on cash invested looks higher early on, but the rent first goes to the developer. Our guide to <a href=\"/articles/dubai-off-plan-payment-plans-explained\">off-plan payment plans</a> sets out how each structure works.",
          "<strong>Handover dates move.</strong> Model a six- to twelve-month delay. Every extra month before completion is a month without rent."
        ]
      },
      {
        id: "check-rents",
        heading: "How to sanity-check the rent you are using",
        paragraphs: [
          "The rent assumption drives the whole sum, so check it against more than one source. The <a href=\"https://dubailand.gov.ae/en/eservices/rental-index-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD Rental Index</a> gives the average rent for a given area, property type and size. It is also the benchmark for how far a landlord can raise rent when a tenancy is renewed, so a rent far above it is hard to sustain over time.",
          "Compare like with like: the same community, a similar building age, size and view, and long lets rather than holiday lets. Rents in a brand-new building often start lower while the community is still being finished and many units are being let at once.",
          "Then look at the price side. Compare the per-square-foot price with recent transactions for similar completed units in the same area, so you know whether the yield is low because rents are soft or because the launch price is high."
        ]
      },
      {
        id: "faqs",
        heading: "Rental yield on off-plan: common questions",
        paragraphs: [],
        faqs: [
          {
            question: "What is a good rental yield in Dubai?",
            answer: "There is no single good number, because yields vary by area, building and unit type, and they change with the market. Compare net yields, not gross, against the cost of your money, whether that is a mortgage rate or what your cash would earn elsewhere, and against the capital growth you expect."
          },
          {
            question: "Should I use gross or net yield to compare off-plan projects?",
            answer: "Use gross yield only as a first filter. Decide on net yield, using the same assumptions for every project: the same months empty, the same management fee and each building’s own service charge estimate. Otherwise a project with high service charges can look better than it is."
          },
          {
            question: "Do I include the DLD fee in my yield calculation?",
            answer: "Yes, for net yield. The <a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD registration fee</a> is 4% of the price and is part of what the property cost you, along with admin fees and furnishing. Leaving it out raises your yield on paper but not in your bank account."
          },
          {
            question: "How do I find service charges for a building that is not built yet?",
            answer: "Ask the developer for its estimated service charge per square foot and get it in writing. Then look up completed buildings of a similar type and finish in the same community on the <a href=\"https://dubailand.gov.ae/en/eservices/service-charge-index-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD Service Charge Index</a>. Use the higher figure in your sum."
          },
          {
            question: "Does a post-handover payment plan improve my yield?",
            answer: "It improves your yield on cash invested in the early years, because you have paid less of the price when the rent starts. The total you pay does not fall, and the rent often goes towards the developer’s instalments. Work out what is left each month after the instalment, not just the yield."
          },
          {
            question: "Is short-term letting worth modelling for an off-plan unit?",
            answer: "Model it separately if the building allows it. Holiday homes need a permit and carry extra costs for furnishing, cleaning, platform fees and utilities, and occupancy varies by season. Compare its net result with a long let using cautious occupancy, not the best month of the year."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you buy off-plan for rental income",
        paragraphs: [
          "<ul><li>Ask whether the yield you are shown is gross or net, and whether the rent behind it is achieved or estimated.</li><li>Get the developer’s service charge estimate in writing and check similar completed buildings on the DLD index.</li><li>Add the 4% DLD fee (<a href=\"https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD</a>), admin fees and furnishing to the cost side.</li><li>Allow for empty months, management and a six- to twelve-month handover delay.</li><li>Run a cautious case with a lower rent and higher costs. Only buy if you are comfortable with that result.</li></ul>",
          "Browse current <a href=\"/offplan\">off-plan projects in Dubai</a>, including <a href=\"/offplan/sobha-hartland-ii\">Sobha Hartland II</a> and launches from <a href=\"/developers/emaar\">Emaar</a> and <a href=\"/developers/sobha-realty\">Sobha Realty</a>. For the full buying process, read our <a href=\"/articles/dubai-off-plan-buying-guide\">guide to buying off-plan in Dubai</a>, and see every fee in <a href=\"/articles/dubai-property-buying-costs\">the costs of buying property in Dubai</a>. If you would like us to run the numbers on a specific unit, <a href=\"/contact-us\">get in touch</a>."
        ]
      }
    ]
  },
  'check-off-plan-project-dubai': {
    dateLong: "24 December 2026",
    lastUpdated: "24 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "why-it-matters",
        label: "Why these checks protect you"
      },
      {
        id: "project-status",
        label: "Check 1: Is the project registered, and how far along is it?"
      },
      {
        id: "escrow",
        label: "Check 2: Does the escrow account belong to this project?"
      },
      {
        id: "developer",
        label: "Check 3: What has this developer already delivered?"
      },
      {
        id: "broker-advert",
        label: "Check 4: Is the broker licensed and the advert permitted?"
      },
      {
        id: "paid-vs-built",
        label: "Check 5: How much will you have paid against how much is built?"
      },
      {
        id: "table",
        label: "The five checks at a glance"
      },
      {
        id: "if-wrong",
        label: "If the project stalls or is cancelled"
      },
      {
        id: "faqs",
        label: "Checking an off-plan project: common questions"
      },
      {
        id: "next",
        label: "Before you pay a deposit"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Look the project up on the Dubai Land Department’s free <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> by project name, project number or land number. It shows whether the project is registered, its status and its completion percentage. Then confirm that the escrow account named in your Sale and Purchase Agreement (SPA) belongs to that project, check the broker and the advert, and compare what you will have paid with how much has been built.",
          "All five checks are free. They take less than an hour and should be done before you pay a booking deposit, not after. Each one is set out below, with the official place to run it and what a warning sign looks like."
        ]
      },
      {
        id: "why-it-matters",
        heading: "Why these checks protect you",
        paragraphs: [
          "Off-plan money in Dubai is protected by the escrow system, not by the developer’s promise. The DLD explains in its <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">escrow FAQs</a> that every developer selling off-plan must pay buyers’ money into a bank account opened in the project’s name. The account is run by a bank approved by the Real Estate Regulatory Agency (RERA). The bank releases money only when its engineer has confirmed on site that a construction stage is finished, and, as a general rule, only to pay the project’s contractors, consultants and marketing. The same FAQs say the money in that account cannot be held for the developer’s creditors.",
          "That protection only works if three things are true: the project is registered, your money goes into its escrow account, and you are dealing with licensed people. The checks below confirm each one."
        ]
      },
      {
        id: "project-status",
        heading: "Check 1: Is the project registered, and how far along is it?",
        paragraphs: [
          "The DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> costs nothing and gives an immediate result. You can run it on the DLD website, in the <a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST app</a>, or on WhatsApp by messaging the DLD on 8004488. Search by project name, project number or land number. The project number is usually on the reservation form or in the SPA, so ask for it.",
          "<ul><li><strong>No result:</strong> try the land number. If nothing appears under any search, ask the developer for the project’s registration details before you pay anything.</li><li><strong>Developer name:</strong> it should match the seller named in the SPA. A different company name needs a written explanation, such as a group company or joint venture.</li><li><strong>Status and completion percentage:</strong> the DLD bases completion figures on inspections. Compare them with the brochure’s handover date. A project still at a low percentage with an early handover date is likely to slip.</li></ul>"
        ]
      },
      {
        id: "escrow",
        heading: "Check 2: Does the escrow account belong to this project?",
        paragraphs: [
          "The <a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST app</a> shows registered owners their project’s escrow account number, completion percentage, site photos and payments due. Before you own anything there, ask the developer for the escrow bank and account number in writing. Check that the SPA and every payment request carry the same details.",
          "<ul><li>Pay only into the project escrow account named in the SPA, never into a broker’s, a personal or an unrelated company account.</li><li>Keep every receipt. They are your record if a payment is ever disputed.</li><li>If someone asks you to pay a “reservation fee” into any other account to hold a unit, treat it as a warning sign.</li></ul>",
          "The escrow law also builds in a defects guarantee. The DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">escrow FAQs</a> say 5% of the amount paid into escrow is held for one year after completion, to cover defects found at completion or in the first year after handover."
        ]
      },
      {
        id: "developer",
        heading: "Check 3: What has this developer already delivered?",
        paragraphs: [
          "Registration tells you the project exists. It does not tell you how the developer builds. For that, look at projects the developer has already finished.",
          "<ul><li>Search two or three of their earlier projects on the Project Status Enquiry and note which are complete.</li><li>Compare the handover dates first advertised with the actual completion. Owners’ forums and older launch adverts help here.</li><li>Visit a finished building if you can: look at common areas, lifts and finishes after a few years of use.</li><li>Read the delay clause in the SPA: what counts as a delay, what grace period the developer has, and what you are entitled to if it is missed.</li></ul>",
          "<p>Our <a href=\"/developers/emaar\">Emaar</a> and <a href=\"/developers/sobha-realty\">Sobha Realty</a> profiles list the projects we currently have stock for, so you can compare current launches with earlier work.</p>"
        ]
      },
      {
        id: "broker-advert",
        heading: "Check 4: Is the broker licensed and the advert permitted?",
        paragraphs: [
          "Property adverts in Dubai need a permit from the DLD’s Trakheesi system, and the <a href=\"https://dubailand.gov.ae/en/eservices/request-a-real-estate-permit\" target=\"_blank\" rel=\"noopener noreferrer\">DLD permit rules</a> cover online, print, outdoor and social adverts, open houses and launch events. The same rules bar exhibitions from showing Dubai off-plan projects that are not registered with the DLD’s Escrow Account Department. A launch event held without that registration is a warning sign in itself.",
          "Check that the broker and the brokerage appear on the DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/licensed-real-estate-brokers/\" target=\"_blank\" rel=\"noopener noreferrer\">list of licensed real estate brokers</a> and that the name on the broker card matches the company on your paperwork."
        ]
      },
      {
        id: "paid-vs-built",
        heading: "Check 5: How much will you have paid against how much is built?",
        paragraphs: [
          "This is the check most buyers skip. Escrow limits what the developer can draw from the account, but your own exposure depends on the payment plan. If the plan asks for most of the price early, a delay leaves more of your money tied up in an unfinished building.",
          "<p><strong>Worked example (illustrative figures only, not a real project):</strong> a one-bedroom apartment at AED 1,600,000 on a 60/40 plan.</p>",
          "<table><thead><tr><th>Stage</th><th>Plan asks for</th><th>Paid to date</th><th>Share of price paid</th></tr></thead><tbody><tr><td>Booking</td><td>20% (AED 320,000)</td><td>AED 320,000</td><td>20%</td></tr><tr><td>30% built</td><td>10% (AED 160,000)</td><td>AED 480,000</td><td>30%</td></tr><tr><td>60% built</td><td>20% (AED 320,000)</td><td>AED 800,000</td><td>50%</td></tr><tr><td>Handover</td><td>40% (AED 640,000)</td><td>AED 1,600,000</td><td>100%</td></tr></tbody></table>",
          "After the booking deposit, this plan never asks for more than has been built, which is what you want to see. Now compare a plan that asks for 50% within the first year while the DLD shows the project at 10%. That leaves AED 800,000 paid against a building that has barely started. If the plan runs well ahead of the completion figure, ask why before you sign. The DLD fee and other purchase costs come on top: see our <a href=\"/articles/dubai-property-buying-costs\">Dubai property buying costs guide</a>.",
          "<figure><img src=\"/images/articles/off-plan-project-checks-desk.jpg\" alt=\"A property contract with a pen and reading glasses on a desk beside a phone and a small architectural model of an apartment block, in soft window light\" loading=\"lazy\" width=\"1920\" height=\"1080\" style=\"width:100%;height:auto;border-radius:12px\" /></figure>"
        ]
      },
      {
        id: "table",
        heading: "The five checks at a glance",
        paragraphs: [
          "<table><thead><tr><th>Check</th><th>Where to run it</th><th>Warning sign</th></tr></thead><tbody><tr><td>Project registered and progressing</td><td><a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD Project Status Enquiry</a>, Dubai REST or WhatsApp 8004488</td><td>No result under name, project number or land number</td></tr><tr><td>Escrow account</td><td>SPA and payment requests; Dubai REST once you own the unit</td><td>Request to pay into any account other than the project escrow account</td></tr><tr><td>Developer record</td><td>Status of earlier projects; SPA delay clause</td><td>Repeated late handovers; vague delay clause</td></tr><tr><td>Broker and advert</td><td><a href=\"https://dubailand.gov.ae/en/eservices/licensed-real-estate-brokers/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD licensed brokers list</a>; Trakheesi permit on the advert</td><td>No permit, or a name that does not match your paperwork</td></tr><tr><td>Paid vs built</td><td>Payment plan against the DLD completion percentage</td><td>Plan runs well ahead of construction</td></tr></tbody></table>"
        ]
      },
      {
        id: "if-wrong",
        heading: "If the project stalls or is cancelled",
        paragraphs: [
          "The DLD says in its <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">FAQs</a> that it cannot end a contract between a buyer and a developer at the buyer’s request. A buyer who wants out of a project that is late but not cancelled has to go to court, although the DLD can try to settle the dispute amicably. If RERA cancels a project, its escrow account passes to the DLD’s project liquidation section, which asks the developer to return buyers’ money within 60 days of the cancellation decision. RERA can extend that period, and if the developer does not comply the matter goes to court.",
          "In practice the escrow account is why money can be returned at all, which is why Check 2 matters most. For a decision on a specific contract, take advice from a lawyer licensed in Dubai."
        ]
      },
      {
        id: "faqs",
        heading: "Checking an off-plan project: common questions",
        paragraphs: [],
        faqs: [
          {
            question: "How do I check the status of an off-plan project in Dubai?",
            answer: "Use the Dubai Land Department’s Project Status Enquiry on its website, in the Dubai REST app or on WhatsApp at 8004488. Search by project name, project number or land number. It is free, and the result shows the project’s details, status and completion percentage."
          },
          {
            question: "Is the DLD project status check free?",
            answer: "Yes. The DLD lists no fee and no documents for the Project Status Enquiry, and the result is immediate. You do not need to own a unit in the project to run it."
          },
          {
            question: "How do I know my payment is going into escrow?",
            answer: "Ask the developer for the escrow bank and account number in writing and check that it matches the SPA and every payment request. Pay only into that account. Once you are a registered owner, the Dubai REST app shows the project’s escrow account number and the payments due."
          },
          {
            question: "Can a developer use my deposit for another project?",
            answer: "It should not. Under the escrow system, buyers’ money is paid into an account opened in the project’s name, and the trustee bank releases it, as a general rule, only to pay that project’s contractors, consultants and marketing, after its engineer confirms progress on site."
          },
          {
            question: "What happens to my money if an off-plan project is cancelled?",
            answer: "The escrow account passes to the DLD’s project liquidation section, which asks the developer to repay buyers within 60 days of the cancellation decision. RERA can extend that period, and unresolved cases go to court. If the project is late but not cancelled, the DLD cannot end your contract for you."
          },
          {
            question: "Does a high completion percentage mean handover is close?",
            answer: "Not always. The last stages, such as finishes, building services, inspections and the completion certificate, can take months even after the structure looks finished. Use the completion percentage to judge progress, and the SPA’s delay terms to judge what you are owed if the date slips."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you pay a deposit",
        paragraphs: [
          "<ul><li>Run the project through the DLD Project Status Enquiry and screenshot the result with the date.</li><li>Get the escrow bank and account number in writing and match them to the SPA.</li><li>Check the broker on the DLD licensed brokers list and look for a Trakheesi permit on the advert.</li><li>Look at two or three of the developer’s finished projects.</li><li>Map the payment plan against the completion percentage, and read the delay clause.</li></ul>",
          "<p>For the full purchase process, from reservation to title deed, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. To compare how plans spread your payments, see <a href=\"/articles/dubai-off-plan-payment-plans-explained\">Dubai off-plan payment plans explained</a>. You can browse registered launches in our <a href=\"/offplan\">off-plan catalogue</a>, including <a href=\"/offplan/sobha-hartland-ii\">Sobha Hartland II</a>. If you would like us to run these checks on a project you are considering, <a href=\"/contact-us\">contact our team</a>.</p>"
        ]
      }
    ]
  },
  'off-plan-handover-snagging-dubai': {
    dateLong: "24 December 2026",
    lastUpdated: "24 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "order",
        label: "From completion notice to title deed: the order of events"
      },
      {
        id: "warranty",
        label: "The warranty clock: what the developer must fix, and for how long"
      },
      {
        id: "snagging",
        label: "How to snag the unit"
      },
      {
        id: "area",
        label: "Check the area before you take the keys"
      },
      {
        id: "money",
        label: "Worked example: what falls due at handover on an AED 1.6 million apartment"
      },
      {
        id: "after",
        label: "After the keys: reporting defects in the first year"
      },
      {
        id: "faqs",
        label: "Off-plan handover: common questions"
      },
      {
        id: "next",
        label: "Before you take the keys"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Inspect the unit before you accept the keys, list every defect in writing, and keep the date you took possession. Under <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=17\" target=\"_blank\" rel=\"noopener noreferrer\">Article 40 of Dubai Law No. 6 of 2019</a>, the developer must fix defects in the building’s structure for ten years from the project’s completion certificate, and defective installations such as electrical, plumbing and air-conditioning works for one year from the date the unit is handed over to you. A contract term that cuts those periods down is void.",
          "Handover is also when the larger off-plan payments fall due, service charges start and your Oqood registration becomes a title deed. Below: each step in order, what to test on inspection day, and the money on a typical apartment."
        ]
      },
      {
        id: "order",
        heading: "From completion notice to title deed: the order of events",
        paragraphs: [
          "Details vary and are set by your Sale and Purchase Agreement (SPA), but most Dubai off-plan handovers follow this sequence.",
          "<ol><li><strong>Completion.</strong> The building receives its completion certificate. The Dubai Land Department (DLD) <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">explains</a> that 5% of the project’s escrow money is then held back for a year as a guarantee against defects.</li><li><strong>Handover notice.</strong> The developer writes to tell you the unit is ready and states what you owe: the final instalment, any service charges it collects in advance, and utility set-up steps.</li><li><strong>Inspection (snagging).</strong> You, or an inspector you appoint, walk the unit and list defects. The developer fixes them before you sign the handover form, or agrees in writing to fix them afterwards.</li><li><strong>Final payment and keys.</strong> You pay what is due, sign the handover documents and collect the keys and access cards. This date starts the one-year clock on installations.</li><li><strong>Title deed.</strong> For a buyer who has met the contract’s obligations, the developer applies through the DLD’s Oqood portal to <a href=\"https://dubailand.gov.ae/en/eservices/request-to-complete-the-initial-procedures-data/\" target=\"_blank\" rel=\"noopener noreferrer\">complete the initial registration</a>. The DLD lists the output as an electronic title deed and map, with an expected completion time of six business days.</li></ol>",
          "If you are financing the final payment with a mortgage, start the bank’s valuation and approval early. Our <a href=\"/articles/dubai-off-plan-payment-plans-explained\">guide to off-plan payment plans</a> shows how much of the price typically sits at handover."
        ]
      },
      {
        id: "warranty",
        heading: "The warranty clock: what the developer must fix, and for how long",
        paragraphs: [
          "Dubai’s jointly owned property law sets two liability periods for apartments and other units in shared buildings. Both appear in Article 40 of Law No. 6 of 2019, published by the DLD in its <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=17\" target=\"_blank\" rel=\"noopener noreferrer\">real estate legislation book</a>.",
          "<table><thead><tr><th>What fails</th><th>Developer liable for</th><th>Clock starts</th></tr></thead><tbody><tr><td>Structural parts: foundations, columns, structural walls, ceilings, staircases</td><td>10 years</td><td>Date of the project’s completion certificate</td></tr><tr><td>Installations: mechanical and electrical works, sanitary and sewerage installations, and similar</td><td>1 year</td><td>Date the unit is handed over to you. If you decline to take possession, it runs from the completion certificate instead</td></tr></tbody></table>",
          "Two details matter in practice. First, the one-year period for installations starts at handover, so the faults you find in the first twelve months of living in or letting the unit are the ones the developer must repair. Second, if you put off taking the keys, the law says the clock starts from the completion certificate anyway. Delaying handover does not extend your cover; it uses it up.",
          "The same article keeps any warranties given under other legislation, and makes void any later agreement that contradicts it. Read your SPA’s defects clause with that in mind, and keep the manufacturer warranties for appliances the developer hands over."
        ]
      },
      {
        id: "snagging",
        heading: "How to snag the unit",
        paragraphs: [
          "A snag is any defect or unfinished item. Find them while the contractor is still on site, before you sign anything saying the unit was accepted in good condition. Allow two to three hours and bring a torch, a phone charger to test sockets, a tape measure and a notebook.",
          "<ul><li><strong>Water:</strong> run every tap and shower for several minutes; check pressure, hot water, drainage and leaks under sinks. Look for stains on ceilings below wet areas.</li><li><strong>Electrics:</strong> test every socket, switch and light, and check the board is labelled.</li><li><strong>Air conditioning:</strong> run each unit; check it cools, the thermostat responds and drains do not drip.</li><li><strong>Doors and windows:</strong> open, close and lock each one; look for gaps in seals and scratched glass.</li><li><strong>Surfaces:</strong> hollow or uneven tiles, cracked grout, paint runs and missing sealant around wet areas.</li><li><strong>Kitchen:</strong> doors and drawers aligned, appliances working, extractor venting.</li><li><strong>Balcony and extras:</strong> drainage falls away from the door, railings are firm, parking and storage match the SPA.</li></ul>",
          "<figure><img src=\"/images/articles/off-plan-handover-snagging-inspection.jpg\" alt=\"A person holding a clipboard shines a torch along the frame of a glass door in an empty new apartment, in daylight\" loading=\"lazy\" width=\"2048\" height=\"1152\" style=\"border-radius:1rem;width:100%;height:auto\" /><figcaption style=\"font-size:0.85em;opacity:0.75;margin-top:0.5rem\">Number each snag on the floor plan and photograph it before you sign the handover form.</figcaption></figure>",
          "Photograph each snag, number it on a floor plan and send the list to the developer in writing. Ask for a repair date for each item and a re-inspection before you sign. If you must sign first, write the outstanding snags on the form or attach the list, and keep a copy.",
          "Professional snagging firms are common, especially for villas and buyers abroad. Fees vary, so ask for a fixed quote and a sample report."
        ]
      },
      {
        id: "area",
        heading: "Check the area before you take the keys",
        paragraphs: [
          "Measure the unit against the floor plan in your SPA. The difference matters beyond the price: under <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=13\" target=\"_blank\" rel=\"noopener noreferrer\">Article 25 of Law No. 6 of 2019</a>, your share of the building’s service charges is calculated from the area of your unit as recorded in the Real Property Register. Whatever area goes on the title deed is the one you will pay service charges on every year.",
          "Most SPAs allow some variation in the final area and say what happens beyond it. The percentage and any price adjustment differ between contracts, so read that clause first and raise any shortfall in writing before the title deed is issued."
        ]
      },
      {
        id: "money",
        heading: "Worked example: what falls due at handover on an AED 1.6 million apartment",
        paragraphs: [
          "Take an illustrative AED 1,600,000 one-bedroom apartment of 850 sq ft, bought on a 60/40 plan: 60% paid during construction and 40% on handover. The DLD registration fee was paid when the sale was first registered in Oqood. The DLD figures below come from its <a href=\"https://dubailand.gov.ae/en/eservices/request-to-complete-the-initial-procedures-data/\" target=\"_blank\" rel=\"noopener noreferrer\">title deed service page</a>. The service-charge rate is an example only.",
          "<table><thead><tr><th>Item</th><th>Amount (AED)</th><th>Basis</th></tr></thead><tbody><tr><td>Final instalment (40%)</td><td>640,000</td><td>Your payment plan</td></tr><tr><td>Title deed fee</td><td>250</td><td>DLD, where the registration fee was already collected</td></tr><tr><td>Map fee</td><td>250</td><td>DLD, per unit</td></tr><tr><td>Knowledge and innovation fees</td><td>20</td><td>DLD, AED 10 each</td></tr><tr><td>First year’s service charges (illustrative AED 18 per sq ft × 850 sq ft)</td><td>15,300</td><td>Example rate; check the real one on the <a href=\"https://dubailand.gov.ae/en/eservices/service-charge-index-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD Service Charge Index</a></td></tr><tr><td><strong>Total to budget</strong></td><td><strong>655,820</strong></td><td>Before utility deposits, furnishing and any mortgage costs</td></tr></tbody></table>",
          "Some developers include the first year’s service charges in the handover statement; others leave billing to the owners’ association’s management company. Either way, ask for the approved rate and check it against the index. Utility deposits and any snagging inspector are extra. For the full cost picture, see our <a href=\"/articles/dubai-property-buying-costs\">guide to Dubai property buying costs</a>."
        ]
      },
      {
        id: "after",
        heading: "After the keys: reporting defects in the first year",
        paragraphs: [
          "Keep a log from the day you take possession: what failed, when, photos, and the date you reported it. Report every fault in writing, because the one-year period for installations runs from handover whether or not you have moved in or let the unit. Cracks in structural walls, ceilings or columns fall under the ten-year period; report them to the developer and the building management in writing.",
          "Service charges are not a lever for either side. Under <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=14\" target=\"_blank\" rel=\"noopener noreferrer\">Articles 28 and 29</a> of the same law, an owner may not refuse to pay approved service charges, and a developer or management company must not stop an owner taking possession of or using the unit to force payment outside the law’s procedures. If a defect dispute stalls, take advice from a lawyer licensed in Dubai before withholding anything."
        ]
      },
      {
        id: "faqs",
        heading: "Off-plan handover: common questions",
        paragraphs: [],
        faqs: [
          {
            question: "How long is the developer liable for defects in Dubai?",
            answer: "Under Article 40 of Dubai Law No. 6 of 2019, ten years from the project’s completion certificate for structural defects, and one year from the date the unit is handed over to you for installations such as electrical, plumbing and air-conditioning works. A contract clause that shortens these periods is void."
          },
          {
            question: "Does delaying handover extend my warranty?",
            answer: "No. If an owner declines to take possession, the one-year period for installations runs from the project’s completion certificate instead of the handover date. Putting off the keys uses up your cover rather than saving it."
          },
          {
            question: "Should I sign the handover form if there are still snags?",
            answer: "Ideally, only after the snags are fixed and re-inspected. If the developer requires a signature first, write the outstanding defects on the form or attach your numbered list, get it acknowledged, and keep a copy. That record is your proof that the defects existed at handover."
          },
          {
            question: "How much does the title deed cost after off-plan handover?",
            answer: "Where the DLD registration fee was already paid at the Oqood stage, the DLD lists AED 250 for the title deed, AED 250 for the unit map, and AED 10 each in knowledge and innovation fees. The developer applies through the Oqood portal, and the DLD expects to issue it in six business days."
          },
          {
            question: "When do I start paying service charges on an off-plan unit?",
            answer: "Normally from handover, when the unit becomes yours to use, although some SPAs set a different date or have the developer pay for a period. Your share is calculated from the unit area in the Real Property Register. Check the approved rate on the DLD Service Charge Index."
          },
          {
            question: "Who keeps 5% of the escrow money after completion?",
            answer: "The escrow bank. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD explains</a> that 5% of the amount in the project’s escrow account is held for one year after completion, as a guarantee that the developer or contractor fixes defects visible at completion or appearing within a year of handover."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you take the keys",
        paragraphs: [
          "<ul><li>Check the project’s completion percentage on the DLD <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a>.</li><li>Read the SPA’s handover, area-variation and defects clauses before the notice arrives.</li><li>Check the handover statement line by line against your payment plan.</li><li>Snag the unit, or appoint an inspector, and send a numbered, photographed list in writing.</li><li>Measure the unit and raise any shortfall before the title deed is issued.</li><li>Record the handover date: your one-year cover on installations starts there.</li><li>Look up the building on the Service Charge Index and budget for the first year.</li><li>Check the name, unit number and area on the title deed, which you can also see in the <a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST app</a>.</li></ul>",
          "<p>For the whole journey from reservation to title deed, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. If you are choosing a project now, compare completion dates in our <a href=\"/offplan\">off-plan catalogue</a>, such as <a href=\"/offplan/emaar-rosehill\">Emaar Rosehill</a>, or see current projects from <a href=\"/developers/emaar\">Emaar</a> and <a href=\"/developers/sobha-realty\">Sobha Realty</a>. Approaching handover on a unit you already own? <a href=\"/contact-us\">Contact our team</a> and we will talk you through the handover statement.</p>"
        ]
      }
    ]
  },
  'off-plan-handover-delay-dubai': {
    dateLong: "24 December 2026",
    lastUpdated: "24 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "status",
        label: "First, find out what kind of delay you have"
      },
      {
        id: "spa",
        label: "What your SPA says about the date"
      },
      {
        id: "payments",
        label: "Should you stop paying instalments?"
      },
      {
        id: "money",
        label: "Worked example: what a nine-month delay costs on an AED 1.6 million apartment"
      },
      {
        id: "options",
        label: "Your options: negotiate, sell, terminate or wait"
      },
      {
        id: "faqs",
        label: "Delayed off-plan handover: common questions"
      },
      {
        id: "next",
        label: "Before you chase the developer"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "A late handover does not, on its own, give you an automatic refund or a fixed amount of compensation in Dubai. What you can do depends on three things: the completion date and extension clause in your Sale and Purchase Agreement (SPA), how far the building has actually progressed, and whether the Real Estate Regulatory Agency (RERA) has started to cancel the project.",
          "If RERA cancels the project, the Dubai Land Department (DLD) <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">says</a> the developer is asked to return buyers’ money within 60 days of the cancellation decision, a period RERA can extend. If the project is late but not cancelled, the DLD cannot end your contract for you: that is a matter for the courts. Keep paying what the SPA requires while you take advice, because stopping can put you in default."
        ]
      },
      {
        id: "status",
        heading: "First, find out what kind of delay you have",
        paragraphs: [
          "Look the project up on the DLD <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> or in the <a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST app</a>. Both show the completion percentage and escrow details. Check monthly and save screenshots: a rising percentage is a very different case from one that has not moved for six months.",
          "<table><thead><tr><th>What you see</th><th>Who decides</th><th>What you can do</th></tr></thead><tbody><tr><td>Late, but completion keeps rising</td><td>Your SPA (completion date, grace period, compensation clause)</td><td>Ask for a revised date in writing, check whether the SPA pays anything for the delay, and plan your handover cash or mortgage around the new date.</td></tr><tr><td>Stalled: completion flat for months</td><td>RERA, which monitors progress and can give the developer a period to correct it</td><td>Report it to the DLD, keep records, and consider a formal technical report on the project.</td></tr><tr><td>Under cancellation</td><td>RERA, through a committee that reviews incomplete projects</td><td>No refund yet. The DLD says this stage can take at least three months.</td></tr><tr><td>Cancelled</td><td>RERA and the DLD’s project liquidation team; disputes go to the Dubai Courts</td><td>Money in escrow is paid out to buyers in full or pro rata, and the developer is asked to refund within 60 days (extendable).</td></tr><tr><td>Not cancelled, but you want out</td><td>The real estate court</td><td>The DLD can mediate but cannot terminate the contract at your request.</td></tr></tbody></table>",
          "Source: DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">frequently asked questions</a> (escrow, stalled and cancelled projects), read 23 December 2026.",
          "If you need an independent figure, the DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">FAQ</a> says an investor can ask RERA’s technical auditor for a completion report on their unit or villa, for an audit fee of AED 15,000. The free status enquiry is usually enough to tell which row you are in."
        ]
      },
      {
        id: "spa",
        heading: "What your SPA says about the date",
        paragraphs: [
          "The SPA decides most delay questions. Read four clauses before you call anyone.",
          "<ul><li><strong>Anticipated completion date.</strong> Some SPAs give a fixed date; many give an estimated quarter or say the date is indicative.</li><li><strong>Grace or extension period.</strong> Many SPAs let the developer finish later than the anticipated date without penalty for a set period. The length varies by contract, so do not assume a standard figure.</li><li><strong>Delay compensation.</strong> Some pay a set amount per month beyond the grace period; many pay nothing. If yours is silent, a claim rests on general law and a proven loss.</li><li><strong>Events outside the developer’s control.</strong> Look for a force majeure clause and what it covers.</li></ul>",
          "The implementing bylaw of Law No. 13 of 2008 (Executive Council Resolution No. 6 of 2010, as published in the DLD’s <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=54\" target=\"_blank\" rel=\"noopener noreferrer\">2014 legislation compilation</a>) lists some events treated as beyond the developer’s control. They include land expropriated for public use, a government suspension for re-planning, utility lines or structures found on site, and boundary changes by the master developer. The same bylaw lets a buyer <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=53\" target=\"_blank\" rel=\"noopener noreferrer\">apply to the competent court</a> to end the contract in set cases, such as material changes to the agreed specification or a unit found unfit for use at handover because of material defects, plus any other case allowed by the general principles of law. That compilation predates later amendments, so check the current text with a lawyer before relying on it."
        ]
      },
      {
        id: "payments",
        heading: "Should you stop paying instalments?",
        paragraphs: [
          "Not without legal advice. Stopping payments is the most common mistake buyers make when a project runs late. A developer’s remedies for a buyer who misses instalments are set out in Law No. 13 of 2008 and its amendments and in your SPA, and a missed payment can move you from the party with a complaint to the party in default.",
          "Your exposure depends on the plan structure.",
          "<ul><li><strong>Construction-linked plans</strong> (for example 60/40, with instalments due at completion milestones) slow down on their own when the build slows, because the next milestone is not reached.</li><li><strong>Date-linked plans</strong> (for example a fixed monthly or quarterly amount) keep running whatever happens on site. On a stalled project this is where buyers end up having paid well ahead of the building.</li></ul>",
          "If your plan is date-linked and the build has stalled, write to the developer to ask whether instalments can be paused or re-aligned to progress, and keep a copy. Pay only into the project’s escrow account, which the DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">describes</a> as the account for that project, and never to a personal or other company account."
        ]
      },
      {
        id: "money",
        heading: "Worked example: what a nine-month delay costs on an AED 1.6 million apartment",
        paragraphs: [
          "Illustrative figures only, not a real project or an offer. A buyer agrees to pay AED 1,600,000 for a one-bedroom apartment. The plan is date-linked: 10% at booking, then 1% a month, with the balance at handover. The SPA sets an anticipated completion date and has no delay compensation clause. The project finishes nine months late.",
          "<table><thead><tr><th>Item</th><th>If the buyer plans to live in it</th><th>If the buyer plans to let it</th></tr></thead><tbody><tr><td>Extra rent paid elsewhere (illustrative AED 8,000 a month)</td><td>AED 72,000</td><td>–</td></tr><tr><td>Rent not received (illustrative AED 7,000 a month)</td><td>–</td><td>AED 63,000</td></tr><tr><td>Instalments still paid during the delay (1% a month)</td><td>AED 144,000</td><td>AED 144,000</td></tr><tr><td>Mortgage approval to renew, if it expires before handover</td><td>Time and possibly fees</td><td>Time and possibly fees</td></tr></tbody></table>",
          "The AED 144,000 in instalments is not a loss: it is part of the price, paid earlier than the buyer hoped. The real cost is the AED 63,000 to AED 72,000 of rent, plus the cost of having that money tied up for longer. Whether any of it can be recovered depends on the SPA and on what a court accepts as a proven loss.",
          "Now test paid against built. Suppose that, at the delayed date, the buyer has paid 40% (AED 640,000) but the DLD status enquiry shows 30% complete. The buyer is ahead of the building. That gap is the number to raise with the developer, and the number to watch every month.",
          "<img src=\"/images/articles/off-plan-handover-delay-calendar.jpg\" alt=\"A wall calendar with several months crossed out, beside a hard hat and a rolled set of building plans on a desk in a site office, in soft daylight\" loading=\"lazy\" />"
        ]
      },
      {
        id: "options",
        heading: "Your options: negotiate, sell, terminate or wait",
        paragraphs: [
          "<ol><li><strong>Negotiate.</strong> Ask for a written revised completion date and, if the delay is long, a concession such as a waived instalment, a re-aligned plan or a fee waiver. Get anything agreed in a signed addendum.</li><li><strong>Sell before handover.</strong> You can often assign the contract to another buyer, but most developers only allow it once a set share of the price is paid, and a late project can be harder to sell. See <a href=\"/articles/selling-off-plan-property-before-handover-dubai\">selling off-plan before handover</a>.</li><li><strong>Ask a court to end the contract.</strong> The DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">says</a> it cannot terminate a contract at an investor’s request; a buyer who wants out of a project that is not cancelled has to go to the real estate court, with the DLD limited to trying to settle the dispute amicably.</li><li><strong>Wait for the liquidation process.</strong> If RERA cancels the project, the DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">explains</a> that its liquidation section takes the escrow money into a DLD trust account and pays it to buyers in full or in proportion, depending on what is left. Refunds owed by the developer are due within 60 days of the cancellation decision unless RERA extends that, and the matter goes to court if the developer does not pay.</li></ol>",
          "Which route fits depends on the length of the delay, paid against built, and whether you need the home soon or are holding long term."
        ]
      },
      {
        id: "faqs",
        heading: "Delayed off-plan handover: common questions",
        paragraphs: [],
        faqs: [
          {
            question: "Is the developer allowed to hand over late?",
            answer: "Often, within limits. Many SPAs give an anticipated completion date plus a grace or extension period. A handover inside that period is usually not a breach. Read your own SPA, because the length of the period and any compensation vary by contract."
          },
          {
            question: "Can I get my money back if the handover is delayed?",
            answer: "Not automatically. If RERA cancels the project, the DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">says</a> the developer is asked to refund buyers within 60 days of the decision, which RERA can extend. If the project is only late, the DLD cannot terminate your contract; a refund then needs agreement with the developer or a court ruling."
          },
          {
            question: "How do I check how far behind a project is?",
            answer: "Use the DLD <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> or the Dubai REST app, which show the completion percentage and escrow details. Check monthly and keep screenshots. For a formal figure, the DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">FAQ</a> says RERA’s technical auditor can report on a unit for an audit fee of AED 15,000."
          },
          {
            question: "Can I stop paying until the developer catches up?",
            answer: "Not without legal advice. Missing instalments can put you in default under your SPA and Dubai law, which weakens your position. If your plan is date-linked and the build has stalled, ask the developer in writing to pause or re-align payments to progress."
          },
          {
            question: "What happens to my money if the project is cancelled?",
            answer: "The DLD <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">explains</a> that its liquidation section moves the money from the project’s escrow account into a DLD trust account and pays it to buyers in full or in proportion, depending on what is available. The cancellation process itself can take at least three months."
          },
          {
            question: "Can I sell my unit while the project is delayed?",
            answer: "Usually, by assigning the contract to a new buyer, once you have paid the share of the price your developer requires for resale. A late project may sell at a discount."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you chase the developer",
        paragraphs: [
          "<ul><li>Look the project up on the DLD status enquiry and save the completion percentage with the date.</li><li>Find the anticipated completion date, grace period and any delay compensation in your SPA.</li><li>List what you have paid, and compare it with the completion percentage.</li><li>Keep paying what the SPA requires until you have legal advice.</li><li>Put every request and promise in writing.</li></ul>",
          "For the full purchase process, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>, and for how plan structures change your exposure, <a href=\"/articles/dubai-off-plan-payment-plans-explained\">Dubai off-plan payment plans explained</a>. When you compare new projects, look at each developer’s finished buildings. Our <a href=\"/developers/emaar\">Emaar</a> and <a href=\"/developers/sobha-realty\">Sobha Realty</a> pages show their current projects with us, and the <a href=\"/offplan\">off-plan catalogue</a> shows current launches. If your project is running late and you want a second view, <a href=\"/contact-us\">talk to us</a>."
        ]
      }
    ]
  },
  'can-foreigners-buy-property-dubai-freehold': {
    dateLong: "24 December 2026",
    lastUpdated: "24 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "who",
        label: "1. Who can buy, and what you do not need"
      },
      {
        id: "rights",
        label: "2. Freehold, usufruct and long lease: what you actually own"
      },
      {
        id: "areas",
        label: "3. Where foreigners can buy, and how to check a plot"
      },
      {
        id: "free-zone",
        label: "4. Freehold is not the same as free zone"
      },
      {
        id: "off-plan",
        label: "5. Buying off-plan as a foreigner"
      },
      {
        id: "example",
        label: "6. Worked example: a non-resident buying an AED 2.4 million off-plan apartment"
      },
      {
        id: "faqs",
        label: "Foreign ownership in Dubai: common questions"
      },
      {
        id: "next",
        label: "Before you reserve a unit"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Yes. A foreigner can buy property in Dubai, including off-plan, whether or not they live in the UAE. The limit is on where, not on who. Under <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=141\" target=\"_blank\" rel=\"noopener noreferrer\">Article 4 of Law No. 7 of 2006</a>, non-UAE nationals may hold freehold title with no time limit, or a usufruct or lease of up to 99 years, only in areas the Ruler has designated for foreign ownership. Outside those areas, ownership is kept for UAE and GCC nationals and their companies.",
          "The UAE government’s own guidance <a href=\"https://u.ae/en/information-and-services/moving-to-the-uae/expatriates-buying-a-property-in-the-uae\" target=\"_blank\" rel=\"noopener noreferrer\">confirms</a> that both non-residents and expatriate residents can buy in the designated areas, that the Dubai Land Department (DLD) issues the title deed, and that there is no age limit. So the question to ask about any unit is not “am I allowed?” but “which right is being sold, and is this plot designated for it?”"
        ]
      },
      {
        id: "who",
        heading: "1. Who can buy, and what you do not need",
        paragraphs: [
          "Dubai’s property law sorts buyers into two groups. UAE nationals, nationals of other Gulf Cooperation Council states, companies wholly owned by them and public joint stock companies can own anywhere in the emirate. Everyone else can own in the designated areas.",
          "<ul><li><strong>You do not need a residence visa.</strong> The <a href=\"https://u.ae/en/information-and-services/moving-to-the-uae/expatriates-buying-a-property-in-the-uae\" target=\"_blank\" rel=\"noopener noreferrer\">official UAE guidance</a> names foreigners who do not live in the country as eligible buyers.</li><li><strong>You do not need a local partner or sponsor</strong> to hold a unit in a designated area in your own name.</li><li><strong>Buying does not make you a resident.</strong> A visa through property is a separate application with its own conditions. Our guide to the <a href=\"/articles/uae-golden-visa-through-property\">UAE Golden Visa through property</a> covers what qualifies.</li></ul>",
          "Buying through a company adds paperwork that depends on where the company is registered. Ask the DLD or a registration trustee office what it needs before you sign."
        ]
      },
      {
        id: "rights",
        heading: "2. Freehold, usufruct and long lease: what you actually own",
        paragraphs: [
          "“Freehold” is used loosely in adverts. In law, a foreign buyer in Dubai can be sold one of three different rights, and they are not worth the same.",
          "<table><thead><tr><th>Right</th><th>What you hold</th><th>How long</th><th>DLD registration fee</th></tr></thead><tbody><tr><td>Freehold</td><td>The unit, or the land and building, outright. You can sell, let, mortgage or leave it to heirs.</td><td>No time limit</td><td>2% of the sale value from the seller and 2% from the buyer</td></tr><tr><td>Usufruct or long lease</td><td>The right to use and benefit from a property that someone else owns</td><td>Up to 99 years</td><td>2% of the rental value from the owner and 2% from the lessee</td></tr><tr><td>Musataha</td><td>The right to build on someone else’s land and benefit from the building</td><td>Up to 50 years</td><td>1% for registration</td></tr></tbody></table>",
          "Source: <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=141\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 7 of 2006, Article 4</a> for the rights and the 99-year limit; the DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">initial sale registration</a> and <a href=\"https://dubailand.gov.ae/en/eservices/usufruct-musataha-right-registration-application/\" target=\"_blank\" rel=\"noopener noreferrer\">usufruct and musataha registration</a> service pages for the fees and the musataha term, read on 24 December 2026. The law is quoted from the DLD’s 2014 English compilation, so check the current text before relying on a term limit.",
          "Most homes sold to foreign buyers in the established communities are freehold. Long leases turn up on older plots and in a few master developments. A lease is a wasting asset: the fewer years left, the harder it is to resell or finance. Ask for the remaining term in writing.",
          "<img src=\"/images/articles/foreign-buyer-dubai-title-documents.jpg\" alt=\"A blank property document folder, a passport, a set of keys and a pen laid out on a pale stone desk in soft daylight\" loading=\"lazy\" />"
        ]
      },
      {
        id: "areas",
        heading: "3. Where foreigners can buy, and how to check a plot",
        paragraphs: [
          "The designated areas are defined by plot number, not by a list of neighbourhood names. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=122\" target=\"_blank\" rel=\"noopener noreferrer\">Regulation No. 3 of 2006</a> set out the first 23 areas where non-UAE nationals may hold freehold, usufruct or a lease of up to 99 years. They include Dubai Marina, Palm Jumeirah, Palm Jebel Ali, Emirates Hills, The World Islands, and plots in Jebel Ali, Al Barsha South and Nad Al Sheba. The same regulation allows only usufruct or a lease, not freehold, on one further plot in Nad Al Sheba, which shows why the plot matters more than the area name.",
          "Later resolutions have added plots many times, so the 2006 list is a starting point and not the whole map. The most visible recent change came in January 2025, when the DLD <a href=\"https://dubailand.gov.ae/en/news-media/dubai-land-department-enables-private-property-owners-on-sheikh-zayed-road-and-al-jaddaf-to-convert-to-freehold-ownership/\" target=\"_blank\" rel=\"noopener noreferrer\">announced</a> that private owners of 457 plots, 128 along Sheikh Zayed Road between the Trade Centre Roundabout and the Water Canal and 329 in Al Jaddaf, could convert them to freehold open to all nationalities. Conversion carries a fee of 30% of the property’s valuation, based on gross floor area. A building on one of those plots is freehold only if its owner has converted it.",
          "Three checks settle the question for a specific unit:",
          "<ul><li><strong>Ask which right is being sold</strong> and have it written into the reservation form: freehold, usufruct or lease, and for how many years.</li><li><strong>Look the project up</strong> on the DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> or in the <a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST app</a>. A registered off-plan project appears there with its completion percentage.</li><li><strong>Remember who keeps the register.</strong> Only the DLD registers property rights in Dubai. If a sale cannot be registered there in your name, you have a contract with the seller and nothing more.</li></ul>"
        ]
      },
      {
        id: "free-zone",
        heading: "4. Freehold is not the same as free zone",
        paragraphs: [
          "The two terms sound alike and get mixed up. A free zone is a business jurisdiction: it decides how a company is licensed and owned. Freehold is a property right: it decides what a buyer holds and for how long.",
          "What changes in a free zone is the administration. Some zones have their own authority, their own property rules and, in a few cases, their own register, with different forms and fees. The DLD’s project enquiry does <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">cover projects in free zones</a>, so start there, then ask the seller which register your title will sit on and which authority’s rules govern service charges and resale."
        ]
      },
      {
        id: "off-plan",
        heading: "5. Buying off-plan as a foreigner",
        paragraphs: [
          "The ownership rule is the same for a unit that is not built yet. An off-plan sale in a designated area is registered at the DLD as an initial sale through the Oqood system, and that entry is your proof of the purchase until the title deed is issued at completion. The steps, escrow and payment schedule are the same for every buyer, and our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a> walks through them.",
          "Two points catch overseas buyers. First, the DLD <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">lists the registration fee</a> as 2% of the sale value from the seller and 2% from the buyer, but developers’ contracts commonly put the whole 4% on the buyer. Some launches advertise the opposite, with the developer covering the fee. Either way, read the clause. Second, a buyer abroad usually signs remotely or through someone holding a power of attorney. Ask the developer early which form of signature and which attested documents it accepts, because requirements differ."
        ]
      },
      {
        id: "example",
        heading: "6. Worked example: a non-resident buying an AED 2.4 million off-plan apartment",
        paragraphs: [
          "Worked example. A buyer living in London reserves an off-plan apartment at AED 2,400,000 in a designated freehold area.",
          "<table><thead><tr><th>Item</th><th>If the contract splits the fee</th><th>If the contract puts it all on the buyer</th></tr></thead><tbody><tr><td>DLD registration, buyer’s share</td><td>2% = AED 48,000</td><td>4% = AED 96,000</td></tr><tr><td>Knowledge and innovation fees</td><td>AED 20</td><td>AED 20</td></tr><tr><td>Buyer’s registration cost</td><td>AED 48,020</td><td>AED 96,020</td></tr></tbody></table>",
          "The difference between the two columns is AED 48,000, which is more than many buyers negotiate off the price. Now suppose the same apartment were offered not as freehold but as a 99-year lease. The DLD fee would be worked out on the rental value of the lease instead of a sale value, and the buyer would hold a right that expires. For every other cost between reservation and keys, see <a href=\"/articles/dubai-property-buying-costs\">what buying property in Dubai really costs</a>."
        ]
      },
      {
        id: "faqs",
        heading: "Foreign ownership in Dubai: common questions",
        paragraphs: [],
        faqs: [
          {
            question: "Can a foreigner own 100% of a property in Dubai?",
            answer: "Yes, in the areas designated for foreign ownership. There, <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=141\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 7 of 2006</a> lets a non-UAE national hold freehold title without a time limit and in their own name. No local partner is needed. Outside the designated areas, ownership is reserved for UAE and GCC nationals and their companies."
          },
          {
            question: "Can I buy property in Dubai without living there?",
            answer: "Yes. The <a href=\"https://u.ae/en/information-and-services/moving-to-the-uae/expatriates-buying-a-property-in-the-uae\" target=\"_blank\" rel=\"noopener noreferrer\">UAE government’s guidance</a> says foreigners who do not live in the UAE, as well as expatriate residents, may acquire freehold, usufruct or leasehold rights in Dubai’s designated areas. You do not need a residence visa to buy, and the DLD issues the title deed."
          },
          {
            question: "Does buying a property give me a UAE residence visa?",
            answer: "Not by itself. Ownership and residency are separate. Some owners can apply for a visa on the strength of their property, subject to a minimum value and other conditions set by the immigration authorities. Read our <a href=\"/articles/uae-golden-visa-through-property\">Golden Visa guide</a> and check the current rules before you rely on a visa in your plans."
          },
          {
            question: "What is the difference between freehold and leasehold in Dubai?",
            answer: "Freehold is ownership with no end date. A leasehold or usufruct right lets you use a property that someone else owns for a fixed term, which for non-UAE nationals is capped at 99 years under <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=141\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 7 of 2006</a>. Both are registered at the DLD, but a lease loses value as the term runs down."
          },
          {
            question: "Is there a minimum age to buy property in Dubai?",
            answer: "The <a href=\"https://u.ae/en/information-and-services/moving-to-the-uae/expatriates-buying-a-property-in-the-uae\" target=\"_blank\" rel=\"noopener noreferrer\">UAE government’s guidance</a> states that there is no age limit to own property in Dubai. A minor cannot sign alone, so ask the DLD or a registration trustee office which documents it needs for a purchase in a child’s name."
          },
          {
            question: "Are Sheikh Zayed Road and Al Jaddaf freehold now?",
            answer: "Only plot by plot. In January 2025 the DLD <a href=\"https://dubailand.gov.ae/en/news-media/dubai-land-department-enables-private-property-owners-on-sheikh-zayed-road-and-al-jaddaf-to-convert-to-freehold-ownership/\" target=\"_blank\" rel=\"noopener noreferrer\">said</a> owners of 457 plots in those two areas could convert to freehold open to all nationalities, for a fee of 30% of the property’s valuation. A building there is freehold only once its owner has completed the conversion, so ask for proof."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you reserve a unit",
        paragraphs: [
          "<ul><li>Ask whether the unit is sold freehold, on usufruct or on a lease, and for how many years.</li><li>Check the project on the DLD status enquiry or Dubai REST.</li><li>Read the fee clause: who pays each half of the DLD registration fee?</li><li>If you will sign from abroad, ask the developer which signature method and attested documents it accepts.</li><li>Treat a visa as a separate question with its own rules.</li></ul>",
          "For the purchase steps, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. Palm Jebel Ali is one of the areas named in the 2006 regulation, and you can see current <a href=\"/offplan/palm-jebel-ali-villas\">Palm Jebel Ali villas</a> and other projects by <a href=\"/developers/nakheel\">Nakheel</a> and <a href=\"/developers/emaar\">Emaar</a> on our site. The <a href=\"/offplan\">off-plan catalogue</a> shows current launches. If you are buying from overseas and want the ownership right on a specific unit checked before you pay a deposit, <a href=\"/contact-us\">talk to us</a>."
        ]
      }
    ]
  },
  'oqood-registration-dubai-off-plan': {
    dateLong: "25 December 2026",
    lastUpdated: "25 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "what-it-is",
        label: "1. What Oqood is, and what it is not"
      },
      {
        id: "who-registers",
        label: "2. Who registers it, when, and what you receive"
      },
      {
        id: "fees",
        label: "3. What registration costs"
      },
      {
        id: "example",
        label: "4. Worked example: an AED 1.8 million apartment"
      },
      {
        id: "rights",
        label: "5. What you can do with a unit on the interim register"
      },
      {
        id: "check",
        label: "6. How to check your registration"
      },
      {
        id: "title-deed",
        label: "7. From Oqood to title deed"
      },
      {
        id: "faqs",
        label: "Oqood registration: common questions"
      },
      {
        id: "next",
        label: "Before you sign the SPA"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Oqood is the Dubai Land Department (DLD) system that developers use to record off-plan sales on the interim property register. Your developer files the registration, not you. The DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">initial sale registration service</a> says the contract must be registered within 90 days of signing, and the buyer receives a provisional registration e-certificate by email. The listed fee is 2% of the sale value from the seller and 2% from the purchaser, plus AED 20.",
          "That certificate is your proof that the DLD has your name against the unit while it is being built. It is not a title deed. The title deed comes after the building is complete and you have paid what the contract requires."
        ]
      },
      {
        id: "what-it-is",
        heading: "1. What Oqood is, and what it is not",
        paragraphs: [
          "Dubai keeps two property registers. Finished property sits on the main Property Register, and each owner holds a title deed. Property sold before completion sits on a separate interim register. The DLD’s <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">own FAQ</a> describes initial registration as recording off-plan sale contracts and other legal actions before they move to the real estate registry, with the aim of preserving the rights of owners and investors.",
          "“Oqood” is the name of the online portal where developers make those entries. Buyers and agents also say “my Oqood” to mean the certificate itself.",
          "The registration is more than paperwork. Article 3 of <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=76\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 13 of 2008</a>, which regulates the interim register, says that any sale or other disposition of a unit sold off-plan is void unless it is entered in that register. So a signed Sale and Purchase Agreement (SPA) and a payment receipt are not enough on their own.",
          "Oqood records who bought which unit. It does not tell you whether the project is sound. Those are separate checks, set out in our guide to <a href=\"/articles/check-off-plan-project-dubai\">checking an off-plan project before you pay a deposit</a>."
        ]
      },
      {
        id: "who-registers",
        heading: "2. Who registers it, when, and what you receive",
        paragraphs: [
          "The DLD lists the <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">initial sale registration</a> as a developer service, delivered through the developers’ Oqood portal. You cannot file it yourself. The steps on the DLD page are:",
          "<ul><li><strong>The contract is signed.</strong> The SPA must be signed by both the developer and the purchaser.</li><li><strong>The developer submits it.</strong> For an individual buyer, the DLD asks for a copy of the SPA, a valid Emirates ID, and a passport copy for non-residents.</li><li><strong>The fee is paid.</strong> The DLD lists two payment methods: the Noqodi e-wallet or a deduction from the project escrow account.</li><li><strong>The certificate is issued.</strong> The DLD gives the processing time as a business day and sends the provisional registration e-certificate to the purchaser by email.</li></ul>",
          "Note the date 90 days after you sign. If no certificate has reached your inbox by then, ask the developer in writing for the registration number.",
          "<img src=\"/images/articles/oqood-registration-certificate-desk.jpg\" alt=\"A cream document folder with a blank bordered certificate sliding out of it, beside a fountain pen, a set of keys and a tablet on a pale wooden desk\" loading=\"lazy\" />"
        ]
      },
      {
        id: "fees",
        heading: "3. What registration costs",
        paragraphs: [
          "An off-plan purchase carries two sets of DLD charges: one at interim registration, and a much smaller one when the title deed is issued.",
          "<table><thead><tr><th>Stage</th><th>DLD charge</th><th>Amount</th></tr></thead><tbody><tr><td>Oqood</td><td>Registration fee, seller</td><td>2% of the sale value</td></tr><tr><td>Oqood</td><td>Registration fee, purchaser</td><td>2% of the sale value</td></tr><tr><td>Oqood</td><td>Knowledge and innovation fees</td><td>AED 20</td></tr><tr><td>Oqood</td><td>Developer’s self-registration fee</td><td>AED 1,000</td></tr><tr><td>Title deed</td><td>Title deed fee, apartment or villa</td><td>AED 250</td></tr><tr><td>Title deed</td><td>Map fee, unit or villa</td><td>AED 250</td></tr><tr><td>Title deed</td><td>Knowledge and innovation fees</td><td>AED 20</td></tr></tbody></table>",
          "<p>Source: DLD service pages for <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">registering the initial sale</a> and <a href=\"https://dubailand.gov.ae/en/eservices/request-to-complete-the-initial-procedures-data/\" target=\"_blank\" rel=\"noopener noreferrer\">completing the initial procedures</a>, read on 25 December 2026.</p>",
          "Two points decide what you actually pay. First, the DLD splits the registration fee between seller and purchaser, but Article 9 of the <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=50\" target=\"_blank\" rel=\"noopener noreferrer\">implementing bylaw</a> to Law No. 13 of 2008 applies that split “unless otherwise agreed”. Many SPAs put the whole 4% on the buyer, and some launches advertise that the developer will cover part of it. Only the SPA tells you which applies to you.",
          "Second, ask whether the developer adds an administration charge of its own. Article 7 of <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=77\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 13 of 2008</a> bars developers from charging fees on a sale or resale, other than administrative costs that the DLD has approved. Ask for any such charge to be itemised before you sign. For every other cost of buying, see our <a href=\"/articles/dubai-property-buying-costs\">Dubai property buying costs</a> guide."
        ]
      },
      {
        id: "example",
        heading: "4. Worked example: an AED 1.8 million apartment",
        paragraphs: [
          "Take an off-plan apartment priced at AED 1,800,000. The figures use only the DLD charges above; any developer administration charge would be on top.",
          "<table><thead><tr><th>Item</th><th>If the SPA splits the fee</th><th>If the SPA puts it all on the buyer</th></tr></thead><tbody><tr><td>Registration fee</td><td>2% = AED 36,000</td><td>4% = AED 72,000</td></tr><tr><td>Knowledge and innovation fees</td><td>AED 20</td><td>AED 20</td></tr><tr><td>Due at interim registration</td><td>AED 36,020</td><td>AED 72,020</td></tr><tr><td>Title deed, map, knowledge and innovation fees at completion</td><td>AED 520</td><td>AED 520</td></tr><tr><td>Total DLD charges</td><td>AED 36,540</td><td>AED 72,540</td></tr></tbody></table>",
          "The AED 36,000 difference rests on one clause. Timing matters too: registration is due within 90 days of signing, so this money leaves your account long before handover. On a plan with a 10% booking payment, the buyer in the second column needs AED 180,000 for the booking and AED 72,020 for registration, which is AED 252,020 in roughly the first three months. Budget for both when you compare <a href=\"/articles/dubai-off-plan-payment-plans-explained\">payment plans</a>."
        ]
      },
      {
        id: "rights",
        heading: "5. What you can do with a unit on the interim register",
        paragraphs: [
          "Article 6 of <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=77\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 13 of 2008</a> says units sold off-plan and entered in the interim register may be disposed of by sale, mortgage or any other legal disposition.",
          "In practice there are conditions. On selling before completion, the DLD’s <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">FAQ</a> says resale is possible after obtaining a No Objection Certificate from the developer, and many SPAs set a minimum amount you must have paid before the developer will issue one. Our guide to <a href=\"/articles/selling-off-plan-property-before-handover-dubai\">selling off-plan before handover</a> walks through that process. Whether a bank will lend against a unit still under construction is a matter for each bank."
        ]
      },
      {
        id: "check",
        heading: "6. How to check your registration",
        paragraphs: [
          "Do not rely on a screenshot from a sales agent. Three official routes show the position directly:",
          "<ul><li><strong>Your inbox.</strong> The DLD sends the provisional registration e-certificate to the purchaser’s email address. Check that the details on it, starting with your name and the unit, match the SPA.</li><li><strong><a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST</a>.</strong> The DLD’s app shows off-plan buyers the completion percentage of their project, site photos, the escrow account number and the payments due on the units they have bought.</li><li><strong><a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a>.</strong> This free DLD search shows whether the project itself is registered and how far along it is.</li></ul>",
          "If a detail on the certificate is wrong, raise it with the developer straight away."
        ]
      },
      {
        id: "title-deed",
        heading: "7. From Oqood to title deed",
        paragraphs: [
          "The DLD’s <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">FAQ</a> says the law requires developers to register completed projects with the DLD as soon as they receive the completion certificate. Units that have been fully paid for then move from the initial register to the Real Estate Registry, and the title deed is issued to the investor.",
          "The developer applies through the same portal. The DLD’s page for <a href=\"https://dubailand.gov.ae/en/eservices/request-to-complete-the-initial-procedures-data/\" target=\"_blank\" rel=\"noopener noreferrer\">completing the initial procedures</a> lists an AED 250 title deed fee, an AED 250 map fee and AED 20 in knowledge and innovation fees where the registration fee has already been collected. It gives a completion time of six business days and issues an electronic title deed and map. You can then check the deed with the DLD’s free <a href=\"https://dubailand.gov.ae/en/eservices/verify-title-deed-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">Verify Title Deed</a> service.",
          "A developer cannot hold the deed back over an unrelated bill. Article 7 of the <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=49\" target=\"_blank\" rel=\"noopener noreferrer\">implementing bylaw</a> says that once the project is complete, the developer may not refuse to hand over the unit or register it in the purchaser’s name, provided the purchaser has met all contractual obligations under the sale agreement. If it still refuses, the DLD may register the unit at the purchaser’s request. For the handover itself, see our <a href=\"/articles/off-plan-handover-snagging-dubai\">handover and snagging checklist</a>."
        ]
      },
      {
        id: "faqs",
        heading: "Oqood registration: common questions",
        paragraphs: [
          "Short answers to the questions buyers ask most often."
        ],
        faqs: [
          {
            question: "Is Oqood the same as a title deed?",
            answer: "No. Oqood registration puts your off-plan purchase on the DLD’s interim register and gives you a provisional registration certificate. A title deed is issued only after the project is complete and the unit moves to the main Real Estate Registry, as the <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s FAQ</a> explains."
          },
          {
            question: "Who pays the Oqood registration fee?",
            answer: "The DLD lists the fee as <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">2% of the sale value from the seller and 2% from the purchaser</a>, plus AED 20 in knowledge and innovation fees. The implementing bylaw applies that split unless the parties agree otherwise, and many SPAs put the full 4% on the buyer."
          },
          {
            question: "How long does Oqood registration take?",
            answer: "The DLD says the sale contract must be registered within <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">90 days of signing</a>. Once the developer submits the application, the DLD lists the processing time as a business day and emails the provisional registration e-certificate to the purchaser."
          },
          {
            question: "Can I sell my off-plan unit before I have a title deed?",
            answer: "Yes, subject to the developer’s consent. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s FAQ</a> says resale before transfer to the land registry is possible after obtaining a No Objection Certificate from the developer. See our guide to <a href=\"/articles/selling-off-plan-property-before-handover-dubai\">selling before handover</a>."
          },
          {
            question: "What if the developer has not registered my contract?",
            answer: "Chase it. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=76\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 13 of 2008</a> says an off-plan sale is void unless it is entered in the interim register. Ask the developer in writing for the registration number, check Dubai REST, and if you get no answer, contact the DLD."
          },
          {
            question: "When will I get my title deed?",
            answer: "After the project has its completion certificate and you have paid what the contract requires. The developer applies through the Oqood portal, and the DLD lists <a href=\"https://dubailand.gov.ae/en/eservices/request-to-complete-the-initial-procedures-data/\" target=\"_blank\" rel=\"noopener noreferrer\">AED 250 for the title deed, AED 250 for the map and AED 20 in knowledge and innovation fees</a>, with a completion time of six business days."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you sign the SPA",
        paragraphs: [
          "<ul><li>Find the clause that says who pays the DLD registration fee, and work out the AED amount on your price.</li><li>Ask for any developer administration charge to be itemised in writing.</li><li>Note the date 90 days after signing, and ask for the provisional registration certificate by then.</li><li>When it arrives, check every detail on it against the SPA.</li><li>Keep the certificate with your payment receipts.</li></ul>",
          "<p>For the whole purchase from reservation to keys, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. You can browse current launches in our <a href=\"/offplan\">off-plan catalogue</a>, including <a href=\"/offplan/damac-islands\">DAMAC Islands</a> and projects by <a href=\"/developers/emaar\">Emaar</a>. If you would like us to read the registration and fee clauses of an SPA with you before you sign, <a href=\"/contact-us\">contact our team</a>.</p>"
        ]
      }
    ]
  },
  'dubai-service-charges-new-buildings': {
    dateLong: "26 December 2026",
    lastUpdated: "26 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "what-it-covers",
        label: "1. What the charge pays for"
      },
      {
        id: "who-sets-it",
        label: "2. Who sets it, and who checks it"
      },
      {
        id: "when-it-starts",
        label: "3. When an off-plan buyer starts paying"
      },
      {
        id: "estimate",
        label: "4. How to estimate the charge before the building exists"
      },
      {
        id: "example",
        label: "5. Worked example: a 900 sq ft apartment"
      },
      {
        id: "disputes",
        label: "6. If the bill looks wrong, or you cannot pay"
      },
      {
        id: "faqs",
        label: "Service charges: common questions"
      },
      {
        id: "next",
        label: "Before you sign the SPA"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Service charges are the yearly cost of running a building’s shared parts, divided between owners by unit area. In Dubai the Real Estate Regulatory Agency (RERA) must approve them before anyone can bill you, according to the <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai Land Department (DLD) FAQ</a>. A new building has no charging history, so what you are given before launch is an estimate. Get it in writing, then compare it with finished buildings on the <a href=\"https://dubailand.gov.ae/en/eservices/service-charge-index-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD Service Charge Index</a>.",
          "If you buy off-plan, do not assume the bill starts on the day you collect the keys. Dubai’s Rental Disputes Center has said that a buyer on the interim register can owe service charges from the date the project is completed. The clause in your Sale and Purchase Agreement (SPA) and the completion date both matter."
        ]
      },
      {
        id: "what-it-covers",
        heading: "1. What the charge pays for",
        paragraphs: [
          "The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> lists what goes into a building’s charge:",
          "<ul><li>Security and cleaning, inside and out.</li><li>Maintenance contracts, such as those for shared equipment.</li><li>Electricity, water and air conditioning for the shared areas.</li><li>Administration and insurance.</li><li>Master community charges, where the building sits in a larger development.</li><li>A yearly amount put aside for emergencies and major repairs.</li></ul>",
          "You may see two terms. A <strong>service charge</strong> covers your own building. A <strong>usage charge</strong> covers the wider community’s facilities, such as its parks, streets and beaches. <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=7\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 6 of 2019</a> on jointly owned property defines both. Ask whether your quote includes both.",
          "Pin down cooling too. The Rental Disputes Center has said that <a href=\"https://dubailand.gov.ae/en/news-media/real-estate-property-owner-is-obliged-to-pay-service-and-usage-charges-for-jointly-owned-property/\" target=\"_blank\" rel=\"noopener noreferrer\">district cooling for the common areas</a> is part of the charge. Cooling inside your own home may be billed separately, so ask how it is metered and who sends the bill."
        ]
      },
      {
        id: "who-sets-it",
        heading: "2. Who sets it, and who checks it",
        paragraphs: [
          "The developer’s sales team does not set the charge. The route from budget to bill is:",
          "<ul><li><strong>A budget is prepared.</strong> The company managing the building works out what the year will cost.</li><li><strong>It is audited.</strong> RERA may not approve a budget until a recognised audit firm has approved it, under <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=14\" target=\"_blank\" rel=\"noopener noreferrer\">Article 27 of Law No. 6 of 2019</a>. RERA can allow a temporary budget in the meantime.</li><li><strong>RERA approves it.</strong> Without that approval, the manager must not collect anything from owners.</li><li><strong>You are invoiced.</strong> The DLD’s <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">Mollak system</a> notifies owners by email or text message, and the money goes to a regulated bank account printed on the invoice.</li></ul>",
          "A budget can cover one year or, under a change the DLD announced in December 2025, <a href=\"https://dubailand.gov.ae/en/news-media/dubai-land-department-collaborates-with-dubai-holding-community-management-to-approve-first-ever-three-year-fixed-service-fees-for-palm-jumeirah-master-community\" target=\"_blank\" rel=\"noopener noreferrer\">three years</a>. Ask which your building will use, because it tells you how soon the rate could change.",
          "An owners’ committee is formed once <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">at least 10% of the units</a> are registered in owners’ names. It can review the budget and make recommendations, but RERA has the final say.",
          "<img src=\"/images/articles/dubai-service-charges-lobby.jpg\" alt=\"The entrance lobby of a new apartment building with two steel lifts, a timber reception desk and a cleaning trolley beside the wall\" loading=\"lazy\" />"
        ]
      },
      {
        id: "when-it-starts",
        heading: "3. When an off-plan buyer starts paying",
        paragraphs: [
          "<a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=7\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 6 of 2019</a> describes an owner as someone on the main Real Property Register. Off-plan buyers are on the interim register until the title deed is issued. That left a gap when a building was finished but the unit had not been transferred.",
          "The Rental Disputes Center addressed it in a legal principle announced on 2 October 2025. The case concerned units sold on instalments, where developers had held back handover because the buyer owed money. The Center decided that a buyer named on the interim register is liable from the date of project completion, or from the moment they default on payments, even though ownership has not transferred. It stressed cases where the buyer caused the delay.",
          "The announcement does not settle what happens when the developer caused the delay. Take legal advice if you are billed for months when it was not ready to hand over.",
          "Your contract can help. Under <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=13\" target=\"_blank\" rel=\"noopener noreferrer\">Article 25</a>, the developer pays the charges on unsold units, and on sold units where the sale contract or reservation agreement says it will pay on the buyer’s behalf. If a sales offer includes “free service charges”, get that promise into one of those documents, with start and end dates.",
          "<table><thead><tr><th>Situation</th><th>Who pays</th><th>What to check</th></tr></thead><tbody><tr><td>Unit not yet sold</td><td>Developer</td><td>Nothing for you to pay</td></tr><tr><td>Contract says the developer pays for a period</td><td>Developer, for that period</td><td>Exact dates, and whether usage charges are included</td></tr><tr><td>Building complete, buyer behind on payments</td><td>Buyer, under the 2025 principle</td><td>Completion date and your payment record</td></tr><tr><td>Title deed issued</td><td>Owner</td><td>The approved rate and the registered area</td></tr></tbody></table>",
          "<p>Source: Articles 2 and 25 of <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=13\" target=\"_blank\" rel=\"noopener noreferrer\">Law No. 6 of 2019</a>, and the Rental Disputes Center announcement of 2 October 2025.</p>"
        ]
      },
      {
        id: "estimate",
        heading: "4. How to estimate the charge before the building exists",
        paragraphs: [
          "The DLD FAQ gives the sum: take the approved rate from the <a href=\"https://dubailand.gov.ae/en/eservices/service-charge-index-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">Service Charge Index</a> and multiply it by the area of the unit. An unbuilt tower has no approved rate, so work in three steps.",
          "<ul><li><strong>Ask the developer for its estimate</strong> per square foot, in writing, with the year it was prepared and what it leaves out.</li><li><strong>Look up three finished buildings</strong> that resemble yours. The index asks for the project, the usage and the year. Match the height, facilities and cooling as well as the area.</li><li><strong>Use the highest of the four figures</strong> in your budget.</li></ul>",
          "Facilities drive the difference. The DLD says charges <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">vary with the services provided and the size of the common areas</a>, among other things. Each extra pool, lift or landscaped deck has to be cleaned, insured and repaired, and a small building has fewer owners to share the bill."
        ]
      },
      {
        id: "example",
        heading: "5. Worked example: a 900 sq ft apartment",
        paragraphs: [
          "Every rate here is illustrative. None is a quote or a forecast for a real building.",
          "Suppose a new tower costs AED 4,800,000 a year to run and its units add up to 300,000 sq ft. That is AED 16 per sq ft. A 900 sq ft apartment is 0.3% of the total area, so its share is AED 14,400 a year. The second column shows the same apartment if the approved rate is AED 22.",
          "<table><thead><tr><th>900 sq ft apartment</th><th>At AED 16 per sq ft</th><th>At AED 22 per sq ft</th></tr></thead><tbody><tr><td>One year</td><td>AED 14,400</td><td>AED 19,800</td></tr><tr><td>One month</td><td>AED 1,200</td><td>AED 1,650</td></tr><tr><td>Six months between completion and handover</td><td>AED 7,200</td><td>AED 9,900</td></tr><tr><td>Five years, rate unchanged</td><td>AED 72,000</td><td>AED 99,000</td></tr></tbody></table>",
          "The gap is AED 5,400 a year, or AED 27,000 over five years. The six-month row is what is at stake if you owe from completion and collect the keys half a year later. If you plan to let the unit, put the higher figure into your <a href=\"/articles/off-plan-rental-yield-dubai\">net rental yield calculation</a>.",
          "If the final registered area is 930 sq ft instead of 900, the bill at AED 16 rises by AED 480, to AED 14,880 a year. Compare the area in your SPA with the area on your title deed."
        ]
      },
      {
        id: "disputes",
        heading: "6. If the bill looks wrong, or you cannot pay",
        paragraphs: [
          "First compare the invoice with the approved rate on the <a href=\"https://dubailand.gov.ae/en/eservices/service-charge-index-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">index</a> and your registered area. If nothing has been approved, the <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD says</a> managers should not be claiming the charge at all, and it will take legal measures against those who do. Complaints about poor maintenance go through the Dubai REST app; legal disputes over the charge go to the Rental Disputes Center.",
          "Do not simply withhold payment. Once you are the registered owner, <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=14\" target=\"_blank\" rel=\"noopener noreferrer\">Article 28</a> says you may not refuse to pay an approved charge. <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=15\" target=\"_blank\" rel=\"noopener noreferrer\">Article 32</a> sets out what follows:",
          "<ul><li>The manager serves a written notice, approved by RERA, giving you 30 days to pay.</li><li>If you do not, the claim can be enforced by the execution judge at the Rental Disputes Center.</li><li>The judge can order the unit to be sold at public auction where necessary.</li><li>You cannot sell or otherwise transfer the unit until the charges are paid.</li></ul>",
          "Unpaid charges can therefore hold up a resale, so keep every receipt."
        ]
      },
      {
        id: "faqs",
        heading: "Service charges on new buildings: common questions",
        paragraphs: [
          "Short answers to what buyers ask before they commit."
        ],
        faqs: [
          {
            question: "When do service charges start on an off-plan property?",
            answer: "It depends on your contract and the completion date. Dubai’s Rental Disputes Center said in October 2025 that a buyer on the interim register can owe charges from project completion or from the moment they default, even before ownership transfers. Under <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=13\" target=\"_blank\" rel=\"noopener noreferrer\">Article 25 of Law No. 6 of 2019</a>, the developer pays if the contract says it will."
          },
          {
            question: "Can a developer guarantee the service charge before completion?",
            answer: "Treat any early figure as an estimate. The charge has to be budgeted, audited and <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">approved by RERA</a> before it can be billed. A developer can agree in the contract to pay the charge for a set period, which is a firmer promise than a quoted rate."
          },
          {
            question: "Do I pay if the apartment is empty or I never use the pool?",
            answer: "Yes. The charge is based on the area of your unit, not on how much you use the building. <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=14\" target=\"_blank\" rel=\"noopener noreferrer\">Article 28</a> says an owner cannot refuse to pay an approved charge, or give up their interest in the common parts to avoid it."
          },
          {
            question: "Does my tenant pay the service charge?",
            answer: "Not unless the lease says so. The <a href=\"https://dubailand.gov.ae/en/news-media/real-estate-property-owner-is-obliged-to-pay-service-and-usage-charges-for-jointly-owned-property/\" target=\"_blank\" rel=\"noopener noreferrer\">Rental Disputes Center’s explanation</a> of the law is that the owner pays by default. If the lease passes the cost to the tenant and the tenant does not pay, the owner is still liable."
          },
          {
            question: "Can the developer keep my keys because of unpaid service charges?",
            answer: "Not as a shortcut against an owner. <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=14\" target=\"_blank\" rel=\"noopener noreferrer\">Article 29</a> bars developers and managers from blocking possession to force payment outside the legal procedures. It speaks of owners, so if you are still on the interim register, check what your SPA makes a condition of handover. Unpaid instalments are a separate matter."
          },
          {
            question: "Are service charges the same in every building?",
            answer: "No. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says they differ from one project to another, depending on the services provided and the size of the common areas. Compare approved rates per square foot on the Service Charge Index, using the same year and usage."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you sign the SPA",
        paragraphs: [
          "<ul><li>Get the estimated charge per square foot in writing, and ask whether master community charges and cooling are included.</li><li>Find the clause that says when your liability starts: completion, handover or another date.</li><li>Make sure any developer-paid period is in the SPA or reservation agreement, with dates.</li><li>Look up three comparable finished buildings and budget on the highest figure.</li></ul>",
          "<p>Our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a> covers the purchase from reservation to keys, and the <a href=\"/articles/off-plan-handover-snagging-dubai\">handover and snagging guide</a> covers inspection day. You can browse launches in our <a href=\"/offplan\">off-plan catalogue</a>, including <a href=\"/offplan/sobha-orbis\">Sobha Orbis</a> and projects by <a href=\"/developers/emaar\">Emaar</a>. For any of them, <a href=\"/contact-us\">ask our team</a> to request the developer’s written service charge estimate before you reserve.</p>"
        ]
      }
    ]
  },
  'dubai-first-time-home-buyer-programme': {
    dateLong: "27 December 2026",
    lastUpdated: "27 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "who-qualifies",
        label: "1. Who qualifies"
      },
      {
        id: "what-you-get",
        label: "2. What you get, and what you do not"
      },
      {
        id: "how-to-register",
        label: "3. How to register"
      },
      {
        id: "partners",
        label: "4. Which developers and banks"
      },
      {
        id: "mortgage",
        label: "5. The mortgage catch"
      },
      {
        id: "example",
        label: "6. Worked example"
      },
      {
        id: "faqs",
        label: "Common questions"
      },
      {
        id: "next",
        label: "Before you register"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Dubai’s First-Time Home Buyer Programme is a free register for UAE residents buying their first Dubai home. Once accepted, you can get early access to launches, lower prices on some off-plan units, card instalments for the registration fee and mortgage offers from partner banks. You must be 18 or older, own no freehold home in Dubai and want one below AED 5 million, according to the <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai Land Department (DLD)</a>.",
          "It is not a grant, a fee waiver or a loan approval. What it saves you depends on the developer, the bank and the unit, so compare each offer with what an ordinary buyer would pay."
        ]
      },
      {
        id: "who-qualifies",
        heading: "1. Who qualifies",
        paragraphs: [
          "The <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD programme page</a> sets four tests:",
          "<ul><li><strong>Residency.</strong> You live in the UAE. Any nationality can apply.</li><li><strong>Age.</strong> You are 18 or older.</li><li><strong>Ownership.</strong> You do not currently own freehold residential property in Dubai.</li><li><strong>Price.</strong> The home you want is below AED 5 million.</li></ul>",
          "A home in another emirate does not rule you out, and nor does one in a part of Dubai that is not freehold. Joint buyers have a stricter test: <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">every buyer must be eligible</a>. If your spouse already owns a freehold apartment in Dubai, you cannot use the programme to buy together.",
          "Two points need a direct question to the DLD. The page’s main test mentions freehold <em>residential</em> property, but some of its answers say <em>any</em> freehold property, so ask first if you own an office or a shop. It also does not say whether you must live in the home. If you plan to let it, get an answer in writing."
        ]
      },
      {
        id: "what-you-get",
        heading: "2. What you get, and what you do not",
        paragraphs: [
          "The benefits come from different partners, and most are offers rather than rights.",
          "<table><thead><tr><th>Benefit</th><th>Who provides it</th><th>What it does not mean</th></tr></thead><tbody><tr><td>Priority access to new launches</td><td>Participating developers</td><td>A reserved unit, or a better one</td></tr><tr><td>Preferential price on some off-plan units</td><td>Selected developers</td><td>A discount on every unit in the project</td></tr><tr><td>Flexible off-plan payment plan</td><td>Participating developers</td><td>A lower total price</td></tr><tr><td>Interest-free instalments for the DLD fee</td><td>Eligible credit cards</td><td>A smaller fee</td></tr><tr><td>Better mortgage rates and bank fees</td><td>Participating banks</td><td>Guaranteed approval, or a bigger loan</td></tr></tbody></table>",
          "<p>Source: <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD First-Time Home Buyer Programme page</a>, read on 27 December 2026. The last column is our reading.</p>",
          "The split between off-plan and ready homes matters. Developer benefits are mainly for off-plan units, although the DLD also mentions existing stock. For a ready home, the benefit is on the finance side: the DLD mentions <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">preferential interest rates and faster approval</a> from partner banks. A cash buyer of a resale home may gain little.",
          "The scheme is well used. The DLD says that by June 2026 <a href=\"https://dubailand.gov.ae/en/news-media/dubai-land-department-advances-investor-confidence-innovation-and-emirati-empowerment-at-ips-2026-expanding-real-estate-opportunities\" target=\"_blank\" rel=\"noopener noreferrer\">more than 3,200 residents</a> had bought through it, in deals worth over AED 5 billion, and that it has more than 45,000 registrants. Most people who sign up have not bought, so priority access still means competing with other registered buyers."
        ]
      },
      {
        id: "how-to-register",
        heading: "3. How to register and use the QR code",
        paragraphs: [
          "<ol><li><strong>Apply</strong> on the <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD website</a> or in the Dubai REST app. There is no application fee.</li><li><strong>Wait for the email.</strong> If you are accepted, it contains your First-Time Home Buyer QR code. If not, the DLD gives the reason, and you can reapply when your circumstances change.</li><li><strong>Show the code</strong> to participating developers and banks. Developers can also contact you before a launch.</li><li><strong>Choose.</strong> You can talk to several partners, but use the benefits with only one developer and one bank.</li></ol>",
          "The code stays valid <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">until you have bought a home and registered it</a> with the DLD, so there is no need to rush. Register before you reserve, though. The page does not describe a way to claim benefits on a unit you have already booked.",
          "You also only get one go. After you buy through the programme you lose first-time status, even if you sell the home later. Think twice before using it on a small stopgap apartment.",
          "<figure><img src=\"/images/articles/dubai-first-home-budget-table.jpg\" alt=\"A notebook, pencil, phone, plain bank card, calculator and single house key laid out on a wooden table in window light\" loading=\"lazy\" width=\"1344\" height=\"756\" style=\"border-radius:1rem;width:100%;height:auto\" /><figcaption style=\"font-size:0.85em;opacity:0.75;margin-top:0.5rem\">Set your budget before the launch invitations arrive.</figcaption></figure>"
        ]
      },
      {
        id: "partners",
        heading: "4. Which developers and banks take part",
        paragraphs: [
          "On 27 December 2026 the DLD page named five banks: Emirates NBD, Emirates Islamic, Mashreq, Dubai Islamic Bank and Commercial Bank of Dubai. Its developer list included <a href=\"/developers/emaar\">Emaar</a>, <a href=\"/developers/damac\">DAMAC</a>, <a href=\"/developers/danube\">Danube</a>, Nakheel and Meraas, among others. Partners can change, so check the <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">current list</a> before you shortlist.",
          "A developer’s name on the list does not put all its projects in the programme. Ask which units are set aside for registered buyers, and at what price. If the home you prefer is from a developer that is not listed, you can still buy it in the usual way."
        ]
      },
      {
        id: "mortgage",
        heading: "5. The mortgage catch for off-plan buyers",
        paragraphs: [
          "The programme can improve your rate. It does not change the Central Bank’s limits on how much you can borrow. For a first home to live in, priced below AED 5 million, an expatriate can borrow up to 80% of the value and a UAE national up to 85%. For any home bought off-plan, the <a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">Central Bank caps the loan at 50%</a>, whoever the buyer is.",
          "So a first-time buyer with a small deposit may find a ready home easier to finance, even though most of the developer perks are on off-plan units. Our <a href=\"/articles/off-plan-mortgage-dubai\">off-plan mortgage guide</a> explains how buyers cover the handover balance.",
          "The bank also has its own test. The DLD asks whether you own freehold property in Dubai, while a lender decides whether this counts as your first home under the lending rules. If you own a home elsewhere, ask the bank how it will classify you before you pay a deposit."
        ]
      },
      {
        id: "example",
        heading: "6. Worked example: is the programme price cheaper?",
        paragraphs: [
          "These figures are illustrative, not offers. Suppose you are choosing between two similar off-plan apartments. Offer A is a programme unit at AED 1,500,000, and the contract makes you pay the whole registration fee. Offer B is an ordinary launch at AED 1,530,000, where the developer agrees to pay the fee.",
          "The DLD lists the <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">fee for an initial sale</a> as 2% from the seller and 2% from the buyer, plus AED 20 in small charges. Contracts can pass the full 4% to the buyer, as in Offer A. The table leaves out the AED 20.",
          "<table><thead><tr><th></th><th>Offer A: programme unit</th><th>Offer B: ordinary launch</th></tr></thead><tbody><tr><td>Price</td><td>AED 1,500,000</td><td>AED 1,530,000</td></tr><tr><td>Registration fee you pay</td><td>AED 60,000</td><td>AED 0</td></tr><tr><td>Total</td><td>AED 1,560,000</td><td>AED 1,530,000</td></tr></tbody></table>",
          "The programme unit has the lower price but costs AED 30,000 more. If its contract split the fee, you would pay AED 30,000 and the two totals would be equal.",
          "Now add the card instalments. With a 10% booking payment, Offer A needs AED 150,000 plus the AED 60,000 fee, or AED 210,000, at the start. If your card spreads the fee over six months with no interest, you pay AED 10,000 a month, and the first outlay drops to AED 160,000. That helps your cash flow, but the total is still AED 1,560,000.",
          "Finance changes the picture again. At a price of AED 1,500,000, a 50% off-plan loan leaves AED 750,000 to find yourself. An 80% loan on a ready first home at the same price leaves AED 300,000, before fees."
        ]
      },
      {
        id: "faqs",
        heading: "First-Time Home Buyer Programme: common questions",
        paragraphs: [
          "Short answers to what buyers ask before they register."
        ],
        faqs: [
          {
            question: "Does the programme waive the DLD registration fee?",
            answer: "No. The <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD says</a> standard registration fees still apply unless a special offer states otherwise. Registered buyers may be able to pay the fee in interest-free instalments on an eligible credit card. If a developer offers to pay the fee for you, check that the promise is in your contract."
          },
          {
            question: "Can I buy with my spouse if they already own a home in Dubai?",
            answer: "Not through the programme, if theirs is a freehold home. The <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD allows joint purchases</a> only where both people are eligible. You could still buy together as ordinary purchasers, without the programme’s benefits."
          },
          {
            question: "Can I join if I live outside the UAE?",
            answer: "No. <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">UAE residency is required</a>, whatever your nationality. Buyers living abroad can still purchase in Dubai’s freehold areas in the usual way. Our guide to <a href=\"/articles/can-foreigners-buy-property-dubai-freehold\">foreign ownership in Dubai</a> explains how."
          },
          {
            question: "Do I have to take a mortgage?",
            answer: "No. The <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD confirms</a> that a mortgage is not required. Cash buyers can still use developer benefits on off-plan units. The bank offers only matter if you borrow."
          },
          {
            question: "Will joining guarantee that a bank approves my loan?",
            answer: "Do not count on it. The programme gives you access to partner banks’ offers, but the lender still has to check what you can afford. <a href=\"https://rulebook.centralbank.ae/node/2856\" target=\"_blank\" rel=\"noopener noreferrer\">Central Bank rules</a> limit your total debt payments to 50% of your income and require banks to test the loan at a higher interest rate."
          },
          {
            question: "What if I register and find nothing I like?",
            answer: "Nothing is lost. Your <a href=\"https://dubailand.gov.ae/en/eservices/first-time-home-buyer-overview/\" target=\"_blank\" rel=\"noopener noreferrer\">registration remains valid</a>, and you keep receiving notices of new launches during the programme. There is no fee to join."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you register",
        paragraphs: [
          "<ul><li>Check that every buyer named on the contract passes all four tests.</li><li>Ask a partner bank what it would lend you, and whether it treats this as your first home.</li><li>For each offer, get the programme price, the ordinary price for a similar unit and the fee clause in writing.</li><li>Look up the project on the DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> service. A place in the programme does not replace that check.</li><li>Keep cash aside for fees, furniture and the handover payment.</li></ul>",
          "<p>Our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a> covers the purchase from reservation to keys, and the <a href=\"/articles/dubai-property-buying-costs\">buying costs guide</a> lists what to budget beyond the price. You can browse launches in our <a href=\"/offplan\">off-plan catalogue</a>. If you would like a programme offer compared with the wider market, <a href=\"/contact-us\">talk to our team</a> before you reserve.</p>"
        ]
      }
    ]
  },
  'dubai-off-plan-escrow-law': {
    dateLong: "28 December 2026",
    lastUpdated: "28 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "what-the-law-says",
        label: "1. What the escrow law requires"
      },
      {
        id: "who-controls",
        label: "2. Who controls the account"
      },
      {
        id: "money-in-out",
        label: "3. What goes in, what comes out"
      },
      {
        id: "example",
        label: "4. Worked example"
      },
      {
        id: "limits",
        label: "5. What escrow does not cover"
      },
      {
        id: "pay-correctly",
        label: "6. Making sure your money gets there"
      },
      {
        id: "penalties",
        label: "7. If a developer breaks the rules"
      },
      {
        id: "faqs",
        label: "Dubai escrow accounts: common questions"
      },
      {
        id: "next",
        label: "Before you transfer any money"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Dubai’s escrow law, Law No. 8 of 2007, requires a developer selling off-plan to put buyers’ payments into a bank account opened for that one project. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai Land Department (DLD) FAQ</a> says money generally leaves the account only to pay the project’s contractors, consultants and marketing, once the bank’s engineer has checked that a construction stage is finished. After completion, 5% of the money paid in stays there for a year to cover defects.",
          "The law keeps your money tied to your building. It does not promise that the building will finish on time, or that every dirham comes back if it is cancelled, because money already spent on construction is no longer in the account."
        ]
      },
      {
        id: "what-the-law-says",
        heading: "1. What the escrow law requires",
        paragraphs: [
          "The law applies to developers who sell units off-plan in Dubai and take payments for them from buyers or lenders. Four rules in the <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=116\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s English text of the law</a> (2014 edition) do most of the work:",
          "<ul><li><strong>One project, one account.</strong> A developer with five projects needs five escrow accounts.</li><li><strong>The account carries the project’s name.</strong> It is opened under a written agreement between the developer and the bank, and a copy goes to the DLD.</li><li><strong>The money is only for that project.</strong> It is dedicated exclusively to building it.</li><li><strong>Creditors cannot reach it.</strong> If the developer owes money elsewhere, those creditors cannot attach the funds in the account.</li></ul>",
          "The DLD still relies on it. A <a href=\"https://dubailand.gov.ae/media/ctohbmn1/compliance_with_the_provisions_of_law_no_8_of_2007_concerning_real_estate_development_escrow_acc.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">circular to brokers dated 5 January 2026</a> says an off-plan project may be marketed only if it is registered with the DLD, has an escrow account approved by the Real Estate Regulatory Agency (RERA) and has a RERA marketing permit.",
          "There is an exception. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says RERA can excuse a developer from opening an account in some cases where a project is already well advanced. If a seller says this applies, ask for RERA’s decision in writing."
        ]
      },
      {
        id: "who-controls",
        heading: "2. Who controls the account",
        paragraphs: [
          "The developer does not run the account alone. The bank does, as “escrow agent” or “account trustee”. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says it must be licensed by the UAE Central Bank to take third-party deposits and approved by RERA. The DLD publishes the <a href=\"https://dubailand.gov.ae/en/eservices/certified-escrow-agents/escrow-account-details/\" target=\"_blank\" rel=\"noopener noreferrer\">list of approved escrow account trustees</a>, so you can check in a minute whether the bank named in your Sale and Purchase Agreement (SPA) is on it.",
          "The bank must send the DLD regular statements of what comes in and goes out, and the DLD can ask for more at any time. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=117\" target=\"_blank\" rel=\"noopener noreferrer\">Article 12 of the law</a> also gives depositors, or their representatives, access to their own accounting records and the right to ask for copies."
        ]
      },
      {
        id: "money-in-out",
        heading: "3. What goes in, what comes out",
        paragraphs: [
          "<table><thead><tr><th>Stage</th><th>What the rules say</th><th>What it means for you</th></tr></thead><tbody><tr><td>Money in: buyers</td><td>All amounts received from off-plan buyers, including sums from their mortgage lenders</td><td>Your booking payment counts too, not only later instalments</td></tr><tr><td>Money in: lenders</td><td>A loan secured by a mortgage over the project must be paid into the account</td><td>Borrowed money is ring-fenced for the building as well</td></tr><tr><td>Money out</td><td>As a general rule, only the project’s contractors, consultants and marketing</td><td>Not every cost the developer has can be charged to the account</td></tr><tr><td>Marketing limit</td><td>5% of total sales</td><td>Launch parties and adverts cannot drain the account</td></tr><tr><td>Release test</td><td>A stage is finished, and the bank’s engineer has visited and confirmed it</td><td>Money follows construction, not the calendar</td></tr><tr><td>Held back</td><td>5% of the amount paid in, for one year after completion</td><td>A reserve that gives the developer a reason to fix defects</td></tr></tbody></table>",
          "<p>Source: <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD frequently asked questions</a>, Development Services section, read on 28 December 2026.</p>",
          "Do not confuse the two limits: marketing is measured against total sales, the retention against money paid in. The start of the one-year retention is also worded in two ways. The DLD FAQ counts it from completion. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=117\" target=\"_blank\" rel=\"noopener noreferrer\">Article 14 of the law</a> says the bank releases the money one year after units are registered in buyers’ names. Either way, report defects early and in writing. Our <a href=\"/articles/off-plan-handover-snagging-dubai\">handover and snagging checklist</a> explains how.",
          "<img src=\"/images/articles/dubai-off-plan-escrow-desk-model.jpg\" alt=\"A white card model of an apartment block on an oak desk beside a lidded glass jar of coins, a folded blank document and a dark pen\" loading=\"lazy\" />"
        ]
      },
      {
        id: "example",
        heading: "4. Worked example: what escrow can and cannot return",
        paragraphs: [
          "These figures are illustrative. Imagine a project with total sales of AED 200 million, no bank loan, and a buyer who has agreed to pay AED 1,400,000 for an apartment.",
          "<strong>If it completes.</strong> Up to AED 10 million (5% of total sales) can go on marketing. If all AED 200 million has been paid into the account, AED 10 million (5% of the money paid in) is held back for the year after completion.",
          "<strong>If it is cancelled part-way.</strong> Say buyers have paid in AED 60 million between them, and AED 45 million has been released for work already done. That leaves AED 15 million.",
          "<table><thead><tr><th>Item</th><th>Amount</th></tr></thead><tbody><tr><td>Paid in by all buyers</td><td>AED 60,000,000</td></tr><tr><td>Released for construction</td><td>AED 45,000,000</td></tr><tr><td>Left in the account</td><td>AED 15,000,000 (25% of what was paid in)</td></tr><tr><td>Paid by our buyer (40% of the price)</td><td>AED 560,000</td></tr><tr><td>Our buyer’s proportional share of the account</td><td>AED 140,000</td></tr><tr><td>Still owed by the developer</td><td>AED 420,000</td></tr></tbody></table>",
          "The buyer’s claim is not limited to AED 140,000. The other AED 420,000 is still owed, but it has to come from the developer, not from the ring-fenced account. That is why the developer’s financial strength matters even when the escrow is run perfectly. A buyer who had paid 20% by the same point would have AED 280,000 at stake, not AED 560,000."
        ]
      },
      {
        id: "limits",
        heading: "5. What escrow does not protect you from",
        paragraphs: [
          "<ul><li><strong>Delay.</strong> A well-run account does not keep a building on schedule. See our guide to <a href=\"/articles/off-plan-handover-delay-dubai\">off-plan handover delays</a>.</li><li><strong>A shortfall on cancellation.</strong> The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says its liquidation section shares out what is in the account, in full or in proportion to what is available. The developer is asked to repay investors within 60 days of the cancellation decision, a period RERA can extend, and the matter goes to court if it does not.</li><li><strong>A fall in value.</strong> Escrow protects instalments, not the market price of the unit.</li><li><strong>Changing your mind.</strong> Money in escrow is not a refundable deposit. What you get back if you withdraw or stop paying depends on your SPA and the law on buyer default.</li><li><strong>Money paid somewhere else.</strong> This is the one you control.</li></ul>"
        ]
      },
      {
        id: "pay-correctly",
        heading: "6. How to make sure your money gets there",
        paragraphs: [
          "The protection starts only when your payment reaches the right account. Brokers have no role in holding it. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=50\" target=\"_blank\" rel=\"noopener noreferrer\">Article 12 of the bylaw</a> to Law No. 13 of 2008 says a broker marketing a project must deposit sale proceeds in the project’s escrow account, may not put them in its own account, and may not deduct commission first. Any agreement that says otherwise is void.",
          "<ul><li><strong>Before you pay:</strong> get the bank, account name and account number in writing from the developer. The account name should be the project’s. Match all three to the SPA.</li><li><strong>If the details change:</strong> stop, and call the developer on a number you found yourself. Treat a last-minute email with new bank details as a warning sign.</li><li><strong>After you pay:</strong> keep the transfer confirmation and the developer’s receipt together. The <a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST app</a> shows off-plan buyers their project’s escrow account number, completion percentage and payments due.</li><li><strong>For stage payments:</strong> where your plan is tied to construction, the <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says you can ask for a letter from the project’s DLD-approved consultant confirming the completion percentage when a payment request arrives.</li></ul>",
          "Ask separately about the DLD registration fee. Our guide to <a href=\"/articles/oqood-registration-dubai-off-plan\">Oqood registration</a> covers who pays it and when. For wider checks, use our <a href=\"/articles/check-off-plan-project-dubai\">five checks before you pay a deposit</a>."
        ]
      },
      {
        id: "penalties",
        heading: "7. What happens to a developer who breaks the rules",
        paragraphs: [
          "<a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=118\" target=\"_blank\" rel=\"noopener noreferrer\">Article 16 of the law</a> sets a jail sentence, a fine of at least AED 100,000, or both, for offences that include misappropriating money handed over for a project and knowingly offering units in a fraudulent one. Under Article 17, a developer can also be struck off the DLD’s register, for example for failing without an acceptable reason to start building within six months of getting permission to sell.",
          "Those penalties do not repay you. If you think money has gone to the wrong place, collect your receipts and SPA, write to the developer and the escrow bank, contact the DLD, and take legal advice early."
        ]
      },
      {
        id: "faqs",
        heading: "Dubai escrow accounts: common questions",
        paragraphs: [
          "Short answers to the questions buyers ask most often."
        ],
        faqs: [
          {
            question: "Is escrow mandatory for off-plan property in Dubai?",
            answer: "Yes, as a rule. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says the escrow law applies to all developers in Dubai who sell units off-plan and take payments from buyers. RERA can excuse a developer in some cases, so ask for written proof if you are told a project is exempt."
          },
          {
            question: "Can the developer take money out whenever it wants?",
            answer: "No. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says releases follow the construction stages set out in the agreement between the developer and the bank. The bank’s engineer checks on site that a stage is finished first."
          },
          {
            question: "Should my booking fee go into the escrow account?",
            answer: "Yes. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says all amounts received from buyers of off-plan units must be deposited in the project’s escrow account, including money a developer collected before the account was opened."
          },
          {
            question: "Do I get all my money back if the project is cancelled?",
            answer: "Not always from the account itself. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says its liquidation section distributes the escrow money in full or in proportion, depending on what is left. The developer is asked to return investors’ payments within 60 days, which RERA can extend, and the case goes to court if it does not comply."
          },
          {
            question: "Can the developer’s creditors take the escrow money?",
            answer: "No. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=116\" target=\"_blank\" rel=\"noopener noreferrer\">Article 9 of Law No. 8 of 2007</a> says payments in the account cannot be attached for the benefit of the developer’s creditors."
          },
          {
            question: "How do I find my project’s escrow account number?",
            answer: "Ask the developer for it in writing and check it against your SPA before you pay. Once you have bought, the <a href=\"https://dubailand.gov.ae/en/eservices/dubai-rest/\" target=\"_blank\" rel=\"noopener noreferrer\">Dubai REST app</a> shows off-plan buyers the escrow account number for their project."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you transfer any money",
        paragraphs: [
          "<ul><li>Find the escrow clause in the SPA and note the bank, account name and account number.</li><li>Check the bank against the DLD’s list of approved trustees.</li><li>Compare how much you will have paid at each stage with how much should be built by then.</li><li>File every receipt with the SPA.</li></ul>",
          "<p>For the full purchase from reservation to keys, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. You can browse current launches in our <a href=\"/offplan\">off-plan catalogue</a>, including <a href=\"/offplan/damac-riverside\">DAMAC Riverside</a> and projects by <a href=\"/developers/binghatti\">Binghatti</a>. If you would like us to go through the escrow and payment clauses of an SPA with you, <a href=\"/contact-us\">contact our team</a>.</p>"
        ]
      }
    ]
  },
  'off-plan-agent-commission-dubai': {
    dateLong: "29 December 2026",
    lastUpdated: "29 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "who-appoints",
        label: "1. The rule: who appoints, pays"
      },
      {
        id: "developer-pays",
        label: "2. When the developer pays"
      },
      {
        id: "buyer-pays",
        label: "3. When you might pay"
      },
      {
        id: "example",
        label: "4. Worked example"
      },
      {
        id: "incentives",
        label: "5. What “free” advice means"
      },
      {
        id: "disputes",
        label: "6. If there is a dispute"
      },
      {
        id: "faqs",
        label: "Agent commission: common questions"
      },
      {
        id: "next",
        label: "Before you sign with an agent"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "When you buy off-plan from a developer through an agent the developer has appointed, the developer normally pays the commission and you do not. The rule behind this is about who hires the agent. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=134\" target=\"_blank\" rel=\"noopener noreferrer\">Article 33 of Dubai’s brokers bylaw</a> says an agent is paid by the party that appoints them.",
          "So the question to ask is not only “is it free?” but “am I signing anything that appoints you?” If you sign your own fee agreement with an agent, you can owe a fee under it, even on a new launch. If you buy an off-plan unit from its current owner rather than the developer, expect commission to be part of the deal."
        ]
      },
      {
        id: "who-appoints",
        heading: "1. The rule: whoever appoints the agent pays",
        paragraphs: [
          "Bylaw No. 85 of 2006 is the Dubai regulation that covers estate agents, which it calls real estate brokers. We read it in the Dubai Land Department’s (DLD) 2014 English edition. The DLD’s <a href=\"https://dubailand.gov.ae/media/i31iv1n0/real_estate_brokerage_practice_guide_2024.pdf#page=4\" target=\"_blank\" rel=\"noopener noreferrer\">November 2024 practice guide for brokers</a> still lists it as the governing text. Four points matter to a buyer:",
          "<ul><li><strong>The appointing party pays.</strong> If both sides appoint the same agent, <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=134\" target=\"_blank\" rel=\"noopener noreferrer\">Article 33</a> makes each side liable for its own share, even if they agree between themselves that one of them will pay it all.</li><li><strong>The agreement must be in writing.</strong> <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=132\" target=\"_blank\" rel=\"noopener noreferrer\">Article 26</a> says it must name the parties and set out the property and the terms.</li><li><strong>There is no official rate.</strong> <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=132\" target=\"_blank\" rel=\"noopener noreferrer\">Article 27</a> leaves the fee to the agreement. If the agreement is silent, prevailing practice decides, which is a good reason not to leave it silent.</li><li><strong>The fee follows a completed deal.</strong> <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=133\" target=\"_blank\" rel=\"noopener noreferrer\">Article 28</a> says it is due once the sale contract is signed and registered with the DLD, unless the agreement says otherwise.</li></ul>",
          "Read the second half of that first point twice. A verbal “don’t worry, the other side is covering it” is weaker than it sounds if your signature is on a document that appoints the agent."
        ]
      },
      {
        id: "developer-pays",
        heading: "2. New launches: when the developer pays",
        paragraphs: [
          "A developer that wants agents to sell its project has to put that relationship on paper. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=50\" target=\"_blank\" rel=\"noopener noreferrer\">Article 10 of the bylaw to Law No. 13 of 2008</a> requires three things: the project is registered with the DLD, the developer has an agreement with a licensed broker, and that marketing agreement is itself registered with the DLD. The <a href=\"https://dubailand.gov.ae/media/i31iv1n0/real_estate_brokerage_practice_guide_2024.pdf#page=12\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s guide for brokers</a> repeats that there must be a marketing contract between the developer and the brokerage office.",
          "That contract is why the developer is normally the one paying. It is also a simple test for you. Ask: “Does your company have a marketing agreement with this developer for this project?” A yes tells you who appointed the agent. A no, or a vague answer, means you should find out how they expect to be paid before going further.",
          "What you pay for the unit should never pass through the agent’s account. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=50\" target=\"_blank\" rel=\"noopener noreferrer\">Article 12 of the same bylaw</a> says sale proceeds go into the project’s escrow account. The agent may not bank them, or take commission out of them first, and any agreement to the contrary is void. Our guide to <a href=\"/articles/dubai-off-plan-escrow-law\">Dubai’s off-plan escrow law</a> explains how that account works."
        ]
      },
      {
        id: "buyer-pays",
        heading: "3. When a buyer might pay",
        paragraphs: [
          "<table><thead><tr><th>Situation</th><th>Who appoints the agent</th><th>Who normally pays</th><th>What to check</th></tr></thead><tbody><tr><td>New unit, developer’s agent</td><td>Developer</td><td>Developer</td><td>You have signed no fee agreement of your own</td></tr><tr><td>New unit, and you hired an adviser</td><td>Developer, you, or both</td><td>Each side pays its own share</td><td>The fee clause in your agreement</td></tr><tr><td>New unit, developer’s own sales team</td><td>No outside agent</td><td>No agency commission</td><td>Other fees in the reservation form</td></tr><tr><td>Resale before handover</td><td>Seller, buyer, or both</td><td>As agreed in writing</td><td>Whose agent it is, and the amount including VAT</td></tr></tbody></table>",
          "<p>Source: our reading of <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=134\" target=\"_blank\" rel=\"noopener noreferrer\">Article 33 of Bylaw No. 85 of 2006</a>, checked on 29 December 2026.</p>",
          "<strong>The document to look for.</strong> The DLD’s standard contracts are known by letters. The <a href=\"https://dubailand.gov.ae/media/i31iv1n0/real_estate_brokerage_practice_guide_2024.pdf#page=7\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s guide</a> describes Contract A as the marketing agreement between a seller and a brokerage, Contract B as the agreement between a buyer and a broker, and Contract F as the sale agreement between seller and buyer. If you are asked to sign a Contract B, or a company’s own “buyer agreement”, you are entering into an agreement with the agent. That can be perfectly reasonable, but read the fee clause first.",
          "<strong>Resales are different.</strong> Here the seller is an investor, not the developer, so the developer’s marketing contract does not cover the sale. Our guide to <a href=\"/articles/selling-off-plan-property-before-handover-dubai\">selling off-plan before handover</a> covers the developer’s consent and the other costs.",
          "<img src=\"/images/articles/off-plan-agent-commission-agreement.jpg\" alt=\"A blank cream agreement and navy pen on a stone desk beside a calculator, two house keys and a small white model of an apartment building\" loading=\"lazy\" />"
        ]
      },
      {
        id: "example",
        heading: "4. Worked example: one apartment, three outcomes",
        paragraphs: [
          "These figures are illustrative. We have assumed a commission of 2% wherever the buyer pays, only to show the arithmetic. It is not an official rate. VAT is 5%, the <a href=\"https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat\" target=\"_blank\" rel=\"noopener noreferrer\">standard UAE rate</a>, and is charged on the commission, not on the price of the home.",
          "<table><thead><tr><th>Case</th><th>Price</th><th>Commission the buyer owes</th><th>VAT on it</th><th>Total for the buyer</th></tr></thead><tbody><tr><td>A. New unit, agent appointed only by the developer</td><td>AED 1,600,000</td><td>AED 0</td><td>AED 0</td><td>AED 0</td></tr><tr><td>B. Same unit, but the buyer also signed a 2% fee agreement</td><td>AED 1,600,000</td><td>AED 32,000</td><td>AED 1,600</td><td>AED 33,600</td></tr><tr><td>C. Similar unit bought from an investor, buyer pays 2%</td><td>AED 1,750,000</td><td>AED 35,000</td><td>AED 1,750</td><td>AED 36,750</td></tr></tbody></table>",
          "The gap between A and B is AED 33,600 on the same apartment, and the only difference is one signature. Commission is also cash you need early, on top of your first instalments and the DLD registration fee. Our guide to <a href=\"/articles/dubai-property-buying-costs\">what buying in Dubai really costs</a> lists the rest."
        ]
      },
      {
        id: "incentives",
        heading: "5. What “free to the buyer” does and does not mean",
        paragraphs: [
          "We should be open here: Capital Dreams is a brokerage, so we have an interest in this subject. An agent paid by a developer has a reason to want you to buy, and may be paid differently by different developers. That does not make the advice bad. It does mean you should ask questions.",
          "The bylaw gives you some protection. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=131\" target=\"_blank\" rel=\"noopener noreferrer\">Article 19</a> says that even though an agent represents only one party, they must faithfully disclose the transaction details and conditions they know about, and are responsible for any fraud or mistake they commit. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=132\" target=\"_blank\" rel=\"noopener noreferrer\">Article 23</a> says an agent who breaches their duties to their own client by acting for the other side, in a way that is inconsistent with good faith, loses the right to be paid.",
          "Four questions bring most of it into the open:",
          "<ul><li>Who is paying you on this sale, and will you put in writing that I owe you nothing?</li><li>Which projects did you rule out for me, and why?</li><li>Which developers in this area do you not work with?</li><li>Can I see the developer’s own dated price list and payment plan for this unit?</li></ul>",
          "The last one lets you compare what you have been quoted with what the developer is offering. If the numbers differ, ask why before you reserve."
        ]
      },
      {
        id: "disputes",
        heading: "6. If you are asked for a fee you did not expect",
        paragraphs: [
          "<ul><li><strong>Ask for the document.</strong> Request the signed agreement that appoints the agent and states the fee. Do not pay on the strength of a message or an invoice alone.</li><li><strong>Check the licence.</strong> The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says a broker can lose the right to commission if they are found not to be licensed by the Real Estate Regulatory Agency (RERA). You can search the DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/licensed-real-estate-brokers/\" target=\"_blank\" rel=\"noopener noreferrer\">list of licensed brokers</a> by name or office.</li><li><strong>Use the right channel.</strong> The DLD takes <a href=\"https://dubailand.gov.ae/en/eservices/complaint/\" target=\"_blank\" rel=\"noopener noreferrer\">complaints against real estate companies</a> for breaches of the rules. Its <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">FAQ</a> says it closes complaints that are really contract claims, including refunds and compensation. For those, take legal advice.</li></ul>",
          "For wider checks on the project itself, use our <a href=\"/articles/check-off-plan-project-dubai\">five checks before you pay a deposit</a>."
        ]
      },
      {
        id: "faqs",
        heading: "Off-plan agent commission: common questions",
        paragraphs: [
          "Short answers to the questions buyers ask most often."
        ],
        faqs: [
          {
            question: "Do buyers pay agent commission on off-plan property in Dubai?",
            answer: "Normally not when buying a new unit through an agent the developer appointed. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=134\" target=\"_blank\" rel=\"noopener noreferrer\">Article 33 of Bylaw No. 85 of 2006</a> says the party that appoints the agent pays. You can still owe a fee if you sign your own agreement with an agent, or if you buy from an existing owner."
          },
          {
            question: "Is there a fixed commission rate set by the DLD?",
            answer: "No. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says commission is set by the agreement, and that prevailing custom applies if the agreement does not state it. Get the amount, who pays it and when it is due in writing."
          },
          {
            question: "Is VAT added to agency commission?",
            answer: "Yes, if the brokerage is registered for VAT. The <a href=\"https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat\" target=\"_blank\" rel=\"noopener noreferrer\">UAE government portal</a> gives the rate as 5% and says registered businesses charge it to their customers. Ask whether a quoted fee includes it."
          },
          {
            question: "When does an agent’s commission become due?",
            answer: "The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says the broker is paid after the sale contract is concluded and registered with the DLD, unless the brokerage contract says otherwise. Check your agreement for an earlier date."
          },
          {
            question: "Do I owe anything if the purchase does not go ahead?",
            answer: "Usually not for the agent’s time or expenses. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says a broker whose efforts do not lead to a signed contract cannot claim costs, unless the brokerage contract says otherwise. A reservation payment to the developer is a separate matter, so check the reservation form."
          },
          {
            question: "Can I pay my booking deposit to the agent?",
            answer: "No. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=50\" target=\"_blank\" rel=\"noopener noreferrer\">Article 12 of the bylaw to Law No. 13 of 2008</a> says a broker must put off-plan sale proceeds in the project’s escrow account, not its own. Pay the escrow account named in your documents."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you sign with an agent",
        paragraphs: [
          "<ul><li>Ask who appointed the agent and who is paying.</li><li>Read every form for a fee clause, including the reservation form.</li><li>If you owe nothing, get that confirmed by email. If you owe a fee, get the amount, the VAT and the due date in writing.</li><li>Look the agent up on the DLD’s list.</li><li>Pay your booking deposit and instalments only into the project’s escrow account.</li></ul>",
          "<p>For the whole purchase from reservation to keys, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. You can compare current launches in our <a href=\"/offplan\">off-plan catalogue</a>, including <a href=\"/offplan/sobha-orbis\">Sobha Orbis</a> and projects by <a href=\"/developers/emaar\">Emaar</a>. If you are considering a unit with us, <a href=\"/contact-us\">contact our team</a> and ask us the same questions.</p>"
        ]
      }
    ]
  },
  'gift-off-plan-property-dubai': {
    dateLong: "31 December 2026",
    lastUpdated: "31 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "allowed",
        label: "1. Can an unfinished home be gifted?"
      },
      {
        id: "who",
        label: "2. Who can receive it"
      },
      {
        id: "developer",
        label: "3. The developer and the payment plan"
      },
      {
        id: "cost",
        label: "4. What it costs"
      },
      {
        id: "example",
        label: "5. Worked example"
      },
      {
        id: "steps",
        label: "6. How to register it"
      },
      {
        id: "think",
        label: "7. When a gift is the wrong tool"
      },
      {
        id: "faqs",
        label: "Gifting off-plan: common questions"
      },
      {
        id: "next",
        label: "Before you gift an off-plan home"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Yes, as far as the Dubai Land Department (DLD) is concerned. You can give a Dubai off-plan property to your husband, wife, child or parent before it is finished, and register it as a gift. The <a href=\"https://dubailand.gov.ae/ar/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s Arabic gift page</a> sets the fee at 0.125% of what the property is valued at, and at least AED 2,000. Registering a sale costs 4%, under the <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=36\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s fee table</a>.",
          "Settle two things first: whether your developer has to agree, and who pays the instalments still due. A gift changes the name on the register. It does not pay off the payment plan."
        ]
      },
      {
        id: "allowed",
        heading: "1. Can you gift a home that is not finished?",
        paragraphs: [
          "Some guides say you must wait for the title deed. The DLD’s own page says otherwise, but only in one of its two languages.",
          "The <a href=\"https://dubailand.gov.ae/en/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">English page</a> describes gifts of all or part of a property and does not mention off-plan. The <a href=\"https://dubailand.gov.ae/ar/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">Arabic page</a> adds a line to its fee list for units at the initial-sale stage, which is how the DLD describes an off-plan purchase. In our translation, the line says the same 0.125% fee and AED 2,000 minimum apply, and that the document issued is a “statement certificate” rather than a title deed.",
          "The law fits with this. Off-plan purchases are recorded in the interim register, often called Oqood. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=77\" target=\"_blank\" rel=\"noopener noreferrer\">Article 6 of Law No. 13 of 2008</a> says units on that register can be disposed of by sale, mortgage or any other legal disposition. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=76\" target=\"_blank\" rel=\"noopener noreferrer\">Article 3</a> says a disposition that transfers ownership is void unless it is entered there. We read both in the DLD’s 2014 English edition.",
          "That second point matters most to families. A signed letter, or a promise that “this one is for my daughter”, does not move an off-plan unit into her name. Registration does. Our guide to <a href=\"/articles/oqood-registration-dubai-off-plan\">Oqood registration</a> shows how to check whose name is on the record now."
        ]
      },
      {
        id: "who",
        heading: "2. Who can receive the gift",
        paragraphs: [
          "The <a href=\"https://dubailand.gov.ae/en/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s gift service</a> covers a mother, father, spouse or children, and companies. Brothers, sisters, grandchildren, cousins and friends are not on the list. If you want to transfer to one of them, ask a trustee centre which route applies before you agree anything.",
          "<ul><li><strong>Part of a home counts.</strong> The service covers full and partial gifts, so you can add a husband or wife as co-owner and keep your own share.</li><li><strong>It has to be a real gift.</strong> The service is for transfers without payment. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=34\" target=\"_blank\" rel=\"noopener noreferrer\">Articles 5 and 6 of the DLD’s fee resolution</a> treat false information about a deal’s value as fee evasion, with a fine of double the fee. If the other person is paying you for the unit, it is a sale.</li><li><strong>Nationality still matters.</strong> Foreign owners can only hold property in designated areas. See <a href=\"/articles/can-foreigners-buy-property-dubai-freehold\">who can buy, and where</a>.</li><li><strong>Living abroad.</strong> The document list accepts a passport copy from non-resident foreigners, but the same page’s residency line names only citizens and residents. If either of you lives outside the UAE, confirm with a trustee centre first.</li></ul>"
        ]
      },
      {
        id: "developer",
        heading: "3. The developer and the unpaid instalments",
        paragraphs: [
          "The DLD’s gift page does not list a developer’s no objection certificate (NOC). We would not read that as “not needed”. The DLD asks for one when <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-inheritance-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">heirs register a home that is still under construction</a>, and it asks for an electronic one when a <a href=\"https://dubailand.gov.ae/en/eservices/property-sale-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">completed home in a freehold area is sold</a>. Your sale and purchase agreement (SPA) may also restrict transfers. Ask the developer in writing.",
          "Then deal with the money. We found no DLD page that says who owes the remaining instalments after a gift, so do not assume. Get written answers to these questions:",
          "<ul><li>Do you allow a gift at this stage, or must a set share of the price be paid first?</li><li>Will you issue a new SPA or an addendum in the new owner’s name?</li><li>Who is liable for the remaining instalments, and am I released?</li><li>What do you charge? <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=77\" target=\"_blank\" rel=\"noopener noreferrer\">Article 7 of Law No. 13 of 2008</a> limits developers to administrative costs the DLD has approved.</li></ul>",
          "<strong>If there is a mortgage,</strong> speak to the bank first. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says an owner cannot transact a mortgaged property without the bank’s consent, and that the duty to pay passes to the person receiving it.",
          "<img src=\"/images/articles/off-plan-gift-folder-keys.jpg\" alt=\"A cream folder tied with a navy ribbon on a stone desk beside two brass keys, a navy pen and a small model of an apartment building in scaffolding\" loading=\"lazy\" />"
        ]
      },
      {
        id: "cost",
        heading: "4. What it costs to register",
        paragraphs: [
          "<table><thead><tr><th>Charge</th><th>Amount</th><th>Note</th></tr></thead><tbody><tr><td>DLD gift fee</td><td>0.125% of the valuation, or AED 2,000 if higher</td><td>The minimum applies up to a valuation of AED 1.6 million</td></tr><tr><td>Trustee centre, below AED 2 million</td><td>AED 2,000 plus VAT</td><td>Charged by the service partner</td></tr><tr><td>Trustee centre, AED 2 million or more</td><td>AED 4,000 plus VAT</td><td>Charged by the service partner</td></tr><tr><td>Title deed and apartment or villa map</td><td>AED 250 each</td><td>Listed for gifts in general; ask whether they apply before completion</td></tr><tr><td>Knowledge and innovation fees</td><td>AED 10 each</td><td>The Arabic page applies them to each fee</td></tr></tbody></table>",
          "<p>Source: DLD gift registration pages in <a href=\"https://dubailand.gov.ae/en/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">English</a> and <a href=\"https://dubailand.gov.ae/ar/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">Arabic</a>, checked on 31 December 2026.</p>",
          "Unless you agree something different, the recipient pays the gift fee, under <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=33\" target=\"_blank\" rel=\"noopener noreferrer\">Article 3 of the fee resolution</a>. The fee is based on the property’s valuation, not on what you have paid the developer so far. The DLD says <a href=\"https://dubailand.gov.ae/en/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">smart valuation</a> is available for apartments and villas. Ask which valuation applies to a unit still being built, and whether it costs extra."
        ]
      },
      {
        id: "example",
        heading: "5. Worked example: giving a flat to a daughter",
        paragraphs: [
          "These figures are illustrative. A father bought an off-plan apartment for AED 1,800,000 and has paid 40% of the price, AED 720,000. The unit is valued at AED 1,800,000 and he gives all of it to his daughter. VAT is 5%, the <a href=\"https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat\" target=\"_blank\" rel=\"noopener noreferrer\">standard UAE rate</a>, and applies to the trustee centre’s charge.",
          "<table><thead><tr><th>Item</th><th>Working</th><th>Amount</th></tr></thead><tbody><tr><td>DLD gift fee</td><td>0.125% × AED 1,800,000</td><td>AED 2,250</td></tr><tr><td>Trustee centre</td><td>AED 2,000 + 5% VAT</td><td>AED 2,100</td></tr><tr><td><strong>Main registration costs</strong></td><td></td><td><strong>AED 4,350</strong></td></tr><tr><td>For comparison: 4% sale fee</td><td>4% × AED 1,800,000</td><td>AED 72,000</td></tr><tr><td>Still owed to the developer</td><td>AED 1,800,000 − AED 720,000</td><td>AED 1,080,000</td></tr></tbody></table>",
          "We have left out the small knowledge and innovation fees, any valuation, title deed or map charge, document attestation and the developer’s own costs. The saving on the DLD fee is large, but the last row is the bigger number. Before the daughter accepts, the family needs to know who will pay the AED 1,080,000, and from which account."
        ]
      },
      {
        id: "steps",
        heading: "6. How to register the gift",
        paragraphs: [
          "The <a href=\"https://dubailand.gov.ae/en/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s gift page</a> sends applicants to a Real Estate Registration Trustee centre. It allows about 20 minutes for the appointment. Allow much longer for the paperwork.",
          "<ol><li><strong>Get the developer’s position in writing,</strong> and the bank’s if there is a loan.</li><li><strong>Prepare proof of the relationship.</strong> Spouses need their marriage certificate, and children their birth certificate. If it was issued abroad, have it translated, then stamped by that country’s foreign ministry and the UAE embassy there. Your own embassy in the UAE must also confirm the family link for a child.</li><li><strong>Bring identification.</strong> Residents show an Emirates ID. Non-residents need a copy of a current passport.</li><li><strong>Arrange a power of attorney</strong> if someone will sign for either of you.</li><li><strong>Pay the fees and collect the document.</strong> For an off-plan unit, expect the statement certificate. Check the names, the unit number and each person’s share before you leave.</li></ol>",
          "Make sure the developer’s records show the new owner well before completion, when the unit moves to the main register."
        ]
      },
      {
        id: "think",
        heading: "7. When a gift may be the wrong tool",
        paragraphs: [
          "<ul><li><strong>You are gifting to plan for inheritance.</strong> A gift takes effect now. A will takes effect later, and the DLD treats the two as <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-inheritance-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">separate transactions</a>. Speak to a lawyer who knows your home country’s rules as well as the UAE’s, because a gift can be taxed abroad.</li><li><strong>Your visa rests on this property.</strong> Giving away all or part of it could affect that. Read our guide to the <a href=\"/articles/uae-golden-visa-through-property\">Golden Visa through property</a> and check with the authority before you transfer.</li><li><strong>You may want the money back.</strong> Once it is registered, the unit belongs to someone else, who would have to agree to any later sale.</li><li><strong>You have not bought yet.</strong> If you already know the home is for your spouse or child, ask the developer to put the right names on the SPA from the start.</li></ul>",
          "If you simply want to leave the payment plan, <a href=\"/articles/selling-off-plan-property-before-handover-dubai\">selling before handover</a> is a different process with different costs."
        ]
      },
      {
        id: "faqs",
        heading: "Gifting off-plan property: common questions",
        paragraphs: [
          "Short answers to the questions families ask most often."
        ],
        faqs: [
          {
            question: "Can I add my wife or husband to my off-plan property?",
            answer: "Yes, by gifting a share. The <a href=\"https://dubailand.gov.ae/en/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s gift service</a> covers full and partial gifts to a spouse. You need proof of marriage and identification. Ask the developer whether it must agree first and whether it will amend the SPA."
          },
          {
            question: "How much is the DLD gift fee for an off-plan unit?",
            answer: "The <a href=\"https://dubailand.gov.ae/ar/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s Arabic gift page</a> gives 0.125% of the valuation, and never less than AED 2,000. The trustee centre charges separately: AED 2,000 plus VAT for a property under AED 2 million, and AED 4,000 plus VAT at or above that."
          },
          {
            question: "Can I gift property to my brother or sister?",
            answer: "The <a href=\"https://dubailand.gov.ae/en/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s gift service</a> lists parents, a spouse, children and companies. Siblings are not included. Ask a trustee centre which route and fee would apply."
          },
          {
            question: "Do I pay the gift fee, or does my relative?",
            answer: "Your relative, by default. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=33\" target=\"_blank\" rel=\"noopener noreferrer\">Article 3 of the DLD fee resolution</a> puts the fee on whoever receives the rights, but lets you agree something else between you."
          },
          {
            question: "Will my child get a title deed straight away?",
            answer: "Not while the home is still off-plan. The <a href=\"https://dubailand.gov.ae/ar/eservices/property-gift-registration/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s Arabic gift page</a> refers to a statement certificate for units at the initial-sale stage. The title deed follows once the building is complete and the unit is on the main register."
          },
          {
            question: "Can I gift an off-plan unit that has a mortgage?",
            answer: "Only with the bank’s consent. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says a mortgaged property cannot be transacted without it, and that responsibility for the payments passes to the person who takes over the property."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you gift an off-plan home",
        paragraphs: [
          "<ul><li>Check that the person is on the DLD’s list.</li><li>Get the developer’s answer in writing, including who owes the remaining instalments.</li><li>Get the bank’s consent if there is a loan.</li><li>Start attesting foreign certificates early.</li><li>Ask the trustee centre for a full fee quote for an off-plan gift, not a completed one.</li><li>Take legal advice on inheritance, tax and visas.</li></ul>",
          "<p>For how an off-plan purchase works from reservation to keys, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. If you are choosing a home for a family member, compare launches in our <a href=\"/offplan\">off-plan catalogue</a>, including <a href=\"/offplan/emaar-terra-heights\">Emaar Terra Heights</a> and projects by <a href=\"/developers/sobha-realty\">Sobha Realty</a>, or <a href=\"/contact-us\">contact our team</a> and ask about naming the right owners from the start.</p>"
        ]
      }
    ]
  },
  'off-plan-property-residence-visa-dubai': {
    dateLong: "31 December 2026",
    lastUpdated: "31 December 2026",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "news",
        label: "1. What changed in December 2026"
      },
      {
        id: "owner-permit",
        label: "2. The property-owner permit"
      },
      {
        id: "off-plan",
        label: "3. Where off-plan buyers stand"
      },
      {
        id: "compare",
        label: "4. The three permits compared"
      },
      {
        id: "example",
        label: "5. Worked example"
      },
      {
        id: "cost",
        label: "6. What it costs"
      },
      {
        id: "keep",
        label: "7. Applying and renewing"
      },
      {
        id: "faqs",
        label: "Off-plan and residency: common questions"
      },
      {
        id: "next",
        label: "Before you buy for a visa"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "Plan on getting a property residence permit after handover, not when you sign. Dubai’s residency authority, the GDRFA, says a home must be <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">fully constructed, habitable and fully owned by the applicant</a> before its owner can apply for the ordinary property-owner permit. It also asks for an ownership certificate and proof of income.",
          "The 10-year Golden Visa is a separate route for owners of property worth <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">at least AED 2 million</a>. If residency is part of your reason for buying off-plan, get the visa position in writing before you pay a deposit."
        ]
      },
      {
        id: "news",
        heading: "1. What changed in December 2026",
        paragraphs: [
          "On 29 December 2026, Dubai announced that property investors can apply for residency online through a service called Taskeen. It connects the GDRFA with the Dubai Land Department (DLD), so ownership can be checked electronically. The announcement, as reported by Khaleej Times, Gulf News and Emirates 24|7, describes three permits: two years for property investors, five years for retired investors and 10 years for Golden Visa holders.",
          "Many headlines mention five minutes. That is the time to send the application, not to receive a visa. Khaleej Times reports that approval still depends on eligibility checks, a medical test and Emirates ID steps.",
          "A quicker form does not change what you must own. For an off-plan buyer, that is the part to understand first."
        ]
      },
      {
        id: "owner-permit",
        heading: "2. What the property-owner permit asks for",
        paragraphs: [
          "This is the permit most people mean by the “two-year property visa”. The <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA’s service page</a> does not state its length, but it does list the conditions:",
          "<ul><li><strong>The building is finished.</strong> Owners of undeveloped plots are excluded too.</li><li><strong>The home is fit to live in.</strong></li><li><strong>You have an ownership certificate</strong> from the property registration authority.</li><li><strong>The home is fully owned by you,</strong> the applicant.</li><li><strong>You have an income</strong> of at least <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">AED 10,000 a month</a>, or can show you are financially solvent for the whole stay.</li></ul>",
          "You also need a passport copy, a recent photo on a white background, a salary certificate or employment contract, and six months of bank statements.",
          "<strong>Is there a minimum property value?</strong> The <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA page</a> does not state one. News reports say sole owners no longer face a minimum, while each co-owner’s share must reach a set amount. We could not find those terms on a live official page when we checked on 31 December 2026, so we are not quoting a figure. Ask for the current one in writing, especially if you are buying with someone else."
        ]
      },
      {
        id: "off-plan",
        heading: "3. Where that leaves an off-plan buyer",
        paragraphs: [
          "Official pages do not agree. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s FAQ</a> says you can apply on a property under construction and receive a residency that is “annual”. The same section still lists older permit types that differ from the three announced in December. The <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA page</a> says the property must be fully constructed.",
          "We would plan around the stricter rule. In April 2026 the two authorities agreed to move property residency services into the GDRFA’s system, so its conditions are the ones your application is likely to meet. If anyone tells you a unit under construction is enough, ask them to show you the current rule and the name of the permit.",
          "There is a practical reason too. While you are paying instalments, your purchase is on the DLD’s interim register, not the main one. Our guide to <a href=\"/articles/oqood-registration-dubai-off-plan\">Oqood registration</a> explains the difference. The title deed comes after completion, so a late building also means a late visa application. Read <a href=\"/articles/off-plan-handover-delay-dubai\">what to do if handover slips</a> before you fix a moving date.",
          "<img src=\"/images/articles/property-investor-visa-keys-passport.jpg\" alt=\"A plain navy booklet, two brass keys, a white scale model of an apartment block and a cream folder on a pale oak desk\" loading=\"lazy\" />"
        ]
      },
      {
        id: "compare",
        heading: "4. The three property permits compared",
        paragraphs: [
          "<table><thead><tr><th>Permit</th><th>Property condition</th><th>Other main conditions</th></tr></thead><tbody><tr><td>Property owner</td><td>Finished, habitable and fully owned by the applicant</td><td>Income of AED 10,000 a month, or proof of solvency</td></tr><tr><td>Retired owner, 5 years</td><td>Property worth at least AED 1 million, together with a deposit of at least AED 1 million</td><td>Aged 55 or over with 15 years’ work. A fixed income of AED 240,000 a year is an alternative to the property and deposit</td></tr><tr><td>Golden Visa, 10 years</td><td>One or more properties worth at least AED 2 million in total</td><td>The DLD certifies the value, and a lien is placed on the property</td></tr></tbody></table>",
          "<p>Source: GDRFA service pages for <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">property owners</a>, <a href=\"https://gdrfad.gov.ae/en/services/8ea80db0-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">retired residents</a> and <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">Golden Visa investors</a>, checked on 31 December 2026. Each page has further conditions.</p>",
          "Two Golden Visa conditions deserve attention from investors:",
          "<ul><li><strong>You cannot sell freely.</strong> The <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA page</a> says the property may not be disposed of during the 10-year residency. If your plan is to resell at handover, that conflicts with using the same unit for this visa.</li><li><strong>Shares are counted separately.</strong> If you own jointly, <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">your own share</a> must be worth at least AED 2 million.</li></ul>",
          "The same page accepts mortgaged homes and “all types” of property, but it does not mention unfinished ones. Ask that question directly. Our guide to the <a href=\"/articles/uae-golden-visa-through-property\">Golden Visa through property</a> covers the wider process."
        ]
      },
      {
        id: "example",
        heading: "5. Worked example: two buyers and one payment plan",
        paragraphs: [
          "These figures are illustrative. Maya buys an off-plan apartment alone for AED 1,400,000 on a 60/40 plan, with handover due in two years. She earns AED 18,000 a month.",
          "<table><thead><tr><th>Stage</th><th>Paid to the developer</th><th>Property-owner permit</th></tr></thead><tbody><tr><td>Contract signed, 20% paid</td><td>AED 280,000</td><td>Building not finished: do not plan on it</td></tr><tr><td>Just before handover, 60% paid</td><td>AED 840,000</td><td>Still not finished: do not plan on it</td></tr><tr><td>Handover, final 40% paid</td><td>AED 1,400,000</td><td>Can prepare to apply once she has her ownership certificate</td></tr></tbody></table>",
          "Her income is above the <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">AED 10,000 a month</a> on the GDRFA page. At AED 1,400,000, the apartment is AED 600,000 short of the <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">Golden Visa’s AED 2 million</a>.",
          "Now take a couple who own a finished home worth AED 3,000,000. Split 50/50, each share is AED 1,500,000, so neither reaches <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">AED 2 million</a> on that home alone. Split 70/30, one share is AED 2,100,000 and the other AED 900,000, so one of them does. Do not choose your shares for a visa alone: they also decide who owns the money when you sell."
        ]
      },
      {
        id: "cost",
        heading: "6. What it costs, and what is not on the list",
        paragraphs: [
          "For the property-owner permit, the <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA page</a> lists AED 200 for the permit, AED 500 for applying inside the country, AED 10 each for the knowledge and innovation fees, and AED 20 for delivery. That is AED 740. The permit fee rises by AED 100 a year when the residency is longer than two years.",
          "Do not budget on AED 740 alone. It is only what that page lists. Allow for a medical test, an Emirates ID, health insurance and the service centre’s own charges, and expect the full amount to be higher. Ask an approved centre for one itemised quote, with family members priced separately.",
          "None of this replaces the cost of buying. See our guide to <a href=\"/articles/dubai-property-buying-costs\">Dubai property buying costs</a> for registration and other fees."
        ]
      },
      {
        id: "keep",
        heading: "7. Applying, and keeping the permit",
        paragraphs: [
          "The December reports say you can apply on the GDRFA website under “Taskeen – Real Estate Investor Residency”, or at an Amer centre. For now, the <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA’s property-owner page</a> names five centres approved for property applications: Al Tarash, Gulf Vision, Golden Cube, Al Yalayis and AGSH. It gives an expected completion time of 48 hours for that service.",
          "<ul><li><strong>Renewal can ask for more.</strong> The <a href=\"https://gdrfad.gov.ae/en/services/dff87d82-b81d-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">renewal page</a> lists an income of AED 15,000 a month, or proof of solvency. That is higher than on the first application page.</li><li><strong>Selling matters.</strong> Renewal again needs an ownership certificate. If you sell the home, you lose the basis for the permit.</li><li><strong>You have time to leave.</strong> The <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">grace period</a> after a permit expires or is cancelled is 60 days.</li><li><strong>Long absences.</strong> <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">Golden Visa holders are exempt</a> from the 180-day rule on time outside the country. The property-owner page offers no such exemption, so ask before a long trip.</li></ul>"
        ]
      },
      {
        id: "faqs",
        heading: "Off-plan property and residency: common questions",
        paragraphs: [
          "Short answers to the questions buyers ask before they reserve."
        ],
        faqs: [
          {
            question: "Can I get a Dubai residence visa with an off-plan property?",
            answer: "Do not rely on it before completion. The <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA’s property-owner page</a> requires a fully constructed, habitable home. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s FAQ</a> still mentions an annual residency for property under construction, so ask an approved centre which rule applies to you."
          },
          {
            question: "Does an Oqood certificate count as proof of ownership?",
            answer: "Oqood records an off-plan purchase on the interim register. The <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA page</a> asks for an ownership certificate and a finished building, so expect to need the title deed for the property-owner permit."
          },
          {
            question: "Will I get a visa in five minutes?",
            answer: "No. Five minutes is the reported time to submit the online application. Checks, a medical test and Emirates ID steps can still follow. Do not book a move or resign from a job on the strength of that figure."
          },
          {
            question: "Can I use a mortgaged home?",
            answer: "For the Golden Visa, the <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">GDRFA page</a> says a mortgaged property is acceptable. For the property-owner permit, it says the home must be <a href=\"https://gdrfad.gov.ae/en/services/f52024e6-b812-11ed-5210-4cd98f768936\" target=\"_blank\" rel=\"noopener noreferrer\">fully owned by the applicant</a> and does not explain how a loan is treated. Ask before you apply, and speak to your bank."
          },
          {
            question: "Can my family join me?",
            answer: "The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s FAQ</a> says family members can be sponsored, and the December reports say sponsorship is open under all three permits. Ask for the documents and fees for everyone at once, before you apply."
          },
          {
            question: "Can I resell my unit and keep the visa?",
            answer: "Not on the same property. The <a href=\"https://gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8\" target=\"_blank\" rel=\"noopener noreferrer\">Golden Visa page</a> bars disposal during the residency, and the property-owner permit depends on you owning the home. If you may sell early, treat the visa as a bonus."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you buy off-plan for a visa",
        paragraphs: [
          "<ul><li>Ask the GDRFA or an approved centre which permit fits you, and keep the reply.</li><li>Ask whether an unfinished home counts today, and what changes at handover.</li><li>If you are buying together, check each person’s share against the current rule.</li><li>Make sure you can show the income at renewal as well as at the start.</li><li>Have another legal way to live in the UAE until handover, with time to spare for delays.</li><li>Never accept “visa included” from a sales agent without the permit’s name in writing.</li></ul>",
          "<p>Choose the home first and treat residency as an extra. Our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a> covers the purchase from reservation to keys. If you need to apply soon, look at <a href=\"/for-sale\">homes for sale</a> that are already finished. If you can wait, compare launches in our <a href=\"/offplan\">off-plan catalogue</a>, including <a href=\"/offplan/sobha-orbis\">Sobha Orbis</a> and projects by <a href=\"/developers/emaar\">Emaar</a>. You can also <a href=\"/contact-us\">contact our team</a> with your timeline.</p>"
        ]
      }
    ]
  },
  'off-plan-expression-of-interest-eoi-dubai': {
    dateLong: "1 January 2027",
    lastUpdated: "1 January 2027",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "what",
        label: "1. What an EOI does"
      },
      {
        id: "papers",
        label: "2. EOI, reservation form and SPA"
      },
      {
        id: "money",
        label: "3. Where the money may go"
      },
      {
        id: "refund",
        label: "4. Refund terms to get in writing"
      },
      {
        id: "example",
        label: "5. Worked example"
      },
      {
        id: "dispute",
        label: "6. If a refund is refused"
      },
      {
        id: "worth",
        label: "7. Is an EOI worth it?"
      },
      {
        id: "faqs",
        label: "Off-plan EOIs: common questions"
      },
      {
        id: "next",
        label: "Before you pay an EOI"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "An expression of interest (EOI) tells a developer you want to buy in a launch before you have been given a unit. It often comes with a payment. It is not a purchase, and it does not fix a unit or a price unless the form says so. Whether you get the money back depends on the form you sign. We found no Dubai Land Department (DLD) page that sets a standard EOI amount or refund period.",
          "Before you ask “is it refundable?”, ask “where is it going?”. In <a href=\"https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">a March 2025 circular</a>, Dubai’s Real Estate Regulatory Agency (RERA) told developers not to market a project until it is registered and permitted, and not to collect any project payment outside its escrow account."
        ]
      },
      {
        id: "what",
        heading: "1. What an EOI does, and what it does not",
        paragraphs: [
          "Developers use EOIs to gauge demand and decide who is offered a unit first. You usually give your name, identification, budget and the type of home you want. Some forms also ask for money.",
          "<ul><li><strong>It can put you in the queue.</strong> Ask how the order is decided.</li><li><strong>It does not put your name on a unit.</strong> The DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">initial sale registration</a> needs a copy of the signed sale contract. An EOI is not one, so do not expect it to appear on the register.</li><li><strong>It may still bind you.</strong> A form headed “expression of interest” can contain a deadline, a deduction or a promise to buy. Read the terms, not the title.</li></ul>",
          "Reserving early is not improper in itself. The <a href=\"https://dubailand.gov.ae/en/eservices/request-a-real-estate-permit\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s permit rules</a> for property exhibitions, for example, allow preliminary reservations but not sales. Dubai off-plan projects shown there must be registered with its Escrow Account Department."
        ]
      },
      {
        id: "papers",
        heading: "2. EOI, reservation form and SPA compared",
        paragraphs: [
          "Names vary between developers. Go by what the document does.",
          "<table><thead><tr><th>Document</th><th>What it normally covers</th><th>What to settle before signing</th></tr></thead><tbody><tr><td>Expression of interest</td><td>Your interest in a launch, with no unit named</td><td>Who holds the money, how units are offered, how you withdraw</td></tr><tr><td>Reservation or booking form</td><td>One named unit at a stated price</td><td>What you lose if you pull out, and the deadline to sign the SPA</td></tr><tr><td>Sale and purchase agreement (SPA)</td><td>The sale itself: price, instalments, handover, default</td><td>Everything, ideally with a lawyer. This is the contract that gets registered</td></tr></tbody></table>",
          "The middle step is the one to watch. An EOI may be refundable while the reservation form that follows it is not. Treat each signature as a new decision. The DLD has a standard reservation form of its own, mentioned in its <a href=\"https://dubailand.gov.ae/media/wlzmuycr/know_your_rights.pdf#page=29\" target=\"_blank\" rel=\"noopener noreferrer\">2017 guide for investors</a>, so ask whether the form you are given is that one or the developer’s.",
          "Once you sign the SPA, the <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s terms</a> say it must be registered within 90 days. Here is <a href=\"/articles/oqood-registration-dubai-off-plan\">how to check that it was</a>."
        ]
      },
      {
        id: "money",
        heading: "3. Where your EOI money may go",
        paragraphs: [
          "Two short RERA circulars matter here:",
          "<ul><li><strong>To developers, 19 March 2025.</strong> <a href=\"https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Circular 02-2025</a> says marketing a project before it is registered and has an escrow account breaches Law No. 8 of 2007. In English it “strictly prohibits” collecting payments related to projects outside the designated escrow account. The Arabic text warns developers against it.</li><li><strong>To brokers, 5 January 2026.</strong> <a href=\"https://dubailand.gov.ae/media/ctohbmn1/compliance_with_the_provisions_of_law_no_8_of_2007_concerning_real_estate_development_escrow_acc.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Circular 01-2026</a> says brokers may not promote an off-plan project unless it is registered with the DLD, has an approved escrow account and has a RERA permit.</li></ul>",
          "Neither circular mentions EOIs by name. Our reading is that a payment towards a place in a named project is a payment related to that project, so the cautious approach is to pay only into its escrow account. If a developer handles its EOIs differently, ask why in writing.",
          "Under <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=50\" target=\"_blank\" rel=\"noopener noreferrer\">Article 11 of the bylaw to Law No. 13 of 2008</a>, which we read in the DLD’s 2014 English edition, an off-plan sale made before the project is approved and registered is void.",
          "<ul><li><strong>Check registration.</strong> The DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> is free and immediate. Search by project name, project number or land number.</li><li><strong>Match the payee.</strong> The account should be in the project’s name. A broker’s account, a personal account or a general company account is a reason to stop.</li><li><strong>Scan the advert.</strong> RERA says property adverts must carry a <a href=\"https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">QR code linked to the project’s marketing permit</a>.</li><li><strong>If you are asked for a cheque,</strong> check the payee name, and ask when it will be banked and how you get it back.</li></ul>",
          "For how the account works, see <a href=\"/articles/dubai-off-plan-escrow-law\">Dubai’s escrow law</a>."
        ]
      },
      {
        id: "refund",
        heading: "4. The refund terms to get in writing",
        paragraphs: [
          "“Fully refundable” means little until you know which event triggers the refund. Ask for an answer to each of these in the form itself, or in an email from the developer:",
          "<ul><li><strong>No unit is offered.</strong> Is the full amount returned, by what date, and to which account?</li><li><strong>You are offered a unit you do not want.</strong> Does saying no count as “no unit offered”, or as you withdrawing? Write your budget, size and floor limits on the form so that an unsuitable offer is easy to show.</li><li><strong>You change your mind before any offer.</strong> Is there a notice period or an administration charge?</li><li><strong>The launch is postponed, or the price list changes.</strong> Can you take the money out, or does it roll forward?</li><li><strong>You miss the deadline to respond.</strong> Find out what silence costs you.</li><li><strong>You accept.</strong> Is the EOI credited in full against the first instalment? Ask to see it on the payment schedule.</li></ul>",
          "<img src=\"/images/articles/off-plan-eoi-envelope-hourglass.jpg\" alt=\"A sealed cream envelope, a navy pen, a brass hourglass and a small white model of an apartment block on a pale stone desk in soft daylight\" loading=\"lazy\" />",
          "If an agent says it is refundable but the developer’s form does not, ask for the form to be corrected before you pay."
        ]
      },
      {
        id: "example",
        heading: "5. Worked example: AED 30,000 and four outcomes",
        paragraphs: [
          "These figures are illustrative, not market norms. A buyer pays an EOI of AED 30,000 for a one-bedroom home. The unit later offered costs AED 1,500,000, with 10% (AED 150,000) due at booking. This developer’s form allows an AED 5,000 administration charge if the buyer withdraws.",
          "<table><thead><tr><th>What happens</th><th>What the form says</th><th>Buyer’s position</th></tr></thead><tbody><tr><td>No unit is offered</td><td>Full refund</td><td>AED 30,000 back</td></tr><tr><td>A unit is offered and the buyer declines</td><td>Counts as withdrawal, AED 5,000 deducted</td><td>AED 25,000 back</td></tr><tr><td>The buyer accepts</td><td>EOI credited to the booking payment</td><td>AED 120,000 more to pay at booking</td></tr><tr><td>The buyer books, then pulls out before the SPA</td><td>Reservation form keeps the booking payment</td><td>Up to AED 150,000 at risk</td></tr></tbody></table>",
          "The amount at risk grows from AED 5,000 to AED 150,000 between the second row and the last. What separates them is one more form and one more payment.",
          "Then add the registration fee. The <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-the-initial-sale/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD lists it</a> as 2% from the seller and 2% from the purchaser. Here that is AED 30,000 each, or AED 60,000 if your contract puts both halves on you. Paying both halves as well as the booking payment takes the total to AED 210,000, of which the EOI covered AED 30,000. Ask when the fee falls due. Our <a href=\"/articles/dubai-property-buying-costs\">buying costs guide</a> lists the rest."
        ]
      },
      {
        id: "dispute",
        heading: "6. If the developer will not refund you",
        paragraphs: [
          "Do not count on the regulator to get the money back. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD FAQ</a> says it does not consider complaints about cancelled reservations, refunds or compensation, and closes contractual complaints because it has no jurisdiction over them.",
          "<ul><li><strong>Write to the developer,</strong> not only the agent. Quote the refund clause, and attach the form and proof of payment.</li><li><strong>Ask for a breakdown</strong> of any deduction and the clause that allows it.</li><li><strong>Do not sign a release or a new form</strong> until you understand what you are giving up.</li><li><strong>Take legal advice</strong> if the amount justifies it. A contract claim is for the courts.</li></ul>",
          "Breaking the rules is a different matter. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD does take complaints</a> about violations by real estate companies licensed in Dubai. It asks for evidence such as the advert and the payment receipt, so keep both."
        ]
      },
      {
        id: "worth",
        heading: "7. Is an EOI worth paying?",
        paragraphs: [
          "It can be, if you have settled on the area, the developer and your top price, and want a layout that is likely to go quickly. It is a poor idea if you are still comparing projects, or would feel pushed to accept whatever you are offered.",
          "Ask the agent how many units are in the release and how many EOIs have been taken. Ask too who is paying them, as our guide to <a href=\"/articles/off-plan-agent-commission-dubai\">off-plan agent commission</a> explains. We are a brokerage, so ask us too."
        ]
      },
      {
        id: "faqs",
        heading: "Off-plan EOIs in Dubai: common questions",
        paragraphs: [
          "Short answers to common questions."
        ],
        faqs: [
          {
            question: "Is an EOI refundable in Dubai?",
            answer: "It depends on the form you sign. We found no DLD page that sets a standard refund rule for EOIs. Ask what happens if no unit is offered, if you decline one and if you withdraw, and get the answers from the developer in writing."
          },
          {
            question: "How much is an EOI for an off-plan property?",
            answer: "The developer decides, and it can differ between launches and unit types. We found no official amount. Ask for the figure, the payee and the refund terms together."
          },
          {
            question: "Does an EOI guarantee me a unit or a price?",
            answer: "Not unless the form says so. Most only register your interest. A named unit at a stated price normally appears in the reservation form, and the sale itself is set out in the SPA."
          },
          {
            question: "Should I pay an EOI to the agent?",
            answer: "No. Pay into the project’s own escrow account. <a href=\"https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">RERA’s March 2025 circular</a> bars collecting project payments outside it, and <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=50\" target=\"_blank\" rel=\"noopener noreferrer\">Article 12 of the bylaw to Law No. 13 of 2008</a> says brokers may not put sale proceeds in their own account."
          },
          {
            question: "Can a developer take EOIs before the project is registered?",
            answer: "RERA’s <a href=\"https://dubailand.gov.ae/media/ekpflxkw/compliance-with-law-no-8-of-2007-regarding-the-marketing-of-real-estate-projects.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">circular to developers</a> says projects must not be marketed or promoted until they are registered and permitted. It does not mention EOIs by name. If the DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/real-estate-project-status-enquiry/\" target=\"_blank\" rel=\"noopener noreferrer\">Project Status Enquiry</a> shows nothing, we suggest keeping your money until it does."
          },
          {
            question: "Can I submit an EOI from abroad?",
            answer: "Ask the developer, because each sets its own process. The same checks apply. Confirm the bank details by calling a number you found yourself, and ask whether a refund can go to an overseas account and who pays the transfer charges."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you pay an EOI",
        paragraphs: [
          "<ul><li>Find the project on the DLD’s Project Status Enquiry.</li><li>Confirm that the payee is the project’s escrow account.</li><li>Read the form for deadlines, deductions and any promise to buy.</li><li>Write your budget and must-haves on it.</li><li>Get the refund terms for every outcome in writing.</li><li>Have the booking payment and registration fee ready before launch day.</li></ul>",
          "<p>For the full route from reservation to keys, read our <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>, and run our <a href=\"/articles/check-off-plan-project-dubai\">five project checks</a> before any deposit. You can compare projects in our <a href=\"/offplan\">off-plan catalogue</a>, read our <a href=\"/developers/emaar\">Emaar</a> and <a href=\"/developers/nakheel\">Nakheel</a> profiles, or <a href=\"/contact-us\">contact our team</a> with questions about a launch.</p>"
        ]
      }
    ]
  },
  'off-plan-unit-smaller-than-contract-dubai': {
    dateLong: "2 January 2027",
    lastUpdated: "2 January 2027",
    toc: [
      {
        id: "short-answer",
        label: "The short answer"
      },
      {
        id: "rule",
        label: "1. What the law says"
      },
      {
        id: "net",
        label: "2. Which figure counts"
      },
      {
        id: "example",
        label: "3. Worked example"
      },
      {
        id: "check",
        label: "4. Getting it measured"
      },
      {
        id: "claim",
        label: "5. Raising it"
      },
      {
        id: "cancel",
        label: "6. Cancelling or paying more"
      },
      {
        id: "spa",
        label: "7. What to settle in the SPA"
      },
      {
        id: "faqs",
        label: "Unit size: common questions"
      },
      {
        id: "next",
        label: "Before you accept the unit"
      }
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        paragraphs: [
          "If your finished off-plan home in Dubai is smaller than the size in your sale and purchase agreement (SPA), the developer must compensate you once the shortfall is more than 5% of the net area. That rule is in <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13 of the bylaw to Law No. 13 of 2008</a>. A gap of 5% or less does not trigger it.",
          "The comparison is between two net areas: the one in your signed SPA and its plan, and the one delivered. A brochure figure, or a tape measure run between the walls, is not the same thing. Find out what each number measures, do the sum, then write to the developer before you sign anything that accepts the unit."
        ]
      },
      {
        id: "rule",
        heading: "1. What the law says about size",
        paragraphs: [
          "Two texts matter. We read both in the Dubai Land Department’s (DLD) 2014 English edition and could not open the government’s legislation portal to check for later changes, so ask a lawyer to confirm the current wording before you rely on it.",
          "<table><thead><tr><th>Situation</th><th>What the text says</th><th>Where</th></tr></thead><tbody><tr><td>Smaller by more than 5%</td><td>The developer must indemnify the buyer, based on the price in the contract</td><td>Bylaw, Art. 13</td></tr><tr><td>Smaller by 5% or less</td><td>No indemnity under this article</td><td>Bylaw, Art. 13</td></tr><tr><td>Larger than agreed</td><td>The developer may not claim the value of the extra area, “unless otherwise agreed”</td><td>Bylaw, Art. 13</td></tr><tr><td>Grows after delivery</td><td>The developer may not raise the price</td><td>Law 13/2008, Art. 12</td></tr><tr><td>Any decrease in area</td><td>The developer must compensate, unless the decrease is inconsequential</td><td>Law 13/2008, Art. 12</td></tr></tbody></table>",
          "Source: <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13 of Executive Council Resolution No. 6 of 2010</a> (the bylaw) and <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=79\" target=\"_blank\" rel=\"noopener noreferrer\">Article 12 of Law No. 13 of 2008</a>."
        ]
      },
      {
        id: "net",
        heading: "2. Which size figure counts",
        paragraphs: [
          "One flat can have several sizes on paper. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13</a> says net area is used for registration and is calculated as the DLD determines. It takes the net area in the sale agreement and the unit’s plan as the starting point.",
          "<ul><li><strong>Brochure or listing.</strong> A record of what you were shown, not the baseline.</li><li><strong>SPA and attached plan.</strong> This is the baseline. Find the unit number, the area and the label beside it. If you later signed an addendum with a new plan, keep both.</li><li><strong>Developer’s final area statement.</strong> Ask for the plan behind it, not only the total.</li><li><strong>Title deed.</strong> This shows the registered area.</li><li><strong>Your own measurements.</strong> Good for spotting a problem, but not proof of net area.</li></ul>",
          "<img src=\"/images/articles/off-plan-unit-size-floor-plan.jpg\" alt=\"A hand-drawn floor plan of a one-bedroom apartment on an oak desk beside brass dividers, a plain wooden ruler and a small white model of the same kind of home\" loading=\"lazy\" />",
          "Balconies, terraces, walls and storage cause most of the confusion, because one document may fold them into a total that another splits out. We found no DLD page that explains to buyers how each is treated, so ask the developer for a breakdown of both figures. If the SPA gives only a “total” or “saleable” area, ask which part of it is net area."
        ]
      },
      {
        id: "example",
        heading: "3. Worked example: an 800 sq ft apartment",
        paragraphs: [
          "These figures are illustrative. A buyer signs an SPA for 800 sq ft of net area at AED 1,440,000, which is AED 1,800 per sq ft. Here are three possible outcomes at handover, all measured on the same basis.",
          "<table><thead><tr><th>Delivered net area</th><th>Shortfall</th><th>Over the 5% line?</th><th>Value at the contract price</th></tr></thead><tbody><tr><td>768 sq ft</td><td>32 sq ft (4%)</td><td>No</td><td>AED 57,600, but no indemnity under Article 13</td></tr><tr><td>760 sq ft</td><td>40 sq ft (exactly 5%)</td><td>No, it must be more than 5%</td><td>AED 72,000, but no indemnity under Article 13</td></tr><tr><td>744 sq ft</td><td>56 sq ft (7%)</td><td>Yes</td><td>AED 100,800 for the whole gap, or AED 28,800 for the part above 5%</td></tr></tbody></table>",
          "<strong>The last row has two answers for a reason.</strong> <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13</a> says the indemnity is based on the contract price. It does not spell out whether you are paid for the whole shortfall or only the part beyond 5%. Some lawyers report that Dubai’s courts have taken the narrower view. We have not read those judgments, so we would budget on the lower figure and ask a lawyer about the higher one.",
          "Two traps in the sum:",
          "<ul><li><strong>Divide by the contract area, not the delivered one.</strong> In the second row, 40 ÷ 800 is 5%. Dividing by 760 gives 5.26% and the wrong answer.</li><li><strong>Do not round first.</strong> Near the line, half a square foot matters. Use the decimals on the plans.</li></ul>"
        ]
      },
      {
        id: "check",
        heading: "4. How to get the unit measured",
        paragraphs: [
          "If the developer’s explanation does not settle it, the DLD offers a <strong>real estate survey</strong>. Its <a href=\"https://dubailand.gov.ae/en/eservices/request-for-real-estate-survey/\" target=\"_blank\" rel=\"noopener noreferrer\">service page</a> says the survey shows the actual area of a property. Someone visits, takes measurements and issues a report.",
          "<ul><li><strong>Cost:</strong> <a href=\"https://dubailand.gov.ae/en/eservices/request-for-real-estate-survey/\" target=\"_blank\" rel=\"noopener noreferrer\">AED 600 for a villa or unit</a>, plus AED 10 knowledge and AED 10 innovation fees.</li><li><strong>Time:</strong> three business days is the DLD’s stated estimate. You must give access to the home.</li><li><strong>Who applies:</strong> the page describes an application by the owner. If the title deed is not yet in your name, ask the DLD whether you can apply or the developer must.</li></ul>",
          "If the home is the right size but the record is wrong, that is a different service. The DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/request-to-amend-property-data/\" target=\"_blank\" rel=\"noopener noreferrer\">amendment of real estate details</a> covers a property’s area. For a unit it lists AED 250 for the title deed, plus AED 10 knowledge and AED 10 innovation fees for each drawing. You need a plan approved by the planning authorities and a no objection letter from the developer.",
          "Developers have their own route for changing unit data. The DLD’s <a href=\"https://dubailand.gov.ae/en/eservices/request-to-register-amend-real-estate-project-data/\" target=\"_blank\" rel=\"noopener noreferrer\">terms for it</a> say that if the property has been sold, the developer must obtain the owner’s approval and attach it. If you are asked to approve a change, check what it does to your area before you agree."
        ]
      },
      {
        id: "claim",
        heading: "5. How to raise a shortfall with the developer",
        paragraphs: [
          "<ul><li><strong>Write before you accept.</strong> Handover papers can include wording that you accept the unit as it is. Raise the size first, or write it on the form.</li><li><strong>Keep it factual.</strong> Give the unit number, the SPA area and page, the delivered area and its source, and the percentage. Ask whether both are net area.</li><li><strong>Ask for the sum.</strong> If the developer agrees there is a shortfall above 5%, ask how the payment was worked out under <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13</a>, and whether it will be paid or taken off the final instalment.</li><li><strong>Do not simply hold back money.</strong> Missing an instalment can put you in breach. Get legal advice first.</li><li><strong>Read any settlement closely.</strong> “Full and final” means you may be giving up the rest of the claim.</li></ul>",
          "If you cannot agree, <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 14</a> says the DLD may attempt conciliation. A written settlement binds both sides once the DLD confirms it. The <a href=\"https://dubailand.gov.ae/en/frequently-asked-questions/\" target=\"_blank\" rel=\"noopener noreferrer\">DLD’s FAQ</a> describes its role in disputes over ending a contract as limited to reconciling the two sides, and sends the buyer to the real estate court for a decision."
        ]
      },
      {
        id: "cancel",
        heading: "6. Can you cancel, or be charged for extra space?",
        paragraphs: [
          "<strong>Cancelling.</strong> Article 13 offers compensation, not a way out. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=53\" target=\"_blank\" rel=\"noopener noreferrer\">Article 20</a> lists when a buyer may ask a court to end the contract. Material changes to the agreed specifications are on the list, and so is a unit unfit for use because of material construction defects. A size shortfall is not named. Ask a lawyer whether a serious one could count.",
          "<strong>Paying for extra space.</strong> The starting point favours the buyer, but the words “unless otherwise agreed” in <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13</a> matter. If the area-variation clause in your SPA says you pay for additional area, expect an invoice, and ask for the plan and the calculation. If it says nothing, ask which clause the charge relies on.",
          "Size also affects your running costs. Under <a href=\"https://dubailand.gov.ae/media/x0bf21ii/book.pdf#page=13\" target=\"_blank\" rel=\"noopener noreferrer\">Article 25 of Law No. 6 of 2019</a>, your share of service charges is based on the ratio of your unit’s area to the total. An overstated area could mean you overpay every year. See our <a href=\"/articles/dubai-service-charges-new-buildings\">service charges guide</a>."
        ]
      },
      {
        id: "spa",
        heading: "7. What to settle before you sign the SPA",
        paragraphs: [
          "Ask for:",
          "<ul><li><strong>A labelled net area</strong> on the unit page, with balcony and terrace shown separately.</li><li><strong>A dimensioned plan</strong> of your own unit, attached and initialled, rather than a typical layout.</li><li><strong>The area-variation clause explained.</strong> What happens if the unit is smaller, and if it is larger? Is there a cap on what you could be charged?</li><li><strong>A deadline for payment</strong> if compensation is due.</li></ul>",
          "When you compare projects on price per sq ft, check that each uses the same kind of area."
        ]
      },
      {
        id: "faqs",
        heading: "Off-plan unit size in Dubai: common questions",
        paragraphs: [
          "Short answers to common questions."
        ],
        faqs: [
          {
            question: "How much smaller can an off-plan apartment be in Dubai?",
            answer: "Up to 5% of the net area without triggering compensation under <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13 of the bylaw</a>. Above that, the developer must indemnify you, based on the price in your contract."
          },
          {
            question: "Is the 5% measured on the whole unit or on each room?",
            answer: "On the unit. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13</a> refers to the net area of the real property unit, not to single rooms. If one bedroom is smaller but the total is unchanged, treat it as a question about the agreed plan and specifications instead."
          },
          {
            question: "Does the net area include the balcony?",
            answer: "We found no DLD page that answers this for buyers. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">The bylaw</a> says net area is calculated as the DLD determines. Ask the developer for a breakdown, and make sure the two figures you compare treat the balcony in the same way."
          },
          {
            question: "Can the developer charge me if the unit is bigger?",
            answer: "Not by default. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13</a> says the developer may not claim the value of extra area unless otherwise agreed. Your SPA may contain that agreement, so read its area-variation clause."
          },
          {
            question: "Is compensation based on today’s market price?",
            answer: "No. <a href=\"https://dubailand.gov.ae/media/zrrd4qw4/en-legislation.pdf#page=51\" target=\"_blank\" rel=\"noopener noreferrer\">Article 13</a> bases it on the price agreed in the contract between you and the developer, even if prices have since risen or fallen."
          },
          {
            question: "Does this apply if I bought the unit from another investor?",
            answer: "Ask a lawyer. The bylaw speaks of the developer and the purchaser, and your position depends on what was transferred to you. Before you buy a resale, get the original SPA, its plan and any letters about the unit’s size."
          }
        ]
      },
      {
        id: "next",
        heading: "Before you accept the unit",
        paragraphs: [
          "<ul><li>Find the net area in your SPA and on its attached plan.</li><li>Get the final area and plan from the developer.</li><li>Check that both measure the same thing.</li><li>Divide the gap by the SPA area, without rounding.</li><li>Raise any shortfall in writing before you sign.</li><li>Check the area again when the title deed arrives.</li></ul>",
          "<p>Size is one check among several, so take our <a href=\"/articles/off-plan-handover-snagging-dubai\">handover and snagging guide</a> with you on the day. For the full route from reservation to keys, read the <a href=\"/articles/dubai-off-plan-buying-guide\">Dubai off-plan buying guide</a>. You can compare projects in our <a href=\"/offplan\">off-plan catalogue</a>, read our <a href=\"/developers/sobha-realty\">Sobha Realty</a> and <a href=\"/developers/emaar\">Emaar</a> profiles, or <a href=\"/contact-us\">contact our team</a> before you sign an SPA.</p>"
        ]
      }
    ]
  },
}

export function getArticleDetailModel(slug: string | undefined): ArticleDetailModel | undefined {
  if (!slug) return undefined
  const base = getArticleBySlug(slug)
  if (!base) return undefined
  const extra = detailsBySlug[slug]
  if (!extra) {
    return {
      ...base,
      dateLong: base.dateLabel,
      lastUpdated: base.dateLabel,
      toc: [{ id: 'overview', label: 'Overview' }],
      sections: [
        {
          id: 'overview',
          heading: 'Overview',
          paragraphs: [base.excerpt],
        },
      ],
    }
  }
  return { ...base, ...extra }
}
