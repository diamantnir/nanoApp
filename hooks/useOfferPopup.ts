import { useCallback, useRef, useState } from "react";
import { API_CONFIG, buildApiUrl } from "../lib/userApi";

export type OfferPopupPayload = {
  shopUrl: string;
  videoUrl: string;
  eyebrow: string;
  title: string;
  body: string;
};

type CheckResponse = {
  success: boolean;
  hasPopup?: boolean;
  popup?: OfferPopupPayload;
};

export function useOfferPopup(userId: string | undefined) {
  const [offer, setOffer] = useState<OfferPopupPayload | null>(null);
  const [visible, setVisible] = useState(false);
  const checkedFor = useRef<string | null>(null);

  const checkOfferPopup = useCallback(async () => {
    if (!userId || checkedFor.current === userId) return;
    try {
      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.OFFER_POPUP.CHECK(userId)), {
        headers: { Accept: "application/json" },
      });
      const data = (await res.json()) as CheckResponse;
      checkedFor.current = userId;
      if (data.success && data.hasPopup && data.popup) {
        setOffer(data.popup);
        setVisible(true);
      }
    } catch {
      // Leave unchecked so the next home visit can try again.
    }
  }, [userId]);

  const report = useCallback(
    async (action: "closed" | "shop") => {
      setVisible(false);
      if (!userId) return;
      try {
        await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.OFFER_POPUP.EVENT), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, action }),
        });
      } catch {
        // Impression already exists, so the popup will not show again.
      }
    },
    [userId],
  );

  const dismiss = useCallback(() => {
    void report("closed");
  }, [report]);

  const shop = useCallback(() => {
    void report("shop");
  }, [report]);

  return { offer, visible, checkOfferPopup, dismiss, shop };
}
