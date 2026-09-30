// Single source of truth for portfolio content.
const A = (f) => `/assets/${f}`;

export const profile = {
  name: 'Muhammad',
  surname: 'Haseeb',
  mark: 'MH',
  fullName: 'Muhammad Haseeb',
  statement: 'I turn complex, high-stakes flows into experiences people can actually finish.',
  sub: 'Product designer in fintech and identity — working from problem framing and competitor research through interface design and handoff.',
  tags: ['Product Designer', 'Fintech / Identity / KYC / AML'],
  location: 'Based in Lahore, working globally.',
  email: 'm.haseeb1112002@gmail.com',
  phone: '+92 3089648198',
  linkedin: 'https://www.linkedin.com/in/muhammad-haseeb-ux/',
  iecArticle: 'https://iec.org.pk/how-a-finance-graduate-landed-a-product-design-role-at-shufti-pro/',
  resume: '', // set to the résumé PDF URL (e.g. '/Haseeb-Resume.pdf' placed in /public) to show the Résumé button
};

export const about = {
  lead: 'Product designer working on KYC and AML onboarding for a global identity-verification platform.',
  body: [
    'I started in finance — a BBA in Finance & Accounting at Punjab University — then began earning through design, and moved fully into product design after formal UX training. That background is a direct asset now: I understand the compliance and business cost of a flow as well as the cost to the person completing it.',
    'Alongside my product work I support new designers as a Teaching Assistant on the UX certification programme at the Institute of Emerging Careers.',
  ],
  articleLabel: 'Read the IEC article about my career transition',
  photos: [
    { src: A('about-1.jpg'), alt: 'Working at Shufti with a colleague', label: 'about-1.jpg' },
  ],
};

export const projects = [
  {
    slug: 'product-tour',
    n: '01',
    title: 'A product tour Shufti didn’t have',
    short: 'A product tour Shufti didn’t have',
    kind: '0→1 Feature',
    blurb: 'Competitors had interactive product tours. Shufti didn’t. I researched the gap, defined the concept and won the case for building it.',
    role: 'Research, concept and proposal',
    company: 'Shufti',
    status: 'Live in production',
    label: '01 / Product · 0→1 Feature',
    link: { href: 'https://shuftipro.com/product-tours/', text: 'View the live product tours ↗' },
    internal: true,
    cover: A('product-tours.webp'),
    coverHref: 'https://shuftipro.com/product-tours/',
    note: 'These are the public, live product tours. The back-office screens behind them aren’t published here — I’m happy to walk through them in person.',
    sections: [
      ['The problem', ['Competitors offered interactive product tours. Shufti didn’t have one.']],
      ['What I found', ['Competitor benchmarking showed what a good tour does. The research pointed beyond a basic tour toward short, product-specific videos — more impact per product.']],
      ['What I did', ['Researched the landscape, defined the concept — including product-specific video tours — and pitched the case to my team lead, arguing why it mattered and was worth building. My team lead agreed and carried it further up the chain.']],
      ['Outcome', ['Live in production at shuftipro.com/product-tours.']],
      ['What I learned', ['The design wasn’t the hard part. Making the internal business case for something that didn’t exist yet was a different, harder skill: researching a gap, framing the argument and winning buy-in for a self-initiated idea.']],
    ],
  },
  {
    slug: 'journey-builder',
    n: '02',
    title: 'Making the Advanced Journey Builder clear',
    short: 'Making the Advanced Journey Builder clear',
    kind: 'Product Strategy',
    blurb: 'Two separate gaps — clarity and capability. One recommended direction that closed both.',
    role: 'Competitor research and product strategy',
    company: 'Shufti',
    status: 'Built as proposed',
    label: '02 / KYC · Product Strategy',
    internal: true,
    sections: [
      ['The problem', ['The Advanced Journey Builder was unclear to users and missing capabilities that competitors already had — two separate gaps.']],
      ['What I found', ['Gap A was clarity: the flow was hard to understand. Gap B was capability: features competitors already offered were missing.']],
      ['What I did', ['Ran deep competitor research and recommended one direction that closed both gaps. I stayed involved through the build to keep it aligned with the proposed direction.']],
      ['Outcome', ['The recommendation was built as proposed. I own the research and product strategy; a separate designer owns the interface execution.']],
      ['What I learned', ['The hardest project I have worked on at Shufti, and the clearest case of an idea that started with me. Staying close through the build — not just handing off the strategy — is what preserved the outcome.']],
    ],
  },
  {
    slug: 'website-audit',
    n: '03',
    title: 'Website pages and the product page audit',
    short: 'Website pages and the product page audit',
    kind: 'Website Design',
    blurb: 'Four page types designed from scratch, plus an audit of every product page after a site revamp.',
    role: 'Design, content structure and audit',
    company: 'Shufti',
    status: 'Delivered · Live',
    label: '03 / Website · Design & Audit',
    internal: true,
    sections: [
      ['The problem', ['The Shufti marketing site needed new pages designed from scratch — and, after a site revamp, every product page needed checking.']],
      ['What I found', ['Auditing at this scale — the company’s entire product-page set, with senior colleagues involved — was new to me.']],
      ['What I did', [
        'AMLR pages — new pages, designed from scratch, including the decision on how content is allocated.',
        'Case study page — researched industry standards for how Shufti should present case studies, designed to that standard and delivered to engineering. I continue to own updates to this page.',
        'About and Regions pages — designed both from scratch.',
        'Product page audit — audited every product page after the revamp, then found and documented the issues.',
      ]],
      ['Outcome', ['Pages delivered to engineering and live. The case study page and its ongoing updates remain with me.']],
      ['What I learned', ['How to find and communicate issues clearly without being the most senior person in the room.']],
    ],
  },
  {
    slug: 'iris-tax-filing',
    n: '04',
    title: 'Iris Tax Filing UX Redesign',
    short: 'Iris Tax Filing UX Redesign',
    kind: 'Redesign · Concept',
    blurb: 'A redesign of Pakistan’s national tax filing system, aimed at making it simpler and beginner-friendly.',
    role: 'UX redesign',
    company: 'Personal concept project',
    status: 'Oct – Nov 2025',
    label: '04 / Concept · Redesign',
    cover: A('iris-cover.webp'),
    concept: true,
    sections: [
      ['Overview', ['A redesign of Pakistan’s national tax filing system (Iris), to make it simpler and beginner-friendly.']],
      ['Approach', [
        'Complexity — guided flows, smart form detection and automatic field population.',
        'Trust and accuracy — real-time tax summaries, validation alerts and transparent refund / payable views.',
        'Usability — a cleaner dashboard, contextual tooltips and deadline-based reminders.',
      ]],
    ],
    gallery: [
      { src: A('iris-home.jpg'), alt: 'Iris home screen with annotated callouts', label: 'iris-home.jpg' },
      { src: A('iris-website.jpg'), alt: 'Iris full website redesign', label: 'iris-website.jpg' },
    ],
  },
  {
    slug: 'apply-one',
    n: '05',
    title: 'Apply One',
    short: 'Apply One',
    kind: 'New Product · Concept',
    blurb: 'One centralised platform for Pakistani students to apply to multiple universities.',
    role: 'UX design',
    company: 'Personal concept project',
    status: 'Jun – Oct 2025',
    label: '05 / Concept · New Product',
    cover: A('apply-one-cover.webp'),
    concept: true,
    sections: [
      ['Overview', ['One centralised platform for Pakistani students to apply to multiple universities — Pakistan’s centralised university admissions platform, as a concept.']],
      ['Approach', [
        'Reducing friction and confusion — guided flows, eligibility indicators and smart document uploads.',
        'Transparency and confidence — real-time status tracking, deadline reminders and program comparison tools.',
      ]],
    ],
  },
];

