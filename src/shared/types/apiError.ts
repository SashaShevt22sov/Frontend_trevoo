export interface BackendError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  code?: string;
  validationErrors?: Record<string, string>;
}
