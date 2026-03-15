import React from 'react';
import { render, screen } from '@testing-library/react';
import BeehiveDeck from '../components/BeehiveDeck';
import type { HexagonData } from '../types';

const items: HexagonData[] = [
    { id: '1', title: 'React', description: '5 years', logoUrl: '/react.svg' },
    { id: '2', title: 'TypeScript', description: '4 years', logoUrl: '/ts.svg' },
    { id: '3', title: 'Node.js', description: '3 years', logoUrl: '/node.svg' },
];

describe('BeehiveDeck', () => {
    it('renders a container with data-beehive-deck attribute', () => {
        const { container } = render(<BeehiveDeck items={items} />);
        expect(container.querySelector('[data-beehive-deck]')).toBeInTheDocument();
    });

    it('renders one hex wrapper per item', () => {
        const { container } = render(<BeehiveDeck items={items} />);
        const hexes = container.querySelectorAll('[data-beehive-hex]');
        expect(hexes).toHaveLength(3);
    });

    it('sets data-theme to light by default (matchMedia stub returns false)', () => {
        const { container } = render(<BeehiveDeck items={items} />);
        const deck = container.querySelector('[data-beehive-deck]');
        expect(deck).toHaveAttribute('data-theme', 'light');
    });

    it('uses the explicit theme prop when provided', () => {
        const { container } = render(<BeehiveDeck items={items} theme="dark" />);
        const deck = container.querySelector('[data-beehive-deck]');
        expect(deck).toHaveAttribute('data-theme', 'dark');
    });

    it('applies inline width and height on the container', () => {
        const { container } = render(<BeehiveDeck items={items} />);
        const deck = container.querySelector('[data-beehive-deck]') as HTMLElement;
        expect(deck.style.width).toBeTruthy();
        expect(deck.style.height).toBeTruthy();
    });

    it('positions each hex with left and top inline styles', () => {
        const { container } = render(<BeehiveDeck items={items} />);
        const hexes = container.querySelectorAll('[data-beehive-hex]') as NodeListOf<HTMLElement>;
        hexes.forEach((hex) => {
            expect(hex.style.left).toBeTruthy();
            expect(hex.style.top).toBeTruthy();
        });
    });

    it('renders empty when items is empty', () => {
        const { container } = render(<BeehiveDeck items={[]} />);
        const hexes = container.querySelectorAll('[data-beehive-hex]');
        expect(hexes).toHaveLength(0);
    });

    it('passes renderFront and renderBack to hex items', () => {
        const front = (item: HexagonData) => <span data-testid="custom-front">{item.title}</span>;
        const back = (item: HexagonData) => <span data-testid="custom-back">{item.description}</span>;
        render(<BeehiveDeck items={items} renderFront={front} renderBack={back} />);
        expect(screen.getAllByTestId('custom-front')).toHaveLength(3);
        expect(screen.getAllByTestId('custom-back')).toHaveLength(3);
    });

    it('applies responsive breakpoints for small viewport', () => {
        // Simulate narrow viewport
        Object.defineProperty(window, 'innerWidth', { writable: true, value: 500 });
        window.dispatchEvent(new Event('resize'));

        const { container } = render(<BeehiveDeck items={items} />);
        const deck = container.querySelector('[data-beehive-deck]') as HTMLElement;
        // At < 600px the hexSize should be 45 → hexWidth = sqrt(3)*45
        const expectedHexWidth = Math.sqrt(3) * 45;
        const firstHex = container.querySelector('[data-beehive-hex]') as HTMLElement;
        expect(parseFloat(firstHex.style.width)).toBeCloseTo(expectedHexWidth, 0);

        // Restore
        Object.defineProperty(window, 'innerWidth', { writable: true, value: 1024 });
    });

    it('applies responsive breakpoints for medium viewport', () => {
        Object.defineProperty(window, 'innerWidth', { writable: true, value: 750 });
        window.dispatchEvent(new Event('resize'));

        const { container } = render(<BeehiveDeck items={items} />);
        const firstHex = container.querySelector('[data-beehive-hex]') as HTMLElement;
        const expectedHexWidth = Math.sqrt(3) * 55;
        expect(parseFloat(firstHex.style.width)).toBeCloseTo(expectedHexWidth, 0);

        Object.defineProperty(window, 'innerWidth', { writable: true, value: 1024 });
    });

    it('injects structural styles into the document head', () => {
        render(<BeehiveDeck items={items} />);
        const styleTag = document.querySelector('style[data-beehive-deck-styles]');
        expect(styleTag).toBeInTheDocument();
    });
});
