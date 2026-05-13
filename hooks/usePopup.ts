import { useCallback, useState } from "react";
import { API_CONFIG, buildApiUrl } from "../lib/userApi";

export type MarketingPopup = {
  _id: string;
  name: string;
  text: string;
  image: string;
  whenToExecute: "next_login" | "every_login";
  targetAudience: string[];
  isActive: boolean;
  startDate: string;
  endDate?: string;
  priority: number;
  createdAt: string;
  updatedAt: string;
};

type PopupResponse = {
  success: boolean;
  hasPopup: boolean;
  popup?: MarketingPopup;
  message: string;
};

export function usePopup(userId: string | undefined) {
  const [popup, setPopup] = useState<MarketingPopup | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  const checkUserPopup = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    setError(null);
    try {
      const url = buildApiUrl(API_CONFIG.ENDPOINTS.POPUPS.CHECK_USER(userId));
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as PopupResponse;
      if (data.success && data.hasPopup && data.popup) {
        setPopup(data.popup);
        setShowPopup(true);
      } else {
        setPopup(null);
        setShowPopup(false);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Popup check failed");
      setShowPopup(false);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  const closePopup = useCallback(() => {
    setShowPopup(false);
  }, []);

  return { popup, showPopup, closePopup, isLoading, error, checkUserPopup };
}
