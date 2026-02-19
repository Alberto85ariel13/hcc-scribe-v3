"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  Activity, ArrowRight, ArrowUpRight, Bell, BarChart2, Check, CheckCircle,
  ChevronDown, ChevronUp, Clock, Copy, DollarSign, Download, FileText,
  Home, Lock, Mail, Menu, Mic, Play, RefreshCw, Send, Shield,
  Square, Star, Stethoscope, TrendingUp, Users, X, Zap, Cpu, User,
  AlertCircle, ExternalLink, Info, ChevronRight
} from "lucide-react";
import {
  TRANSCRIPT, HCC_DETECTIONS, DEMO_VISIT,
  EHR_SYSTEMS, generateHL7v2, generateFHIRBundle, generateSOAPNote,
  MONTHLY_DATA, STATS_MTD, STATS_L6M, STATS_L12M, STATS_YTD, STATS_PREV_MTD,
  TOP_HCC_CODES, PROVIDER_STATS, TODAY_ALERTS, TODAY_VISITS, generateEmailDigest,
  type HCCDetection, type AlertItem
} from "./data";

type View = "landing"|"scribe"|"summary"|"dashboard";
type DashTab = "today"|"analytics"|"export"|"alerts";
type Period = "MTD"|"YTD"|"L6M"|"L12M";

