interface validateUsernameProps {
  value: string;
  currentUsername: string | null | undefined;
  outgoingRequests?: { friendUsername: string }[];
  friends?: { friendUsername: string }[];
}

export const validateUsername = ({
  value,
  currentUsername,
  outgoingRequests = [],
  friends = [],
}: validateUsernameProps) => {
  const trimmed = value.trim().toLowerCase();

  if (!trimmed) {
    return { warning: "Введите username" };
  }

  if (trimmed.length < 3) {
    return { warning: "Минимум 3 символа" };
  }

  if (trimmed.length > 30) {
    return { error: "Слишком длинный username" };
  }

  if (/\s/.test(trimmed)) {
    return { error: "Username не должен содержать пробелы" };
  }
  if (!/^[a-zA-Z0-9._]+$/.test(trimmed)) {
    return { error: "Допустимы только буквы, цифры, . и _" };
  }
  if (!/[a-zA-Z]/.test(trimmed)) {
    return { error: "Username должен содержать хотя бы одну букву" };
  }

  if (currentUsername && trimmed === currentUsername.toLowerCase()) {
    return { error: "Нельзя добавить самого себя" };
  }
  if (
    outgoingRequests.some((req) => req.friendUsername.toLowerCase() === trimmed)
  ) {
    return { warning: "Заявка уже отправлена" };
  }
  if (
    friends.some((friend) => friend.friendUsername.toLowerCase() === trimmed)
  ) {
    return { warning: "Пользователь уже у вас в друзьях" };
  }

  return {};
};
