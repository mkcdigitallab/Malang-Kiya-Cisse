"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {Float} from "@react-three/drei";
import {useReducedMotion} from "motion/react";
import {Suspense,useMemo,useRef} from "react";
import * as THREE from "three";
function Prism(){
 const group=useRef<THREE.Group>(null);
 const material=useMemo(()=>new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0}},
  vertexShader:"varying vec3 nrm; varying vec3 pos; void main(){nrm=normalize(normalMatrix*normal);pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
  fragmentShader:"uniform float uTime; varying vec3 nrm; varying vec3 pos; void main(){vec3 n=normalize(nrm);vec3 v=normalize(vec3(0.0,0.0,4.0));float f=pow(1.0-abs(dot(n,v)),2.4);float s=0.5+0.5*sin(pos.y*19.0+uTime*0.5);float h=0.5+0.5*sin(pos.x*3.2+pos.z*4.0+uTime*0.2);vec3 a=vec3(0.35,0.75,0.72);vec3 b=vec3(0.66,0.53,0.76);vec3 c=vec3(0.91,0.59,0.37);vec3 col=mix(a,b,h);col=mix(col,c,smoothstep(0.72,1.0,h));col=mix(vec3(0.91,0.89,0.83),col,0.18+f*0.82);gl_FragColor=vec4(col*(0.86+s*0.14),0.2+f*0.72+s*0.04);}",
  transparent:true,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending
 }),[]);
 useFrame((state,delta)=>{material.uniforms.uTime.value=state.clock.elapsedTime;if(group.current){group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,Math.sin(state.clock.elapsedTime*.19)*.28+state.pointer.x*.22,3,delta);group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,-state.pointer.y*.18,3,delta)}});
 return <group ref={group}><mesh material={material}><icosahedronGeometry args={[1.12,1]}/></mesh><mesh scale={1.035}><icosahedronGeometry args={[1.12,1]}/><meshBasicMaterial color="#fff8e9" wireframe transparent opacity={.24}/></mesh><mesh rotation={[.5,.3,.2]}><torusGeometry args={[1.48,.006,6,160]}/><meshBasicMaterial color="#b1a0c5" transparent opacity={.72}/></mesh><mesh rotation={[1.25,.4,.8]}><torusGeometry args={[1.58,.004,6,160]}/><meshBasicMaterial color="#8dc9c0" transparent opacity={.62}/></mesh><mesh rotation={[.2,.8,1.15]}><torusGeometry args={[1.32,.003,6,160]}/><meshBasicMaterial color="#dca879" transparent opacity={.58}/></mesh><mesh><sphereGeometry args={[.035,16,16]}/><meshBasicMaterial color="#fffaf0"/></mesh></group>;
}
export default function HoloCore(){
 const reduced=useReducedMotion()??false;
 return <div className="holo-stage" role="img" aria-label="Objet holographique tridimensionnel interactif"><Canvas camera={{position:[0,0,4.2],fov:42}} dpr={[1,1.5]} frameloop={reduced?"demand":"always"} gl={{alpha:true,antialias:true,powerPreference:"low-power"}} fallback={<div className="holo-fallback"/>}><Suspense fallback={null}><Float speed={reduced?0:.32} rotationIntensity={.04} floatIntensity={.06}><Prism/></Float></Suspense></Canvas></div>;
}