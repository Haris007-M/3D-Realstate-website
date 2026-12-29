// Large artwork is pre-sized (name-1280.webp, ...), so full-screen images never wait for on-demand resizing.
export const srcSet = (name: string, widths: number[]) => widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
