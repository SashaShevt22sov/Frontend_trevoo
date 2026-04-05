import styles from "./SkeletonBlockServer.module.css";
import { icons } from "../../../../shared/icons/icons";
import { openModal } from "../../../../app/globalSlice/ModalSlice";
import { useAppDispatch } from "../../../../app/store/hooks";
import TooltipTop from "../../../../shared/ui/tooltip/TooltipTop";

const SkeletonBlockServer = () => {
  const CreateServerIcon = icons.addFile;

  const dispatch = useAppDispatch();
  return (
    <TooltipTop text="Создать сервер" position="left">
      <div
        className={styles.containerSkeleton}
        onClick={() => dispatch(openModal("createServerModal"))}
      >
        <CreateServerIcon className={styles.icon} />
      </div>
    </TooltipTop>
  );
};

export default SkeletonBlockServer;
