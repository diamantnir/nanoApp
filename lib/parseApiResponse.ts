export type ApiJson = {
  success?: boolean;
  message?: string;
  errors?: Array<{ message?: string }>;
  data?: Record<string, unknown>;
};

/** Parse fetch response safely (handles HTML error pages from proxies). */
export async function parseApiResponse(response: Response): Promise<ApiJson> {
  const text = await response.text();
  if (!text.trim()) {
    if (response.status === 413) {
      return { success: false, message: "Image is too large. Try a smaller photo." };
    }
    return {
      success: false,
      message: response.ok ? "Empty response from server" : `Server error (${response.status})`,
    };
  }
  try {
    return JSON.parse(text) as ApiJson;
  } catch {
    return {
      success: false,
      message: response.status === 413
        ? "Image is too large. Try a smaller photo."
        : `Server error (${response.status}). Please try again.`,
    };
  }
}

export function apiErrorMessage(data: ApiJson, fallback = "Update failed"): string {
  if (typeof data.message === "string" && data.message.trim()) return data.message;
  const first = data.errors?.[0]?.message;
  if (first) return first;
  return fallback;
}
