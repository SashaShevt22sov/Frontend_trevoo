import styles from "./Settings.module.css";

import { icons } from "../../../shared/icons/icons";

import { useNavigate } from "react-router-dom";

interface SettingsProps {
  collapsed: boolean;
}

const Settings = ({ collapsed }: SettingsProps) => {
  const navigate = useNavigate();
  const SettingIcon = icons.settings;

  return (
    <div
      className={`${styles.containerSettings} ${collapsed ? styles.containerSettingsCollapsed : ""}`}
      onClick={() => navigate("/settings/profile")}
    >
      <SettingIcon className={styles.icon} />
      {!collapsed && <span className={styles.settingsText}>Настройки</span>}
    </div>
  );
};

export default Settings;
