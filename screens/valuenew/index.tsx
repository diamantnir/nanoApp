import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Value } from "./screens/Value/Value";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Value />
  </StrictMode>,
);
