import { getCollection, type CollectionEntry } from 'astro:content';
import { htmlLang, type Lang } from '../i18n';

export type PostEntry = CollectionEntry<'blog'>;

export interface Post {
  slug: string;
  entry: PostEntry;
  /** false quando a página em inglês está usando o texto em português */
  translated: boolean;
}

const split = (id: string) => {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
};

/** Posts visíveis no idioma pedido, do mais recente para o mais antigo. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => !(import.meta.env.PROD && data.draft));
  const pt = new Map<string, PostEntry>();
  const en = new Map<string, PostEntry>();
  for (const entry of all) {
    const { lang: l, slug } = split(entry.id);
    (l === 'en' ? en : pt).set(slug, entry);
  }
  // O português é a fonte: um post só existe se tiver o arquivo em pt/.
  return [...pt.entries()]
    .map(([slug, ptEntry]) => {
      const enEntry = en.get(slug);
      const translated = lang === 'pt' || Boolean(enEntry);
      return { slug, entry: lang === 'en' && enEntry ? enEntry : ptEntry, translated };
    })
    .sort((a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime());
}

export const postDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(htmlLang[lang], { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
