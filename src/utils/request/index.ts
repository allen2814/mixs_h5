import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { showToast } from 'vant';
import { useUserStore } from '@/store/modules/user';

export interface RequestConfig extends AxiosRequestConfig {
  /** 为 true 时不按 code 拦截，直接返回完整 body（如 buyout/album_add） */
  skipBusinessCode?: boolean;
}

interface ApiErrorBody {
  msg?: string;
  message?: string;
}

const service: AxiosInstance = axios.create({
  withCredentials: false,
  timeout: 10000,
});

service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const userStore = useUserStore();
    if (userStore.token) {
      config.headers.Authorization = userStore.token;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

service.interceptors.response.use(
  (response: AxiosResponse) => {
    const res = response.data;
    const config = response.config as RequestConfig;
    if (config.skipBusinessCode) {
      return res;
    }
    if (res.code === 200 || res.code === 0 || res.code === '00') {
      return res;
    } else {
      return Promise.reject(res.message || res.msg || 'Error');
    }
  },
  (error: AxiosError<ApiErrorBody>) => {
    const message = error.response?.data?.msg ?? error.response?.data?.message ?? error.message;
    showToast(message);
    return Promise.reject(message);
  },
);

export const http = {
  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.get(url, config);
  },

  post<T = any>(url: string, data?: object, config?: RequestConfig): Promise<T> {
    return service.post(url, data, config);
  },

  put<T = any>(url: string, data?: object, config?: AxiosRequestConfig): Promise<T> {
    return service.put(url, data, config);
  },

  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.delete(url, config);
  },
};

export default service;
