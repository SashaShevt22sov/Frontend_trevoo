import Footer from "./footer/Footer";
import Header from "./header/Header";
import Main from "./main/Main";
import styles from "./PublicPage.module.css";

const PublicPage = () => {
  return (
    <div className={styles.containerPublicPage}>
      <Header />
      <Main />
      <Footer />
    </div>
  );
};

export default PublicPage;
