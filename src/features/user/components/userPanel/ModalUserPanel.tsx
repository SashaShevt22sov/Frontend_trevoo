import styles from "./ModalUserPanel.module.css";

import { motion } from "framer-motion";
import { modalVariants2 } from "../../../../assets/animations/modal.variants";

import UserName from "../userName/UserName";
import UserAvatar from "../userAvatar/UserAvatar";

import { useAppSelector } from "../../../../app/store/hooks";
import UserSettings from "../userSettings/UserSettings";

interface ModalUserPanelProps {
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const ModalUserPanel = ({
  onMouseEnter,
  onMouseLeave,
}: ModalUserPanelProps) => {
  const { user } = useAppSelector((state) => state.auth);
  return (
    <motion.div
      className={styles.modal}
      variants={modalVariants2}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        backfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.header}>
        <div className={styles.containerAvatar}>
          <UserAvatar src={user?.avatarUrl} size={200} switchAvatar={true} />
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.username}>
          <UserName textWrap={true} icon={true} />
        </div>
      </div>
    </motion.div>
  );
};

export default ModalUserPanel;
