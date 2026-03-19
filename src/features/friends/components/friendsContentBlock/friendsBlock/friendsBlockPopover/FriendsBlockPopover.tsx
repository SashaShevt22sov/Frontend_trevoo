import { motion } from "framer-motion";
import styles from "./FriendsBlockPopover.module.css";
import UserName from "../../../../../user/components/userName/UserName";
import PrivateChat from "../../../../../privateChat/components/PrivateChat";
import UserAvatar from "../../../../../user/components/userAvatar/UserAvatar";

interface FriendsBlockPopoverProps {
  friendUsername: string;
  friendId: number;
  style: React.CSSProperties;
}

const FriendsBlockPopover = ({
  friendId,
  friendUsername,
  style,
}: FriendsBlockPopoverProps) => {
  return (
    <motion.div
      className={styles.containerFriendsBlockPopover}
      style={{
        ...style,
        transform: "translate(-50%, -50%)",
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className={styles.containerAvatar}>
        <UserAvatar />
      </div>
      <div className={styles.containerUsername}>
        <UserName status={false} username={friendUsername} iconCopy={true} />
      </div>
      <div className={styles.containerActions}>
        <PrivateChat friendId={friendId} />
        <button>Удалить</button>
      </div>
    </motion.div>
  );
};

export default FriendsBlockPopover;
