import Image from "next/image";
import { asset } from "@/lib/asset";

// Ù¾Ø¯Ø± Ø¨Ø§ÛŒØ¯ relative Ø¨Ø§Ø´Ø¯. Ø¨Ø¯ÙˆÙ† srcØŒ Ú¯Ø±Ø§Ø¯ÛŒØ§Ù† Ù†Ù…Ø§ÛŒØ´ Ø¯Ø§Ø¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯.
export default function Media({ src, gradient, alt, sizes = "(max-width:768px) 100vw, 33vw", className = "", style }: {
  src?: string; gradient: string; alt: string; sizes?: string; className?: string; style?: React.CSSProperties;
}) {
  return src
    ? <Image src={asset(src) as string} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} style={style} />
    : <div className={`absolute inset-0 ${className}`} style={{ background: gradient, ...style }} role="img" aria-label={alt} />;
}
