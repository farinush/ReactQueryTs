import type React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootDashboard from "../pages/RootDashboard.js";
import RootPage from "../pages/RootPage.js";
import DashboardHome from "../pages/DashboardHome.js";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "../utils/queryClient.js";
import Brands from "../pages/Brands.js";
import Cars from "../pages/Cars.js";
import PageContextProvider from "../utils/PageContext.js";

const router = createBrowserRouter([
  { path: "/", element: <RootPage /> },
  {
    path: "/dashboard",
    element: <RootDashboard />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "brands", element: <Brands /> },
      { path: "cars", element: <Cars /> },
    ],
  },
]);

const Component1: React.FC = () => {
  return (
    <PageContextProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </PageContextProvider>
  );
};

export default Component1;
