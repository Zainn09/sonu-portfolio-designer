import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SONU — Abdullah",
    short_name: "SONU",
    description:
      "UI/UX and product design, SaaS websites, visual storytelling, and motion by Abdullah / SONU.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f2ed",
    theme_color: "#080808",
    icons: [
      {
        src: "/images/sonu-monogram.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
