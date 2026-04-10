// authStore.js
import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("userBola")) || null,
  token: localStorage.getItem("tokenBola") || null,

  login: (dataUser, dataToken) => {
    localStorage.setItem("userBola", JSON.stringify(dataUser));
    localStorage.setItem("tokenBola", dataToken);
    set({ user: dataUser, token: dataToken });
  },

  logout: () => {
    localStorage.removeItem("userBola");
    localStorage.removeItem("tokenBola");
    set({ user: null, token: null });
  },
}));

export default useAuthStore;
