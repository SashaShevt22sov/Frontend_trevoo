import { Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import LoadingOverlay from "../../shared/ui/loading/LoadingOverlay";

const AuthLayout = () => {
  const { loading } = useAppSelector((state) => state.auth);

  return (
    <>
      <Outlet />
      {loading && <LoadingOverlay />}
    </>
  );
};

export default AuthLayout;
