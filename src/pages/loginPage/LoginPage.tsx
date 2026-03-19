import styles from "./LoginPage.module.css";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import { modalVariants } from "../../assets/animations/modal.variants";

import InputField from "../../shared/ui/input/InputField";
import ModalForgotPassword from "../forgotPasswordPage/ModalForgotPassword";
import { icons } from "../../shared/icons/icons";
import ModalTitle from "../../shared/ui/modalTitle/ModalTitle";

import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { clearError, clearErrorField } from "../../features/auth/authSlice";
import { loginUser, requestPasswordReset } from "../../features/auth/authThunk";
import { showFlashMessage } from "../../shared/ui/infoPanels/slice/InfoPanelSlice";
import LoadingOverlay from "../../shared/ui/loading/LoadingOverlay";
import MainInfo from "../mainInfo/MainInfo";

// ================================ КОНСТАНТЫ ================================
const INITIAL_FORM_LOGIN = { email: "", password: "" };

const LoginPage = () => {
  // ================================================================= Стейты
  const [loginForm, setLoginForm] = useState(INITIAL_FORM_LOGIN);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [componentError, setComponentError] = useState("");

  // =================================================================  Хуки
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error, fieldErrors } = useAppSelector((state) => state.auth);

  const LoginIcon = icons.login;

  const isFormValid =
    loginForm.email.trim() !== "" && loginForm.password.trim() !== "";

  // =================================================================  Обработчики
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
    dispatch(clearErrorField());
    dispatch(clearError());
    setComponentError("");
  };
  // ================================================================= Запрос на авторизацию
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!loginForm.email || !loginForm.password) {
      setComponentError("Заполните все поля");
      return;
    }

    try {
      console.log("📝 Данные авторизации:", loginForm);

      const result = await dispatch(
        loginUser({
          email: loginForm.email,
          password: loginForm.password,
        }),
      ).unwrap();

      console.log("✅ Авторизация успешна:", result);

      dispatch(
        showFlashMessage({
          message: "Вы успешно вошли в систему",
          type: "successAuth",
        }),
      );

      navigate("/chat", { replace: true });
    } catch (err) {
      console.error("❌ Ошибка авторизации:", err);
      // Ошибка уже в Redux store (error)
    }
  };
  // ================================================================= Запрос на сброс пароля
  const handleForgotPassword = async (
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    e.preventDefault();

    const email = loginForm.email.trim().toLowerCase();

    if (!email) {
      setComponentError("Введите email для восстановления пароля");
      return;
    }

    try {
      await dispatch(requestPasswordReset({ email })).unwrap();
      setShowForgotModal(true);
      setComponentError("");
    } catch (err: unknown) {
      if (err && typeof err === "object") {
        if ("validationErrors" in err) {
          const backendErr = err.validationErrors?.email;
          setComponentError(backendErr || "Ошибка валидации email");
          return;
        }

        if ("message" in err) {
          setComponentError((err as ApiError).message);
          return;
        }
      }

      setComponentError("Не удалось отправить письмо. Попробуйте позже.");
    }
  };

  const handleCloseForgotModal = () => {
    setShowForgotModal(false);
  };

  // --------------------------------- Render ---------------------------------
  return (
    <div className={styles.containerLoginPage}>
      {/* Лоадер */}
      {loading && <LoadingOverlay />}

      {/* Модалка восстановления пароля */}
      <AnimatePresence>
        {showForgotModal && (
          <ModalForgotPassword onClose={handleCloseForgotModal} />
        )}
      </AnimatePresence>

      {/* Информационный блок (левый) */}
      <div className={styles.infoBlock}>
        <MainInfo />
      </div>

      {/* Блок логина (правый) */}
      <div className={styles.loginBlock}>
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
          className={styles.loginCard}
        >
          {/* Заголовок */}
          <div className={styles.header}>
            <ModalTitle
              title="Войти"
              titlePosition="center"
              titleSize="2xl"
              icon={<LoginIcon />}
              iconColor="orange"
              iconPosition="left"
            />
          </div>

          {/* Ошибки */}
          {(error || componentError) && (
            <div className={styles.errorContainer}>
              {error && <p className={styles.serverError}>{error}</p>}
              {componentError && (
                <p className={styles.serverError}>{componentError}</p>
              )}
            </div>
          )}

          {/* Форма */}
          <form onSubmit={handleSubmit}>
            <InputField
              label="Адрес электронной почты"
              name="email"
              type="email"
              value={loginForm.email}
              onChange={onChange}
              error={fieldErrors?.email}
              disabled={loading}
            />

            <InputField
              label="Пароль"
              name="password"
              type="password"
              value={loginForm.password}
              onChange={onChange}
              error={fieldErrors?.password}
              disabled={loading}
            />

            <button
              type="submit"
              className={styles.btnSubmit}
              disabled={loading || !isFormValid}
            >
              {loading ? "Вход..." : "Войти"}
            </button>
          </form>

          {/* Ссылки */}
          <div className={styles.links}>
            <button
              type="button"
              className={styles.btnForgot}
              onClick={handleForgotPassword}
              disabled={loading}
            >
              Забыли пароль?
            </button>
            <Link to="/auth/register" className={styles.registerLink}>
              Регистрация
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
