export function buildBorderRadiusValue({ horizontal, unit }) {
    return shortenRadii(horizontal).map(corner => formatRadiusValue(corner, unit)).join(' ')
}

function shortenRadii(horizontal) {
    const { topLeft, topRight, bottomRight, bottomLeft } = horizontal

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