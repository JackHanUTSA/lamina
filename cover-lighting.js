import * as THREE from './vendor/three.module.js';

// A neutral reference probe, symmetric about the product's left/right axis.
// No warm/cool side split: material color must not depend on which side is lit.
export function buildCoverStudio(renderer){
  const room=new THREE.Scene();
  room.background=new THREE.Color(0x171717);
  const panels=[];
  function panel(w,h,intensity,position,rotation){
    const material=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide});
    material.color.multiplyScalar(intensity);
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);
    mesh.position.set(...position);mesh.rotation.set(...rotation);
    room.add(mesh);panels.push(mesh);
  }
  // Mirrored side softboxes have precisely the same size, intensity and height.
  panel(5,3,2.6,[-3,1,0],[0,Math.PI/2,0]);
  panel(5,3,2.6,[ 3,1,0],[0,-Math.PI/2,0]);
  panel(4,5,2.2,[0,3,0],[Math.PI/2,0,0]);
  panel(4,2,1.3,[0,1,-3],[0,0,0]);
  panel(4,3,.8,[0,1,3],[0,Math.PI,0]);
  const pmrem=new THREE.PMREMGenerator(renderer);
  const target=pmrem.fromScene(room,.08);
  pmrem.dispose();
  for(const mesh of panels){mesh.geometry.dispose();mesh.material.dispose();}
  return target;
}
