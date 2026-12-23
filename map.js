import * as maplibregl from "https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.mjs";
const container=document.getElementById("ranaMap");
if(container){
  // Approximate Sembalun Lawang reference pin. Replace with verified on-site GPS coordinates.
  const ranaLocation=[116.5330,-8.3650];
  const map=new maplibregl.Map({container,style:"https://tiles.openfreemap.org/styles/liberty",center:ranaLocation,zoom:14.1,pitch:62,bearing:-18,maxPitch:75,antialias:true,cooperativeGestures:true,attributionControl:true});
  map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),"top-right");
  map.addControl(new maplibregl.ScaleControl({maxWidth:90,unit:"metric"}),"bottom-right");
  const el=document.createElement("div");el.className="rana-map-marker";el.title="Rana Campersite";
  const popup=new maplibregl.Popup({offset:22}).setHTML("<strong>Rana Campersite</strong><br><span>Sembalun Lawang, Lombok Timur</span><br><small>Lokasi penanda perlu diverifikasi</small>");
  new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat(ranaLocation).setPopup(popup).addTo(map);
  map.on("load",()=>{
    const sources=map.getStyle().sources;
    const sourceId=sources.openmaptiles?"openmaptiles":(sources.openfreemap?"openfreemap":null);
    if(sourceId&&!map.getLayer("rana-3d-buildings")){
      try{map.addLayer({id:"rana-3d-buildings",source:sourceId,"source-layer":"building",type:"fill-extrusion",minzoom:14,filter:["==",["geometry-type"],"Polygon"],paint:{"fill-extrusion-color":["interpolate",["linear"],["coalesce",["get","render_height"],3],0,"#d9d2c2",18,"#aeb9a7",60,"#829787"],"fill-extrusion-height":["coalesce",["get","render_height"],3],"fill-extrusion-base":["coalesce",["get","render_min_height"],0],"fill-extrusion-opacity":.82}});}catch(error){console.info("3D building layer unavailable",error);}
    }
  });
  document.getElementById("mapHome")?.addEventListener("click",()=>map.flyTo({center:ranaLocation,zoom:14.1,pitch:62,bearing:-18,duration:1500}));
  document.getElementById("focusRana")?.addEventListener("click",()=>map.flyTo({center:ranaLocation,zoom:15.5,pitch:65,bearing:-25,duration:1800}));
  let is3D=true;
  document.getElementById("mapTilt")?.addEventListener("click",event=>{is3D=!is3D;map.easeTo({pitch:is3D?62:0,bearing:is3D?-18:0,duration:1000});event.currentTarget.textContent=is3D?"3D VIEW":"2D VIEW";});
  window.addEventListener("resize",()=>map.resize());
}
