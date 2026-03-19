import styles from "./ErrorPanel.module.css";

import { icons } from "../../../icons/icons";
import { motion, AnimatePresence } from "framer-motion";

import { panelVariants } from "../../../../assets/animations/modal.variants";
import { useAppDispatch } from "../../../../app/store/hooks";
import { clearError } from "../../../../features/auth/authSlice";
interface ErrorPanelProps {
  message?: string | null;
}

const ErrorPanel = ({ message }: ErrorPanelProps) => {
  if (!message) return;
  const dispatch = useAppDispatch();
  const ErrorIcon = icons.Error;
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        backfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
      className={styles.containerError}
    >
      <ErrorIcon className={styles.icon} />
      {message}
      <span onClick={() => dispatch(clearError())} className={styles.btnClose}>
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
    </motion.div>
  );
};

export default ErrorPanel;
