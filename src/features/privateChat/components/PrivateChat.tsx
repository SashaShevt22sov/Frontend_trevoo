import styles from "./PrivateChat.module.css";

import { icons } from "../../../shared/icons/icons";

import { useCreateOrGetPrivateChatMutation } from "../privateChatApi";
import { useAppDispatch } from "../../../app/store/hooks";

import { openChat } from "../privateChatSlice";

interface PrivateChatProps {
  friendId: number;
}

const PrivateChat = ({ friendId }: PrivateChatProps) => {
  const [createChat, { isLoading: createChatLoading, error, data }] =
    useCreateOrGetPrivateChatMutation();

  const dispatch = useAppDispatch();
  const PrivateChatIcon = icons.privateChat;

  const handleOpenChat = async () => {
    try {
      console.log("айди друга", friendId);
      const response = await createChat({ targetUserId: friendId }).unwrap();

      dispatch(
        openChat({
          chatId: response.chatId,
          friendId: response.friendId,
          friendUsername: response.friendUsername,
        }),
      );
    } catch (error) {
      console.log("ошибка создания сервера");
    }
  };

  return (
    <div className={styles.containerPrivateChat}>
      <button className={styles.btnIcon} onClick={handleOpenChat}>
        <PrivateChatIcon className={styles.icon} />
      </button>
    </div>
  );
};

export default PrivateChat;
