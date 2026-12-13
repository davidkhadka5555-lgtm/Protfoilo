export type PortfolioMedia = {
  id: string;
  type: 'image' | 'video';
  title: string;
  caption: string;
  src: string;
  poster?: string;
  alt: string;
  /** Natural orientation, used to size gallery tiles. */
  orientation: 'portrait' | 'landscape';
  /** Human-readable file size, shown before a large video is loaded. */
  size?: string;
  /** MIME type for video sources. */
  mime?: string;
  /** Codec string used to check playback support before loading. */
  codecs?: string;
  /** Related project id, used for gallery cross-links. */
  project?: 'kyapture' | 'wastrika' | 'sayapatri';
};

export type PortfolioLink = { label: string; href: string; external?: boolean };

export type PortfolioProject = {
  id: 'kyapture' | 'wastrika' | 'sayapatri';
  number: string;
  kind: 'product' | 'prototype' | 'role';
  name: string;
  subtitle: string;
  description: string;
  status: string;
  role: string;
  contribution: string[];
  outcome: string;
  tags: string[];
  links: PortfolioLink[];
};

const links = {
  github: 'https://github.com/davidkhadka5555-lgtm',
  linkedin: 'https://www.linkedin.com/in/david-khadka-233922452/',
  instagram: 'https://www.instagram.com/davidkhadka11/',
  facebook: 'https://www.facebook.com/david.khadka.27895',
  sayapatri: 'https://sayapatrigroup.com.np/',
};

