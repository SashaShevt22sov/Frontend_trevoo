import { useState } from "react";
import styles from "./ServerPanel.module.css";
import { useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks";
import { collapseChat, expandChat } from "../../serverSlice/chatLayoutSlice";

import ListMessage from "../serverChat/chatListMeassage/ListMessage";
import ChatInput from "../serverChat/chatInput/ChatInput";
import VideoProfileCard from "../videoProfileCard/VideoProfileCard";

const ServerPanel = () => {
  const messages = [
    { id: "1", text: "Привет!", sender: "Алексей", isMe: false },
    { id: "1", text: "Привет!", sender: "Алексей", isMe: false },
  ];
  const dispatch = useAppDispatch();
  const chatExpanded = useAppSelector((state) => state.chatLayout.chatExpanded);
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className={styles.container}>
      <div className={styles.containerLeft}>
        {/* Видео */}
        <div
          className={`${styles.containerVideo} ${
            chatExpanded ? styles.collapsed : ""
          }`}
        >
          <VideoProfileCard
            username={user?.username ?? "Без имени"}
            avatarUrl={user?.avatarUrl}
          />
          <VideoProfileCard
            username={user?.username ?? "Без имени"}
            avatarUrl={user?.avatarUrl}
          />
        </div>

        {/* Чат */}
        <div
          className={`${styles.containerChat} ${
            chatExpanded ? styles.expanded : ""
          }`}
        >
          <ListMessage messages={messages} />
          <ChatInput />
        </div>
      </div>

      <div className={styles.containerRight}>2</div>
    </div>
  );
};

export default ServerPanel;
