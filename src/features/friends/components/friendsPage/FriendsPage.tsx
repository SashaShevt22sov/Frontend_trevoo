import FriendsListPage from "./friendsListPage/FriendsListPage";
import styles from "./FriendsPage.module.css";
import FriendsWindow from "./friendsWindow/FriendsWindow";

const FriendsPage = () => {
  return (
    <div className={styles.containerFriendsPage}>
      <div className={styles.containerFriendsList}>
        <FriendsListPage />
      </div>
      <div className={styles.containerFriendsWindow}>
        <FriendsWindow />
      </div>
    </div>
  );
};

export default FriendsPage;
