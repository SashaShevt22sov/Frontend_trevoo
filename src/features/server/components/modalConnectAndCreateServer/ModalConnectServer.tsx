import styles from "./ModalConnectServer.module.css";

import { motion } from "framer-motion";
import {
  overlayVariants,
  modalVariants,
} from "../../../../assets/animations/modal.variants";

import { useState } from "react";

import { icons } from "../../../../shared/icons/icons";
import ModalTitle from "../../../../shared/ui/modalTitle/ModalTitle";
import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks";
import { closeModal } from "../../../../app/globalSlice/ModalSlice";

const ModalConnectServer = () => {
  const [link, setLink] = useState("");

  const ConnectServerIcon = icons.connectServer;

  const dispatch = useAppDispatch();
  const typeModalConnectServer = useAppSelector(
    (state) => state.modalSlice.type,
  );
  console.log("коннект модал", typeModalConnectServer);
  if (typeModalConnectServer !== "connectServerModal") return null;

  return (
    <motion.div
      className={styles.overlay}
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        backfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
      onClick={() => dispatch(closeModal())}
    >
      <motion.div
        className={styles.modal}
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        style={{
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <ModalTitle
            title="Подключение к серверу"
            titleSize="lg"
            iconPosition="right"
            icon={<ConnectServerIcon />}
            iconAnimation={true}
            showCloseButton={true}
            onClose={() => dispatch(closeModal())}
            iconColor="orange"
          />
        </div>

        <form className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="inviteLink">Ссылка-приглашение</label>
            <input
              id="inviteLink"
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="#"
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => dispatch(closeModal())}
            >
              Отмена
            </button>
            <button type="submit" className={styles.connectBtn}>
              Подключиться
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default ModalConnectServer;
