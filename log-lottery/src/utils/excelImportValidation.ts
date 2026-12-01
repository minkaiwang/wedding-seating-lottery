const EXTRA_ALLOWED_IMPORT_HEADERS = new Set(['plannerGuestId', 'avatar'])

/**
 * Validate imported spreadsheet headers against the active template.
 * Allows wedding seating exports (which add `plannerGuestId`) in both Chinese and English locales
 * while still requiring at least one valid template column (and `name`) and rejecting unrelated tables.
 */
export function hasValidPersonImportHeaders(
    templateHeaders: readonly string[],
    actualHeaders: readonly string[],
): boolean {
    if (actualHeaders.length === 0)
        return false

    const allowed = new Set<string>([...templateHeaders, ...EXTRA_ALLOWED_IMPORT_HEADERS])
    const normalizedActual = actualHeaders.map(h => h.trim()).filter(Boolean)
    if (normalizedActual.length === 0)
        return false

    const hasName = normalizedActual.includes('name')
    const hasTemplateOverlap = normalizedActual.some(h => templateHeaders.includes(h))
    const allRecognized = normalizedActual.every(h => allowed.has(h))
    return hasName && hasTemplateOverlap && allRecognized
}
