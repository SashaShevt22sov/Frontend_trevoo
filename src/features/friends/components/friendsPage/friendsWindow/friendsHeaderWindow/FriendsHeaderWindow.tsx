import styles from "./FriendsHeaderWindow.module.css";

interface FriendsHeaderWindowProps {
  filterTab: (tab: "online" | "pending" | "addFriends") => void;
  activeTab: "online" | "pending" | "addFriends";
}

const FriendsHeaderWindow = ({
  filterTab,
  activeTab,
}: FriendsHeaderWindowProps) => {
  return (
    <div className={styles.containerFriendsHeaderWindow}>
      <div className={styles.containerBtnActions}>
        <button
          onClick={() => filterTab("online")}
          className={activeTab === "online" ? styles.active : ""}
        >
          В сети
        </button>

        <button
          onClick={() => filterTab("pending")}
          className={activeTab === "pending" ? styles.active : ""}
        >
          Ожидает
        </button>
      </div>

      <div className={styles.containerBtnAddFriends}>
        <button
          onClick={() => filterTab("addFriends")}
          className={activeTab === "addFriends" ? styles.activeAdd : ""}
        >
          Добавить в друзья
        </button>
      </div>
    </div>
  );
};

export default FriendsHeaderWindow;
