import { useEffect, useRef, useState } from "react";
import styles from "./PrivateChatModal.module.css";

interface PrivateChatModalProps {
  onClose: () => void;
}
const PrivateChatModal = ({ onClose }: PrivateChatModalProps) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>1</div>
    </div>
  );
};

export default PrivateChatModal;
