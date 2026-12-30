export function buildBorderRadiusValue({ horizontal, vertical, unit }) {
    const horizontalValue = formatRadii(horizontal, unit)

    if (vertical === undefined) {
        return horizontalValue
    }

    const verticalValue = formatRadii(vertical, unit)
    
    if (horizontalValue === verticalValue) {
        return horizontalValue
    }
    
    return `${horizontalValue} / ${verticalValue}`
}

function formatRadii(radii, unit) {
    return shortenRadii(radii).map(corner => formatRadiusValue(corner, unit)).join(' ')
}

function shortenRadii(radii) {
    const { topLeft, topRight, bottomRight, bottomLeft } = radii

    if (topLeft === topRight && topRight === bottomRight &&
        bottomRight === bottomLeft ) {
        return [topLeft]
    } else if (topLeft === bottomRight && topRight === bottomLeft) {
        return [topLeft, topRight]
    } else if (topRight === bottomLeft) {
        return [topLeft, topRight, bottomRight]
    }

    return [topLeft, topRight, bottomRight, bottomLeft]
}

function formatRadiusValue(corner, unit) {
    return corner === 0 ? '0' : `${corner}${unit}`
}

export function formatBorderRadiusDeclaration(value) {
    return `border-radius: ${value};`
}