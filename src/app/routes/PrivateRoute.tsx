import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import LoadingOverlay from "../../shared/ui/loading/LoadingOverlay";

const PrivateRoute = () => {
  const { isAuthenticated, loading } = useAppSelector((state) => state.auth);

  if (loading) return <LoadingOverlay />;

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
