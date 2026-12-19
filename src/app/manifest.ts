import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Lets Android phones "Add to home screen" with the ZERO DOT Tech icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F4FAF9",
    theme_color: "#0E5E5E",
    icons: [
      { src: "/brand/zero-dot-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/zero-dot-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/zero-dot-icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