/* ═══════════════════════════════════════════════ LOGO */
function Logo({ white=false, size="md" }: { white?:boolean; size?:"sm"|"md" }) {
  const s = size==="sm" ? 32 : 38;
  return (
    <div style={{display:"flex",alignItems:"center",gap:10}}>
      <div style={{width:s,height:s,borderRadius:10,flexShrink:0,
        background:white?"rgba(255,255,255,.18)":"var(--teal-700)",
        border:white?"1.5px solid rgba(255,255,255,.35)":"none",
        display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Mic size={s*0.44} color="white"/>
      </div>
      <div>
        <div style={{fontSize:size==="sm"?14:16,fontWeight:800,lineHeight:1.1,
          color:white?"#fff":"var(--teal-700)"}}>Primavera</div>
        <div style={{fontSize:size==="sm"?9:11,fontWeight:600,letterSpacing:"0.07em",lineHeight:1,
          color:white?"rgba(255,255,255,.65)":"var(--gray-500)",marginTop:1}}>HCC SCRIBE</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ NAV BAR */
function TopBar({ onDemo, solid }: { onDemo:()=>void; solid:boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className={`top-bar${solid?"":" transparent"}`}>
        <Logo white={!solid} size="sm"/>
        <div style={{flex:1}}/>
        <nav style={{display:"none",alignItems:"center",gap:28,marginRight:20}} className="desk-nav">
          {["How It Works","ROI","Pricing"].map(l=>(
            <a key={l} href={`#${l.toLowerCase().replace(/ /g,"-")}`}
              style={{fontSize:14,fontWeight:500,color:solid?"var(--gray-500)":"rgba(255,255,255,.85)",transition:"color .15s"}}>{l}</a>
          ))}
        </nav>
        <button onClick={onDemo} className="btn btn-filled btn-sm"
          style={{background:solid?"var(--teal-700)":"rgba(255,255,255,.18)",
            border:solid?"none":"1.5px solid rgba(255,255,255,.4)",color:"white"}}>
          <Play size={13}/> Live Demo
        </button>
        <button onClick={()=>setOpen(v=>!v)} className="mob-menu"
          style={{width:40,height:40,borderRadius:20,border:"none",background:"transparent",
            cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",marginLeft:8,
            color:solid?"var(--gray-700)":"white"}}>
          {open?<X size={22}/>:<Menu size={22}/>}
        </button>
      </header>
      {open&&(
        <div className="mobile-drawer">
          {["How It Works","ROI Calculator","Pricing"].map(l=>(
            <a key={l} href={`#${l.toLowerCase().replace(/ /g,"-")}`} onClick={()=>setOpen(false)}
              style={{display:"block",padding:"15px 20px",fontSize:16,fontWeight:600,
                color:"var(--gray-900)",borderBottom:"1px solid var(--gray-100)"}}>{l}</a>
          ))}
          <div style={{padding:"14px 20px"}}>
            <button onClick={()=>{setOpen(false);onDemo();}} className="btn btn-filled btn-full"><Play size={14}/> Watch Demo</button>
          </div>
        </div>
      )}
      <style>{`@media(min-width:768px){.desk-nav{display:flex!important}.mob-menu{display:none!important}}`}</style>
    </>
  );
}

/* ═══════════════════════════════════════════════ LANDING */
function Landing({ onDemo, onDash }: { onDemo:()=>void; onDash:()=>void }) {
  const [solid, setSolid] = useState(false);
  useEffect(()=>{const fn=()=>setSolid(window.scrollY>70);window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn);},[]);
  return (
    <>
      <TopBar onDemo={onDemo} solid={solid}/>
      <div style={{paddingTop:60}}>
        {/* HERO */}
        <section className="hero-bg" style={{paddingTop:24,paddingBottom:0,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,opacity:.07,
            backgroundImage:"linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
            backgroundSize:"40px 40px",pointerEvents:"none"}}/>
          <div className="page-pad page-max-lg" style={{position:"relative",paddingTop:12}}>
            <div className="chip chip-white fade-up" style={{marginBottom:18,fontSize:12}}>
              <Zap size={12}/> Real-Time Ambient AI · HL7/FHIR Compliant
            </div>
            <h1 className="fade-up delay-1" style={{fontSize:"clamp(28px,6.5vw,52px)",color:"white",lineHeight:1.12,marginBottom:16}}>
              Every condition mentioned.<br/><span style={{opacity:.82}}>Every HCC captured.</span><br/>
              <span style={{fontSize:"0.72em",opacity:.65,fontWeight:600}}>Auto-documented before they walk out.</span>
            </h1>
            <p className="fade-up delay-2" style={{fontSize:"clamp(15px,3.5vw,18px)",color:"rgba(255,255,255,.84)",marginBottom:28,maxWidth:500,lineHeight:1.65}}>
              Ambient AI scribe that listens, detects HCC codes in real time, generates HL7/FHIR-compliant clinical notes, and posts directly to eCW, Epic, Cerner, and 8 more EHR systems.
            </p>
            <div className="fade-up delay-3" style={{display:"flex",flexDirection:"column",gap:12,maxWidth:360}}>
              <button onClick={onDemo} className="btn btn-white btn-full pulse-glow"><Play size={18}/> Watch Live Demo</button>
              <button onClick={onDash} className="btn btn-ghost-white btn-full"><BarChart2 size={16}/> ROI Dashboard</button>
            </div>
            <div className="fade-up delay-4" style={{display:"flex",flexWrap:"wrap",gap:10,marginTop:20,marginBottom:32}}>
              {[{i:<Shield size={12}/>,l:"HIPAA + SOC 2"},{i:<Zap size={12}/>,l:"< 2s detection"},{i:<FileText size={12}/>,l:"HL7 FHIR R4"},{i:<Clock size={12}/>,l:"28 min saved/day"}].map((b,i)=>(
                <div key={i} className="chip chip-white" style={{fontSize:12}}>{b.i} {b.l}</div>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 1440 56" style={{display:"block",width:"100%"}} preserveAspectRatio="none">
            <path d="M0,28 C480,56 960,0 1440,28 L1440,56 L0,56 Z" fill="var(--gray-50)"/>
          </svg>
        </section>

        {/* STATS */}
        <section style={{padding:"36px 0",background:"var(--white)",borderBottom:"1px solid var(--gray-100)"}}>
          <div className="page-pad page-max-lg">
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:16}}>
              {[{v:"$3.57M",l:"L12M risk-adj. revenue captured"},{v:"94%",l:"HCC detection accuracy"},{v:"1,384",l:"HCC codes documented last 12 months"},{v:"28 min",l:"documentation time saved per day"}].map((s,i)=>(
                <div key={i} className={`fade-up delay-${i+1}`} style={{textAlign:"center"}}>
                  <div style={{fontSize:"clamp(24px,6vw,34px)",fontWeight:800,color:"var(--teal-700)",lineHeight:1}}>{s.v}</div>
                  <div style={{fontSize:11,color:"var(--gray-500)",marginTop:5,lineHeight:1.4}}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" style={{padding:"52px 0",background:"var(--gray-50)"}}>
          <div className="page-pad page-max-lg">
            <div style={{textAlign:"center",marginBottom:32}}>
              <div className="chip chip-teal" style={{marginBottom:12}}>How It Works</div>
              <h2 style={{fontSize:"clamp(22px,5vw,34px)",color:"var(--navy-700)",marginBottom:8}}>Documentation in <span style={{color:"var(--teal-700)"}}>4 steps</span></h2>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr",gap:12}}>
              {[
                {n:"01",i:<Mic size={22}/>,t:"Start Visit",d:"One tap begins ambient recording. AI runs silently — no interruption to your workflow."},
                {n:"02",i:<Zap size={22}/>,t:"AI Detects HCCs",d:"Every condition mentioned is mapped to HCC codes with confidence scores in real time."},
                {n:"03",i:<FileText size={22}/>,t:"Note Generated",d:"HL7 FHIR R4 bundle and SOAP note generated automatically with all codes and vitals."},
                {n:"04",i:<Send size={22}/>,t:"Posted to EHR",d:"One tap posts to eCW, Epic, Cerner, Athena, or any HL7-compatible system. Done."},
              ].map((s,i)=>(
                <div key={i} className={`surface fade-up delay-${i+1}`} style={{display:"flex",alignItems:"flex-start",gap:14,padding:"18px"}}>
                  <div style={{width:44,height:44,borderRadius:13,flexShrink:0,background:"var(--teal-100)",color:"var(--teal-700)",display:"flex",alignItems:"center",justifyContent:"center"}}>{s.i}</div>
                  <div>
                    <div style={{fontSize:10,fontWeight:800,color:"var(--teal-400)",letterSpacing:"0.06em",marginBottom:2}}>{s.n}</div>
                    <h3 style={{fontSize:15,color:"var(--navy-700)",marginBottom:4}}>{s.t}</h3>
                    <p style={{fontSize:13,color:"var(--gray-500)",lineHeight:1.6}}>{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{textAlign:"center",marginTop:24}}>
              <button onClick={onDemo} className="btn btn-filled"><Play size={17}/> Watch It Live</button>
            </div>
          </div>
        </section>

        {/* EHR INTEGRATIONS PREVIEW */}
        <section style={{padding:"48px 0",background:"var(--white)"}}>
          <div className="page-pad page-max-lg">
            <div className="chip chip-teal" style={{marginBottom:12}}>EHR Integrations</div>
            <h2 style={{fontSize:"clamp(20px,5vw,30px)",color:"var(--navy-700)",marginBottom:8}}>Works with your EHR — or without one</h2>
            <p style={{fontSize:14,color:"var(--gray-500)",marginBottom:20,lineHeight:1.6}}>
              Native FHIR R4 API connections to major platforms. No EHR? Generate HL7 v2.x files or print-ready PDFs. Every output is standards-compliant.
            </p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
              {EHR_SYSTEMS.slice(0,9).map((ehr,i)=>(
                <div key={i} className="surface" style={{padding:"12px 10px",textAlign:"center"}}>
                  <div style={{fontSize:22,marginBottom:4}}>{ehr.emoji}</div>
                  <div style={{fontSize:11,fontWeight:700,color:"var(--navy-700)",lineHeight:1.2}}>{ehr.name}</div>
                  <div style={{fontSize:9,color:"var(--teal-600)",marginTop:3,fontWeight:600}}>{ehr.apiType}</div>
                </div>
              ))}
            </div>
            <div style={{textAlign:"center",marginTop:20}}>
              <button onClick={onDash} className="btn btn-tonal"><ExternalLink size={14}/> View All Integrations</button>
            </div>
          </div>
        </section>

        {/* ROI */}
        <section id="roi" style={{padding:"52px 0",background:"var(--navy-700)"}}>
          <div className="page-pad page-max-lg">
            <div className="chip chip-white" style={{marginBottom:14,fontSize:12}}><DollarSign size={12}/> ROI Calculator</div>
            <h2 style={{fontSize:"clamp(22px,5vw,34px)",color:"white",marginBottom:16,lineHeight:1.2}}>
              $799/month pays for itself in <span style={{color:"var(--teal-400)"}}>week one</span>
            </h2>
            <ROICalc/>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" style={{padding:"52px 0",background:"var(--gray-50)"}}>
          <div className="page-pad page-max-lg">
            <div style={{textAlign:"center",marginBottom:28}}>
              <div className="chip chip-teal" style={{marginBottom:12}}>Pricing</div>
              <h2 style={{fontSize:"clamp(22px,5vw,32px)",color:"var(--navy-700)",marginBottom:6}}>Straightforward pricing</h2>
              <p style={{fontSize:13,color:"var(--gray-500)"}}>Cancel anytime. ROI guaranteed or money back.</p>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {[
                {n:"Solo Practice",p:"$799",s:"per physician / month",hi:false,cta:"Start Free Trial",
                  f:["Real-time HCC detection","SOAP note auto-generation","HL7 FHIR R4 export","EHR direct posting","Saves 28 min/day","HIPAA compliant"]},
                {n:"Group Practice",p:"$649",s:"per physician / month (5+ docs)",hi:true,cta:"Get Group Pricing",
                  f:["Everything in Solo","Practice-level analytics","MTD/YTD/L12M reports","HCC gap analytics","Email digest alerts","Priority support"]},
                {n:"Enterprise",p:"Custom",s:"revenue share available",hi:false,cta:"Contact Sales",
                  f:["Everything in Group","White-label","Payer integration","API access","Dedicated CSM","Custom EHR builds"]},
              ].map((p,i)=>(
                <div key={i} style={{borderRadius:"var(--r-2xl)",padding:22,
                  background:p.hi?"var(--teal-700)":"var(--white)",
                  border:`1.5px solid ${p.hi?"var(--teal-500)":"var(--gray-200)"}`,
                  boxShadow:p.hi?"var(--shadow-xl)":"var(--shadow-sm)"}}>
                  {p.hi&&<div style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,.7)",marginBottom:6,display:"flex",alignItems:"center",gap:4}}><Star size={11}/> Most Popular</div>}
                  <div style={{fontSize:10,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.08em",color:p.hi?"rgba(255,255,255,.7)":"var(--teal-700)",marginBottom:3}}>{p.n}</div>
                  <div style={{fontSize:34,fontWeight:800,lineHeight:1,color:p.hi?"white":"var(--navy-700)",marginBottom:2}}>{p.p}</div>
                  <div style={{fontSize:12,marginBottom:18,color:p.hi?"rgba(255,255,255,.65)":"var(--gray-500)"}}>{p.s}</div>
                  {p.f.map((f,j)=>(
                    <div key={j} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                      <Check size={13} color={p.hi?"rgba(255,255,255,.9)":"var(--teal-500)"} style={{flexShrink:0}}/>
                      <span style={{fontSize:13,color:p.hi?"rgba(255,255,255,.9)":"var(--navy-700)"}}>{f}</span>
                    </div>
                  ))}
                  <button style={{marginTop:10,width:"100%",padding:"13px",borderRadius:"var(--r-full)",
                    fontWeight:700,fontSize:14,cursor:"pointer",minHeight:48,
                    background:p.hi?"rgba(255,255,255,.18)":"var(--teal-100)",
                    color:p.hi?"white":"var(--teal-700)",
                    border:p.hi?"1.5px solid rgba(255,255,255,.3)":"none"}}>{p.cta}</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer style={{background:"var(--navy-700)",padding:"32px 0 24px"}}>
          <div className="page-pad page-max-lg">
            <Logo white size="sm"/>
            <div style={{height:1,background:"rgba(255,255,255,.1)",margin:"16px 0"}}/>
            <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:6}}>
              <p style={{fontSize:11,color:"var(--navy-400)"}}>© 2025 Primavera Healthcare. All rights reserved.</p>
              <p style={{fontSize:11,color:"var(--navy-400)"}}>HIPAA · SOC 2 · HL7 FHIR R4 · ISO 27001</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

function ROICalc() {
  const [physicians, setPhysicians] = useState(3);
  const [hpw, setHpw] = useState(4);
  const annual = physicians * hpw * 2400 * 48;
  const cost = physicians * 799 * 12;
  const net = annual - cost;
  return (
    <div className="surface" style={{padding:22}}>
      {[
        {label:"Number of physicians",val:physicians,min:1,max:20,set:setPhysicians},
        {label:"Missed HCCs / physician / week",val:hpw,min:1,max:10,set:setHpw},
      ].map((r,i)=>(
        <div key={i} style={{marginBottom:18}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:7,color:"var(--gray-700)",fontWeight:500}}>
            <span>{r.label}</span><span style={{fontWeight:700,color:"var(--teal-700)"}}>{r.val}</span>
          </div>
          <input type="range" min={r.min} max={r.max} value={r.val}
            onChange={e=>r.set(+e.target.value)} style={{width:"100%",accentColor:"var(--teal-700)"}}/>
        </div>
      ))}
      {[{l:"Annual Revenue Recovered",v:`$${annual.toLocaleString()}`,c:"var(--teal-700)"},
        {l:"Annual Subscription Cost",v:`-$${cost.toLocaleString()}`,c:"var(--gray-500)"}].map((r,i)=>(
        <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid var(--gray-100)",fontSize:13}}>
          <span style={{color:"var(--gray-600)"}}>{r.l}</span>
          <span style={{fontWeight:700,color:r.c}}>{r.v}</span>
        </div>
      ))}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0 0"}}>
        <span style={{color:"var(--navy-700)",fontWeight:700,fontSize:14}}>Net Annual ROI</span>
        <span style={{fontSize:26,fontWeight:800,color:"var(--teal-700)"}}>${net.toLocaleString()}</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ WAVEFORM */
function Waveform({ active }: { active:boolean }) {
  return (
    <div style={{display:"flex",alignItems:"flex-end",gap:3,height:28}}>
      {Array.from({length:8}).map((_,i)=>(
        <div key={i} className={active?"wave-bar":""} style={{width:3,height:active?undefined:4,borderRadius:3,
          background:active?"var(--teal-500)":"var(--gray-300)",transition:"background .3s"}}/>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════ HCC CARD */
function HCCCard({ det, confirmed, onConfirm, idx }: {
  det:HCCDetection; confirmed:boolean; onConfirm:()=>void; idx:number;
}) {
  const cc = det.confidence>=90?"var(--green-500)":det.confidence>=80?"var(--amber-500)":"var(--gray-400)";
  return (
    <div className={`hcc-card hcc-pop${confirmed?" confirmed":""}`}
      style={{animationDelay:`${idx*.04}s`,display:"flex"}}>
      <div className={`hcc-card-stripe hcc-card-stripe-${det.severity}`}/>
      <div style={{flex:1,padding:"12px 12px 10px"}}>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:5}}>
          <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:5}}>
            <div className="chip chip-teal" style={{fontSize:10}}>{det.code}</div>
            <span style={{fontSize:10,color:"var(--gray-400)",fontFamily:"monospace"}}>{det.icd}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
            <span style={{fontSize:11,fontWeight:700,color:cc,fontFamily:"monospace"}}>{det.confidence}%</span>
            {confirmed&&<CheckCircle size={14} color="var(--green-500)"/>}
          </div>
        </div>
        <div style={{fontSize:13,fontWeight:700,color:"var(--navy-700)",marginBottom:4}}>{det.name}</div>
        <div style={{fontSize:11,color:"var(--gray-500)",lineHeight:1.5,marginBottom:8}}>
          Detected: <em style={{color:"var(--teal-600)",fontStyle:"normal",fontWeight:500}}>"{det.trigger}"</em>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:3}}>
            <DollarSign size={12} color="var(--gold-600)"/>
            <span style={{fontSize:13,fontWeight:800,color:"var(--gold-600)"}}>+${det.revenue.toLocaleString()}</span>
            <span style={{fontSize:10,color:"var(--gray-400)"}}>/yr</span>
          </div>
          {!confirmed
            ? <button onClick={onConfirm} className="btn btn-filled btn-xs pulse-glow"><Check size={11}/> Confirm</button>
            : <span style={{fontSize:11,fontWeight:600,color:"var(--green-500)"}}>Documented ✓</span>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ SCRIBE VIEW */
function ScribeView({ onComplete }: { onComplete:(idxs:number[])=>void }) {
  const [running,setRunning]=useState(false);
  const [started,setStarted]=useState(false);
  const [elapsed,setElapsed]=useState(0);
  const [lines,setLines]=useState<typeof TRANSCRIPT>([]);
  const [detections,setDetections]=useState<HCCDetection[]>([]);
  const [confirmed,setConfirmed]=useState<number[]>([]);
  const [drawerOpen,setDrawerOpen]=useState(false);
  const timerRef=useRef<ReturnType<typeof setInterval>|null>(null);
  const touts=useRef<ReturnType<typeof setTimeout>[]>([]);
  const scrollRef=useRef<HTMLDivElement>(null);
  const fmt=(s:number)=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const totalRev=detections.reduce((s,d)=>s+d.revenue,0);
  const confRev=confirmed.reduce((s,i)=>s+(detections[i]?.revenue||0),0);

  const start=useCallback(()=>{
    setRunning(true);setStarted(true);setElapsed(0);
    setLines([]);setDetections([]);setConfirmed([]);
    timerRef.current=setInterval(()=>setElapsed(e=>e+1),1000);
    TRANSCRIPT.forEach(l=>{ const t=setTimeout(()=>setLines(p=>[...p,l]),l.delay);touts.current.push(t); });
    HCC_DETECTIONS.forEach(d=>{ const t=setTimeout(()=>{setDetections(p=>[...p,d]);setDrawerOpen(true);},d.triggerAt);touts.current.push(t); });
    const end=setTimeout(()=>{setRunning(false);if(timerRef.current)clearInterval(timerRef.current);},23000);
    touts.current.push(end);
  },[]);

  const stop=()=>{setRunning(false);if(timerRef.current)clearInterval(timerRef.current);touts.current.forEach(clearTimeout);};
  useEffect(()=>{scrollRef.current?.scrollTo({top:scrollRef.current.scrollHeight,behavior:"smooth"});},[lines]);
  useEffect(()=>()=>{if(timerRef.current)clearInterval(timerRef.current);touts.current.forEach(clearTimeout);},[]);

  const HCCPanel=({inDrawer=false}:{inDrawer?:boolean})=>(
    <div style={{display:"flex",flexDirection:"column",height:inDrawer?"auto":"100%"}}>
      <div style={{padding:"12px 14px 10px",borderBottom:"1px solid var(--gray-100)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
          <div style={{display:"flex",alignItems:"center",gap:7}}>
            <Cpu size={15} color="var(--teal-700)"/>
            <span style={{fontSize:13,fontWeight:700,color:"var(--navy-700)"}}>HCC Detection</span>
          </div>
          {detections.length>0&&<div className="chip chip-teal" style={{fontSize:10}}>{detections.length} found</div>}
        </div>
        <div className="surface-tonal" style={{padding:"9px 11px",borderRadius:"var(--r-md)"}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:5}}>
            <span style={{color:"var(--gray-500)"}}>Revenue Opportunity</span>
            <span style={{fontWeight:800,color:"var(--gold-600)"}}>${totalRev.toLocaleString()}</span>
          </div>
          <div className="progress-track"><div className="progress-fill" style={{width:totalRev>0?`${Math.min((totalRev/10000)*100,100)}%`:"0%",background:"linear-gradient(90deg,var(--teal-700),var(--gold-600))"}}/></div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:10,marginTop:5}}>
            <span style={{color:"var(--gray-400)"}}>Confirmed</span>
            <span style={{color:"var(--green-500)",fontWeight:700}}>${confRev.toLocaleString()} locked</span>
          </div>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"10px",display:"flex",flexDirection:"column",gap:8}}>
        {detections.length===0
          ? <div style={{textAlign:"center",padding:"28px 12px"}}><Activity size={26} color="var(--gray-300)" style={{marginBottom:8}}/><p style={{fontSize:12,color:"var(--gray-400)",lineHeight:1.5}}>HCC codes will appear here as conditions are mentioned</p></div>
          : detections.map((d,i)=><HCCCard key={d.code} det={d} idx={i} confirmed={confirmed.includes(i)} onConfirm={()=>setConfirmed(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i])}/>)
        }
      </div>
      {detections.length>0&&(
        <div style={{padding:"10px",borderTop:"1px solid var(--gray-100)",display:"flex",flexDirection:"column",gap:7}}>
          {confirmed.length<detections.length&&<button onClick={()=>setConfirmed(detections.map((_,i)=>i))} className="btn btn-tonal btn-full" style={{fontSize:13}}>Confirm All ({detections.length}) →</button>}
          <button onClick={()=>onComplete(confirmed)} disabled={confirmed.length===0} className="btn btn-full"
            style={{fontSize:13,background:confirmed.length>0?"var(--teal-700)":"var(--gray-200)",
              color:confirmed.length>0?"white":"var(--gray-400)",cursor:confirmed.length>0?"pointer":"not-allowed",
              borderRadius:"var(--r-full)",minHeight:46,border:"none",fontWeight:700,
              display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
            Finalize Visit Note
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="scribe-layout" style={{background:"var(--gray-50)"}}>
      <div style={{background:"var(--white)",borderBottom:"1px solid var(--gray-200)",boxShadow:"var(--shadow-sm)",flexShrink:0,zIndex:10}}>
        <div style={{padding:"7px 14px",background:"var(--teal-50)",borderBottom:"1px solid var(--teal-100)",display:"flex",alignItems:"center",gap:9}}>
          <div style={{width:26,height:26,borderRadius:13,background:"var(--teal-200)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"var(--teal-800)"}}>MR</div>
          <div style={{flex:1}}><span style={{fontSize:13,fontWeight:700,color:"var(--navy-700)"}}>Maria Rodriguez</span><span style={{fontSize:11,color:"var(--gray-500)",marginLeft:7}}>· DOB 03/14/1956 · Medicare Advantage</span></div>
        </div>
        <div style={{padding:"9px 14px",display:"flex",alignItems:"center",gap:9}}>
          <Logo size="sm"/>
          <div style={{flex:1}}/>
          <Waveform active={running}/>
          {running&&(
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <div className="recording-dot" style={{width:7,height:7,borderRadius:4,background:"var(--red-500)"}}/>
              <span style={{fontSize:12,fontWeight:700,color:"var(--gray-700)",fontFamily:"monospace"}}>{fmt(elapsed)}</span>
            </div>
          )}
          {detections.length>0&&(
            <button onClick={()=>setDrawerOpen(v=>!v)} className="scribe-side-hidden"
              style={{display:"flex",alignItems:"center",gap:4,padding:"5px 11px",borderRadius:"var(--r-full)",
                border:"none",background:"var(--teal-700)",color:"white",cursor:"pointer",fontSize:12,fontWeight:700}}>
              {detections.length} HCC{detections.length>1?"s":""} {drawerOpen?<ChevronDown size={13}/>:<ChevronUp size={13}/>}
            </button>
          )}
          {!started
            ? <button onClick={start} className="btn btn-filled btn-sm pulse-glow"><Play size={13}/> Start</button>
            : running
              ? <button onClick={stop} className="btn btn-sm" style={{background:"var(--red-100)",color:"var(--red-700)",border:"1.5px solid var(--red-500)",borderRadius:"var(--r-full)",fontWeight:600}}><Square size={12}/> Stop</button>
              : <div className="chip chip-green" style={{fontSize:11}}><CheckCircle size={11}/> Saved</div>
          }
          <button onClick={()=>onComplete(confirmed)} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:"var(--gray-500)",fontWeight:500,padding:"3px 7px"}}>End Visit</button>
        </div>
      </div>
      <div style={{flex:1,display:"flex",overflow:"hidden"}}>
        <div ref={scrollRef} className="transcript-panel no-scroll">
          {!started&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 14px",textAlign:"center"}}>
              <div style={{width:68,height:68,borderRadius:20,background:"var(--teal-50)",border:"2px solid var(--teal-200)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18}}>
                <Mic size={28} color="var(--teal-600)"/>
              </div>
              <h3 style={{fontSize:18,color:"var(--navy-700)",marginBottom:8}}>Ready to listen</h3>
              <p style={{fontSize:13,color:"var(--gray-500)",maxWidth:260,lineHeight:1.6}}>Press <strong>Start</strong> to begin the demo visit. AI detects HCC codes in real time.</p>
              <div className="chip chip-gray" style={{marginTop:12,fontSize:11}}><Lock size={10}/> HIPAA compliant · End-to-end encrypted</div>
            </div>
          )}
          {lines.map((l,i)=>(
            <div key={i} className="fade-up" style={{display:"flex",gap:8,justifyContent:l.speaker==="DR"?"flex-start":"flex-end"}}>
              {l.speaker==="DR"&&<div style={{width:28,height:28,borderRadius:14,flexShrink:0,marginTop:2,background:"var(--teal-700)",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800}}>DR</div>}
              <div>
                <div style={{fontSize:10,color:"var(--gray-400)",marginBottom:2,textAlign:l.speaker==="PT"?"right":"left"}}>{l.speaker==="DR"?"Dr. Ramirez":"Patient"}</div>
                <div className={l.speaker==="DR"?"bubble-dr":"bubble-pt"} style={{padding:"9px 12px",maxWidth:"min(320px,74vw)"}}>
                  <p style={{fontSize:13,lineHeight:1.55,color:"var(--navy-700)"}}>{l.text}</p>
                </div>
              </div>
              {l.speaker==="PT"&&<div style={{width:28,height:28,borderRadius:14,flexShrink:0,marginTop:2,background:"var(--gray-200)",color:"var(--gray-600)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800}}>PT</div>}
            </div>
          ))}
          {running&&lines.length>0&&(
            <div style={{display:"flex",gap:8}}>
              <div style={{width:28,height:28,borderRadius:14,background:"var(--teal-700)",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,flexShrink:0}}>…</div>
              <div className="bubble-dr typing" style={{padding:"9px 12px",fontSize:13,color:"var(--gray-400)"}}>Transcribing</div>
            </div>
          )}
        </div>
        <div className="scribe-sidebar" style={{background:"var(--white)",display:"none"}}><HCCPanel/></div>
      </div>
      {drawerOpen&&detections.length>0&&(
        <>
          <div className="drawer-overlay scribe-side-hidden" onClick={()=>setDrawerOpen(false)}/>
          <div className="hcc-drawer scribe-side-hidden">
            <div style={{display:"flex",justifyContent:"center",padding:"9px 0 3px"}}><div style={{width:34,height:4,borderRadius:2,background:"var(--gray-200)"}}/></div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"3px 14px 10px"}}>
              <h3 style={{fontSize:15,color:"var(--navy-700)"}}>{detections.length} HCC Code{detections.length>1?"s":""} Detected</h3>
              <button onClick={()=>setDrawerOpen(false)} style={{background:"none",border:"none",cursor:"pointer",color:"var(--gray-400)",padding:3}}><X size={19}/></button>
            </div>
            <HCCPanel inDrawer/>
          </div>
        </>
      )}
      <style>{`@media(min-width:768px){.scribe-sidebar{display:flex!important}.scribe-side-hidden{display:none!important}}`}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════ VISIT SUMMARY */
function VisitSummary({ confirmedIdxs, onDone }: { confirmedIdxs:number[]; onDone:()=>void }) {
  const confirmed=HCC_DETECTIONS.filter((_,i)=>confirmedIdxs.includes(i));
  const total=confirmed.reduce((s,h)=>s+h.revenue,0);
  const note=generateSOAPNote({...DEMO_VISIT,hccs:confirmed.length>0?confirmed:HCC_DETECTIONS});
  const [copied,setCopied]=useState(false);
  const copy=()=>{navigator.clipboard.writeText(note);setCopied(true);setTimeout(()=>setCopied(false),2000);};
  return (
    <div style={{minHeight:"100vh",background:"var(--gray-50)"}}>
      <div style={{position:"sticky",top:0,zIndex:50,background:"var(--white)",boxShadow:"var(--shadow-sm)",height:56,display:"flex",alignItems:"center",padding:"0 14px"}}>
        <Logo size="sm"/>
        <div style={{flex:1}}/>
        <span style={{fontSize:12,fontWeight:600,color:"var(--teal-700)"}}>Visit Summary</span>
      </div>
      <div style={{maxWidth:480,margin:"0 auto",padding:"20px 14px 40px"}}>
        <div className="fade-up" style={{background:"var(--green-50)",border:"2px solid var(--green-500)",borderRadius:"var(--r-2xl)",padding:22,textAlign:"center",marginBottom:18}}>
          <div style={{width:56,height:56,borderRadius:18,background:"var(--green-100)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><CheckCircle size={28} color="var(--green-500)"/></div>
          <h2 style={{fontSize:20,color:"var(--navy-700)",marginBottom:5}}>Visit Documented</h2>
          <p style={{fontSize:13,color:"var(--gray-500)"}}>{confirmed.length} HCC code{confirmed.length!==1?"s":""} confirmed · Ready for EHR export</p>
        </div>
        <div className="fade-up delay-1" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9,marginBottom:18}}>
          {[{l:"HCCs",v:String(confirmed.length),c:"var(--teal-700)"},{l:"Revenue",v:`$${total.toLocaleString()}`,c:"var(--gold-600)"},{l:"Time Saved",v:"28 min",c:"var(--green-500)"}].map((k,i)=>(
            <div key={i} className="stat-card" style={{textAlign:"center"}}>
              <div style={{fontSize:"clamp(16px,4vw,20px)",fontWeight:800,color:k.c,lineHeight:1}}>{k.v}</div>
              <div style={{fontSize:10,color:"var(--gray-500)",marginTop:4,lineHeight:1.3}}>{k.l}</div>
            </div>
          ))}
        </div>
        <h3 className="fade-up delay-2" style={{fontSize:14,fontWeight:700,color:"var(--navy-700)",marginBottom:10}}>Confirmed HCC Codes</h3>
        <div className="fade-up delay-2" style={{display:"flex",flexDirection:"column",gap:8,marginBottom:18}}>
          {(confirmed.length>0?confirmed:HCC_DETECTIONS).map((h,i)=>(
            <div key={i} className="surface" style={{padding:"14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:34,height:34,borderRadius:11,background:"var(--green-100)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><CheckCircle size={16} color="var(--green-500)"/></div>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:2}}>
                    <div className="chip chip-teal" style={{fontSize:10}}>{h.code}</div>
                    <span style={{fontSize:10,color:"var(--gray-400)",fontFamily:"monospace"}}>{h.icd}</span>
                  </div>
                  <div style={{fontSize:13,fontWeight:700,color:"var(--navy-700)"}}>{h.name}</div>
                </div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontSize:14,fontWeight:800,color:"var(--gold-600)"}}>+${h.revenue.toLocaleString()}</div>
                <div style={{fontSize:10,color:"var(--gray-400)"}}>/ year</div>
              </div>
            </div>
          ))}
        </div>
        <div className="fade-up delay-3 surface" style={{marginBottom:18,overflow:"hidden"}}>
          <div style={{padding:"12px 14px",borderBottom:"1px solid var(--gray-100)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}><FileText size={15} color="var(--teal-700)"/><span style={{fontSize:13,fontWeight:700,color:"var(--navy-700)"}}>Auto-Generated Clinical Note</span></div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div className="chip chip-green" style={{fontSize:10}}>Ready to sign</div>
              <button onClick={copy} className="btn btn-tonal btn-xs"><Copy size={11}/>{copied?"Copied!":"Copy"}</button>
            </div>
          </div>
          <div style={{padding:"12px 14px",background:"var(--gray-50)",maxHeight:220,overflowY:"auto"}}>
            <pre style={{fontSize:11,lineHeight:1.65,color:"var(--gray-600)",fontFamily:"monospace",whiteSpace:"pre-wrap",margin:0}}>{note.slice(0,800)}...</pre>
          </div>
        </div>
        <div className="fade-up delay-3" style={{marginBottom:10}}>
          <EHRExportMini visit={{...DEMO_VISIT,hccs:confirmed.length>0?confirmed:HCC_DETECTIONS}}/>
        </div>
        <button onClick={onDone} className="btn btn-filled btn-full fade-up delay-4">View Dashboard & Analytics <ArrowRight size={16}/></button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ EHR EXPORT MINI (in summary) */
function EHRExportMini({ visit }: { visit:typeof DEMO_VISIT }) {
  const [exported,setExported]=useState<string|null>(null);
  const [loading,setLoading]=useState<string|null>(null);
  const topEHRs=EHR_SYSTEMS.slice(0,6);
  const doExport=(ehr:typeof EHR_SYSTEMS[0])=>{
    setLoading(ehr.id);
    setTimeout(()=>{
      if(ehr.id==="hl7v2"){ const blob=new Blob([generateHL7v2(visit)],{type:"text/plain"}); const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=`${visit.id}_HL7v2.hl7`; a.click(); }
      else if(ehr.id==="fhir"){ const blob=new Blob([generateFHIRBundle(visit)],{type:"application/json"}); const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=`${visit.id}_FHIR_R4.json`; a.click(); }
      else if(ehr.id==="clipboard"){ navigator.clipboard.writeText(generateSOAPNote(visit)); }
      setLoading(null); setExported(ehr.id);
      setTimeout(()=>setExported(null),3000);
    },1200);
  };
  return (
    <div className="surface" style={{overflow:"hidden"}}>
      <div style={{padding:"12px 14px 10px",borderBottom:"1px solid var(--gray-100)",display:"flex",alignItems:"center",gap:8}}>
        <Send size={14} color="var(--teal-700)"/>
        <span style={{fontSize:13,fontWeight:700,color:"var(--navy-700)"}}>Export to EHR</span>
        <div className="chip chip-teal" style={{fontSize:10,marginLeft:"auto"}}>FHIR R4 + HL7 v2</div>
      </div>
      <div style={{padding:"10px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
        {topEHRs.map((ehr,i)=>{
          const isExp=exported===ehr.id; const isLoad=loading===ehr.id;
          return (
            <button key={i} onClick={()=>doExport(ehr)}
              style={{padding:"10px 6px",borderRadius:"var(--r-md)",border:"1.5px solid",textAlign:"center",cursor:"pointer",transition:"all .2s",
                borderColor:isExp?"var(--green-500)":isLoad?"var(--teal-400)":"var(--gray-200)",
                background:isExp?"var(--green-50)":isLoad?"var(--teal-50)":"var(--white)"}}>
              <div style={{fontSize:18,marginBottom:2}}>{ehr.emoji}</div>
              <div style={{fontSize:9,fontWeight:700,color:"var(--navy-700)",lineHeight:1.2}}>{ehr.name}</div>
              {isLoad&&<div style={{fontSize:8,color:"var(--teal-600)",marginTop:2}}>Sending…</div>}
              {isExp&&<div style={{fontSize:8,color:"var(--green-500)",marginTop:2}}>✓ Sent</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ DASHBOARD */
function ProviderDashboard({ onBack }: { onBack:()=>void }) {
  const [tab,setTab]=useState<DashTab>("today");
  const unread=TODAY_ALERTS.filter(a=>!a.read).length;
  return (
    <div style={{background:"var(--gray-50)",minHeight:"100vh",paddingBottom:68}}>
      <div style={{background:"var(--teal-700)",padding:"0 14px",height:58,display:"flex",alignItems:"center",gap:10,boxShadow:"var(--shadow-md)"}}>
        <button onClick={onBack} style={{width:34,height:34,borderRadius:9,background:"rgba(255,255,255,.18)",border:"none",display:"flex",alignItems:"center",justifyContent:"center",color:"white",cursor:"pointer"}}><X size={17}/></button>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:800,color:"white",lineHeight:1.1}}>Dr. Ramirez — Dashboard</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,.7)"}}>Primavera Family Medicine · Feb 18, 2025</div>
        </div>
        <div style={{position:"relative"}}>
          <button onClick={()=>setTab("alerts")} style={{width:34,height:34,borderRadius:17,background:"rgba(255,255,255,.18)",border:"none",display:"flex",alignItems:"center",justifyContent:"center",color:"white",cursor:"pointer"}}><Bell size={16}/></button>
          {unread>0&&<div style={{position:"absolute",top:-3,right:-3,width:16,height:16,borderRadius:8,background:"var(--red-500)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,color:"white",border:"1.5px solid var(--teal-700)"}}>{unread}</div>}
        </div>
        <div style={{width:34,height:34,borderRadius:17,background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:"white"}}>DR</div>
      </div>
      {tab==="today"&&<TodayTab/>}
      {tab==="analytics"&&<AnalyticsTab/>}
      {tab==="export"&&<ExportTab/>}
      {tab==="alerts"&&<AlertsTab/>}
      <div className="bottom-tab-bar">
        {([
          {t:"today" as DashTab,  i:<Home size={20}/>,    l:"Today"},
          {t:"analytics" as DashTab,i:<BarChart2 size={20}/>,l:"Analytics"},
          {t:"export" as DashTab, i:<Send size={20}/>,    l:"Export"},
          {t:"alerts" as DashTab, i:<Bell size={20}/>,    l:"Alerts",badge:unread},
        ] as Array<{t:DashTab;i:React.ReactNode;l:string;badge?:number}>).map((item)=>(
          <button key={item.t} className="tab-item" onClick={()=>setTab(item.t)}
            style={{color:tab===item.t?"var(--teal-700)":"var(--gray-400)",position:"relative"}}>
            {item.i}
            <span style={{fontSize:9,fontWeight:600}}>{item.l}</span>
            {item.badge&&item.badge>0&&<div style={{position:"absolute",top:7,right:"50%",marginRight:-14,width:15,height:15,borderRadius:8,background:"var(--red-500)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:800,color:"white"}}>{item.badge}</div>}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── TODAY TAB ──────────────────────────────── */
function TodayTab() {
  const today={visits:3,hccs:9,rev:21140,saved:"84 min"};
  return (
    <div style={{maxWidth:480,margin:"0 auto"}}>
      <div style={{padding:"14px 14px 0",display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
        {[{l:"Visits",v:String(today.visits),i:<Users size={17}/>,hi:false},
          {l:"HCCs Captured",v:String(today.hccs),i:<Activity size={17}/>,hi:false},
          {l:"Revenue",v:`$${today.rev.toLocaleString()}`,i:<TrendingUp size={17}/>,hi:true},
          {l:"Time Saved",v:today.saved,i:<Clock size={17}/>,hi:false}].map((k,i)=>(
          <div key={i} className={`stat-card fade-up delay-${i+1}${k.hi?" highlight":""}`}>
            <div style={{color:k.hi?"var(--teal-700)":"var(--gray-300)",marginBottom:7}}>{k.i}</div>
            <div style={{fontSize:"clamp(22px,5vw,28px)",fontWeight:800,lineHeight:1,color:k.hi?"var(--teal-700)":"var(--navy-700)"}}>{k.v}</div>
            <div style={{fontSize:10,color:"var(--gray-500)",marginTop:3}}>{k.l}</div>
          </div>
        ))}
      </div>
      <div style={{padding:"14px"}}>
        <div className="surface" style={{overflow:"hidden"}}>
          <div style={{padding:"12px 14px",borderBottom:"1px solid var(--gray-100)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <span style={{fontSize:14,fontWeight:700,color:"var(--navy-700)"}}>Today's Visits</span>
            <span style={{fontSize:11,color:"var(--gray-400)"}}>Wed, Feb 18</span>
          </div>
          {TODAY_VISITS.map((v,i)=>(
            <div key={i} style={{padding:"13px 14px",borderBottom:i<TODAY_VISITS.length-1?"1px solid var(--gray-100)":undefined,opacity:v.done?1:.65}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:v.done?10:0}}>
                <div style={{width:38,height:38,borderRadius:12,flexShrink:0,background:v.done?"var(--teal-100)":"var(--gray-100)",color:v.done?"var(--teal-700)":"var(--gray-400)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800}}>{v.init}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:700,color:v.done?"var(--navy-700)":"var(--gray-500)"}}>{v.pt}</div>
                  <div style={{fontSize:11,color:"var(--gray-400)",marginTop:1}}>{v.time}{v.dur!=="—"?` · ${v.dur}`:""} · {v.plan}</div>
                </div>
                <div className={`chip ${v.done?"chip-green":"chip-gray"}`} style={{fontSize:10}}>
                  {v.done?<><CheckCircle size={10}/> Done</>:"Upcoming"}
                </div>
              </div>
              {v.done&&(
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 10px",background:"var(--teal-50)",borderRadius:"var(--r-md)",border:"1px solid var(--teal-100)"}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}><Cpu size={12} color="var(--teal-700)"/><span style={{fontSize:12,fontWeight:700,color:"var(--teal-700)"}}>{v.hccs} HCC{v.hccs!==1?"s":""} captured</span></div>
                  <span style={{fontSize:14,fontWeight:800,color:"var(--gold-600)"}}>+${v.rev.toLocaleString()}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── ANALYTICS TAB ────────────────────────────── */
function AnalyticsTab() {
  const [period,setPeriod]=useState<Period>("L12M");
  const data=period==="MTD"?STATS_MTD:period==="YTD"?STATS_YTD:period==="L6M"?STATS_L6M:STATS_L12M;
  const prevRev=STATS_PREV_MTD.revenue;
  const pct=Math.round(((data.revenue-prevRev)/prevRev)*100);
  const maxRev=Math.max(...MONTHLY_DATA.map(m=>m.revenue));
  const showMonths=period==="MTD"?MONTHLY_DATA.slice(-1):period==="YTD"?MONTHLY_DATA.filter(m=>m.month.startsWith("2025")):period==="L6M"?MONTHLY_DATA.slice(-6):MONTHLY_DATA.slice(-12);
  return (
    <div style={{maxWidth:480,margin:"0 auto",padding:"14px"}}>
      {/* Period picker */}
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        {(["MTD","YTD","L6M","L12M"] as Period[]).map(p=>(
          <button key={p} onClick={()=>setPeriod(p)} style={{flex:1,padding:"9px 0",borderRadius:"var(--r-full)",fontWeight:700,fontSize:12,cursor:"pointer",border:"none",transition:"all .15s",background:period===p?"var(--teal-700)":"var(--white)",color:period===p?"white":"var(--gray-500)",boxShadow:period===p?"var(--shadow-md)":"none"}}>{p}</button>
        ))}
      </div>
      {/* KPI cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:14}}>
        {[{l:"Revenue Captured",v:`$${data.revenue.toLocaleString()}`,c:"var(--teal-700)",sub:`${pct>0?"+":""}${pct}% vs prior period`},
          {l:"HCC Codes",v:data.hccs.toLocaleString(),c:"var(--navy-700)",sub:`from ${data.visits} visits`},
          {l:"Hours Saved",v:`${Math.round(data.timeSaved/60)}h`,c:"var(--green-500)",sub:`${data.timeSaved} total minutes`},
          {l:"New Patients",v:data.newPts.toLocaleString(),c:"var(--amber-700)",sub:"with HCC gaps found"},
        ].map((k,i)=>(
          <div key={i} className="surface" style={{padding:"14px"}}>
            <div style={{fontSize:10,color:"var(--gray-500)",marginBottom:5}}>{k.l}</div>
            <div style={{fontSize:"clamp(20px,5vw,26px)",fontWeight:800,color:k.c,lineHeight:1,marginBottom:3}}>{k.v}</div>
            <div style={{fontSize:10,color:"var(--gray-400)"}}>{k.sub}</div>
          </div>
        ))}
      </div>
      {/* Revenue chart */}
      <div className="surface" style={{padding:"16px",marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <h3 style={{fontSize:14,fontWeight:700,color:"var(--navy-700)"}}>Monthly Revenue Trend</h3>
          <div className="chip chip-teal" style={{fontSize:10}}>Risk-Adj.</div>
        </div>
        <div style={{display:"flex",alignItems:"flex-end",gap:3,height:88}}>
          {showMonths.map((m,i)=>{
            const h=Math.max((m.revenue/maxRev)*100,4);
            const isCurrent=i===showMonths.length-1;
            return (
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                <div style={{width:"100%",borderRadius:"3px 3px 0 0",height:`${h}%`,
                  background:isCurrent?"var(--teal-700)":"var(--teal-100)",
                  border:`1px solid ${isCurrent?"var(--teal-500)":"var(--teal-200)"}`,transition:"height .4s"}}/>
              </div>
            );
          })}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
          {showMonths.map((m,i)=>(
            <span key={i} style={{flex:1,textAlign:"center",fontSize:8,color:i===showMonths.length-1?"var(--teal-700)":"var(--gray-400)",fontWeight:i===showMonths.length-1?800:400}}>
              {m.label.split(" ")[0]}
            </span>
          ))}
        </div>
      </div>
      {/* Top HCC codes */}
      <div className="surface" style={{padding:"16px",marginBottom:12}}>
        <h3 style={{fontSize:14,fontWeight:700,color:"var(--navy-700)",marginBottom:12}}>Top HCC Codes</h3>
        {TOP_HCC_CODES.slice(0,5).map((h,i)=>(
          <div key={i} style={{marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <div className="chip chip-teal" style={{fontSize:9}}>{h.code}</div>
                <span style={{fontSize:12,color:"var(--navy-700)",fontWeight:600}}>{h.name}</span>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:5}}>
                <span style={{fontSize:11,fontWeight:800,color:"var(--gold-600)"}}>${(h.revenue/1000).toFixed(0)}K</span>
                <span style={{fontSize:9,color:"var(--green-500)",fontWeight:600}}>{h.trend}</span>
              </div>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{width:`${h.pct}%`}}/></div>
          </div>
        ))}
      </div>
      {/* Provider leaderboard */}
      <div className="surface" style={{padding:"16px"}}>
        <h3 style={{fontSize:14,fontWeight:700,color:"var(--navy-700)",marginBottom:12}}>Provider Performance</h3>
        {PROVIDER_STATS.map((p,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,padding:"10px",background:i===0?"var(--teal-50)":"transparent",borderRadius:"var(--r-md)",border:i===0?"1px solid var(--teal-100)":"none"}}>
            <div style={{width:28,height:28,borderRadius:14,background:i===0?"var(--teal-700)":"var(--gray-200)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:i===0?"white":"var(--gray-600)",flexShrink:0}}>#{p.rank}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:700,color:"var(--navy-700)"}}>{p.name}</div>
              <div style={{fontSize:10,color:"var(--gray-500)"}}>{p.hccs} HCCs · {p.visits} visits</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:14,fontWeight:800,color:i===0?"var(--teal-700)":"var(--gold-600)"}}>${(p.revenue/1000).toFixed(0)}K</div>
              <div style={{fontSize:9,color:"var(--gray-400)"}}>{Math.round(p.timeSaved/60)}h saved</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── EXPORT TAB ──────────────────────────────── */
function ExportTab() {
  const [sel,setSel]=useState<string|null>(null);
  const [status,setStatus]=useState<Record<string,string>>({});
  const visit=DEMO_VISIT;

  const doExport=(ehr:typeof EHR_SYSTEMS[0])=>{
    setSel(ehr.id);setStatus(p=>({...p,[ehr.id]:"loading"}));
    setTimeout(()=>{
      if(ehr.id==="hl7v2"){
        const blob=new Blob([generateHL7v2(visit)],{type:"text/plain"});
        const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`${visit.id}_HL7v2.hl7`;a.click();
      } else if(ehr.id==="fhir"){
        const blob=new Blob([generateFHIRBundle(visit)],{type:"application/json"});
        const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`${visit.id}_FHIR_R4.json`;a.click();
      } else if(ehr.id==="clipboard"){
        navigator.clipboard.writeText(generateSOAPNote(visit));
      }
      setStatus(p=>({...p,[ehr.id]:"done"}));
      setTimeout(()=>setStatus(p=>({...p,[ehr.id]:""})),4000);
    },1400);
  };

  const selEHR=EHR_SYSTEMS.find(e=>e.id===sel);
  return (
    <div style={{maxWidth:480,margin:"0 auto",padding:"14px"}}>
      {/* Header card */}
      <div className="surface-tonal" style={{padding:"16px",marginBottom:14,borderRadius:"var(--r-xl)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
          <div style={{width:40,height:40,borderRadius:12,background:"var(--teal-700)",display:"flex",alignItems:"center",justifyContent:"center"}}><FileText size={20} color="white"/></div>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:"var(--navy-700)"}}>Chart Export Center</div>
            <div style={{fontSize:11,color:"var(--teal-600)"}}>HL7 FHIR R4 · HL7 v2.x · Direct API</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8}}>
          {[{l:"FHIR R4",c:"chip-teal"},{l:"HL7 v2.5.1",c:"chip-teal"},{l:"ICD-10-CM",c:"chip-teal"},{l:"HIPAA",c:"chip-green"}].map((b,i)=>(
            <div key={i} className={`chip ${b.c}`} style={{fontSize:10}}>{b.l}</div>
          ))}
        </div>
      </div>

      {/* Current visit info */}
      <div className="surface" style={{padding:"14px",marginBottom:14}}>
        <div style={{fontSize:11,color:"var(--gray-500)",marginBottom:8,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em"}}>Ready to Export</div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <span style={{fontSize:13,color:"var(--gray-600)"}}>Patient</span>
          <span style={{fontSize:13,fontWeight:700,color:"var(--navy-700)"}}>{visit.patient}</span>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <span style={{fontSize:13,color:"var(--gray-600)"}}>Visit ID</span>
          <span style={{fontSize:12,fontFamily:"monospace",color:"var(--gray-700)"}}>{visit.id}</span>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <span style={{fontSize:13,color:"var(--gray-600)"}}>HCC Codes</span>
          <div style={{display:"flex",gap:4,flexWrap:"wrap",justifyContent:"flex-end"}}>
            {visit.hccs.map((h,i)=><div key={i} className="chip chip-teal" style={{fontSize:9}}>{h.code}</div>)}
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <span style={{fontSize:13,color:"var(--gray-600)"}}>Revenue Captured</span>
          <span style={{fontSize:14,fontWeight:800,color:"var(--gold-600)"}}>${visit.hccs.reduce((s,h)=>s+h.revenue,0).toLocaleString()}</span>
        </div>
      </div>

      {/* EHR grid */}
      <div style={{fontSize:11,fontWeight:700,color:"var(--gray-500)",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>Select Destination</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:14}}>
        {EHR_SYSTEMS.map((ehr,i)=>{
          const st=status[ehr.id];
          return (
            <button key={i} onClick={()=>doExport(ehr)}
              style={{padding:"14px 12px",borderRadius:"var(--r-lg)",border:"1.5px solid",textAlign:"left",cursor:"pointer",transition:"all .2s",
                borderColor:st==="done"?"var(--green-500)":sel===ehr.id?"var(--teal-400)":"var(--gray-200)",
                background:st==="done"?"var(--green-50)":sel===ehr.id?"var(--teal-50)":"var(--white)"}}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:22}}>{ehr.emoji}</span>
                {st==="loading"&&<div style={{width:14,height:14,borderRadius:7,border:"2px solid var(--teal-400)",borderTopColor:"transparent",animation:"spin 0.8s linear infinite"}}/>}
                {st==="done"&&<CheckCircle size={14} color="var(--green-500)"/>}
              </div>
              <div style={{fontSize:11,fontWeight:700,color:"var(--navy-700)",lineHeight:1.2,marginBottom:2}}>{ehr.name}</div>
              <div style={{fontSize:9,color:st==="done"?"var(--green-500)":"var(--teal-600)",fontWeight:600}}>
                {st==="done"?"✓ Exported":st==="loading"?"Sending…":ehr.apiType}
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail panel for selected EHR */}
      {selEHR&&(
        <div className="surface" style={{padding:"16px",marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
            <span style={{fontSize:24}}>{selEHR.emoji}</span>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:"var(--navy-700)"}}>{selEHR.name}</div>
              <div style={{fontSize:11,color:"var(--teal-600)"}}>{selEHR.apiType}</div>
            </div>
          </div>
          <div style={{padding:"10px",background:"var(--gray-50)",borderRadius:"var(--r-md)",marginBottom:10}}>
            <div style={{fontSize:11,color:"var(--gray-500)",lineHeight:1.6}}>{selEHR.note}</div>
          </div>
          {selEHR.endpoint!=="local-file"&&selEHR.endpoint!=="clipboard"&&selEHR.endpoint!=="fhir-json"&&(
            <div style={{display:"flex",alignItems:"center",gap:6,padding:"8px 10px",background:"var(--teal-50)",borderRadius:"var(--r-sm)"}}>
              <ExternalLink size={11} color="var(--teal-700)"/>
              <span style={{fontSize:10,color:"var(--teal-700)",fontFamily:"monospace",wordBreak:"break-all"}}>{selEHR.endpoint}</span>
            </div>
          )}
          <div style={{marginTop:12,padding:"10px",background:"var(--amber-100)",borderRadius:"var(--r-md)",display:"flex",gap:8,alignItems:"flex-start"}}>
            <Info size={13} color="var(--amber-700)" style={{flexShrink:0,marginTop:1}}/>
            <p style={{fontSize:11,color:"var(--amber-700)",lineHeight:1.5}}>
              This demo generates a standards-compliant {selEHR.apiType} payload. In production, provide your EHR API credentials and the payload posts automatically after visit completion.
            </p>
          </div>
        </div>
      )}

      {/* Compliance badges */}
      <div className="surface" style={{padding:"14px"}}>
        <div style={{fontSize:12,fontWeight:700,color:"var(--navy-700)",marginBottom:10}}>Compliance & Standards</div>
        {[{e:"📋",t:"HL7 v2.5.1 ADT^A08",d:"MSH/PID/PV1/DG1/OBX/NTE segments for any HL7-capable EHR"},
          {e:"🔗",t:"FHIR R4 Bundle",d:"Patient, Encounter, Condition, Observation, DocumentReference resources"},
          {e:"🏥",t:"US Core Profile",d:"Follows HL7 US Core Implementation Guide v6.1"},
          {e:"🔐",t:"HIPAA Compliant",d:"End-to-end encrypted. No PHI stored beyond session."},
          {e:"📊",t:"ICD-10-CM + HCC",d:"CMS Risk Adjustment HCC model V24/V28 compatible"},
        ].map((b,i)=>(
          <div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:10}}>
            <span style={{fontSize:17,flexShrink:0,marginTop:1}}>{b.e}</span>
            <div>
              <div style={{fontSize:12,fontWeight:700,color:"var(--navy-700)"}}>{b.t}</div>
              <div style={{fontSize:11,color:"var(--gray-500)",lineHeight:1.4}}>{b.d}</div>
            </div>
          </div>
        ))}
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

/* ─── ALERTS TAB ──────────────────────────────── */
function AlertsTab() {
  const [alerts,setAlerts]=useState<AlertItem[]>(TODAY_ALERTS);
  const [digestPeriod,setDigestPeriod]=useState<"daily"|"weekly"|"monthly">("weekly");
  const [showDigest,setShowDigest]=useState(false);
  const [emailSent,setEmailSent]=useState(false);
  const markRead=(i:number)=>setAlerts(p=>p.map((a,j)=>j===i?{...a,read:true}:a));
  const markAllRead=()=>setAlerts(p=>p.map(a=>({...a,read:true})));
  const unread=alerts.filter(a=>!a.read).length;
  const pColor=(p:string)=>p==="high"?"var(--red-500)":p==="medium"?"var(--amber-500)":"var(--gray-300)";
  const digest=generateEmailDigest(digestPeriod);

  return (
    <div style={{maxWidth:480,margin:"0 auto",padding:"14px"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
        <div>
          <h2 style={{fontSize:16,fontWeight:800,color:"var(--navy-700)"}}>Alerts & Digest</h2>
          <p style={{fontSize:12,color:"var(--gray-500)"}}>{unread} unread · auto-sent daily 7 AM</p>
        </div>
        {unread>0&&<button onClick={markAllRead} className="btn btn-tonal btn-xs"><Check size={11}/> Mark all read</button>}
      </div>

      {/* Email digest composer */}
      <div className="surface" style={{padding:"16px",marginBottom:14}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
          <Mail size={15} color="var(--teal-700)"/>
          <span style={{fontSize:14,fontWeight:700,color:"var(--navy-700)"}}>Email Digest</span>
          <div className="chip chip-green" style={{fontSize:9,marginLeft:"auto"}}>Auto-scheduled</div>
        </div>
        <div style={{display:"flex",gap:6,marginBottom:12}}>
          {(["daily","weekly","monthly"] as const).map(p=>(
            <button key={p} onClick={()=>setDigestPeriod(p)} style={{flex:1,padding:"8px 0",borderRadius:"var(--r-full)",fontWeight:700,fontSize:11,cursor:"pointer",border:"none",background:digestPeriod===p?"var(--teal-700)":"var(--gray-100)",color:digestPeriod===p?"white":"var(--gray-500)"}}>
              {p.charAt(0).toUpperCase()+p.slice(1)}
            </button>
          ))}
        </div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={()=>setShowDigest(v=>!v)} className="btn btn-tonal btn-sm" style={{flex:1}}><FileText size={13}/> {showDigest?"Hide":"Preview"}</button>
          <button onClick={()=>{setEmailSent(true);setTimeout(()=>setEmailSent(false),3000);}} className="btn btn-filled btn-sm" style={{flex:1}}>
            {emailSent?<><Check size={13}/> Sent!</>:<><Send size={13}/> Send Now</>}
          </button>
        </div>
        {showDigest&&(
          <div style={{marginTop:12,padding:"12px",background:"var(--gray-50)",borderRadius:"var(--r-md)",border:"1px solid var(--gray-200)"}}>
            <pre style={{fontSize:10,lineHeight:1.6,color:"var(--gray-600)",fontFamily:"monospace",whiteSpace:"pre-wrap",margin:0}}>{digest}</pre>
          </div>
        )}
      </div>

      {/* Alert schedule reminder */}
      <div style={{padding:"12px 14px",background:"var(--teal-50)",borderRadius:"var(--r-xl)",border:"1px solid var(--teal-100)",marginBottom:14}}>
        <div style={{fontSize:12,fontWeight:700,color:"var(--teal-700)",marginBottom:4}}>📅 Auto-Alert Schedule</div>
        <div style={{display:"flex",flexDirection:"column",gap:4}}>
          {[{t:"Daily Digest",d:"Every weekday at 7:00 AM — visit summary + revenue"},
            {t:"HCC Gap Alerts",d:"Real-time — when patient has undocumented HCC"},
            {t:"Weekly Report",d:"Mondays at 8:00 AM — full analytics + trends"},
            {t:"Monthly Report",d:"1st of month — MTD/L6M/L12M comparison"},
          ].map((r,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{fontWeight:600,color:"var(--teal-800)"}}>{r.t}</span>
              <span style={{color:"var(--teal-600)"}}>{r.d}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div style={{fontSize:11,fontWeight:700,color:"var(--gray-500)",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>Activity Feed</div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {alerts.map((a,i)=>(
          <div key={i} onClick={()=>markRead(i)}
            style={{padding:"14px",borderRadius:"var(--r-xl)",background:"var(--white)",
              border:`1.5px solid ${a.read?"var(--gray-200)":"var(--teal-200)"}`,
              boxShadow:a.read?"none":"var(--shadow-sm)",cursor:"pointer",transition:"all .2s",
              opacity:a.read?.75:1}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
              <div style={{width:36,height:36,borderRadius:12,flexShrink:0,
                background:a.read?"var(--gray-100)":"var(--teal-50)",
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>
                {a.icon}
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:3}}>
                  <span style={{fontSize:13,fontWeight:700,color:"var(--navy-700)",lineHeight:1.2}}>{a.title}</span>
                  {!a.read&&<div style={{width:7,height:7,borderRadius:4,background:"var(--teal-500)",flexShrink:0,marginTop:4}}/>}
                </div>
                <p style={{fontSize:12,color:"var(--gray-500)",lineHeight:1.5,marginBottom:5}}>{a.body}</p>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <div style={{width:6,height:6,borderRadius:3,background:pColor(a.priority),flexShrink:0}}/>
                  <span style={{fontSize:10,color:"var(--gray-400)"}}>{a.priority} priority · {a.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ APP ROOT */
export default function App() {
  const [view,setView]=useState<View>("landing");
  const [confirmed,setConfirmed]=useState<number[]>([]);
  return (
    <>
      {view==="landing"&&<Landing onDemo={()=>setView("scribe")} onDash={()=>setView("dashboard")}/>}
      {view==="scribe"&&<ScribeView onComplete={idxs=>{setConfirmed(idxs);setView("summary");}}/>}
      {view==="summary"&&<VisitSummary confirmedIdxs={confirmed} onDone={()=>setView("dashboard")}/>}
      {view==="dashboard"&&<ProviderDashboard onBack={()=>setView("landing")}/>}
    </>
  );
}
