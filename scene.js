import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

const canvas = document.querySelector("#mountainScene");
if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#8da69a");
  scene.fog = new THREE.Fog("#8da69a", 18, 48);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(10, 7.2, 15);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  scene.add(new THREE.HemisphereLight("#e8f0df", "#354b3c", 2.1));
  const sun = new THREE.DirectionalLight("#ffe0b4", 3.2);
  sun.position.set(-8, 13, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  const mat = (color, roughness=1) => new THREE.MeshStandardMaterial({ color, roughness });
  const terrainMat = mat("#9a9b70");
  const forestMat = mat("#294b3a");
  const darkForest = mat("#1e392e");
  const terraMat = mat("#bd7657");
  const creamMat = mat("#e8dfc8");
  const rockMat = mat("#777d6a");

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), terrainMat);
  ground.rotation.x = -Math.PI/2;
  ground.position.y = -0.12;
  ground.receiveShadow = true;
  scene.add(ground);

  function mountain(x,z,w,h,d,color,seed=1) {
    const geometry = new THREE.ConeGeometry(w, h, 5, 3);
    const p = geometry.attributes.position;
    for (let i=0;i<p.count;i++) {
      const y=p.getY(i);
      p.setY(i, y + Math.sin(i*seed*1.7)*0.16);
    }
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, mat(color));
    mesh.position.set(x,h/2-0.1,z);
    mesh.scale.set(1,1,d/w);
    mesh.rotation.y = seed;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  mountain(-10, -8, 7, 9, 6, "#536f62", 1.1);
  mountain(-3, -10, 8, 11, 7, "#3d5c4e", 2.2);
  mountain(6, -11, 9, 12, 8, "#607b6c", 3.4);
  mountain(13, -8, 7, 9, 6, "#405f50", 1.8);
  mountain(-15, 1, 7, 8, 6, "#496858", 2.7);
  mountain(16, 2, 8, 9, 7, "#526d5d", 1.5);

  // Soft cloud clusters
  const cloudMat = new THREE.MeshStandardMaterial({color:"#f1eee1", transparent:true, opacity:.68, roughness:1});
  for(let i=0;i<9;i++){
    const cloud = new THREE.Group();
    for(let j=0;j<4;j++){
      const puff = new THREE.Mesh(new THREE.SphereGeometry(.55+Math.random()*.35,12,10),cloudMat);
      puff.position.set(j*.55,Math.random()*.22,Math.random()*.25);
      cloud.add(puff);
    }
    cloud.position.set(-14+i*3.5,5.8+Math.sin(i)*.8,-15-(i%3)*2);
    scene.add(cloud);
  }

  // Small pine trees across the campsite
  function tree(x,z,s=1) {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.07*s,.1*s,.65*s,6),terraMat);
    trunk.position.y=.32*s; group.add(trunk);
    for(let k=0;k<3;k++){
      const cone = new THREE.Mesh(new THREE.ConeGeometry((.48-k*.09)*s,.85*s,7), k===0?darkForest:forestMat);
      cone.position.y=(.78+k*.42)*s; cone.castShadow=true; group.add(cone);
    }
    group.position.set(x,0,z); scene.add(group);
  }
  [[-6,2],[-5,4],[-8,0],[-7,-2],[7,2],[8,4],[10,1],[6,-1],[-2,5],[2,5]].forEach(([x,z],i)=>tree(x,z,.8+(i%3)*.13));

  // Cabin with terracotta roof
  const cabin = new THREE.Group();
  const cabinBody = new THREE.Mesh(new THREE.BoxGeometry(2.5,1.65,2.1),creamMat);
  cabinBody.position.y=.88; cabinBody.castShadow=true; cabin.add(cabinBody);
  const roofGeo = new THREE.ConeGeometry(1.85,.95,4);
  roofGeo.rotateY(Math.PI/4);
  const roof = new THREE.Mesh(roofGeo,terraMat);
  roof.scale.set(1,.9,.8); roof.position.y=2.05; roof.castShadow=true; cabin.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(.48,.95,.06),darkForest);
  door.position.set(.45,.48,1.08); cabin.add(door);
  const windowMat = new THREE.MeshStandardMaterial({color:"#f5d6a0",emissive:"#7d5a32",emissiveIntensity:.35});
  const window = new THREE.Mesh(new THREE.BoxGeometry(.48,.42,.06),windowMat);
  window.position.set(-.55,1.1,1.08); cabin.add(window);
  cabin.position.set(3.3,0,1.2); cabin.rotation.y=-.3; scene.add(cabin);

  // Two little tents
  function tent(x,z,scale=1) {
    const group = new THREE.Group();
    const g = new THREE.ConeGeometry(1.05,1.45,3);
    g.rotateY(Math.PI);
    const body = new THREE.Mesh(g,terraMat);
    body.position.y=.72; body.scale.set(1,1,1.1); body.castShadow=true; group.add(body);
    const opening = new THREE.Mesh(new THREE.ConeGeometry(.42,.7,3),darkForest);
    opening.rotation.y=Math.PI; opening.position.set(0,.34,.53); group.add(opening);
    group.position.set(x,0,z); group.scale.setScalar(scale); scene.add(group);
  }
  tent(-2.7,.3,.85); tent(-4.7,-1.1,.68);

  // Campfire glow and stones
  const fire = new THREE.PointLight("#e88b4d", 3.2, 7);
  fire.position.set(-1.2,.7,2.6); scene.add(fire);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(.22,.75,7),new THREE.MeshBasicMaterial({color:"#ed9a53"}));
  flame.position.set(-1.2,.55,2.6); scene.add(flame);
  for(let i=0;i<8;i++){
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(.17,0),rockMat);
    const angle=i/8*Math.PI*2;
    stone.position.set(-1.2+Math.cos(angle)*.65,.12,2.6+Math.sin(angle)*.65);
    stone.scale.y=.6; scene.add(stone);
  }

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = .055;
  controls.enablePan = false;
  controls.minDistance = 10;
  controls.maxDistance = 23;
  controls.minPolarAngle = .82;
  controls.maxPolarAngle = 1.42;
  controls.target.set(0,2.1,-2.5);
  controls.autoRotate = true;
  controls.autoRotateSpeed = .38;

  let pointerDown = false;
  canvas.addEventListener("pointerdown",()=>{pointerDown=true;controls.autoRotate=false;});
  window.addEventListener("pointerup",()=>{pointerDown=false;});
  const resize = () => {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w||!h)return;
    camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h,false);
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  const clock = new THREE.Clock();
  function animate(){
    requestAnimationFrame(animate);
    const t=clock.getElapsedTime();
    flame.scale.y=.86+Math.sin(t*8)*.18;
    fire.intensity=2.7+Math.sin(t*7)*.45;
    controls.update();
    renderer.render(scene,camera);
  }
  animate();
}
