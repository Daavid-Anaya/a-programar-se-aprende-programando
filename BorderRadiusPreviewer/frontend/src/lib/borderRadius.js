export function buildBorderRadiusValue({ horizontal, unit }) {
    if (horizontal.topLeft === horizontal.topRight && horizontal.topRight === horizontal.bottomRight &&
        horizontal.bottomRight === horizontal.bottomLeft ) {
        return horizontal.topLeft + unit
    } else if (horizontal.topLeft === horizontal.bottomRight && horizontal.topRight === horizontal.bottomLeft) {
        return horizontal.topLeft + unit + ' ' + horizontal.topRight + unit
    } else if (horizontal.topRight === horizontal.bottomLeft) {
        return horizontal.topLeft + unit + ' ' + horizontal.topRight + unit + ' ' + horizontal.bottomRight + unit
    }

    return horizontal.topLeft + unit + ' ' + horizontal.topRight + unit + ' ' + horizontal.bottomRight + unit + ' ' + horizontal.bottomLeft + unit
}

export function formatBorderRadiusDeclaration(value) {
    return 'border-radius: ' + value + ';'
}