# English4U Web e API

Site React/Vite para praticar inglês. O site e o aplicativo Mobile usam a mesma API Express, que acessa o PostgreSQL pela Data API do Supabase.

## Instalação

Você precisa de Node.js 22.13 ou superior, npm e um projeto Supabase. Para um banco novo, execute os arquivos SQL de `supabase/migrations/` em ordem pelo SQL Editor. Se o banco já existir, confira quais arquivos foram aplicados antes de continuar.

### API

Em um terminal PowerShell na raiz deste repositório:

```powershell
cd BACKEND
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Preencha `SUPABASE_URL`, `SUPABASE_SECRET_KEY` e `JWT_SECRET` (valor aleatório de pelo menos 32 caracteres). O backend também reconhece `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` para compatibilidade, mas mantenha a chave privada somente no ambiente da API. Ajuste `PORT` e `WEB_ORIGIN` se usar portas diferentes.

Para configurar o administrador, execute todas as migrations no Supabase e cadastre normalmente uma conta para o e-mail escolhido. Depois, defina `ADMIN_EMAIL` com esse e-mail na API. Ao entrar, essa conta passa a ter perfil administrativo. Contas criadas normalmente permanecem como alunos e não podem criar, editar ou excluir questões.

```powershell
npm run dev
```

Com a porta padrão, confira `http://localhost:3000/health`.

### Site

Abra outro terminal na raiz deste repositório:

```powershell
cd FRONTEND
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Defina `VITE_API_BASE_URL` em `FRONTEND/.env` para a URL da API, por exemplo `http://localhost:3000`. Rode `npm run dev` e abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`. Se mudar a porta do Vite, confira `WEB_ORIGIN` na API.

## Verificação e publicação

Em `FRONTEND/`, execute `npm run lint` e `npm run build`. Na Vercel, use `FRONTEND` como raiz do site e `BACKEND` como raiz da API.

No projeto do **frontend**, defina `VITE_API_BASE_URL` como a URL HTTPS pública da API, sem barra final. No projeto do **backend**, defina `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `JWT_SECRET` e `WEB_ORIGIN`. `WEB_ORIGIN` deve ser a origem exata do site publicado; não inclua caminho nem barra final. Sem `VITE_API_BASE_URL`, o site não enviará chamadas de API para o próprio domínio.

Use a URL HTTPS da API também no Mobile, por meio de `EXPO_PUBLIC_API_BASE_URL`.

A documentação técnica consolidada é distribuída com a entrega acadêmica.
