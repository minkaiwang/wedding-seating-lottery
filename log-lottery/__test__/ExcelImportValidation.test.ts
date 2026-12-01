import { describe, expect, it } from 'vitest'
import { hasValidPersonImportHeaders } from '@/utils/excelImportValidation'
import { DEFAULT_WEDDING_SEATING_ORIGINS } from '@/utils/weddingSeatingOrigins'

describe('hasValidPersonImportHeaders', () => {
    const zhTemplate = ['uid', 'name', 'avatar', 'department', 'identity']
    const enTemplate = ['uid', 'name', 'department', 'identity']
    const weddingExport = ['uid', 'plannerGuestId', 'name', 'department', 'identity']

    it('accepts wedding planner 5-column export against both Chinese and English templates', () => {
        expect(hasValidPersonImportHeaders(zhTemplate, weddingExport)).toBe(true)
        expect(hasValidPersonImportHeaders(enTemplate, weddingExport)).toBe(true)
    })

    it('accepts minimal template rows containing name', () => {
        expect(hasValidPersonImportHeaders(enTemplate, ['uid', 'name'])).toBe(true)
    })

    it('rejects empty headers, missing name column, or unrelated spreadsheets', () => {
        expect(hasValidPersonImportHeaders(enTemplate, [])).toBe(false)
        expect(hasValidPersonImportHeaders(enTemplate, ['uid', 'department'])).toBe(false)
        expect(hasValidPersonImportHeaders(enTemplate, ['name', 'unknownColumn'])).toBe(false)
    })
})

describe('DEFAULT_WEDDING_SEATING_ORIGINS', () => {
    it('does not include third-party upstream demo domains', () => {
        expect(DEFAULT_WEDDING_SEATING_ORIGINS).not.toContain('https://wedding-seating-plan-pearl.vercel.app')
        expect(DEFAULT_WEDDING_SEATING_ORIGINS).toContain('http://localhost:3000')
    })
})
