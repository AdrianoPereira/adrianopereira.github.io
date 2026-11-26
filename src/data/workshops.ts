import type { L10n } from '../i18n';

/**
 * Cursos de extensão e minicursos já ministrados (lista simples).
 * Disciplinas com página própria ficam em src/content/teaching/.
 */
export interface Workshop {
  title: L10n;
  years: string;
  with?: string[];
}

export const workshops: Workshop[] = [
  {
    title: { pt: 'Introdução à Data Science e Machine Learning', en: 'Introduction to Data Science and Machine Learning' },
    years: '2020',
    with: ['F. C. Souza', 'F. M. Carlos'],
  },
  {
    title: { pt: 'Introdução à Análise de Dados Espaciais', en: 'Introduction to Spatial Data Analysis' },
    years: '2019',
    with: ['F. C. Souza', 'F. M. Carlos', 'H. B. Leal Neto'],
  },
  {
    title: { pt: 'Introdução à Programação', en: 'Introduction to Programming' },
    years: '2018',
    with: ['A. A. C. Freire', 'J. H. Mendonça'],
  },
  {
    title: { pt: 'Introdução à Programação Competitiva com Python', en: 'Introduction to Competitive Programming with Python' },
    years: '2018',
    with: ['A. A. C. Freire'],
  },
  {
    title: { pt: 'Introdução à Programação com Python', en: 'Introduction to Programming with Python' },
    years: '2017, 2018',
    with: ['A. A. C. Freire'],
  },
  {
    title: { pt: 'Iniciação à Programação Competitiva com Python', en: 'Getting Started with Competitive Programming in Python' },
    years: '2017',
  },
  {
    title: { pt: 'Informática Aplicada', en: 'Applied Informatics' },
    years: '2016',
    with: ['A. A. C. Freire'],
  },
];
