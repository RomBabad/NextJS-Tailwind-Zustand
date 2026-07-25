export const formatSearchParams = (params: Record<string, string | number | boolean | undefined>): string => {
  console.log('formatSearchParams', params);
  if (!params || Object.keys(params).length === 0) {
    return '';
  }
  return new URLSearchParams(params as Record<string, string>).toString();
};
