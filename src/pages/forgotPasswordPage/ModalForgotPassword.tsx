import styles from "./ModalForgotPassword.module.css";

import { icons } from "../../shared/icons/icons";

import { motion } from "framer-motion";
import {
  modalVariants,
  overlayVariants,
} from "../../assets/animations/modal.variants";
import { useEffect } from "react";
import ModalTitle from "../../shared/ui/modalTitle/ModalTitle";

interface ModalForgotPassword {
  onClose: () => void;
}

const ModalForgotPassword = ({ onClose }: ModalForgotPassword) => {
  const MailIcon = icons.mail;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [onClose]);

  return (
    <motion.div
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={styles.overlay}
    >
      <motion.span
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        style={{
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
        className={styles.modal}
      >
        <ModalTitle
          title="Проверьте почту"
          titlePosition="left"
          titleSize="xl"
          fontWeight="semibold"
          icon={<MailIcon />}
          iconPosition="left"
          showCloseButton={true}
          onClose={onClose}
        />
        <p>
          Мы отправили письмо на вашу почту,
          <br /> с инструкциями для восстановления пароля{" "}
        </p>
        <button className={styles.btnOk} onClick={onClose}>
          Окей
        </button>
      </motion.span>
    </motion.div>
  );
};

export default ModalForgotPassword;
