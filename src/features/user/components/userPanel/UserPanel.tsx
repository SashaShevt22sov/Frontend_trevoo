import styles from "./UserPanel.module.css";

import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";

import ModalUserPanel from "./ModalUserPanel";
import UserName from "../userName/UserName";
import UserAvatar from "../userAvatar/UserAvatar";

import { useAppSelector } from "../../../../app/store/hooks";
import UserStatus from "../userStatus/UserStatus";

const UserPanel = () => {
  const [open, setOpen] = useState(false); //======== состояние открытия модалки (true/false)

  const openTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null); //======== ref для таймаута открытия модалки
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null); //======== ref для таймаута закрытия модалки

  const { user } = useAppSelector((state) => state.auth); //======== получение текущего пользователя из Redux store

  const handleOpen = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current); //======== функция открытия модалки с задержкой, если есть таймаут закрытия, отменяем его
    }

    openTimeoutRef.current = setTimeout(() => {
      setOpen(true); //======== устанавливаем таймаут открытия модалки
    }, 300);
  };

  const handleClose = () => {
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current); //======== функция закрытия модалки с задержкой,если есть таймаут открытия, отменяем его
    }
    closeTimeoutRef.current = setTimeout(() => {
      setOpen(false); //======== устанавливаем таймаут закрытия модалки
    }, 300);
  };

  return (
    <div
      className={styles.containerUserPanel}
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
    >
      <div className={styles.containerAvatar}>
        <UserAvatar src={user?.avatarUrl} />
      </div>

      <div className={styles.conteinerUsername}>
        <UserName status={true} username={user?.username} />
      </div>

      <AnimatePresence>
        {open && (
          <ModalUserPanel
            onMouseEnter={handleOpen}
            onMouseLeave={handleClose}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserPanel;
