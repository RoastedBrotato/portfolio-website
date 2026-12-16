import { ogContentType, ogSize, renderOgImage } from "@/lib/ogImage";

export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    tag: "Software",
    headline: "Web apps, in-house software, APIs and databases. Python, Go, Rust, Laravel.",
  });
}
