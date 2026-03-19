import styles from "./BottomPanel.module.css";

import { useState } from "react";

import { AnimatePresence } from "framer-motion";

import UserPanel from "../../features/user/components/userPanel/UserPanel";
import UserSettings from "../../features/user/components/userSettings/UserSettings";
import UserNotifications from "../../features/notification/components/userNotifications/UserNotifications";
import ModalUserSettings from "../../features/user/components/userSettings/ModalUserSettings";
import Notification from "../../features/notification/components/Notification";

const BottomPanel = () => {
  const [userSettingsModal, setUserSettingsModal] = useState(false); // ==== React state

  return (
    <footer className={styles.containerBottomPanel}>
      <UserPanel />
      <div className={styles.containerActions}>
        <UserSettings
          openUserModalSettings={() => setUserSettingsModal(true)}
        />
        <AnimatePresence>
          {userSettingsModal && (
            <ModalUserSettings onClose={() => setUserSettingsModal(false)} />
          )}
        </AnimatePresence>
        <Notification />
      </div>
    </footer>
  );
};

export default BottomPanel;
