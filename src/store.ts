import { Vector2 } from "three";
import { create } from "zustand";

export interface IPointState {
  points: Vector2[];
  add: (point: Vector2) => void;
  remove: (idx: number) => void;
  move: (idx: number, position: Vector2) => void;
}

export const store = create<IPointState>((set, get) => ({
  points: Array.from({ length: 20 }).map(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (_) => new Vector2((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5),
  ),
  add: (point) => {
    set((state) => ({ points: [...state.points, point] }));
  },
  remove: (idx) => {
    set((state) => ({ points: state.points.toSpliced(idx, 1) }));
  },
  move: (idx, position) => {
    const state = get();
    const pts = [...state.points];
    pts[idx] = position;
    set(() => ({ points: pts }));
  },
}));
