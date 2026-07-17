import axios from 'axios';

export const responseErrorHandler = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return Promise.reject(error.response?.data ?? error);
  }

  return Promise.reject(error);
};
