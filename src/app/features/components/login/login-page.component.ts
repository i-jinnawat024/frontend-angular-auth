import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ThemeService } from '../../../core/services/theme.service';
import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/auth.models';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, MatIconModule, MatCardModule],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss', '../../../../styles.scss'],
})
export class LoginPageComponent implements OnInit {
  private themeService = inject(ThemeService);
  private auth = inject(AuthService);
  currentTheme = this.themeService.currentTheme;
  model: LoginRequest = { username: '', password: '' };
  loading = signal(false);
  error = signal<string | null>(null);
  showPassword = signal(false);
  ngOnInit(): void {}

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  onSubmit() {
    this.error.set(null);
    this.loading.set(true);
    const payload = this.model;
    this.auth.login(payload).subscribe({
      next: () => {
        this.loading.set(false);
        // Navigate after login if you have a home/dashboard
        // inject(Router).navigateByUrl('/dashboard');
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Login failed');
      },
    });
  }

  togglePassword() {
    this.showPassword.update(v => !v);
  }
}
