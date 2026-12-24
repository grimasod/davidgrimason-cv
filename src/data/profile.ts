import type { ProfileData } from '../types/profile';

/**
 * Single source of truth for both Resume and Irish/EU 2-page CV views,
 * plus web-only expandable details and Phase 2 JD-matching export.
 *
 * PRIVACY INVARIANT:
 * Never commit personal email, phone number, street address, or DOB to this file.
 * Local PDF export injects an optional email via VITE_CONTACT_EMAIL (.env.local)
 * or the non-persisted print toolbar input.
 */
export const profile: ProfileData = {
  identity: {
    name: 'David Grimason',
    headline: {
      resume: 'Senior Frontend / Full-Stack Engineer & Tech Lead',
      cv: 'Senior Frontend & Full-Stack Engineer · Technical Lead',
    },
    locationLabel: 'Kyoto, Japan → Relocating to Ireland',
    workAuthorization: 'Irish Citizen · Full Ireland & EU Work Authorization',
    relocationNote: {
      resume: 'Relocating to Ireland · Open to Ireland & EU remote/hybrid roles',
      cv: 'Based in Kyoto, Japan; relocating back to Ireland (prior experience in Japan, New Zealand, UK & Ireland)',
    },
    links: [
      {
        id: 'website',
        label: 'Online CV',
        url: 'https://davidgrimason.cv/',
        displayText: 'davidgrimason.cv',
        visibility: 'core',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/davidgrimason/',
        displayText: 'linkedin.com/in/davidgrimason',
        visibility: 'core',
      },
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/grimasod',
        displayText: 'github.com/grimasod',
        visibility: 'core',
      },
      {
        id: 'npm',
        label: 'npm',
        url: 'https://www.npmjs.com/package/json-to-vue',
        displayText: 'npmjs.com/package/json-to-vue',
        visibility: 'cv-only',
      },
    ],
  },

  summary: {
    resume:
      'Senior Frontend & Full-Stack Engineer and Tech Lead with 20+ years building resilient web platforms, payments/checkout architectures, and open-source Vue/TypeScript tooling. Currently at Mercari/Merpay (FinTech arm of a major circular economy company), relocating back to Ireland and focused on planet-positive, mission-driven product teams across Ireland and the EU.',
    cv:
      'Irish Computer Engineering graduate (Trinity College Dublin) with 20+ years in web development across Japan, New Zealand, the UK, and Ireland. Specialised in TypeScript, Vue 3/Nuxt, React/Next.js, Node.js BFF services, monorepo architecture, and payment platforms. Currently serving as Tech Lead on a cross-org Checkout BFF service at Mercari/Merpay (a major circular economy company) while relocating to Ireland to contribute to high-impact, planet-positive teams.',
  },

  skillGroups: [
    {
      id: 'frontend',
      label: 'Frontend & UI',
      skills: [
        { name: 'TypeScript', visibility: 'core', tags: ['frontend', 'fullstack'] },
        { name: 'Vue 3 / Nuxt 4', visibility: 'core', tags: ['frontend'] },
        { name: 'React / Next.js', visibility: 'core', tags: ['frontend'] },
        { name: 'Tailwind CSS', visibility: 'core', tags: ['frontend'] },
        { name: 'Pinia / Vuex / Redux / Jotai', visibility: 'core', tags: ['frontend'] },
        { name: 'Design Systems & Storybook', visibility: 'core', tags: ['frontend'] },
        { name: 'Vue Storefront (Alokai)', visibility: 'cv-only', tags: ['frontend'] },
        { name: 'Accessibility (a11y) & i18n', visibility: 'core', tags: ['frontend'] },
        { name: 'HTML5 / CSS3 / SCSS', visibility: 'cv-only', tags: ['frontend'] },
      ],
    },
    {
      id: 'backend',
      label: 'Backend, APIs & Payments',
      skills: [
        { name: 'Node.js / Express', visibility: 'core', tags: ['fullstack'] },
        { name: 'BFF Services (Auth, Tracing, Metrics)', visibility: 'core', tags: ['fullstack', 'leadership'] },
        { name: 'REST APIs', visibility: 'core', tags: ['fullstack'] },
        { name: 'GraphQL', visibility: 'core', tags: ['fullstack'] },
        { name: 'WebSockets', visibility: 'cv-only', tags: ['fullstack'] },
        { name: 'Protocol Buffers', visibility: 'cv-only', tags: ['fullstack', 'devops'] },
        { name: 'Stripe / Apple Pay / Google Pay', visibility: 'core', tags: ['payments', 'frontend'] },
      ],
    },
    {
      id: 'data',
      label: 'Data & Search',
      skills: [
        { name: 'PostgreSQL / MySQL', visibility: 'core', tags: ['fullstack'] },
        { name: 'MongoDB', visibility: 'cv-only', tags: ['fullstack'] },
        { name: 'Elasticsearch', visibility: 'core', tags: ['fullstack'] },
        { name: 'Redis', visibility: 'cv-only', tags: ['fullstack'] },
      ],
    },
    {
      id: 'tooling',
      label: 'Testing, Tooling & Infra',
      skills: [
        { name: 'Vitest / Playwright', visibility: 'core', tags: ['frontend', 'fullstack'] },
        { name: 'pnpm / Turborepo', visibility: 'core', tags: ['frontend', 'devops'] },
        { name: 'Vite / Turbopack / Webpack', visibility: 'core', tags: ['frontend'] },
        { name: 'GitHub Actions (CI/CD & Merge Queues)', visibility: 'core', tags: ['devops'] },
        { name: 'Datadog RUM & Feature Flags', visibility: 'core', tags: ['frontend', 'devops'] },
        { name: 'Kubernetes / Terraform / API Gateway', visibility: 'cv-only', tags: ['devops'] },
        { name: 'Linux Server Operations', visibility: 'cv-only', tags: ['devops'] },
      ],
    },
    {
      id: 'leadership',
      label: 'Leadership & Practices',
      skills: [
        { name: 'Technical Direction & ADRs', visibility: 'core', tags: ['leadership'] },
        { name: 'Cross-Org Design Reviews (SRE, Security, Architecture)', visibility: 'core', tags: ['leadership'] },
        { name: 'Mentoring & PR Reviews', visibility: 'core', tags: ['leadership'] },
        { name: 'AI-Assisted Engineering Workflows', visibility: 'core', tags: ['ai', 'leadership'] },
        { name: 'Open Source Publishing (OIDC / Sigstore)', visibility: 'cv-only', tags: ['devops', 'leadership'] },
      ],
    },
  ],

  experience: [
    {
      id: 'mercari',
      company: 'Mercari / Merpay',
      companyContext: 'FinTech division of a major Japanese circular economy company',
      companyUrl: 'https://about.mercari.com/en/',
      title: 'Senior Frontend Engineer & Tech Lead (Checkout BFF)',
      location: 'Japan (Remote)',
      startDate: 'Aug 2023',
      endDate: 'Present',
      visibility: 'core',
      summary: {
        cv: 'Designed the shared checkout platform architecture and led technical direction across multi-team web checkout and BFF initiatives.',
      },
      highlights: [
        {
          id: 'mercari-bff',
          visibility: 'core',
          tags: ['leadership', 'fullstack', 'payments', 'devops'],
          text: 'Tech Lead on a new Checkout Backend-for-Frontend (BFF) service enabling native mobile SDK reuse: extracted payment rules into a framework-free shared package running in production across all web payment methods, drove cross-org design sign-off (architecture, SRE, security, platform), built the BFF (token verification, tracing, metrics) deployed to dev/staging, and configured multi-repo deployment infrastructure (protobuf contracts, Kubernetes, Terraform, API gateway).',
        },
        {
          id: 'mercari-checkout-platform',
          visibility: 'core',
          tags: ['frontend', 'payments', 'leadership'],
          text: 'Designed the platform architecture and led technical direction for a shared multi-service Next.js checkout monorepo (pnpm, Turborepo) integrating Stripe, Apple Pay, Google Pay, and regional payment methods — shipping feature-flag scaffolding, Datadog RUM with region-specific privacy consent, i18n overhaul, Jest-to-Vitest migration, and Playwright E2E tests.',
        },
        {
          id: 'mercari-ai-mentoring',
          visibility: 'core',
          tags: ['ai', 'leadership'],
          text: 'Built a self-improving AI PR-review workflow that learns rules from human review comments (reused by another internal monorepo and evaluated against commercial tooling), while reviewing 80+ PRs across 15+ contributors and authoring ADRs, onboarding guides, and contribution guidelines.',
        },
        {
          id: 'mercari-earlier',
          visibility: 'cv-only',
          tags: ['frontend'],
          text: 'Delivered earlier Merpay applications (2023–2024): Vue 3 / Nuxt 3 / Pinia merchant onboarding app, React / Next.js / Redux / Material UI CMS, and Vue 2→3, Nuxt 2→3, Vuex→Pinia, and Storybook component library migrations.',
        },
      ],
      expandable: [
        {
          title: '2H 2026 — Checkout BFF Delivery & Cross-Org Alignment',
          items: [
            'Led the design working group, authored the Design Doc, ADR, and phased migration plan, and re-planned milestones transparently as organisational priorities shifted.',
            'Eliminated duplicate payment validation logic between React web and native mobile SDKs via a framework-free shared package running in production on web.',
            'Deployed the BFF service to dev/staging with simulated sessions, authentication token verification, distributed tracing, and operational metrics.',
          ],
          techStack: ['TypeScript', 'Node.js', 'Protocol Buffers', 'Kubernetes', 'Terraform', 'API Gateway'],
        },
        {
          title: '2025 – 1H 2026 — Checkout Platform Foundations & Reliability',
          items: [
            'Defined shared core vs. per-service custom extension boundaries via dynamic configuration, generated API types, mock server, and fixtures.',
            'Implemented full Stripe card management flow (register, select, pay, delete), stabilised and merged Apple Pay & Google Pay, and drove the web production readiness review to completion.',
            'Ran production releases/hotfixes, led a production localization incident investigation, enabled GitHub merge queues, accelerated container image builds, and executed Node.js/pnpm/TypeScript upgrades.',
          ],
          techStack: ['React', 'Next.js', 'Jotai', 'pnpm', 'Turborepo', 'Vitest', 'Playwright', 'Datadog RUM'],
        },
        {
          title: '2023 – 2024 — Vue/Nuxt & React Product Delivery',
          items: [
            'Merchant application system built on Vue 3, Nuxt 3, TypeScript, and Pinia.',
            'Internal CMS system built with React, Next.js, TypeScript, Redux, and Material UI.',
            'Executed major platform upgrades (Vue 2→3, Nuxt 2→3, Vuex→Pinia) and migrated a shared Vue component library and Storybook suite to Vue 3.',
          ],
          techStack: ['Vue 3', 'Nuxt 3', 'Pinia', 'Storybook', 'React', 'Next.js', 'Redux', 'Material UI'],
        },
      ],
      techStack: [
        'TypeScript',
        'React',
        'Next.js',
        'Vue 3',
        'Nuxt 3',
        'Node.js',
        'pnpm',
        'Turborepo',
        'Vitest',
        'Playwright',
        'Stripe',
        'Kubernetes',
        'Terraform',
      ],
    },
    {
      id: 'freelance',
      company: 'Independent / Freelance',
      title: 'Contract Frontend / Full-Stack Engineer',
      location: 'Japan (Remote)',
      startDate: 'Jul 2022',
      endDate: 'Jul 2023',
      visibility: 'core',
      highlights: [
        {
          id: 'freelance-client',
          visibility: 'core',
          tags: ['frontend', 'fullstack'],
          text: 'Delivered features for a Business Banking System in a 4-engineer frontend team (React, TypeScript, Redux, SCSS) and built custom Vue Storefront (Alokai) e-commerce storefronts as sole frontend engineer collaborating with backend engineers.',
        },
        {
          id: 'freelance-nazca',
          visibility: 'core',
          tags: ['frontend', 'fullstack', 'devops'],
          text: 'Maintained and modernized live headless WordPress/Nuxt site (nazcasolution.com) and Monte Carlo geodesy simulator (sim.nazcasolution.com) to Nuxt 4.7 / Vite 8, strict TypeScript, pnpm 12, Vitest, and GitHub Actions CI/Dependabot — cutting SSG API calls from ~238 to 17 (~93%) and uncovering a 4.5-year-old longitude bug via pure-engine extraction (0 audit vulnerabilities).',
        },
        {
          id: 'freelance-nazca-ops',
          visibility: 'cv-only',
          tags: ['devops', 'fullstack'],
          text: 'Hardened production VM operations in a dedicated ops repository: retired an unauthenticated WordPress cache-purge plugin, fixed Nginx rate-limiting bugs blocking rebuilds and Object2VR tiles, and built a locked/validated one-button deploy pipeline.',
        },
      ],
      expandable: [
        {
          title: 'Ongoing Modernized Live Projects (Dec 2026 refresh)',
          items: [
            'Headless WP/Nuxt site (nazcasolution.com): upgraded to Nuxt 4.7 + strict TS + opt-in Object2VR progress loader; reduced SSG API requests from ~238 to 17.',
            'Geodesy simulator (sim.nazcasolution.com): extracted deterministic pure simulation engine covered by Vitest unit tests, fixing a subtle 4.5-year-old longitude bug with 0 audit vulnerabilities.',
            'Built reusable API & async workflow integrations and dynamic Pinia/Redux state stores across client projects; created and published the json-to-vue open-source npm package.',
          ],
          links: [
            {
              id: 'nazca-sim',
              label: 'Nazca Simulator',
              url: 'https://sim.nazcasolution.com/',
              displayText: 'sim.nazcasolution.com',
              visibility: 'core',
            },
            {
              id: 'nazca-site',
              label: 'Nazca Solution',
              url: 'https://nazcasolution.com/',
              displayText: 'nazcasolution.com',
              visibility: 'core',
            },
          ],
        },
      ],
      techStack: ['Vue 3', 'Nuxt 4', 'React', 'TypeScript', 'Vite', 'Pinia', 'Redux', 'Tailwind CSS', 'Vitest', 'Nginx'],
    },
    {
      id: 'codesmile',
      company: 'CodeSmile AB',
      companyContext: 'European digital agency',
      title: 'Senior Frontend Engineer',
      location: 'Remote (Europe)',
      startDate: 'May 2021',
      endDate: 'Jun 2022',
      visibility: 'core',
      highlights: [
        {
          id: 'codesmile-main',
          visibility: 'core',
          tags: ['frontend'],
          text: 'Primary frontend engineer in 2–4 developer agency teams building custom Vue Storefront (Alokai) e-commerce themes, shared feature modules, and headless Nuxt/Vue applications to exact UI/UX specifications for Nordic clients.',
        },
        {
          id: 'codesmile-detail',
          visibility: 'cv-only',
          tags: ['frontend'],
          text: 'Delivered multiple production retail storefronts, a security-system signup portal, and interactive campaign applications using Vue, Nuxt, TypeScript, Vuex, SCSS, and Tailwind CSS.',
        },
      ],
      expandable: [
        {
          title: 'Key Agency Deliverables',
          items: [
            'Architected reusable Vue Storefront theme foundations and shared checkout/catalog feature modules across multiple Norwegian e-commerce clients.',
            'Built headless Nuxt/Tailwind frontends for Nordic enterprise campaigns and insurance/security onboarding flows with strict design fidelity.',
          ],
        },
      ],
      techStack: ['Vue', 'Nuxt', 'Vue Storefront', 'TypeScript', 'JavaScript', 'Vuex', 'Tailwind CSS', 'SCSS'],
    },
    {
      id: 'wonect',
      company: 'Wonect Ltd.',
      companyContext: 'Japanese B2C e-commerce exporter',
      title: 'Senior Full-Stack Engineer',
      location: 'Kyoto, Japan',
      startDate: 'Jan 2018',
      endDate: 'Apr 2021',
      visibility: 'core',
      highlights: [
        {
          id: 'wonect-backoffice',
          visibility: 'core',
          tags: ['fullstack', 'frontend'],
          text: 'Owned an end-to-end back-office e-commerce platform managing multi-marketplace products and orders (Nuxt, Vue, Node.js/Express REST APIs, PostgreSQL, MySQL) and rebuilt the customer-facing PWA storefront as sole frontend developer (Vue Storefront, Tailwind CSS, Node.js APIs, Elasticsearch).',
        },
        {
          id: 'wonect-db-devops',
          visibility: 'core',
          tags: ['fullstack', 'devops'],
          text: 'Migrated database structures from Magento 1 to Magento 2, engineered relational SQL schemas for inventory, order tracking, and pricing feeds, and contributed to Linux server provisioning, build pipelines, and monitoring across multiple production web servers.',
        },
        {
          id: 'wonect-features-oss',
          visibility: 'cv-only',
          tags: ['frontend', 'fullstack'],
          text: 'Shipped reward points, featured listings, order tracking, Prismic CMS integration, custom store switcher, and promotional tooling; contributed core fixes and feature additions upstream to vue-storefront and vue-storefront-api.',
        },
      ],
      expandable: [
        {
          title: 'Storefront Architecture & Open-Source Contributions',
          items: [
            'Led UI and UX implementation for the custom PWA rebuild, significantly improving storefront performance, stability, and maintainability.',
            'Integrated third-party marketplace APIs into internal order and inventory workflows.',
            'Submitted upstream bug fixes and feature PRs to vuestorefront/vue-storefront-1 and vuestorefront/vue-storefront-api.',
          ],
        },
      ],
      techStack: [
        'Vue',
        'Nuxt',
        'Vue Storefront',
        'Node.js',
        'Express',
        'PostgreSQL',
        'MySQL',
        'Elasticsearch',
        'Tailwind CSS',
        'Linux',
      ],
    },
  ],

  earlierExperience: {
    cvHeading: 'Earlier Career (1994 – 2017)',
    resumeSummaryLine:
      'Earlier software & web engineering roles (1994–2017) across Japan, New Zealand, the UK, and Ireland — including Foreign Buyers\' Club (Web Developer & Store Manager), Cabbage Tree Creative (Senior Web Developer), IOP Publishing, and Transware (Project Leader).',
    entries: [
      {
        id: 'fbc',
        period: 'May 2016 – Dec 2017',
        role: 'Web Developer & Online Store Manager',
        organization: "Foreign Buyers' Club",
        location: 'Kobe, Japan',
        oneLiner:
          'Maintained Magento storefront, built a new Shopify/Liquid store, and managed relational SQL catalog & supplier data flows.',
        visibility: 'cv-only',
        expandableDetails: [
          'Maintained and upgraded Magento e-commerce storefront and internal SQL databases syncing supplier inventory.',
          'Built a standalone Shopify/Liquid store and handled macOS desktop/server support and digital marketing operations.',
        ],
      },
      {
        id: 'freelance-teach-jp',
        period: 'Apr 2012 – Apr 2016',
        role: 'Part-Time Freelance Developer & English Language Teacher',
        organization: 'Independent',
        location: 'Japan',
        oneLiner: 'Independent web development projects alongside full-time residence and language immersion in Japan.',
        visibility: 'cv-only',
      },
      {
        id: 'cabbage-tree',
        period: 'Jun 2003 – Mar 2011',
        role: 'Senior Web Developer',
        organization: 'Cabbage Tree Creative',
        location: 'Christchurch, New Zealand',
        oneLiner:
          'Built real-time e-commerce booking & reservation platforms (RealJourneys, Mitchell Corp NZ, Interflora Pacific Unit) and reusable multi-site modules with SQL, web services, JavaScript, and ColdFusion.',
        visibility: 'cv-only',
        expandableDetails: [
          'RealJourneys: real-time tourism e-commerce booking and live availability integrated with back-office reservation systems.',
          'Mitchell Corp New Zealand: multi-brand hotel listing and live availability/booking engine.',
          'Interflora Pacific Unit: e-commerce product/order platform plus B2B order-handling tool.',
          'Created reusable multi-site gallery, trade media, and events modules deployed across regional tourism sites.',
        ],
      },
      {
        id: 'earlier-uk-ie',
        period: '1994 – 2002',
        role: 'Web Developer · Project Leader · Database Developer',
        organization: 'IOP Publishing · Zenith International · Transware · Contract',
        location: 'Dublin, Ireland & Bristol/Bath, UK',
        oneLiner:
          'Web development for scientific publishing portals (IOP Publishing), database & IT systems (Zenith), engineering team leadership for CBT software localisation (Transware, promoted to Project Leader), and contract database/CAD work in Dublin.',
        visibility: 'cv-only',
        expandableDetails: [
          'Contract Programmer, Dublin (2002).',
          'Web Developer, Institute of Physics (IOP) Publishing, Bristol (2000–2002): built web components across scientific news and directory portals (ColdFusion, PHP, SQL, JS).',
          'Developer & IT Administrator, Zenith International, Bath (1999–2000): database development and systems administration.',
          'Localisation Engineer → Project Leader, Transware, Dublin (1997–1999): managed team of engineers, project planning, and QA for CBT software.',
          'CAD Technician (1996–1997) & Contract Database Developer (1994–1995), Dublin.',
        ],
      },
    ],
  },

  openSource: [
    {
      id: 'json-to-vue',
      name: 'json-to-vue',
      role: 'Creator & Maintainer',
      period: 'v2.0.1 (Dec 2026)',
      summary:
        'Published npm package for dynamic Vue UI generation. Modernized to Vue 3.5, Vite 8, and strict TypeScript 6 with dual .d.ts/.d.cts exports (publint clean), SSR-safe composable scoping, 15 Vitest unit/type tests, 0 production vulnerabilities, SHA-pinned CI, secretless npm OIDC Trusted Publishing with Sigstore provenance, and a live GitHub Pages JSON Playground.',
      links: [
        {
          id: 'jtv-npm',
          label: 'npm',
          url: 'https://www.npmjs.com/package/json-to-vue',
          displayText: 'npmjs.com/package/json-to-vue',
          visibility: 'core',
        },
        {
          id: 'jtv-github',
          label: 'GitHub',
          url: 'https://github.com/grimasod/json-to-vue',
          displayText: 'github.com/grimasod/json-to-vue',
          visibility: 'core',
        },
        {
          id: 'jtv-demo',
          label: 'Playground',
          url: 'https://grimasod.github.io/json-to-vue',
          displayText: 'grimasod.github.io/json-to-vue',
          visibility: 'core',
        },
      ],
      visibility: 'core',
      expandableDetails: [
        'Separated npm library build from the interactive GitHub Pages demo to keep package dependencies minimal.',
        'Hardened supply chain with SHA-pinned Node 22/24/26 GitHub Actions, Dependabot, and OIDC Trusted Publishing with Sigstore provenance.',
      ],
    },
    {
      id: 'vue-storefront',
      name: 'Vue Storefront (Alokai) & API',
      role: 'Open Source Contributor',
      summary:
        'Contributed core bug fixes and feature enhancements to vuestorefront/vue-storefront-1 and vuestorefront/vue-storefront-api while shipping production e-commerce storefronts.',
      links: [
        {
          id: 'vsf-github',
          label: 'GitHub Profile',
          url: 'https://github.com/grimasod',
          displayText: 'github.com/grimasod',
          visibility: 'cv-only',
        },
      ],
      visibility: 'cv-only',
    },
  ],

  education: [
    {
      id: 'tcd',
      institution: 'Trinity College Dublin',
      credential: 'BA, BAI Computer Engineering (Honours)',
      location: 'Dublin, Ireland',
      period: '1990 – 1994',
      visibility: 'core',
    },
    {
      id: 'arc',
      institution: 'ARC Academy',
      credential: 'Japanese Intensive Language Program',
      location: 'Kyoto, Japan',
      period: '2011 – 2012',
      visibility: 'cv-only',
    },
  ],

  languages: [
    { name: 'English', level: 'Native' },
    { name: 'Japanese', level: 'Conversational (1 yr full-time study, 10+ yrs in Japan)' },
  ],

  interests: {
    visibility: 'cv-only',
    items: ['Family time', 'Cooking & baking bread', 'Cycling & outdoors', 'Live music', 'Rugby', 'Science & technology'],
  },

  matcherMeta: {
    targetRoles: [
      'Senior Frontend Engineer',
      'Staff / Lead Frontend Engineer',
      'Senior Full-Stack Engineer',
      'Tech Lead',
    ],
    targetRegions: ['Ireland', 'European Union (Remote / Hybrid)'],
    missionFocus:
      'Planet-positive, circular economy, climate, sustainability, and mission-driven software organisations.',
    yearsOfExperience: '20+ years in web software engineering (since 1994)',
    groundingRules: [
      'Cite only facts explicitly present in this profile snapshot.',
      'Do not claim formal "Architect" title at Mercari/Merpay; use "Tech Lead (Checkout BFF)" and platform technical direction.',
      'Checkout BFF is deployed to dev/staging; shared payment-logic package is in production on web.',
      'Docker and GCP are intentionally omitted from active listed skills — flag them as gaps if a JD mandates them.',
      'Explicitly state gaps rather than inferring unverified skills or unquantified traffic metrics.',
    ],
  },
};
