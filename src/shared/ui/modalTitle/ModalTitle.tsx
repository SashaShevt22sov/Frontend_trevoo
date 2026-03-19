import styles from "./ModalTitle.module.css";

import { icons } from "../../icons/icons";

export type TitlePosition = "left" | "center";
export type IconPosition = "left" | "right";

interface ModalTitleProps {
  title: string;
  icon?: React.ReactNode;
  titlePosition?: TitlePosition;
  iconPosition?: IconPosition;
  showCloseButton?: boolean;
  onClose?: () => void;
  titleSize?: "lg" | "xl" | "2xl";
  fontWeight?: "medium" | "semibold";
  iconAnimation?: boolean;
  iconColor?: "orange" | "green";
}

const ModalTitle = ({
  title,
  icon,
  titlePosition = "left",
  iconPosition = "left",
  showCloseButton = false,
  onClose,
  iconAnimation = false,
  titleSize = "xl",
  fontWeight = "medium",
  iconColor = "green",
}: ModalTitleProps) => {
  const CloseBtn = icons.closeBtn;

  const getTitleClass = () => {
    let sizeClass = "";

    switch (titleSize) {
      case "lg":
        sizeClass = styles.titleLg;
      case "xl":
        sizeClass = styles.titleXl;
        break;
      case "2xl":
        sizeClass = styles.title2Xl;
        break;
    }

    let weightClass = "";
    switch (fontWeight) {
      case "medium":
        weightClass = styles.weightMedium;
        break;
      case "semibold":
        weightClass = styles.weightSemibold;
        break;
    }
    return `${styles.title} ${sizeClass} ${weightClass}`;
  };

  return (
    <div
      className={`${styles.containerModalTitle} ${styles["position-" + titlePosition]}`}
    >
      <div className={styles.titleWrapper}>
        {icon && iconPosition === "left" && (
          <span
            className={`${styles.icon} ${styles.iconLeft} ${iconAnimation ? styles.iconBlink : ""} 
            ${iconColor === "orange" ? styles.iconColorOrange : styles.iconColorGreen}`}
          >
            {icon}
          </span>
        )}
        <h2 className={getTitleClass()}>{title}</h2>
        {icon && iconPosition === "right" && (
          <span
            className={`${styles.icon} ${styles.iconRight} ${iconAnimation ? styles.iconBlink : ""} 
            ${iconColor === "orange" ? styles.iconColorOrange : styles.iconColorGreen}`}
          >
            {icon}
          </span>
        )}
      </div>

      {showCloseButton && onClose && (
        <button className={styles.btnClose} onClick={onClose}>
          <CloseBtn />
        </button>
      )}
    </div>
  );
};

export default ModalTitle;
