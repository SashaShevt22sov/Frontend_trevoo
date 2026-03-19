import { motion, AnimatePresence } from "framer-motion";
import styles from "./WarningPanel.module.css";
import { icons } from "../../../../shared/icons/icons";
import { panelVariants } from "../../../../assets/animations/modal.variants";
interface WarningPanelProps {
  message: string;
}

const WarningPanel = ({ message }: WarningPanelProps) => {
  const WarningIcon = icons.Warning;

  return (
    <AnimatePresence>
      <motion.div
        className={styles.containerWarning}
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
        <WarningIcon className={styles.icon} />
        <span className={styles.message}>{message}</span>
      </motion.div>
    </AnimatePresence>
  );
};

export default WarningPanel;
