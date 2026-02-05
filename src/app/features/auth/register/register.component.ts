import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FooterComponent } from '../../../shared/components/footer/footer.component';
import { PhIconComponent } from '../../../shared/components/icons/ph-icon.component';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 32;

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, FooterComponent, PhIconComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.pattern(EMAIL_REGEX)]],
    username: ['', [Validators.required, Validators.minLength(2)]],
    password: ['', [Validators.required, Validators.minLength(PASSWORD_MIN), Validators.maxLength(PASSWORD_MAX)]],
    fullname: ['', [Validators.required, Validators.minLength(2)]],
    birthdate: ['', [Validators.required]],
    gender: ['', [Validators.required]],
  });

  protected readonly emailValid = computed(() => {
    const c = this.form.controls.email;
    return c.value.length > 0 && c.valid && !c.pending;
  });

  protected readonly usernameError = computed(() => {
    const c = this.form.controls.username;
    if (!c.touched && !c.dirty) return null;
    if (c.valid) return null;
    return 'Username taken';
  });

  protected readonly passwordWeak = computed(() => {
    const c = this.form.controls.password;
    const password = c.value;
    if (!password || password.length < PASSWORD_MIN) return true;
    if (password.length > PASSWORD_MAX) return true;
    return false;
  });

  protected get isLoading(): boolean {
    return this.auth.isLoading();
  }

  protected get errorMessage(): string | null {
    return this.auth.errorMessage();
  }

  protected readonly genderOptions: { value: string; label: string }[] = [
    { value: 'M', label: 'Male' },
    { value: 'F', label: 'Female' },
  ];

  protected async onSubmit(): Promise<void> {
    this.auth.clearError();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const birthdate = raw.birthdate ? String(raw.birthdate).slice(0, 10) : '';
    const success = await this.auth.signUp({
      email: raw.email,
      username: raw.username,
      password: raw.password,
      fullname: raw.fullname,
      birthdate,
      gender: raw.gender,
    });
    if (success) {
      this.router.navigate(['/login']);
    }
  }
}
