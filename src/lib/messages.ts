import type { Locale } from '@/lib/i18n';
import type { EnrichedProject, ProcessStep, ProjectFrontmatter } from '@/lib/types';

/** Mensagens aninhadas — use createT(locale) para resolver strings. */
const pt = {
  home: {
    hero: {
      subtitle: 'Desenvolvimento web · Front-end',
    },
    about: {
      title: 'Sobre',
      description:
        'Olá, sou Gabriel de Oliveira Silva. Tenho experiência em atendimento, organização no varejo e desenvolvimento web com HTML, CSS e WordPress. Cursando Análise e Desenvolvimento de Sistemas na FMU, com foco em front-end e projetos que unem design e código.',
      alt1: 'Gabriel — trabalho e estudos',
      alt2: 'Certificados e conquistas',
      stats: {
        education: 'Formação',
        educationValue: 'ADS — FMU (2º sem.)',
        stack: 'Stack',
        stackValue: 'Laravel · JS · WordPress',
        highlight: 'Destaque',
        highlightValue: 'OBA 2023',
        focus: 'Foco atual',
        focusValue: 'Front-end',
      },
    },
    services: {
      frontend: {
        title: 'Front-end',
        description:
          'Interfaces com HTML, CSS, JavaScript e frameworks modernos, com foco em responsividade e boas práticas.',
        cta: 'Ver detalhes',
      },
      fullstack: {
        title: 'Full-stack',
        description:
          'Aplicações com Laravel, Tailwind e integração completa entre interface e servidor.',
        cta: 'Ver detalhes',
      },
      wordpress: {
        title: 'Sites e WordPress',
        description:
          'Sites institucionais e projetos em WordPress, do planejamento à publicação.',
        cta: 'Ver detalhes',
      },
      uiux: {
        title: 'UI/UX e Figma',
        description:
          'Prototipagem, fluxos de tela e handoff alinhado ao desenvolvimento.',
        cta: 'Ver detalhes',
      },
    },
  },
  projectsPage: {
    title: 'Projetos',
    tabAll: 'Todos',
    tabWeb: 'Desenvolvimento web',
    tabUi: 'Design de interface',
  },
  project: {
    overviewTitle: 'Visão geral',
    processPrefix: 'Processo',
    metaProject: 'Projeto',
    metaYear: 'Ano',
    metaContext: 'Contexto',
    metaArea: 'Área',
    categories: {
      'web-development': 'Desenvolvimento web',
      'ui-design': 'Design de interface',
      'logo-design': 'Logo',
      'brand-identity': 'Identidade visual',
      'icon-design': 'Ícones',
    },
  },
  servicesPage: {
    title: 'Habilidades',
    intro:
      'Atuação em desenvolvimento web com foco em front-end, stack Laravel, sites em WordPress e prototipagem no Figma — do planejamento à entrega.',
    processTitle: 'Como trabalho',
    whatYouGet: 'O que está incluso',
    featuredTitle: 'Projetos em destaque',
    processServicePrefix: 'Processo',
  },
  skillsPage: {
    title: 'Habilidades',
    subtitle:
      'Stack e ferramentas do dia a dia — do protótipo à entrega, com foco em front-end e produto.',
    level: 'Nível de uso',
    cat: {
      frontend: 'Front-end',
      design: 'Design',
      backend: 'Back-end',
      tools: 'Ferramentas',
    },
  },
  serviceCard: {
    view: 'Ver',
  },
  cta: {
    title: 'Vamos conversar?',
    button: 'Enviar mensagem',
  },
  contact: {
    title: 'Contato',
    helpLabel: 'Como posso ajudar?',
    budgetLabel: 'Faixa de investimento (opcional)',
    topics: [
      'Projeto web',
      'Front-end',
      'Laravel / full-stack',
      'WordPress',
      'Outro',
    ],
    budgets: [
      'A combinar',
      'Até R$ 2.000',
      'R$ 2.000 – R$ 8.000',
      'Acima de R$ 8.000',
    ],
    namePh: 'Seu nome',
    emailPh: 'Seu e-mail',
    companyPh: 'Empresa ou projeto (opcional)',
    messagePh: 'Conte um pouco sobre o que você precisa...',
    submit: 'Enviar',
  },
  careers: {
    title: 'Oportunidades',
    body:
      'Estou em busca de projetos de desenvolvimento web e de uma primeira oportunidade na área de tecnologia (estágio ou júnior), com foco em front-end e aprendizado contínuo. Se fizer sentido para o seu time, vamos conversar.',
    cta: 'Ir para contato',
  },
  notFound: {
    title: 'Página não encontrada',
    description:
      'O endereço que você acessou não existe ou foi movido.',
    back: 'Voltar ao início',
  },
  about: {
    presentation: 'Apresentação',
    education: 'Formação acadêmica',
    experience: 'Experiência profissional',
    volunteer: 'Atividades voluntárias',
    certificates: 'Certificados e conquistas',
    thanks: 'Obrigado pelo seu tempo!',
    p1: 'Olá, sou Gabriel de Oliveira Silva. Iniciei minha trajetória profissional desenvolvendo sites de forma independente para conhecidos — experiência que me trouxe habilidades em criação e manutenção de páginas web e em ferramentas de design digital. Paralelamente, participei de atividades voluntárias na região da Sé e em creches, desenvolvendo atendimento ao público, organização de eventos e apoio a ações comunitárias.',
    p2: 'Atuei no mercado Chama Tatuapé (Grupo CHAMA) como repositor geral de abril a novembro de 2024, com reposição de produtos, organização de layout, atualização de preços e apoio na rotina operacional — sempre com foco em manter o ambiente de vendas organizado e eficiente.',
    p3: 'Estou em transição de carreira para a área de tecnologia: curso Análise e Desenvolvimento de Sistemas na FMU (2º semestre) e busco contribuir em projetos inovadores em ambiente colaborativo, com ênfase em front-end e boas práticas de desenvolvimento.',
    edu1:
      'Ensino médio completo — Colégio I.E.B.V.M. / IEBVM (Instituto de Educação Beatíssima Virgem Maria), concluído em 2023.',
    edu2:
      'Análise e Desenvolvimento de Sistemas — Faculdades Metropolitanas Unidas (FMU), cursando 2º semestre (início novembro de 2024).',
    edu3:
      'Lógica de programação (Alura) — novembro de 2024. Fundamentos em JavaScript: condicionais, strings, loops e boas práticas; desafio prático ao final do curso.',
    jobTitle: 'Rede CHAMA — Tatuapé',
    role: 'Cargo:',
    roleValue: 'repositor geral — serviços gerais e mercearia.',
    period: 'Período:',
    periodValue: 'abril a novembro de 2024.',
    jobBullets: [
      'Reposição e organização de mercadorias, garantindo disponibilidade e otimização do layout.',
      'Atualização de preços e etiquetas com informações corretas para o cliente.',
      'Atendimento ao cliente e apoio na resolução de dúvidas e necessidades.',
      'Manutenção da limpeza e organização do ambiente de vendas.',
    ],
    freelanceTitle: 'Desenvolvimento de sites — freelancer',
    freelancePeriod: 'Período:',
    freelancePeriodValue: '2021 a 2023.',
    freelanceBullets: [
      'Criação e manutenção de sites com HTML e WordPress para pequenos projetos.',
      'Planejamento e estruturação de páginas para clientes individuais.',
      'Princípios de design e usabilidade para soluções funcionais.',
    ],
    volPeriod: 'Período:',
    volPeriodValue: '2020 a 2022.',
    volBullets: [
      'Ações comunitárias na região da Sé e em creches, apoiando crianças e famílias em situação de vulnerabilidade.',
      'Planejamento e execução de eventos beneficentes e trabalho em equipe.',
      'Atendimento ao público em campanhas sociais e desenvolvimento de empatia e comunicação.',
    ],
    obaTitle: '26ª OBA — participação (2023)',
    obaBody:
      'Participação na Olimpíada Brasileira de Astronomia e Astronáutica (edição 2023), com certificado emitido pela Sociedade Astronômica Brasileira (SAB) e pela Agência Espacial Brasileira (AEB), em nome de Gabriel de Oliveira Silva — IEBVM.',
    obaAlt:
      'Certificado de participação na 26ª Olimpíada Brasileira de Astronomia e Astronáutica (2023)',
    ebacTitle: 'EBAC — certificado',
    ebacBody1:
      'Certificado da EBAC. Coloque o arquivo PDF em public/certificates/ebac-certificate.pdf para habilitar o download abaixo.',
    ebacBody2:
      'Depois de salvar o PDF nesse caminho, o link /certificates/ebac-certificate.pdf passará a funcionar no site publicado.',
  },
  process: {
    ourProcess: [
      {
        title: 'Entendimento',
        description:
          'Alinhamento de objetivos, público e escopo do projeto para guiar decisões técnicas e de interface.',
      },
      {
        title: 'Planejamento',
        description:
          'Definição de stack, estrutura de telas ou módulos e prioridades de entrega.',
      },
      {
        title: 'Desenvolvimento',
        description:
          'Implementação iterativa com revisões de código e de experiência do usuário.',
      },
      {
        title: 'Refinamento',
        description:
          'Ajustes de performance, acessibilidade e consistência visual ou de dados.',
      },
      {
        title: 'Entrega',
        description:
          'Publicação, documentação básica e suporte para próximos passos.',
      },
    ],
  },
} as const;

