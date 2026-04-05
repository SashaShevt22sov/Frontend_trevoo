import ModalSettings from "../ModalSettings";
import ProfileSettings from "./settingsComponents/ProfileSettings";
import SecuritySettings from "./settingsComponents/SecuritySettings";
import styles from "./SettingsPage.module.css";
import SettingsSidebar from "./settingsSidebar/SettingsSidebar";
import { Route, Routes, useLocation } from "react-router-dom";

const titleMap: Record<string, string> = {
  "/settings/profile": "Моя учетная запись",

  "/settings/security": "Конфиденциальность",
};

const SettingsPage = () => {
  const location = useLocation();
  const currentTitle = titleMap[location.pathname] || "Settings";
  return (
    <ModalSettings>
      <div className={styles.containerSettingsPage}>
        <SettingsSidebar />
        <div className={styles.containerRight}>
          <span className={styles.titleRight}>{currentTitle}</span>
          <Routes>
            <Route path="profile" element={<ProfileSettings />} />
            <Route path="security" element={<SecuritySettings />} />
          </Routes>
        </div>
      </div>
    </ModalSettings>
  );
};

export default SettingsPage;
