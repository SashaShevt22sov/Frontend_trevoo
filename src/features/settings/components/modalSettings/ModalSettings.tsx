import styles from "./ModalSettings.module.css";

import { motion } from "framer-motion";

import { createPortal } from "react-dom";

import {
  overlayVariants,
  modalVariants,
} from "../../../../assets/animations/modal.variants";
import { useNavigate } from "react-router-dom";

interface ModalSettingsProps {
  children: React.ReactNode;
}
const ModalSettings = ({ children }: ModalSettingsProps) => {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate(-1);
  };
  return createPortal(
    <motion.div
      className={styles.overlay}
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={handleClose}
    >
      <motion.div
        className={styles.modal}
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button className={styles.close} onClick={handleClose}>
          ×
        </button>
      </motion.div>
    </motion.div>,
    document.body,
  );
};

export default ModalSettings;
