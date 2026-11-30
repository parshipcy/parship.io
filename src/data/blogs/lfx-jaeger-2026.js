const ui = 'https://github.com/jaegertracing/jaeger-ui';
const pr = (n, title) => [
  { text: `#${n}`, href: `${ui}/pull/${n}` },
  title,
];
const issue = (n, title) => [
  { text: `#${n}`, href: `${ui}/issues/${n}` },
  title,
];

export const lfxJaeger2026 = {
  slug: 'lfx-jaeger-2026',
  title: 'LFX Mentorship 2026 - Jaeger: Distributed Tracing Platform',
  description:
    'Upgrade core routing and state management in Jaeger UI, then frontend integration for Jaeger AI.',
  date: '2026-05-28',
  blocks: [
    {
      type: 'meta',
      rows: [
        {
          label: 'Project',
          text: 'Upgrade core routing and state management in Jaeger UI',
        },
        {
          label: 'Issue',
          href: `${ui}/issues/3313`,
          text: `${ui}/issues/3313`,
        },
        { label: 'Mentee', text: 'Parship Chowdhury' },
        { label: 'Mentors', text: 'Yuri Shkuro and Jonah Kowall' },
      ],
    },
    { type: 'h3', text: 'About Jaeger' },
    {
      type: 'p',
      text: 'Jaeger is a distributed tracing system released as open source by Uber Technologies. It is used for monitoring and troubleshooting microservices based distributed systems. When a request hits many microservices, each hop becomes a span, and the whole request is a trace.',
    },
    {
      type: 'p',
      text: 'Jaeger UI is the website where engineers search traces, open a timeline of spans, compare traces, and look at service graphs.',
    },
    { type: 'h3', text: 'Overview' },
    {
      type: 'p',
      text: 'During the 3-month, I worked on 2 tasks:',
    },
    {
      type: 'ol',
      items: [
        {
          lead: 'Task 1:',
          text: 'I completed the LFX project i.e "Upgrade core routing and state management" within the first month.',
        },
        {
          lead: 'Task 2:',
          text: 'After that I started collaborating on the new Jaeger-AI backend project of 2026 Term 1 where Nabil Salah was leading the backend part. I contributed by handling the frontend integration for the backend features.',
        },
      ],
    },
    { type: 'h2', text: 'Task 1: Upgrade core routing and state management in Jaeger UI' },
    { type: 'h3', text: '1. Project Overview and Objectives' },
    {
      type: 'p',
      text: 'Jaeger UI is the React-based web interface for Jaeger, an open-source distributed tracing platform. It allows developers to search for traces, view trace details, and compare traces using shareable URLs.',
    },
    {
      type: 'p',
      text: 'Before this project, Jaeger UI used React Router v5, the history package, and redux-first-history to manage navigation. This setup stored URL information in Redux, even though it was already available in the browser. This made routing more complex and upgrading to React Router v7 difficult.',
    },
    {
      type: 'p',
      text: 'The goal of this LFX Term 1, 2026 project was to upgrade Jaeger UI to React Router v7, simplify routing and state management, and ensure that existing features and shared URLs continued to work correctly.',
    },
    {
      type: 'ul',
      items: [
        { lead: 'Project:', text: 'Upgrade Core Routing and State Management' },
        {
          lead: 'Tracking Issue:',
          href: `${ui}/issues/3313`,
          linkLabel: '#3313',
        },
      ],
    },
    { type: 'h3', text: '2. Technical Challenges and Solutions' },
    {
      type: 'ul',
      items: [
        {
          lead: 'Step by step Router upgrade:',
          text: 'Migrated from React Router v5 to v7 in small steps using a compatibility layer to avoid breaking existing features.',
        },
        {
          lead: 'URL state in Redux:',
          text: 'Replaced Redux-based URL access with useLocation() and moved navigation logic to useNavigate(). Removed redux-first-history after migrating all usages.',
        },
        {
          lead: 'Class components:',
          text: 'Converted required class components, into functional components using React hooks.',
        },
        {
          lead: 'Router context issues:',
          text: 'Fixed missing trace IDs caused by using v5 hooks with the new router context.',
        },
        {
          lead: 'Broken compare URLs:',
          text: 'Updated route handling to support trace comparison URLs after the routing upgrade.',
        },
        {
          lead: 'Preserving existing behavior:',
          text: 'Fixed issues with time-range resets, keyboard shortcuts, and header measurements during hook conversions.',
        },
        {
          lead: 'Legacy API removal:',
          text: 'Migrated Link and matchPath to the new APIs, upgraded to React Router v7, and removed the old history package and compatibility layer.',
        },
      ],
    },
    { type: 'h3', text: '3. Pull Request Overview' },
    {
      type: 'note',
      text: 'Many PRs may appear under a ghost account because they were created from my previous github account, which is no longer active. These contributions are still linked to my work and can be verified through the commit history.',
    },
    {
      type: 'p',
      html: `Removed the <code>history</code> package as part of <a href="${ui}/issues/2531" target="_blank" rel="noopener noreferrer">#2531</a> (before the mentorship began):`,
    },
    {
      type: 'table',
      headers: ['PR', 'What it did'],
      rows: [
        pr(3100, 'Remove history from App'),
        pr(3110, 'Remove history from traces.tsx'),
        pr(3135, 'Remove history from TraceDiff'),
        pr(3207, 'Delete unused useHistory helper'),
        pr(3209, 'update-ui-find accepts history or navigate'),
        pr(3214, 'QualityMetrics: history → navigate'),
        pr(3217, 'UiFindInput: history → navigate'),
      ],
    },
    {
      type: 'p',
      html: `Step by step migrated routing and state management (as part of LFX mentorship <a href="${ui}/issues/3313" target="_blank" rel="noopener noreferrer">#3313</a>):`,
    },
    {
      type: 'table',
      headers: ['PR', 'What it did'],
      rows: [
        pr(3565, 'v6 route syntax; fix useParams and compare URLs'),
        pr(3574, 'state.router.location → useLocation()'),
        pr(3582, 'Remove historyUpdateMiddleware; SearchForm uses useNavigate()'),
        pr(3591, 'DependencyGraph class → function'),
        pr(3603, 'Drop dead searchUrl on TracePage'),
        pr(3609, 'Extract TracePage keyboard shortcuts'),
        pr(3613, 'TracePage class → function'),
        pr(3614, 'Last Redux URL readers'),
        pr(3615, 'All navigation via useNavigate()'),
        pr(3616, 'Remove redux-first-history'),
        pr(3617, 'matchPath v6/v7 signature'),
        pr(3618, 'Link → compat package'),
        pr(3645, 'v7 cutover; drop compat + history'),
      ],
    },
    { type: 'p', text: 'Follow-ups' },
    {
      type: 'table',
      headers: ['PR', 'What it did'],
      rows: [
        pr(3714, 'Fix infinite loop on empty compare URL /trace/...'),
        pr(3773, 'Slimmer react-router-dom test mocks'),
      ],
    },
    { type: 'h3', text: '4. Testing' },
    {
      type: 'p',
      text: 'The migration focused on preserving existing functionality while upgrading the routing system.',
    },
    {
      type: 'ul',
      items: [
        'Used Vitest and RTL to verify component behavior and navigation.',
        'Tested major routes, including search, trace details, trace comparison, dependencies, and quality metrics.',
        'Verified trace loading, compare views, search filters, back navigation, and uiFind highlighting.',
        'Fixed issues with missing trace IDs, compare URLs, query parameters, and keyboard shortcuts.',
        'Ran tests and lint checks and addressed maintainer feedback before merging the changes.',
      ],
    },
    { type: 'h3', text: '5. What I Learned?' },
    {
      type: 'ul',
      items: [
        {
          lead: 'Large refactors need a compat-layer, small-PR plan',
          text: 'so main stays shippable and reviewers can reason about each step.',
        },
        {
          lead: 'Two router contexts',
          text: '(v5 vs v6) can break useParams silently; compare URLs need explicit design when path rules change.',
        },
        {
          lead: 'Class -> hooks',
          text: 'is not a syntax swap: mount behavior, stale closures, and layout measurement need the same care as product logic.',
        },
        {
          lead: 'Incremental APIs',
          text: '(e.g. supporting both history and navigate briefly) decrease risk before deleting the old path.',
        },
      ],
    },
    { type: 'h3', text: '6. References' },
    {
      type: 'ul',
      items: [
        {
          text: 'LFX project',
          href: 'https://mentorship.lfx.linuxfoundation.org/project/d13df7c9-06d3-4589-bef8-c13e5c79c2a2',
        },
        { text: 'LFX routing issue', href: `${ui}/issues/3313` },
        { text: 'History removal (upstream)', href: `${ui}/issues/2531` },
        { text: 'React Router v7 (upstream)', href: `${ui}/issues/2532` },
        {
          text: 'Jaeger LFX parent (Term 1)',
          href: 'https://github.com/jaegertracing/jaeger/issues/7833',
        },
        {
          text: 'State management context (ADR)',
          href: `${ui}/blob/main/docs/adr/0004-state-management-strategy.md`,
        },
      ],
    },
    { type: 'h2', text: 'Task 2: Frontend Integration for Jaeger AI' },
    { type: 'h3', text: '1. Project Overview and Objectives' },
    {
      type: 'p',
      text: 'After completing the routing migration, I worked on the frontend integration for Jaeger AI. While Nabil Salah led the backend development, I focused on integrating the AI assistant into Jaeger UI.',
    },
    {
      type: 'p',
      text: 'The goal was to let users ask questions about traces through a chat interface with keeping the existing trace ID lookup functionality unchanged when AI is disabled.',
    },
    { type: 'p', text: 'Objectives' },
    {
      type: 'ul',
      items: [
        'Add an chat panel to the UI.',
        'Integrate the frontend with the backend using the AG-UI protocol.',
        'Preserve trace ID lookup functionality.',
        'Keep chat conversations active when the panel is closed.',
        'Ensure the feature remains optional and disabled by default.',
        'Avoid significantly increasing the frontend bundle size.',
      ],
    },
    { type: 'h3', text: '2. Technical Challenges' },
    {
      type: 'ul',
      items: [
        {
          lead: 'Frontend and Backend integration:',
          text: 'Used AG-UI as the communication protocol so the frontend remained independent of the backend implementation.',
        },
        {
          lead: 'Bundle Size:',
          text: 'Replaced CopilotKit with @ag-ui/client and assistant-ui after the bundle size increased from approximately 7.3 MB to 38 MB.',
        },
        {
          lead: 'Trace Lookup and AI chat:',
          text: 'Updated the header input to open a trace when given a trace ID or open the assistant for other questions.',
        },
        {
          lead: 'Conversation persistence:',
          text: 'Used a shared provider to keep the chat thread active when the panel is closed.',
        },
        {
          lead: 'Feature configuration:',
          text: 'Made the assistant opt-in so the existing UI remains unchanged when AI is disabled.',
        },
        {
          lead: 'UI layout:',
          text: 'Integrated the docked chat panel while preserving the existing header layout and avoiding conflicts with trace details.',
        },
      ],
    },
    { type: 'h3', text: '3. Pull Request Overview' },
    {
      type: 'note',
      text: 'Many PRs may appear under a ghost account because they were created from my previous github account, which is no longer active. These contributions are still linked to my work and can be verified through the commit history.',
    },
    {
      type: 'table',
      headers: ['PR/issue', 'What it did'],
      rows: [
        issue(3932, 'Feature spec'),
        pr(3930, 'add Jaeger assistant (AG-UI + assistant-ui)'),
      ],
    },
    { type: 'h3', text: '4. Testing' },
    {
      type: 'ul',
      items: [
        'Tested header behavior for trace IDs and natural-language questions.',
        'Verified feature visibility and existing lookup behavior when AI is disabled.',
        'Tested opening and closing the chat panel while preserving the conversation.',
        'Verified streaming communication with the local AG-UI backend.',
        'Checked the layout alongside trace details and other UI elements.',
      ],
    },
    { type: 'h3', text: '5. What I Learned?' },
    {
      type: 'ul',
      items: [
        {
          lead: 'Bundle size is a product requirement,',
          text: 'not a nice-to-have, for a debugging UI.',
        },
        {
          lead: 'Protocol-first integration',
          text: '(AG-UI) lets you swap UI SDKs without rewriting the backend.',
        },
        {
          lead: 'Feature flags and capability flags',
          text: 'matter for experimental AI in a widely deployed OSS UI.',
        },
        {
          lead: 'Provider-level state',
          text: 'keeps chat threads alive when panels close.',
        },
        'Most important: how to work in a cross functional team.',
      ],
    },
    { type: 'h3', text: '6. References' },
    {
      type: 'ul',
      items: [
        { text: 'Frontend AI tracking issue', href: `${ui}/issues/3664` },
        {
          text: 'Backend/program context',
          href: 'https://github.com/jaegertracing/jaeger/issues/7832',
        },
        { text: 'AG-UI protocol', href: 'https://docs.ag-ui.com/introduction' },
        { text: 'assistant-ui', href: 'https://www.assistant-ui.com/' },
        { text: 'Merged assistant feature', href: `${ui}/pull/3930` },
      ],
    },
    {
      type: 'cta',
      text: 'Letter of Completion',
      href: 'https://drive.google.com/file/d/1d_tHXFvSEtANprV8fqL3yt0fq9FwawXe/view?usp=sharing',
    },
  ],
};