const en = {
  home: {
    hero: {
      subtitle: 'Web development · Front-end',
    },
    about: {
      title: 'About',
      description:
        "Hi, I'm Gabriel de Oliveira Silva. I have experience in customer service, retail organization, and web development with HTML, CSS, and WordPress. I'm studying Systems Analysis & Development at FMU, focusing on front-end and projects that blend design and code.",
      alt1: 'Gabriel — work and studies',
      alt2: 'Certificates and achievements',
      stats: {
        education: 'Education',
        educationValue: 'ADS — FMU (2nd semester)',
        stack: 'Stack',
        stackValue: 'Laravel · JS · WordPress',
        highlight: 'Highlight',
        highlightValue: 'OBA 2023',
        focus: 'Current focus',
        focusValue: 'Front-end',
      },
    },
    services: {
      frontend: {
        title: 'Front-end',
        description:
          'Interfaces with HTML, CSS, JavaScript, and modern frameworks, with a focus on responsiveness and best practices.',
        cta: 'View details',
      },
      fullstack: {
        title: 'Full-stack',
        description:
          'Applications with Laravel, Tailwind, and full integration between UI and server.',
        cta: 'View details',
      },
      wordpress: {
        title: 'Sites & WordPress',
        description:
          'Institutional sites and WordPress projects, from planning to launch.',
        cta: 'View details',
      },
      uiux: {
        title: 'UI/UX & Figma',
        description:
          'Prototyping, screen flows, and handoff aligned with development.',
        cta: 'View details',
      },
    },
  },
  projectsPage: {
    title: 'Projects',
    tabAll: 'All',
    tabWeb: 'Web development',
    tabUi: 'UI Design',
  },
  project: {
    overviewTitle: 'Overview',
    processPrefix: 'Process',
    metaProject: 'Project',
    metaYear: 'Year',
    metaContext: 'Context',
    metaArea: 'Area',
    categories: {
      'web-development': 'Web development',
      'ui-design': 'Web Design',
      'logo-design': 'Logo',
      'brand-identity': 'Brand identity',
      'icon-design': 'Icons',
    },
  },
  servicesPage: {
    title: 'Skills',
    intro:
      'Web development with a focus on front-end, Laravel stack, WordPress sites, and Figma prototyping — from planning to delivery.',
    processTitle: 'How I work',
    whatYouGet: "What's included",
    featuredTitle: 'Featured projects',
    processServicePrefix: 'Process',
  },
  skillsPage: {
    title: 'Skills',
    subtitle:
      'Day-to-day stack and tools — from prototype to delivery, with a front-end and product focus.',
    level: 'Proficiency',
    cat: {
      frontend: 'Front-end',
      design: 'Design',
      backend: 'Back-end',
      tools: 'Tools',
    },
  },
  serviceCard: {
    view: 'View',
  },
  cta: {
    title: "Let's talk?",
    button: 'Send a message',
  },
  contact: {
    title: 'Contact',
    helpLabel: 'How can I help?',
    budgetLabel: 'Budget range (optional)',
    topics: [
      'Web project',
      'Front-end',
      'Laravel / full-stack',
      'WordPress',
      'Other',
    ],
    budgets: ['To discuss', 'Up to R$ 2,000', 'R$ 2,000 – R$ 8,000', 'Above R$ 8,000'],
    namePh: 'Your name',
    emailPh: 'Your email',
    companyPh: 'Company or project (optional)',
    messagePh: 'Tell me a bit about what you need...',
    submit: 'Send',
  },
  careers: {
    title: 'Opportunities',
    body:
      "I'm looking for web development projects and a first opportunity in tech (intern or junior), focused on front-end and continuous learning. If it fits your team, let's talk.",
    cta: 'Go to contact',
  },
  notFound: {
    title: 'Page not found',
    description: "The page you're looking for doesn't exist or was moved.",
    back: 'Back to home',
  },
  about: {
    presentation: 'Introduction',
    education: 'Education',
    experience: 'Work experience',
    volunteer: 'Volunteering',
    certificates: 'Certificates & achievements',
    thanks: 'Thank you for your time!',
    p1: "Hello, I'm Gabriel de Oliveira Silva. I started my career building websites independently for people I know — which gave me skills in creating and maintaining web pages and digital design tools. I also volunteered in the Sé area and at daycares, developing public service, event organization, and community support.",
    p2: 'I worked at Chama Tatuapé market (Grupo CHAMA) as a general stock clerk from April to November 2024, handling restocking, layout, price updates, and day-to-day operations — always keeping the sales floor organized and efficient.',
    p3: "I'm transitioning into tech: studying Systems Analysis & Development at FMU (2nd semester) and looking to contribute to innovative projects in a collaborative environment, with emphasis on front-end and solid development practices.",
    edu1:
      'High school — I.E.B.V.M. / IEBVM (Instituto de Educação Beatíssima Virgem Maria), completed in 2023.',
    edu2:
      'Systems Analysis & Development — Faculdades Metropolitanas Unidas (FMU), 2nd semester (started November 2024).',
    edu3:
      'Programming logic (Alura) — November 2024. JavaScript fundamentals: conditionals, strings, loops, and best practices; practical challenge at the end.',
    jobTitle: 'CHAMA network — Tatuapé',
    role: 'Role:',
    roleValue: 'General stock clerk — general services and grocery.',
    period: 'Period:',
    periodValue: 'April to November 2024.',
    jobBullets: [
      'Restocking and organizing merchandise, ensuring availability and layout optimization.',
      'Updating prices and labels with accurate information for customers.',
      'Customer service and help with questions and needs.',
      'Keeping the sales area clean and organized.',
    ],
    freelanceTitle: 'Website development — freelancer',
    freelancePeriod: 'Period:',
    freelancePeriodValue: '2021 to 2023.',
    freelanceBullets: [
      'Creating and maintaining HTML and WordPress sites for small projects.',
      'Planning and structuring pages for individual clients.',
      'Design and usability principles for functional solutions.',
    ],
    volPeriod: 'Period:',
    volPeriodValue: '2020 to 2022.',
    volBullets: [
      'Community actions in the Sé area and daycares, supporting children and families in vulnerable situations.',
      'Planning and running charity events and teamwork.',
      'Public outreach in social campaigns, building empathy and communication skills.',
    ],
    obaTitle: '26th OBA — participation (2023)',
    obaBody:
      'Participation in the Brazilian Astronomy and Astronautics Olympiad (2023 edition), certificate issued by the Brazilian Astronomical Society (SAB) and the Brazilian Space Agency (AEB), for Gabriel de Oliveira Silva — IEBVM.',
    obaAlt:
      'Certificate of participation in the 26th Brazilian Astronomy and Astronautics Olympiad (2023)',
    ebacTitle: 'EBAC — certificate',
    ebacBody1:
      'EBAC certificate. Place the PDF file at public/certificates/ebac-certificate.pdf to enable the download below.',
    ebacBody2:
      'After saving the PDF there, the /certificates/ebac-certificate.pdf link will work on the published site.',
  },
  process: {
    ourProcess: [
      {
        title: 'Discovery',
        description:
          'Align goals, audience, and scope to guide technical and UI decisions.',
      },
      {
        title: 'Planning',
        description:
          'Define stack, screen or module structure, and delivery priorities.',
      },
      {
        title: 'Development',
        description:
          'Iterative implementation with code and UX reviews.',
      },
      {
        title: 'Refinement',
        description:
          'Performance, accessibility, and visual or data consistency tweaks.',
      },
      {
        title: 'Delivery',
        description:
          'Launch, basic documentation, and support for next steps.',
      },
    ],
  },
} as const;

