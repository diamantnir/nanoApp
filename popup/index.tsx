import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PopupCityriskscreen } from "./screens/PopupCityriskscreen";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <PopupCityriskscreen />
  </StrictMode>,
);
