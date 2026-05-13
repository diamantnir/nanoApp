import { API_BASE } from "../constants/apiConfig";

export const API_CONFIG = {
  ENDPOINTS: {
    USERS: {
      REGISTER: "/api/users/register",
      LOGIN: "/api/users/login",
      SEND_VERIFICATION_EMAIL: "/api/users/send-verification-email",
      UPDATE: (userId: string) => `/api/users/${userId}`,
    },
    USER_WATCHES: {
      ADD: "/api/user-watches/add",
      BY_USER: (userId: string) => `/api/user-watches/user/${userId}`,
      UPDATE_YEAR: "/api/user-watches/update-year",
    },
    BRANDS: { LIST: "/api/brands" },
    WATCHES: { BY_BRAND: (brandId: string) => `/api/watches/brand/${brandId}` },
    POPUPS: { CHECK_USER: (userId: string) => `/api/popups/check/${userId}` },
    SETTINGS: { GET: "/api/settings" },
    TERMS_PRIVACY: { GET: "/api/terms-privacy" },
  },
} as const;

export function buildApiUrl(endpoint: string): string {
  const base = API_BASE.replace(/\/$/, "");
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${base}${path}`;
}
