import styles from "./LogoTrevoo.module.css";
import logo from "./../../../assets/img/Loading.png";
import { useLocation, useNavigate } from "react-router-dom";

interface LogoTrevooProps {
  path?: string;
}

const LogoTrevoo = ({ path }: LogoTrevooProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === "/chat") return;
    navigate("/chat");
  };

  return (
    <div className={styles.containerTrevooLogo} onClick={handleClick}>
      <img className={styles.containerImg} src={logo} alt="логотип" />
    </div>
  );
};

export default LogoTrevoo;
