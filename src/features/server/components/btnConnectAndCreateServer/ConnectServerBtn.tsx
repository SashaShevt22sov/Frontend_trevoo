import styles from "./ConnectServerBtn.module.css";
import { icons } from "../../../../shared/icons/icons";
import { openModal } from "../../../../app/globalSlice/ModalSlice";
import { useAppDispatch } from "../../../../app/store/hooks";

const ConnectServerBtn = () => {
  const ConnectServerIcon = icons.connectServer;
  const dispatch = useAppDispatch();
  return (
    <div
      className={styles.containerConnectServer}
      onClick={() => dispatch(openModal("connectServerModal"))}
    >
      <ConnectServerIcon className={styles.icon} /> Подключиться к серверу
    </div>
  );
};

export default ConnectServerBtn;
