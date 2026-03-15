export function computeHexPositions(
    itemCount: number,
    maxWidth: number,
    hexSize: number,
): { positions: { x: number; y: number }[]; containerWidth: number; containerHeight: number } {
    const minWidth = Math.ceil(maxWidth / 2);
    const blockRows = (maxWidth - minWidth) * 2 + 1;
    const hexWidth = Math.sqrt(3) * hexSize;
    const verticalStep = 1.5 * hexSize;

    const positions: { x: number; y: number }[] = [];
    let count = 0;
    let row = 0;

    while (count < itemCount) {
        const blockRow = row % blockRows;
        const centerBlockRow = maxWidth - minWidth;
        const rowLength = maxWidth - Math.abs(centerBlockRow - blockRow);

        const xOffset = (maxWidth - rowLength) / 2;
        const colsInThisRow = Math.min(rowLength, itemCount - count);

        const startCol = Math.floor((rowLength - colsInThisRow) / 2);

        for (let i = 0; i < colsInThisRow; i++) {
            const column = startCol + i;
            const x = (column + xOffset) * hexWidth;
            const y = row * verticalStep;
            positions.push({ x, y });
            count++;
        }
        row++;
    }

    const containerWidth = maxWidth * hexWidth;
    const containerHeight = row > 0 ? (row - 1) * verticalStep + 2 * hexSize : 0;

    return { positions, containerWidth, containerHeight };
}
