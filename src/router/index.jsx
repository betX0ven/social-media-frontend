import { createBrowserRouter } from "react-router-dom";

import BaseLayout from "../layouts/base";

const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    id: "root",
  },
]);

export default router;
