export const email = 'soso.pkhakadze.dev@gmail.com'
export const linkedIn = 'https://www.linkedin.com/in/soso-pkhakadze-733428274/'
export const github = 'https://github.com/SosoPkhakadze'
export const resume = import.meta.env.BASE_URL + 'Soso-Pkhakadze-Resume.pdf'
export const projects = [
  {
    id: 'epoch',
    name: 'EPOCH',
    category: 'iOS • Fitness',
    purpose: 'A food and workout tracker with an AI coach.',
    contribution:
      'Asking for dinner ideas shouldn’t log a meal. I built a preview that lets you check a suggestion before saving it. I used the same flow for workouts and added subscriptions with RevenueCat.',
    tools: 'React Native, Expo, Supabase, OpenAI, RevenueCat',
    url: 'https://www.epochai.app/',
    app: 'https://apps.apple.com/us/app/epoch-food-workout-tracker/id6767950773',
  },
  {
    id: 'glimser',
    name: 'Glimser',
    category: 'iOS • Fashion',
    purpose: 'A virtual fitting room for shopping across stores.',
    contribution:
      'I integrated FASHN so shoppers can try on clothes from different stores using one photo. I built a wardrobe in Supabase so they can save outfits and compare them later.',
    tools: 'React Native, Expo, FASHN, Supabase',
    url: 'https://glimser.com/',
    app: 'https://apps.apple.com/us/app/glimser-ai-virtual-try-on/id6777252872',
  },
  {
    id: 'chargegrove',
    name: 'Chargegrove Creative',
    category: 'Studio • Video production',
    purpose: 'Short video ads and social campaigns for brands.',
    contribution:
      'I wrote the hooks, directed the AI-generated shots and edited these five concept ads. I also built the studio’s website and video player.',
    tools: 'Art direction, AI video, editing, Next.js',
    url: 'https://chargegrove.com/creative',
    app: '',
  },
  {
    id: 'reestri',
    name: 'Reestri',
    category: 'Web • Founder',
    purpose: 'Official company records for due diligence teams.',
    contribution:
      'I founded Reestri, built the request form and email verification, and handle requests myself. When a buyer sent only two company names, I changed the form to ask which documents they needed and by when.',
    tools: 'Product design, email verification, registry research',
    url: 'https://reestri.io/',
    app: '',
  },
  {
    id: 'pillowtea',
    name: 'Pillowtea',
    category: 'Web • Journaling',
    purpose: 'A dream journal you can use as soon as you wake up.',
    contribution:
      'Dreams fade quickly, so I let people write and get a reading before signing up. I built the journal in Next.js and connected it to a symbol library and a lunar calendar.',
    tools: 'Next.js, TypeScript, Supabase, AI interpretation',
    url: 'https://pillowtea.com/en',
    app: '',
  },
] as const

export const roles = [
  {
    company: 'PMC Global',
    role: 'Full-Stack Developer',
    term: 'Sep 2026 to present',
    type: 'Full-time',
    focus: 'Product delivery',
    detail:
      'I own technical delivery for web products from design to launch. I work with designers on the interface, build it in Next.js and write the TypeScript APIs that connect it to Supabase.',
    outcome:
      'Each week, we review where users drop off and decide what to change. I test the full flow, ship the update and track how it performs.',
  },
  {
    company: 'Sales-Automation.ai',
    role: 'GTM Automation Engineer',
    term: 'Aug 2026 to present',
    type: 'Full-time',
    focus: 'Lead quality',
    detail:
      'I own lead data quality for B2B campaigns. I work with account leads to turn client briefs into rules for finding and qualifying companies.',
    outcome:
      'I built Python tools to verify company domains and remove duplicates. Before a list goes to the campaign team, I check AI classifications against known examples.',
  },
  {
    company: 'WarriorBabe',
    role: 'Sales Tech Manager',
    term: 'Dec 2025 to present',
    type: 'Full-time',
    focus: 'Sales systems',
    detail:
      'I own the sales team’s HubSpot, Calendly and n8n integrations. I work with sales and customer success to decide how bookings are assigned and tracked.',
    outcome:
      'I built a Node.js integration to match bookings to CRM records. I also changed the workflow so rescheduling a call no longer triggers a second welcome sequence.',
  },
  {
    company: 'Pyrashyut',
    role: 'Backend & Automation Engineer',
    term: 'Mar 2025 to May 2026',
    type: 'Part-time',
    focus: 'Workflow automation',
    detail:
      'I built CRM workflows in n8n, Make and Zapier. I developed backend APIs and used Clay and Airtable to collect and organize records with less manual entry.',
    outcome:
      'I maintained CI/CD pipelines on AWS and built a mobile MVP with real-time chat using React Native, Expo and Supabase.',
  },
]
export const methods = [
  [
    'Full-stack',
    'TypeScript, JavaScript, React, Next.js, React Native, Expo, Node.js, Python, FastAPI, Django, PostgreSQL, MongoDB and Supabase.',
    'Web, mobile & databases',
  ],
  [
    'AI engineering',
    'OpenAI and Claude APIs, tool calling, structured outputs, retrieval with Pinecone, image analysis and virtual try-on with FASHN.',
    'Models, tools & vision',
  ],
  [
    'AI development',
    'Codex, Claude Code, reusable agent skills, Git, code review, browser testing, Docker, GitHub Actions and CI/CD.',
    'Coding agents & testing',
  ],
  [
    'Integrations',
    'REST APIs, webhooks, n8n, Make, Zapier, HubSpot, Calendly, Clay, Airtable, RevenueCat, Postman, GA4, AWS and Vercel.',
    'Automation, billing & cloud',
  ],
]
