import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
} from "react-router-dom";
import { PublicRoutes } from "./PublicRoutes";
import { PrivateRoutes } from "./PrivateRoutes";

export const routes = createBrowserRouter(
  createRoutesFromElements(
    <>
      {PublicRoutes}
      {PrivateRoutes}
      <Route path="*" element={<Navigate to="/" replace />} />
    </>
  )
);
