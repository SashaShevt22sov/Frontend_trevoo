import { useState } from "react";
import FriendsHeaderWindow from "./friendsHeaderWindow/FriendsHeaderWindow";
import FriendsListContainer from "./friendsListContainer/FriendsListContainer";
import styles from "./FriendsWindow.module.css";

const FriendsWindow = () => {
  const [activeTab, setActiveTab] = useState<
    "online" | "pending" | "addFriends"
  >("online"); // ---------- > состояние активной кнопки

  return (
    <div className={styles.containerFriendsWindow}>
      <div className={styles.containerFriendsWindowHeader}>
        <FriendsHeaderWindow filterTab={setActiveTab} activeTab={activeTab} />
      </div>
      <div className={styles.containerFriendsWindowContainer}>
        <FriendsListContainer activeTab={activeTab} />
      </div>
    </div>
  );
};

export default FriendsWindow;