type MessageTree = typeof pt;

function getNested(obj: unknown, parts: string[]): unknown {
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur === null || cur === undefined || typeof cur !== 'object') {
      return undefined;
    }
    cur = (cur as Record<string, unknown>)[p];
  }
  return cur;
}

export function createT(locale: Locale) {
  const tree: MessageTree = locale === 'en' ? (en as unknown as MessageTree) : pt;

  function t(path: string): string {
    const v = getNested(tree, path.split('.'));
    if (typeof v === 'string') return v;
    return path;
  }

  function tList(path: string): string[] {
    const v = getNested(tree, path.split('.'));
    if (Array.isArray(v) && v.every((x) => typeof x === 'string')) {
      return v as string[];
    }
    return [];
  }

  function tProcessList(path: string): ProcessStep[] {
    const v = getNested(tree, path.split('.'));
    if (!Array.isArray(v)) return [];
    return v.filter(
      (item): item is ProcessStep =>
        typeof item === 'object' &&
        item !== null &&
        'title' in item &&
        'description' in item,
    ) as ProcessStep[];
  }

  return { t, tList, tProcessList, locale };
}

/** Mescla metadados de projeto com traduções em inglês (slug). */
export function localizeProjectFrontmatter(
  fm: ProjectFrontmatter,
  locale: Locale,
): ProjectFrontmatter {
  if (locale === 'pt') return fm;
  const p = projectEn[fm.slug];
  if (!p) return fm;
  return {
    ...fm,
    name: p.name ?? fm.name,
    heroTitle: p.heroTitle ?? fm.heroTitle,
    title: p.title ?? fm.title,
    description: p.description ?? fm.description,
    industry: p.industry ?? fm.industry,
    date: p.date ?? fm.date,
    process: p.process ?? fm.process,
    images: fm.images.map((img, i) => ({
      ...img,
      alt: p.imageAlts?.[i] ?? img.alt,
    })),
  };
}

