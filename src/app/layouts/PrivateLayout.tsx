import { Outlet, useMatch } from "react-router-dom";

import styles from "../app.module.css";
import LeftPanel from "../../widgets/leftPanel/LeftPanel";
import RightPanel from "../../widgets/rightPanel/RightPanel";
import BottomPanel from "../../widgets/bottomPanel/BottomPanel";
import SuccessPanel from "../../shared/ui/infoPanels/success/SuccessPanel";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { hideFlashMessage } from "../../shared/ui/infoPanels/slice/InfoPanelSlice";
import { useEffect } from "react";
import { connectWebSocket, disconnectWebSocket } from "../../webSocket/Socket";
import { subscribeOnlineStatus } from "../../webSocket/wsUserStatus/WsUserStatus";
import { Portal } from "../../features/Portal/Portal";
import PrivateChatModal from "../../features/privateChat/components/privateChatModal/PrivateChatModal";

const PrivateLayout = () => {
  const token = useAppSelector((state) => state.auth.accessToken);

  const flashMessage = useAppSelector((state) => state.infoPanel.flashMessage);
  const dispatch = useAppDispatch();

  const activeChat = useAppSelector((state) => state.privateChat.activeChat);

  const isServerPage = useMatch("/servers/:serverId");

  // --------------------- Подключение веб сокета при успешной авторизации или регистрации
  useEffect(() => {
    if (token) {
      connectWebSocket(
        token,
        (client) => subscribeOnlineStatus(client, dispatch), // --------------------- подписываюсь на статус пользователя
      );
    } else {
      disconnectWebSocket();
    }
  }, [token]);

  return (
    <>
      {flashMessage && flashMessage.type === "successAuth" && (
        <SuccessPanel
          message={flashMessage.message}
          onClose={() => dispatch(hideFlashMessage())}
        />
      )}
      <div className={styles.containerApp}>
        <div className={styles.containerMainPanel}>
          <Outlet />
        </div>

        {!isServerPage && <LeftPanel />}
        {!isServerPage && <BottomPanel />}

        {activeChat && (
          <Portal>
            <PrivateChatModal />
          </Portal>
        )}
      </div>
    </>
  );
};

export default PrivateLayout;
