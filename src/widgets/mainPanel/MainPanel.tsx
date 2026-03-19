import styles from "./MainPanel.module.css";

import { useState, useEffect } from "react";

import { AnimatePresence } from "framer-motion";

import ModalCreateServer from "../../features/server/components/modal/ModalCreateServer";
import ModalConnectServer from "../../features/server/components/modal/ModalConnectServer";
import SuccessPanel from "../../shared/ui/infoPanels/success/SuccessPanel";

import { icons } from "../../shared/icons/icons";

import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { hideFlashMessage } from "../../shared/ui/infoPanels/slice/InfoPanelSlice";

const MainPanel = () => {
  const flashMessage = useAppSelector((state) => state.infoPanel.flashMessage); //=== Redux
  const dispatch = useAppDispatch(); //==============================================

  const CreateServerIcon = icons.createServer; //=========== ИКОНКИ
  const ConnectServerIcon = icons.connectServer; //=========

  const [serverCreateModal, setServerCreateModal] = useState<boolean>(false); //==== React state
  const [serverConnectModal, setServerConnectModal] = useState<boolean>(false); //==

  return (
    <div className={styles.containerMainPanel}>
      <AnimatePresence>
        {serverCreateModal && (
          <ModalCreateServer onClose={() => setServerCreateModal(false)} />
        )}

        {serverConnectModal && (
          <ModalConnectServer onClose={() => setServerConnectModal(false)} />
        )}
      </AnimatePresence>
      <div className={styles.containerCenterBlock}>
        <span
          className={styles.containerCreateServer}
          onClick={() => setServerCreateModal(true)}
        >
          <CreateServerIcon className={styles.icon} /> Создать сервер
        </span>
        <span
          className={styles.containerConnectServer}
          onClick={() => setServerConnectModal(true)}
        >
          <ConnectServerIcon className={styles.icon} /> Подключиться к серверу
        </span>
      </div>
    </div>
  );
};

export default MainPanel;
