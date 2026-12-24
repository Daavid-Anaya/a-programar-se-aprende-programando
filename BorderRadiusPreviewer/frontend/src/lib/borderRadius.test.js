import { describe, it, expect } from 'vitest' 
import { buildBorderRadiusValue, formatBorderRadiusDeclaration } from './borderRadius'

describe('buildBorderRadiusValue', () => {
    it('devuelve un valor cuando todas las esquinas son iguales', () => {
        const horizontal = { topLeft: 20, topRight: 20, bottomRight: 20, bottomLeft: 20 }
        const unit = 'px'

        const result = buildBorderRadiusValue({ horizontal, unit })

        expect(result).toBe('20px')
    })

    it('devuelve dos valores cuando esquinas opuestas coinciden', () => {
        // 1. Preparar los datos de entrada
        const horizontal = { topLeft: 10, topRight: 30, bottomRight: 10, bottomLeft: 30 }
        const unit = 'px'

        const result = buildBorderRadiusValue({ horizontal, unit })

        expect(result).toBe('10px 30px')
    })

    it('devuelve tres valores cuando topRight y bottomLeft coinciden', () => {
        const horizontal = { topLeft: 10, topRight: 20, bottomRight: 30, bottomLeft: 20 }
        const unit = 'px'

        const result = buildBorderRadiusValue({ horizontal, unit })

        expect(result).toBe('10px 20px 30px')
    })

    it('devuelve cuatro valores cuando todas las esquinas son distintas', () => {
        const horizontal = { topLeft: 10, topRight: 30, bottomRight: 20, bottomLeft: 40 }
        const unit = 'px'

        const result = buildBorderRadiusValue({ horizontal, unit })

        expect(result).toBe('10px 30px 20px 40px')
    })
})

describe('formatBorderRadiusDeclaration', () => {
    it('formatea el valor como declaración CSS', () => {
        const borderRadiusValue = '20px'

        const result = formatBorderRadiusDeclaration(borderRadiusValue)

        expect(result).toBe('border-radius: 20px;')
    })
})