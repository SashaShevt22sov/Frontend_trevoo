export interface NotificationWebSoketResponse {
  id: number;
  title: string;
  message: string;
  senderUsername: string;
  type: "FRIEND_REQUEST";
  typeWebSocket: string | null;
}
export interface NotificationAllResponse {
  id: number;
  title: string;
  message: string;
  senderUsername: string;
  type: "FRIEND_REQUEST";
}
