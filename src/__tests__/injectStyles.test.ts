describe('injectStructuralStyles', () => {
    beforeEach(() => {
        // Remove any injected style tags and reset module state between tests
        document.querySelectorAll('style[data-beehive-deck-styles]').forEach((el) => el.remove());
        vi.resetModules();
    });

    it('appends a <style> tag to <head>', async () => {
        const { injectStructuralStyles } = await import('../utils/injectStyles');
        injectStructuralStyles();
        const tag = document.querySelector('style[data-beehive-deck-styles]');
        expect(tag).toBeInstanceOf(HTMLStyleElement);
        expect(tag?.textContent).toContain('[data-beehive-deck]');
    });

    it('is idempotent — only injects once per module load', async () => {
        const { injectStructuralStyles } = await import('../utils/injectStyles');
        injectStructuralStyles();
        injectStructuralStyles();
        const tags = document.querySelectorAll('style[data-beehive-deck-styles]');
        expect(tags).toHaveLength(1);
    });

    it('contains the scale-in keyframe', async () => {
        const { injectStructuralStyles } = await import('../utils/injectStyles');
        injectStructuralStyles();
        const tag = document.querySelector('style[data-beehive-deck-styles]');
        expect(tag?.textContent).toContain('@keyframes beehive-deck-scale-in');
    });

    it('contains theme selectors', async () => {
        const { injectStructuralStyles } = await import('../utils/injectStyles');
        injectStructuralStyles();
        const css = document.querySelector('style[data-beehive-deck-styles]')?.textContent ?? '';
        expect(css).toContain('[data-theme="light"]');
        expect(css).toContain('[data-beehive-hex-face="back"]');
    });
});
