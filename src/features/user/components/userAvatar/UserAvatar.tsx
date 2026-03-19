import { useEffect, useRef, useState } from "react";
import styles from "./UserAvatar.module.css";

import { icons } from "../../../../shared/icons/icons";
import TooltipTop from "../../../../shared/ui/tooltip/TooltipTop";
import { api } from "../../../../api/api";
import UserStatus from "../userStatus/UserStatus";
import { useAppSelector } from "../../../../app/store/hooks";

interface UserAvatarProps {
  src?: string;
  size?: number;
  alt?: string;
  switchAvatar?: boolean;
}

const UserAvatar = ({
  switchAvatar = false,
  src,
  size = 40,
  alt = "User avatar",
}: UserAvatarProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);

  const avatarUrl = src;

  const SwitchAvatar = icons.switchAvatar;

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("access", "PUBLIC");
    console.log("formData", formData);

    try {
      const response = await api.post("/storage/upload", formData);
    } catch (err) {
      console.log("ошибка");
    }

    for (let pair of formData.entries()) {
      console.log(pair[0] + ": " + pair[1]);
    }
  };

  return (
    <div
      className={styles.containerUserAvatar}
      style={{ width: size, height: size }}
    >
      <img src={avatarUrl} alt={alt} className={styles.avatarImg} />

      {switchAvatar && (
        <>
          <button
            type="button"
            className={styles.changeAvatarBtn}
            onClick={openFileDialog}
          >
            <TooltipTop text="Сменить">
              <SwitchAvatar className={styles.icon} />
            </TooltipTop>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </>
      )}
    </div>
  );
};

export default UserAvatar;
