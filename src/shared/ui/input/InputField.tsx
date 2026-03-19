import { AnimatePresence, motion } from "framer-motion";
import PasswordInput from "./PasswordInput";
import styles from "./InputField.module.css";

type InputFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: "text" | "email" | "password";
  error?: string;
  disabled?: boolean;
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  error,
  disabled = false,
}: InputFieldProps) => {
  const isPassword = type === "password";

  return (
    <div className={styles.inputWrapper}>
      {isPassword ? (
        <PasswordInput
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`${styles.inputOne} ${error ? styles.error : ""}`}
        />
      ) : (
        <input
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          type={type}
          className={`${styles.inputOne} ${error ? styles.error : ""}`}
        />
      )}

      <AnimatePresence mode="wait">
        {" "}
        {/* Добавил mode="wait" для плавности */}
        {error ? (
          <motion.span
            key={`error-${name}`}
            className={styles.errorLabel}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            style={{
              backfaceVisibility: "hidden",
              WebkitFontSmoothing: "antialiased",
              MozOsxFontSmoothing: "grayscale",
            }}
          >
            {error}
          </motion.span>
        ) : (
          <motion.label
            key={`label-${name}`}
            htmlFor={name}
            className={styles.floatingLabel}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            style={{
              backfaceVisibility: "hidden",
              WebkitFontSmoothing: "antialiased",
              MozOsxFontSmoothing: "grayscale",
            }}
          >
            {label}
          </motion.label>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InputField;
