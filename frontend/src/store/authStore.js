import { create } from "zustand";
import api from "../services/api";

const useAuthStore = create((set) => ({
  user: null,
  loading: false,

  signup: async (formData) => {
    try {
      set({ loading: true });

      const { data } = await api.post("/auth/signup", formData);

      set({
        user: data.user,
        loading: false,
      });

      return data;

    } catch (error) {
  console.log("Status:", error.response?.status);
  console.log("Response:", error.response?.data);

  set({ loading: false });

  throw new Error(
    error.response?.data?.message || "Something went wrong"
  );
}
  },
  login: async (formData) => {
  try {
    set({ loading: true });

    const { data } = await api.post("/auth/login", formData);

    set({
      user: data.user,
      loading: false,
    });

    return data;

  } catch (error) {
    set({ loading: false });

    throw new Error(
      error.response?.data?.message || "Something went wrong"
    );
  }
},

}));





export default useAuthStore;