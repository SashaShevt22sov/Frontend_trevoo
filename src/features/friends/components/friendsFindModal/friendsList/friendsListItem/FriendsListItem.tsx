import UserName from "../../../../../user/components/userProfileBlock/userName/UserName";
import UserStatus from "../../../../../user/components/userStatus/UserStatus";
import styles from "./FriendsListItem.module.css";
interface FriendsListItemProps {
  friendUsername: string;
  online: boolean;
}

const FriendsListItem = ({ friendUsername, online }: FriendsListItemProps) => {
  return (
    <div className={styles.containerFriendsListItem}>
      <div className={styles.containerUserInfo}>
        <div className={styles.containerAvatar}></div>
        <div className={styles.containerUsername}>
          <UserName status={true} username={friendUsername} />
        </div>
      </div>
    </div>
  );
};

export default FriendsListItem;
