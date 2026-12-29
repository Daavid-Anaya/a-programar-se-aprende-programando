import { describe, it, expect } from 'vitest'
import { sanitizeRadius } from './sanitizeRadius'

describe('sanitizeRadius', () => {
    it.each([
        {
            description: 'conservar un valor válido',
            rawValue: '50',
            unit: 'px',
            expected: { value: 50, warning: null }
        },
        {
            description: 'elimina los caracteres que no son dígitos',
            rawValue: '1x2',
            unit: 'px',
            expected: {value: 12, warning: 'Solo se permiten números enteros.'}
        },
        {
            description: 'limita el valor máximo para unidades de píxeles',
            rawValue: '250',
            unit: 'px',
            expected: {value: 200, warning: 'El valor máximo es 200 px.'}
        },
        {
            description: 'limita el valor máximo para unidades porcentuales',
            rawValue: '250',
            unit: '%',
            expected: {value: 100, warning: 'El valor máximo es 100 %.'}
        },
        {
            description: 'elimina los caracteres que no son dígitos y limita el valor máximo',
            rawValue: '2a50',
            unit: 'px',
            expected: {value: 200, warning: 'Solo se permiten números enteros. El valor máximo es 200 px.'}
        },
        {
            description: 'retorna un valor vacío cuando se proporciona un string vacío',
            rawValue: '',
            unit: 'px',
            expected: {value: '', warning: null}
        },
        {
            description: 'retorna un valor vacío cuando se proporciona un string con caracteres no válidos',
            rawValue: 'a',
            unit: 'px',
            expected: { value: '', warning: 'Solo se permiten números enteros.' }
        }
    ])('$description', ({ rawValue, unit, expected}) => {
        const result = sanitizeRadius(rawValue, unit)

        expect(result).toEqual(expected)
    })
})