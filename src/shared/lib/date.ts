export const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
};

export const getExpiresDays = (days: number): Date => {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000);
};

export const changeSecondsFormat = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = Math.round(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};
