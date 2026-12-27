import CV from './assets/Karlyn-Garcia-Rojas-CV.pdf';

export interface Job {
  company: string;
  position: string;
  date: string;
  description: string[];
  tech: string[];
}

export interface Shot {
  src: string;
  // Real pixel size of the file, so the page can reserve the space before it loads.
  width: number;
  height: number;
}

export interface ProjectShot extends Shot {
  caption: string;
  device: 'desktop' | 'mobile';
}

// What a project card shows: a poster image, an optional short muted clip (mp4)
// that plays on hover or focus, and an optional phone shot for the hero stack.
export interface ProjectMedia {
  poster: Shot;
  clip?: string;
  phone?: Shot;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  sourceLink?: string;
  demoLink?: string;
  media: ProjectMedia;
  tagline?: string;
  draft?: boolean;
  draftNote?: string;
  // Projects with a gallery get the "Details" button and the details window.
  gallery?: ProjectShot[];
  highlights?: string[];
  architecture?: string;
  specs?: SkillGroup[];
  liveLinks?: ProjectLink[];
  codeNote?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
  // One line of proof. `project` must match a project title below.
  proof?: { text: string; project: string };
}

export const projectSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const config = {
  name: 'Karlyn',
  fullName: 'Karlyn Garcia Rojas',
  role: 'Full Stack Developer',
  location: 'Santo Domingo, Dominican Republic',
  links: {
    linkedIn: 'https://www.linkedin.com/in/karlyn-gabriel-garcia-rojas-4446b0246/',
    github: 'https://github.com/KarlynG',
    email: 'karlyn251@hotmail.com',
  },
  cvPath: CV,

  hero: {
    status: 'Open to contract work',
    title: 'Full stack developer for .NET, React and Azure',
    subtitle:
      "I build APIs, web apps and the cloud setup behind them. I've been doing it for 6 years, and I work remotely from Santo Domingo (UTC-4), so my hours overlap with US business hours.",
    // Project titles shown in the stack next to the headline, front first.
    stack: ['ShiftSwap', 'StatusPing'],
  },

  about: [
    'I started writing code as a hobby and it turned into my career. Most of what I do is full stack work: a .NET API, the database behind it and a React front end on top.',
    'At Solvex I led the team that built APIs, single page apps and Azure chatbots for clients. Now I work on the internal applications at Banreservas, and a big part of that is moving older .NET Framework apps to current .NET.',
  ],
  facts: [
    { label: 'Based in', value: 'Santo Domingo, Dominican Republic' },
    { label: 'Time zone', value: 'UTC-4, overlaps US business hours' },
    { label: 'Languages', value: 'Spanish and English (C1)' },
  ],

  skills: [
    {
      label: 'Backend',
      items: ['C#', '.NET 8', 'ASP.NET Core Web API', 'Node.js', 'Hangfire'],
      proof: { text: '.NET 10 API with EF Core and a background worker in', project: 'ShiftSwap' },
    },
    {
      label: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Vue'],
      proof: { text: 'React dashboard and status page in', project: 'StatusPing' },
    },
    {
      label: 'Cloud and DevOps',
      items: ['Azure App Service', 'Azure Functions', 'Blob Storage', 'Azure AI services', 'Azure DevOps pipelines', 'Docker', 'Git'],
      proof: { text: 'Container Apps, Service Bus and Static Web Apps, all defined in Bicep, in', project: 'ShiftSwap' },
    },
    {
      label: 'Data',
      items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Firebase'],
      proof: { text: 'PostgreSQL and Redis behind the incident worker in', project: 'StatusPing' },
    },
    {
      label: 'Practices',
      items: ['Clean Architecture', 'DDD', 'xUnit', 'TDD', 'Scrum'],
      proof: { text: 'Clean Architecture API with background jobs in', project: 'CoinTracker' },
    },
  ] as SkillGroup[],

  workExperience: [
    {
      company: 'Banco de Reservas (Banreservas)',
      position: 'Administrative Applications Engineer',
      date: 'Jan 2024 - Present',
      description: [
        'Build and maintain full stack internal applications for the bank\u2019s administrative areas.',
        'Move older applications to a current .NET stack and split them into smaller services.',
        'Keep legacy systems running and fix issues together with the teams that rely on them.',
      ],
      tech: ['C#', '.NET Core', '.NET Framework', 'TypeScript', 'JavaScript', 'SQL Server', 'Git'],
    },
    {
      company: 'Solvex Dominicana',
      position: 'Software Developer Lead',
      date: 'Aug 2020 - Jan 2024',
      description: [
        'Built REST APIs, microservices and single page apps with .NET 6, 7 and 8, using Clean Architecture.',
        'Took chatbot and voicebot projects from first version to production on Azure, using LUIS, QnA Maker, Speech Service and Blob Storage.',
        'Set up AI services both in the cloud and on premises, depending on what each client needed.',
        'As team lead, reviewed the team\u2019s code and took part in sprint planning, stand-ups and retros.',
      ],
      tech: ['C#', '.NET', 'Entity Framework', 'SQL Server', 'Azure', 'Azure DevOps', 'React', 'Vue', 'REST APIs'],
    },
  ] as Job[],

  projects: [
    {
      title: 'ShiftSwap',
      tagline: 'Shift scheduling and swaps for small teams',
      description:
        'Managers plan the week in a web admin and staff trade shifts from their phones. Every change goes through a rules engine that checks roles, overlapping shifts, rest time and weekly hours, and says in plain words why a swap can\u2019t happen.',
      tags: ['.NET 10', 'Angular', 'Expo', 'Service Bus', 'Azure', 'Bicep'],
      demoLink: 'https://orange-bay-00ed7d30f.5.azurestaticapps.net',
      media: {
        poster: { src: '/projects/shiftswap/poster.jpg', width: 1600, height: 1000 },
        clip: '/projects/shiftswap/schedule.mp4',
        phone: { src: '/projects/shiftswap/staff-week.jpg', width: 750, height: 1624 },
      },
      gallery: [
        { src: '/projects/shiftswap/landing.jpg', width: 1920, height: 1200, caption: 'Landing page of the demo', device: 'desktop' },
        { src: '/projects/shiftswap/poster.jpg', width: 1600, height: 1000, caption: 'Manager admin: the week by position, open shifts in amber', device: 'desktop' },
        { src: '/projects/shiftswap/refusal.jpg', width: 1920, height: 1200, caption: 'A refused drop says which rules it breaks', device: 'desktop' },
        { src: '/projects/shiftswap/today.jpg', width: 1920, height: 1200, caption: 'Today: swaps waiting, open shifts and hours against the limit', device: 'desktop' },
        { src: '/projects/shiftswap/swaps.jpg', width: 1920, height: 1200, caption: 'Swaps: who has the shift now and who gets it', device: 'desktop' },
        { src: '/projects/shiftswap/staff-week.jpg', width: 750, height: 1624, caption: 'Staff app: my week and the shift that is on now', device: 'mobile' },
        { src: '/projects/shiftswap/staff-swipe.jpg', width: 750, height: 1624, caption: 'Staff app: swiping a shift to offer it to the team', device: 'mobile' },
        { src: '/projects/shiftswap/staff-grabs.jpg', width: 750, height: 1624, caption: 'Staff app: shifts up for grabs', device: 'mobile' },
        { src: '/projects/shiftswap/staff-refusal.jpg', width: 750, height: 1624, caption: 'Staff app: a rule says why Carla can\u2019t take a barista shift', device: 'mobile' },
      ],
      highlights: [
        'Rules engine for positions, overlapping shifts, minimum rest and weekly hour caps. Each rule explains itself in one sentence.',
        'Offer, claim and approve swaps. The rules run again at each step, and optimistic concurrency stops two people from taking the same shift.',
        'Events go through an outbox into Azure Service Bus. A worker skips duplicate messages and sends push notifications through Expo.',
        'Stripe webhooks in test mode, checked by signature and applied only once.',
        'Dashboard cached with HybridCache and Redis, plus a per-user rate limit that holds across replicas.',
      ],
      architecture:
        'The API saves each change and its events in one transaction. A publisher sends the events to a Service Bus queue, and a separate worker handles them with retries and a dead-letter queue after five tries. Everything on Azure is defined in Bicep and deployed from GitHub Actions.',
      specs: [
        { label: 'Backend', items: ['.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Background worker'] },
        { label: 'Frontend', items: ['Angular (manager admin)', 'Expo / React Native (staff app)', 'TypeScript'] },
        {
          label: 'Cloud',
          items: ['Container Apps', 'Static Web Apps', 'Service Bus', 'Azure Managed Redis', 'Key Vault', 'Bicep', 'GitHub Actions'],
        },
        { label: 'Testing', items: ['xUnit', 'Testcontainers', 'Vitest', 'Playwright', 'Jest'] },
      ],
      liveLinks: [
        { label: 'Manager admin', href: 'https://orange-bay-00ed7d30f.5.azurestaticapps.net' },
        { label: 'Staff app', href: 'https://black-sea-0d81ced0f.5.azurestaticapps.net' },
      ],
      codeNote: 'The source code is private for now.',
    },
    {
      title: 'StatusPing',
      tagline: 'Uptime monitor with a public status page',
      description:
        'An uptime monitor you can sign up for. It checks your sites on a schedule, opens an incident when one goes down, sends a signed webhook and keeps a public status page up to date. The demo dashboard shows it watching real services, no account needed.',
      tags: ['.NET 10', 'Kafka', 'Kubernetes', 'Terraform', 'API Management', 'React'],
      demoLink: 'https://statusping8194e.eastus2.cloudapp.azure.com/demo',
      media: {
        poster: { src: '/projects/statusping/card.jpg', width: 1450, height: 906 },
      },
      gallery: [
        { src: '/projects/statusping/poster.jpg', width: 1450, height: 790, caption: 'Monitors: every service with 90 days of uptime and response times', device: 'desktop' },
        { src: '/projects/statusping/monitor.jpg', width: 1450, height: 790, caption: 'One monitor: response time, uptime and its incidents', device: 'desktop' },
        { src: '/projects/statusping/incidents.jpg', width: 1450, height: 790, caption: 'Incidents, each with what failed and the alerts sent', device: 'desktop' },
        { src: '/projects/statusping/alerts.jpg', width: 1450, height: 790, caption: 'Alerts: webhook destinations and every alert sent', device: 'desktop' },
        { src: '/projects/statusping/status-page.jpg', width: 1450, height: 790, caption: 'The public status page', device: 'desktop' },
        { src: '/projects/statusping/mobile.jpg', width: 753, height: 1540, caption: 'The dashboard on a phone', device: 'mobile' },
      ],
      highlights: [
        'Check results go through Kafka (Event Hubs in Azure), keyed by monitor so they arrive in order.',
        'The incident worker records each check id in the same transaction as the change, so repeated messages are skipped.',
        'Alerts go out through an outbox with retries and backoff, signed with HMAC-SHA256 and a timestamp to stop replays.',
        'One trace per check with OpenTelemetry, from the HTTP probe through Kafka to the webhook.',
        'Public API published through API Management, with v1 and v2 routes and a rate limit.',
      ],
      architecture:
        'A checker publishes results to Kafka, an incident worker decides when a site is down and writes to Postgres and Redis, and the API serves the status page through API Management. It runs on AKS in Azure, and the Helm chart and the Terraform are also tested in CI on a kind cluster and with terraform test.',
      specs: [
        { label: 'Backend', items: ['.NET 10', 'ASP.NET Core', 'Confluent.Kafka', 'PostgreSQL', 'Redis'] },
        { label: 'Frontend', items: ['React dashboard and status page'] },
        {
          label: 'Cloud and DevOps',
          items: ['AKS', 'Helm', 'Event Hubs', 'API Management', 'Key Vault', 'Workload identity', 'Terraform', 'OpenTelemetry'],
        },
        { label: 'Testing', items: ['xUnit', 'Kubernetes end-to-end on kind', 'terraform test', 'Event Hubs emulator'] },
      ],
      liveLinks: [{ label: 'Open the demo', href: 'https://statusping8194e.eastus2.cloudapp.azure.com/demo' }],
      codeNote: 'The source code is private for now. Code on request.',
    },
    {
      title: 'Convite',
      tagline: 'Event invites where every yes is a party animal',
      description:
        'A host makes an invite in about a minute and shares the link. Guests answer without an account, and each yes walks into the party room as an animal that everyone sees.',
      tags: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
      demoLink: 'https://convite-chi-three.vercel.app',
      media: {
        poster: { src: '/projects/convite/poster.jpg', width: 1920, height: 1200 },
        clip: '/projects/convite/party.mp4',
      },
      gallery: [
        { src: '/projects/convite/poster.jpg', width: 1920, height: 1200, caption: 'Landing page, with an invite you can answer', device: 'desktop' },
        { src: '/projects/convite/host.jpg', width: 1920, height: 1200, caption: 'Host\u2019s page: a new yes walks in and joins the list', device: 'desktop' },
        { src: '/projects/convite/new.jpg', width: 1920, height: 1200, caption: 'Making an invite: colors and a dress code for the animals', device: 'desktop' },
        { src: '/projects/convite/invite.jpg', width: 1920, height: 1200, caption: 'What a guest opens from the link', device: 'desktop' },
        { src: '/projects/convite/phone-invite.jpg', width: 750, height: 1624, caption: 'The invite on a phone', device: 'mobile' },
        { src: '/projects/convite/phone-host.jpg', width: 750, height: 1624, caption: 'The host\u2019s page on a phone', device: 'mobile' },
      ],
      highlights: [
        'Guests answer from the link with a name, plus-ones and a short note. No account needed.',
        'The host\u2019s page updates live as answers arrive, through Supabase Realtime.',
        'Six color themes and three dress codes, and the animals dress to match.',
        'The room is drawn on the server, so it\u2019s there before any JavaScript. People who ask for less motion get a still one.',
        'Each invite has its own share image, and only the ones a host makes public show up in search.',
      ],
      architecture:
        'Public pages are prerendered, and an invite is a static shell with the guest\u2019s own answer streamed in. Its cached data refreshes when the host edits it or a guest answers. Row-level security keeps hosts to their own events, and guests go through a few database functions that check and limit what they send. CI runs everything against a real Supabase and measures speed, accessibility and SEO on a slow phone.',
      specs: [
        { label: 'Frontend', items: ['Next.js 16 (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS', 'Motion'] },
        { label: 'Backend', items: ['Supabase', 'PostgreSQL', 'Row-level security', 'Realtime', 'Zod'] },
        { label: 'Cloud', items: ['Vercel', 'GitHub Actions'] },
        { label: 'Testing', items: ['Vitest', 'Playwright', 'axe', 'Lighthouse'] },
      ],
      liveLinks: [
        { label: 'Open Convite', href: 'https://convite-chi-three.vercel.app' },
        { label: 'Host\u2019s side', href: 'https://convite-chi-three.vercel.app/host-side' },
      ],
      codeNote: 'The source code is private for now.',
    },
    {
      title: 'Neve: Cheat Day Tracker',
      tagline: 'A phone app that tells you if today can be a cheat day',
      description:
        'You tap once a day, good or bad. Six good days earn a cheat day and a bad day spends one, so the app can answer with a plain Yes or No. Neve, a pink fridge, keeps the count in magnets, reacts to every tap and has a closet full of outfits.',
      tags: ['Expo', 'React Native', 'TypeScript', 'SQLite', 'Supabase', 'Kotlin', 'Reanimated'],
      media: {
        poster: { src: '/projects/neve/poster.jpg', width: 1920, height: 1200 },
        clip: '/projects/neve/good-day.mp4',
      },
      gallery: [
        { src: '/projects/neve/poster.jpg', width: 1920, height: 1200, caption: 'Neve on a Yes, between two of the outfits: Neon ronin and Demon lord', device: 'desktop' },
        { src: '/projects/neve/yes.jpg', width: 750, height: 1674, caption: 'Yes: a cheat day is saved, and the fridge is open', device: 'mobile' },
        { src: '/projects/neve/no.jpg', width: 750, height: 1674, caption: 'No: four of six magnets, two good days to go', device: 'mobile' },
        { src: '/projects/neve/unlocked.jpg', width: 750, height: 1674, caption: 'The sixth good day earns a cheat day for tomorrow', device: 'mobile' },
        { src: '/projects/neve/below-zero.jpg', width: 750, height: 1674, caption: 'Below zero: bad days you hadn\u2019t earned leave Neve frosted over', device: 'mobile' },
        { src: '/projects/neve/closet.jpg', width: 750, height: 1674, caption: 'The closet: outfits and places, tried on before you get them', device: 'mobile' },
        { src: '/projects/neve/album.jpg', width: 750, height: 1674, caption: 'The gacha album: ten outfits, each with a place of its own', device: 'mobile' },
        { src: '/projects/neve/calendar.jpg', width: 750, height: 1674, caption: 'Calendar: tap a coming day to ask if it can be a Yes', device: 'mobile' },
        { src: '/projects/neve/progress.jpg', width: 750, height: 1674, caption: 'Progress: 100 days of cheat days earned and used', device: 'mobile' },
        { src: '/projects/neve/widget.jpg', width: 750, height: 1674, caption: 'The Android widget: the number and the magnets on the home screen', device: 'mobile' },
      ],
      highlights: [
        'One screen with the answer, the number of cheat days saved and six magnets for the days toward the next one.',
        'A day closes at 3 AM. The app fills in the ones you forgot, good or bad as you chose, and each can be changed once.',
        'Ask about a coming day, and Neve says if it can be a Yes and how many bad days there is room for.',
        'A closet with 22 outfits and 22 places. Logging days, good or bad, earns the ice cubes and golden donuts to get them.',
        'Tap Neve and the outfit reacts: 18 of them have a move of their own, like wings that open or fire that rises.',
        'A practice round in setup teaches the whole rule, with nothing saved.',
        'Drag Neve side to side to shake the magnets off and start from zero.',
        'Works offline with no account. Days save on the phone first, and signing in with Google is optional and keeps a copy online.',
        'English and Spanish, following the phone\u2019s language.',
      ],
      architecture:
        'The rule is pure TypeScript with no React Native in it, counts in whole sixths instead of decimals and has tests for every case in the plan. Days are saved in SQLite on the phone. With an account they also sync to Supabase, where row-level security keeps each person to their own days. Cubes and donuts are a list of lines that only grows, so two phones can merge theirs without counting anything twice. Neve is drawn in SVG and animated with Reanimated, and the widget is a small Kotlin module. Buying currency and watching ads are mocked: there is no store or ad network behind them.',
      specs: [
        { label: 'App', items: ['Expo 58', 'React Native', 'TypeScript', 'Expo Router', 'Reanimated', 'react-native-svg'] },
        { label: 'On the phone', items: ['SQLite', 'Local notifications', 'Android widget (Kotlin)', 'i18next'] },
        { label: 'Account and sync', items: ['Supabase', 'PostgreSQL', 'Row-level security', 'Google sign-in'] },
        { label: 'Testing', items: ['Jest', '564 app tests', 'Database tests (pgTAP)', 'Sync tests'] },
      ],
      codeNote: 'Android first, not in the store yet.',
    },
    {
      title: 'CoinTracker',
      description:
        'Personal finance app for tracking spending and budgets. The API follows Clean Architecture, uses Firebase for sign-in, runs background jobs with Hangfire and is packaged with Docker.',
      tags: ['.NET 8', 'PostgreSQL', 'React', 'TypeScript', 'Firebase', 'Hangfire', 'Docker'],
      sourceLink: 'https://github.com/KarlynG/CoinTracker',
      media: {
        poster: { src: '/projects/cointracker/dashboard.jpg', width: 1600, height: 764 },
      },
    },
  ] as Project[],

  contact: {
    title: 'Have a contract role or a project in mind?',
    text: 'Send me an email with a few lines about it and I\u2019ll get back to you.',
  },
};

export const mailto = `mailto:${config.links.email}`;
