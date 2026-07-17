interface Response<T> {
  success: boolean;
  body?: T;
  error?: string;
}

export const handleResponse = <T>(response: Response<T>) => {
  if (response?.success) {
    // Обработка успешного ответа
    return {
      body: response?.body,
      success: response?.success,
    };
  }

  // Обработка ошибки
  return {
    success: response?.success,
    error: response?.error,
  };
};
