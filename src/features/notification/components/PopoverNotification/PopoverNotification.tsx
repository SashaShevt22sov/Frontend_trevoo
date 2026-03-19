import styles from "./PopoverNotification.module.css";

import { icons } from "../../../../shared/icons/icons";
import TooltipTop from "../../../../shared/ui/tooltip/TooltipTop";
import NotificationList from "./NotificationList/NotificationList";

const PopoverNotification = () => {
  const CloseIcon = icons.closeBtn;
  const ClearNotification = icons.clearNotification;

  return (
    <div className={styles.containerPopoverNotification}>
      <div className={styles.containerTitle}>
        <TooltipTop text="Очистить все уведомления" position="left">
          <span className={styles.readAllBtn}>
            <ClearNotification />
          </span>
        </TooltipTop>
        <span className={styles.title}>Уведомления</span>
        <span className={styles.closeBtn}>
          <CloseIcon />
        </span>
      </div>
      <div className={styles.containerContentNotification}>
        <NotificationList />
      </div>
    </div>
  );
};

export default PopoverNotification;
