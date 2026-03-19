import React from "react";
import { useAppSelector } from "../../../../../app/store/hooks";
import NotificationItem from "../NotificationItem/NotificationItem";
import { useGetAllNoReadNotificationsQuery } from "../../../notificationApi";

const NotificationList = () => {
  const { data: listNotification = [] } = useGetAllNoReadNotificationsQuery();
  return (
    <>
      {listNotification.map((noti) => (
        <NotificationItem key={noti.id} notification={noti} />
      ))}
    </>
  );
};

export default NotificationList;
