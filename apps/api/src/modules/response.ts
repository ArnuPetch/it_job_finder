export interface NormalResponse<T = unknown> {
  data: T;
  message: string;
  status: number;
}
