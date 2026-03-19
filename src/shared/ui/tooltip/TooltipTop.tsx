import styles from "./TooltipTop.module.css";
import { ReactNode } from "react";

interface TooltipTopProps {
  children: ReactNode;
  text: string;
  done?: boolean;
  position?: "right" | "top" | "left";
}

const TooltipTop = ({
  children,
  text,
  done = false,
  position = "top",
}: TooltipTopProps) => {
  return (
    <div className={styles.containerTooltip}>
      {children}
      <span
        className={`${styles.tooltip} 
        ${done ? styles.done : ""}
        ${position === "right" ? styles.right : ""}
        ${position === "left" ? styles.left : ""}`}
      >
        {text}
      </span>
    </div>
  );
};

export default TooltipTop;
