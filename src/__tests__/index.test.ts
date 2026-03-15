describe('beehive-deck', () => {
    it('should export BeehiveDeck component', async () => {
        const mod = await import('../index');
        expect(mod).toBeDefined();
        expect(mod.BeehiveDeck).toBeDefined();
        expect(typeof mod.BeehiveDeck).toBe('function');
    });

    it('should export HexagonItem component', async () => {
        const mod = await import('../index');
        expect(mod.HexagonItem).toBeDefined();
        expect(typeof mod.HexagonItem).toBe('function');
    });
});
