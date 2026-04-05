import styles from "./UserProfileBlock.module.css";
import UserName from "./userName/UserName";
import UserAvatar from "./userAvatar/UserAvatar";
import { useAppSelector } from "../../../../app/store/hooks";

const UserProfileBlock = () => {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <div className={styles.containerUserPanel}>
      {/* Аватар */}
      <div className={styles.containerAvatar}>
        <UserAvatar src={user?.avatarUrl} />
      </div>

      {/* Имя + статус */}
      <div className={styles.containerUsername}>
        <UserName username={user?.username} status={true} iconCopy={true} />
      </div>

      {/* Если в будущем нужно добавить что-то снизу (например, кнопки или онлайн-индикатор) — можно добавить третий блок */}
      {/* Сейчас убираем пустой div */}
    </div>
  );
};

export default UserProfileBlock;
