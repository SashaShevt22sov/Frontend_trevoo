import { Link } from "react-router-dom";
import logo from "./../../../assets/img/Loading.png";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.containerHeader}>
      <div className={styles.containerLogo}>
        <img className={styles.logo} src={logo} alt="Логотип " />
      </div>

      <Link to="/auth/login">Войти</Link>
    </header>
  );
};

export default Header;
