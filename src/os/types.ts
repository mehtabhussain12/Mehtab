export type AppId =
  | "about"
  | "terminal"
  | "archive"
  | "skills"
  | "contact"
  | `p:${string}`;

export interface WinState {
  id: AppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  min: boolean;
  max: boolean;
}

export type OpenFn = (id: AppId) => void;
