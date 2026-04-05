import AddFriends from "./addFriends/AddFriends";
import styles from "./FriendsListContainer.module.css";
import OnlineFriends from "./onlineFriends/OnlineFriends";
import PendingFriends from "./pendingFriends/PendingFriends";

interface FriendsHeaderWindowProps {
  activeTab: "online" | "pending" | "addFriends";
}

const FriendsListContainer = ({ activeTab }: FriendsHeaderWindowProps) => {
  const renderContent = () => {
    switch (activeTab) {
      case "online":
        return <OnlineFriends />;
      case "pending":
        return <PendingFriends />;
      case "addFriends":
        return <AddFriends />;
    }
  };

  return (
    <div className={styles.containerFriendsListContainer}>
      {renderContent()}
    </div>
  );
};

export default FriendsListContainer;
