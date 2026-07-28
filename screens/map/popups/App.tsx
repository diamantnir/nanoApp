import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ContainerScreen } from "./screens/ContainerScreen/ContainerScreen";
import { Popup } from "./screens/Popup";
import { PopupCityriskclick } from "./screens/PopupCityriskclick";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <ContainerScreen />,
  },
  {
    path: "/container",
    element: <ContainerScreen />,
  },
  {
    path: "/popup-u45-cityriskclick",
    element: <PopupCityriskclick />,
  },
  {
    path: "/popup-u45-filterwatchriskscreen",
    element: <Popup />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
