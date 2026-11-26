import {z} from 'zod'

export const LayoutSchema = z.object({
    sidebar: z.literal(["open", "close"])
})