import { Client } from "@stomp/stompjs";
import {
  setUserOnline,
  setUserOffline,
} from "../../features/user/components/userStatus/userStatusSlice";

export const subscribeOnlineStatus = (client: Client, dispatch: any) => {
  client.subscribe("/topic/user-online", (message) => {
    const username = message.body;
    console.log("RAW message:", message.body);
    dispatch(setUserOnline(username));
  });

  client.subscribe("/topic/user-offline", (message) => {
    const username = message.body;
    dispatch(setUserOffline(username));
  });
};
