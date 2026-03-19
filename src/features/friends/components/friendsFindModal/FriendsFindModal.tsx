import { useEffect, useState } from "react";
import styles from "./FriendsFindModal.module.css";

import { modalVariants } from "../../../../assets/animations/modal.variants";
import { motion } from "framer-motion";

import { validateUsername } from "./usernameValidation";

import {
  useCancelAddFriendMutation,
  useGetFriendsQuery,
  useGetOutgoingRequestsQuery,
  useRequestAddFriendMutation,
} from "../../friendsApi";

import type { FriendInfo } from "../../friendsType";

import { useAppDispatch, useAppSelector } from "../../../../app/store/hooks";
import {
  hideFlashMessage,
  showFlashMessage,
} from "../../../../shared/ui/infoPanels/slice/InfoPanelSlice";

import SuccessPanel from "../../../../shared/ui/infoPanels/success/SuccessPanel";

import FriendsList from "./friendsList/FriendsList";
import FriendsRequest from "./friendsRequest/FriendsRequest";
import { BackendError } from "../../../../shared/types/apiError";

interface Props {
  onClose?: () => void;
}

const FriendsFindModal = ({ onClose }: Props) => {
  const [searchValue, setSearchValue] = useState(""); // ----> username который отправляем

  const [clientError, setClientError] = useState("");
  const [clientWarning, setClientWarning] = useState("");

  const flashMessage = useAppSelector((state) => state.infoPanel.flashMessage); // ----> панель после успешного запроса
  const currentUsername = useAppSelector((state) => state.auth.user?.username); // ----> Вытаскиваю username что бы проверить на добавления самого себя
  const dispatch = useAppDispatch();

  const { data: outgoingRequests = [] } = useGetOutgoingRequestsQuery(); // ----> список отправленных заявок
  const { data: friendsData } = useGetFriendsQuery(); // ----> список друзей
  const friends: FriendInfo[] = friendsData ?? []; // ----> ts мозги делает проверка что не und

  const [requestAddFriend] = useRequestAddFriendMutation(); // ----> функция отправки
  const [cancelAddFriend] = useCancelAddFriendMutation(); // ---->функция отмены заявки

  // ==================================================================== ESC закрытие
  useEffect(() => {
    const handleKeyEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyEscape);
    return () => {
      window.removeEventListener("keydown", handleKeyEscape);
    };
  }, [onClose]);

  // ==================================================================== Отправка заявки в друзья(USERNAME)
  const handleSearch = async () => {
    //---------------------------------------------------> Валидирую username
    const { error, warning } = validateUsername({
      value: searchValue,
      currentUsername: currentUsername,
      outgoingRequests,
      friends,
    }); //------------------------------------------------>
    setClientError(error ?? "");
    setClientWarning(warning ?? "");

    if (error || warning) return;

    try {
      await requestAddFriend({ username: searchValue }).unwrap();

      dispatch(
        showFlashMessage({
          message: "Заявка успешно отправлена",
          type: "successAddFriends",
        }),
      );

      setSearchValue("");
    } catch (error: any) {
      const validationErrors = error?.data?.validationErrors;

      if (validationErrors?.username) {
        setClientError(validationErrors.username);
      } else if (error?.data?.message) {
        setClientError(error.data.message);
      } else {
        setClientError("Произошла неизвестная ошибка");
      }
    }
  };

  // ==================================================================== Отмена исходящей заявки в друзья
  const handleCancel = async (friendUsername: string) => {
    try {
      await cancelAddFriend({ friendUsername }).unwrap();
    } catch (err: any) {
      console.error(err?.data?.message || "Ошибка отмены");
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      {flashMessage && flashMessage.type === "successAddFriends" && (
        <SuccessPanel
          message={flashMessage.message}
          onClose={() => dispatch(hideFlashMessage())}
          autoCloseDelay={2000}
        />
      )}

      <motion.div
        className={styles.modal}
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.contentWrapper}>
          <FriendsList friends={friends} />

          <FriendsRequest
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            onSearch={handleSearch}
            outgoingRequests={outgoingRequests}
            onCancel={handleCancel}
            onClose={onClose}
            clientError={clientError}
            setClientError={setClientError}
            clientWarning={clientWarning}
            setClientWarning={setClientWarning}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default FriendsFindModal;