const projectEn: Record<
  string,
  {
    name?: string;
    heroTitle?: string;
    title?: string;
    description?: string;
    industry?: string;
    date?: string;
    process?: ProcessStep[];
    imageAlts?: string[];
  }
> = {
  mikescales: {
    name: 'MikeScales',
    heroTitle: 'MikeScales',
    title: 'Admin panels and interface flows.',
    description:
      'Administrative UI with focus on data layout, usage flows, and visual consistency.',
    industry: 'Landing Page',
    date: '2026',
    process: [
      {
        title: 'Context',
        description:
          'Admin-focused flows and data-dense screens with clear hierarchy.',
      },
      {
        title: 'UI design',
        description:
          'Component patterns, states, and handoff aligned with implementation.',
      },
      {
        title: 'Outcome',
        description:
          'Panels ready for day-to-day operations and stakeholder review.',
      },
    ],
    imageAlts: [
      'MikeScales — Streamline home (Figma export)',
      'MikeScales — detail 1',
      'MikeScales — detail 2',
      'MikeScales — detail 3',
      'MikeScales — detail 4',
    ],
  },
  vrib: {
    name: 'Vrib',
    title: 'Adaptive layout and web experience.',
    description:
      'Web project with Laravel, layout adjustments, and focus on usability across screen sizes.',
    industry: 'Laravel / Web',
    process: [
      {
        title: 'Challenge',
        description:
          'Ensure the layout behaved well on desktop and mobile while staying on-brand.',
      },
      {
        title: 'Solution',
        description:
          'Structural and styling adjustments on the front end integrated with Laravel.',
      },
      {
        title: 'Delivery',
        description:
          'A more cohesive interface and clearer navigation for end users.',
      },
    ],
    imageAlts: [
      'Vrib — overview',
      'Vrib — detail 1',
      'Vrib — detail 2',
      'Vrib — detail 3',
      'Vrib — detail 4',
    ],
  },
  oper: {
    name: 'Oper',
    title: 'CRM and courses — Framer experience.',
    description:
      'Work involving admin areas and course pages, exploring prototyping and publishing in the Framer ecosystem.',
    industry: 'Framer / CRM',
    process: [
      {
        title: 'Scope',
        description:
          'Organize CRM and course content flows into a browsable experience.',
      },
      {
        title: 'Build',
        description:
          'Use Framer for layout, interaction, and publishing.',
      },
      {
        title: 'Goal',
        description:
          'A solid base to evolve the product and test with stakeholders.',
      },
    ],
    imageAlts: [
      'Oper — overview',
      'Oper — detail 1',
      'Oper — detail 2',
      'Oper — detail 3',
      'Oper — detail 4',
    ],
  },
  cloq: {
    name: 'CloQ',
    title: 'Tiquinho — loans and prototyping.',
    description:
      'Feature and app design for loans, with a Figma prototype and focus on user flow.',
    industry: 'Figma / Product',
    process: [
      {
        title: 'Problem',
        description:
          'Simplify the loan journey with a clear interface and well-defined steps.',
      },
      {
        title: 'Prototype',
        description:
          'Visual and interactive exploration in Figma before development.',
      },
      {
        title: 'Next steps',
        description:
          'Design foundation for implementation and user validation.',
      },
    ],
    imageAlts: [
      'CloQ — overview',
      'CloQ — detail 1',
      'CloQ — detail 2',
      'CloQ — detail 3',
      'CloQ — detail 4',
    ],
  },
  'crm-fm-seguros': {
    name: 'CRM FM Seguros',
    title: 'Full-stack CRM for insurance.',
    description:
      'CRM system with Laravel, Tailwind CSS, and a full-stack approach for relationship management and operations.',
    industry: 'Laravel / Full-stack',
    process: [
      {
        title: 'Need',
        description:
          'Centralize information and operational flows in one web system.',
      },
      {
        title: 'Development',
        description:
          'Front and back end with Laravel and Tailwind, prioritizing maintainability and scale.',
      },
      {
        title: 'Delivery',
        description:
          'Application ready for internal use and continuous improvement.',
      },
    ],
    imageAlts: [
      'CRM FM Seguros — overview',
      'CRM FM Seguros — detail 1',
      'CRM FM Seguros — detail 2',
      'CRM FM Seguros — detail 3',
      'CRM FM Seguros — detail 4',
    ],
  },
  bruvic: {
    name: 'Bruvic',
    title: 'Services landing — full stack.',
    description:
      'Institutional services page with full-stack implementation, highlighting offerings and contact channels.',
    industry: 'Full-stack',
    process: [
      {
        title: 'Brief',
        description:
          'Communicate services in a direct, professional way.',
      },
      {
        title: 'Implementation',
        description:
          'Full-stack development with fast pages and clear structure.',
      },
      {
        title: 'Launch',
        description:
          'Site ready for campaigns and client contact.',
      },
    ],
    imageAlts: [
      'Bruvic — overview',
      'Bruvic — detail 1',
      'Bruvic — detail 2',
      'Bruvic — detail 3',
      'Bruvic — detail 4',
    ],
  },
};

