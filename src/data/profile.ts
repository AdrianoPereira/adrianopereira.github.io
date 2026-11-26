import type { L10n } from '../i18n';

export const profile = {
  name: 'Adriano P. Almeida',
  fullName: 'Adriano Pereira Almeida',
  email: 'adriano.almeida@inpe.br',

  role: {
    pt: 'Cientista da computação · Professor · Pesquisador',
    en: 'Computer scientist · Professor · Researcher',
  },

  // Frase de abertura. As quebras de linha são intencionais.
  headline: {
    pt: ['Ensino computadores', 'a antecipar tempestades.', 'E pessoas a programar.'],
    en: ['I teach computers', 'to see storms coming.', 'And people to code.'],
  },

  intro: {
    pt: 'Doutor em Computação Aplicada pelo INPE, com ênfase em Inteligência Artificial. Pesquiso aprendizado profundo para previsão imediata (nowcasting) de chuva e de descargas elétricas, sou professor na Universidade Presbiteriana Mackenzie e engenheiro de dados no Programa AmazonFACE.',
    en: 'PhD in Applied Computing from INPE, Brazil’s National Institute for Space Research, with an emphasis on Artificial Intelligence. I work on deep learning for precipitation and lightning nowcasting, teach at Mackenzie Presbyterian University, and build data pipelines for the AmazonFACE Program.',
  },

  description: {
    pt: 'Página acadêmica e profissional de Adriano P. Almeida: pesquisa em aprendizado profundo para nowcasting de chuva e descargas elétricas, publicações e disciplinas ministradas.',
    en: 'Academic and professional page of Adriano P. Almeida: deep learning research for precipitation and lightning nowcasting, publications, and courses taught.',
  },

  links: [
    { id: 'lattes', label: 'Lattes', url: 'https://lattes.cnpq.br/7223840348193655' },
    { id: 'orcid', label: 'ORCID', url: 'https://orcid.org/0000-0001-9605-9805' },
    { id: 'github', label: 'GitHub', url: 'https://github.com/AdrianoPereira' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/-adrianoalmeida/' },
  ],

  repo: 'https://github.com/AdrianoPereira/adrianopereira.github.io',
} as const;

/** O que ocupa meus dias hoje. */
export const now: { since?: string; where: L10n; role: L10n; text: L10n }[] = [
  {
    since: '2026',
    where: { pt: 'Universidade Presbiteriana Mackenzie', en: 'Mackenzie Presbyterian University' },
    role: { pt: 'Professor Assistente Doutor I', en: 'Assistant Professor' },
    text: {
      pt: 'Leciono na Faculdade de Computação e Informática (FCI), campus Alphaville, nos cursos de Ciência da Computação, Sistemas de Informação e Análise e Desenvolvimento de Sistemas.',
      en: 'I teach at the School of Computing and Informatics (FCI), Alphaville campus, in the Computer Science, Information Systems, and Systems Analysis and Development programs.',
    },
  },
  {
    since: '2025',
    where: { pt: 'Programa AmazonFACE', en: 'AmazonFACE Program' },
    role: { pt: 'Engenheiro de Dados', en: 'Data Engineer' },
    text: {
      pt: 'Planejo e desenvolvo os pipelines que processam e gerenciam os dados científicos do experimento.',
      en: 'I design and build the pipelines that process and manage the experiment’s scientific data.',
    },
  },
  {
    where: { pt: 'INPE · OMM · LNCC', en: 'INPE · WMO · LNCC' },
    role: { pt: 'Pesquisa e desenvolvimento', en: 'Research and development' },
    text: {
      pt: 'Colaboro com o INPE e a Organização Meteorológica Mundial (OMM), com apoio computacional do LNCC, em modelos de aprendizado profundo para eventos meteorológicos severos.',
      en: 'I collaborate with INPE and the World Meteorological Organization (WMO), with computing support from LNCC, on deep learning models for severe weather events.',
    },
  },
];

export const about: { paragraphs: L10n[]; aside: L10n; photoAlt: L10n; photoCaption: L10n } = {
  paragraphs: [
    {
      pt: 'Nasci em Itaituba, no Pará, e me formei em Computação em Boa Vista, Roraima, entre maratonas de programação e monitorias de algoritmos e banco de dados. Em 2019 fui para o INPE, em São José dos Campos, onde fiz o mestrado e o doutorado tentando responder a uma pergunta bem concreta: o que dá para saber sobre uma tempestade na próxima hora?',
      en: 'I was born in Itaituba, in the Brazilian state of Pará, and studied Computing in Boa Vista, Roraima, in between programming contests and tutoring in algorithms and databases. In 2019 I moved to INPE, in São José dos Campos, for a master’s and a PhD built around one very concrete question: what can we tell about a storm an hour ahead?',
    },
    {
      pt: 'A resposta passou por radares meteorológicos, dados de várias fontes e muitas horas de computação de alto desempenho. O mestrado usou redes neurais para prever descargas nuvem-solo a partir de dados de radar na Amazônia; o doutorado ampliou o problema para chuva e raios, integrando dados heterogêneos, avaliando os modelos em condições operacionais e estudando estratégias para que eles generalizem melhor.',
      en: 'The answer involved weather radars, data from many sources, and many hours of high-performance computing. My master’s used neural networks to forecast cloud-to-ground lightning from radar data in the Amazon; the PhD widened the problem to rain and lightning, integrating heterogeneous data, evaluating models under operational conditions, and studying strategies to make them generalize better.',
    },
    {
      pt: 'Fora da academia, trabalhei como engenheiro de machine learning e cientista de dados na indústria. Gosto de software bem construído tanto quanto de um bom resultado científico: tenho experiência com modelagem e desenvolvimento de sistemas, bancos de dados relacionais e não relacionais, engenharia de dados e treinamento de modelos em ambientes de computação de alto desempenho.',
      en: 'Outside academia, I have worked in industry as a machine learning engineer and data scientist. I care about well-built software as much as a good scientific result: my experience covers system design and development, relational and non-relational databases, data engineering, and training models in high-performance computing environments.',
    },
  ],
  aside: {
    pt: 'Longe do terminal: corrida, ficção científica e jogos de tabuleiro.',
    en: 'Away from the terminal: running, science fiction, and board games.',
  },
  photoAlt: {
    pt: 'Adriano sentado de braços cruzados, olhando para um tabuleiro de gamão sobre a mesa do laboratório.',
    en: 'Adriano sitting with arms crossed, looking down at a backgammon board on a lab desk.',
  },
  photoCaption: {
    pt: 'Avaliando o próximo lance.',
    en: 'Weighing the next move.',
  },
};
