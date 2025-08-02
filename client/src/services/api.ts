import axios from 'axios';
import { getToken } from '../utils/auth';

const API_URL = 'http://localhost:3000';

export const login = async (username: string, password: string) => {
  const res = await axios.post(`${API_URL}/auth/login`, { username, password });
  return res.data.access_token;
};

export const fetchWithAuth = async (url: string, method = 'GET', data = null) => {
  const token = await getToken();
  const headers = { Authorization: `Bearer ${token}` };

  const config: any = { method, url: `${API_URL}${url}`, headers };
  if (data) config.data = data;

  const res = await axios(config);
  return res.data;
};
