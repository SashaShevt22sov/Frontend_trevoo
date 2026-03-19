import styles from "./Notification.module.css";

import { icons } from "../../../shared/icons/icons";
import PopoverNotification from "./PopoverNotification/PopoverNotification";
import { useEffect, useRef, useState } from "react";
import { useAppSelector } from "../../../app/store/hooks";
import { useGetAllNoReadNotificationsQuery } from "../notificationApi";

const delayEnter = 150;
const delayLeave = 300;

const Notification = () => {
  const NotificationIcon = icons.notification;

  const [isOpenPopover, setIsOpenPopover] = useState<boolean>(false);
  const openTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: listNotification = [] } = useGetAllNoReadNotificationsQuery();
  console.log("Массив уведомлений ", listNotification);

  const openPopover = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }

    openTimeoutRef.current = setTimeout(() => {
      setIsOpenPopover(true);
    }, delayEnter);
  };

  const closePopover = () => {
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current);
    }

    closeTimeoutRef.current = setTimeout(() => {
      setIsOpenPopover(false);
    }, delayLeave);
  };

  const mouseEnter = () => {
    openPopover();
  };
  const mouseLeave = () => {
    closePopover();
  };
  useEffect(() => {
    return () => {
      if (openTimeoutRef.current) clearTimeout(openTimeoutRef.current);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);
  return (
    <div
      className={styles.containerNotification}
      onMouseEnter={mouseEnter}
      onMouseLeave={mouseLeave}
    >
      {listNotification?.length > 0 && (
        <span className={styles.lengthNotification}>
          {listNotification?.length}
        </span>
      )}

      <NotificationIcon className={styles.icon} />
      {isOpenPopover && <PopoverNotification />}
    </div>
  );
};

export default Notification;
