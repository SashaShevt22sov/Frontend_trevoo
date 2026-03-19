import styles from "./PasswordInput.module.css";

import { icons } from "../../../shared/icons/icons";

import { useState } from "react";

interface PasswordInputProps {
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
}

const PasswordInput = ({
  name,
  value,
  onChange,
  disabled,
  className,
  placeholder = "",
}: PasswordInputProps) => {
  const [checkPassword, setCheckPassword] = useState<boolean>(false);

  const EyePassword = icons.EyePassword;
  const EyeOffPassword = icons.EyeOffPassword;

  const togglePassword = () => {
    setCheckPassword((prev) => !prev);
  };

  return (
    <div className={styles.containerInput}>
      <input
        className={`${styles.input} ${className || ""} inputOne`}
        type={checkPassword ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
      />
      <span onClick={togglePassword} className={styles.btn}>
        {checkPassword ? (
          <EyePassword className={styles.icon} />
        ) : (
          <EyeOffPassword className={styles.icon} />
        )}
      </span>
    </div>
  );
};

export default PasswordInput;
