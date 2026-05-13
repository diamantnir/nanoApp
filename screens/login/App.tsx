import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./screens/Layout";
import { LayoutScreen } from "./screens/LayoutScreen";
import { WelcomeBack } from "./screens/WelcomeBack";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <WelcomeBack />,
  },
  {
    path: "/welcome-backu95op1",
    element: <WelcomeBack />,
  },
  {
    path: "/layout",
    element: <Layout />,
  },
  {
    path: "/layout2",
    element: <LayoutScreen />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
