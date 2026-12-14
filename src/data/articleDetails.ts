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
    lastUpdated: '2 November 2026',
    toc: [
      { id: 'how-it-works', label: 'How off-plan works in Dubai' },
      { id: 'escrow', label: 'Where your money goes: escrow' },
      { id: 'oqood', label: 'Oqood registration and the DLD fee' },
      { id: 'payment-plans', label: 'Reading a payment plan' },
      { id: 'mortgage', label: 'Financing off-plan' },
      { id: 'checks', label: 'Checks before you sign the SPA' },
      { id: 'handover', label: 'Handover and snagging' },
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
