import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type CourseEntry = CollectionEntry<'teaching'>;

export type CourseStatus = 'upcoming' | 'ongoing' | 'finished';

export interface Course {
  slug: string;
  entry: CourseEntry;
  status: CourseStatus;
  /** false quando a página em inglês está usando o texto em português */
  translated: boolean;
}

const split = (id: string) => {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
};

/**
 * Situação da disciplina a partir do semestre ("2026.2"), na data em que o site é gerado.
 * 1º semestre: fevereiro a meados de julho. 2º semestre: agosto a dezembro.
 * O campo `status` do arquivo da disciplina, quando presente, tem prioridade.
 */
const statusOf = (entry: CourseEntry): CourseStatus => {
  if (entry.data.status) return entry.data.status;
  const match = /^(\d{4})\.([12])$/.exec(entry.data.term);
  if (!match) return 'ongoing';
  const year = Number(match[1]);
  const [start, end] =
    match[2] === '1'
      ? [new Date(year, 1, 1), new Date(year, 6, 15, 23, 59)]
      : [new Date(year, 7, 1), new Date(year, 11, 31, 23, 59)];
  const now = new Date();
  return now < start ? 'upcoming' : now > end ? 'finished' : 'ongoing';
};

/** Disciplinas visíveis no idioma pedido, da mais recente para a mais antiga. */
export async function getCourses(lang: Lang): Promise<Course[]> {
  const all = await getCollection('teaching', ({ data }) => !(import.meta.env.PROD && data.draft));
  const pt = new Map<string, CourseEntry>();
  const en = new Map<string, CourseEntry>();
  for (const entry of all) {
    const { lang: l, slug } = split(entry.id);
    (l === 'en' ? en : pt).set(slug, entry);
  }
  // O português é a fonte: uma disciplina só existe se tiver o arquivo em pt/.
  return [...pt.entries()]
    .map(([slug, ptEntry]) => {
      const enEntry = en.get(slug);
      const translated = lang === 'pt' || Boolean(enEntry);
      const entry = lang === 'en' && enEntry ? enEntry : ptEntry;
      return { slug, entry, status: statusOf(ptEntry), translated };
    })
    .sort(
      (a, b) =>
        b.entry.data.term.localeCompare(a.entry.data.term) ||
        b.entry.data.order - a.entry.data.order ||
        a.entry.data.title.localeCompare(b.entry.data.title),
    );
}
