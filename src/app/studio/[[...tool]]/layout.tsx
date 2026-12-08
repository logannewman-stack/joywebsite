import type { ReactNode } from "react";

/**
 * The Studio sits outside the site's frame (no header or footer). The root
 * layout still puts the signature curtain on a full page load; it has no
 * place over an editor, so it is hidden here (its own safety timer clears up).
 */
export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{`
        .intro-curtain { display: none !important; }
        body { margin: 0; }
        .studio-off { max-width: 560px; margin: 0 auto; padding: 96px 24px; font: 16px/1.6 var(--font-inter), Arial, sans-serif; color: #111; }
        .studio-off h1 { margin: 0 0 16px; font-size: 28px; line-height: 1.2; letter-spacing: -0.03em; }
      `}</style>
      {children}
    </>
  );
}
