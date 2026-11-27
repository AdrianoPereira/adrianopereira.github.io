import type { L10n } from '../i18n';

export interface Degree {
  period: string;
  degree: L10n;
  institution: L10n;
  place: string;
  workKind: 'thesis' | 'dissertation' | 'capstone';
  work: string; // título no idioma original
  workLang: 'pt' | 'en';
  advisor: string;
  scholarship?: string;
}

export const education: Degree[] = [
  {
    period: '2021–2026',
    degree: { pt: 'Doutorado em Computação Aplicada', en: 'PhD in Applied Computing' },
    institution: {
      pt: 'Instituto Nacional de Pesquisas Espaciais (INPE)',
      en: 'National Institute for Space Research (INPE)',
    },
    place: 'São José dos Campos, SP',
    workKind: 'thesis',
    workLang: 'en',
    work: 'Deep Learning Models for Lightning and Precipitation Nowcasting: Heterogeneous Data Integration, Operational Evaluation, and Generalization Strategies',
    advisor: 'Alan James Peixoto Calheiros',
    scholarship: 'CNPq',
  },
  {
    period: '2019–2021',
    degree: { pt: 'Mestrado em Computação Aplicada', en: 'MSc in Applied Computing' },
    institution: {
      pt: 'Instituto Nacional de Pesquisas Espaciais (INPE)',
      en: 'National Institute for Space Research (INPE)',
    },
    place: 'São José dos Campos, SP',
    workKind: 'dissertation',
    workLang: 'pt',
    work: 'Uso de redes neurais para previsão de descargas elétricas nuvem-solo a partir de dados de radar: um estudo de caso na Amazônia',
    advisor: 'Alan James Peixoto Calheiros',
    scholarship: 'CAPES',
  },
  {
    period: '2014–2018',
    degree: { pt: 'Graduação em Computação', en: 'BSc in Computing' },
    institution: {
      pt: 'Centro Universitário Estácio da Amazônia',
      en: 'Centro Universitário Estácio da Amazônia',
    },
    place: 'Boa Vista, RR',
    workKind: 'capstone',
    workLang: 'pt',
    work: 'Aplicando a técnica de fatoração de matriz para recomendação de filmes e o uso de métricas para mensurar a acurácia das predições das notas',
    advisor: 'Jonas Henrique Mendonça',
  },
];

export interface Job {
  period: string;
  current?: boolean;
  role: L10n;
  org: L10n | string;
  note?: L10n;
}

export const experience: Job[] = [
  {
    period: '2026–',
    current: true,
    role: { pt: 'Professor Assistente Doutor I', en: 'Assistant Professor (Professor Assistente Doutor I)' },
    org: { pt: 'Universidade Presbiteriana Mackenzie', en: 'Mackenzie Presbyterian University' },
    note: {
      pt: 'Faculdade de Computação e Informática, campus Alphaville.',
      en: 'School of Computing and Informatics, Alphaville campus.',
    },
  },
  {
    period: '2025–',
    current: true,
    role: { pt: 'Engenheiro de Dados', en: 'Data Engineer' },
    org: 'AmazonFACE',
    note: {
      pt: 'Pipelines de processamento e gestão dos dados científicos do programa.',
      en: 'Pipelines for processing and managing the program’s scientific data.',
    },
  },
  {
    period: '2022–2024',
    role: { pt: 'Engenheiro de Machine Learning', en: 'Machine Learning Engineer' },
    org: '2RP Net',
  },
  {
    period: '2022',
    role: { pt: 'Cientista de Dados', en: 'Data Scientist' },
    org: 'Climatempo',
  },
  {
    period: '2019–2026',
    role: { pt: 'Pesquisador bolsista (mestrado e doutorado)', en: 'Graduate research fellow (MSc and PhD)' },
    org: 'INPE',
    note: {
      pt: 'Bolsas CAPES e CNPq.',
      en: 'CAPES and CNPq scholarships.',
    },
  },
  {
    period: '2017–2019',
    role: { pt: 'Desenvolvedor Fullstack', en: 'Fullstack Developer' },
    org: {
      pt: 'Defensoria Pública do Estado de Roraima',
      en: 'Roraima State Public Defender’s Office',
    },
  },
];
