# Portfólio — Gabriel de Oliveira Silva

Site pessoal em Next.js (App Router) com projetos, habilidades e currículo.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente (opcional)

- `NEXT_PUBLIC_SITE_URL` — URL canônica do site (metadados e Open Graph). Ex.: `https://seu-dominio.vercel.app`

## Certificado EBAC

Coloque o PDF em `public/certificates/ebac-certificate.pdf` para o link na página Sobre funcionar.

## Idiomas

- Textos em **PT** e **EN** em `src/lib/messages.ts` (UI) e traduções de projetos/serviços no mesmo ficheiro.
- O seletor PT/EN na navbar grava o cookie `NEXT_LOCALE` e chama `router.refresh()` para alinhar páginas geradas no servidor.

## Stack

- Next.js 16 · React · TypeScript · Tailwind · shadcn/ui
