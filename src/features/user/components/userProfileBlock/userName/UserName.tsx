import styles from "./UserName.module.css";

import { icons } from "../../../../../shared/icons/icons";

import TooltipTop from "../../../../../shared/ui/tooltip/TooltipTop";

import { useState } from "react";
import { useAppSelector } from "../../../../../app/store/hooks";
import UserStatus from "../../userStatus/UserStatus";
interface UserNameProps {
  textWrap?: boolean; //
  iconCopy?: boolean; // -------------------------------> иконка скопировать текст
  username: string | null | undefined;
  size?: "xs" | "sm" | "md";
  status: boolean;
}

const UserName = ({
  status = false,
  textWrap = false,
  iconCopy = false,
  username,
  size = "md",
}: UserNameProps) => {
  const { user } = useAppSelector((state) => state.auth); //======== получение текущего пользователя из Redux store
  const onlineUserNames = useAppSelector((state) => state.userStatus.users); //======== получаю массив username котоырй онлайн
  const onlineUsers = new Set(onlineUserNames); //======================================
  const online = user && user.username ? onlineUsers.has(user.username) : false; //=====

  const [copied, setCopied] = useState(false);

  const CopyIcon = icons.copy;

  if (!username) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(username);
      setCopied(true);

      setTimeout(() => setCopied(false), 5000);
    } catch (err) {
      console.error("❌ Ошибка копирования:", err);
    }
  };

  return (
    <div className={styles.containerUserName}>
      <span
        className={`${styles.userName} ${styles[size]} ${textWrap ? styles.wrap : styles.ellipsis}`}
      >
        {username ?? "Unknown"}
        {status && <UserStatus online={online} />}
      </span>

      {iconCopy && (
        <span
          className={styles.containerIconCopy}
          onClick={handleCopy}
          aria-label="Копировать имя пользователя"
        >
          <TooltipTop
            text={copied ? "Скопировано!" : "Копировать имя пользователя"}
            done={copied}
          >
            <CopyIcon className={styles.iconCopy} />
          </TooltipTop>
        </span>
      )}
    </div>
  );
};

export default UserName;
