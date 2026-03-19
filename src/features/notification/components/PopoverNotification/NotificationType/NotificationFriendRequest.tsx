import styles from "./NotificationFriendRequest.module.css";

import type { NotificationAllResponse } from "../../../notification.type";
import {
  useAcceptFriendRequestMutation,
  useCancelAddFriendMutation,
} from "../../../../friends/friendsApi";
import { useState } from "react";

interface NotificationFriendRequestProps {
  notification: NotificationAllResponse;
}

const NotificationFriendRequest = ({
  notification,
}: NotificationFriendRequestProps) => {
  const [acceptFriendRequest, { isLoading: isAccepting }] =
    useAcceptFriendRequestMutation();
  const [cancelFriendRequest, { isLoading: isCancelling }] =
    useCancelAddFriendMutation();

  const [status, setStatus] = useState<"pending" | "accepted" | "cancelled">(
    "pending",
  );

  const handleAcceptFriendRequest = async () => {
    const username = notification.senderUsername;

    try {
      await acceptFriendRequest({ friendUsername: username }).unwrap();
      setStatus("accepted");
    } catch (error) {
      console.error("Ошибка принятия заявки:", error);
    }
  };

  const handleCancelFriendRequest = async () => {
    const username = notification.senderUsername;
    console.log("username");

    try {
      await cancelFriendRequest({ friendUsername: username }).unwrap();
      setStatus("cancelled");
    } catch (error) {
      console.error("Ошибка отклонения заявки:", error);
    }
  };

  return (
    <div className={styles.containerNotificationFriendRequest}>
      <div className={styles.containerTitle}>
        <span className={styles.titleFriendsRequest}>
          {notification.title || "Заявка в друзья"}
        </span>
        <span className={styles.status}>
          {status === "pending"
            ? "Ожидает"
            : status === "accepted"
              ? "Принято"
              : "Отклонено"}
        </span>
        <span className={styles.time}>{"2:15"}</span>
      </div>

      <div className={styles.containerInfoUser}>
        <div className={styles.containerAvatarAndUserName}>
          <span className={styles.avatar}>avatar</span>
          <span className={styles.username}>{notification.senderUsername}</span>
        </div>

        {status === "pending" && (
          <div className={styles.containerBtn}>
            <button
              className={styles.btnAccept}
              onClick={handleAcceptFriendRequest}
              disabled={isAccepting || isCancelling}
            >
              Принять
            </button>
            <button
              className={styles.btnCancel}
              onClick={handleCancelFriendRequest}
              disabled={isAccepting || isCancelling}
            >
              Отклонить
            </button>
          </div>
        )}

        {status === "accepted" && (
          <span className={styles.statusMessage}>Вы приняли заявку</span>
        )}
        {status === "cancelled" && (
          <span className={styles.statusMessage}>Вы отклонили заявку</span>
        )}
      </div>
    </div>
  );
};

export default NotificationFriendRequest;
