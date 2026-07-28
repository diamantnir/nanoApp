import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { TravelModeIsOff } from "./screens/TravelModeIsOff";
import { TravelModeIsOffScreen } from "./screens/TravelModeIsOffScreen";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <TravelModeIsOff />,
  },
  {
    path: "/travel-mode-is-off-u45-popup",
    element: <TravelModeIsOff />,
  },
  {
    path: "/travel-mode-is-off-u45-popup2",
    element: <TravelModeIsOffScreen />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
