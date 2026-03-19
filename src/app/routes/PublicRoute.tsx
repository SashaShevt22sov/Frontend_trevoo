import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import LoadingOverlay from "../../shared/ui/loading/LoadingOverlay";

const PublicRoute = () => {
  const { isAuthenticated, loading } = useAppSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/chat" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
