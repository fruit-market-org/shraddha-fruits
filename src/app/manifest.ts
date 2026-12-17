import type { MetadataRoute } from "next";
import { BUSINESS } from "@/constants/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.name,
    short_name: BUSINESS.shortName,
    description: BUSINESS.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFBF4",
    theme_color: "#1F6A32",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
