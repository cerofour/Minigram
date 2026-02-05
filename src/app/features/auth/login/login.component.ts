import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FooterComponent } from '../../../shared/components/footer/footer.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, FooterComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly form = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  protected get isLoading(): boolean {
    return this.auth.isLoading();
  }

  protected get errorMessage(): string | null {
    return this.auth.errorMessage();
  }

  protected async onSubmit(): Promise<void> {
    this.auth.clearError();
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    const result = await this.auth.signIn({ username: value.username, password: value.password });
    if (result) {
      this.router.navigate(['/feed']);
    }
  }

  protected onForgotPassword(): void {
    // Placeholder until backend supports it
  }
}
