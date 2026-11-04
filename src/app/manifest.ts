import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Endy",
    short_name: "Endy",
    description: "Endy — agenda digital para creches",
    start_url: "/login",
    display: "standalone",
    background_color: "#FFF8EE",
    theme_color: "#5B34D1",
    icons: [
      {
        src: "/brand/endy-icone-app-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/brand/endy-icone-app-1024.png",
        sizes: "1024x1024",
        type: "image/png",
      },
    ],
  };
}
