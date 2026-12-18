export const AUTH_RULES = {
  fullName: {
    required: "A név megadása kötelező.",
  },
  email: {
    required: "Az e-mail cím megadása kötelező.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Érvényes e-mail címet adj meg.",
    },
  },
  password: {
    required: "A jelszó megadása kötelező.",
    minLength: {
      value: 8,
      message: "A jelszónak legalább 8 karakteresnek kell lennie.",
    },
    maxLength: {
      value: 72,
      message: "A jelszó legfeljebb 72 karakter lehet.",
    },
  },
} as const;
