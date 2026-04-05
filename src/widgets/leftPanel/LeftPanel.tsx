import { useState } from "react";
import styles from "./LeftPanel.module.css";

import UserProfileBlock from "../../features/user/components/userProfileBlock/UserProfileBlock";
import Settings from "../../features/settings/components/Settings";
import Notification from "../../features/notification/components/Notification";
import ButtomExit from "../../features/user/components/buttomExit/ButtomExit";
import Friends from "../../features/friends/components/Friends";
import LogoTrevoo from "../../shared/ui/logoTrevoo/LogoTrevoo";

const LeftPanel = () => {
  // ====================================================> Инициализация state из localStorage
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem("leftPanelCollapsed");
    return saved ? JSON.parse(saved) : true;
  });

  // ============================================== >  Функция переключения collapse
  const handleCollapsed = () => {
    setCollapsed((prev: boolean) => {
      const next = !prev;
      localStorage.setItem("leftPanelCollapsed", JSON.stringify(next));
      return next;
    });
  };

  return (
    <div
      className={`${styles.containerLeftPanel} ${collapsed ? styles.containerLeftPanelCollapsed : ""}`}
    >
      <button className={styles.btnSwtich} onClick={handleCollapsed}>
        gfg
      </button>
      {/* Заголовок / Лого */}
      <div className={styles.header}>
        {collapsed ? (
          <LogoTrevoo />
        ) : (
          <span className={styles.title}>Trevoo</span>
        )}
      </div>

      {/* Профиль пользователя */}
      <div className={styles.profileSection}>
        <UserProfileBlock />
      </div>

      {/* Основное меню */}
      <nav className={styles.navigation}>
        <span
          className={`${styles.titleNavigation} ${collapsed ? styles.titleNavigationCollapsed : ""}`}
        >
          Menu
        </span>
        <ul className={styles.navList}>
          <li>
            <Friends collapsed={collapsed} />
          </li>
          <li>
            <Notification collapsed={collapsed} />
          </li>

          <li>
            <Settings collapsed={collapsed} />
          </li>
        </ul>
      </nav>
      <div className={styles.containerExist}>
        <ButtomExit />
      </div>
    </div>
  );
};

export default LeftPanel;
