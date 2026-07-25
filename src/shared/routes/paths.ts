export const routes = {
  home: '/',
  advantages: '/advantages',
  howItWorks: '/how-it-works',
  auth: {
    login: '/login',
    register: '/register',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
  },
  meet: {
    list: '/meet/list',
    detail: (id: string) => `/meet/${id}` as const,
  },
  profile: {
    profile: '/profile',
    notifications: '/notifications',
    pricing: '/pricing',
  },
  user: {
    me: '/user/me',
    list: '/user/list',
    detail: (id: string) => `/user/${id}` as const,
  },
  policy: {
    page: '/policy',
    privacy: '/policy/privacy-policy-metateza.pdf',
    offer: '/policy/offer-metateza.pdf',
  },
  pricing: {
    payLink: (id: number) => `${process.env.NEXT_PUBLIC_API_URL}/tariff/${id}/select`,
  },
  admin: {
    dashboard: '/admin/dashboard',
    billing: '/admin/billing',
    setting: '/admin/setting',
    meet: {
      list: '/admin/meet/list',
      detail: (id: string) => `/admin/meet/${id}` as const,
    },
    chat: {
      list: '/admin/chat/list',
      detail: (id: string) => `/admin/chat/${id}` as const,
    },
    user: {
      list: '/admin/user/list',
      detail: (id: string) => `/admin/user/${id}` as const,
    },
  },
} as const;
