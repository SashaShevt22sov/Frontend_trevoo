import { useAppSelector } from "../../../../app/store/hooks";
import { useGetFriendsQuery } from "../../friendsApi";

import FriendsBlock from "./friendsBlock/FriendsBlock";
import styles from "./FriendsContentBlock.module.css";

const FriendsContentBlock = () => {
  const { data: listFriends = [] } = useGetFriendsQuery();

  const onlineUserNames = useAppSelector((state) => state.userStatus.users);
  const onlineUsers = new Set(onlineUserNames);

  if (listFriends.length === 0) {
    return (
      <div className={styles.emptyFriendsList}>
        <p className={styles.emptyMessage}>Список друзей</p>
      </div>
    );
  }

  return (
    <div className={styles.friendsContentBlock}>
      {listFriends.map((friend) => {
        const isOnline = onlineUsers.has(friend.friendUsername);
        return (
          <FriendsBlock
            key={friend.friendId}
            friendId={friend.friendId}
            friendUsername={friend.friendUsername}
            online={isOnline}
          />
        );
      })}
    </div>
  );
};

export default FriendsContentBlock;
