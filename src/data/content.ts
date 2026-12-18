/**
 * All site copy lives here, in English and Portuguese.
 * Edit this file to update the portfolio: components only render what is below.
 */

export const locales = ['en', 'pt'] as const;
export type Locale = (typeof locales)[number];
export type Localized = Record<Locale, string>;

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Turn sections on or off. Set `portfolio: true` to show the Portfolio section again. */
export const features = {
  portfolio: false,
};

export const profile = {
  name: 'Felizardo Massimbe',
  fullName: 'Felizardo Ntswambeni Massimbe',
  brand: 'NTSWAMBENI',
  location: { en: 'Lisbon, Portugal', pt: 'Lisboa, Portugal' } as Localized,
  email: 'f2massimbe@gmail.com',
  /** Shown in the contact section. Set to '' to hide it. */
  phone: '+351 915 794 223',
  /** Number for the floating WhatsApp button, with country code. Set to '' to hide the button. */
  whatsapp: '+351 915 794 223',
  linkedin: 'https://www.linkedin.com/in/felizardo-massimbe',
  github: 'https://github.com/ntswambeni',
  /** Put your CV in /public with this name. Set to '' to hide the button. */
  cv: 'Felizardo-Massimbe-CV.pdf',
  role: { en: 'Senior Frontend Engineer', pt: 'Senior Frontend Engineer' } as Localized,
  intro: {
    en: 'Senior Frontend Engineer with 5+ years building web and mobile products with React, TypeScript and React Native, from geospatial field apps to mobile payment flows. I care about the parts users never see but always feel: automated tests, component documentation and accessibility.',
    pt: 'Senior Frontend Engineer com mais de 5 anos a construir produtos web e mobile com React, TypeScript e React Native, desde apps geoespaciais para o terreno a fluxos de pagamento mobile. Cuido das partes que os utilizadores não veem mas sentem sempre: testes automáticos, documentação de componentes e acessibilidade.',
  } as Localized,
  about: {
    en: [
      'I’m from Mozambique and based in Lisbon. I started out building a React app to report workplace safety incidents at the Port of Maputo, and since then I’ve worked on clinical systems, fintech for emerging markets, geospatial tools and a large microfrontend platform for a global luxury group.',
      'Today I’m the lead engineer at Upya, supervising two junior developers. I’m at home both in large enterprise teams and in small, fast-moving startups, and I’m available at short notice.',
    ],
    pt: [
      'Sou moçambicano e vivo em Lisboa. Comecei a construir uma aplicação React para reportar incidentes de segurança no trabalho no Porto de Maputo e, desde então, trabalhei em sistemas clínicos, fintech para mercados emergentes, ferramentas geoespaciais e numa grande plataforma de microfrontends para um grupo de luxo global.',
      'Hoje sou o engenheiro principal na Upya e supervisiono dois programadores júnior. Sinto-me à vontade tanto em grandes equipas empresariais como em startups pequenas e rápidas, e estou disponível com pouco pré-aviso.',
    ],
  },
  /** The "Currently" card in the About section. */
  current: {
    role: { en: 'Senior Software Engineer / Lead Developer', pt: 'Senior Software Engineer / Lead Developer' } as Localized,
    company: 'Upya Technologies',
    note: { en: 'Freelance · leading a team of three', pt: 'Freelance · a liderar uma equipa de três' } as Localized,
  },
  workWith: {
    en: ['Design systems & reusable components', 'Web & mobile apps (React / React Native / Next.js)', 'Testing, documentation & accessibility', 'Microfrontends & monorepos', 'Leading and mentoring developers'],
    pt: ['Design systems e componentes reutilizáveis', 'Apps web e mobile (React / React Native / Next.js)', 'Testes, documentação e acessibilidade', 'Microfrontends e monorepos', 'Liderar e orientar programadores'],
  },
  /** Add your hobbies here; the box is hidden while the list is empty. */
  hobbies: { en: [] as string[], pt: [] as string[] },
  languages: [
    { name: { en: 'Portuguese', pt: 'Português' }, level: { en: 'Native', pt: 'Nativo' } },
    { name: { en: 'English', pt: 'Inglês' }, level: { en: 'Fluent (C1)', pt: 'Fluente (C1)' } },
  ],
};

export type Job = {
  slug: string;
  role: Localized;
  company: string;
  location: Localized;
  period: Localized;
  summary?: Localized;
  points: Localized[];
  tools: string[];
};

