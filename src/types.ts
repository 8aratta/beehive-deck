import type * as React from 'react';

export interface HexagonData {
    id: string;
    title: string;
    description: string;
    logoUrl: string;
}

export interface HexagonItemProps {
    item: HexagonData;
    index: number;
    /** Optional render function for the front face. Receives the item data. */
    renderFront?: (item: HexagonData) => React.ReactNode;
    /** Optional render function for the back face. Receives the item data. */
    renderBack?: (item: HexagonData) => React.ReactNode;
}

export interface BeehiveDeckProps {
    items: HexagonData[];
    /** Maximum number of hexagons per row at full width (default: 5) */
    maxWidth?: number;
    /** Hex radius in pixels (default: 65) */
    hexSize?: number;
    /** Override the color theme. Defaults to the OS `prefers-color-scheme`. */
    theme?: 'light' | 'dark';
    /** Optional render function for the front face of each hexagon. */
    renderFront?: (item: HexagonData) => React.ReactNode;
    /** Optional render function for the back face of each hexagon. */
    renderBack?: (item: HexagonData) => React.ReactNode;
}
