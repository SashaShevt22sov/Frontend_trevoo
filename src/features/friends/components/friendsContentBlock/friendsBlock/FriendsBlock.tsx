import { useRef, useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

// -----------------> Components
import UserName from "../../../../user/components/userName/UserName";
import FriendsBlockPopover from "./friendsBlockPopover/FriendsBlockPopover";
import { Portal } from "../../../../Portal/Portal";

// -----------------> Styles
import styles from "./FriendsBlock.module.css";
import { useAppSelector } from "../../../../../app/store/hooks";

// -----------------> Types/Interfaces
interface FriendsBlockProps {
  friendId: number;
  friendUsername: string;
  online: boolean;
}

const FriendsBlock = ({
  friendUsername,
  online,
  friendId,
}: FriendsBlockProps) => {
  // -----------------> State
  const [isOpen, setIsOpen] = useState(false); // Состояние открытия поповера
  const [popoverPos, setPopoverPos] = useState({ top: 0, left: 0 }); // Позиция поповера
  const [isMobile, setIsMobile] = useState(false); // Флаг мобильного устройства

  // -----------------> Refs
  const ref = useRef<HTMLDivElement>(null); // Ref для блока друга
  const popoverRef = useRef<HTMLDivElement>(null); // Ref для поповера
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null); // Таймер для задержки закрытия

  // -----------------> Effects
  // Определение мобильного устройства
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Закрытие при клике вне поповера (только для мобильных)
  useEffect(() => {
    if (!isMobile || !isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        ref.current &&
        !ref.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMobile, isOpen]);

  // -----------------> Handlers
  // Обновление позиции поповера
  const updatePopoverPosition = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();

      let left = rect.right + 15;
      let top = rect.top + rect.height / 2;

      if (isMobile) {
        left = window.innerWidth / 2;
        top = window.innerHeight / 2;
      }

      setPopoverPos({ top, left });
    }
  };

  // Обработчик наведения мыши (только для десктопа)
  const handleMouseEnter = () => {
    if (isMobile) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    updatePopoverPosition();
    setIsOpen(true);
  };

  // Обработчик ухода мыши (только для десктопа)
  const handleMouseLeave = () => {
    if (isMobile) return;

    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 100);
  };

  // Обработчик клика (только для мобильных)
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!isMobile) return;

    updatePopoverPosition();
    setIsOpen((prev) => !prev);
  };

  // Обработчик наведения на поповер (только для десктопа)
  const handlePopoverMouseEnter = () => {
    if (isMobile) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  // Обработчик ухода с поповера (только для десктопа)
  const handlePopoverMouseLeave = () => {
    if (isMobile) return;

    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 100);
  };

  // -----------------> Render
  return (
    <div
      ref={ref}
      className={styles.containerFriendsBlock}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* -----------------> Avatar */}
      <span className={styles.avatar}></span>

      {/* -----------------> Username */}
      <span className={styles.username}>
        <UserName status={online} username={friendUsername} size="xs" />
      </span>

      {/* -----------------> Popover */}
      <AnimatePresence>
        {isOpen && (
          <Portal>
            <div
              ref={popoverRef}
              onMouseEnter={handlePopoverMouseEnter}
              onMouseLeave={handlePopoverMouseLeave}
              onClick={(e) => e.stopPropagation()}
            >
              <FriendsBlockPopover
                friendId={friendId}
                friendUsername={friendUsername}
                style={{
                  position: "fixed",
                  top: popoverPos.top,
                  left: popoverPos.left,
                  transform: isMobile
                    ? "translate(-50%, -50%)"
                    : "translateY(-50%)",
                  zIndex: 9999,
                  maxWidth: isMobile ? "90vw" : "auto",
                }}
              />
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FriendsBlock;
