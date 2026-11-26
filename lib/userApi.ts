import { API_BASE } from "../constants/apiConfig";

export const API_CONFIG = {
  ENDPOINTS: {
    USERS: {
      REGISTER: "/api/users/register",
      LOGIN: "/api/users/login",
      SEND_VERIFICATION_EMAIL: "/api/users/send-verification-email",
      RESEND_VERIFICATION_EMAIL: "/api/users/resend-verification-email",
      UPDATE: (userId: string) => `/api/users/${userId}`,
      DELETE: (userId: string) => `/api/users/${userId}`,
    },
    USER_WATCHES: {
      ADD: "/api/user-watches/add",
      REMOVE: "/api/user-watches/remove",
      BY_USER: (userId: string) => `/api/user-watches/user/${userId}`,
      UPDATE_YEAR: "/api/user-watches/update-year",
    },
    BRANDS: { LIST: "/api/brands" },
    WATCHES: { BY_BRAND: (brandId: string) => `/api/watches/brand/${brandId}` },
    POPUPS: { CHECK_USER: (userId: string) => `/api/popups/check/${userId}` },
    OFFER_POPUP: {
      CHECK: (userId: string) => `/api/offer-popup/check/${userId}`,
      EVENT: "/api/offer-popup/event",
    },
    RISK_LOCATIONS: { LIST: "/api/risk-locations" },
    INSURANCE: { CONFIG: "/api/insurance/config" },
    SETTINGS: { GET: "/api/settings" },
    TERMS_PRIVACY: { GET: "/api/terms-privacy" },
  },
} as const;

export function buildApiUrl(endpoint: string): string {
  const base = API_BASE.replace(/\/$/, "");
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${base}${path}`;
}
