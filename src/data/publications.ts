/**
 * Publicações. Para adicionar uma, copie um item e ajuste os campos.
 * - authors: use o nome exatamente como em `ME` para que ele seja destacado.
 * - url: opcional (DOI ou página do artigo). Com ele, o título vira link.
 * Títulos ficam no idioma original da publicação.
 */
export type PubType = 'journal' | 'chapter' | 'conference' | 'abstract';

export interface Publication {
  type: PubType;
  year: number;
  authors: string[];
  title: string;
  /** Idioma do título. Padrão: inglês. */
  lang?: 'pt' | 'en';
  venue: string;
  details?: string;
  url?: string;
}

export const ME = 'Almeida, A. P.';

export const publications: Publication[] = [
  // Periódicos
  {
    type: 'journal',
    year: 2026,
    authors: [ME, 'Barbosa, H. M. J.', 'Garcia, S. R.', 'Gagne, D. J.', 'Zhou, K.', 'Kubota, T.', 'Ushio, T.', 'Otsuka, S.', 'Pfreundschuh, S.', 'Calheiros, A. J. P.'],
    title: 'A Regional Benchmark for Deep Learning-Based Hourly Precipitation Nowcasting in Latin America',
    url: 'https://doi.org/10.1109/ACCESS.2026.3670767',
    venue: 'IEEE Access',
    details: 'v. 14, p. 38306–38331',
  },
  {
    type: 'journal',
    year: 2026,
    authors: [ME, 'Morales, C. A.', 'Leal Neto, H. B.', 'Cintineo, J.', 'Calheiros, A. J. P.'],
    title: 'Very Short-Term CG Lightning Probability Forecasting in the Amazon Basin Using Deep Learning Models',
    url: 'https://doi.org/10.1175/AIES-D-25-0008.1',
    venue: 'Artificial Intelligence for the Earth Systems',
    details: 'v. 5, p. 1–59',
  },
  {
    type: 'journal',
    year: 2025,
    authors: ['Cuadros, E. T.', ME, 'Carlesso, F.', 'Pareja-Quispe, D.', 'Guarnieri, F. L.', 'Dal Lago, A.', 'Gargaglioni, S. R.', 'Vieira, L. E. A.'],
    title: 'Assessment of Daytime Sky Quality and Atmospheric Refractive Index (Cₙ²) Analysis at Pico dos Dias Observatory',
    url: 'https://doi.org/10.3847/1538-4365/ae0a2a',
    venue: 'The Astrophysical Journal Supplement Series',
    details: 'v. 281, p. 24',
  },
  {
    type: 'journal',
    year: 2025,
    authors: ['Vásquez P., I. L.', 'Zeri, M.', 'Sánchez P., C. A.', ME, 'Pareja-Quispe, D.', 'Rejas Ayuga, J. G.', 'Calheiros, A. J. P.'],
    title: 'Integration of Soil Moisture and Meteorological Data Using Deep Learning for Flash Drought Detection in Northeastern Brazil',
    url: 'https://doi.org/10.1007/s41748-025-00929-z',
    venue: 'Earth Systems and Environment',
    details: 'v. 9, p. 1–22',
  },
  {
    type: 'journal',
    year: 2025,
    authors: ['de Sousa Afonso, J. M.', 'Pareja-Quispe, D.', 'Aparco-Lara, J.', 'Ihadua, I. M. T. J.', ME, 'Pedra, G. U.', 'Gaspar, A. M. L.', 'da Silva Caetano, M.', 'Lins, M. C. C.', 'Segunda, E. C. T.', 'Vasco, N. A. A.'],
    title: 'Regionalization of Precipitation and Identification of the Onset and Cessation of the Rainy Season in Angola Using Satellite-Based Precipitation Estimates',
    url: 'https://doi.org/10.1007/s41748-025-00872-z',
    venue: 'Earth Systems and Environment',
    details: 'v. 9, p. 1–25',
  },
  {
    type: 'journal',
    year: 2022,
    authors: ['Leal, H. B.', 'Calheiros, A. J. P.', 'Barbosa, H. M. J.', ME, 'Sanchez, A.', 'Vila, D. A.', 'Garcia, S. R.', 'Macau, E. E. N.'],
    title: 'Impact of Multi-Thresholds and Vector Correction for Tracking Precipitating Systems over the Amazon Basin',
    url: 'https://doi.org/10.3390/rs14215408',
    venue: 'Remote Sensing',
    details: 'v. 14, p. 5408',
  },

  // Capítulos de livros
  {
    type: 'chapter',
    year: 2020,
    authors: ['Pereira, F. D.', 'Toda, A.', 'Oliveira, E. H. T.', 'Cristea, A. I.', 'Isotani, S.', 'Laranjeira, D.', ME, 'Mendonça, J.'],
    title: 'Can We Use Gamification to Predict Students’ Performance? A Case Study Supported by an Online Judge',
    url: 'https://doi.org/10.1007/978-3-030-49663-0_30',
    venue: 'Lecture Notes in Computer Science',
    details: 'Springer, p. 259–269',
  },
  {
    type: 'chapter',
    year: 2020,
    authors: ['Muralikrishna, A.', 'Vieira, L. E. A.', 'Santos, R. D. C.', ME],
    title: 'Total Solar Irradiance Forecasting with Keras Recurrent Neural Networks',
    url: 'https://doi.org/10.1007/978-3-030-58814-4_18',
    venue: 'Lecture Notes in Computer Science',
    details: 'Springer, v. 12253, p. 255–269',
  },

  // Trabalhos completos em anais
  {
    type: 'conference',
    year: 2025,
    authors: [ME, 'Calheiros, A. J. P.', 'Peña, C. A. S.'],
    title: 'A Comparative Study of Deep Learning Models for Nowcasting Precipitation over South America',
    url: 'https://doi.org/10.29327/1453544.1270192',
    venue: 'XXVIII Encontro Nacional de Modelagem Computacional (ENMC)',
  },
  {
    type: 'conference',
    year: 2020,
    authors: [ME, 'Calheiros, A.', 'Albrecht, R.', 'Machado, L.', 'Santos, R.', 'Leal Neto, H. B.', 'Souza, F.'],
    title: 'A distribuição espacial das descargas elétricas na região central da Bacia Amazônica e o uso da árvore de decisão em dados de radar meteorológico para sua classificação',
    url: 'https://doi.org/10.5753/wcama.2020.11023',
    lang: 'pt',
    venue: 'Workshop de Computação Aplicada à Gestão do Meio Ambiente e Recursos Naturais (WCAMA)',
    details: 'SBC, p. 91',
  },
  {
    type: 'conference',
    year: 2020,
    authors: ['Leal Neto, H. B.', 'Calheiros, A. J.', 'Santos, R.', 'Quiles, M.', 'Muralikrishna, A.', ME, 'Souza, F.'],
    title: 'Aplicação de Redes Neurais Recorrentes em séries temporais de estações meteorológicas para imputação de dados: uma abordagem sobre micro-estações meteorológicas na região Oeste do Pará',
    url: 'https://doi.org/10.5753/wcama.2020.11031',
    lang: 'pt',
    venue: 'Workshop de Computação Aplicada à Gestão do Meio Ambiente e Recursos Naturais (WCAMA)',
    details: 'SBC, p. 171',
  },
  {
    type: 'conference',
    year: 2020,
    authors: ['Souza, F.', 'Bertoti, G.', 'Santos, R.', 'Muralikrishna, A.', 'Carlos, F.', ME, 'Leal Neto, H. B.'],
    title: 'PlantAI: Aplicativo de classificação e localização de plantas em risco de extinção na Mata Atlântica',
    url: 'https://doi.org/10.5753/wcama.2020.11014',
    lang: 'pt',
    venue: 'Workshop de Computação Aplicada à Gestão do Meio Ambiente e Recursos Naturais (WCAMA)',
    details: 'SBC, p. 1',
  },
  {
    type: 'conference',
    year: 2020,
    authors: [ME, 'Calheiros, A. J. P.', 'Muralikrishna, A.', 'Souza, F. C.', 'Leal Neto, H. B.'],
    title: 'Um Modelo Baseado em Redes Neurais Recorrentes para Previsão da Densidade de Descargas Elétricas na Região Sul do Brasil',
    lang: 'pt',
    venue: 'XXIII Encontro Nacional de Modelagem Computacional (ENMC)',
    details: 'Palmas, TO, p. 372–380',
  },

  // Resumos expandidos
  {
    type: 'abstract',
    year: 2022,
    authors: ['Muralikrishna, A.', 'Vieira, L. E. A.', 'Santos, R.', ME],
    title: 'A Solar Spectral Irradiance Prediction Workflow Using a Recurrent Neural Network in a Reproducible and Replicable Approach',
    venue: '30th Astronomical Data Analysis Software and Systems (ADASS)',
    details: 'ASP Conference Series, v. 532, p. 243',
  },
  {
    type: 'abstract',
    year: 2020,
    authors: ['Leal Neto, H. B.', ME, 'Calheiros, A. J. P.'],
    title: 'As dificuldades no rastreio de tempestades com uso de refletividade radar a partir de técnicas de geoprocessamento: Um estudo de caso sobre a região Amazônica',
    lang: 'pt',
    venue: 'XXI Brazilian Symposium on Geoinformatics (GEOINFO)',
    details: 'São José dos Campos, SP, p. 252–257',
  },
];
