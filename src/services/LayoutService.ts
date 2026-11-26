import { LayoutSchema } from "../schemas/layout-schema"
import type { Layout } from "../types"

const localStorageKey = "pulso.layout"

export const saveLayoutPreferences = (setting: Layout): void => {
    localStorage.setItem(localStorageKey, JSON.stringify(setting))
}

export const getLayoutPreferences = (): Layout => {
    let layoutPref: Layout = {
        sidebar: isMobile() ? "close" : "open"
    }

    const layout = localStorage.getItem(localStorageKey)
    if (!layout) {
        saveLayoutPreferences(layoutPref)
        return layoutPref
    }

    try {
        const result = LayoutSchema.safeParse(JSON.parse(layout))
        if (!result.success) {
            saveLayoutPreferences(layoutPref)
            return layoutPref
        }

        layoutPref = {
            ...result.data,
            sidebar: isMobile() ? "close" : result.data.sidebar
        }
        saveLayoutPreferences(layoutPref)
        return layoutPref
    } catch {
        saveLayoutPreferences(layoutPref)
        return layoutPref
    }
}

export const isMobile = (): boolean =>
    window.matchMedia('(max-width: 767px)').matches;