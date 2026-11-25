import { create } from "zustand";
import { createAuthslice, type AuthSliceType } from "./authSlice";
import { devtools } from "zustand/middleware";

export const useAppStore = create<AuthSliceType>()(devtools((...a) => ({
    ...createAuthslice(...a)
})))