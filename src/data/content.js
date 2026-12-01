import linuxFoundationLogo from '../assets/The Linux Foundation.png';

const DISCORD_ID = '1320056783334539305';

export const CONFIG = {
  name: 'Parship Chowdhury',
  headline: 'Software Developer',
  email: 'parshipchowdhury@gmail.com',
  intro:
    'I enjoy building web apps and contributing to open-source projects. I care about writing clean code and building useful things that solve real problems.',
  discordId: DISCORD_ID,
  quote: {
    text: 'The only way to make sense out of change is to plunge into it, move with it, and join the dance.',
    by: '- Alan Watts',
  },
  githubUsername: 'parshipcy',
  resumeUrl:
    'https://drive.google.com/file/d/1z1M_U7eO0KBqjcc6IK5aBjQcTtzgjqWB/view?usp=sharing',
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/parshipcy' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/parshipcy',
    },
    {
      id: 'discord',
      label: 'Discord',
      url: `https://discord.com/users/${DISCORD_ID}`,
    },
  ],
};

export const EXPERIENCE = [
  {
    company: 'The Linux Foundation',
    logo: linuxFoundationLogo,
    program: 'LFX Mentorship Term 3, 2026',
    role: 'Mentor',
    period: 'Sep 2026 – Nov 2026',
    location: 'Remote',
    url: 'https://mentorship.linuxfoundation.org/programs/36d66a45-bf3f-4bd2-8032-438436557e11',
    highlights: [
      'Mentored the OTel-native query migration, covering v3/OTLP validation, parsing, and native trace loading.',
      'Reviewed PRs consolidating callers around JaegerClient.',
      'Reviewed PRs for migrating Redux to Zustand and TanStack Query.',
    ],
  },
  {
    company: 'The Linux Foundation',
    logo: linuxFoundationLogo,
    program: 'LFX Mentorship Term 1, 2026',
    role: 'Mentee',
    period: 'Mar 2026 – May 2026',
    location: 'Remote',
    url: 'https://mentorship.linuxfoundation.org/programs/d13df7c9-06d3-4589-bef8-c13e5c79c2a2',
    highlights: [
      'Migrated Jaeger UI from React Router v5 to v7, removing history, redux-first-history, and v5 compatibility layer.',
      'Replaced Redux URL synchronization with useLocation and useNavigate.',
      'Migrated legacy React class components to functional components using hooks.',
      'Contributed to migrating client-side state from Redux to Zustand and server state to TanStack Query.',
      'Shipped opt-in Jaeger AI frontend on @ag-ui/client+assistant-ui, avoiding ∼5.2× JS bundle increase from CopilotKit.',
      {
        href: 'https://gist.github.com/parshipcy/0788ac6cb91fbac89115f283056ebad3',
        linkLabel: 'Final report',
      },
    ],
  },
];

export const PROJECTS = [
  {
    title: 'dotcheck',
    description: 'A CLI tool for validating environment configurations.',
    period: '2026',
    kind: 'Personal',
    url: 'https://github.com/parshipcy/dotcheck',
    highlights: [
      'TypeScript, Node.js, Vitest',
      'Checks that a project .env matches .env.example before CI.',
      'Reports missing, empty, and unused keys without printing values.',
      'Optional keys, --strict mode, and a non-zero exit for GitHub Actions.',
    ],
  },
  {
    title: 'paperlite',
    description: 'A lightweight real-time collaborative document editor.',
    period: '2026',
    kind: 'Personal',
    url: 'https://github.com/parshipcy/paperlite',
    highlights: [
      'React, Socket.IO, MongoDB',
      'Real-time multi-user editing over Socket.IO with Quill.',
      'Shareable document links so anyone with the URL can edit.',
      'Auto-save to MongoDB and PDF export.',
    ],
  },
  {
    title: 'secure-api',
    description: 'An Express REST API with JWT auth and RBAC.',
    period: '2026',
    kind: 'Personal',
    url: 'https://github.com/parshipcy/secure-api',
    highlights: [
      'Express, TypeScript, JWT',
      'Cookie-based JWT sessions for signup, login, and logout.',
      'Role-based access for admin, creator, and visitor.',
      'Protected book routes for add, update, and delete.',
    ],
  },
  {
    title: 'mergebot',
    description: 'Tracks your merged PRs.',
    period: '2026',
    kind: 'Personal',
    url: 'https://github.com/parshipcy/mergebot',
    highlights: [
      'JavaScript, GitHub Actions, Octokit',
      'Watches configured repos for merged PRs.',
      'Opens update PRs on a mergelog repo for a public contribution log.',
      'Runs as a GitHub Action with a fine-grained PAT.',
    ],
  },
];

export { BLOGS } from './blogs';

export const VISIBLE = { blog: 2, projects: 2 };
