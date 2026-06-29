import { Route } from "react-router-dom";
import Layout from "../Layout";
import Dashboard from "../pages/Dashboard";
import History from "../pages/History";

// Private routes — wrapped inside Layout (Sidebar + Outlet)
export const PrivateRoutes = (
  <Route  element={<Layout />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/history" element={<History />} />
  </Route>
);
