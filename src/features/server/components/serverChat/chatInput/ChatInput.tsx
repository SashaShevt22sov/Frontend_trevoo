import { useAppDispatch, useAppSelector } from "../../../../../app/store/hooks";
import { collapseChat, expandChat } from "../../../serverSlice/chatLayoutSlice";
import styles from "./ChatInput.module.css";
import { useState, useEffect } from "react";
import { icons } from "../../../../../shared/icons/icons";

import TooltipTop from "../../../../../shared/ui/tooltip/TooltipTop";

const ChatInput = () => {
  const chatExpanded = useAppSelector((state) => state.chatLayout.chatExpanded); //============== REDUX состояние
  const dispatch = useAppDispatch(); //========================================================== сварачивание чата

  const [message, setMessage] = useState("");

  const SendIcon = icons.send; //=====================
  const AddFileIcons = icons.addFile; //============== ИКОНКИ
  const CollapseIcon = icons.collapse; //=============

  // ====================================================== Сварачивание чата черезе escape и анФокус инпута
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && chatExpanded) {
        const activeElement = document.activeElement as HTMLElement | null;
        activeElement?.blur();

        dispatch(collapseChat());
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [chatExpanded, dispatch]);
  // ====================================================== При фокусе на ипут развернул чат
  const handleFocus = () => {
    dispatch(expandChat());
  };

  const handleSend = () => {
    if (!message) return;

    console.log("Отправлено:", message);
    setMessage("");
  };

  return (
    <div className={styles.containerChatInput}>
      <input
        className={styles.chatInput}
        type="text"
        placeholder="#"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onFocus={handleFocus}
      />
      {chatExpanded && (
        <button
          className={styles.btnCollapse}
          onClick={() => dispatch(collapseChat())}
        >
          <TooltipTop text="Свернуть чат">
            <CollapseIcon className={styles.iconCollapse} />
          </TooltipTop>
        </button>
      )}
      <button className={styles.addFileButton}>
        <AddFileIcons className={styles.icon} />
      </button>
      <button className={styles.sendButton} onClick={handleSend}>
        <TooltipTop text="Отправить сообщение">
          <SendIcon className={styles.icon} />
        </TooltipTop>
      </button>
    </div>
  );
};

export default ChatInput;
