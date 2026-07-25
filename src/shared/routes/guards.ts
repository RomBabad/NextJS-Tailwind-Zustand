import { routes } from './paths';

export const publicPaths = [
  routes.home,
  routes.auth.login,
  routes.auth.register,
  routes.auth.forgotPassword,
  routes.auth.resetPassword,
] as const;

export const privatePaths = [
  routes.meet.list,
  `${routes.meet.list}/*`,
  routes.profile.pricing,
  routes.user.me,
  routes.user.list,
  '/user/*',
] as const;
