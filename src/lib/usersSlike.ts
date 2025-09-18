import { create } from "zustand";
import { persist } from "zustand/middleware";


export interface IUsers {
  id: number;
  full_name: string;
  phone: string;
  email: string;
  password: string;
}

type Store = {
  data: IUsers[];
  addUsers: (payload: Omit<IUsers, "id">) => void;
  removeUsers: (payload: number) => void;
  editingUsers: IUsers | null;
  updateUser: (payload: IUsers) => void;
  setEditingUser: (payload: IUsers | null) => void;
};

export const useUsers = create<Store>()(
  persist(
    (set) => ({
      data: [],
      editingUsers: null,
      addUsers: (payload) =>
        set((state) => {
          const newData = {
            ...payload,
            id: state.data.length > 0 ? state.data.at(-1)!.id + 1 : 1,
          };
          return { ...state, data: [...state.data, newData] };
        }),

      removeUsers: (payload) =>
        set((state) => ({
          ...state,
          data: state.data.filter((i) => i.id !== payload),
        })),
      updateUser: (payload) =>
        set((state) => ({
          ...state,
          data: state.data.map((itme) =>
            itme.id === payload.id ? { ...itme, ...payload } : itme
          ),
          editingUsers: null,
        })),
      setEditingUser: (payload) => set({ editingUsers: payload }),
    }),
    {
      name: "data",
    }
  )
);
