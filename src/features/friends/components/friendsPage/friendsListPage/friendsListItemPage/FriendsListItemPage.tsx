import PrivateChat from "../../../../../privateChat/components/PrivateChat";
import styles from "./FriendsListItemPage.module.css";
import type { FriendInfo } from "../../../../friends.types";
interface FriendsListItemPageProps {
  friend: FriendInfo;
}

const FriendsListItemPage = ({ friend }: FriendsListItemPageProps) => {
  if (!friend) return null;
  return (
    <div className={styles.containerFriendsListItem}>
      <div className={styles.containerInfoUser}>
        <span>{friend.friendUsername}</span>
        <span></span>
      </div>
      <div className={styles.actions}>
        <span>иконка чата</span>
        <span>три точки "потому будем небольшую модалку открывать"</span>
      </div>
    </div>
  );
};

export default FriendsListItemPage;
