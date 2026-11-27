import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Disciplinas. Uma pasta por disciplina e, dentro dela, um arquivo Markdown por período:
 *   src/content/teaching/pt/<disciplina>/<período>.md   (obrigatório), ex.: pt/arquitetura-de-software/2026-2.md
 *   src/content/teaching/en/<disciplina>/<período>.md   (opcional; sem ele, a página em inglês mostra o texto em português)
 * O período vem do campo `term`; o nome do arquivo é só organização.
 * Arquivos que começam com "_" são ignorados.
 */
const teaching = defineCollection({
  loader: glob({ pattern: '{pt,en}/*/[^_]*.md', base: './src/content/teaching' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    institution: z.string(),
    program: z.string().optional(), // curso(s) em que a disciplina é oferecida
    term: z.string(), // ex.: "2026.2"
    code: z.string().optional(), // código da disciplina
    // Situação. Se omitida, é calculada a partir do semestre (`term`) na data em que o site é gerado.
    status: z.enum(['upcoming', 'ongoing', 'finished']).optional(),
    order: z.number().default(0), // desempate dentro do mesmo semestre (maior primeiro)
    draft: z.boolean().default(false), // rascunhos só aparecem em `npm run dev`
    topics: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

/**
 * Blog. Um arquivo Markdown por post e por idioma, com a mesma regra das disciplinas:
 *   src/content/blog/pt/<slug>.md   (obrigatório)
 *   src/content/blog/en/<slug>.md   (opcional)
 */
const blog = defineCollection({
  loader: glob({ pattern: '{pt,en}/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(), // ex.: 2026-11-27
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false), // rascunhos só aparecem em `npm run dev`
  }),
});

export const collections = { teaching, blog };
