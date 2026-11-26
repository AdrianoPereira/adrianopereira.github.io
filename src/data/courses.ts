import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type CourseEntry = CollectionEntry<'teaching'>;

export interface Course {
  slug: string;
  entry: CourseEntry;
  /** false quando a página em inglês está usando o texto em português */
  translated: boolean;
}

const split = (id: string) => {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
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
      return { slug, entry: lang === 'en' && enEntry ? enEntry : ptEntry, translated };
    })
    .sort(
      (a, b) =>
        b.entry.data.term.localeCompare(a.entry.data.term) ||
        b.entry.data.order - a.entry.data.order ||
        a.entry.data.title.localeCompare(b.entry.data.title),
    );
}
