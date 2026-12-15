import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Elevation Studio — Architectural, Spatial Design & Development Consultancy",
    short_name: "Elevation Studio",
    description:
      "Architectural design and development, spatial planning, engineering coordination, 3D visualization, digital platforms, and corporate training under Zhu Cheng Group.",
    start_url: "/",
    display: "standalone",
    background_color: "#060608",
    theme_color: "#060608",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
