import styles from "./Friends.module.css";
import { icons } from "../../../shared/icons/icons";
import { useLocation, useNavigate } from "react-router-dom";
interface FriendsProps {
  collapsed: boolean; // ---------------------- > Флаг сужения
}

const Friends = ({ collapsed }: FriendsProps) => {
  const FriendsIcon = icons.friends;

  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === "/friends") return;
    navigate("/friends");
  };
  return (
    <div
      className={`${styles.containerIcon} ${collapsed ? styles.containerIconCollapsed : ""} `}
      onClick={handleClick}
    >
      <FriendsIcon
        className={`${styles.icon}  ${collapsed ? styles.iconCollapsed : ""} `}
      />
      {!collapsed && <span className={styles.textFriends}>Друзья</span>}
    </div>
  );
};

export default Friends;
