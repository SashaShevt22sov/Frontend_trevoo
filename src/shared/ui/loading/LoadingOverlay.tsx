import styles from "./LoadingOverlay.module.css";
import { useState, useEffect } from "react";

import image from "./../../../assets/img/Loading.png";

const LoadingOverlay = () => {
  const [statusIndex, setStatusIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const statusMessages = [
    { text: "Загружаем чаты...", emoji: "💬" },
    { text: "Подключаемся к серверу...", emoji: "🔌" },
    { text: "Почти готово...", emoji: "⚡" },
    { text: "Готовим печеньки...", emoji: "🍪" },
    { text: "Кормим хомячка...", emoji: "🐹" },
    { text: "Настраиваем уведомления...", emoji: "🔔" },
    { text: "Гладим котиков...", emoji: "😺" },
    { text: "Завариваем чай...", emoji: "☕" },
    { text: "Ещё секундочку...", emoji: "⏳" },
    { text: "Раскладываем смайлики...", emoji: "😊" },
    { text: "Калибруем пиксели...", emoji: "🖥️" },
    { text: "Полируем баги...", emoji: "🐛" },
    { text: "Кормим Тома...", emoji: "🐱" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setStatusIndex((prev) => (prev + 1) % statusMessages.length);
        setFade(true);
      }, 400);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.containerOverlay}>
      <div className={styles.loaderContent}>
        <div className={styles.containerImg}>
          <img
            className={styles.img}
            src={image}
            alt="Анимация загрузки"
            width={120}
            height={120}
          />
          <div className={styles.loadingDots}>
            <span className={styles.dot}>~</span>
            <span className={styles.dot}>~</span>
            <span className={styles.dot}>~</span>
          </div>
        </div>

        <div
          className={`${styles.loadingStatus} ${fade ? styles.fadeIn : styles.fadeOut}`}
          aria-live="polite"
          role="status"
        >
          {statusMessages[statusIndex].emoji} {statusMessages[statusIndex].text}
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
