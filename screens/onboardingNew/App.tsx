import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { DivWrapper } from "./screens/DivWrapper";
import { Element } from "./screens/Element";
import { ElementScreen } from "./screens/ElementScreen";
import { ElementWrapper } from "./screens/ElementWrapper";
import { OnBording } from "./screens/OnBording";
import { WelcomeBack } from "./screens/WelcomeBack";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <OnBording />,
  },
  {
    path: "/on-bording",
    element: <OnBording />,
  },
  {
    path: "/x4",
    element: <Element />,
  },
  {
    path: "/x5",
    element: <ElementScreen />,
  },
  {
    path: "/welcome-backu95op1",
    element: <WelcomeBack />,
  },
  {
    path: "/x3",
    element: <ElementWrapper />,
  },
  {
    path: "/x1",
    element: <DivWrapper />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
