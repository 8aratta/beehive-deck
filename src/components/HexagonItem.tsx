import React, { useState } from 'react';
import type { HexagonData, HexagonItemProps } from '../types';

function HexagonItem({ item, index, renderFront, renderBack }: HexagonItemProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleInteraction = (e: React.MouseEvent | React.KeyboardEvent) => {
        if (e.type === 'click' || (e.type === 'keydown' && (e as React.KeyboardEvent).key === 'Enter')) {
            setIsFlipped((prev) => !prev);
        }
    };

    const defaultFront = (data: HexagonData) => (
        <img
            src={data.logoUrl}
            alt={`${data.title} logo`}
            data-beehive-hex-logo=""
        />
    );

    const defaultBack = (data: HexagonData) => (
        <div data-beehive-hex-text="">
            <h4>{data.title}</h4>
            <p>{data.description}</p>
        </div>
    );

    return (
        <div
            data-beehive-hex-link=""
            data-flipped={isFlipped ? 'true' : 'false'}
            onClick={handleInteraction}
            onKeyDown={handleInteraction}
            tabIndex={0}
            role="button"
            aria-pressed={isFlipped}
            aria-label={`${item.title}, click to see details`}
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div data-beehive-hex-inner="">
                <div data-beehive-hex-face="front">
                    {(renderFront ?? defaultFront)(item)}
                </div>
                <div data-beehive-hex-face="back">
                    {(renderBack ?? defaultBack)(item)}
                </div>
            </div>
        </div>
    );
}

export default HexagonItem;
