import { API_AUTH, API_BASE } from './api.base';
import { responseErrorHandler } from './errorHandler';

let isInitialized = false;

// где ты их экспортируешь
export const setupApiInterceptors = () => {
  if (isInitialized) {
    return;
  }

  isInitialized = true;

  const apis = [API_BASE, API_AUTH];

  apis.forEach((api) => {
    api.setResponseInterceptor((response) => response, responseErrorHandler);
  });
};
