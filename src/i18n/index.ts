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
    pt: (slug: string, term?: string) => `/ensino/${slug}/${term ? `${term}/` : ''}`,
    en: (slug: string, term?: string) => `/en/teaching/${slug}/${term ? `${term}/` : ''}`,
  },
  blog: { pt: '/blog/', en: '/en/blog/' },
  /** PDFs do currículo, gerados com `npm run cv`. */
  cv: { pt: '/cv/adriano-almeida-cv-pt.pdf', en: '/cv/adriano-almeida-cv-en.pdf' },
  post: {
    pt: (slug: string) => `/blog/${slug}/`,
    en: (slug: string) => `/en/blog/${slug}/`,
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
    blog: { pt: 'Blog', en: 'Blog' },
    path: { pt: 'Trajetória', en: 'Background' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  navLabel: { pt: 'Seções', en: 'Sections' },
  switchLang: { pt: 'Read in English', en: 'Ler em português' },
  theme: { pt: 'Alternar tema claro/escuro', en: 'Toggle light/dark theme' },

  sheet: {
    label: { pt: 'Ficha de personagem', en: 'Character sheet' },
    level: { pt: 'Nv.', en: 'Lv.' },
    levelHint: {
      pt: 'Nível: anos programando, desde 2014',
      en: 'Level: years programming, since 2014',
    },
    class: { pt: 'Classe', en: 'Class' },
    guild: { pt: 'Guilda', en: 'Guild' },
    title: { pt: 'Título', en: 'Title' },
    quest: { pt: 'Missão', en: 'Quest' },
    publications: { pt: 'Publicações', en: 'Publications' },
    journals: { pt: 'Em periódicos', en: 'Journal papers' },
    projects: { pt: 'Projetos', en: 'Projects' },
    years: { pt: 'Anos de pesquisa', en: 'Years in research' },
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
    periods: { pt: 'Períodos', en: 'Terms' },
    prev: { pt: 'Disciplinas anteriores', en: 'Previous courses' },
    next: { pt: 'Próximas disciplinas', en: 'Next courses' },
    status: {
      upcoming: { pt: 'em breve', en: 'upcoming' },
      ongoing: { pt: 'em andamento', en: 'ongoing' },
      finished: { pt: 'concluída', en: 'completed' },
    },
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

  blog: {
    lead: {
      pt: 'Notas sobre pesquisa, ensino e computação.',
      en: 'Notes on research, teaching, and computing.',
    },
    all: { pt: 'Todos os posts', en: 'All posts' },
    back: { pt: 'Voltar para o Blog', en: 'Back to the Blog' },
    home: { pt: 'Ir para o início', en: 'Go to the homepage' },
    empty: { pt: 'Ainda não há posts publicados.', en: 'No posts published yet.' },
    onlyPt: { pt: '', en: 'This post is only available in Portuguese for now.' },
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
    academic: { pt: 'Acadêmico', en: 'Academic' },
    academicHint: { pt: 'Pesquisa, colaborações e disciplinas', en: 'Research, collaborations, and courses' },
    write: { pt: 'Escrever', en: 'Write' },
    copy: { pt: 'Copiar', en: 'Copy' },
    copied: { pt: 'Copiado', en: 'Copied' },
    cv: { pt: 'Currículo (PDF)', en: 'CV (PDF)' },
    cvDownload: { pt: 'Baixar o currículo em PDF:', en: 'Download the CV as a PDF:' },
    mail: { pt: 'Correio', en: 'Mail' },
    profiles: { pt: 'Perfis', en: 'Profiles' },
    lattes: { pt: 'Currículo', en: 'Academic CV' },
    orcid: { pt: 'ID de pesquisador', en: 'Researcher ID' },
    github: { pt: 'Código e projetos', en: 'Code and projects' },
    linkedin: { pt: 'Perfil profissional', en: 'Professional profile' },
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
