import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function createApiClient(token) {
  return axios.create({
    baseURL: API_URL,
    timeout: 15000,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
}

export const publicApi = createApiClient("");
