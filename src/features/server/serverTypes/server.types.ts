export interface CreateServerRequest {
  name: string;
}
export interface CreateServerResponse {
  id: number;
  name: string;
  ownerId: number;
  ownerUsername: string;
  inviteCode: string;
}
