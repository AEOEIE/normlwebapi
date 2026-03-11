import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../data/services/auth.service';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registration-form.component.html',
  styleUrl: './registration-form.component.less'
})
export class RegistrationFormComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email: string = '';
  phoneNumber: string = '';
  firstName: string = '';
  lastName: string = '';
  patronymic: string = '';
  password: string = '';
  confirmPassword: string = '';
  isLoading: boolean = false;

  onRegister(): void {
    // Проверка заполнения обязательных полей
    if (!this.email || !this.phoneNumber || !this.firstName || !this.lastName || !this.password) {
      alert('Заполните все обязательные поля');
      return;
    }

    // Проверка совпадения паролей
    if (this.password !== this.confirmPassword) {
      alert('Пароли не совпадают');
      return;
    }

    this.isLoading = true;

    this.authService.register({
      email: this.email,
      phoneNumber: this.phoneNumber,
      firstName: this.firstName,
      lastName: this.lastName,
      patronymic: this.patronymic || null, // если пусто, отправляем null
      password: this.password,
      roleId: 1 // по умолчанию обычный пользователь
    }).subscribe({
      next: () => {
        alert('Регистрация успешна! Теперь можете войти');
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        console.error('Ошибка регистрации:', error);
        alert('Ошибка при регистрации. Возможно, email уже используется');
        this.isLoading = false;
      }
    });
  }
}
