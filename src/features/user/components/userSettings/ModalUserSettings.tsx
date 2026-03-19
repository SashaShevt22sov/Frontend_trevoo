import styles from "./ModalUserSettings.module.css";

import { motion } from "framer-motion";

import { createPortal } from "react-dom";
import { useState } from "react";

import {
  overlayVariants,
  modalVariants,
} from "../../../../assets/animations/modal.variants";
import ButtomExit from "../buttomExit/ButtomExit";

interface ModalUserSettingsProps {
  onClose: () => void;
}

const settingsOptions = ["Профиль", "Микрофон", "Уведомления", "Тема"];

const ModalUserSettings = ({ onClose }: ModalUserSettingsProps) => {
  const [activeOption, setActiveOption] = useState(settingsOptions[0]);

  return createPortal(
    <motion.div
      className={styles.overlay}
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose}
    >
      <motion.div
        className={styles.modal}
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.content}>
          <div className={styles.sidebar}>
            {settingsOptions.map((option) => (
              <div
                key={option}
                className={`${styles.option} ${activeOption === option ? styles.active : ""}`}
                onClick={() => setActiveOption(option)}
              >
                {option}
              </div>
            ))}
            <ButtomExit />
          </div>

          <div className={styles.details}>
            <h2>{activeOption}</h2>
            {activeOption === "Профиль" && (
              <p>Измените имя, аватар и статус.</p>
            )}
            {activeOption === "Микрофон" && (
              <p>Выберите устройство и уровень громкости.</p>
            )}
            {activeOption === "Уведомления" && (
              <p>Настройте уведомления и звуки.</p>
            )}
            {activeOption === "Тема" && <p>Смените светлую или тёмную тему.</p>}
          </div>
        </div>

        <button className={styles.close} onClick={onClose}>
          ×
        </button>
      </motion.div>
    </motion.div>,
    document.body,
  );
};

export default ModalUserSettings;
