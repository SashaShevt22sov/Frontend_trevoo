import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { Frame } from "@stomp/stompjs";

let client: Client | null = null;

export const connectWebSocket = (
  token: string,
  onConnectSubStatusUser?: (client: Client) => void,
) => {
  if (client) {
    if (client.active && client.connected) {
      console.log("✅ Веб сокет подключен и готов");
      return client;
    }

    if (!client.active) {
      console.log("🔄 Попытка переподключения вебсокета...");
      client.activate();
      return client;
    }
  }

  console.log("🔌Создаю новый веб сокет");

  client = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),

    connectHeaders: {
      Authorization: "Bearer " + token,
    },

    reconnectDelay: 5000,
    onConnect: (frame: Frame) => {
      console.log("✅ WebSocket успешно подключен", frame);

      if (onConnectSubStatusUser) {
        console.log("Зашел в if в сокете");
        onConnectSubStatusUser(client!);
      }
    },
    onDisconnect: (frame: Frame) => {
      console.log("❌ WebSocket отключен ", frame);
    },

    onStompError: (frame: Frame) => {
      console.error("🚨 STOMP ошибка", frame);
    },

    onWebSocketError: (event: Event) => {
      console.error("🌐 WebSocket ошибка", event);
    },

    onWebSocketClose: (event: CloseEvent) => {
      console.log("🔒 WebSocket закрыт", event);
    },
  });

  client.activate();
  return client;
};

export const disconnectWebSocket = () => {
  if (client) {
    client.deactivate();
    client = null;
    console.log("❌ WebSocket отключен ");
  }
};

export const getWebSocketClient = () => client;
