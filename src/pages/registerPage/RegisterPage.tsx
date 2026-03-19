import styles from "./RegisterPage.module.css";

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { motion } from "framer-motion";
import { modalVariants } from "../../assets/animations/modal.variants";

import InputField from "../../shared/ui/input/InputField";

import { registerUser } from "../../features/auth/authThunk";

import { icons } from "../../shared/icons/icons";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";

import {
  validateRegisterForm,
  type ValidationErrors,
} from "./validateRegisterForm";

import type { RegisterForm } from "../../features/auth/auth.types";
import ModalTitle from "../../shared/ui/modalTitle/ModalTitle";
import LoadingOverlay from "../../shared/ui/loading/LoadingOverlay";
import MainInfo from "../mainInfo/MainInfo";

const INITIAL_FORM_REGISTER = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const RegisterPage = () => {
  const CreateUserProfileIcon = icons.createUserProfile;

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState<RegisterForm>(INITIAL_FORM_REGISTER);

  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {},
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validateForm = (): boolean => {
    const errors: ValidationErrors = validateRegisterForm(formData);
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const results = await dispatch(
        registerUser({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      ).unwrap();

      sessionStorage.setItem("verificationId", results.verificationId);

      navigate("/auth/verify", { replace: true });
    } catch (err) {
      console.error("Registration error:", err);
    }
  };

  return (
    <div className={styles.containerRegisterPage}>
      {loading && <LoadingOverlay />}
      <div className={styles.infoBlock}>
        <MainInfo />
      </div>

      <div className={styles.registerBlock}>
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
          className={styles.registerCard}
        >
          <div className={styles.header}>
            <ModalTitle
              title="Новая учетная запись"
              titlePosition="center"
              titleSize="2xl"
              icon={<CreateUserProfileIcon />}
              iconPosition="left"
              iconColor="orange"
            />
          </div>
          {error && <div className={styles.serverError}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <InputField
              label="Имя пользователя"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={validationErrors.username}
            />
            <InputField
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={validationErrors.email}
            />
            <InputField
              label="Пароль"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              error={validationErrors.password}
            />
            <InputField
              label="Подтвердите пароль"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={validationErrors.confirmPassword}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Создание аккаунта..." : "Создать учетную запись"}
            </button>
          </form>

          <Link to="/auth/login" className={styles.links}>
            Уже есть аккаунт?
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
