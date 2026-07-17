export const formatSearchParams = (params: Record<string, string | number | boolean>): string => {
  return new URLSearchParams(params as Record<string, string>).toString();
};
