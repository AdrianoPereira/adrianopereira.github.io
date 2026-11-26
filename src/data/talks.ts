import type { L10n } from '../i18n';

/**
 * Palestras, seminários e apresentações.
 * Para adicionar uma, copie um item e ajuste os campos. A lista é ordenada
 * pela data, da mais recente para a mais antiga.
 * - date: AAAA-MM-DD (use o dia 01 se não souber o dia exato).
 * - title: no idioma em que foi apresentada, ou { pt, en } se quiser traduzir.
 * - links: todos opcionais (slides, vídeo, página do evento).
 * - draft: rascunhos só aparecem em `npm run dev`.
 * Enquanto não houver palestras publicadas, a seção não aparece no site.
 */
export interface Talk {
  date: string;
  title: L10n | string;
  kind: L10n;
  event: string;
  place?: string;
  slides?: string;
  video?: string;
  page?: string;
  draft?: boolean;
}

export const kinds = {
  talk: { pt: 'Palestra', en: 'Talk' },
  invited: { pt: 'Palestra convidada', en: 'Invited talk' },
  seminar: { pt: 'Seminário', en: 'Seminar' },
  paper: { pt: 'Apresentação de trabalho', en: 'Paper presentation' },
  panel: { pt: 'Mesa-redonda', en: 'Panel' },
  workshop: { pt: 'Oficina', en: 'Workshop' },
} satisfies Record<string, L10n>;

const all: Talk[] = [
  // Exemplo. Substitua pelos dados reais e remova `draft: true` para publicar.
  {
    date: '2026-01-01',
    title: { pt: 'Título da palestra', en: 'Talk title' },
    kind: kinds.talk,
    event: 'Nome do evento',
    place: 'Cidade, UF',
    slides: 'https://example.com/slides.pdf',
    video: 'https://example.com/video',
    draft: true,
  },
];

/** Palestras visíveis, da mais recente para a mais antiga. */
export const talks: Talk[] = all
  .filter((talk) => !(import.meta.env.PROD && talk.draft))
  .sort((a, b) => b.date.localeCompare(a.date));
