export interface UserInfo {
  className: string;
  seatNumber: string;
  name: string;
}

export interface Question {
  id: number;
  type: "morse" | "caesar";
  encoded: string;
  answer: string;
  hint?: string;
  shift?: number;
}

export type GameStage = "registration" | "game" | "result";
