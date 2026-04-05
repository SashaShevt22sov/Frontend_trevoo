import styles from "./FriendsListLoadingSkelet.module.css";

const FriendsListLoadingSkelet = () => {
  return (
    <div className={styles.containerLoading}>
      <span className={styles.item}></span>
      <span className={styles.item}></span>
      <span className={styles.item}></span>
    </div>
  );
};

export default FriendsListLoadingSkelet;
