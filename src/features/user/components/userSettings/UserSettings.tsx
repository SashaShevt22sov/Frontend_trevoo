import styles from "./UserSettings.module.css";

import { icons } from "../../../../shared/icons/icons";

import TooltipTop from "../../../../shared/ui/tooltip/TooltipTop";

interface UserSettingsProps {
  openUserModalSettings: () => void;
}
const UserSettings = ({ openUserModalSettings }: UserSettingsProps) => {
  const SettingIcon = icons.settings;

  return (
    <TooltipTop text="Настройки пользователя">
      <div className={styles.containerSettings} onClick={openUserModalSettings}>
        <SettingIcon className={styles.icon} />
      </div>
    </TooltipTop>
  );
};

export default UserSettings;
