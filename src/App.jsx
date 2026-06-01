import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";

import RootLayout from "./routes/RootLayout";
import HomePage from "./pages/HomePage/HomePage";
import SpacecraftsPage from "./pages/SpacecraftsPage/SpacecraftsPage";
import SpacecraftPage from "./pages/SpacecraftPage/SpacecraftPage";
import BuildSpacecraftPage from "./pages/BuildSpacecraftPage/BuildSpacecraftPage";
import PlanetsPage from "./pages/PlanetsPage/PlanetsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "spacecrafts", element: <SpacecraftsPage /> },
      { path: "spacecrafts/new", element: <BuildSpacecraftPage /> },
      { path: "spacecrafts/:id", element: <SpacecraftPage /> },
      { path: "planets", element: <PlanetsPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;