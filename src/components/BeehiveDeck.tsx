import React, { useMemo, useState, useEffect } from 'react';
import type { BeehiveDeckProps } from '../types';
import { computeHexPositions } from '../utils/hexLayout';
import { injectStructuralStyles } from '../utils/injectStyles';
import HexagonItem from './HexagonItem';

function BeehiveDeck({
    items,
    maxWidth = 5,
    hexSize = 65,
    theme,
    renderFront,
    renderBack,
}: BeehiveDeckProps) {
    // ── Theme resolution ──────────────────────────────────────────────────
    const prefersQuery = useMemo(
        () => (typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null),
        [],
    );
    const [osTheme, setOsTheme] = useState<'light' | 'dark'>(
        () => (prefersQuery?.matches ? 'dark' : 'light'),
    );
    useEffect(() => {
        if (!prefersQuery) return;
        const handler = (e: MediaQueryListEvent) => setOsTheme(e.matches ? 'dark' : 'light');
        prefersQuery.addEventListener('change', handler);
        return () => prefersQuery.removeEventListener('change', handler);
    }, [prefersQuery]);
    const resolvedTheme = theme ?? osTheme;

    // ── Inject structural styles once ─────────────────────────────────────
    useEffect(() => { injectStructuralStyles(); }, []);

    // ── Responsive breakpoints ────────────────────────────────────────────
    const [currentMaxWidth, setCurrentMaxWidth] = useState(maxWidth);
    const [currentHexSize, setCurrentHexSize] = useState(hexSize);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < 600) {
                setCurrentMaxWidth(3);
                setCurrentHexSize(45);
            } else if (width < 900) {
                setCurrentMaxWidth(4);
                setCurrentHexSize(55);
            } else {
                setCurrentMaxWidth(maxWidth);
                setCurrentHexSize(hexSize);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [maxWidth, hexSize]);

    // ── Layout computation ────────────────────────────────────────────────
    const { positions, containerWidth, containerHeight } = useMemo(
        () => computeHexPositions(items.length, currentMaxWidth, currentHexSize),
        [items.length, currentMaxWidth, currentHexSize],
    );

    const hexWidth = Math.sqrt(3) * currentHexSize;

    return (
        <div
            data-beehive-deck=""
            data-theme={resolvedTheme}
            style={{
                width: `${containerWidth}px`,
                height: `${containerHeight}px`,
            }}
        >
            {items.map((item, index) => {
                const pos = positions[index];
                return (
                    <div
                        key={item.id}
                        data-beehive-hex=""
                        style={{
                            left: `${pos.x}px`,
                            top: `${pos.y}px`,
                            width: `${hexWidth}px`,
                            height: `${2 * currentHexSize}px`,
                        }}
                    >
                        <HexagonItem
                            item={item}
                            index={index}
                            renderFront={renderFront}
                            renderBack={renderBack}
                        />
                    </div>
                );
            })}
        </div>
    );
}

export default BeehiveDeck;
