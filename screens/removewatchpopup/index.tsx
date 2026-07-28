import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RemoveWatch } from "./screens/RemoveWatch";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <RemoveWatch />
  </StrictMode>,
);
