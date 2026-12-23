import {useEffect,useRef,useState} from 'react';import {createRoot} from 'react-dom/client';import gsap from 'gsap';
import Scene from './Scene';import {me,projects} from './data';import './index.css';
function App(){const s=useRef({cur:-34,target:0,hover:false,pause:false}),title=useRef(),dot=useRef(),pill=useRef(),panel=useRef();
const [dark,setDark]=useState(true),[active,setActive]=useState(0),[open,setOpen]=useState(null),[hover,setHover]=useState(null),[sheet,setSheet]=useState(null);
const mod=n=>((n%5)+5)%5,i=mod(active),p=projects[i],o=open===null?null:projects[mod(open)];
const go=(k,show)=>{const a=Math.round(s.current.target/6),d=mod(k-a+2)-2;s.current.target=(a+d)*6;setSheet(null);if(show){s.current.cur=s.current.target;setOpen(a+d)}};
const close=()=>{setOpen(null);setSheet(null)};
useEffect(()=>{const busy=open!==null||sheet,move=d=>{if(!busy)s.current.target+=d};let y=0;
const h={wheel:e=>{move(e.deltaY*.012)},touchstart:e=>y=e.touches[0].clientY,touchmove:e=>{move((y-e.touches[0].clientY)*.04);y=e.touches[0].clientY},
keydown:e=>{if(e.key==='Escape')close();if(['ArrowDown','ArrowRight'].includes(e.key))move(6);if(['ArrowUp','ArrowLeft'].includes(e.key))move(-6)},
pointermove:e=>gsap.to([dot.current,pill.current],{x:e.clientX,y:e.clientY,duration:.2})};
Object.entries(h).forEach(([k,f])=>addEventListener(k,f,{passive:true}));return()=>Object.entries(h).forEach(([k,f])=>removeEventListener(k,f))},[open,sheet]);
s.current.pause=!!sheet;
useEffect(()=>{gsap.fromTo(title.current.children,{y:30,opacity:0},{y:0,opacity:1,stagger:.06,duration:.6,ease:'power3.out'})},[i]);
useEffect(()=>{if(o)gsap.fromTo(panel.current.children,{x:30,opacity:0},{x:0,opacity:1,stagger:.06,delay:.55,duration:.6})},[open]);
const pad=n=>String(n).padStart(2,'0'),links=[['Email',me.email&&'mailto:'+me.email],['GitHub',me.github],['LinkedIn',me.linkedin]].filter(l=>l[1]);
return <main className={dark?'dark':'light'}>
<Scene s={s} dark={dark} open={open} onOpen={n=>{setOpen(n);s.current.target=n*6;setHover(null)}} onHover={setHover} onActive={setActive}/>
<div className="splash"><h1>Mohammed Affan</h1><p>3D Portfolio</p></div>
<header><button onClick={()=>{close();s.current.target=0}} className="text-left"><b className="block text-lg tracking-tight">{me.name}</b><span className="mono">{me.role}, Warangal</span></button>
<nav>{open!==null||sheet?<button aria-label="Close" onClick={close}>✕</button>:<><button aria-label="Toggle theme" onClick={()=>setDark(!dark)}>{dark?'☾':'☼'}</button><button onClick={()=>setSheet('index')}>Index<sup> 05</sup></button><button onClick={()=>setSheet('contact')}>Contact</button></>}</nav></header>
<div className={'fade '+(open!==null||sheet?'off':'')}>
<section ref={title} className="caption"><div className="mono">{pad(i+1)} / 05</div><h1><button onClick={()=>setOpen(active)}>{p.name}</button></h1><div className="mono"><i style={{background:p.color}}/>{p.tag} · {p.sub}</div><div className="mono mt-4">Scroll to walk the corridor. Click a piece to open it.</div></section>
<aside>{projects.map((q,k)=><button key={k} onClick={()=>go(k)} className={k===i?'on':''}><span>{q.name}</span><em/></button>)}</aside></div>
{o&&<article ref={panel} key={open} className="detail"><div className="mono"><i style={{background:o.color}}/>{o.tag}</div><h2>{o.name}</h2><h3>{o.sub}</h3><p>{o.text}</p>
<dl>{[['Type',o.type],['Focus',o.focus],['Developer','Mohammed Affan']].map(([a,b])=><div key={a}><dt className="mono">{a}</dt><dd>{b}</dd></div>)}</dl>
<div className="flex justify-between items-end gap-4">{o.url?<a className="cta" href={o.url} target="_blank" rel="noreferrer">View the project →</a>:<span className="cta opacity-50">Link coming soon</span>}
<button className="text-right text-xs" onClick={()=>setOpen(open+1)||(s.current.target=(open+1)*6)}><span className="mono block">Next piece</span>{projects[mod(open+1)].name}</button></div></article>}
{sheet==='index'&&<div className="sheet">{projects.map((q,k)=><button key={k} onClick={()=>go(k,true)}><span className="mono">{pad(k+1)}</span><b>{q.name}</b><span className="mono">{q.tag}</span></button>)}</div>}
{sheet==='contact'&&<div className="sheet"><h2>Let’s work together</h2><p>I’m Mohammed Affan, a software developer and third-year B.Tech CSE (AI &amp; ML) student at Vaagdevi College of Engineering. I build and maintain the college website as a front-end developer intern.</p>
<p className="mono">Python, Java, JavaScript, NLP, speech recognition, text-to-speech, Supabase</p>
<div className="flex gap-3">{links.length?links.map(([n,u])=><a className="cta" key={n} href={u}>{n}</a>):<span className="mono">Add your email and profiles in src/data.js</span>}</div></div>}
<div ref={dot} className="dot"/><div ref={pill} className={'pill '+(hover&&open===null&&!sheet?'show':'')}>● Open <span>{hover}</span></div></main>}
createRoot(document.getElementById('root')).render(<App/>);
