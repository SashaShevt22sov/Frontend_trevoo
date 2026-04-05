import { useAppDispatch } from "../../../../app/store/hooks";
import styles from "./CreateServerBtn.module.css";
import { openModal } from "../../../../app/globalSlice/ModalSlice";
import { icons } from "../../../../shared/icons/icons";

const CreateServerBtn = () => {
  const CreateServerIcon = icons.createServer;
  const dispatch = useAppDispatch();
  return (
    <div
      className={styles.containerCreateServer}
      onClick={() => dispatch(openModal("createServerModal"))}
    >
      <CreateServerIcon className={styles.icon} /> Создать сервер
    </div>
  );
};

export default CreateServerBtn;
