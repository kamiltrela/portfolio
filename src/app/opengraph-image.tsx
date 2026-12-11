import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${site.name}: ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Portfolio",
    title: site.name,
    subtitle: site.role,
    tags: [...site.lookingFor],
  });
}
