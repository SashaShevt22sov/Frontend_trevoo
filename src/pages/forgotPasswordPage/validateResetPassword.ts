export const validateResetPassword = (
  password: string,
  confirmPassword: string,
) => {
  const errors = [{}];

  if (!password) {
    errors.push("Пароль не может быть пустым");
  }
  if (password.length < 8) {
    errors.push("Пароль должен быть не меньше 8 символов");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Пароль должен содержать хотя бы одну заглавную букву");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Пароль должен содержать хотя бы одну строчную букву");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Пароль должен содержать хотя бы одну цифру");
  }
  if (!/[@$!%*?&]/.test(password)) {
    errors.push(
      "Пароль должен содержать хотя бы один специальный символ (@$!%*?&)",
    );
  }
  if (password !== confirmPassword) {
    errors.push("Пароли не совпадают");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
