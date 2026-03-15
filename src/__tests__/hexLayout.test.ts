import { computeHexPositions } from '../utils/hexLayout';

describe('computeHexPositions', () => {
    it('should return correct number of positions', () => {
        const result = computeHexPositions(7, 5, 65);
        expect(result.positions).toHaveLength(7);
    });

    it('should return positive container dimensions', () => {
        const result = computeHexPositions(10, 5, 65);
        expect(result.containerWidth).toBeGreaterThan(0);
        expect(result.containerHeight).toBeGreaterThan(0);
    });

    it('should handle single item', () => {
        const result = computeHexPositions(1, 5, 65);
        expect(result.positions).toHaveLength(1);
        expect(result.containerWidth).toBeGreaterThan(0);
    });

    it('should handle zero items', () => {
        const result = computeHexPositions(0, 5, 65);
        expect(result.positions).toHaveLength(0);
        expect(result.containerHeight).toBe(0);
    });

    it('should scale container width with maxWidth', () => {
        const narrow = computeHexPositions(10, 3, 65);
        const wide = computeHexPositions(10, 6, 65);
        expect(wide.containerWidth).toBeGreaterThan(narrow.containerWidth);
    });

    it('should scale with hexSize', () => {
        const small = computeHexPositions(5, 5, 30);
        const large = computeHexPositions(5, 5, 80);
        expect(large.containerWidth).toBeGreaterThan(small.containerWidth);
    });
});
