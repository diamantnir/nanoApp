import { Modal } from "react-native";
import type { RiskNeighborhood } from "../api/riskLocationsClient";
import { RiskPopupSheet } from "./riskpopup";

export type PopupNeighborhood = RiskNeighborhood;

export type PopupLocation = {
  city: string;
  country: string;
  score: number;
  distanceKm: number;
  neighborhoods?: PopupNeighborhood[];
};

type Props = {
  visible: boolean;
  location: PopupLocation | null;
  onClose: () => void;
};

export function HomeAreaPopupModal({ visible, location, onClose }: Props) {
  if (!location) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <RiskPopupSheet
        city={location.city}
        country={location.country}
        score={location.score}
        neighborhoods={location.neighborhoods ?? []}
        onClose={onClose}
      />
    </Modal>
  );
}
