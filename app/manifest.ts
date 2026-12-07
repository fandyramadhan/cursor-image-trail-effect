import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CODESIGN",
    short_name: "CODESIGN",
    description: "One System. Many Powerful Products.",
    start_url: "/",
    display: "standalone",
    background_color: "#BEF9A7",
    theme_color: "#BEF9A7",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
