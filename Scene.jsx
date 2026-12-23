import {useMemo,useRef,useEffect} from 'react';import {Canvas,useFrame,useThree} from '@react-three/fiber';import * as T from 'three';import gsap from 'gsap';
import {projects} from './data';import {art} from './art';
T.ColorManagement.enabled=false;
const W=8,H=5.6,C=.8,GAP=6,N=10,L=GAP*N;
const vert=`uniform vec2 uBend;uniform float uWave,uTime;varying vec2 vUv;varying float vD;
void main(){vUv=uv;vec3 p=position;p.z+=sin(uv.x*6.+uv.y*3.+uTime*9.)*uWave*.45;vec4 m=modelViewMatrix*vec4(p,1.);vD=-m.z;m.xy+=uBend*m.z*m.z;gl_Position=projectionMatrix*m;}`;
const frag=`uniform sampler2D uMap;uniform float uUse,uAlpha,uFog;uniform vec3 uColor,uBg;varying vec2 vUv;varying float vD;
void main(){vec3 c=uUse>.5?texture2D(uMap,vUv).rgb:uColor;gl_FragColor=vec4(mix(c,uBg,smoothstep(10.,48.,vD)*uFog),uAlpha);}`;
const mat=(o={})=>new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,transparent:true,side:T.DoubleSide,uniforms:{uBend:{value:new T.Vector2()},uWave:{value:0},uTime:{value:0},uMap:{value:null},uUse:{value:0},uAlpha:{value:1},uFog:{value:1},uColor:{value:new T.Color('#aaa')},uBg:{value:new T.Color('#000')}},...o});
function grid(){const v=[],l=(a,b,c,d,e,f)=>v.push(a,b,c,d,e,f),x=W/2,y=H/2;
for(let i=0;i<=78;i++){const z=-i*C;for(let a=-x;a<x-.01;a+=C){l(a,-y,z,a+C,-y,z);l(a,y,z,a+C,y,z)}for(let b=-y;b<y-.01;b+=C){l(-x,b,z,-x,b+C,z);l(x,b,z,x,b+C,z)}
for(let a=-x;a<=x+.01;a+=C){l(a,-y,z,a,-y,z-C);l(a,y,z,a,y,z-C)}for(let b=-y+C;b<y-.01;b+=C){l(-x,b,z,-x,b,z-C);l(x,b,z,x,b,z-C)}}
return new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3))}
const SLOT=[[W/2-.02,0,0,-Math.PI/2],[-W/2+.02,0,0,Math.PI/2],[0,-H/2+.02,-Math.PI/2,0],[0,H/2-.02,Math.PI/2,0]];
function World({s,open,onOpen,onHover,onActive,dark}){
const {camera,size,gl}=useThree();const meshes=useRef([]),lines=useRef(),fly=useRef({v:0,id:null}),bend=useRef(new T.Vector2()),last=useRef(-1);
const geo=useMemo(grid,[]),plane=useMemo(()=>new T.PlaneGeometry(2.4,2.8,24,24),[]),lm=useMemo(()=>mat(),[]);
const tex=useMemo(()=>projects.map(art),[]),mats=useMemo(()=>Array.from({length:N},(_,i)=>{const m=mat();m.uniforms.uMap.value=tex[i%5];m.uniforms.uUse.value=1;return m}),[tex]);
const col=useMemo(()=>({bg:new T.Color(),line:new T.Color()}),[]);
useEffect(()=>{gsap.killTweensOf(fly.current);if(open!==null)fly.current.id=open;gsap.to(fly.current,{v:open!==null?1:0,duration:1.25,ease:'power3.inOut'})},[open]);
useFrame(({clock,pointer},dt)=>{const st=s.current;const t0=clock.elapsedTime;if(t0>4&&open===null&&!st.pause&&!st.hover)st.target+=Math.min(dt,.05)*1.2;
st.cur=T.MathUtils.damp(st.cur,st.target,t0<2.6?1.8:4,Math.min(dt,.05));camera.position.z=-st.cur;
col.bg.set(dark?'#030304':'#f1f0ed');col.line.set(dark?'#8d8d93':'#aeadab');gl.setClearColor(col.bg);
bend.current.lerp({x:-pointer.x*.0022+Math.sin(st.cur/17)*.0012,y:-pointer.y*.0012},.04);
const f=fly.current,t=f.v;lines.current.position.z=-Math.floor(st.cur/C)*C+C*2;
lm.uniforms.uBend.value.copy(bend.current);lm.uniforms.uBg.value.copy(col.bg);lm.uniforms.uColor.value.copy(col.line);lm.uniforms.uAlpha.value=1-t*.55;
const hh=4*Math.tan(T.MathUtils.degToRad(35)),hw=hh*size.width/size.height,tall=size.width<size.height;
meshes.current.forEach((m,i)=>{if(!m)return;const id=i+N*Math.ceil((st.cur/GAP-.6-i)/N),slot=t>.001&&((f.id%N)+N)%N===i?f.id:id,[x,y,rx,ry]=SLOT[((slot%4)+4)%4];
m.userData.id=slot;m.position.set(x,y,-(slot*GAP+5));m.rotation.set(rx,ry,0);m.scale.setScalar(1);const u=mats[i].uniforms,me=f.id===slot?t:0;
if(me){m.position.lerp(new T.Vector3(tall?0:-hw*.42,tall?hh*.45:0,camera.position.z-4),me);m.quaternion.slerp(new T.Quaternion(),me);m.scale.setScalar(T.MathUtils.lerp(1,tall?Math.min(hw*1.6/2.4,hh*.95/2.8):Math.min(hh*1.45/2.8,hw*.95/2.4),me))}
u.uBend.value.copy(bend.current).multiplyScalar(1-me);u.uWave.value=Math.sin(me*Math.PI);u.uTime.value=clock.elapsedTime;u.uBg.value.copy(col.bg);u.uAlpha.value=me?1:1-t*.75;u.uFog.value=1-me;m.renderOrder=me?2:1;mats[i].depthTest=!me});
const a=Math.round(st.cur/GAP);if(a!==last.current){last.current=a;onActive(a)}});
return <><lineSegments ref={lines} geometry={geo} material={lm} frustumCulled={false}/>
{mats.map((m,i)=><mesh key={i} ref={e=>meshes.current[i]=e} geometry={plane} material={m} frustumCulled={false}
onPointerOver={e=>{e.stopPropagation();s.current.hover=true;onHover(projects[i%5].name)}} onPointerOut={()=>{s.current.hover=false;onHover(null)}}
onClick={e=>{e.stopPropagation();if(open===null)onOpen(e.object.userData.id)}}/>)}</>}
export default p=><Canvas flat linear dpr={[1,2]} camera={{fov:70,near:.1,far:100}}><World {...p}/></Canvas>;
