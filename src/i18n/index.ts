export const locales = ['pt', 'en'] as const;
export type Lang = (typeof locales)[number];

/** Texto bilíngue. Todo conteúdo do site usa este formato. */
export type L10n = Record<Lang, string>;

export const t = (value: L10n | string, lang: Lang): string =>
  typeof value === 'string' ? value : value[lang];

export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };

/** Caminhos de cada idioma. PT fica na raiz, EN em /en/. */
export const paths = {
  home: { pt: '/', en: '/en/' },
  course: {
    pt: (slug: string) => `/ensino/${slug}/`,
    en: (slug: string) => `/en/teaching/${slug}/`,
  },
} as const;

export const ui = {
  skip: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  nav: {
    about: { pt: 'Sobre', en: 'About' },
    research: { pt: 'Pesquisa', en: 'Research' },
    publications: { pt: 'Publicações', en: 'Publications' },
    teaching: { pt: 'Ensino', en: 'Teaching' },
    talks: { pt: 'Palestras', en: 'Talks' },
    path: { pt: 'Trajetória', en: 'Background' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  navLabel: { pt: 'Seções', en: 'Sections' },
  switchLang: { pt: 'Read in English', en: 'Ler em português' },
  theme: { pt: 'Alternar tema claro/escuro', en: 'Toggle light/dark theme' },

  radar: {
    label: {
      pt: 'Ilustração animada: campo de chuva sintético em uma tela de radar, com marcas de descargas elétricas.',
      en: 'Animated illustration: a synthetic rain field on a radar scope, with lightning strike marks.',
    },
    caption: {
      pt: 'Campo sintético, gerado no seu navegador. Nenhum dado real.',
      en: 'Synthetic field, generated in your browser. No real data.',
    },
    lead: { pt: 'horizonte', en: 'lead time' },
    pause: { pt: 'Pausar ou retomar a animação do radar', en: 'Pause or resume the radar animation' },
    strikes: { pt: 'descargas nuvem-solo', en: 'cloud-to-ground strikes' },
  },

  now: { pt: 'Agora', en: 'Now' },
  since: { pt: 'desde', en: 'since' },
  present: { pt: 'atual', en: 'present' },

  research: {
    interests: { pt: 'Temas', en: 'Topics' },
    projects: { pt: 'Projetos de pesquisa', en: 'Research projects' },
    ongoing: { pt: 'em andamento', en: 'ongoing' },
    finished: { pt: 'concluído', en: 'completed' },
    lead: { pt: 'Coordenação', en: 'Lead' },
    funding: { pt: 'Financiamento', en: 'Funding' },
    reviewer: { pt: 'Revisor de periódicos', en: 'Journal reviewer' },
  },

  pubs: {
    filter: { pt: 'Filtrar publicações por tipo', en: 'Filter publications by type' },
    all: { pt: 'Tudo', en: 'All' },
    journal: { pt: 'Periódicos', en: 'Journals' },
    chapter: { pt: 'Capítulos', en: 'Book chapters' },
    conference: { pt: 'Trabalhos completos', en: 'Conference papers' },
    abstract: { pt: 'Resumos expandidos', en: 'Extended abstracts' },
    full: {
      pt: 'A lista completa e atualizada está no',
      en: 'The complete, up-to-date list lives on',
    },
    and: { pt: 'e no', en: 'and' },
  },

  teaching: {
    current: { pt: 'Disciplinas', en: 'Courses' },
    past: { pt: 'Cursos de extensão e minicursos', en: 'Short courses and workshops' },
    material: { pt: 'Material e plano de aulas', en: 'Materials and schedule' },
    draft: { pt: 'rascunho', en: 'draft' },
    with: { pt: 'com', en: 'with' },
    back: { pt: 'Voltar para Ensino', en: 'Back to Teaching' },
    onlyPt: {
      pt: '',
      en: 'This course page is only available in Portuguese for now.',
    },
    links: { pt: 'Links', en: 'Links' },
    topics: { pt: 'Tópicos', en: 'Topics' },
  },

  talks: {
    slides: { pt: 'Slides', en: 'Slides' },
    video: { pt: 'Vídeo', en: 'Video' },
    page: { pt: 'Página do evento', en: 'Event page' },
  },

  path: {
    education: { pt: 'Formação', en: 'Education' },
    experience: { pt: 'Atuação profissional', en: 'Experience' },
    thesis: { pt: 'Tese', en: 'Thesis' },
    dissertation: { pt: 'Dissertação', en: 'Dissertation' },
    capstone: { pt: 'TCC', en: 'Capstone project' },
    advisor: { pt: 'Orientação', en: 'Advisor' },
    scholarship: { pt: 'Bolsa', en: 'Scholarship' },
  },

  contact: {
    email: { pt: 'E-mail', en: 'Email' },
  },

  footer: {
    updated: { pt: 'Atualizado em', en: 'Last updated' },
    source: { pt: 'Código-fonte', en: 'Source code' },
    top: { pt: 'Voltar ao topo', en: 'Back to top' },
  },

  notFound: {
    title: { pt: 'Página não encontrada', en: 'Page not found' },
    body: {
      pt: 'Esta página não existe ou mudou de lugar.',
      en: 'This page does not exist or has moved.',
    },
    home: { pt: 'Ir para o início', en: 'Go to the homepage' },
  },
} as const;
