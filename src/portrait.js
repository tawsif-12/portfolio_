import * as THREE from 'three';

// A cursor-driven pixel lens. The accessible HTML portrait is always the fallback.
export function initPortrait(scene) {
 if(!matchMedia('(pointer: fine)').matches)return ()=>{};
 let renderer;
 try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'});}catch{return ()=>{};}
 const holder=scene.querySelector('.portrait-pixels');
 holder.appendChild(renderer.domElement);
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 const world=new THREE.Scene();
 const camera=new THREE.OrthographicCamera(-1,1,1,-1,0.1,10);camera.position.z=2;
 const portrait=scene.querySelector('.hero-portrait');
 const uniforms={uImage:{value:null},uResolution:{value:new THREE.Vector2(1,1)},uOrigin:{value:new THREE.Vector2()},uImageSize:{value:new THREE.Vector2(1,1)},uMouse:{value:new THREE.Vector2(-1000,-1000)}};
 const geometry=new THREE.PlaneGeometry(2,2);
 const material=new THREE.ShaderMaterial({transparent:true,uniforms,
  vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:`uniform sampler2D uImage;uniform vec2 uResolution,uOrigin,uImageSize,uMouse;varying vec2 vUv;
  void main(){
   vec2 pixel=vec2(vUv.x,1.0-vUv.y)*uResolution;
   float d=distance(pixel,uMouse);if(d>78.0)discard;
   vec2 sampledPixel=floor(pixel/10.0)*10.0+5.0;
   vec2 imageUv=(sampledPixel-uOrigin)/uImageSize;
   if(imageUv.x<0.0||imageUv.x>1.0||imageUv.y<0.0||imageUv.y>1.0)discard;
   vec4 color=texture2D(uImage,vec2(imageUv.x,1.0-imageUv.y));
   color.a*=1.0-smoothstep(60.0,78.0,d);
   gl_FragColor=color;
   #include <colorspace_fragment>
  }`});
 world.add(new THREE.Mesh(geometry,material));
 let disposed=false,ready=false,texture;
 new THREE.TextureLoader().load(portrait.src,image=>{if(disposed){image.dispose();return;}texture=image;texture.colorSpace=THREE.SRGBColorSpace;uniforms.uImage.value=texture;ready=true;});
 function resize(){renderer.setSize(scene.clientWidth,scene.clientHeight);uniforms.uResolution.value.set(scene.clientWidth,scene.clientHeight);}
 function move(e){if(!ready)return;const r=scene.getBoundingClientRect(),img=portrait.getBoundingClientRect();uniforms.uOrigin.value.set(img.left-r.left,img.top-r.top);uniforms.uImageSize.value.set(img.width,img.height);uniforms.uMouse.value.set(e.clientX-r.left,e.clientY-r.top);holder.style.opacity='1';renderer.render(world,camera);}
 function leave(){holder.style.opacity='0';}
 const observer=new ResizeObserver(resize);observer.observe(scene);resize();
 scene.addEventListener('pointermove',move);scene.addEventListener('pointerleave',leave);
 return ()=>{disposed=true;observer.disconnect();scene.removeEventListener('pointermove',move);scene.removeEventListener('pointerleave',leave);texture?.dispose();geometry.dispose();material.dispose();renderer.dispose();renderer.domElement.remove();};
}
