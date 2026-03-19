export interface ConfirmPasswordRequest {
  resetToken: string;
  newPassword: string;
}
export interface ConfirmPasswordResponse {
  success: boolean;
  message: string;
}
