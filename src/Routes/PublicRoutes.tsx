import {  Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import TranslationPage from "../pages/TranslationPage";
import LoginPage from "../pages/LoginPage"; 
import ResetPassword from "../pages/ResetPassword";
import RegisterPage from "../pages/RegisterPage";

// Public routes — accessible without authentication
export const PublicRoutes = (
  <>
  <Route  path="/" element={<LandingPage />} />
  <Route  path="/translationpage" element={<TranslationPage />} />
  <Route  path="/login" element={<LoginPage />} />
  <Route  path="/reset-password" element={<ResetPassword />} />
  <Route  path="/register" element={<RegisterPage />} />
  </>
);
