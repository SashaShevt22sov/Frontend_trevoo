import styles from "./FriendsRequest.module.css";

import { icons } from "../../../../../shared/icons/icons";
import { motion, AnimatePresence } from "framer-motion";

import { useEffect, useRef } from "react";

interface Request {
  friendUsername: string;
}

interface Props {
  searchValue: string;
  setSearchValue: (v: string) => void;
  onSearch: () => void;
  outgoingRequests: Request[];
  onCancel: (username: string) => void;
  onClose?: () => void;
  clientError: string;
  setClientError: (error: string) => void;
  clientWarning: string;
  setClientWarning: (warning: string) => void;
}

const FriendsRequest = ({
  searchValue,
  setSearchValue,
  onSearch,
  outgoingRequests,
  onCancel,
  onClose,
  clientError,
  setClientError,
  clientWarning,
  setClientWarning,
}: Props) => {
  const WarningIcon = icons.Warning;
  const ErrorIcon = icons.Error;

  const focusRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (clientError || clientWarning) {
      focusRef.current?.focus();
    }
  }, [clientError, clientWarning]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <main className={styles.searchColumn}>
      <div className={styles.searchHeader}>
        <div className={styles.headerWrapper}>
          <h2 className={styles.headerWrapperTitle}>Добавить в друзья</h2>

          <p className={styles.headerWrapperText}>
            Вы можете добавить друга по имени пользователя
          </p>

          {onClose && (
            <button className={styles.closeBtn} onClick={onClose}>
              ×
            </button>
          )}
        </div>
        <div className={styles.inputWrapper}>
          <div className={styles.inputRow}>
            <input
              ref={focusRef}
              type="text"
              placeholder="Поиск"
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value);
                setClientError("");
                setClientWarning("");
              }}
              onKeyDown={handleKeyDown}
              className={styles.searchInput}
              maxLength={70}
            />

            <button onClick={onSearch} className={styles.btnSend}>
              Отправить
            </button>
          </div>
          <AnimatePresence mode="wait">
            {clientError && (
              <motion.div
                key="error"
                className={styles.containerError}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <ErrorIcon className={styles.warningIcon} /> {clientError}
              </motion.div>
            )}

            {!clientError && clientWarning && (
              <motion.div
                key="warning"
                className={styles.containerWarning}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
              >
                <WarningIcon className={styles.warningIcon} />
                {clientWarning}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className={styles.searchResults}>
        {outgoingRequests.length === 0 ? (
          <p className={styles.emptySearch}>Исходящих заявок нет</p>
        ) : (
          outgoingRequests.map((req) => (
            <div key={req.friendUsername} className={styles.searchResultItem}>
              <div className={styles.avatarPlaceholder} />

              <div className={styles.resultInfo}>
                <span className={styles.resultName}>{req.friendUsername}</span>

                <span className={styles.status}>ожидает</span>

                <button
                  onClick={() => onCancel(req.friendUsername)}
                  className={styles.cancelButton}
                >
                  Отменить
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
};

export default FriendsRequest;
