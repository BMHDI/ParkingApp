const BASE = import.meta.env.VITE_API_URL ?? ''; // '' = same-origin (dev proxy)
export const apiUrl = (path) => `${BASE}${path}`;
