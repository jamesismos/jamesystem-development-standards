# Exemplo: SaaS

## Produto

Aplicacao web com login, plano e painel.

## Especialistas

- Product Agent
- Architecture Agent
- Security Agent
- Growth Agent
- DevOps Agent

## Padroes

- Auth segura.
- Billing separado de autorizacao.
- Eventos de ativacao.
- Onboarding simples.

## Sessao (Next.js + Supabase SSR)

**Problema:** Usar `@supabase/supabase-js` padrao salva a sessao em `localStorage`. Ao navegar entre diferentes secoes do app ou subdominios, a sessao se perde e o usuario e redirecionado ao login.

**Solucao:** Adotar `@supabase/ssr` com cookies HTTP para persistencia de sessao entre todas as paginas.

```
npm install @supabase/ssr
```

### 1. Middleware — sincronizar cookies e proteger rotas

```ts
// middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll().map((c) => ({ name: c.name, value: c.value }));
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set({ name, value, ...options });
            response.cookies.set({ name, value, ...options });
          });
        },
      },
    }
  );

  // Sincronizar sessao Supabase nos cookies
  await supabase.auth.getSession();

  // Proteger rotas que exigem login
  if (request.nextUrl.pathname.startsWith('/e/') || 
      request.nextUrl.pathname.startsWith('/master/')) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return response;
}
```

### 2. Cliente Server (Server Components e Server Actions)

```ts
// lib/supabase-server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options));
          } catch { /* Server Components sao readonly apos render */ }
        },
      },
    }
  );
}
```

### 3. Cliente Browser (Client Components)

```ts
// lib/supabase-browser.ts
import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: true, autoRefreshToken: true } }
  );
}
```

### 4. Cliente legado (compatibilidade)

Manter `lib/supabase.ts` com `createClient` do `@supabase/supabase-js` para compatibilidade com codigo existente. A sessao flui via localStorage + cookies sincronizados pelo middleware.

### Verificacao

Apos implementar, o usuario pode navegar entre qualquer pagina (/dashboard, /agenda, /clientes, /docs, /download) sem perder a sessao. O middleware renova o token automaticamente a cada request.
