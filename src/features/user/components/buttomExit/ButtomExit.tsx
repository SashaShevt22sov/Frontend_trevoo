import styles from "./ButtomExit.module.css";
import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks";
import { logoutUser } from "../../../auth/authThunk";
import { useNavigate } from "react-router-dom";

const ButtomExit = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch (error) {
      console.error("Ошибка при выходе:", error);

      navigate("/login");
    }
  };
  return (
    <div className={styles.containerBtnExit}>
      <button onClick={handleLogout} className={styles.btnExit}>
        {loading ? "Выход..." : "Выход"}
      </button>
    </div>
  );
};

export default ButtomExit;
