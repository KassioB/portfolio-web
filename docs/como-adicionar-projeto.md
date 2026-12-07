# Como adicionar conteúdo

Tudo o que aparece no site fica em `/content`. Nenhum componente precisa ser alterado.
Depois de qualquer mudança, rode `npm run build`: se algo estiver errado, o build para e diz o que corrigir.

## Projeto

1. Abra `content/projects.ts` e copie o bloco **TEMPLATE** que está comentado no fim da lista.
2. Cole antes do comentário, apague as barras `/*` `*/` e preencha os campos:
   - `slug`: minúsculas e hífens (ex.: `meu-projeto`). Precisa ser único.
   - `summary`: uma linha, até 140 caracteres.
   - `category`: `"web"`, `"mobile"`, `"jogo"` ou `"sistema"`.
   - `status`: `"published"` (precisa de `links.demo` ou `links.repo`) ou `"coming-soon"` (sem links).
   - `order`: posição na lista (menor aparece primeiro; publicados sempre vêm antes de "em breve").
   - `links.repo`: só se o repositório for **público**.
   - Campos opcionais que não usar podem ser apagados: eles simplesmente não aparecem.
3. Salve a capa em `public/projects/<slug>.webp` (proporção 16:10, por exemplo 1600 × 1000)
   e use `cover: "/projects/<slug>.webp"`. Sem capa, o card usa uma capa gerada em CSS.
4. Quer uma página de estudo de caso? Preencha `details` (problema, solução, decisões e aprendizados).
   A página `/projetos/<slug>` e o link "Estudo de caso" no card aparecem sozinhos.
5. Rode `npm run build`, confira com `npm run dev` e faça o push. A Vercel publica sozinha.

Para transformar um projeto "em breve" em publicado, troque `status` para `"published"`, adicione `links` e, se tiver, a capa.

## Experiência ou formação

Em `content/experience.ts`, adicione um item na posição desejada (a lista segue a ordem do arquivo, mais recente primeiro):

```ts
{
  kind: "work",                 // "work" ou "education"
  title: "Cargo",
  organization: "Empresa",
  start: "2026",                // opcional, texto livre ("03/2026")
  end: "2027",                  // opcional; não use junto com current
  current: true,                // opcional: mostra o selo "Atual"
  bullets: ["O que você fez."], // opcional
},
```

## Habilidade

Em `content/skills.ts`, adicione `{ name: "Nome", icon: siNome }` no grupo certo e importe o ícone no topo do arquivo.
O nome do ícone é `si` + o slug do [simple-icons](https://simpleicons.org) (ex.: `siVuedotjs`).
Se o ícone não existir lá, salve um SVG em `public/skills/nome.svg` e use `iconSrc: "/skills/nome.svg"`.

Para criar um grupo novo, adicione `{ title: "Nome do grupo", skills: [...] }` à lista.

## Outros ajustes rápidos (`content/site.ts`)

- **Currículo:** salve o PDF em `public/` (ex.: `public/curriculo.pdf`) e use `resumeUrl: "/curriculo.pdf"`.
  O botão "Baixar currículo" aparece sozinho.
- **Desligar uma seção:** mude o valor em `sections` para `false`. O menu e a numeração acompanham.
- **Cards "Novo projeto em breve":** ajuste `projectsSection.emptySlots` (0 desliga).
- **Selo de disponibilidade:** `availability.show` e `availability.label`.
