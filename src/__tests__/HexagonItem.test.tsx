import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import HexagonItem from '../components/HexagonItem';
import type { HexagonData } from '../types';

const item: HexagonData = {
    id: '1',
    title: 'React',
    description: '5 years',
    logoUrl: '/react.svg',
};

describe('HexagonItem', () => {
    it('renders with default front face (logo)', () => {
        render(<HexagonItem item={item} index={0} />);
        const img = screen.getByAltText('React logo');
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute('src', '/react.svg');
    });

    it('renders with default back face (title and description)', () => {
        render(<HexagonItem item={item} index={0} />);
        expect(screen.getByText('React')).toBeInTheDocument();
        expect(screen.getByText('5 years')).toBeInTheDocument();
    });

    it('starts unflipped', () => {
        const { container } = render(<HexagonItem item={item} index={0} />);
        const link = container.querySelector('[data-beehive-hex-link]');
        expect(link).toHaveAttribute('data-flipped', 'false');
        expect(link).toHaveAttribute('aria-pressed', 'false');
    });

    it('flips on click', () => {
        const { container } = render(<HexagonItem item={item} index={0} />);
        const link = container.querySelector('[data-beehive-hex-link]') as HTMLElement;
        fireEvent.click(link);
        expect(link).toHaveAttribute('data-flipped', 'true');
        expect(link).toHaveAttribute('aria-pressed', 'true');
    });

    it('toggles back on second click', () => {
        const { container } = render(<HexagonItem item={item} index={0} />);
        const link = container.querySelector('[data-beehive-hex-link]') as HTMLElement;
        fireEvent.click(link);
        fireEvent.click(link);
        expect(link).toHaveAttribute('data-flipped', 'false');
    });

    it('flips on Enter key', () => {
        const { container } = render(<HexagonItem item={item} index={0} />);
        const link = container.querySelector('[data-beehive-hex-link]') as HTMLElement;
        fireEvent.keyDown(link, { key: 'Enter' });
        expect(link).toHaveAttribute('data-flipped', 'true');
    });

    it('does not flip on other keys', () => {
        const { container } = render(<HexagonItem item={item} index={0} />);
        const link = container.querySelector('[data-beehive-hex-link]') as HTMLElement;
        fireEvent.keyDown(link, { key: 'Space' });
        expect(link).toHaveAttribute('data-flipped', 'false');
    });

    it('has correct aria-label', () => {
        render(<HexagonItem item={item} index={0} />);
        expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'React, click to see details');
    });

    it('sets animationDelay based on index', () => {
        const { container } = render(<HexagonItem item={item} index={3} />);
        const link = container.querySelector('[data-beehive-hex-link]') as HTMLElement;
        expect(link.style.animationDelay).toBe('150ms');
    });

    it('uses custom renderFront when provided', () => {
        const custom = (data: HexagonData) => <span data-testid="cf">{data.title}-custom</span>;
        render(<HexagonItem item={item} index={0} renderFront={custom} />);
        expect(screen.getByTestId('cf')).toHaveTextContent('React-custom');
    });

    it('uses custom renderBack when provided', () => {
        const custom = (data: HexagonData) => <span data-testid="cb">{data.description}-custom</span>;
        render(<HexagonItem item={item} index={0} renderBack={custom} />);
        expect(screen.getByTestId('cb')).toHaveTextContent('5 years-custom');
    });

    it('renders front and back face containers', () => {
        const { container } = render(<HexagonItem item={item} index={0} />);
        expect(container.querySelector('[data-beehive-hex-face="front"]')).toBeInTheDocument();
        expect(container.querySelector('[data-beehive-hex-face="back"]')).toBeInTheDocument();
    });
});
