# Portfólio · Kássio Bezerra da Cunha

[![CI](https://github.com/KassioB/portfolio-web/actions/workflows/ci.yml/badge.svg)](https://github.com/KassioB/portfolio-web/actions/workflows/ci.yml)

Site pessoal de portfólio, feito para recrutadores e para quem quer conhecer meus projetos.
Mostra quem eu sou, os projetos publicados e os que estão a caminho, as tecnologias que uso,
experiência e formação, e um formulário de contato que envia e-mail.

**No ar:** https://portfolio-web-kassiob.vercel.app

Todo o conteúdo fica em [`/content`](content). Adicionar um projeto, uma experiência ou uma habilidade
é editar um arquivo de dados, sem tocar em componentes (veja [docs/como-adicionar-projeto.md](docs/como-adicionar-projeto.md)).

## Prints

> adicionar print: página inicial no desktop (1280 px)

> adicionar print: seção de projetos com o filtro por categoria

> adicionar print: página inicial no celular (375 px)

## Stack

- **Next.js 16** (App Router) e **React 19**, com TypeScript em modo estrito
- **Tailwind CSS 4** com tokens de design próprios em [`app/globals.css`](app/globals.css)
- **next/font** (Inter, Space Grotesk e JetBrains Mono) e **next/image**
- **lucide-react** e **simple-icons** para ícones
- **Nodemailer** na rota `/api/contact`, com proteção CSRF e limite de envios
- **ESLint** (`eslint-config-next`) e **GitHub Actions** para CI
- Deploy na **Vercel**, com Vercel Analytics

## Como rodar

Requisitos: Node.js LTS (20 ou mais recente) e npm.

```bash
npm install
npm run dev
```

O site sobe em http://localhost:3001 (a porta é fixa no script `dev`; mais detalhes em [docs/desenvolvimento.md](docs/desenvolvimento.md)).

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento na porta 3001 |
| `npm run build` | Build de produção (inclui checagem de tipos e validação do conteúdo) |
| `npm start` | Sobe o build de produção |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Checagem de tipos |

## Variáveis de ambiente

Copie [`.env.example`](.env.example) para `.env.local` e preencha. Elas só são usadas pelo formulário de contato.

| Variável | Uso |
| --- | --- |
| `SMTP_HOST` | Servidor SMTP |
| `SMTP_PORT` | Porta (padrão 587; 465 usa conexão segura direta) |
| `SMTP_USER` | Usuário do SMTP |
| `SMTP_PASS` | Senha do SMTP (no Gmail, uma senha de app) |
| `SMTP_FROM` | Remetente das mensagens (padrão: o próprio `SMTP_USER`) |

Sem `SMTP_HOST`, `SMTP_USER` e `SMTP_PASS`, o formulário usa uma conta de teste do Nodemailer (Ethereal)
e mostra um link de pré-visualização no lugar de enviar o e-mail de verdade. Isso é útil em desenvolvimento.

## Estrutura

```
app/
  page.tsx                 página inicial (as seções se escondem quando desligadas)
  projetos/[slug]/         estudo de caso, gerado só para projetos com `details`
  api/contact/             envio do formulário (CSRF, limite de envios, Nodemailer)
  opengraph-image.tsx      imagem de compartilhamento
  sitemap.ts, robots.ts
components/
  ui/                      peças reutilizáveis: Button, Badge, Card, Section, SectionHeader, Reveal...
  portfolio/               seções do site
content/
  site.ts                  nome, textos, links, currículo, seções ligadas/desligadas
  projects.ts              projetos (com TEMPLATE comentado no fim)
  skills.ts                habilidades por grupo
  experience.ts            experiência e formação
  services.ts              trabalho freelance
  types.ts                 tipos de todo o conteúdo
  validate.ts              validação que roda no build
public/projects/           capas dos projetos
```

### Validação do conteúdo

O build falha com uma mensagem clara quando o conteúdo tem problema: slug duplicado, projeto publicado sem
demo e sem repositório, URL inválida, resumo com mais de 140 caracteres, capa que não existe em `public/` ou
habilidade sem ícone.

### Campos opcionais

Campos vazios não aparecem no site: sem `resumeUrl` não há botão de currículo, sem `repo` não há botão do GitHub,
sem `cover` o card usa uma capa gerada em CSS, sem `bullets` a experiência mostra só título e período.
Em `site.sections` dá para desligar uma seção inteira, e o menu acompanha.

## Deploy na Vercel

1. Importe o repositório na Vercel (o preset Next.js é detectado sozinho).
2. Em *Settings → Environment Variables*, cadastre as variáveis `SMTP_*` acima.
3. Cada push na `main` gera um deploy de produção, e cada pull request ganha uma URL de pré-visualização.

Se o domínio mudar, atualize `siteUrl` em [`content/site.ts`](content/site.ts): ele é usado no canonical,
no Open Graph, no sitemap e no robots.txt.

## CI

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) roda em todo push e pull request:
instala as dependências com `npm ci`, checa os tipos, roda o lint e faz o build.
