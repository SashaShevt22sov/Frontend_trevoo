import { useState } from "react";
import FriendsContentBlock from "../../features/friends/components/friendsContentBlock/FriendsContentBlock";
import FriendsFindButton from "../../features/friends/components/friendsFindButton/FriendsFindButton";
import styles from "./LeftPanel.module.css";
import FriendsFindModal from "../../features/friends/components/friendsFindModal/FriendsFindModal";
import { Portal } from "../../features/Portal/Portal";

const LeftPanel = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  return (
    <div className={styles.containerLeftPanel}>
      {isOpenModal && (
        <Portal>
          <FriendsFindModal onClose={() => setIsOpenModal(false)} />
        </Portal>
      )}
      <FriendsContentBlock />
      <FriendsFindButton open={() => setIsOpenModal(true)} />
    </div>
  );
};

export default LeftPanel;
