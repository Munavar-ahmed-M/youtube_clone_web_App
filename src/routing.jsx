import { createBrowserRouter } from "react-router-dom";
import Body from "./components/Body";
import App from "./App";
import WatchPage from "./components/WatchPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "",
        element: <Body />,
      },
      {
        path: "watch",
        element: <WatchPage />,
      },
    ],
  },
]);

export default router;