export const experience = [
  {
    role: 'Product Designer',
    org: 'Programmers Force — working with Shufti',
    dates: 'Feb 2026 – Present',
    place: 'Lahore, Pakistan',
    logos: [
      { src: A('logo-shufti.png'), alt: 'Shufti', label: 'Shufti' },
      { src: A('logo-pf.png'), alt: 'Programmers Force', label: '{PF}' },
    ],
    points: [
      'KYC and AML onboarding for a global identity-verification platform.',
      'Product strategy, website design and audit across the Shufti marketing site.',
    ],
  },
  {
    role: 'UX Design Teaching Assistant',
    org: 'Institute of Emerging Careers (IEC)',
    dates: 'Present',
    place: '',
    logos: [{ src: A('logo-iec.png'), alt: 'Institute of Emerging Careers', label: 'IEC' }],
    points: ['Supporting new designers in the UX certification programme.'],
  },
  {
    role: 'Freelance Book Cover Designer',
    org: 'Amazon KDP',
    dates: 'Jun 2022 – Present',
    place: 'Remote',
    logos: [],
    points: ['Designed 100+ custom book covers for authors across genres.'],
  },
];

export const education = [
  { title: 'UX Design Certification', org: 'Institute of Emerging Careers', dates: '2025' },
  { title: 'BBA, Finance and Accounting', org: 'Punjab University, Lahore', dates: 'Oct 2020 – Nov 2024' },
];

export const skills = [
  'Figma',
  'Design systems and reusable components',
  'Prototyping',
  'User research',
  'Competitor analysis',
  'Accessibility',
  'KYC/AML and identity verification UX',
  'AI-assisted research (Google Stitch, Claude)',
];

export const principles = [
  ['Plan before pixels', 'I write down the problem, approach and trade-offs before opening Figma. It took one task from 3–4 days to 1.'],
  ['Show the alternatives', 'I present what was chosen and what was turned down, with reasoning — so the team can disagree on evidence rather than taste.'],
  ['Start from the competition', 'I study what competitors already offer to find real gaps before designing. The product tour and the Journey Builder both started this way.'],
];

export const aiNote =
  'I use Google Stitch and Claude daily for research synthesis, rapid concept exploration and early prototyping — which frees time for judgment: framing the problem, weighing trade-offs and deciding what to recommend.';
