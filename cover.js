import * as THREE from './vendor/three.module.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {RGBELoader} from './vendor/RGBELoader.js';
import {buildCoverStudio} from './cover-lighting.js';

const canvas=document.getElementById('cover-canvas');
const host=canvas.parentElement,status=document.getElementById('cover-state');
const qa=new URLSearchParams(location.search).has('qa');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:qa});}
catch(e){status.textContent='3D unavailable in this browser. You can still download the model below.';}
if(renderer) boot();
function boot(){
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.95;
  const scene=new THREE.Scene();
  const neutralProbe=buildCoverStudio(renderer);
  scene.environment=neutralProbe.texture;scene.environmentIntensity=.55;
  host.dataset.lighting='neutral';
  const camera=new THREE.PerspectiveCamera(34,1,.01,30);
  const controls=new OrbitControls(camera,canvas);
  controls.enableDamping=true;controls.dampingFactor=.075;
  controls.enablePan=false;controls.minDistance=.8;controls.maxDistance=4;
  controls.autoRotate=false;controls.autoRotateSpeed=.7;
  for(const x of [-2,2]){
    const key=new THREE.DirectionalLight(0xffffff,.12);
    key.position.set(x,3,2);scene.add(key);
  }
  scene.add(new THREE.HemisphereLight(0xffffff,0x242424,.4));
  let model,exterior,photoMaterial,studioMaterial;
  const target=new THREE.Vector3(0,.1,0);
  controls.target.copy(target);
  function render(){renderer.render(scene,camera);}
  function resize(){const b=host.getBoundingClientRect();renderer.setSize(b.width,b.height,false);camera.aspect=b.width/b.height;camera.updateProjectionMatrix();render();}
  function view(name){
    if(name==='top')camera.position.set(0,1.9,.001);
    else if(name==='under')camera.position.set(.3,-1.55,.55);
    else if(name==='left')camera.position.set(-1,1.15,1.25);
    else camera.position.set(1,1.15,1.25);
    const portrait=Math.min(1,camera.aspect/.9);
    camera.position.sub(target).multiplyScalar(1/portrait).add(target);
    camera.lookAt(target);controls.update();render();
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===name)));
  }
  document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>view(b.dataset.view)));
  const spin=document.getElementById('cover-spin');
  spin.addEventListener('click',()=>{controls.autoRotate=!controls.autoRotate;spin.setAttribute('aria-pressed',String(controls.autoRotate));spin.textContent=controls.autoRotate?'Pause rotation':'Rotate slowly';});
  controls.addEventListener('change',render);
  const textureLoader=new THREE.TextureLoader();
  photoMaterial=new THREE.MeshPhysicalMaterial({map:textureLoader.load('img/tank-top.jpg',render),metalness:.04,roughness:.48,clearcoat:.30,clearcoatRoughness:.15});
  photoMaterial.map.flipY=false;
  photoMaterial.map.colorSpace=THREE.SRGBColorSpace;
  photoMaterial.name='Original photo comparison';
  document.querySelectorAll('[name=surface]').forEach(r=>r.addEventListener('change',()=>{if(!exterior)return;exterior.material=r.value==='photo'?photoMaterial:studioMaterial;render();}));
  let photographicProbe=null,probeLoading=false;
  function setLighting(name){
    host.dataset.lighting=name;
    if(name==='neutral'){
      scene.environment=neutralProbe.texture;render();return;
    }
    if(photographicProbe){scene.environment=photographicProbe.texture;render();return;}
    if(probeLoading)return;
    probeLoading=true;
    new RGBELoader().load('env/studio_1k.hdr',hdr=>{
      const pm=new THREE.PMREMGenerator(renderer);
      photographicProbe=pm.fromEquirectangular(hdr);
      pm.dispose();hdr.dispose();probeLoading=false;
      if(host.dataset.lighting==='photographic')scene.environment=photographicProbe.texture;
      render();
    },undefined,()=>{
      probeLoading=false;host.dataset.lighting='neutral';
      document.querySelector('[name=lighting][value=neutral]').checked=true;
      scene.environment=neutralProbe.texture;
      status.textContent='Photo lighting unavailable. Neutral studio remains active.';
      render();
    });
  }
  document.querySelectorAll('[name=lighting]').forEach(r=>r.addEventListener('change',()=>setLighting(r.value)));
  new GLTFLoader().load('model/tank-cover-smooth.glb',gltf=>{
    model=gltf.scene;scene.add(model);
    model.traverse(o=>{if(o.isMesh&&o.material.name==='Uniform smooth carbon exterior'){exterior=o;studioMaterial=o.material;studioMaterial.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());}});
    if(exterior)exterior.material=document.querySelector('[name=surface]:checked').value==='photo'?photoMaterial:studioMaterial;
    host.classList.add('ready');
    status.textContent='Photo-guided shell · unmeasured scale';
    resize();view('angle');
    if(qa)window.__coverQA={scene,camera,controls,model,view,render,exterior,setLighting,ready:true};
  },undefined,err=>{status.textContent='The model could not load. Reload this page, or download the GLB below.';console.error(err);});
  new ResizeObserver(resize).observe(host);
  let last=0;
  function animate(now){requestAnimationFrame(animate);if(document.hidden)return;const dt=Math.min((now-last)/1000,.1);last=now;controls.update(dt);}
  requestAnimationFrame(animate);
  if(reduced)controls.autoRotate=false;
  resize();view('angle');
}
