import { create } from "zustand";
import { createAuthSlice, type AuthSliceType } from "./authSlice";
import { devtools } from "zustand/middleware";
import { createLayoutSlice, type LayoutSliceType } from "./layoutSlice";
import { createUserSlice, type UserSliceType } from "./userSlice";

export const useAppStore = create<AuthSliceType & LayoutSliceType & UserSliceType>()(devtools((...a) => ({
    ...createAuthSlice(...a),
    ...createLayoutSlice(...a),
    ...createUserSlice(...a)
})))