# Production Checklist

## Antes do deploy

- `npm install`
- `npm run build` sem erros
- Verificar Home (`/`) e Index (`/index`)
- Verificar hover de video nos cards
- Verificar responsividade (desktop, tablet, mobile)
- Verificar links/rotas principais

## Cloudflare Pages

- Projeto correto: `lucas-ui-database`
- Build command: `npm run build`
- Output directory: `dist`
- Confirmar `_redirects` e `_headers` no `dist/`

## Dominio customizado (quando ativar)

- Adicionar `ui.lucashdo.com` em Custom Domains
- Validar emissao SSL
- Testar `https://ui.lucashdo.com`

## Pos deploy

- Validar carregamento da home e do index
- Testar 2-3 componentes com preview e code
- Verificar console do navegador sem erros criticos
- Fazer rollback se necessario
