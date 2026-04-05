export const validateCreateServerName = (serverName: string): string => {
  const trimmedName = serverName.trim();

  if (!trimmedName) {
    return "Название сервера обязательно";
  }

  if (trimmedName.length < 3) {
    return "Название должно содержать минимум 3 символа";
  }

  if (trimmedName.length > 50) {
    return "Название не может быть длиннее 50 символов";
  }

  const validNameRegex = /^[\w\s\-а-яА-ЯёЁ]+$/;
  if (!validNameRegex.test(trimmedName)) {
    return "Название содержит недопустимые символы (<.?/)";
  }

  return "";
};
