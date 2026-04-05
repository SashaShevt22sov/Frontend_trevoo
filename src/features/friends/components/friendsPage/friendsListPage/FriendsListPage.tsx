import { useGetFriendsQuery } from "../../../friendsApi";
import FriendsListItemPage from "./friendsListItemPage/FriendsListItemPage";
import FriendsListLoadingSkelet from "./friendsListLoadingSkelet/FriendsListLoadingSkelet";
import styles from "./FriendsListPage.module.css";

const FriendsListPage = () => {
  const { data: friends = [], isLoading, isError } = useGetFriendsQuery();

  return (
    <div className={styles.containerFriendsListPage}>
      <h1 className={styles.titleFriendsListPage}>Друзья</h1>
      <div className={styles.containerItem}>
        {isLoading && <FriendsListLoadingSkelet />}
        {friends.map((friend) => (
          <FriendsListItemPage key={friend.friendId} friend={friend} />
        ))}
      </div>
    </div>
  );
};

export default FriendsListPage;
