import styles from "./ModalCreateServer.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  overlayVariants,
  modalVariants,
} from "../../../../assets/animations/modal.variants";
import { icons } from "../../../../shared/icons/icons";
import ModalTitle from "../../../../shared/ui/modalTitle/ModalTitle";
import { useCreateServerMutation } from "../../api/serverApi";

interface ModalCreateServerProps {
  onClose: () => void;
}

const ModalCreateServer = ({ onClose }: ModalCreateServerProps) => {
  const [serverName, setServerName] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const navigate = useNavigate();
  const [createServer, { isLoading }] = useCreateServerMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = serverName.trim();
    console.log("lenght", trimmedName.length);

    if (!trimmedName) {
      setErrorMessage("Название сервера обязательно");
      return;
    }

    if (trimmedName.length < 2) {
      setErrorMessage("Название должно содержать минимум 2 символа");
      return;
    }

    setErrorMessage(null);

    try {
      const server = await createServer({ name: trimmedName }).unwrap();

      console.log("Данные с фронта ", server);
      onClose();
      navigate(`/servers/${server.inviteCode}`);
    } catch (err: any) {
      console.error("❌ Ошибка создания сервера:", err);

      const errorMsg =
        err?.data?.message ||
        err?.message ||
        "Не удалось создать сервер. Попробуйте позже.";

      setErrorMessage(errorMsg);
    }
  };

  const CreateServerIcon = icons.createServer;

  return (
    <motion.div
      className={styles.overlay}
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose}
    >
      <motion.div
        className={styles.modal}
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <ModalTitle
            title="Создать сервер"
            iconPosition="right"
            icon={<CreateServerIcon />}
            showCloseButton={true}
            onClose={onClose}
            iconAnimation={true}
            iconColor="orange"
          />
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="serverName">Название сервера</label>
            <input
              id="serverName"
              type="text"
              value={serverName}
              onChange={(e) => {
                setServerName(e.target.value);
                setErrorMessage(null);
              }}
              placeholder="#"
              autoFocus
              maxLength={50}
              required
              disabled={isLoading}
            />
            {serverName.length > 0 && (
              <span className={styles.counter}>{serverName.length}/50</span>
            )}
          </div>

          {errorMessage && (
            <motion.div
              className={styles.errorMessage}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {errorMessage}
            </motion.div>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
              disabled={isLoading}
            >
              Отмена
            </button>
            <button
              type="submit"
              className={styles.createBtn}
              disabled={isLoading || !serverName.trim()}
            >
              {isLoading ? "Создаём..." : "Создать"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default ModalCreateServer;
