import { onMounted, ref } from 'vue'

export const BUILTIN_WEDDING_FONTS: ReadonlyArray<{ family: string, label: string, value: string }> = [
    { family: '思源宋体', label: '思源宋体 SemiBold（内置婚礼衬线）', value: '思源宋体' },
    { family: '钟齐志莽行书', label: '钟齐志莽行书（内置婚礼书法）', value: '钟齐志莽行书' },
]

function createBuiltinFontMap(): Map<string, { name: string, value: string }[]> {
    const res = new Map<string, { name: string, value: string }[]>()
    for (const item of BUILTIN_WEDDING_FONTS) {
        res.set(item.family, [{ name: item.label, value: item.value }])
    }
    return res
}

export function useLocalFonts() {
    const fonts = ref<Map<string, { name: string, value: string }[]>>(createBuiltinFontMap())
    const disabled = ref(false)
    const formatFonts = (list: FontData[]): Map<string, { name: string, value: string }[]> => {
        const res = createBuiltinFontMap()
        for (const item of list) {
            if (!res.has(item.family)) {
                res.set(item.family, [])
            }

            const fontArray = res.get(item.family)
            if (!Array.isArray(fontArray)) {
                continue
            }
            if (item.family === item.fullName) {
                fontArray.push({ name: item.style, value: item.fullName })
                continue
            }
            const name = item.fullName.replace(item.family, '').trim()
            const value = item.fullName
            fontArray.push({ name, value })
        }
        return res
    }
    const getFonts = async () => {
        if (!window.queryLocalFonts) {
            fonts.value = createBuiltinFontMap()
            return
        }
        try {
            const list = await window.queryLocalFonts()
            fonts.value = formatFonts(list)
        }
        catch {
            fonts.value = createBuiltinFontMap()
        }
    }

    onMounted(() => {
        // Built-in wedding fonts are always selectable even when queryLocalFonts is unavailable.
        disabled.value = false
    })

    return {
        disabled,
        fonts,
        getFonts,
    }
}
