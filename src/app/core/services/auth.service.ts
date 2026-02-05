import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../environment';
import type {
  AuthenticationResult,
  SignInUserRequest,
  SignupUserRequest,
} from '../models/auth.models';

const TOKEN_KEY = 'minigram_access_token';
const EXPIRATION_KEY = 'minigram_token_expiration';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly baseUrl = `${environment.apiBaseUrl}/api/v1/auth`;

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  private readonly tokenSignal = signal<string | null>(
    typeof localStorage !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null
  );

  readonly token = this.tokenSignal.asReadonly();

  get isAuthenticated(): boolean {
    return !!this.tokenSignal();
  }

  constructor(private readonly http: HttpClient) {}

  async signIn(request: SignInUserRequest): Promise<AuthenticationResult | null> {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    try {
      const result = await firstValueFrom(
        this.http.post<AuthenticationResult>(`${this.baseUrl}/signIn`, request)
      );
      if (result?.accessToken) {
        this.tokenSignal.set(result.accessToken);
        localStorage.setItem(TOKEN_KEY, result.accessToken);
        if (result.expiration != null) {
          localStorage.setItem(EXPIRATION_KEY, String(result.expiration));
        }
      }
      return result;
    } catch (err) {
      const message = this.mapAuthError(err);
      this.errorMessage.set(message);
      return null;
    } finally {
      this.isLoading.set(false);
    }
  }

  async signUp(request: SignupUserRequest): Promise<boolean> {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    try {
      await firstValueFrom(
        this.http.post(`${this.baseUrl}/signUp`, request, { responseType: 'text' })
      );
      return true;
    } catch (err) {
      const message = this.mapAuthError(err);
      this.errorMessage.set(message);
      return false;
    } finally {
      this.isLoading.set(false);
    }
  }

  clearError(): void {
    this.errorMessage.set(null);
  }

  signOut(): void {
    this.tokenSignal.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EXPIRATION_KEY);
    this.errorMessage.set(null);
  }

  private mapAuthError(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      const body = err.error;
      if (typeof body === 'string' && body) return body;
      if (body && typeof body === 'object' && 'message' in body && typeof (body as { message: string }).message === 'string') {
        return (body as { message: string }).message;
      }
      if (err.status === 401) return 'Usuario o contraseña incorrectos.';
      if (err.status === 400) return 'Datos inválidos. Revisa el formulario.';
      if (err.status === 409) return 'El usuario o el correo ya están en uso.';
    }
    return 'Ha ocurrido un error. Intenta de nuevo.';
  }
}
