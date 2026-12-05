import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {buildEnvironment} from './bike-model.js';
const host=document.getElementById('product-stage'),canvas=document.getElementById('product-canvas'),status=document.getElementById('product-state');
const buttons=[...document.querySelectorAll('[data-product-view]')];
let renderer;
try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:new URLSearchParams(location.search).has('qa')});}
catch{status.textContent='3D unavailable. Open the full viewer or download the model.';canvas.hidden=true;}
if(renderer)boot();
function boot(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
 const scene=new T.Scene();scene.environment=buildEnvironment(renderer);scene.environmentIntensity=.55;
 const camera=new T.PerspectiveCamera(34,1,.01,50),controls=new OrbitControls(camera,canvas);
 controls.enablePan=false;controls.enableZoom=false;controls.enableDamping=false;canvas.style.touchAction='pan-y';
 scene.add(new T.HemisphereLight(0xffffff,0x454545,.7));
 for(const x of [-2,2]){const light=new T.DirectionalLight(0xffffff,1.3);light.position.set(x,3,2);scene.add(light);}
 const rear=new T.DirectionalLight(0xffffff,.5);rear.position.set(0,1,-3);scene.add(rear);
 let model,sphere,selected='angle';
 function render(){renderer.render(scene,camera);}
 function view(name){
  if(!model)return;selected=name;
  const direction=name==='top'?new T.Vector3(0,1,.001):name==='under'?new T.Vector3(.3,-1,.55):new T.Vector3(1,1.15,1.25);
  const axis=direction.normalize(),right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),axis).normalize(),up=new T.Vector3().crossVectors(axis,right),point=new T.Vector3();
  const tangent=Math.tan(T.MathUtils.degToRad(camera.fov/2));let distance=.1;
  model.updateWorldMatrix(true,true);
  model.traverse(node=>{if(!node.isMesh)return;const positions=node.geometry.attributes.position;for(let i=0;i<positions.count;i++){point.fromBufferAttribute(positions,i).applyMatrix4(node.matrixWorld).sub(sphere.center);const depth=point.dot(axis);distance=Math.max(distance,depth+Math.abs(point.dot(up))/tangent,depth+Math.abs(point.dot(right))/(tangent*camera.aspect));}});
  distance*=1.16;
  controls.target.copy(sphere.center);camera.position.copy(sphere.center).add(axis.multiplyScalar(distance));camera.lookAt(sphere.center);controls.update();
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.productView===name));render();
 }
 function resize(){const box=canvas.getBoundingClientRect();if(!box.width||!box.height)return;renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height;camera.updateProjectionMatrix();if(model)view(selected);else render();}
 controls.addEventListener('change',render);
 buttons.forEach(b=>b.addEventListener('click',()=>view(b.dataset.productView)));
 new GLTFLoader().load('model/tank-cover-smooth.glb',g=>{
  model=g.scene;scene.add(model);sphere=new T.Box3().setFromObject(model).getBoundingSphere(new T.Sphere());
  host.classList.add('ready');status.textContent='Photo-guided 3D, unmeasured scale';buttons.forEach(b=>b.disabled=false);resize();
  if(new URLSearchParams(location.search).has('qa'))window.__laminaProduct={ready:true,model,scene,camera,renderer,view,render,controls};
 },undefined,()=>{status.textContent='Model unavailable. Try the full viewer or GLB download.';canvas.hidden=true;});
 new ResizeObserver(resize).observe(host);resize();
}
