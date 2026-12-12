import Image from "next/image";

// Discourages casual saving of the portrait: a transparent shield sits over the image,
// so right-click, long-press and drag reach the shield instead of the photo, and the
// repository only holds a 1200px web copy. A web page cannot block screenshots.
export function ProtectedPortrait({ alt, sizes, priority = false }: { alt: string; sizes: string; priority?: boolean }) {
  return (
    <span className="protected-portrait">
      <Image src="/images/profile/graduation-portrait.jpg" alt={alt} width={1200} height={1200} sizes={sizes} draggable={false} preload={priority} />
      <span className="protected-portrait-shield" aria-hidden="true" />
    </span>
  );
}
