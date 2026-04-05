import { NavLink } from "react-router-dom";
import styles from "./SettingsSidebar.module.css";
import ButtomExit from "../../../../../user/components/buttomExit/ButtomExit";
import { icons } from "../../../../../../shared/icons/icons";

const SettingsSidebar = () => {
  const ProfileIcon = icons.profile;
  const SecurityIcon = icons.security;
  return (
    <div className={styles.containerSideBar}>
      <span className={styles.title}>Настройки пользователя</span>

      <NavLink
        to="/settings/profile"
        className={({ isActive }) =>
          `${styles.link} ${isActive ? styles.active : ""}`
        }
      >
        <ProfileIcon className={styles.icon} />
        Моя учетная запись
      </NavLink>

      <NavLink
        to="/settings/security"
        className={({ isActive }) =>
          `${styles.link} ${isActive ? styles.active : ""}`
        }
      >
        <SecurityIcon className={styles.icon} />
        Конфиденциальность
      </NavLink>

      <div className={styles.bottom}>
        <ButtomExit />
      </div>
    </div>
  );
};

export default SettingsSidebar;
