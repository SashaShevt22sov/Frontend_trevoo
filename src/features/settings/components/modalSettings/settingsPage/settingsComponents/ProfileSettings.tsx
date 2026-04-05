import { useAppSelector } from "../../../../../../app/store/hooks";
import UserName from "../../../../../user/components/userProfileBlock/userName/UserName";
import styles from "./ProfileSettings.module.css";
import { icons } from "../../../../../../shared/icons/icons";
import TooltipTop from "../../../../../../shared/ui/tooltip/TooltipTop";

const ProfileSettings = () => {
  const WarningIcons = icons.Warning;
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className={styles.containerProfileSettings}>
      <div className={styles.profileCard}>
        <div className={styles.containerAvatar}>
          <div className={styles.avatar}>Avatar</div>
          <div className={styles.wrapperBtn}>
            <button>Изменить</button>
          </div>
        </div>

        {/* Информация */}
        <div className={styles.info}>
          <div className={styles.containerUsername}>
            <div className={styles.wrapperActions}>
              <span className={styles.smallTitle}>Имя пользователя: </span>
              <UserName username={user?.username} status={false} />
            </div>
            <div className={styles.wrapperBtn}>
              <TooltipTop text="Временно нельзя изменить ">
                <WarningIcons className={styles.iconWarning} />
              </TooltipTop>
            </div>
          </div>

          <div className={styles.containerEmail}>
            <div className={styles.wrapperActions}>
              <span className={styles.smallTitle}>Электронная почта</span>
              {user?.email}
            </div>
            <div className={styles.wrapperBtn}>
              <button>Изменить</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
