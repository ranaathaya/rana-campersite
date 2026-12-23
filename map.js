const mapContainer=document.getElementById("ranaMap");
const showMapMessage=(message)=>{
  let box=document.getElementById("mapLoadMessage");
  if(!box){box=document.createElement("div");box.id="mapLoadMessage";box.className="map-load-message";mapContainer?.appendChild(box);}
  box.textContent=message;
};
async function loadMapLibre(){
  try {
    return await import("https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.mjs");
  } catch(firstError) {
    console.warn("Primary MapLibre CDN failed; trying jsDelivr.",firstError);
    return await import("https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.2/dist/maplibre-gl.mjs");
  }
}
if(mapContainer){
  showMapMessage("Memuat peta Sembalun…");
  loadMapLibre().then((maplibregl)=>{
    const ranaLocation=[116.5330,-8.3650]; // Approximate pin; replace with verified GPS.
    const map=new maplibregl.Map({
      container:mapContainer,
      style:"https://tiles.openfreemap.org/styles/liberty",
      center:ranaLocation,
      zoom:13.8,
      pitch:58,
      bearing:-18,
      maxPitch:75,
      antialias:true,
      cooperativeGestures:true,
      attributionControl:true
    });
    map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),"top-right");
    map.addControl(new maplibregl.ScaleControl({maxWidth:90,unit:"metric"}),"bottom-right");
    const marker=document.createElement("div");
    marker.className="rana-map-marker";
    marker.title="Rana Campersite";
    const popup=new maplibregl.Popup({offset:22}).setHTML("<strong>Rana Campersite</strong><br><span>Sembalun Lawang, Lombok Timur</span><br><small>Pin lokasi sementara</small>");
    new maplibregl.Marker({element:marker,anchor:"bottom"}).setLngLat(ranaLocation).setPopup(popup).addTo(map);
    let loaded=false;
    map.once("load",()=>{
      try{
        const dem={type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:14};
        map.addSource("rana-terrain",dem);
        map.setTerrain({source:"rana-terrain",exaggeration:1.25});
        map.addSource("rana-hillshade",dem);
        const firstSymbol=map.getStyle().layers.find(layer=>layer.type==="symbol")?.id;
        map.addLayer({id:"rana-hillshade",type:"hillshade",source:"rana-hillshade",paint:{"hillshade-exaggeration":0.3}},firstSymbol);
      }catch(error){console.info("Terrain relief unavailable for this map style.",error);}

      loaded=true;
      document.getElementById("mapLoadMessage")?.remove();
      const sources=map.getStyle()?.sources||{};
      const sourceId=sources.openmaptiles?"openmaptiles":(sources.openfreemap?"openfreemap":null);
      if(sourceId&&!map.getLayer("rana-3d-buildings")){
        try{
          map.addLayer({
            id:"rana-3d-buildings",source:sourceId,"source-layer":"building",type:"fill-extrusion",
            minzoom:14,filter:["==",["geometry-type"],"Polygon"],
            paint:{
              "fill-extrusion-color":["interpolate",["linear"],["coalesce",["get","render_height"],3],0,"#d9d2c2",18,"#aeb9a7",60,"#829787"],
              "fill-extrusion-height":["coalesce",["get","render_height"],3],
              "fill-extrusion-base":["coalesce",["get","render_min_height"],0],
              "fill-extrusion-opacity":.82
            }
          });
        }catch(error){console.info("3D building layer unavailable for this style.",error);}
      }
    });
    map.on("error",(event)=>{
      console.error("MapLibre error:",event.error||event);
      if(!loaded) showMapMessage("Peta belum berhasil dimuat. Periksa koneksi internet lalu refresh halaman.");
    });
    setTimeout(()=>{
      if(!loaded) showMapMessage("Peta sedang lambat dimuat. Coba refresh atau periksa koneksi internet.");
    },12000);
    document.getElementById("mapHome")?.addEventListener("click",()=>map.flyTo({center:ranaLocation,zoom:13.8,pitch:58,bearing:-18,duration:1500}));
    document.getElementById("focusRana")?.addEventListener("click",()=>map.flyTo({center:ranaLocation,zoom:15,pitch:62,bearing:-25,duration:1800}));
    let is3D=true, dusk=false, spinTimer=null;
    document.getElementById("mapTilt")?.addEventListener("click",(event)=>{
      is3D=!is3D;
      map.easeTo({pitch:is3D?58:0,bearing:is3D?-18:0,duration:1000});
      event.currentTarget.textContent=is3D?"3D VIEW":"2D VIEW";
    });
    document.getElementById("mapDusk")?.addEventListener("click",event=>{dusk=!dusk;event.currentTarget.textContent=dusk?"DAYLIGHT":"SENJA";map.setSky({"sky-color":dusk?"#29345f":"#8ec5ea","horizon-color":dusk?"#f0a078":"#eaf4f8","fog-color":dusk?"#b96d5c":"#dfe9ec","sky-horizon-blend":0.6,"horizon-fog-blend":0.5});map.getCanvas().style.filter=dusk?"sepia(.28) saturate(1.25) brightness(.82)":"";});
    document.getElementById("mapSpin")?.addEventListener("click",event=>{if(spinTimer){clearInterval(spinTimer);spinTimer=null;event.currentTarget.textContent="PUTAR";}else{spinTimer=setInterval(()=>map.setBearing(map.getBearing()+0.25),45);event.currentTarget.textContent="STOP";}});
    window.addEventListener("resize",()=>map.resize());
    if("ResizeObserver" in window) new ResizeObserver(()=>map.resize()).observe(mapContainer);
  }).catch(error=>{
    console.error("MapLibre could not start:",error);
    showMapMessage("Komponen peta gagal dimuat. Coba refresh halaman beberapa saat lagi.");
  });
}
