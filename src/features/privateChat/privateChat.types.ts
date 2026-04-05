export interface PrivateChatCreateRequest {
  targetUserId: number;
}
export interface PrivateChatCreateResponse {
  chatId: number;
  friendId: number;
  friendUsername: string;
}
