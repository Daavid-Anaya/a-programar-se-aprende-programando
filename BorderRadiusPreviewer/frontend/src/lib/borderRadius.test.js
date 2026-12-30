import { describe, it, expect } from 'vitest' 
import { buildBorderRadiusValue, formatBorderRadiusDeclaration } from './borderRadius'

describe('buildBorderRadiusValue', () => {
    it.each([
        {
            description: 'devuelve un valor cuando todas las esquinas son iguales',
            horizontal: { topLeft: 20, topRight: 20, bottomRight: 20, bottomLeft: 20 },
            unit: 'px',
            expected: '20px'
        },
        {
            description: 'devuelve 0 cuando todas las esquinas son iguales a 0',
            horizontal: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
            unit: 'px',
            expected: '0'
        },
        {
            description: 'devuelve dos valores cuando esquinas opuestas coinciden',
            horizontal: { topLeft: 10, topRight: 30, bottomRight: 10, bottomLeft: 30 },
            unit: 'px',
            expected: '10px 30px'
        },
        {
            description: 'devuelve dos valores cuando esquinas opuestas coinciden y una de ellas es 0',
            horizontal: { topLeft: 0, topRight: 20, bottomRight: 0, bottomLeft: 20 },
            unit: 'px',
            expected: '0 20px'
        },
        {
            description: 'devuelve tres valores cuando topRight y bottomLeft coinciden',
            horizontal: {topLeft: 10, topRight: 20, bottomRight: 30, bottomLeft: 20},
            unit: 'px',
            expected: '10px 20px 30px'
        },
        {
            description: 'devuelve cuatro valores cuando todas las esquinas son distintas',
            horizontal: { topLeft: 10, topRight: 30, bottomRight: 20, bottomLeft: 40 },
            unit: 'px',
            expected: '10px 30px 20px 40px'
        },
        {
            description: 'respeta unidades diferentes a px',
            horizontal: { topLeft: 10 , topRight: 20, bottomRight: 30, bottomLeft: 40 },
            unit: '%',
            expected: '10% 20% 30% 40%'
        },
    ])('$description', ({ horizontal, unit, expected }) => {
        const result = buildBorderRadiusValue({ horizontal, unit })

        expect(result).toBe(expected)
    })

    it.each([
        {
            description: 'separa con una barra los radios horizontales y verticales',
            horizontal: { topLeft: 10, topRight: 10, bottomRight: 10, bottomLeft: 10 },
            vertical: { topLeft: 20, topRight: 20, bottomRight: 20, bottomLeft: 20 },
            unit: 'px',
            expected: '10px / 20px'
        },
        {
            description: 'devuelve ocho valores cuando todos los radios son distintos',
            horizontal: { topLeft: 10, topRight: 20, bottomRight: 30, bottomLeft: 40 },
            vertical: { topLeft: 40, topRight: 30, bottomRight: 20, bottomLeft: 10 },
            unit: 'px',
            expected: '10px 20px 30px 40px / 40px 30px 20px 10px'
        },
        {
            description: 'omite la barra cuando los verticales son iguales a los horizontales',
            horizontal: { topLeft: 10, topRight: 20, bottomRight: 30, bottomLeft: 40 },
            vertical: { topLeft: 10, topRight: 20, bottomRight: 30, bottomLeft: 40 },
            unit: 'px',
            expected: '10px 20px 30px 40px'
        }
    ])('$description', ({ horizontal, vertical, unit, expected }) => {
        const result = buildBorderRadiusValue({ horizontal, vertical, unit })

        expect(result).toBe(expected)
    })
})

describe('formatBorderRadiusDeclaration', () => {
    it('formatea el valor como declaración CSS', () => {
        const borderRadiusValue = '20px'

        const result = formatBorderRadiusDeclaration(borderRadiusValue)

        expect(result).toBe('border-radius: 20px;')
    })
})
