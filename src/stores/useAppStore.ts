import { create } from "zustand";
import { createAuthslice, type AuthSliceType } from "./authSlice";
import { devtools } from "zustand/middleware";
import { createLayoutSlice, type LayoutSliceType } from "./layoutSlice";

export const useAppStore = create<AuthSliceType & LayoutSliceType>()(devtools((...a) => ({
    ...createAuthslice(...a),
    ...createLayoutSlice(...a)
})))