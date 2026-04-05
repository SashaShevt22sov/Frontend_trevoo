import styles from "./TooltipTop.module.css";
import { ReactNode } from "react";

interface TooltipTopProps {
  children: ReactNode;
  text: string;
  done?: boolean; // ------------------------- > когнда скопировано цвет меняет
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
        className={`
          ${styles.tooltip}
          ${done ? styles.done : ""}
          ${styles[position]}
        `}
      >
        {text}
      </span>
    </div>
  );
};

export default TooltipTop;
