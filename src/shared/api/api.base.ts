import API from './clientApi/api.utils';

const baseURL = `${process.env.NEXT_PUBLIC_API_URL}/`;

export const API_BASE = new API({ baseURL, withCredentials: true });
export const API_AUTH = new API({ baseURL: baseURL + 'auth/', withCredentials: true });
// export const API_USER = new API({ baseURL: baseURL + 'user/', withCredentials: true });
