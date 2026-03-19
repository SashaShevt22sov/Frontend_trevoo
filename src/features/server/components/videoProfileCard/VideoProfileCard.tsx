import styles from "./VideoProfileCard.module.css";

interface VideoProfileCardProps {
  username?: string;
  avatarUrl?: string;
  collapsed?: boolean;
  isMe?: boolean;
}

const VideoProfileCard = ({
  username,
  avatarUrl,

  collapsed,
}: VideoProfileCardProps) => {
  return (
    <div className={`${styles.card} ${collapsed ? styles.cardCollapsed : ""}`}>
      <div className={styles.avatarWrapper}>
        <img
          src={avatarUrl || "/default-avatar.png"}
          alt={username}
          className={styles.avatar}
        />
      </div>

      <div className={styles.username}>{username}</div>
    </div>
  );
};

export default VideoProfileCard;
