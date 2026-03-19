import styles from "./MainInfo.module.css";
import imgLogo from "./../../assets/img/Loading.png";

const MainInfo = () => {
  return (
    <div className={styles.containerInfo}>
      <div className={styles.containerHeader}>
        <div className={styles.contentHeaderLeft}>
          <div className={styles.imgLogoConteiner}>
            <img
              className={styles.logo}
              src={imgLogo}
              alt="Trevoo logo"
              loading="eager"
            />
          </div>
          <span className={styles.logoText}>Trevoo</span>
        </div>

        <div className={styles.contentHeaderRight}>
          <h2 className={styles.textTop}>
            Место, где слова находят отклик, а разговоры становятся настоящими
            связями.
          </h2>

          <p className={styles.textBottom}>
            Пространство живого общения, идей и людей, которые хотят быть
            услышанными.
          </p>
        </div>
      </div>

      <div className={styles.body}>2</div>
    </div>
  );
};

export default MainInfo;
