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
      proof: { text: 'React status page in', project: 'StatusPing' },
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
      draft: true,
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
      draft: true,
      description:
        'It checks a list of sites on a schedule, opens an incident when one goes down, sends a signed webhook and shows it all on a status page that works on a phone. There\u2019s a demo service on the page that you can switch off to watch an incident get caught, alerted and closed.',
      tags: ['.NET 10', 'Kafka', 'Kubernetes', 'Terraform', 'API Management', 'React'],
      media: {
        poster: { src: '/projects/statusping/poster.jpg', width: 1600, height: 1000 },
        clip: '/projects/statusping/incident.mp4',
      },
      gallery: [
        { src: '/projects/statusping/poster.jpg', width: 1600, height: 1000, caption: 'Status page: every service with 90 days of uptime', device: 'desktop' },
        { src: '/projects/statusping/down.jpg', width: 1920, height: 1200, caption: 'While the demo service is down', device: 'desktop' },
        { src: '/projects/statusping/timeline.jpg', width: 1920, height: 1200, caption: 'One incident step by step, timed from real events', device: 'desktop' },
        { src: '/projects/statusping/pipeline.jpg', width: 1920, height: 1200, caption: 'Live pipeline: a failed check on its way through Kafka to the webhook', device: 'desktop' },
        { src: '/projects/statusping/mobile.jpg', width: 750, height: 1624, caption: 'Phone layout', device: 'mobile' },
      ],
      highlights: [
        'Check results go through Kafka (Event Hubs in Azure), keyed by monitor so they arrive in order.',
        'The incident worker records each check id in the same transaction as the change, so repeated messages are skipped.',
        'Alerts go out through an outbox with retries and backoff, signed with HMAC-SHA256 and a timestamp to stop replays.',
        'One trace per check with OpenTelemetry, from the HTTP probe through Kafka to the webhook.',
        'Public API published through API Management, with v1 and v2 routes and a rate limit.',
      ],
      architecture:
        'A checker publishes results to Kafka, an incident worker decides when a site is down and writes to Postgres and Redis, and the API serves the status page through API Management. The Helm chart and the Terraform for AKS are tested in CI on a kind cluster and with terraform test, and it hasn\u2019t run on a real AKS cluster yet.',
      specs: [
        { label: 'Backend', items: ['.NET 10', 'ASP.NET Core', 'Confluent.Kafka', 'PostgreSQL', 'Redis'] },
        { label: 'Frontend', items: ['React status page'] },
        {
          label: 'Cloud and DevOps',
          items: ['AKS', 'Helm', 'Event Hubs', 'API Management', 'Key Vault', 'Workload identity', 'Terraform', 'OpenTelemetry'],
        },
        { label: 'Testing', items: ['xUnit', 'Kubernetes end-to-end on kind', 'terraform test', 'Event Hubs emulator'] },
      ],
      codeNote: 'There\u2019s no public demo yet. Code on request.',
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
