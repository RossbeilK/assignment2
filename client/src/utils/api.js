import axios from "axios";
export const api = axios.create({ baseURL: "http://localhost:3000" });

export function attachToken(token) {
  api.defaults.headers.common.Authorization = token ? `Bearer ${token}` : "";
}
