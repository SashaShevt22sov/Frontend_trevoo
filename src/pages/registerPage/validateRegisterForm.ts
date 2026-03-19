import type { RegisterForm } from "../../features/auth/auth.types";

export interface ValidationErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export const validateRegisterForm = (
  formData: RegisterForm,
): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!formData.username.trim()) {
    errors.username = "Имя пользователя обязательно";
  } else if (formData.username.length < 3) {
    errors.username = "Имя должно содержать минимум 3 символа";
  }

  if (!formData.email.trim()) {
    errors.email = "Email обязателен";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = "Введите корректный email";
  }

  if (!formData.password) {
    errors.password = "Пароль обязателен";
  } else if (formData.password.length < 6) {
    errors.password = "Пароль должен содержать минимум 6 символов";
  }

  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Пароли не совпадают";
  }

  return errors;
};