export const experience: Job[] = [
  {
    slug: 'upya-lead',
    role: { en: 'Senior Software Engineer / Lead Developer', pt: 'Senior Software Engineer / Lead Developer' },
    company: 'Upya Technologies',
    location: { en: 'Portugal · Freelance', pt: 'Portugal · Freelance' },
    period: { en: 'Jun 2026 – Present', pt: 'Jun 2026 – Presente' },
    points: [
      {
        en: 'Lead end-to-end development of the product across web, mobile and backend, from planning and architecture to implementation, testing, deployment and continuous improvement.',
        pt: 'Lidero o desenvolvimento do produto de ponta a ponta, em web, mobile e backend: do planeamento e arquitetura à implementação, testes, deploy e melhoria contínua.',
      },
      {
        en: 'Building a multi-tenant e-commerce platform with Next.js, TypeScript, Node.js and MongoDB, where each merchant runs an independent store with isolated data and its own configuration, monitored with Sentry, Google Analytics and Google Tag Manager.',
        pt: 'Desenvolvo uma plataforma de e-commerce multi-tenant com Next.js, TypeScript, Node.js e MongoDB, onde cada comerciante gere uma loja independente com dados isolados e configuração própria, monitorizada com Sentry, Google Analytics e Google Tag Manager.',
      },
      {
        en: 'Supervise two junior developers: break requirements into tasks, assign and review work, and guide them through pair programming and code reviews. I report directly to the technical founder.',
        pt: 'Supervisiono dois programadores júnior: divido requisitos em tarefas, atribuo e revejo o trabalho, e oriento-os com pair programming e code reviews. Reporto diretamente ao fundador técnico.',
      },
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Sentry', 'Google Analytics', 'Google Tag Manager', 'GitLab', 'Excalidraw'],
  },
  {
    slug: 'upya',
    role: { en: 'Full-stack Software Engineer', pt: 'Full-stack Software Engineer' },
    company: 'Upya Technologies',
    location: { en: 'Portugal', pt: 'Portugal' },
    period: { en: 'Nov 2023 – Jun 2026', pt: 'Nov 2023 – Jun 2026' },
    points: [
      {
        en: 'Built web and mobile geospatial features with React and React Native to map areas, record polygons, mark key points, generate optimised routes and export GeoJSON. Used by 200+ field agents at an Indian reforestation and carbon-credit company to register 15,000+ plots.',
        pt: 'Construí funcionalidades geoespaciais web e mobile com React e React Native para mapear áreas, registar polígonos, marcar pontos-chave, gerar rotas otimizadas e exportar GeoJSON. Usadas por mais de 200 agentes de campo de uma empresa indiana de reflorestação e créditos de carbono para registar mais de 15 000 parcelas.',
      },
      {
        en: 'Built payment interfaces in React Native for a device lifecycle app sold on instalment plans, integrating Mobile Money APIs in 10+ countries (including Ghana, Kenya and Mozambique), plus contract tracking, supplier messaging and instalment purchases.',
        pt: 'Construí interfaces de pagamento em React Native para uma app de gestão de dispositivos vendidos a prestações, integrando APIs de Mobile Money em mais de 10 países (incluindo Gana, Quénia e Moçambique), além de acompanhamento de contratos, mensagens a fornecedores e compras a prestações.',
      },
      {
        en: 'Designed and built the administrator onboarding dashboard for the customer portal (Figma, Chart.js), integrating data from a third-party learning platform with a Node.js, Express and MongoDB backend.',
        pt: 'Desenhei e construí o dashboard de onboarding de administradores do portal de clientes (Figma, Chart.js), integrando dados de uma plataforma de formação externa com um backend Node.js, Express e MongoDB.',
      },
      {
        en: 'Developed CRM and onboarding backend features with Node.js, Express and MongoDB, with automated Jest tests and API documentation in Postman.',
        pt: 'Desenvolvi funcionalidades de backend de CRM e onboarding com Node.js, Express e MongoDB, com testes automáticos Jest e documentação de APIs no Postman.',
      },
      {
        en: 'Kept the codebase maintainable: every component documented in Storybook, JSDoc throughout, and test coverage above 80% with Jest and React Testing Library.',
        pt: 'Mantive o código fácil de manter: todos os componentes documentados em Storybook, JSDoc em todo o código e cobertura de testes acima de 80% com Jest e React Testing Library.',
      },
    ],
    tools: ['React', 'TypeScript', 'React Native', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Firestore', 'Chart.js', 'Jest', 'Storybook'],
  },
  {
    slug: 'biz2people',
    role: { en: 'Frontend Developer', pt: 'Frontend Developer' },
    company: 'Biz2People',
    location: { en: 'Lisbon, Portugal', pt: 'Lisboa, Portugal' },
    period: { en: 'Jun 2026 – Oct 2026', pt: 'Jun 2026 – Out 2026' },
    summary: {
      en: 'Assigned to a Capgemini project for Richemont: a large-scale microfrontend web platform. The placement ended after the project was delivered.',
      pt: 'Alocado a um projeto da Capgemini para a Richemont: uma plataforma web de microfrontends de grande escala. A colocação terminou após a entrega do projeto.',
    },
    points: [
      {
        en: 'Developed frontend features with React, TypeScript, Vite, TanStack Router and TanStack Query in a large Scrum team, working in a Turborepo monorepo.',
        pt: 'Desenvolvi funcionalidades com React, TypeScript, Vite, TanStack Router e TanStack Query numa equipa Scrum grande, num monorepo Turborepo.',
      },
      {
        en: 'Built reusable UI components from Figma designs, working with designers to keep the implementation consistent.',
        pt: 'Construí componentes de UI reutilizáveis a partir do Figma, em conjunto com os designers, para manter a implementação consistente.',
      },
      {
        en: 'Implemented user stories, contributed to refinement, wrote unit tests, took part in code reviews, supported deployments and maintained documentation in Confluence.',
        pt: 'Implementei user stories, contribuí para o refinamento, escrevi testes unitários, participei em code reviews, apoiei deploys e mantive a documentação no Confluence.',
      },
    ],
    tools: ['React', 'TypeScript', 'Vite', 'TanStack', 'Turborepo', 'Confluence'],
  },
  {
    slug: 'aubay',
    role: { en: 'Frontend Developer', pt: 'Frontend Developer' },
    company: 'Aubay Portugal',
    location: { en: 'Portugal', pt: 'Portugal' },
    period: { en: 'Sep 2022 – Jun 2023', pt: 'Set 2022 – Jun 2023' },
    points: [
      {
        en: 'Designed and built web interfaces for the SClínico healthcare project with Angular and Angular Material, improving usability and consistency across modules.',
        pt: 'Desenhei e desenvolvi interfaces web para o projeto de saúde SClínico com Angular e Angular Material, melhorando a usabilidade e a consistência entre módulos.',
      },
      {
        en: 'Helped adopt a microfrontend architecture with Single-SPA, so parts of the application could be deployed and scaled independently.',
        pt: 'Contribuí para a adoção de microfrontends com Single-SPA, permitindo fazer deploy e escalar partes da aplicação de forma independente.',
      },
    ],
    tools: ['Angular', 'Angular Material', 'Single-SPA', 'Docker'],
  },
  {
    slug: 'millennium-bim',
    role: { en: 'Data Analyst', pt: 'Analista de Dados' },
    company: 'Millennium BIM',
    location: { en: 'Maputo, Mozambique', pt: 'Maputo, Moçambique' },
    period: { en: 'May 2022 – Aug 2022', pt: 'Mai 2022 – Ago 2022' },
    points: [
      {
        en: 'Extracted and transformed data-mart data into Excel and Access reports for decision-making across departments.',
        pt: 'Extraí e transformei dados do data mart em relatórios Excel e Access para a tomada de decisão em vários departamentos.',
      },
      {
        en: 'Automated the Risk Office’s monthly reports (40+ charts and tables, previously produced by hand) by migrating them from IBM Cognos to Microsoft SSRS.',
        pt: 'Automatizei os relatórios mensais do Gabinete de Risco (mais de 40 gráficos e tabelas, antes feitos à mão) com a migração do IBM Cognos para o Microsoft SSRS.',
      },
      {
        en: 'Prepared and extracted sample populations for data-driven automation pilots, ensuring data quality.',
        pt: 'Preparei e extraí amostras para projetos-piloto de automação baseados em dados, garantindo a sua qualidade.',
      },
    ],
    tools: ['SQL Server', 'SSRS', 'Excel', 'Access'],
  },
  {
    slug: 'inova-te',
    role: { en: 'Frontend Developer', pt: 'Frontend Developer' },
    company: 'Inova-te, Maputo Port',
    location: { en: 'Maputo, Mozambique', pt: 'Maputo, Moçambique' },
    period: { en: 'Feb 2020 – Feb 2021', pt: 'Fev 2020 – Fev 2021' },
    points: [
      {
        en: 'Led frontend development and the backlog for a two-person team, delivering a React web app that improved how workplace safety incidents are reported and managed.',
        pt: 'Liderei o desenvolvimento frontend e o backlog de uma equipa de duas pessoas, entregando uma app web React que melhorou o reporte e a gestão de incidentes de segurança no trabalho.',
      },
      {
        en: 'Integrated the frontend with a Node.js and Express backend through REST APIs, and produced UML diagrams and project documentation.',
        pt: 'Integrei o frontend com um backend Node.js e Express através de APIs REST, e produzi diagramas UML e documentação do projeto.',
      },
    ],
    tools: ['React', 'JavaScript', 'Node.js', 'Express', 'SQL Server', 'Jira'],
  },
];

export const education = {
  degree: { en: 'BSc in Computer Engineering', pt: 'Licenciatura em Engenharia Informática' } as Localized,
  school: 'Universidade Eduardo Mondlane',
  short: 'UEM',
  year: '2021',
};

export type Project = {
  slug: string;
  title: Localized;
  client: string;
  /** Slug of the related job in `experience`. */
  job: string;
  summary: Localized;
  points: Localized[];
  tools: string[];
  /** Image paths in /public, e.g. 'projects/sclinico-1.png'. Empty = section hidden. */
  screenshots: string[];
};

export const projects: Project[] = [
  {
    slug: 'multi-tenant-commerce',
    title: { en: 'Multi-tenant e-commerce', pt: 'E-commerce multi-tenant' },
    client: 'Upya Technologies',
    job: 'upya-lead',
    summary: {
      en: 'One platform, many shops: each merchant runs an independent store with isolated data and its own configuration.',
      pt: 'Uma plataforma, muitas lojas: cada comerciante gere uma loja independente com dados isolados e configuração própria.',
    },
    points: [
      { en: 'Built with Next.js, TypeScript, Node.js and MongoDB.', pt: 'Construída com Next.js, TypeScript, Node.js e MongoDB.' },
      { en: 'Data isolation and per-store configuration for every merchant.', pt: 'Isolamento de dados e configuração por loja para cada comerciante.' },
      { en: 'Monitored with Sentry, Google Analytics and Google Tag Manager.', pt: 'Monitorizada com Sentry, Google Analytics e Google Tag Manager.' },
      { en: 'Built by a team of three that I lead.', pt: 'Desenvolvida por uma equipa de três que eu lidero.' },
    ],
    tools: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Sentry', 'Google Analytics'],
    screenshots: [],
  },
  {
    slug: 'field-mapping',
    title: { en: 'Field mapping & routes', pt: 'Mapeamento e rotas' },
    client: 'Upya Technologies',
    job: 'upya',
    summary: {
      en: 'Web and mobile mapping tools used by 200+ field agents to register 15,000+ plots for a reforestation and carbon-credit company.',
      pt: 'Ferramentas de mapeamento web e mobile usadas por mais de 200 agentes de campo para registar mais de 15 000 parcelas para uma empresa de reflorestação e créditos de carbono.',
    },
    points: [
      { en: 'Polygon recording and key-point marking on interactive maps.', pt: 'Registo de polígonos e marcação de pontos-chave em mapas interativos.' },
      { en: 'Optimised route generation for field visits.', pt: 'Geração de rotas otimizadas para visitas no terreno.' },
      { en: 'GeoJSON export so the data works in GIS tools.', pt: 'Exportação GeoJSON para usar os dados em ferramentas SIG.' },
      { en: '200+ field agents, 15,000+ plots registered.', pt: 'Mais de 200 agentes de campo e mais de 15 000 parcelas registadas.' },
    ],
    tools: ['React', 'React Native', 'TypeScript'],
    screenshots: [],
  },
  {
    slug: 'device-financing',
    title: { en: 'Pay-as-you-go devices', pt: 'Dispositivos a prestações' },
    client: 'Upya Technologies',
    job: 'upya',
    summary: {
      en: 'A mobile app for devices sold on instalment plans, with Mobile Money payments in 10+ countries, including Ghana, Kenya and Mozambique.',
      pt: 'Uma app mobile para dispositivos vendidos a prestações, com pagamentos Mobile Money em mais de 10 países, incluindo Gana, Quénia e Moçambique.',
    },
    points: [
      { en: 'Payment screens integrated with Mobile Money APIs in 10+ countries.', pt: 'Ecrãs de pagamento integrados com APIs de Mobile Money em mais de 10 países.' },
      { en: 'Contract tracking and supplier messaging.', pt: 'Acompanhamento de contratos e mensagens a fornecedores.' },
      { en: 'Instalment purchases that open upsell opportunities.', pt: 'Compras a prestações que abrem oportunidades de upsell.' },
    ],
    tools: ['React Native', 'Redux Toolkit', 'Firestore'],
    screenshots: [],
  },
  {
    slug: 'onboarding-dashboard',
    title: { en: 'Onboarding dashboard', pt: 'Dashboard de onboarding' },
    client: 'Upya Technologies',
    job: 'upya',
    summary: {
      en: 'An interactive dashboard in the customer portal that tracks administrator onboarding with data from a third-party learning platform.',
      pt: 'Um dashboard interativo no portal de clientes que acompanha o onboarding de administradores com dados de uma plataforma de formação externa.',
    },
    points: [
      { en: 'Designed in Figma and built with Chart.js.', pt: 'Desenhado em Figma e construído com Chart.js.' },
      { en: 'Backed by a custom Node.js / Express / MongoDB API.', pt: 'Suportado por uma API própria em Node.js / Express / MongoDB.' },
      { en: 'Documented in Storybook and JSDoc, with test coverage above 80%.', pt: 'Documentado em Storybook e JSDoc, com cobertura de testes acima de 80%.' },
    ],
    tools: ['React', 'Chart.js', 'Node.js', 'MongoDB', 'Storybook', 'Jest'],
    screenshots: [],
  },
  {
    slug: 'sclinico',
    title: { en: 'SClínico health system', pt: 'Sistema médico SClínico' },
    client: 'Aubay Portugal',
    job: 'aubay',
    summary: {
      en: 'Interfaces for a clinical information system, and the move to a microfrontend architecture.',
      pt: 'Interfaces para um sistema de informação clínica e a migração para uma arquitetura de microfrontends.',
    },
    points: [
      { en: 'Consistent, usable modules built with Angular Material.', pt: 'Módulos consistentes e usáveis com Angular Material.' },
      { en: 'Single-SPA adoption for independent deployments.', pt: 'Adoção de Single-SPA para deploys independentes.' },
    ],
    tools: ['Angular', 'Angular Material', 'Single-SPA', 'Docker'],
    screenshots: [],
  },
  {
    slug: 'safety-incidents',
    title: { en: 'Workplace safety app', pt: 'App de segurança no trabalho' },
    client: 'Maputo Port',
    job: 'inova-te',
    summary: {
      en: 'A React web app for reporting and managing workplace safety incidents at the Port of Maputo.',
      pt: 'Uma app web em React para reportar e gerir incidentes de segurança no trabalho no Porto de Maputo.',
    },
    points: [
      { en: 'Led frontend and backlog for a two-person team.', pt: 'Liderança do frontend e do backlog numa equipa de duas pessoas.' },
      { en: 'REST integration with a Node.js / Express backend.', pt: 'Integração REST com um backend Node.js / Express.' },
      { en: 'UML diagrams and project documentation.', pt: 'Diagramas UML e documentação do projeto.' },
    ],
    tools: ['React', 'JavaScript', 'Node.js', 'Express'],
    screenshots: [],
  },
];

export const toolGroups: { title: Localized; items: string[] }[] = [
  {
    title: { en: 'Frontend', pt: 'Frontend' },
    items: ['React', 'TypeScript', 'JavaScript', 'React Native', 'Next.js', 'Expo', 'Redux Toolkit', 'TanStack', 'Angular', 'HTML', 'CSS', 'Sass', 'Tailwind', 'Styled Components', 'Chart.js'],
  },
  {
    title: { en: 'Testing & docs', pt: 'Testes e documentação' },
    items: ['Jest', 'Testing Library', 'Vitest', 'Playwright', 'Storybook', 'JSDoc'],
  },
  {
    title: { en: 'Backend & data', pt: 'Backend e dados' },
    items: ['Node.js', 'Express', 'MongoDB', 'MySQL', 'Firestore', 'SQL Server'],
  },
  {
    title: { en: 'Cloud & workflow', pt: 'Cloud e fluxo de trabalho' },
    items: ['Google Cloud', 'Docker', 'Git', 'GitLab', 'Vite', 'Turborepo', 'Sentry', 'Datadog', 'Google Analytics', 'Google Tag Manager', 'Figma', 'Postman', 'Jira', 'Confluence', 'Asana'],
  },
];

export const certifications: { title: string; issuer: string; year?: string; url?: string }[] = [
  {
    title: 'Associate Cloud Engineer',
    issuer: 'Google Cloud',
    url: 'https://www.credly.com/badges/3d2bf82e-eca9-4c2c-9102-fa97ff70fec7',
  },
  {
    title: 'React Nanodegree',
    issuer: 'Udacity',
    year: '2023',
    url: 'https://www.udacity.com/certificate/e/67c44b2a-bc44-11ed-98d3-abd75e6dfb09',
  },
  {
    title: 'Scrum Fundamentals Certified',
    issuer: 'SCRUMstudy',
    year: '2023',
    url: 'https://www.scrumstudy.com/certification/verify?type=SFC&number=979736',
  },
];

export const findJob = (slug: string) => experience.find((j) => j.slug === slug);
export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
