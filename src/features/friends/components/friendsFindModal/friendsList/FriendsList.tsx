import { useAppSelector } from "../../../../../app/store/hooks";
import UserName from "../../../../user/components/userName/UserName";
import styles from "./FriendsList.module.css";
import FriendsListItem from "./friendsListItem/FriendsListItem";

interface Friend {
  friendUsername: string;
}

interface FriendsListProps {
  friends: Friend[];
}

const FriendsList = ({ friends }: FriendsListProps) => {
  const onlineUserNames = useAppSelector((state) => state.userStatus.users);
  const onlineUsers = new Set(onlineUserNames);

  return (
    <aside className={styles.friendsColumn}>
      <h3 className={styles.columnTitle}>Друзья</h3>

      <div className={styles.friendsList}>
        {friends.length === 0 ? (
          <p className={styles.emptyText}>У вас пока нет друзей</p>
        ) : (
          friends.map((friend) => {
            const online = onlineUsers.has(friend.friendUsername);
            return (
              <FriendsListItem
                online={online}
                friendUsername={friend.friendUsername}
              />
            );
          })
        )}
      </div>
    </aside>
  );
};

export default FriendsList;
