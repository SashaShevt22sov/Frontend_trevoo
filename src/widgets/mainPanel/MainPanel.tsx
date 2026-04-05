import styles from "./MainPanel.module.css";

import type { FriendInfo } from "../../features/friends/friends.types";

import { useAppDispatch, useAppSelector } from "../../app/store/hooks";

import { useGetFriendsQuery } from "../../features/friends/friendsApi";

import CreateServerBtn from "../../features/server/components/btnConnectAndCreateServer/CreateServerBtn";
import ConnectServerBtn from "../../features/server/components/btnConnectAndCreateServer/ConnectServerBtn";

const MainPanel = () => {
  const flashMessage = useAppSelector((state) => state.infoPanel.flashMessage); //=== Redux
  const dispatch = useAppDispatch(); //==============================================

  const { data: friendsData } = useGetFriendsQuery();
  const friends: FriendInfo[] = friendsData ?? [];

  return (
    <div className={styles.containerMainPanel}>
      <div className={styles.containerCenterBlock}>1</div>
      <div className={styles.containerBottomBlock}>
        <CreateServerBtn />
        <ConnectServerBtn />
      </div>
    </div>
  );
};

export default MainPanel;
