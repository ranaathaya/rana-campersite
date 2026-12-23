import * as maplibregl from "https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.mjs";

const container = document.getElementById("ranaMap");

if (container) {
  // Approximate Sembalun Lawang town center; the property is identified by its published Plus Code.
  // Refine this pin with the exact on-site GPS coordinate when available.
  const ranaLocation = [116.5330, -8.3650];

  const map = new maplibregl.Map({
    container,
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: ranaLocation,
    zoom: 14.2,
    pitch: 58,
    bearing: -18,
    maxPitch: 75,
    antialias: true,
    cooperativeGestures: true
  });

  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 100, unit: "metric" }), "bottom-right");

  const markerElement = document.createElement("div");
  markerElement.className = "rana-map-marker";
  markerElement.title = "Rana Campersite";

  const popup = new maplibregl.Popup({ offset: 22, closeButton: true })
    .setHTML("<strong>Rana Campersite</strong><br><span>Sembalun Lawang, Lombok Timur</span><br><small>JGPF+P9J</small>");

  new maplibregl.Marker({ element: markerElement, anchor: "bottom" })
    .setLngLat(ranaLocation)
    .setPopup(popup)
    .addTo(map);

  map.on("load", () => {
    // Extrude mapped buildings where building-height data exists.
    const style = map.getStyle();
    const sourceId = style.sources.openmaptiles ? "openmaptiles" :
      (style.sources["openfreemap"] ? "openfreemap" : null);

    if (sourceId && !map.getLayer("rana-3d-buildings")) {
      try {
        map.addLayer({
          id: "rana-3d-buildings",
          source: sourceId,
          "source-layer": "building",
          type: "fill-extrusion",
          minzoom: 14,
          filter: ["==", ["geometry-type"], "Polygon"],
          paint: {
            "fill-extrusion-color": [
              "interpolate", ["linear"], ["coalesce", ["get", "render_height"], 3],
              0, "#d9d2c2", 18, "#aeb9a7", 60, "#829787"
            ],
            "fill-extrusion-height": ["coalesce", ["get", "render_height"], 3],
            "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
            "fill-extrusion-opacity": 0.82
          }
        });
      } catch (error) {
        console.info("3D building layer unavailable for this style.", error);
      }
    }
  });

  document.getElementById("mapHome")?.addEventListener("click", () => {
    map.flyTo({ center: ranaLocation, zoom: 14.2, pitch: 58, bearing: -18, duration: 1600 });
  });

  let is3D = true;
  document.getElementById("mapTilt")?.addEventListener("click", (event) => {
    is3D = !is3D;
    map.easeTo({ pitch: is3D ? 58 : 0, bearing: is3D ? -18 : 0, duration: 1100 });
    event.currentTarget.textContent = is3D ? "3D VIEW" : "2D VIEW";
  });

  window.addEventListener("resize", () => map.resize());
}