export const portfolio = {
  name: 'David Khadka',
  title: 'Full Stack Developer',
  email: 'davidkhadka5555@gmail.com',
  introduction:
    'I build across the frontend and backend, explore new technology, and turn early ideas into useful digital products. Right now that means Kyapture, a photography product with a live beta on staging.',
  about:
    "I'm a Full Stack Developer who enjoys moving between thoughtful interfaces and the systems behind them. I’m exploring AI-powered products and entrepreneurship while learning by building with people who care about solving real problems.",
  links,
  skills: [
    { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { name: 'Backend', items: ['Node.js', 'Python', 'Django'] },
    { name: 'Data', items: ['PostgreSQL', 'MySQL'] },
    { name: 'AI & tools', items: ['OpenAI API', 'LLMs', 'AI agents', 'Git', 'GitHub', 'VS Code', 'Figma'] },
  ],
  projects: [
    {
      id: 'kyapture',
      number: '01',
      kind: 'product',
      name: 'Kyapture',
      subtitle: 'A new era of photography.',
      description:
        'A photography product for photographers, with a live beta on staging as the product continues to take shape.',
      status: 'Beta on staging',
      role: 'Building the product',
      contribution: ['Product direction', 'Development'],
      outcome: 'A live beta is available on the staging site.',
      tags: ['Photography', 'Beta on staging'],
      links: [
        { label: 'Visit the beta', href: 'https://staging.kyapture.com/', external: true },
        { label: 'Ask about Kyapture', href: '#contact' },
      ],
    },
    {
      id: 'wastrika',
      number: '02',
      kind: 'prototype',
      name: 'WASTRIKA',
      subtitle: 'An AI-powered clothing-fit concept.',
      description:
        'A hackathon prototype exploring whether a garment would fit someone. David worked on the frontend, the fitting-related engine, and the presentation.',
      status: 'Hackathon-winning prototype',
      role: 'Team member',
      contribution: ['Frontend development', 'Fitting-related engine', 'Presentation slides'],
      outcome: 'Won with a four-person team at ABHIYAN: Designing The Future.',
      tags: ['AI concept', 'Hackathon prototype', 'Team of four'],
      links: [{ label: 'Visit the organizer', href: links.sayapatri, external: true }],
    },
    {
      id: 'sayapatri',
      number: '03',
      kind: 'role',
      name: 'Sayapatri Group',
      subtitle: 'Outreach Officer, Koshi Province.',
      description:
        'Represented Sayapatri Group as an Outreach Officer from Koshi Province, including at an ICT Awards 2026 pre-event.',
      status: 'Province representation',
      role: 'Outreach Officer',
      contribution: ['Province outreach', 'Event representation'],
      outcome: 'Represented Koshi Province at an ICT Awards 2026 pre-event.',
      tags: ['Outreach', 'Koshi Province', 'ICT Awards 2026'],
      links: [{ label: 'Visit Sayapatri Group', href: links.sayapatri, external: true }],
    },
  ] as PortfolioProject[],
  hackathon: {
    event: 'ABHIYAN: Designing The Future — Crafting Intelligent Solutions with AI',
    organizer: 'Sayapatri Group of Companies',
    project: 'WASTRIKA',
    team: ['David Khadka', 'Kroman Bhandari', 'Sameer Rasaili', 'Ayush Khanal'],
    contribution: ['Frontend development', 'Fitting-related engine', 'Presentation slides'],
  },
  representation: {
    role: 'Outreach Officer',
    region: 'Koshi Province',
    organization: 'Sayapatri Group',
    event: 'ICT Awards 2026 pre-event',
  },
  journey: [
    { label: 'Building a foundation', detail: 'Learning across frontend and backend development.' },
    { label: 'A team win', detail: 'Contributed to the WASTRIKA prototype with a four-person team.' },
    { label: 'Representing Koshi Province', detail: 'Outreach Officer with Sayapatri Group, including at an ICT Awards 2026 pre-event.' },
    { label: 'A product taking shape', detail: 'Developing Kyapture, a new era of photography.' },
  ],
  media: [
    {
      id: 'kyapture-teaser',
      type: 'video',
      title: 'Kyapture beta teaser',
      caption: 'A new era of photography',
      src: '/media/kyapture-beta-teaser-web.mp4',
      poster: '/media/posters/kyapture-teaser.jpg',
      alt: 'A camera overlooking a mountain landscape in the Kyapture teaser.',
      orientation: 'portrait',
      size: '2.2 MB',
      mime: 'video/mp4',
      project: 'kyapture',
    },
    {
      id: 'wastrika-team',
      type: 'image',
      title: 'WASTRIKA team',
      caption: 'Hackathon-winning prototype',
      src: '/media/wastrika-team.jpg',
      alt: 'A team celebrates in front of the Sayapatri Group Abhiyan banner.',
      orientation: 'landscape',
      project: 'wastrika',
    },
    {
      id: 'event-award',
      type: 'image',
      title: 'Award moment',
      caption: 'Abhiyan: Designing the Future',
      src: '/media/event-award.jpg',
      alt: 'An award presentation in front of a Sayapatri Group Abhiyan event banner.',
      orientation: 'portrait',
      project: 'wastrika',
    },
    {
      id: 'team-on-stage',
      type: 'video',
      title: 'A moment on stage',
      caption: 'Event footage',
      src: '/media/team-on-stage.mp4',
      poster: '/media/posters/team-on-stage.jpg',
      alt: 'Team members on stage at an event.',
      orientation: 'portrait',
      size: '14 MB',
      mime: 'video/mp4',
      project: 'wastrika',
    },
    {
      id: 'startup-idea-fest',
      type: 'video',
      title: 'Startup & Idea Fest 2026',
      caption: 'Project showcase',
      src: '/media/startup-idea-fest-web.mp4',
      poster: '/media/posters/startup-idea-fest.jpg',
      alt: 'A project booth at Startup & Idea Fest 2026.',
      orientation: 'landscape',
      size: '5.4 MB',
      mime: 'video/mp4',
      project: 'sayapatri',
    },
    {
      id: 'sayapatri-outreach',
      type: 'video',
      title: 'Koshi outreach badge',
      caption: 'Sayapatri Group · ICT Awards 2026 pre-event',
      src: '/media/sayapatri-outreach-web.mp4',
      poster: '/media/posters/sayapatri-outreach.jpg',
      alt: 'An outreach badge from a Sayapatri Group event in Koshi Province.',
      orientation: 'portrait',
      size: '4 MB',
      mime: 'video/mp4',
      project: 'sayapatri',
    },
    {
      id: 'david-portrait',
      type: 'image',
      title: 'David Khadka',
      caption: 'Full Stack Developer',
      src: '/media/david-portrait.webp',
      alt: 'David Khadka in a dark shirt, looking to the side.',
      orientation: 'portrait',
    },
  ] as PortfolioMedia[],
};
