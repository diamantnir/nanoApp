import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { DesignSystem } from "./screens/DesignSystem";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <DesignSystem />
  </StrictMode>,
);
