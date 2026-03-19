import styles from "./FriendsFindButton.module.css";
import { icons } from "../../../../shared/icons/icons";
import TooltipTop from "../../../../shared/ui/tooltip/TooltipTop";

interface FriendsFindButtonProps {
  open: () => void;
}

const FriendsFindButton = ({ open }: FriendsFindButtonProps) => {
  const AddFrienndsIcon = icons.addFriend;
  return (
    <TooltipTop text="Добавить в друзья" position="right">
      <div
        className={styles.containerFindButton}
        onClick={open}
        role="button"
        aria-label="Добавить в друзья"
      >
        <AddFrienndsIcon className={styles.icon} />
      </div>
    </TooltipTop>
  );
};

export default FriendsFindButton;
