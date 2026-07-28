import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Tutorial } from "./screens/Tutorial";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Tutorial />
  </StrictMode>,
);
