import type { L10n } from '../i18n';

export const interests: L10n[] = [
  { pt: 'Nowcasting de precipitação', en: 'Precipitation nowcasting' },
  { pt: 'Nowcasting de descargas elétricas', en: 'Lightning nowcasting' },
  { pt: 'Inteligência artificial', en: 'Artificial intelligence' },
  { pt: 'Aprendizado profundo', en: 'Deep learning' },
  { pt: 'Visão computacional', en: 'Computer vision' },
  { pt: 'Engenharia e ciência de dados', en: 'Data engineering and data science' },
  { pt: 'Arquitetura e engenharia de software', en: 'Software architecture and engineering' },
  { pt: 'Benchmarks reprodutíveis', en: 'Reproducible benchmarks' },
  {
    pt: 'Computação aplicada às ciências atmosféricas, espaciais e ambientais',
    en: 'Computing applied to atmospheric, space, and environmental sciences',
  },
];

export interface Project {
  title: L10n;
  period: string;
  ongoing: boolean;
  summary: L10n;
  lead: string;
  funding?: string;
}

export const projects: Project[] = [
  {
    title: {
      pt: 'Previsão imediata de sistemas precipitantes baseada em inteligência artificial e nas características do seu ciclo de vida',
      en: 'AI-based nowcasting of precipitating systems using their life-cycle characteristics',
    },
    period: '2025–',
    ongoing: true,
    summary: {
      pt: 'Usa um conjunto de dados de 20 anos de rastreamento de precipitação para desenvolver algoritmos de nowcasting (até 6 horas) com aprendizado de máquina, com foco na Bacia Amazônica. Baseia-se no aprimoramento do pyForTraCC, versão atualizada do algoritmo ForTraCC do INPE, e está alinhado às iniciativas da OMM de IA para nowcasting em sistemas de alerta antecipado.',
      en: 'Uses a 20-year precipitation tracking dataset to develop machine learning nowcasting algorithms (up to 6 hours ahead), focused on the Amazon Basin. It builds on pyForTraCC, an updated version of INPE’s ForTraCC algorithm, and is aligned with WMO initiatives on AI for nowcasting in early warning systems.',
    },
    lead: 'Alan J. P. Calheiros',
    funding: 'CNPq',
  },
  {
    title: {
      pt: 'IDeepS: classificação de imagens e dados via redes neurais profundas para múltiplos domínios',
      en: 'IDeepS: image and data classification via deep neural networks for multiple domains',
    },
    period: '2024–',
    ongoing: true,
    summary: {
      pt: 'Investiga quais modelos de redes neurais profundas funcionam melhor em sensoriamento remoto, astrofísica e saúde, em tarefas de classificação e segmentação. Reúne INPE, IEAv, UNIFESP, UFSCar e UNESP, com recursos do supercomputador SDumont (LNCC).',
      en: 'Investigates which deep neural network models work best for remote sensing, astrophysics, and health, across classification and segmentation tasks. It brings together INPE, IEAv, UNIFESP, UFSCar, and UNESP, running on the SDumont supercomputer (LNCC).',
    },
    lead: 'Valdivino A. de Santiago Júnior',
  },
  {
    title: {
      pt: 'WETS: Weather Translator System 2.0',
      en: 'WETS: Weather Translator System 2.0',
    },
    period: '2022',
    ongoing: false,
    summary: {
      pt: 'Aplicação de apoio à decisão que antecipa a alocação de equipes a partir de uma categorização do risco meteorológico, para as distribuidoras do Grupo CPFL.',
      en: 'A decision-support application that anticipates crew allocation from a categorization of weather risk, built for the distribution companies of the CPFL Group.',
    },
    lead: 'Gilca Palma',
  },
];

export const reviewing: { journal: string; since: string }[] = [
  { journal: 'npj Climate and Atmospheric Science', since: '2026' },
  { journal: 'IEEE Access', since: '2026' },
  { journal: 'Weather, Climate, and Society', since: '2025' },
  { journal: 'Earth Systems and Environment', since: '2025' },
  { journal: 'Revista Brasileira de Meteorologia', since: '2024' },
];
