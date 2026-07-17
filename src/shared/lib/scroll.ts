export const scrollToBottomByRef = (refTarget: React.RefObject<HTMLDivElement>) => {
  const container = refTarget?.current;
  if (!container) return;
  container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
};
