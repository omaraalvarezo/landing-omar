// Middleware Astro: protege /admin verificando la cookie HMAC.
// Si la cookie es válida, expone Astro.locals.adminUnlocked = true.
// Si NO, expone false → la página renderiza un login form en lugar del dashboard.

import { defineMiddleware } from 'astro:middleware';
import { getSecret } from 'astro:env/server';
import { verify } from './lib/admin-session';

export const onRequest = defineMiddleware(async (context, next) => {
  const path = context.url.pathname;
  if (path === '/admin' || path === '/admin/' || path === '/admin/prestamos' || path === '/admin/prestamos/') {
    const cookie = context.cookies.get('__admin_session');
    const secret = getSecret('SESSION_SECRET');

    context.locals.adminUnlocked =
      !!cookie?.value && !!secret && !!(await verify(cookie.value, secret));
  }
  return next();
});
