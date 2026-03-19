import { useAppDispatch, useAppSelector } from "../../../../../app/store/hooks";
import styles from "./ListMessage.module.css";
import { icons } from "../../../../../shared/icons/icons";

interface Message {
  id: string;
  text: string;
  sender: string;
  isMe: boolean;
}

interface ListMessageProps {
  messages: Message[];
}

const ListMessage = ({ messages }: ListMessageProps) => {
  return (
    <div className={styles.containerListMessage}>
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`${styles.message} ${msg.isMe ? styles.myMessage : styles.otherMessage}`}
        >
          <div className={styles.sender}>{msg.isMe ? "Вы" : msg.sender}</div>
          <div className={styles.text}>{msg.text}</div>
        </div>
      ))}
    </div>
  );
};

export default ListMessage;
