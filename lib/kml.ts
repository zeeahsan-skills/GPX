export interface KmlFeature { name: string; type: "point" | "line" | "polygon"; coords: [number, number][]; }
function parseCoords(text: string): [number, number][] {
  return text.trim().split(/\s+/).map((t) => { const [lon, lat] = t.split(",").map(Number); return [lat, lon] as [number, number]; })
    .filter(([lat, lon]) => Number.isFinite(lat) && Number.isFinite(lon));
}
export function parseKml(text: string): KmlFeature[] {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  if (doc.getElementsByTagName("parsererror").length) throw new Error("This file is not valid XML, so it cannot be a KML file.");
  if (!doc.documentElement || doc.documentElement.localName !== "kml") throw new Error("No <kml> root element found. Please choose a .kml file (KMZ is not supported).");
  const features: KmlFeature[] = [];
  Array.from(doc.getElementsByTagName("Placemark")).forEach((pm) => {
    const name = pm.getElementsByTagName("name")[0]?.textContent?.trim() || "Placemark";
    Array.from(pm.getElementsByTagName("Point")).forEach((g) => { const c = parseCoords(g.getElementsByTagName("coordinates")[0]?.textContent || ""); if (c.length) features.push({ name, type: "point", coords: c }); });
    Array.from(pm.getElementsByTagName("LineString")).forEach((g) => { const c = parseCoords(g.getElementsByTagName("coordinates")[0]?.textContent || ""); if (c.length > 1) features.push({ name, type: "line", coords: c }); });
    Array.from(pm.getElementsByTagName("Polygon")).forEach((g) => { const c = parseCoords(g.getElementsByTagName("coordinates")[0]?.textContent || ""); if (c.length > 2) features.push({ name, type: "polygon", coords: c }); });
  });
  if (!features.length) throw new Error("This KML file contains no points, lines or polygons we can display.");
  return features;
}
