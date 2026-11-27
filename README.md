# adrianopereira.github.io

Página acadêmica e profissional de Adriano P. Almeida, em português e inglês.
No ar em <https://adrianopereira.github.io>.

Feita com [Astro](https://astro.build): HTML estático, sem framework no navegador.

## Rodando localmente

Requer Node.js 22 ou mais recente.

```bash
npm install
npm run dev       # http://localhost:4321, com recarga automática
npm run check     # verificação de tipos
npm run build     # gera o site em dist/
npm run preview   # serve o build final
```

## Onde fica cada coisa

| O quê                                   | Arquivo                          |
| --------------------------------------- | -------------------------------- |
| Nome, bio, links, "Agora", texto Sobre  | `src/data/profile.ts`            |
| Temas, projetos, revisão de periódicos  | `src/data/research.ts`           |
| Publicações                             | `src/data/publications.ts`       |
| Formação e atuação profissional         | `src/data/path.ts`               |
| Cursos de extensão e minicursos         | `src/data/workshops.ts`          |
| Palestras e apresentações               | `src/data/talks.ts`              |
| Disciplinas (uma página para cada)      | `src/content/teaching/`          |
| Posts do blog (uma página para cada)    | `src/content/blog/`              |
| Rótulos da interface (menu, botões)     | `src/i18n/index.ts`              |
| Cores, tipografia e layout              | `src/styles/global.css`          |

Todo texto tem as duas versões lado a lado, no formato `{ pt: '...', en: '...' }`.
Títulos de publicações ficam no idioma original.

## Adicionando uma disciplina ou um novo período

Cada disciplina é uma pasta, e cada período (semestre) em que ela é ministrada é um arquivo:

```
src/content/teaching/pt/arquitetura-de-software/2026-2.md
src/content/teaching/pt/arquitetura-de-software/2027-1.md
```

- **Nova disciplina:** crie a pasta `src/content/teaching/pt/<nome-da-disciplina>/` e copie
  para dentro dela o modelo `src/content/teaching/pt/_modelo-disciplina.md`, com o nome do
  período (ex.: `2027-1.md`). O nome da pasta vira o endereço: `/ensino/<nome-da-disciplina>/`.
- **Novo período de uma disciplina existente:** copie o arquivo do período anterior na mesma
  pasta, renomeie (ex.: `2027-1.md`) e troque o campo `term` (ex.: `term: "2027.1"`).
  Depois ajuste o que mudou: plano de aulas, avaliação, materiais.
- Remova a linha `draft: true`, se houver, para publicar. Rascunhos só aparecem em `npm run dev`.
- Opcional: crie o mesmo arquivo em `src/content/teaching/en/...` com a versão em inglês.
  Sem ela, a página em inglês mostra o texto em português com um aviso.

Na página inicial há um cartão por disciplina, em carrossel. A página da disciplina
(`/ensino/<disciplina>/`) abre no período em andamento (ou no mais recente) e traz os botões
para navegar entre os períodos; cada período também tem endereço próprio
(`/ensino/<disciplina>/2026-2/`).

A situação (**em breve**, **em andamento** ou **concluída**) é calculada a partir do campo
`term` (`2026.2` = agosto a dezembro; `2026.1` = fevereiro a meados de julho) na data em que
o site é gerado, então muda no primeiro deploy depois da virada do semestre. Para fixar
manualmente, adicione ao cabeçalho `status: upcoming`, `status: ongoing` ou `status: finished`.

## Adicionando uma palestra

Acrescente um item em `src/data/talks.ts` (data, título, tipo, evento, local e, se houver,
links para slides, vídeo e página do evento). A seção Palestras e o item do menu aparecem
automaticamente quando existe ao menos uma palestra publicada; o exemplo que vem no arquivo
está marcado com `draft: true` e só aparece em `npm run dev`.

## Adicionando um post no blog

1. Copie `src/content/blog/pt/exemplo-post.md` para um novo arquivo na mesma pasta.
   O nome do arquivo vira o endereço: `meu-post.md` → `/blog/meu-post/`.
2. Preencha o cabeçalho (título, resumo, data, tags) e escreva o texto em Markdown.
3. Remova a linha `draft: true` para publicar. Rascunhos só aparecem em `npm run dev`.
4. Opcional: crie `src/content/blog/en/<mesmo-nome>.md` com a versão em inglês.
   Sem ela, a página em inglês mostra o texto em português com um aviso.

A seção Blog da página inicial (com os três posts mais recentes) e o item do menu aparecem
quando existe ao menos um post publicado. A lista completa fica em `/blog/`.

## Currículo em PDF

O currículo (português e inglês) é montado a partir dos mesmos dados do site, na página
`src/components/Cv.astro` (visível em `/cv/` e `/en/cv/`). Os PDFs que o site oferece para
download ficam em `public/cv/` e **não se atualizam sozinhos**: depois de mudar publicações,
formação, experiência ou disciplinas, rode

```
npm run cv
```

e faça o commit dos dois PDFs. O comando compila o site e usa o Chrome (ou Edge/Chromium)
instalado para gerar os arquivos; se ele não for encontrado, defina `CHROME_PATH`.

## Adicionando uma publicação

Acrescente um item em `src/data/publications.ts`. Se informar `url` (por exemplo, o DOI),
o título vira link. Os contadores dos filtros se atualizam sozinhos.

## Publicação

O deploy é automático: todo push na `master` dispara `.github/workflows/deploy.yml`, que
verifica os tipos, gera o site e publica no GitHub Pages. Pull requests passam pelo
`.github/workflows/ci.yml`, que faz as mesmas verificações sem publicar.

Configuração necessária uma única vez no GitHub:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.
