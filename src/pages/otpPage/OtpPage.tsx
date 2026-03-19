import React, { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { OTPInput, type SlotProps } from "input-otp";

// Стили
import styles from "./OtpPage.module.css";

// Анимации
import { modalVariants } from "../../assets/animations/modal.variants";

// Иконки
import { icons } from "../../shared/icons/icons";

// Redux
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { verifyRegister, resendOtp } from "../../features/auth/authThunk";
import { clearError, clearErrorField } from "../../features/auth/authSlice";
import { showFlashMessage } from "../../shared/ui/infoPanels/slice/InfoPanelSlice";

// Компоненты
import WarningPanel from "../../shared/ui/infoPanels/warning/WarningPanel";
import ErrorPanel from "../../shared/ui/infoPanels/error/ErrorPanel";
import ModalTitle from "../../shared/ui/modalTitle/ModalTitle";
import LoadingOverlay from "../../shared/ui/loading/LoadingOverlay";
import SuccessPanel from "../../shared/ui/infoPanels/success/SuccessPanel";
import { BackendError } from "../../shared/types/apiError";

// Константы
const OTP_LENGTH = 6;
const DEFAULT_RESEND_TIMER = 60;
const REDIRECT_DELAY = 3000;
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const RESEND_TIMER_KEY = "resendTimerEnd";

const OtpPage = () => {
  // ===== Реакт стате =====
  const [otp, setOtp] = useState("");
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(DEFAULT_RESEND_TIMER);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [clientError, setClientError] = useState("");
  const [isBlocked, setIsBlocked] = useState(false);
  const [inputKey, setInputKey] = useState(0);

  // ===== Реф =====

  const hasSubmittedRef = useRef(false);
  const timerEndRef = useRef<number | null>(null);

  // ===== Редакс =====
  const dispatch = useAppDispatch();
  const { error, fieldErrors, loading } = useAppSelector((state) => state.auth);

  const { flashMessage } = useAppSelector((state) => state.infoPanel);

  const navigate = useNavigate();

  // ===== Иконки =====
  const ConfirmationIcon = icons.confirmations;

  // ===== Хелп =====
  const isValidUuid = useCallback((id: string) => UUID_REGEX.test(id), []);

  // ===== EFFECTS =====

  // ======================================================= ПОЛУЧЕНИЕ verificationId ИЗ sessionStorage
  useEffect(() => {
    const storedId = sessionStorage.getItem("verificationId");
    if (storedId && isValidUuid(storedId)) {
      setVerificationId(storedId);
    } else {
      navigate("/auth/register", { replace: true });
    }
  }, [navigate, isValidUuid]);

  // ======================================================= ИНИЦИАЛИЗАЦИЯ ТАЙМЕРА
  useEffect(() => {
    const savedEndTime = sessionStorage.getItem(RESEND_TIMER_KEY);

    if (!savedEndTime) {
      setIsResendDisabled(false);
      return;
    }

    const endTime = parseInt(savedEndTime, 10);
    const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));

    if (remaining > 0) {
      timerEndRef.current = endTime;
      setResendTimer(remaining);
      setIsResendDisabled(true);
    } else {
      sessionStorage.removeItem(RESEND_TIMER_KEY);
      timerEndRef.current = null;
      setIsResendDisabled(false);
    }
  }, []);
  // ======================================================= ТАЙМЕР ОБРАТНОГО ОТСЧЕТА ПОВТОРНОЙ ОТПРАВКИ ОТП
  useEffect(() => {
    if (!isResendDisabled || !timerEndRef.current) return;

    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((timerEndRef.current! - Date.now()) / 1000),
      );

      if (remaining <= 0) {
        clearInterval(interval);
        sessionStorage.removeItem(RESEND_TIMER_KEY);
        timerEndRef.current = null;
        setIsResendDisabled(false);
        setResendTimer(0);
      } else {
        setResendTimer(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isResendDisabled]);
  // ======================================================= АВТООТПРАВКА КОДА ПРИ ЗАПОЛНЕНИЕ ВСЕХ СЛОТОВ
  useEffect(() => {
    if (otp.length === OTP_LENGTH && !loading && !hasSubmittedRef.current) {
      hasSubmittedRef.current = true;
      submitOtp();
    }

    if (otp.length < OTP_LENGTH) {
      hasSubmittedRef.current = false;
    }
  }, [otp, loading]);

  // ======================================================= ВОЗРАТ ФОКУСА ПРИ ОШИБКАХ  И ОЧИСТКА
  useEffect(() => {
    if (fieldErrors?.otpCode || error) {
      setOtp("");
      setInputKey((prev) => prev + 1);
    }
  }, [error, fieldErrors?.otpCode]);

  // ======================================================= ПОДТВЕРЖДЕНИЕ РЕГИСТРАЦИИ ФУНКЦИЯ
  const submitOtp = useCallback(async () => {
    if (!verificationId) {
      navigate("/auth/register", { replace: true });
      return;
    }

    try {
      await dispatch(
        verifyRegister({
          verificationId,
          otpCode: otp,
        }),
      ).unwrap();

      sessionStorage.removeItem("verificationId");
      dispatch(
        showFlashMessage({
          message: "Регистрация успешно завершена",
          type: "successAuth",
        }),
      );
      navigate("/chat", { replace: true });
    } catch (err: any) {
      console.error("Ошибка подтверждения:", err);
      // **************************************************** НАДО ВЫВЕСТИ ОШИБКУ
      setOtp("");

      hasSubmittedRef.current = false;

      if (err?.status === 429) {
        setIsBlocked(true);
        setTimeout(() => {
          navigate("/auth/register", { replace: true });
          dispatch(clearErrorField());
          dispatch(clearError());
          sessionStorage.removeItem("verificationId");
        }, REDIRECT_DELAY);
      }
    }
  }, [verificationId, otp, dispatch, navigate]);
  // ================================================================================= ПОДТВЕРЖДЕНИЕ РЕГИСТРАЦИИ ОТПРАВКА
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.length < OTP_LENGTH) {
      setClientError(`Заполните все ${OTP_LENGTH} ячеек`);
      return;
    }

    submitOtp();
  };

  // ================================================================================= ПОВТОРНАЯ ОТПРАВКА ОТП КОДА
  const handleResend = async () => {
    if (!verificationId || loading || isResendDisabled) return;

    try {
      const result = await dispatch(resendOtp({ verificationId })).unwrap();
      console.log("таймер с бэка", result);
      console.log("таймер с бэка", result.nextResendIn);
      const nextIn = result.nextResendIn ?? DEFAULT_RESEND_TIMER;

      const endTime = Date.now() + nextIn * 1000;
      sessionStorage.setItem(RESEND_TIMER_KEY, endTime.toString());
      timerEndRef.current = endTime;

      setResendTimer(nextIn);
      setIsResendDisabled(true);

      dispatch(
        showFlashMessage({
          message: result.message || "Новый код отправлен на email",
          type: "successAuth",
        }),
      );
    } catch (err: any) {
      console.log("Ошибка фронт в err", err);
      const msg = err?.message || "Не удалось отправить код повторно";
      dispatch(
        showFlashMessage({
          message: msg,
          type: "error",
        }),
      );

      if (err?.nextResendIn) {
        const nextIn = err.nextResendIn;
        const endTime = Date.now() + nextIn * 1000;
        sessionStorage.setItem(RESEND_TIMER_KEY, endTime.toString());
        timerEndRef.current = endTime;

        setResendTimer(err.nextResendIn);
        setIsResendDisabled(true);
      }
      if (err?.status === 429) {
        setIsBlocked(true);
        setTimeout(() => {
          dispatch(clearErrorField());
          dispatch(clearError());
          sessionStorage.removeItem("verificationId");
          navigate("/auth/register", { replace: true });
        }, REDIRECT_DELAY);
      }
    }
  };

  // ================================================================================= onChange
  const handleOtpChange = (val: string) => {
    const onlyNumbers = val.replace(/[^0-9]/g, "");
    setOtp(onlyNumbers);
    setClientError("");
    dispatch(clearErrorField());
  };

  // ================================================================================= РЕНДЕР СЛОТОВ
  const renderSlot = (props: SlotProps) => {
    const { char, isActive, hasFakeCaret } = props;

    return (
      <div
        className={`${styles.otpSlot} ${isActive ? styles.active : ""} ${
          hasFakeCaret ? styles.caret : ""
        } ${error || fieldErrors?.otpCode || clientError ? styles.error : ""}`}
      >
        {char}
        {hasFakeCaret && <span className={styles.fakeCaret} />}
      </div>
    );
  };

  // ================================================================================= ОЧИИСТКА ПРИ РАЗМОНТИРОВАНИЕ КОМПОНЕНТА
  useEffect(() => {
    return () => {
      dispatch(clearErrorField());
      dispatch(clearError());
    };
  }, [dispatch]);

  // ================================================================================= JSX
  return (
    <div className={styles.containerOtpPage}>
      {flashMessage && flashMessage.type === "successAuth" && (
        <SuccessPanel
          position="top-left"
          autoClose={true}
          autoCloseDelay={3000}
          message={flashMessage.message}
        />
      )}

      <ErrorPanel message={error || clientError} />

      <WarningPanel message="Пожалуйста, не закрывайте вкладку, пока идет подтверждение" />

      <motion.form
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        style={{
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        }}
        className={styles.otpForm}
        onSubmit={handleSubmit}
      >
        {/* Заголовок */}
        <ModalTitle
          title="Подтверждение"
          icon={<ConfirmationIcon />}
          titleSize="2xl"
        />

        {/* Подзаголовок */}
        <p className={styles.underTitle}>
          Код подтверждения отправлен на ваш email.
          <br />
          Если письма нет, проверьте папку "Спам".
        </p>

        {/* OTP Input */}
        <div className={styles.otpContainer}>
          <OTPInput
            key={inputKey}
            onFocus={focus}
            maxLength={OTP_LENGTH}
            value={otp}
            onChange={handleOtpChange}
            containerClassName={styles.otpGroup}
            render={({ slots }) => (
              <>
                {slots.map((slot, idx) => (
                  <React.Fragment key={idx}>{renderSlot(slot)}</React.Fragment>
                ))}
              </>
            )}
            pattern="\d*"
            autoFocus
            inputMode="numeric"
            disabled={loading || isBlocked}
          />
        </div>

        {/* Индикатор автоотправки */}
        {loading && otp.length === OTP_LENGTH && (
          <motion.p
            className={styles.autoSubmitHint}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            Проверка кода...
          </motion.p>
        )}

        {/* Ошибка поля OTP с анимацией */}
        <AnimatePresence mode="wait">
          {fieldErrors?.otpCode && (
            <motion.p
              key="field-error"
              className={styles.fieldError}
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ overflow: "hidden" }}
            >
              {fieldErrors.otpCode}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Кнопка отправки (скрыта, т.к. автоотправка) */}
        <button
          type="submit"
          className={styles.submitButton}
          disabled={loading || otp.length < OTP_LENGTH}
          style={{ display: "none" }}
        >
          {loading ? "Проверка..." : "Подтвердить"}
        </button>

        {/* Кнопка повторной отправки */}
        <button
          type="button"
          onClick={handleResend}
          disabled={loading || isResendDisabled || isBlocked}
          className={`${styles.resendButton} ${
            isResendDisabled ? styles.disabled : ""
          }`}
        >
          {loading
            ? "Отправка..."
            : isResendDisabled
              ? `Отправить повторно через ${resendTimer}с`
              : "Отправить код повторно"}
        </button>
      </motion.form>
    </div>
  );
};

export default OtpPage;
