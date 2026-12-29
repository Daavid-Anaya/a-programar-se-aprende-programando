export const MAX_RADIUS = { px: 200, '%': 100 }

export function sanitizeRadius(rawValue, unit) {
    const filteredValue = rawValue.replace(/[^0-9]/g, '')
    const hasInvalidCharacters = filteredValue !== rawValue    
    const errors = []

    let parsedValue  = filteredValue === '' ? '' : parseInt(filteredValue, 10)
    
    if (hasInvalidCharacters) {
        errors.push('Solo se permiten números enteros.')
    }
    
    if (parsedValue > MAX_RADIUS[unit]) {
        errors.push(`El valor máximo es ${MAX_RADIUS[unit]} ${unit}.`)
        parsedValue = MAX_RADIUS[unit]
    } 

    return { value: parsedValue, warning: errors.length > 0 ? errors.join(' ') : null }
}