import NotificationFriendRequest from "../NotificationType/NotificationFriendRequest";

import type { NotificationAllResponse } from "../../../notification.type";

interface NotificationItemProps {
  notification: NotificationAllResponse;
}

const componentsMap: Record<
  NotificationAllResponse["type"],
  React.FC<{ notification: NotificationAllResponse }>
> = {
  FRIEND_REQUEST: NotificationFriendRequest,
};

const NotificationItem = ({ notification }: NotificationItemProps) => {
  const Component = componentsMap[notification.type];

  if (!Component) return null;

  return <Component notification={notification} />;
};

export default NotificationItem;