/** Serviços: cópia em inglês por slug (substitui frontmatter quando locale en). */
export const serviceEn: Record<
  string,
  {
    title: string;
    pageTitle: string;
    description: string;
    shortDescription: string;
    tags: string[];
    whatYouGet: Array<{ title: string; description: string }>;
    process: ProcessStep[];
  }
> = {
  frontend: {
    title: 'Front-end',
    pageTitle: 'Modern, responsive interfaces',
    description:
      'Building interfaces with HTML, CSS, JavaScript, and ecosystems like React and Next.js, focusing on performance, accessibility, and user experience.',
    shortDescription:
      'Reusable components, responsive layouts, and integration with APIs and design systems.',
    tags: ['HTML5', 'CSS', 'JavaScript', 'React'],
    whatYouGet: [
      {
        title: 'Responsive layouts',
        description:
          'Interfaces that work well on mobile, tablet, and desktop.',
      },
      {
        title: 'Organized code',
        description:
          'Clear structure for evolving and maintaining the project.',
      },
      {
        title: 'Design integration',
        description:
          'Fidelity to Figma and smooth handoff to development.',
      },
    ],
    process: [
      {
        title: 'Discovery',
        description:
          'Understanding requirements, audience, and visual references.',
      },
      {
        title: 'Implementation',
        description:
          'Iterative development with UI and behavior reviews.',
      },
      {
        title: 'Delivery',
        description:
          'Deploy, final tweaks, and basic documentation.',
      },
    ],
  },
  fullstack: {
    title: 'Full-stack',
    pageTitle: 'Laravel and complete web applications',
    description:
      'Building systems with Laravel, Tailwind CSS, and databases, covering APIs, authentication, admin panels, and front-end/back-end integration.',
    shortDescription:
      'CRMs, dashboards, and business flows with PHP/Laravel and solid engineering practices.',
    tags: ['Laravel', 'Tailwind CSS', 'MySQL', 'REST API'],
    whatYouGet: [
      {
        title: 'Structured back-end',
        description:
          'Routes, models, and business rules organized clearly.',
      },
      {
        title: 'Panels & CRUDs',
        description:
          'Admin screens for data management.',
      },
      {
        title: 'Basic security',
        description:
          'Authentication, validation, and data best practices.',
      },
    ],
    process: [
      {
        title: 'Modeling',
        description:
          'Entities, relationships, and domain rules.',
      },
      {
        title: 'Development',
        description:
          'Full-stack implementation and manual flow testing.',
      },
      {
        title: 'Delivery',
        description:
          'Staging and deployment to the target environment.',
      },
    ],
  },
  'sites-wordpress': {
    title: 'Sites & WordPress',
    pageTitle: 'Institutional sites and WordPress',
    description:
      'Creating and maintaining sites with HTML, WordPress, and basic SEO and usability practices for small projects and online presence.',
    shortDescription:
      'Page structure, themes, and content for brands and portfolios.',
    tags: ['WordPress', 'HTML', 'Basic SEO'],
    whatYouGet: [
      {
        title: 'Clear pages',
        description:
          'Information hierarchy and straightforward navigation.',
      },
      {
        title: 'Maintenance',
        description:
          'Content updates and small fixes.',
      },
      {
        title: 'Performance',
        description:
          'Good practices for loading and images.',
      },
    ],
    process: [
      {
        title: 'Planning',
        description:
          'Site map and section priorities.',
      },
      {
        title: 'Build',
        description:
          'Implementation in WordPress or HTML as needed.',
      },
      {
        title: 'Launch',
        description:
          'Go-live and post-launch adjustments.',
      },
    ],
  },
  'ui-ux': {
    title: 'UI/UX & Figma',
    pageTitle: 'Prototyping and interface design',
    description:
      'Using Figma for wireframes, UI design, and clickable prototypes, aligning user flows with product goals.',
    shortDescription:
      'From concept to handoff with components, styles, and visual documentation.',
    tags: ['Figma', 'Prototypes', 'Design systems'],
    whatYouGet: [
      {
        title: 'Screen flows',
        description:
          'Journeys mapped and validated before code.',
      },
      {
        title: 'Light design system',
        description:
          'Colors, typography, and reusable components.',
      },
      {
        title: 'Handoff',
        description:
          'Specs for the development team.',
      },
    ],
    process: [
      {
        title: 'Research',
        description:
          'References, personas, and interface requirements.',
      },
      {
        title: 'Design',
        description:
          'Screens, states, and interactions in Figma.',
      },
      {
        title: 'Validation',
        description:
          'Feedback iterations and prep for implementation.',
      },
    ],
  },
};

export function localizeServiceFrontmatter(
  fm: import('@/lib/types').ServiceFrontmatter,
  locale: Locale,
): import('@/lib/types').ServiceFrontmatter {
  if (locale === 'pt') return fm;
  const tr = serviceEn[fm.slug];
  if (!tr) return fm;
  return {
    ...fm,
    title: tr.title,
    pageTitle: tr.pageTitle,
    description: tr.description,
    shortDescription: tr.shortDescription,
    tags: tr.tags,
    whatYouGet: fm.whatYouGet.map((item, i) => ({
      ...item,
      title: tr.whatYouGet[i]?.title ?? item.title,
      description: tr.whatYouGet[i]?.description ?? item.description,
    })),
    process: tr.process,
  };
}

export function localizeEnrichedProject(
  project: EnrichedProject,
  locale: Locale,
): EnrichedProject {
  if (locale === 'pt') return project;
  const p = projectEn[project.slug];
  if (!p?.name) return project;
  return { ...project, name: p.name };
}

export function getLocalizedProjectName(
  slug: string,
  defaultName: string,
  locale: Locale,
): string {
  if (locale === 'pt') return defaultName;
  return projectEn[slug]?.name ?? defaultName;
}
