const STYLES = `
/* ─── Beehive Deck: structural + default visual styles ─── */

/* Grid container */
[data-beehive-deck] {
    position: relative;
    margin: 0 auto;
    font-family: inherit;
    list-style-type: none;
    padding: 0;
    padding-bottom: 2rem;
}

/* Hex wrapper (absolute positioning cell) */
[data-beehive-hex] {
    position: absolute;
}

/* Hex link / interactive area */
[data-beehive-hex-link] {
    display: block;
    width: 100%;
    height: 100%;
    text-align: center;
    position: relative;
    cursor: pointer;
    perspective: 1000px;
    animation: beehive-deck-scale-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    opacity: 0;
    transform-origin: center;
}

/* Background hexagon shape */
[data-beehive-hex-link]::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #ffffff0a;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    transition: background-color 0.3s ease;
    z-index: -1;
}

[data-beehive-deck][data-theme="light"] [data-beehive-hex-link]::after {
    background-color: #0000000a;
}

[data-beehive-hex-link]:hover::after {
    background-color: #ffffff1a;
}

[data-beehive-deck][data-theme="light"] [data-beehive-hex-link]:hover::after {
    background-color: #0000001a;
}

/* 3D flip container */
[data-beehive-hex-inner] {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1);
    transform-style: preserve-3d;
}

[data-beehive-hex-link]:hover [data-beehive-hex-inner] {
    transform: scale(1.05);
}

[data-beehive-hex-link][data-flipped="true"] [data-beehive-hex-inner] {
    transform: rotateY(180deg);
}

[data-beehive-hex-link][data-flipped="true"]:hover [data-beehive-hex-inner] {
    transform: rotateY(180deg) scale(1.05);
}

/* Shared face styles */
[data-beehive-hex-face] {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 10%;
    box-sizing: border-box;
}

/* Front face */
[data-beehive-hex-face="front"] {
    transform: rotateY(0deg);
    z-index: 2;
}

/* Back face */
[data-beehive-hex-face="back"] {
    transform: rotateY(180deg);
    background: #2a2a2a;
    color: #fff;
}

[data-beehive-deck][data-theme="light"] [data-beehive-hex-face="back"] {
    background: #e0e0e0;
    color: #111;
}

/* Default front logo */
[data-beehive-hex-logo] {
    width: 50%;
    height: 50%;
    object-fit: contain;
    filter: drop-shadow(0 2px 5px rgba(0,0,0,0.5));
}

/* Default back text */
[data-beehive-hex-text] {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

[data-beehive-hex-text] h4 {
    margin: 0;
    font-size: clamp(0.7rem, 1.2vw, 1.1rem);
    font-weight: 600;
}

[data-beehive-hex-text] p {
    margin: 0;
    font-size: clamp(0.6rem, 1vw, 0.85rem);
    color: #a0a0a0;
    text-align: center;
}

[data-beehive-deck][data-theme="light"] [data-beehive-hex-text] p {
    color: #555;
}

/* Entry animation */
@keyframes beehive-deck-scale-in {
    from {
        opacity: 0;
        transform: scale(0.5);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}
`;

let injected = false;

export function injectStructuralStyles(): void {
    if (injected || typeof document === 'undefined') return;
    injected = true;
    const style = document.createElement('style');
    style.setAttribute('data-beehive-deck-styles', '');
    style.textContent = STYLES;
    document.head.appendChild(style);
}
