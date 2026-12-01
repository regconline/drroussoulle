import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    start_url: "/",
    display: "standalone",
    background_color: "#fdfbf6",
    theme_color: "#2b531e",
    icons: [
      { src: "/images/logo-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
