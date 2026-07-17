export const PATHS = {
  HOME: '/',
  ADVANTAGES: '/advantages',
  HOW_IT_WORKS: '/how-it-works',
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
  },
  MEET: {
    LIST: '/meet/list',
    DETAIL: (id: string) => `/meet/${id}`,
  },
  PROFILE: {
    PROFILE: '/profile',
    NOTIFICATIONS: '/notifications',
    PRICING: '/pricing',
  },
  POLICY: {
    PAGE: '/policy',
    PRIVACY: '/policy/privacy-policy-metateza.pdf',
    OFFER: '/policy/offer-metateza.pdf',
  },
  PRICING: {
    PAY_LINK: (id: number) => `${process.env.NEXT_PUBLIC_API_URL}/tariff/${id}/select`,
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    BILLING: '/admin/billing',
    SETTING: '/admin/setting',
    MEET: {
      LIST: '/admin/meet/list',
      DETAIL: (id: string) => `/admin/meet/${id}`,
    },
    CHAT: {
      LIST: '/admin/chat/list',
      DETAIL: (id: string) => `/admin/chat/${id}`,
    },
    USER: {
      LIST: '/admin/user/list',
      DETAIL: (id: string) => `/admin/user/${id}`,
    },
  },
};

export const PATHS_TEXT = {
  HOME: 'Главная',
  ADVANTAGES: 'Преимущества',
  HOW_IT_WORKS: 'Как это работает?',
  TRY_IT: 'Попробовать',
  AUTH: {
    LOGIN: 'Войти',
    REGISTER: 'Регистрация',
    FORGOT_PASSWORD: 'Забыл пароль',
    RESET_PASSWORD: 'Смена пароля',
  },
  MEET: {
    LIST: 'Мои встречи',
  },
  PROFILE: {
    PRICING: 'Тарифы',
    PROFILE: 'Профиль',
  },
  ADMIN: {
    DASHBOARD: 'Дашборд',
    MEET: 'Встречи',
    CHAT: 'Чаты',
    USER: 'Пользователи',
    BILLING: 'Платежи',
    SETTING: 'Настройки',
  },
};

export const PUBLIC_PATHS = ['/', '/login', '/register', '/forgot-password', '/reset-password'];
export const PRIVATE_PATHS = ['/meet/list', '/meet/list/*', '/pricing'];

export const nav = {
  home: {
    href: PATHS.HOME,
    ru: 'Главная',
    en: 'Home',
  },
  advantages: {
    href: PATHS.ADVANTAGES,
    ru: 'Преимущества',
    en: 'Advantages',
  },
  howItWorks: {
    href: PATHS.HOW_IT_WORKS,
    ru: 'Как это работает?',
    en: 'How it works?',
  },
  tryIt: {
    href: PATHS.AUTH.REGISTER,
    ru: 'Попробовать',
    en: 'Try It',
  },
  auth: {
    login: {
      href: PATHS.AUTH.LOGIN,
      ru: 'Войти',
      en: 'Login',
    },
    register: {
      href: PATHS.AUTH.REGISTER,
      ru: 'Регистрация',
      en: 'Register',
    },
    forgotPassword: {
      href: PATHS.AUTH.FORGOT_PASSWORD,
      ru: 'Забыл пароль',
      en: 'Forgot password',
    },
    resetPassword: {
      href: PATHS.AUTH.RESET_PASSWORD,
      ru: 'Смена пароля',
      en: 'Reset password',
    },
  },
  meet: {
    list: {
      href: PATHS.MEET.LIST,
      ru: 'Мои встречи',
      en: 'My meets',
    },
  },
  profile: {
    edit: {
      href: PATHS.PROFILE.PROFILE,
      ru: 'Профиль',
      en: 'Profile',
    },
  },
};

export const EXTENSION = 'https://chromewebstore.google.com/detail/metateza-rec/dapfoecmenjmpbmokplckimemanjllmj';
