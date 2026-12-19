"use client";



/**
 * His photo in the circle. The circle itself does nothing on tap: the theme
 * switch in the nav is the control, and the line it says is rendered beside
 * the photo by HeroBubble.
 */
export function HeroPortrait({ src, alt, shape = "circle", children }: { src: string; alt: string; shape?: "circle" | "square"; children?: React.ReactNode }) {
  return (
    <div className={`hero-portrait hero-portrait--${shape}`}>
      <img src={src} alt={alt} />
      {children}
    </div>
  );
}
