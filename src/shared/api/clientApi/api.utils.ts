import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

import { Interceptor } from './api.type';

type APIInstance = AxiosInstance;

class API {
  instance: APIInstance;
  private interceptors: Interceptor[] = [];
  constructor(config: AxiosRequestConfig) {
    this.instance = axios.create(config);
  }

  // setRequestInterceptor(
  //   success?: (value: AxiosRequestConfig) => AxiosRequestConfig | Promise<AxiosRequestConfig>,
  //   error?: (error_: any) => any
  // ) {
  //   const id = this.instance.interceptors.request.use(success, error);
  //   this.interceptors.push({ type: 'request', id });
  //   return id;
  // }

  setResponseInterceptor(
    success?: (value: AxiosResponse) => AxiosResponse | Promise<AxiosResponse>,
    error?: (error_: any) => any
  ) {
    const id = this.instance.interceptors.response.use(success, error);
    this.interceptors.push({ type: 'response', id });
    return id;
  }

  private setResponseEject({ type, id }: Interceptor) {
    this.instance.interceptors[type].eject(id);
  }

  clearInterceptors() {
    this.interceptors.forEach((interceptor) => {
      this.setResponseEject(interceptor);
    });
  }

  get<T = unknown>(url: string, config?: AxiosRequestConfig) {
    return this.instance.get<T>(url, config);
  }

  patch<T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
    return this.instance.patch<T>(url, data, config);
  }

  post<T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
    return this.instance.post<T>(url, data, config);
  }

  put<T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
    return this.instance.put<T>(url, data, config);
  }

  delete<T = unknown>(url: string, config?: AxiosRequestConfig) {
    return this.instance.delete<T>(url, config);
  }

  upload<T = unknown>(url: string, data: FormData, config?: AxiosRequestConfig) {
    const mergedConfig: AxiosRequestConfig = {
      ...config,
      headers: {
        ...config?.headers,
        'Content-Type': 'multipart/form-data',
      },
    };
    return this.instance.post<T>(url, data, mergedConfig);
  }

  download<T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
    const mergedConfig: AxiosRequestConfig = {
      ...config,
      responseType: 'blob',
    };
    return this.instance.post<T>(url, data, mergedConfig);
  }
}

export default API;
