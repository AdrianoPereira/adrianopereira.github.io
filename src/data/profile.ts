import type { L10n } from '../i18n';

export const profile = {
  name: 'Adriano P. Almeida',
  fullName: 'Adriano Pereira Almeida',
  email: 'adriano.almeida@mackenzie.br', // acadêmico (principal)
  personalEmail: 'email-removido@example.com',

  role: {
    pt: 'Cientista da computação · Professor · Pesquisador',
    en: 'Computer scientist · Professor · Researcher',
  },

  // Frase de abertura. As quebras de linha são intencionais.
  headline: {
    pt: ['Professor e pesquisador', 'em computação e', 'inteligência artificial.'],
    en: ['Professor and researcher', 'in computing and', 'artificial intelligence.'],
  },

  intro: {
    pt: 'Doutor em Computação Aplicada pelo INPE, com ênfase em Inteligência Artificial. Pesquisador em aprendizado profundo para previsão imediata (nowcasting) de precipitação e descargas elétricas, professor na Universidade Presbiteriana Mackenzie e engenheiro de dados no Programa AmazonFACE.',
    en: 'PhD in Applied Computing from INPE, Brazil’s National Institute for Space Research, with an emphasis on Artificial Intelligence. Researcher in deep learning for precipitation and lightning nowcasting, professor at Mackenzie Presbyterian University, and data engineer at the AmazonFACE Program.',
  },

  description: {
    pt: 'Página acadêmica e profissional de Adriano P. Almeida: pesquisa em aprendizado profundo para nowcasting de precipitação e descargas elétricas, publicações, disciplinas e palestras.',
    en: 'Academic and professional page of Adriano P. Almeida: deep learning research for precipitation and lightning nowcasting, publications, courses, and talks.',
  },

  links: [
    { id: 'lattes', label: 'Lattes', url: 'https://lattes.cnpq.br/7223840348193655' },
    { id: 'orcid', label: 'ORCID', url: 'https://orcid.org/0000-0001-9605-9805' },
    { id: 'github', label: 'GitHub', url: 'https://github.com/AdrianoPereira' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/-adrianoalmeida/' },
  ],

  repo: 'https://github.com/AdrianoPereira/adrianopereira.github.io',
} as const;

/** Atividades atuais. */
export const now: { since?: string; where: L10n; role: L10n; text: L10n }[] = [
  {
    since: '2026',
    where: { pt: 'Universidade Presbiteriana Mackenzie', en: 'Mackenzie Presbyterian University' },
    role: { pt: 'Professor Assistente Doutor I', en: 'Assistant Professor (Professor Assistente Doutor I)' },
    text: {
      pt: 'Docente da Faculdade de Computação e Informática (FCI), campus Alphaville, nos cursos de Ciência da Computação, Sistemas de Informação e Análise e Desenvolvimento de Sistemas.',
      en: 'Faculty member at the School of Computing and Informatics (FCI), Alphaville campus, in the Computer Science, Information Systems, and Systems Analysis and Development programs.',
    },
  },
  {
    since: '2025',
    where: { pt: 'Programa AmazonFACE', en: 'AmazonFACE Program' },
    role: { pt: 'Engenheiro de Dados', en: 'Data Engineer' },
    text: {
      pt: 'Planejamento e desenvolvimento de pipelines para o processamento e a gestão dos dados científicos do programa.',
      en: 'Design and development of pipelines for processing and managing the program’s scientific data.',
    },
  },
  {
    where: { pt: 'INPE · OMM · LNCC', en: 'INPE · WMO · LNCC' },
    role: { pt: 'Pesquisa e desenvolvimento', en: 'Research and development' },
    text: {
      pt: 'Colaboração com o INPE e a Organização Meteorológica Mundial (OMM), com apoio do LNCC, em modelagem baseada em aprendizado profundo aplicada a eventos meteorológicos severos.',
      en: 'Collaboration with INPE and the World Meteorological Organization (WMO), supported by LNCC, on deep learning modeling applied to severe weather events.',
    },
  },
];

export const about: { paragraphs: L10n[]; aside: L10n; photoAlt: L10n } = {
  paragraphs: [
    {
      pt: 'Sou doutor (2026) e mestre (2021) em Computação Aplicada pelo Instituto Nacional de Pesquisas Espaciais (INPE), com ênfase em Inteligência Artificial, e graduado em Computação pelo Centro Universitário Estácio da Amazônia (2018).',
      en: 'I hold a PhD (2026) and an MSc (2021) in Applied Computing from the National Institute for Space Research (INPE), Brazil, with an emphasis on Artificial Intelligence, and a BSc in Computing from Centro Universitário Estácio da Amazônia (2018).',
    },
    {
      pt: 'Minha pesquisa trata da modelagem baseada em aprendizado profundo aplicada a eventos meteorológicos severos, com ênfase em nowcasting de precipitação e de descargas elétricas atmosféricas. No mestrado, utilizei redes neurais para a previsão de descargas nuvem-solo a partir de dados de radar na Amazônia. No doutorado, desenvolvi modelos de aprendizado profundo para a previsão imediata de chuva e de raios, e investiguei a integração de dados heterogêneos, a avaliação operacional e estratégias de generalização desses modelos.',
      en: 'My research addresses deep learning modeling applied to severe weather events, with an emphasis on precipitation and lightning nowcasting. In my master’s, I used neural networks to forecast cloud-to-ground lightning from radar data in the Amazon. In my PhD, I developed deep learning models for rainfall and lightning nowcasting, and investigated heterogeneous data integration, operational evaluation, and generalization strategies for these models.',
    },
    {
      pt: 'Programo desde 2014 e tenho experiência em modelagem e desenvolvimento de software, bancos de dados relacionais e não relacionais, engenharia e ciência de dados, e no desenvolvimento de modelos de aprendizado de máquina e aprendizado profundo em ambientes de computação de alto desempenho. Na indústria, atuei como engenheiro de machine learning e cientista de dados.',
      en: 'I have been programming since 2014 and have experience in software design and development, relational and non-relational databases, data engineering and data science, and in developing machine learning and deep learning models in high-performance computing environments. In industry, I have worked as a machine learning engineer and data scientist.',
    },
  ],
  aside: {
    pt: 'Interesses pessoais: basquete, natação, jogos de tabuleiro e astronomia.',
    en: 'Personal interests: basketball, swimming, board games, and astronomy.',
  },
  photoAlt: {
    pt: 'Retrato de Adriano P. Almeida, de camiseta preta, em fundo escuro.',
    en: 'Portrait of Adriano P. Almeida wearing a black T-shirt against a dark background.',
  },
};
