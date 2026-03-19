import styles from "./app.module.css";

import { Routes, Route, Navigate } from "react-router-dom";

import MainPanel from "../widgets/mainPanel/MainPanel";

import LoginPage from "../pages/loginPage/LoginPage";
import RegisterPage from "../pages/registerPage/RegisterPage";

import AuthLayout from "./layouts/AuthLayout";
import OtpPage from "../pages/otpPage/OtpPage";

import PrivateLayout from "./layouts/PrivateLayout";
import ForgotPasswordPage from "../pages/forgotPasswordPage/ForgotPasswordPage";

import PublicRoute from "./routes/PublicRoute";
import PrivateRoute from "./routes/PrivateRoute";

import { useAppDispatch, useAppSelector } from "./store/hooks";
import { refreshAuth } from "../features/auth/authThunk";
import { useEffect } from "react";
import LoadingOverlay from "../shared/ui/loading/LoadingOverlay";
import ServerPanel from "../features/server/components/serverPanel/ServerPanel";

function App() {
  const dispatch = useAppDispatch();
  const { loading, isRefreshing } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!isRefreshing) {
      dispatch(refreshAuth());
    }
  }, [dispatch, isRefreshing]);

  if (!isRefreshing) {
    return <LoadingOverlay />;
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/auth/login" />} />

      <Route element={<PublicRoute />}>
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="verify" element={<OtpPage />} />
          <Route path="reset-password" element={<ForgotPasswordPage />} />
        </Route>
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<PrivateLayout />}>
          <Route path="/chat" element={<MainPanel />} />
          <Route
            path="/servers/:serverInviteCode"
            element={<ServerPanel />}
          ></Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
