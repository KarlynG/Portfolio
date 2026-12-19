import CV from './assets/Karlyn-Garcia-Rojas-CV.pdf';

export interface Job {
  company: string;
  position: string;
  date: string;
  description: string[];
  tech: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  sourceLink?: string;
  demoLink?: string;
  image?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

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
  },

  about: [
    'I started writing code as a hobby and it turned into my career. Most of what I do is full stack work: a .NET API, the database behind it and a React front end on top.',
    'At Solvex I led the development team. We built REST APIs and single page apps for clients, plus chatbots and voicebots that ran on Azure. Now I work at Banreservas on the bank\u2019s internal applications, and a big part of that is moving older .NET Framework apps to current .NET.',
    'I speak Spanish and English (C1).',
  ],

  skills: [
    { label: 'Backend', items: ['C#', '.NET 8', 'ASP.NET Core Web API', 'Node.js', 'Hangfire'] },
    { label: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Vue'] },
    {
      label: 'Cloud and DevOps',
      items: ['Azure App Service', 'Azure Functions', 'Blob Storage', 'Azure AI services', 'Azure DevOps pipelines', 'Docker', 'Git'],
    },
    { label: 'Data', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Firebase'] },
    { label: 'Practices', items: ['Clean Architecture', 'DDD', 'xUnit', 'TDD', 'Scrum'] },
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
    // The new project goes first once it's deployed. Copy this block and fill it in:
    // {
    //   title: 'Project name',
    //   description: 'One or two plain sentences on what it does and how it is built.',
    //   tags: ['.NET 8', 'React', 'Azure'],
    //   demoLink: 'https://...',
    //   sourceLink: 'https://github.com/KarlynG/...',
    //   image: '/projects/project-name.png',
    // },
    {
      title: 'CoinTracker',
      description:
        'Personal finance app for tracking spending and budgets. The API follows Clean Architecture, uses Firebase for sign-in, runs background jobs with Hangfire and is packaged with Docker.',
      tags: ['.NET 8', 'PostgreSQL', 'React', 'TypeScript', 'Firebase', 'Hangfire', 'Docker'],
      sourceLink: 'https://github.com/KarlynG/CoinTracker',
      image: 'https://gabriel7729.github.io/my-portafolio/assets/images/projects/cointracker-dashboard.png',
    },
  ] as Project[],

  contact: {
    title: 'Have a contract role or a project in mind?',
    text: 'Send me an email with a few lines about it and I\u2019ll get back to you.',
  },
};

export const mailto = `mailto:${config.links.email}`;
