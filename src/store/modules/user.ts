import { loginPassword } from '@/api';
import { useCookies } from '@vueuse/integrations/useCookies';
import { defineStore } from 'pinia';

const { VITE_TOKEN_KEY } = import.meta.env;
const TOKEN_KEY = VITE_TOKEN_KEY as string;

const DEFAULT_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjaGFubmVsIjoiMSIsImV4cCI6MTgxMTU3MzQ5NCwiaWF0IjoxNzgwMDM3NDk0LCJ1c2VyaWQiOiI4MTcyNzkwIn0.ATA4qxsIg6vAXI3IsCP8EyEGzRnY3jEqzfXn2l1IoLE';

/** 优先 URL query（如 ?tokenKey=xxx），其次 Cookie，最后默认值 */
const getInitialToken = (): string => {
  const fromUrl = new URLSearchParams(window.location.search).get(TOKEN_KEY);
  if (fromUrl) return fromUrl;

  const fromCookie = useCookies().get(TOKEN_KEY);
  if (fromCookie) return fromCookie;

  return DEFAULT_TOKEN;
};

const token = getInitialToken();

interface StoreUser {
  token: string;
  info: Record<any, any>;
}

export const useUserStore = defineStore({
  id: 'app-user',
  state: (): StoreUser => ({
    token: token,
    info: {},
  }),
  getters: {
    getUserInfo(): any {
      return this.info || {};
    },
  },
  actions: {
    setInfo(info: any) {
      this.info = info ? info : '';
    },
    setToken(token: string) {
      this.token = token;
    },
    login() {
      return new Promise((resolve) => {
        loginPassword().then((res) => {
          this.setInfo(res);
          resolve(res);
        });
      });
    },
  },
  persist: {
    key: 'token',
    storage: localStorage,
    paths: ['token'],
  },
});
