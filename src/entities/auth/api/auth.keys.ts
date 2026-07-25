export const authKeys = {
  all: ['auth'] as const,
  login: () => [...authKeys.all, 'login'] as const,
  logout: () => [...authKeys.all, 'logout'] as const,
  register: () => [...authKeys.all, 'register'] as const,
  forgotPassword: () => [...authKeys.all, 'forgot-password'] as const,
  resetPassword: () => [...authKeys.all, 'reset-password'] as const,
  checkResetToken: () => [...authKeys.all, 'check-reset-token'] as const,
  createTelegramAuthLink: () => [...authKeys.all, 'create-telegram-auth-link'] as const,
  checkTelegramAuth: () => [...authKeys.all, 'check-telegram-auth'] as const,
};
