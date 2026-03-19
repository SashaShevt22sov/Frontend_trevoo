import { useAppSelector } from "../../../../app/store/hooks";
import styles from "./UserStatus.module.css";

interface UserStatusProps {
  online: boolean;
  variant?: "dot" | "text";
}

const UserStatus: React.FC<UserStatusProps> = ({ online, variant = "dot" }) => {
  console.log(styles);
  console.log("ONLINE STATUS:", online);
  if (variant === "text") {
    return <span>{online ? "В сети" : "Не в сети"}</span>;
  }

  return (
    <span
      className={`${styles.status} ${online ? styles.online : styles.offline}`}
    ></span>
  );
};

export default UserStatus;
