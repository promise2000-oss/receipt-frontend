import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Folio — Business Receipts",
    short_name: "Folio",
    description: "Create, manage and share professional business receipts and invoices.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    background_color: "#101827",
    theme_color: "#101827",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/brand/folio-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    categories: ["business", "finance", "productivity"],
  };
}
