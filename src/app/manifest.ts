import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NEXORA by Emanuel Kirui",
    short_name: "NEXORA",
    description: "Technology built with purpose — software engineering by Emanuel Kirui.",
    start_url: "/",
    display: "standalone",
    background_color: "#14243a",
    theme_color: "#14243a",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" }
    ]
  };
}
