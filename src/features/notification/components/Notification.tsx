import styles from "./Notification.module.css";

import { icons } from "../../../shared/icons/icons";

import { useGetAllNoReadNotificationsQuery } from "../notificationApi";
import { useLocation, useNavigate } from "react-router-dom";

interface NotificationProps {
  collapsed: boolean;
}

const Notification = ({ collapsed }: NotificationProps) => {
  const NotificationIcon = icons.notification;

  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === "/notifications") return;
    navigate("/notifications");
  };

  const { data: listNotification = [] } = useGetAllNoReadNotificationsQuery();
  console.log("Массив уведомлений ", listNotification);

  return (
    <div
      className={`${styles.containerNotification} ${collapsed ? styles.containerNotificationCollapsed : ""}`}
      onClick={handleClick}
    >
      {listNotification?.length > 0 && (
        <span className={styles.lengthNotification}>
          {listNotification?.length}
        </span>
      )}

      <NotificationIcon className={styles.icon} />

      {!collapsed && (
        <span className={styles.textNotifications}>Уведомления</span>
      )}
    </div>
  );
};

export default Notification;
