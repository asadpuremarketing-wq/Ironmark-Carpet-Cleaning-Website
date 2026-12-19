import type { MetadataRoute } from "next";
import { business } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: "Ironmark",
    description: business.tagline,
    start_url: "/",
    display: "browser",
    background_color: "#050A14",
    theme_color: "#050A14",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
