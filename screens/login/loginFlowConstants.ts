/** Used for `send-verification-email` + `register` during Log In flow (avoids Shopify-only gate). */
export const LOGIN_FLOW_PURCHASE_OPTION = "physical";

export function validateEmail(e: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}
