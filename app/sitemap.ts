import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  return ["", "gpx-editor/", "kml-viewer/", "gpx-to-kml/", "gpx-to-csv/", "how-to-open-a-gpx-file/", "what-is-a-gpx-file/"]
    .map((p) => ({ url: `${base}/${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 }));
}
