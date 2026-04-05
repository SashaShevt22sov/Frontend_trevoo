import styles from "./ModalCreateServer.module.css";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// UI Компоненты
import ModalTitle from "../../../../shared/ui/modalTitle/ModalTitle";

// Функции
import { validateCreateServerName } from "./validateCreateServerForm";

// Анимации
import {
  overlayVariants,
  modalVariants,
} from "../../../../assets/animations/modal.variants";

// Иконки
import { icons } from "../../../../shared/icons/icons";

// RTK Query
import { useCreateServerMutation } from "../../serverApi";

// Redux
import { openModal, closeModal } from "../../../../app/globalSlice/ModalSlice";
import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks";
import SpinnerLoading from "../../../../shared/ui/loading/spinnerLoading/SpinnerLoading";

const ModalCreateServer = () => {
  // ===== ЛОКАЛЬНЫЙ STATE =====
  const [serverName, setServerName] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false); // --- > для инпута флаг что ошибка есть

  // ===== Реф на инпут =====

  const inputRef = useRef<HTMLInputElement | null>(null);

  // ===== REDUX =====
  const dispatch = useAppDispatch();
  const typeModalCreateServer = useAppSelector(
    (state) => state.modalSlice.type,
  );

  // ===== РОУТИНГ =====
  const navigate = useNavigate();

  // ===== API =====
  const [createServer, { isLoading }] = useCreateServerMutation();

  // ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
  const resetForm = () => {
    setServerName("");
    setErrorMessage(null);
    setIsError(false);
  };

  const handleCloseModal = () => {
    if (isLoading) return;
    resetForm();
    dispatch(closeModal());
  };
  // ===== фокус на ипут =====
  useEffect(() => {
    if (errorMessage) {
      inputRef.current?.focus();
    }
  }, [errorMessage]);

  // ===== ОБРАБОТЧИК ОТПРАВКИ ФОРМЫ =====
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация
    const validationError = validateCreateServerName(serverName);

    if (validationError) {
      setErrorMessage(validationError);
      setIsError(true);
      return;
    }

    setErrorMessage(null);
    setIsError(false);

    try {
      const server = await createServer({
        name: serverName,
      }).unwrap();

      console.log("✅ Сервер создан:", server);

      dispatch(closeModal());
      navigate(`/servers/${server.inviteCode}`);
    } catch (err: any) {
      console.error("❌ Ошибка создания сервера:", err);

      const errorMsg =
        err?.data?.message ||
        err?.message ||
        "Не удалось создать сервер. Попробуйте позже.";

      setErrorMessage(errorMsg);
      setIsError(true);
    }
  };

  // ===== ОБРАБОТЧИК ИЗМЕНЕНИЯ ПОЛЯ =====
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setServerName(e.target.value);
    setErrorMessage(null);
    setIsError(false);
  };

  // ===== ИКОНКИ =====
  const CreateServerIcon = icons.createServer;

  // ===== РАННИЙ ВОЗВРАТ (если не тот тип модалки) =====
  if (typeModalCreateServer !== "createServerModal") return null;

  // ===== RENDER =====
  return (
    <motion.div
      className={styles.overlay}
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={!isLoading ? handleCloseModal : undefined}
    >
      <motion.div
        className={styles.modal}
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ХЕДЕР МОДАЛКИ */}
        <div className={styles.header}>
          <ModalTitle
            title="Создать сервер"
            iconPosition="right"
            icon={<CreateServerIcon />}
            showCloseButton={true}
            onClose={handleCloseModal}
            iconAnimation={true}
            iconColor="orange"
          />
        </div>

        {/* ФОРМА */}
        <form className={styles.form} onSubmit={handleSubmit}>
          {/* ПОЛЕ ВВОДА */}
          <div className={styles.field}>
            <label htmlFor="serverName">Название сервера</label>
            <input
              id="serverName"
              type="text"
              value={serverName}
              onChange={handleNameChange}
              autoFocus
              ref={inputRef}
              maxLength={50}
              required
              disabled={isLoading}
              className={` ${styles.input} ${isError ? styles.unputError : ""}`}
            />

            {/* СЧЁТЧИК СИМВОЛОВ */}
            {serverName.length > 0 && (
              <span className={styles.counter}>{serverName.length}/50</span>
            )}
          </div>

          {/* СООБЩЕНИЕ ОБ ОШИБКЕ - ОБЕРНУЛИ В AnimatePresence */}

          <AnimatePresence mode="wait">
            {errorMessage ? (
              <motion.div
                className={styles.errorMessage}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                {errorMessage}
              </motion.div>
            ) : (
              <motion.div
                className={
                  !isLoading ? styles.helpText : styles.helpTextWithOut
                }
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                {isLoading ? (
                  <>
                    <SpinnerLoading color="var(--success)" />
                    <span className={styles.textLoading}>
                      Создаём сервер...
                    </span>
                  </>
                ) : (
                  "Название сервера будет отображаться для участников"
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* КНОПКИ ДЕЙСТВИЙ */}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={handleCloseModal}
              disabled={isLoading}
            >
              Отмена
            </button>

            <button
              type="submit"
              className={styles.createBtn}
              disabled={isLoading || !serverName.trim()}
            >
              Создать
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default ModalCreateServer;
