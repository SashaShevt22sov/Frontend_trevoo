export interface FriendInfo {
  friendId: number;
  friendUsername: string;
  status: "PENDING" | "ACCEPTED";
  createdAt: string;
}

export interface FriendAddRequest {
  username: string;
}

export interface FriendAddResponse {
  message: string;
}
