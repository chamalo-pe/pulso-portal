import type { StateCreator } from "zustand";
import type { Layout } from "../types";
import { getLayoutPreferences, saveLayoutPreferences } from "../services/LayoutService";

export type LayoutSliceType = {
    layoutPreferences: Layout,
    saveLayoutPreferences: (layout: Layout) => void,
    openSidebar: () => void,
    closeSidebar: () => void,
}

export const createLayoutSlice: StateCreator<LayoutSliceType> = (set, get) => ({
    layoutPreferences: getLayoutPreferences(),
    saveLayoutPreferences: (layout: Layout) => {
        saveLayoutPreferences(layout)
    },
    openSidebar: () => {
        const newLayoutPreferences: Layout = {
            ...get().layoutPreferences,
            sidebar: "open",
        }

        set({ layoutPreferences: newLayoutPreferences })
        saveLayoutPreferences(newLayoutPreferences)
    },
    closeSidebar: () => {
        const newLayoutPreferences: Layout = {
            ...get().layoutPreferences,
            sidebar: "close",
        }

        set({ layoutPreferences: newLayoutPreferences })
        saveLayoutPreferences(newLayoutPreferences)
    },
})