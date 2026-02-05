import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Interceptor que adjunta el JWT en la cabecera Authorization
 * para todas las requests autenticadas.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();

  if (!token) {
    return next(req);
  }

  // No adjuntar el token a las llamadas de autenticación.
  if (req.url.includes('/api/v1/auth/signIn') || req.url.includes('/api/v1/auth/signUp')) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authReq);
};

