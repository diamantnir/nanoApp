import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { DivWrapper } from "./screens/DivWrapper";
import { Element } from "./screens/Element";
import { ElementScreen } from "./screens/ElementScreen";
import { ElementWrapper } from "./screens/ElementWrapper";
import { Screen4 } from "./screens/Screen4";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <Element />,
  },
  {
    path: "/x1",
    element: <Element />,
  },
  {
    path: "/x2",
    element: <ElementScreen />,
  },
  {
    path: "/x4",
    element: <ElementWrapper />,
  },
  {
    path: "/x3",
    element: <DivWrapper />,
  },
  {
    path: "/x5",
    element: <Screen4 />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
