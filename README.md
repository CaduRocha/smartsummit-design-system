# Smart Summit 2027 · Design System v2.0

Next.js 16 (App Router) · React 19 · Tailwind 4 · GSAP 3 · Motion for React.
A raiz `/` redireciona para `/design-system`.

## Rodar local
```
npm install
npm run dev        # http://localhost:3000/design-system
```

## Deploy na Vercel
1. Suba este repositório para o GitHub (ou GitLab/Bitbucket).
2. Na Vercel: Add New → Project → importe o repositório.
3. Framework: Next.js (detectado). Build: `npm run build`. Output: padrão. Sem variáveis de ambiente.
4. Deploy.

Via CLI: `npm i -g vercel && vercel` (preview) e `vercel --prod` (produção).

## Scripts
- `build` / `start` — build e servidor de produção
- `typecheck` — TypeScript
- `check:tokens` — garante que não há hex solto nos componentes
- `export:preview` — build estático em `out/` (caminhos relativos), para hospedagem estática

## Rotas
- `/design-system` — showcase do DS (seções, Brand Elements, Setas, Heroes, Motion System)
- `/motion-lab`, `/motion-selecao`, `/motion-final` — laboratório e seleção de animações

Documentação completa e regras da marca: `docs/DESIGN_SYSTEM.md`.
