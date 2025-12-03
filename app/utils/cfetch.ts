// utils/cfetch.ts
import { getItem } from "./store";

export async function cfetch(url: string, options: any = {}) {
  const token = localStorage.getItem("auth_token") || getItem("auth_token");
  
  const headers = {
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  
  console.log("cfetch headers:", headers);

  return fetch(url, {
    ...options,
    headers,
  });
}
