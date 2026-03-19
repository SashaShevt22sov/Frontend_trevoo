import WarningPanel from "./../../shared/ui/infoPanels/warning/WarningPanel";
import styles from "./ForgotPasswordPage.module.css";
import { motion } from "framer-motion";
import { modalVariants } from "../../assets/animations/modal.variants";

import { icons } from "../../shared/icons/icons";
import { useEffect, useState } from "react";

import ModalTitle from "../../shared/ui/modalTitle/ModalTitle";
import { useLocation, useNavigate } from "react-router-dom";
import { validateResetPassword } from "./validateResetPassword";
import { api } from "./../../api/api";

import type {
  ConfirmPasswordRequest,
  ConfirmPasswordResponse,
} from "./forgotPassword.type";
import ErrorPanel from "../../shared/ui/infoPanels/error/ErrorPanel";

const ForgotPasswordPage = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visiblePassword, setVisiblePassword] = useState(false);
  const [clientError, setClientError] = useState("");

  const ForgotPasswordIcon = icons.forgotPassword;
  const EyePassword = icons.EyePassword;
  const EyeOffPassword = icons.EyeOffPassword;

  const navigate = useNavigate();

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const resetToken = searchParams.get("token");

  useEffect(() => {
    if (!resetToken) {
      navigate("/auth/login", { replace: true });
    }
  }, [resetToken, navigate]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { isValid, errors } = validateResetPassword(
      newPassword,
      confirmPassword,
    );

    if (!isValid) {
      setClientError(errors.join("\n"));
      return;
    }

    setClientError("");

    if (!resetToken) {
      setClientError("Токен сброса пароля отсутствует");
      return;
    }

    try {
      const response = await api.post<ConfirmPasswordResponse>(
        "/auth/confirm-reset-password",
        {
          newPassword,
          resetToken,
        },
      );

      if (response.data.success) {
        console.log("Ответ с бэка Reset Password", response.data);
        navigate("/auth/login", { replace: true });
      } else {
        setClientError(response.data.message);
      }
    } catch (error: any) {
      setClientError("Ошибка при подтверждении пароля. Попробуйте позже.");
      console.error("Confirm password error:", error);
    }
  };

  const isButtonDisabled = newPassword.length < 3 || confirmPassword.length < 3;

  return (
    <motion.div
      variants={modalVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        backfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
      className={styles.containerForgotPassword}
    >
      <WarningPanel message="Пожалуйста, не закрывайте вкладку" />
      <form onSubmit={handleSubmit}>
        <ModalTitle title="Сброс пароля" icon={<ForgotPasswordIcon />} />
        <div className={styles.containerInput}>
          <label>Введите новый пароль</label>
          <input
            type={visiblePassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              setClientError("");
            }}
            autoFocus
          />
          {visiblePassword ? (
            <EyePassword
              className={styles.iconVisible}
              onClick={() => setVisiblePassword((v) => !v)}
            />
          ) : (
            <EyeOffPassword
              className={styles.iconVisible}
              onClick={() => setVisiblePassword((v) => !v)}
            />
          )}
          <label>Подтвердите пароль</label>
          <input
            type={visiblePassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setClientError("");
            }}
          />
          {clientError && <ErrorPanel message={clientError} />}
        </div>

        <button
          type="submit"
          disabled={isButtonDisabled}
          className={styles.btnForgotPassword}
        >
          Поменять
        </button>
      </form>
    </motion.div>
  );
};

export default ForgotPasswordPage;
