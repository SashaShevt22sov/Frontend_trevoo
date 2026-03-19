import styles from "./SuccessPanel.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { panelVariants } from "../../../../assets/animations/modal.variants";
import { useState, useEffect } from "react";
import { icons } from "../../../../shared/icons/icons";

interface SuccessPanelProps {
  message?: string;
  position?: "top-center" | "top-right" | "top-left";
  autoClose?: boolean;
  autoCloseDelay?: number;
  onClose?: () => void;
  showCloseButton?: boolean;
}

const SuccessPanel = ({
  message,
  position = "top-center",
  autoClose = true,
  autoCloseDelay = 3000,
  onClose,
  showCloseButton = true,
}: SuccessPanelProps) => {
  const [visible, setVisible] = useState(true);

  const SuccessIcon = icons.Success;

  useEffect(() => {
    if (autoClose && visible) {
      const timer = setTimeout(() => {
        setVisible(false);
        onClose?.();
      }, autoCloseDelay);

      return () => clearTimeout(timer);
    }
  }, [autoClose, autoCloseDelay, visible, onClose]);

  const closePanel = () => {
    setVisible(false);
    onClose?.();
  };

  if (!visible) return null;

  const positionClass = styles[`position-${position}`];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className={`${styles.modal} ${positionClass}`}
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        style={{
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
      >
        <SuccessIcon className={styles.icon} />

        <span className={styles.message}>{message}</span>

        {showCloseButton && (
          <span onClick={closePanel} className={styles.btnClose}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </span>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default SuccessPanel;
