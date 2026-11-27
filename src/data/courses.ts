import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type CourseEntry = CollectionEntry<'teaching'>;
export type CourseStatus = 'upcoming' | 'ongoing' | 'finished';

/** Uma oferta da disciplina em um período (semestre). */
export interface Offering {
  /** Como está no arquivo: "2026.2" */
  term: string;
  /** Para exibir: "2026/2" */
  label: string;
  /** Para o endereço: "2026-2" */
  termSlug: string;
  entry: CourseEntry;
  status: CourseStatus;
  /** false quando a página em inglês está usando o texto em português */
  translated: boolean;
}

/** Uma disciplina, com todas as suas ofertas (da mais recente para a mais antiga). */
export interface Course {
  slug: string;
  offerings: Offering[];
  /** Oferta em destaque: a que está em andamento; senão a próxima; senão a mais recente. */
  current: Offering;
}

/**
 * Situação da oferta a partir do semestre ("2026.2"), na data em que o site é gerado.
 * 1º semestre: fevereiro a meados de julho. 2º semestre: agosto a dezembro.
 * O campo `status` do arquivo, quando presente, tem prioridade.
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

/** id do arquivo: "<idioma>/<disciplina>/<arquivo>" */
const split = (id: string) => {
  const [lang, slug] = id.split('/');
  return { lang: lang as Lang, slug };
};

/** Disciplinas visíveis no idioma pedido; as com oferta mais recente vêm primeiro. */
export async function getCourses(lang: Lang): Promise<Course[]> {
  const all = await getCollection('teaching', ({ data }) => !(import.meta.env.PROD && data.draft));
  // disciplina → período → arquivo, separado por idioma
  const pt = new Map<string, Map<string, CourseEntry>>();
  const en = new Map<string, Map<string, CourseEntry>>();
  for (const entry of all) {
    const { lang: l, slug } = split(entry.id);
    if (!slug) continue;
    const byCourse = l === 'en' ? en : pt;
    if (!byCourse.has(slug)) byCourse.set(slug, new Map());
    byCourse.get(slug)!.set(entry.data.term, entry);
  }

  // O português é a fonte: uma oferta só existe se tiver o arquivo em pt/.
  return [...pt.entries()]
    .map(([slug, terms]) => {
      const offerings = [...terms.entries()]
        .map(([term, ptEntry]): Offering => {
          const enEntry = en.get(slug)?.get(term);
          return {
            term,
            label: term.replace('.', '/'),
            termSlug: term.replace(/[^0-9a-z]+/gi, '-'),
            entry: lang === 'en' && enEntry ? enEntry : ptEntry,
            status: statusOf(ptEntry),
            translated: lang === 'pt' || Boolean(enEntry),
          };
        })
        .sort((a, b) => b.term.localeCompare(a.term));
      const current =
        offerings.find((o) => o.status === 'ongoing') ??
        offerings.filter((o) => o.status === 'upcoming').at(-1) ??
        offerings[0];
      return { slug, offerings, current };
    })
    .sort(
      (a, b) =>
        b.offerings[0].term.localeCompare(a.offerings[0].term) ||
        b.current.entry.data.order - a.current.entry.data.order ||
        a.current.entry.data.title.localeCompare(b.current.entry.data.title),
    );
}

/** Uma página por oferta de cada disciplina. */
export async function getOfferingPaths(lang: Lang) {
  return (await getCourses(lang)).flatMap((course) =>
    course.offerings.map((offering) => ({
      params: { slug: course.slug, term: offering.termSlug },
      props: { course, offering },
    })),
  );
}
