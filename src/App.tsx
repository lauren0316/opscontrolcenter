import React from "react";
const { useState, useMemo } = React;

var DOT = " \u00B7 ";

var T={
  brand:"#6B4EFF",brandDark:"#5438DC",brandDeep:"#3D22B3",brandLight:"#8B74FF",
  brandBg:"#F3F0FF",brandBg2:"#EDE8FF",
  green:"#22C55E",greenDark:"#16A34A",greenBg:"#ECFDF5",greenBorder:"#BBF7D0",
  amber:"#F59E0B",amberDark:"#D97706",amberBg:"#FFFBEB",amberBorder:"#FDE68A",
  red:"#EF4444",redBg:"#FEF2F2",redBorder:"#FECACA",
  blue:"#3B82F6",blueBg:"#EFF6FF",blueBorder:"#BFDBFE",
  text:"#1A1A2E",textSec:"#64748B",textTer:"#94A3B8",
  bg:"#FFFFFF",bgSoft:"#FAFAFD",border:"#E8E4F0",borderLight:"#F1EEF8",
  grad:"linear-gradient(135deg,#6B4EFF 0%,#3D22B3 100%)"
};

var ACCT_STEPS={
  "NFI":[
    {id:1,title:"Vetting Call",short:"Vetting",internal:true},
    {id:2,title:"Download App",short:"App",internal:false},
    {id:3,title:"W2 Onboarding",short:"W2",internal:false},
    {id:4,title:"Drug Test",short:"Drug Test",internal:false},
    {id:5,title:"Final Docs",short:"Docs",internal:false},
    {id:6,title:"Ready Pool",short:"Ready Pool",internal:true},
    {id:7,title:"Spot Open",short:"Spot Open",internal:true},
    {id:8,title:"Start Confirmed",short:"Confirmed",internal:true},
    {id:9,title:"First Shift",short:"1st Shift",internal:false}
  ],
  "Winland Foods":[
    {id:1,title:"Vetting Call",short:"Vetting",internal:true},
    {id:2,title:"Download App",short:"App",internal:false},
    {id:3,title:"W2 Onboarding",short:"W2",internal:false},
    {id:4,title:"Quest Drug Test",short:"Quest",internal:false},
    {id:5,title:"Saliva Drug Test",short:"Saliva",internal:false},
    {id:6,title:"Orientation Video & Quiz",short:"Video Quiz",internal:false},
    {id:7,title:"In-Person Orientation",short:"Orientation",internal:false},
    {id:8,title:"First Shift",short:"1st Shift",internal:false}
  ],
  "Hope's Cookies":[
    {id:1,title:"Vetting Call",short:"Vetting",internal:true},
    {id:2,title:"Download App",short:"App",internal:false},
    {id:3,title:"W2 Onboarding",short:"W2",internal:false},
    {id:4,title:"Drug Test",short:"Drug Test",internal:false},
    {id:5,title:"Final Docs",short:"Docs",internal:false},
    {id:6,title:"Ready Pool",short:"Ready Pool",internal:true},
    {id:7,title:"Spot Open",short:"Spot Open",internal:true},
    {id:8,title:"Start Confirmed",short:"Confirmed",internal:true},
    {id:9,title:"First Shift",short:"1st Shift",internal:false}
  ]
};

function stepsFor(acct){return ACCT_STEPS[acct]||ACCT_STEPS["NFI"]}

var ACCT_ROLES={"NFI":["Material Handler","Forklift Operator"],"Winland Foods":["Packaging Associate"],"Hope's Cookies":["Material Handler"]};
var ACCT_LOCS={"NFI":["Joliet, IL","Groveport, OH","Elwood, IL"],"Winland Foods":["Medina, NY"],"Hope's Cookies":["King of Prussia, PA"]};
var ACCOUNTS=["NFI","Winland Foods","Hope's Cookies"];
var ALL_LOCS=["Joliet, IL","Groveport, OH","Elwood, IL","Medina, NY","King of Prussia, PA"];
var SHIFTS_LIST=["1st Shift","2nd Shift","3rd Shift"];
var ALL_ROLES=["Material Handler","Forklift Operator","Packaging Associate"];
var BLOCKERS=["None","Missing ID","Drug Test Failed","No Show to Lab","Docs Incomplete","Awaiting BGC","Unresponsive","Other"];

function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function rndEl(a){return a[rnd(0,a.length-1)]}
function pad(n){return n<10?"0"+n:""+n}
function ds(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function fmtD(s){if(!s)return"--";try{return new Date(s+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})}catch(e){return s}}
function fmtDL(s){if(!s)return"--";try{return new Date(s+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}catch(e){return s}}
function dAgo(s){if(!s)return null;try{return Math.floor((new Date()-new Date(s+"T00:00:00"))/864e5)}catch(e){return null}}

var FN=["Sofia","Marcus","Lisa","Deshawn","Angela","James","Maria","Carlos","Keisha","Tyler","Priya","Andre","Jessica","Omar","Destiny","David","Aaliyah","Miguel","Tanya","Brandon","Yuki","Robert","Samantha","Luis","Brianna","Ahmad","Crystal","Jerome","Natasha","Elijah","Rosa","Terrence","Jasmine","Viktor","Alicia","DeMarcus","Gabriela","Isaiah","Monica","Rashid"];
var LNS=["Martinez","Johnson","Chen","Williams","Rivera","Okafor","Patel","Rodriguez","Thompson","Kim","Davis","Garcia","Wilson","Brown","Lee","Jackson","White","Harris","Clark","Lewis","Walker","Hall","Young","Allen","King","Wright","Lopez","Hill","Scott","Adams"];

function genW(n){
  var now=new Date(),w=[];
  for(var i=0;i<n;i++){
    var fn=rndEl(FN),ln=rndEl(LNS);
    var ac=rndEl(["NFI","NFI","NFI","Winland Foods","Hope's Cookies"]);
    var steps=stepsFor(ac),tot=steps.length;
    var lo=rndEl(ACCT_LOCS[ac]),ro=rndEl(ACCT_ROLES[ac]);
    var sh=rndEl(["1st Shift","2nd Shift","3rd Shift",""]);
    var st=rnd(1,tot),bl=st<tot&&Math.random()<0.2?rndEl(BLOCKERS.slice(1)):"None";
    var ow=rndEl(["Sarah K.","Mike R.","Priya T.","Jordan L.",""]);
    var ph="("+rnd(200,999)+") "+rnd(200,999)+"-"+rnd(1e3,9999);
    var aid="TRB-"+rnd(1e4,99999),src=rndEl(["Indeed","Indeed","Indeed","Referral","Walk-in","Facebook"]);
    var ad=new Date(now.getTime()-rnd(5,60)*864e5),sc={},ld=ad;
    for(var s=1;s<st;s++){ld=new Date(ld.getTime()+rnd(1,4)*864e5);sc[s]=ds(ld)}
    if(st===tot&&Math.random()>0.4)sc[tot]=ds(new Date(ld.getTime()+rnd(1,3)*864e5));
    var sd=st>=tot-1?ds(new Date(now.getTime()+rnd(1,14)*864e5)):"";
    var co={bgc:st>=4?(Math.random()>0.1?"cleared":"pending"):"",drugTest:st>=5?(Math.random()>0.05?"passed":"failed"):st===4?"pending":"",eVerify:st>=5?"complete":"",w2:st>=4?"complete":st===3?"in_progress":"",i9:st>=4?"complete":st===3?"pending":"",confidentiality:st>=Math.ceil(tot*0.65)?"true":"",codeOfConduct:st>=Math.ceil(tot*0.65)?"true":""};
    w.push({id:i,firstName:fn,lastName:ln,phone:ph,appId:aid,account:ac,location:lo,role:ro,shift:sh,currentStep:st,totalSteps:tot,stepsCompleted:sc,startDate:sd,blocker:bl,owner:ow,source:src,appliedDate:ds(ad),compliance:co,notes:"",actionLog:[],waived:{}});
  }
  return w;
}

function genSpend(days){
  var d=[],now=new Date();
  ACCOUNTS.forEach(function(ac){(ACCT_LOCS[ac]||[]).forEach(function(lo){(ACCT_ROLES[ac]||[]).forEach(function(ro){
    for(var i=days-1;i>=0;i--){
      var dt=new Date(now.getTime()-i*864e5);
      var base=ac==="NFI"?rnd(40,180):ac==="Winland Foods"?rnd(20,90):rnd(10,50);
      var spend=base,apps=Math.round(spend*(0.3+Math.random()*0.4));
      var vet=Math.round(apps*(0.5+Math.random()*0.25)),adl=Math.round(vet*(0.7+Math.random()*0.2));
      var w2v=Math.round(adl*(0.6+Math.random()*0.2)),drug=Math.round(w2v*(0.7+Math.random()*0.2));
      var docs=Math.round(drug*(0.8+Math.random()*0.15)),rdy=Math.round(docs*(0.75+Math.random()*0.2));
      var fs=Math.round(rdy*(0.6+Math.random()*0.3));
      d.push({date:ds(dt),account:ac,location:lo,role:ro,spend:spend,applications:apps,vetting:vet,appDownload:adl,w2:w2v,drugTest:drug,finalDocs:docs,readyPool:rdy,firstShift:fs,cpa:apps>0?+(spend/apps).toFixed(2):0});
    }
  })})});
  return d;
}

function Badge({children,color,bg,border}){return <span style={{display:"inline-flex",alignItems:"center",gap:4,background:bg||T.brandBg,color:color||T.brand,fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20,border:border?"1px solid "+border:"none",whiteSpace:"nowrap"}}>{children}</span>}
function Btn({children,onClick,variant,small,disabled,style}){var p=variant==="primary",g=variant==="ghost";return <button onClick={onClick} disabled={disabled} style={{padding:small?"5px 12px":"8px 16px",background:p?T.grad:g?"transparent":T.bgSoft,color:p?"#fff":g?T.brand:T.text,border:g?"1px solid "+T.border:p?"none":"1px solid "+T.border,borderRadius:20,fontSize:small?12:13,fontWeight:700,cursor:disabled?"not-allowed":"pointer",opacity:disabled?0.5:1,...(style||{})}}>{children}</button>}
function Tabs({tabs,active,onChange}){return <div style={{display:"flex",gap:2,background:T.brandBg,borderRadius:12,padding:3}}>{tabs.map(function(t){var a=t.id===active;return <button key={t.id} onClick={function(){onChange(t.id)}} style={{padding:"9px 18px",background:a?T.bg:"transparent",color:a?T.brand:T.textSec,border:"none",borderRadius:10,fontSize:13,fontWeight:a?800:600,cursor:"pointer",boxShadow:a?"0 1px 6px rgba(107,78,255,0.1)":"none"}}>{t.label}{t.count!=null&&<span style={{marginLeft:6,background:a?T.brandBg:T.borderLight,color:a?T.brand:T.textTer,fontSize:11,fontWeight:700,padding:"1px 7px",borderRadius:10}}>{t.count}</span>}</button>})}</div>}
function Sel({value,onChange,options,placeholder,style}){var none=value==="_all";return <select value={value} onChange={function(e){onChange(e.target.value)}} style={{padding:"8px 14px",borderRadius:10,border:"1.5px solid "+T.border,background:T.bg,color:none?T.textTer:T.text,fontSize:13,fontWeight:600,cursor:"pointer",outline:"none",...(style||{})}}><option value="_all">{placeholder||"All"}</option>{options.map(function(o){var v=o.value!=null?o.value:o,l=o.label||o;return <option key={v} value={v}>{l}</option>})}</select>}
function Metric({label,value,sub,color,trend}){return <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,padding:"20px 22px"}}><div style={{color:T.textSec,fontSize:12,fontWeight:600,marginBottom:8}}>{label}</div><div style={{fontSize:30,fontWeight:900,color:color||T.text,lineHeight:1.1}}>{value}</div>{sub&&<div style={{fontSize:12,color:T.textSec,marginTop:6,fontWeight:600}}>{sub}</div>}{trend!=null&&<div style={{fontSize:12,fontWeight:700,color:trend>=0?T.green:T.red,marginTop:4}}>{trend>=0?"Up":"Down"} {Math.abs(trend)}% vs last week</div>}</div>}
function MiniBar({value,max,color,height}){var p=max>0?Math.min(100,(value/max)*100):0;return <div style={{height:height||6,background:T.brandBg,borderRadius:4,overflow:"hidden",width:"100%"}}><div style={{height:"100%",width:p+"%",background:color||T.brand,borderRadius:4}}/></div>}
function Spark({data,w,h,color}){if(!data||data.length<2)return null;var mn=Math.min.apply(null,data),mx=Math.max.apply(null,data),r=mx-mn||1;w=w||120;h=h||32;var pts=data.map(function(v,i){return(i/(data.length-1))*w+","+(h-((v-mn)/r)*(h-4)-2)}).join(" ");return <svg width={w} height={h} style={{display:"block"}}><polyline points={pts} fill="none" stroke={color||T.brand} strokeWidth="2" strokeLinejoin="round"/></svg>}
function Dot({status}){var c=status==="good"?T.green:status==="warn"?T.amber:status==="bad"?T.red:T.textTer;return <div style={{width:8,height:8,borderRadius:"50%",background:c,flexShrink:0}}/>}

function FunnelChart({data}){
  var mx=Math.max.apply(null,data.map(function(d){return d.count}).concat([1]));
  var maxH=110;
  return <div style={{display:"grid",gridTemplateColumns:"repeat("+data.length+", 1fr)",gap:6,padding:"0 4px"}}>
    {data.map(function(d,i){
      var h=Math.max(10,Math.round((d.count/mx)*maxH));
      var gap=maxH-h;
      var pct=i>0&&data[i-1].count>0?Math.round((d.count/data[i-1].count)*100):null;
      return <div key={i} style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{fontSize:14,fontWeight:900,color:d.color||T.brand,height:20,display:"flex",alignItems:"center",justifyContent:"center"}}>{d.count}</div>
        <div style={{height:20,display:"flex",alignItems:"center",justifyContent:"center"}}>{pct!=null?<div style={{fontSize:10,fontWeight:700,padding:"1px 5px",borderRadius:6,background:pct>=70?T.greenBg:pct>=40?T.amberBg:T.redBg,color:pct>=70?T.green:pct>=40?T.amber:T.red,whiteSpace:"nowrap"}}>{pct}%</div>:<div/>}</div>
        <div style={{height:gap,flexShrink:0}}/>
        <div style={{width:"60%",height:h,background:d.color||T.brand,borderRadius:"5px 5px 0 0",opacity:0.85}}/>
        <div style={{borderTop:"1px solid "+T.border,width:"100%"}}/>
        <div style={{fontSize:10,fontWeight:700,color:T.textSec,textAlign:"center",lineHeight:1.3,paddingTop:6}}>{d.label}</div>
      </div>;
    })}
  </div>;
}

function WorkerTimeline({worker}){
  var steps=stepsFor(worker.account);
  return <div style={{display:"flex",flexDirection:"column"}}>
    {steps.map(function(s,i){
      var done=s.id<worker.currentStep||!!worker.stepsCompleted[s.id];
      var active=s.id===worker.currentStep&&!worker.stepsCompleted[s.id];
      var waived=!!worker.waived[s.id];
      var ck=String.fromCharCode(10003);
      return <div key={s.id} style={{display:"flex",gap:12,alignItems:"flex-start"}}>
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:28,flexShrink:0}}>
          <div style={{width:22,height:22,borderRadius:"50%",background:waived?T.amber:done?T.green:active?T.brand:T.bgSoft,border:"2px solid "+(waived?T.amberDark:done?T.greenDark:active?T.brandDark:T.border),display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#fff",fontWeight:800}}>{waived?"W":done?ck:""}</div>
          {i<steps.length-1&&<div style={{width:2,height:28,background:done?T.green:T.border}}/>}
        </div>
        <div style={{flex:1,paddingBottom:i<steps.length-1?8:0}}>
          <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
            <span style={{fontSize:13,fontWeight:700,color:active?T.brand:done||waived?T.text:T.textTer}}>{s.title}</span>
            {s.internal&&<Badge color={T.blue} bg={T.blueBg} border={T.blueBorder}>Internal</Badge>}
            {waived&&<Badge color={T.amber} bg={T.amberBg} border={T.amberBorder}>Waived</Badge>}
          </div>
          <div style={{fontSize:11,color:T.textTer,marginTop:1}}>
            {worker.stepsCompleted[s.id]?"Completed "+fmtD(worker.stepsCompleted[s.id]):active?"In progress":waived?"Waived":"Pending"}
          </div>
        </div>
      </div>;
    })}
  </div>;
}

function WorkerDetail({worker,onClose,onUpdate}){
  var _t=useState("timeline"),tab=_t[0],setTab=_t[1];
  var _r=useState(""),reason=_r[0],setReason=_r[1];
  var _ws=useState(null),waiveStep=_ws[0],setWaiveStep=_ws[1];
  var _n=useState(null),notif=_n[0],setNotif=_n[1];
  var steps=stepsFor(worker.account),tot=steps.length;

  function markDone(sid){onUpdate({...worker,stepsCompleted:{...worker.stepsCompleted,[sid]:ds(new Date())},currentStep:Math.max(worker.currentStep,sid+1),actionLog:[...worker.actionLog,{ts:new Date().toISOString(),action:"Marked Step "+sid+" complete",by:"Ops"}]})}
  function doWaive(){if(!reason.trim()||!waiveStep)return;onUpdate({...worker,waived:{...worker.waived,[waiveStep]:reason},currentStep:Math.max(worker.currentStep,waiveStep+1),actionLog:[...worker.actionLog,{ts:new Date().toISOString(),action:"Waived Step "+waiveStep+": "+reason,by:"Ops"}]});setWaiveStep(null);setReason("")}
  function sendN(type){onUpdate({...worker,actionLog:[...worker.actionLog,{ts:new Date().toISOString(),action:"Sent "+type,by:"Ops"}]});setNotif(type);setTimeout(function(){setNotif(null)},2e3)}
  function setBlocker(b){onUpdate({...worker,blocker:b,actionLog:[...worker.actionLog,{ts:new Date().toISOString(),action:"Blocker: "+b,by:"Ops"}]})}

  var allDone=worker.currentStep>=tot&&worker.stepsCompleted[tot];
  var curStep=steps[worker.currentStep-1];
  var dSince=dAgo(worker.appliedDate);

  return <div style={{position:"fixed",inset:0,zIndex:100,display:"flex",justifyContent:"flex-end"}}>
    <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(26,26,46,0.4)",backdropFilter:"blur(4px)"}}/>
    <div style={{position:"relative",width:"min(580px,95vw)",height:"100vh",background:T.bg,borderLeft:"1px solid "+T.border,overflowY:"auto",boxShadow:"-8px 0 40px rgba(107,78,255,0.15)"}}>
      <div style={{position:"sticky",top:0,zIndex:5,background:T.bg,borderBottom:"1px solid "+T.border,padding:"16px 20px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <h2 style={{margin:0,fontSize:20,fontWeight:900,color:T.text}}>{worker.firstName} {worker.lastName}</h2>
              <Badge>{worker.role}</Badge>
              {allDone&&<Badge color={T.green} bg={T.greenBg} border={T.greenBorder}>Shift Ready</Badge>}
              {worker.blocker!=="None"&&<Badge color={T.red} bg={T.redBg} border={T.redBorder}>{worker.blocker}</Badge>}
            </div>
            <div style={{fontSize:12,color:T.textSec,marginTop:4}}>{worker.appId}{DOT}{worker.phone}{DOT}{worker.account}{DOT}{worker.location}</div>
            <div style={{fontSize:12,color:T.textTer,marginTop:2}}>Applied {fmtDL(worker.appliedDate)} ({dSince}d ago){DOT}Source: {worker.source}{DOT}Owner: {worker.owner||"Unassigned"}</div>
          </div>
          <button onClick={onClose} style={{background:T.bgSoft,border:"1px solid "+T.border,borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:T.textSec,cursor:"pointer",flexShrink:0}}>x</button>
        </div>
        <div style={{display:"flex",gap:6,marginTop:12,flexWrap:"wrap"}}>
          <Btn small variant="ghost" onClick={function(){sendN("Hotsite Link")}}>Send Hotsite</Btn>
          <Btn small variant="ghost" onClick={function(){sendN("SMS Reminder")}}>SMS Reminder</Btn>
          <Btn small variant="ghost" onClick={function(){sendN("Push Notification")}}>Push Notif</Btn>
          <Btn small variant="ghost" onClick={function(){sendN("Email")}}>Email</Btn>
        </div>
        {notif&&<div style={{marginTop:8,background:T.greenBg,border:"1px solid "+T.greenBorder,borderRadius:10,padding:"6px 12px",fontSize:12,color:T.green,fontWeight:700}}>{notif} sent successfully</div>}
      </div>
      <div style={{padding:"16px 20px"}}>
        <Tabs tabs={[{id:"timeline",label:"Timeline"},{id:"actions",label:"Actions"},{id:"log",label:"Log"}]} active={tab} onChange={setTab}/>
        {tab==="timeline"&&<div style={{marginTop:16}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
            <div style={{background:T.brandBg,borderRadius:12,padding:"12px 14px",textAlign:"center"}}><div style={{fontSize:10,fontWeight:700,color:T.brand,textTransform:"uppercase",letterSpacing:0.5}}>Current Step</div><div style={{fontSize:15,fontWeight:900,color:T.brand,marginTop:4}}>{curStep?curStep.title:"Done"}</div></div>
            <div style={{background:T.bgSoft,borderRadius:12,padding:"12px 14px",textAlign:"center",border:"1px solid "+T.border}}><div style={{fontSize:10,fontWeight:700,color:T.textTer,textTransform:"uppercase",letterSpacing:0.5}}>Days in Funnel</div><div style={{fontSize:16,fontWeight:900,color:T.text,marginTop:4}}>{dSince||0}</div></div>
            <div style={{background:worker.blocker!=="None"?T.redBg:T.greenBg,borderRadius:12,padding:"12px 14px",textAlign:"center",border:"1px solid "+(worker.blocker!=="None"?T.redBorder:T.greenBorder)}}><div style={{fontSize:10,fontWeight:700,color:worker.blocker!=="None"?T.red:T.green,textTransform:"uppercase",letterSpacing:0.5}}>Status</div><div style={{fontSize:16,fontWeight:900,color:worker.blocker!=="None"?T.red:T.green,marginTop:4}}>{worker.blocker!=="None"?"Blocked":"On Track"}</div></div>
          </div>
          <div style={{fontSize:11,color:T.textTer,marginBottom:10,fontWeight:600}}>{worker.account} process{DOT}{tot} steps</div>
          <WorkerTimeline worker={worker}/>
          {worker.startDate&&<div style={{marginTop:16,background:T.greenBg,border:"1px solid "+T.greenBorder,borderRadius:12,padding:"12px 16px"}}><span style={{fontWeight:700,color:T.green}}>Start Date:</span> <span style={{color:T.text,fontWeight:600}}>{fmtDL(worker.startDate)}</span></div>}
          <div style={{marginTop:16}}>
            <div style={{fontSize:13,fontWeight:800,color:T.text,marginBottom:10}}>Compliance</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {[{k:"bgc",l:"Background Check"},{k:"drugTest",l:"Drug Test"},{k:"eVerify",l:"E-Verify"},{k:"w2",l:"W2"},{k:"i9",l:"I-9"},{k:"confidentiality",l:"Confidentiality"},{k:"codeOfConduct",l:"Code of Conduct"}].map(function(it){
                var v=worker.compliance[it.k],ok=v==="complete"||v==="passed"||v==="cleared"||v==="true",pend=v==="pending"||v==="in_progress",fail=v==="failed";
                return <div key={it.k} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",borderRadius:10,background:ok?T.greenBg:fail?T.redBg:pend?T.amberBg:T.bgSoft,border:"1px solid "+(ok?T.greenBorder:fail?T.redBorder:pend?T.amberBorder:T.border)}}><Dot status={ok?"good":fail?"bad":pend?"warn":""}/><span style={{fontSize:12,fontWeight:600,color:T.text}}>{it.l}</span></div>;
              })}
            </div>
          </div>
        </div>}
        {tab==="actions"&&<div style={{marginTop:16,display:"flex",flexDirection:"column",gap:12}}>
          <div style={{background:T.bgSoft,borderRadius:14,padding:16,border:"1px solid "+T.border}}>
            <div style={{fontSize:13,fontWeight:800,color:T.text,marginBottom:10}}>Mark Steps Complete</div>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {steps.map(function(s){var done=s.id<worker.currentStep||!!worker.stepsCompleted[s.id],wv=!!worker.waived[s.id],can=s.id===worker.currentStep&&!done&&!wv;
                return <div key={s.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 12px",borderRadius:10,background:T.bg,border:"1px solid "+T.borderLight}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}><Dot status={done?"good":wv?"warn":""}/><span style={{fontSize:13,fontWeight:600,color:done||wv?T.textTer:T.text}}>{s.title}{done?" - Done":wv?" - Waived":""}</span></div>
                  {can&&<Btn small variant="primary" onClick={function(){markDone(s.id)}}>Mark Done</Btn>}
                </div>;
              })}
            </div>
          </div>
          <div style={{background:T.bgSoft,borderRadius:14,padding:16,border:"1px solid "+T.border}}>
            <div style={{fontSize:13,fontWeight:800,color:T.text,marginBottom:10}}>Waive a Step</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:8}}>
              {steps.filter(function(s){return s.id>=worker.currentStep&&!worker.stepsCompleted[s.id]&&!worker.waived[s.id]}).map(function(s){
                return <Btn key={s.id} small variant={waiveStep===s.id?"primary":"ghost"} onClick={function(){setWaiveStep(waiveStep===s.id?null:s.id)}}>{s.short}</Btn>;
              })}
            </div>
            {waiveStep&&<div style={{background:T.amberBg,border:"1px solid "+T.amberBorder,borderRadius:12,padding:12}}>
              <div style={{fontSize:12,fontWeight:700,color:T.amberDark,marginBottom:6}}>Waiving Step {waiveStep}: {steps[waiveStep-1].title}</div>
              <input value={reason} onChange={function(e){setReason(e.target.value)}} placeholder="Reason for waiver (required)" style={{width:"100%",padding:"8px 10px",border:"1.5px solid "+T.amberBorder,borderRadius:10,fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:8}}/>
              <div style={{display:"flex",gap:8}}><Btn small variant="primary" onClick={doWaive} disabled={!reason.trim()}>Confirm Waiver</Btn><Btn small onClick={function(){setWaiveStep(null);setReason("")}}>Cancel</Btn></div>
            </div>}
          </div>
          <div style={{background:T.bgSoft,borderRadius:14,padding:16,border:"1px solid "+T.border}}>
            <div style={{fontSize:13,fontWeight:800,color:T.text,marginBottom:10}}>Update Blocker</div>
            <Sel value={worker.blocker==="_all"?"_all":worker.blocker} onChange={setBlocker} placeholder="Select blocker..." options={BLOCKERS.map(function(b){return{value:b,label:b}})} style={{width:"100%"}}/>
          </div>
        </div>}
        {tab==="log"&&<div style={{marginTop:16}}>
          {worker.actionLog.length===0&&<div style={{color:T.textTer,fontSize:13,padding:24,textAlign:"center",background:T.bgSoft,borderRadius:12}}>No activity logged yet</div>}
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {worker.actionLog.slice().reverse().map(function(l,i){return <div key={i} style={{padding:"10px 14px",background:T.bgSoft,borderRadius:10,border:"1px solid "+T.borderLight}}>
              <div style={{fontSize:12,fontWeight:700,color:T.text}}>{l.action}</div>
              <div style={{fontSize:11,color:T.textTer,marginTop:2}}>{new Date(l.ts).toLocaleString()}{DOT}{l.by}</div>
            </div>})}
          </div>
        </div>}
      </div>
    </div>
  </div>;
}

function PipelineView({workers,onSelect,acctFilter}){
  var isSingle=acctFilter!=="_all";
  var steps=isSingle?stepsFor(acctFilter):null;
  var fD;
  if(isSingle){
    var tot=steps.length;
    fD=steps.map(function(s){
      var c=s.id===tot?workers.filter(function(w){return w.currentStep>=tot&&w.stepsCompleted[tot]}).length:workers.filter(function(w){return w.currentStep===s.id}).length;
      return{label:s.short,count:c,color:s.id===tot?T.green:s.id>=Math.ceil(tot*0.65)?T.blue:T.brand};
    });
  } else {
    var buckets=[
      {label:"Vetting",filter:function(w){return w.currentStep===1}},
      {label:"App",filter:function(w){return w.currentStep===2}},
      {label:"W2",filter:function(w){return w.currentStep===3}},
      {label:"Screening",filter:function(w){return w.currentStep===4||w.currentStep===5}},
      {label:"Pre-Start",filter:function(w){var t=w.totalSteps;return w.currentStep>=6&&w.currentStep<t&&!(w.currentStep>=t&&w.stepsCompleted[t])}},
      {label:"1st Shift",filter:function(w){var t=w.totalSteps;return w.currentStep>=t&&!!w.stepsCompleted[t]}}
    ];
    fD=buckets.map(function(b,i){return{label:b.label,count:workers.filter(b.filter).length,color:i===buckets.length-1?T.green:i>=4?T.blue:T.brand}});
  }
  var blocked=workers.filter(function(w){return w.blocker!=="None"});
  var stale=workers.filter(function(w){
    var last=null;for(var i=w.currentStep-1;i>=1;i--){if(w.stepsCompleted[i]){last=w.stepsCompleted[i];break}}
    if(!last)last=w.appliedDate;return dAgo(last)>5&&w.currentStep<w.totalSteps;
  });
  var convData;
  if(isSingle){
    convData=steps.map(function(s){
      var c=s.id===1?workers.length:workers.filter(function(w){return w.currentStep>=s.id}).length;
      var prev=s.id===1?workers.length:workers.filter(function(w){return w.currentStep>=s.id-1}).length;
      return{label:s.short,reached:c,rate:prev>0?Math.round((c/prev)*100):0,isFirst:s.id===1};
    });
  } else {
    var labels=["Applied","Vetting","App","W2","Screening","Pre-Start","1st Shift"];
    var prev=workers.length;
    convData=labels.map(function(l,i){
      var c;
      if(i===0)c=workers.length;
      else if(i<6)c=workers.filter(function(w){return w.currentStep>=i}).length;
      else c=workers.filter(function(w){return w.currentStep>=w.totalSteps&&!!w.stepsCompleted[w.totalSteps]}).length;
      var rate=prev>0?Math.round((c/prev)*100):0;
      var obj={label:l,reached:c,rate:rate,isFirst:i===0};
      prev=c;
      return obj;
    });
  }
  var dropoffs=convData.filter(function(d){return!d.isFirst}).sort(function(a,b){return a.rate-b.rate}).slice(0,3);

  return <div style={{display:"flex",flexDirection:"column",gap:16}}>
    <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,padding:"22px 24px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <div style={{fontSize:15,fontWeight:800,color:T.text}}>Pipeline Funnel</div>
        {isSingle&&<Badge>{acctFilter}{DOT}{steps.length} steps</Badge>}
        {!isSingle&&<Badge color={T.textSec} bg={T.bgSoft}>All accounts (grouped)</Badge>}
      </div>
      <FunnelChart data={fD}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,padding:"18px 20px"}}>
        <div style={{fontSize:14,fontWeight:800,color:T.text,marginBottom:14}}>Stage Conversion</div>
        <div style={{display:"flex",flexDirection:"column",gap:5}}>
          {convData.map(function(d){var bc=d.rate>=70?T.green:d.rate>=40?T.amber:T.red;
            return <div key={d.label} style={{display:"grid",gridTemplateColumns:"90px 36px 1fr 40px",alignItems:"center",gap:8,padding:"4px 0"}}>
              <span style={{fontSize:12,fontWeight:700,color:T.text}}>{d.label}</span>
              <span style={{fontSize:12,fontWeight:600,color:T.textSec,textAlign:"right"}}>{d.reached}</span>
              <MiniBar value={d.rate} max={100} color={bc} height={7}/>
              <span style={{fontSize:12,fontWeight:800,color:d.isFirst?T.textTer:bc,textAlign:"right"}}>{d.isFirst?"--":d.rate+"%"}</span>
            </div>;
          })}
        </div>
      </div>
      <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,padding:"18px 20px"}}>
        <div style={{fontSize:14,fontWeight:800,color:T.text,marginBottom:14}}>Drop-off Hotspots</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {dropoffs.map(function(d){return <div key={d.label} style={{padding:"12px 16px",borderRadius:12,background:d.rate<40?T.redBg:T.amberBg,border:"1px solid "+(d.rate<40?T.redBorder:T.amberBorder)}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:13,fontWeight:800,color:T.text}}>{d.label}</span><span style={{fontSize:18,fontWeight:900,color:d.rate<40?T.red:T.amber}}>{d.rate}%</span></div>
            <div style={{fontSize:11,color:T.textSec,marginTop:2}}>Only {d.rate}% advance from previous step</div>
          </div>})}
        </div>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,padding:"16px 18px"}}>
        <div style={{fontSize:13,fontWeight:800,color:T.red,marginBottom:10}}>Blocked Workers ({blocked.length})</div>
        <div style={{display:"flex",flexDirection:"column",gap:4,maxHeight:220,overflowY:"auto"}}>
          {blocked.length===0&&<div style={{color:T.textTer,fontSize:12,padding:12,textAlign:"center"}}>No blocked workers</div>}
          {blocked.slice(0,15).map(function(w){return <div key={w.id} onClick={function(){onSelect(w)}} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 12px",borderRadius:10,cursor:"pointer",background:T.redBg,border:"1px solid "+T.redBorder,marginLeft:0}}>
            <div style={{minWidth:0}}><div style={{fontSize:12,fontWeight:700,color:T.text}}>{w.firstName} {w.lastName}</div><div style={{fontSize:11,color:T.textTer,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{w.role}{DOT}{w.account}</div></div>
            <Badge color={T.red} bg="transparent">{w.blocker}</Badge>
          </div>})}
        </div>
      </div>
      <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,padding:"16px 18px"}}>
        <div style={{fontSize:13,fontWeight:800,color:T.amber,marginBottom:10}}>Stale - No Progress 5+ Days ({stale.length})</div>
        <div style={{display:"flex",flexDirection:"column",gap:4,maxHeight:220,overflowY:"auto"}}>
          {stale.length===0&&<div style={{color:T.textTer,fontSize:12,padding:12,textAlign:"center"}}>No stale workers</div>}
          {stale.slice(0,15).map(function(w){return <div key={w.id} onClick={function(){onSelect(w)}} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 12px",borderRadius:10,cursor:"pointer",background:T.amberBg,border:"1px solid "+T.amberBorder,marginLeft:0}}>
            <div style={{minWidth:0}}><div style={{fontSize:12,fontWeight:700,color:T.text}}>{w.firstName} {w.lastName}</div><div style={{fontSize:11,color:T.textTer,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{w.role}{DOT}Step {w.currentStep}</div></div>
            <Badge color={T.amber} bg="transparent">Step {w.currentStep}</Badge>
          </div>})}
        </div>
      </div>
    </div>
  </div>;
}

function WorkerTable({workers,onSelect}){
  var _s=useState("step"),sort=_s[0],setSort=_s[1];
  var _d=useState("asc"),dir=_d[0],setDir=_d[1];
  function tog(c){if(sort===c)setDir(dir==="asc"?"desc":"asc");else{setSort(c);setDir("asc")}}
  var sorted=workers.slice().sort(function(a,b){var m=dir==="asc"?1:-1;if(sort==="name")return m*(a.lastName+a.firstName).localeCompare(b.lastName+b.firstName);if(sort==="step")return m*(a.currentStep-b.currentStep);if(sort==="applied")return m*((a.appliedDate||"").localeCompare(b.appliedDate||""));if(sort==="account")return m*a.account.localeCompare(b.account);if(sort==="role")return m*a.role.localeCompare(b.role);return 0});
  var ar=function(c){return sort===c?(dir==="asc"?" ^":" v"):""};
  var cols=[{id:"name",l:"Worker"},{id:"role",l:"Role"},{id:"account",l:"Account"},{id:"step",l:"Step"},{id:"applied",l:"Applied"},{id:"blocker",l:"Status"},{id:"owner",l:"Owner"}];
  return <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,overflow:"hidden"}}>
    <div style={{overflowX:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
        <thead><tr style={{background:T.brandBg}}>
          {cols.map(function(h){return <th key={h.id} onClick={function(){tog(h.id)}} style={{padding:"12px",textAlign:"left",color:T.brand,fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:0.4,borderBottom:"2px solid "+T.brandBg2,cursor:"pointer",userSelect:"none",whiteSpace:"nowrap"}}>{h.l}{ar(h.id)}</th>})}
        </tr></thead>
        <tbody>
          {sorted.length===0&&<tr><td colSpan={7} style={{padding:32,textAlign:"center",color:T.textTer,fontSize:14}}>No workers match your filters</td></tr>}
          {sorted.map(function(w){
            var wSteps=stepsFor(w.account),wTot=wSteps.length;
            var allD=w.currentStep>=wTot&&w.stepsCompleted[wTot],sO=wSteps[w.currentStep-1];
            return <tr key={w.id} onClick={function(){onSelect(w)}} style={{borderBottom:"1px solid "+T.borderLight,cursor:"pointer"}} onMouseEnter={function(e){e.currentTarget.style.background=T.brandBg}} onMouseLeave={function(e){e.currentTarget.style.background="transparent"}}>
              <td style={{padding:"12px"}}><div style={{fontWeight:700,color:T.text,fontSize:13}}>{w.firstName} {w.lastName}</div><div style={{fontSize:11,color:T.textTer}}>{w.appId}{DOT}{w.phone}</div></td>
              <td style={{padding:"12px"}}><Badge color={T.brandDark} bg={T.brandBg2}>{w.role}</Badge></td>
              <td style={{padding:"12px"}}><span style={{fontWeight:700,color:T.text,fontSize:13}}>{w.account}</span><div style={{fontSize:11,color:T.textTer}}>{w.location}</div></td>
              <td style={{padding:"12px"}}>{allD?<Badge color={T.green} bg={T.greenBg} border={T.greenBorder}>Done</Badge>:<div style={{display:"flex",alignItems:"center",gap:6}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:T.grad,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,flexShrink:0}}>{w.currentStep}</div>
                <div><div style={{fontSize:12,fontWeight:700,color:T.text}}>{sO?sO.short:"?"}</div><MiniBar value={w.currentStep-1} max={wTot-1} height={3}/></div>
              </div>}</td>
              <td style={{padding:"12px",fontSize:12,color:T.textSec}}>{fmtD(w.appliedDate)}</td>
              <td style={{padding:"12px"}}>{w.blocker!=="None"?<Badge color={T.red} bg={T.redBg} border={T.redBorder}>{w.blocker}</Badge>:<div style={{display:"flex",alignItems:"center",gap:5}}><Dot status="good"/><span style={{fontSize:12,color:T.green,fontWeight:600}}>On Track</span></div>}</td>
              <td style={{padding:"12px",fontSize:12,color:T.textSec}}>{w.owner||"--"}</td>
            </tr>;
          })}
        </tbody>
      </table>
    </div>
  </div>;
}

function SpendView({workers,spendData,filters}){
  var fSpend=useMemo(function(){return spendData.filter(function(d){if(filters.account!=="_all"&&d.account!==filters.account)return false;if(filters.location!=="_all"&&d.location!==filters.location)return false;if(filters.role!=="_all"&&d.role!==filters.role)return false;return true})},[spendData,filters]);
  var byDate=useMemo(function(){var map={};fSpend.forEach(function(d){if(!map[d.date])map[d.date]={date:d.date,spend:0,applications:0,vetting:0,appDownload:0,w2:0,drugTest:0,finalDocs:0,readyPool:0,firstShift:0};var r=map[d.date];r.spend+=d.spend;r.applications+=d.applications;r.vetting+=d.vetting;r.appDownload+=d.appDownload;r.w2+=d.w2;r.drugTest+=d.drugTest;r.finalDocs+=d.finalDocs;r.readyPool+=d.readyPool;r.firstShift+=d.firstShift});return Object.values(map).sort(function(a,b){return a.date.localeCompare(b.date)}).map(function(r){r.cpa=r.applications>0?+(r.spend/r.applications).toFixed(2):0;return r})},[fSpend]);
  var totalApps=byDate.reduce(function(a,d){return a+d.applications},0),totalSpend=byDate.reduce(function(a,d){return a+d.spend},0),totalPlace=byDate.reduce(function(a,d){return a+d.firstShift},0);
  var avgCPA=totalApps>0?(totalSpend/totalApps).toFixed(2):"0",cpp=totalPlace>0?(totalSpend/totalPlace).toFixed(2):"0";
  var last7=byDate.slice(-7),l7a=last7.reduce(function(a,d){return a+d.applications},0),l7s=last7.reduce(function(a,d){return a+d.spend},0),l7p=last7.reduce(function(a,d){return a+d.firstShift},0);
  var prev7=byDate.slice(-14,-7),p7a=prev7.reduce(function(a,d){return a+d.applications},0),p7p=prev7.reduce(function(a,d){return a+d.firstShift},0);
  var aTrend=p7a>0?Math.round(((l7a-p7a)/p7a)*100):0,pTrend=p7p>0?Math.round(((l7p-p7p)/p7p)*100):0;
  var apd=last7.map(function(d){return d.applications});
  var af=[];if(filters.account!=="_all")af.push(filters.account);if(filters.location!=="_all")af.push(filters.location);if(filters.role!=="_all")af.push(filters.role);

  return <div style={{display:"flex",flexDirection:"column",gap:16}}>
    {af.length>0&&<div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}><span style={{fontSize:12,color:T.textSec,fontWeight:600}}>Spend filtered by:</span>{af.map(function(f,i){return <Badge key={i} color={T.brandDark} bg={T.brandBg2}>{f}</Badge>})}</div>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10}}>
      <Metric label="Total Applications" value={totalApps} color={T.brand} trend={aTrend}/>
      <Metric label="Total Spend" value={"$"+totalSpend.toLocaleString()} color={T.amber} sub={"Last 7d: $"+l7s.toLocaleString()}/>
      <Metric label="Cost per Application" value={"$"+avgCPA} color={T.blue} sub="Avg across all days"/>
      <Metric label="Cost per Placement" value={"$"+cpp} color={T.brandDeep} sub={totalPlace+" workers placed"} trend={pTrend}/>
      <Metric label="Apps / Day (7d avg)" value={Math.round(l7a/Math.max(last7.length,1))} color={T.green} sub={<Spark data={apd} color={T.green}/>}/>
    </div>
    <div style={{background:T.bg,border:"1px solid "+T.border,borderRadius:16,padding:"20px 22px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <div style={{fontSize:15,fontWeight:800,color:T.text}}>Indeed Daily Spend (Last 7 Days)</div>
        {af.length>0&&<div style={{display:"flex",gap:4}}>{af.map(function(f,i){return <Badge key={i} color={T.brandDark} bg={T.brandBg2}>{f}</Badge>})}</div>}
      </div>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead><tr style={{background:T.brandBg}}>
            {["Date","Spend","Apps","CPA","$/Place","Vetting","App DL","W2","Drug Test","Docs","Ready","Placed"].map(function(h){return <th key={h} style={{padding:"10px 7px",textAlign:"right",color:T.brand,fontWeight:700,fontSize:10,textTransform:"uppercase",borderBottom:"2px solid "+T.brandBg2,whiteSpace:"nowrap"}}>{h}</th>})}
          </tr></thead>
          <tbody>
            {last7.length===0&&<tr><td colSpan={12} style={{padding:24,textAlign:"center",color:T.textTer}}>No spend data for current filters</td></tr>}
            {last7.map(function(d,i){var cpd=d.firstShift>0?(d.spend/d.firstShift).toFixed(0):"--";
              return <tr key={d.date} style={{borderBottom:"1px solid "+T.borderLight,background:i%2===0?"transparent":T.bgSoft}}>
                <td style={{padding:"8px 7px",fontWeight:600,color:T.text,textAlign:"right",whiteSpace:"nowrap"}}>{fmtD(d.date)}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.amber,fontWeight:700}}>${d.spend}</td>
                <td style={{padding:"8px 7px",textAlign:"right",fontWeight:700,color:T.brand}}>{d.applications}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.textSec}}>${d.cpa}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.brandDeep,fontWeight:700}}>{cpd!=="--"?"$"+cpd:cpd}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.textSec}}>{d.vetting}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.textSec}}>{d.appDownload}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.textSec}}>{d.w2}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.textSec}}>{d.drugTest}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.textSec}}>{d.finalDocs}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.textSec}}>{d.readyPool}</td>
                <td style={{padding:"8px 7px",textAlign:"right",color:T.green,fontWeight:700}}>{d.firstShift}</td>
              </tr>})}
            {last7.length>0&&(function(){var tcpa=l7a>0?(l7s/l7a).toFixed(2):"0",tcpp=l7p>0?(l7s/l7p).toFixed(0):"--";
              return <tr style={{background:T.brandBg,fontWeight:800}}>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.brand}}>TOTAL</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.amber}}>${l7s}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.brand}}>{l7a}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.textSec}}>${tcpa}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.brandDeep}}>{tcpp!=="--"?"$"+tcpp:tcpp}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.textSec}}>{last7.reduce(function(a,d){return a+d.vetting},0)}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.textSec}}>{last7.reduce(function(a,d){return a+d.appDownload},0)}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.textSec}}>{last7.reduce(function(a,d){return a+d.w2},0)}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.textSec}}>{last7.reduce(function(a,d){return a+d.drugTest},0)}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.textSec}}>{last7.reduce(function(a,d){return a+d.finalDocs},0)}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.textSec}}>{last7.reduce(function(a,d){return a+d.readyPool},0)}</td>
                <td style={{padding:"10px 7px",textAlign:"right",color:T.green}}>{l7p}</td>
              </tr>})()}
          </tbody>
        </table>
      </div>
    </div>
  </div>;
}

export default function App(){
  var _w=useState(function(){return genW(65)}),workers=_w[0],setWorkers=_w[1];
  var _sp=useState(function(){return genSpend(30)}),spendData=_sp[0];
  var _tab=useState("pipeline"),tab=_tab[0],setTab=_tab[1];
  var _sel=useState(null),selW=_sel[0],setSelW=_sel[1];
  var _q=useState(""),search=_q[0],setSearch=_q[1];
  var _ac=useState("_all"),acct=_ac[0],setAcct=_ac[1];
  var _lo=useState("_all"),loc=_lo[0],setLoc=_lo[1];
  var _sh=useState("_all"),shift=_sh[0],setShift=_sh[1];
  var _ro=useState("_all"),role=_ro[0],setRole=_ro[1];
  var _sf=useState("_all"),stepF=_sf[0],setStepF=_sf[1];

  var availRoles=useMemo(function(){return acct==="_all"?ALL_ROLES:ACCT_ROLES[acct]||[]},[acct]);
  var availLocs=useMemo(function(){return acct==="_all"?ALL_LOCS:ACCT_LOCS[acct]||[]},[acct]);
  var eRole=role==="_all"||availRoles.indexOf(role)>=0?role:"_all";
  var eLoc=loc==="_all"||availLocs.indexOf(loc)>=0?loc:"_all";
  var stepOpts=useMemo(function(){
    if(acct==="_all")return[{value:"1",label:"Step 1"},{value:"2",label:"Step 2"},{value:"3",label:"Step 3"},{value:"mid",label:"Mid-funnel"},{value:"done",label:"Completed"}];
    return stepsFor(acct).map(function(s){return{value:String(s.id),label:s.short}}).concat([{value:"done",label:"Completed"}]);
  },[acct]);

  var filtered=useMemo(function(){
    return workers.filter(function(w){
      if(acct!=="_all"&&w.account!==acct)return false;
      if(eLoc!=="_all"&&w.location!==eLoc)return false;
      if(shift!=="_all"&&w.shift!==shift)return false;
      if(eRole!=="_all"&&w.role!==eRole)return false;
      if(stepF!=="_all"){
        if(stepF==="done"){if(!(w.currentStep>=w.totalSteps&&w.stepsCompleted[w.totalSteps]))return false}
        else if(stepF==="mid"){if(w.currentStep<4||w.currentStep>=w.totalSteps)return false}
        else{var sn=parseInt(stepF);if(w.currentStep!==sn)return false}
      }
      if(search){var q=search.toLowerCase();return(w.firstName+" "+w.lastName).toLowerCase().includes(q)||w.phone.includes(q)||w.appId.toLowerCase().includes(q)}
      return true;
    });
  },[workers,acct,eLoc,shift,eRole,stepF,search]);

  function updateW(u){setWorkers(function(p){return p.map(function(w){return w.id===u.id?u:w})});setSelW(u)}

  var totalW=filtered.length,shiftReady=filtered.filter(function(w){return w.currentStep>=w.totalSteps&&w.stepsCompleted[w.totalSteps]}).length;
  var blockedC=filtered.filter(function(w){return w.blocker!=="None"}).length,inProg=totalW-shiftReady;
  var spendFilters={account:acct,location:eLoc,role:eRole};
  var hasF=acct!=="_all"||eLoc!=="_all"||shift!=="_all"||eRole!=="_all"||stepF!=="_all"||search;

  return <div style={{minHeight:"100vh",background:T.bgSoft,fontFamily:"'Inter','Segoe UI',system-ui,sans-serif"}}>
    <div style={{background:T.grad,padding:"14px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:50,boxShadow:"0 2px 16px rgba(107,78,255,0.25)"}}>
      <div style={{display:"flex",alignItems:"center",gap:14}}>
        <div style={{width:38,height:38,borderRadius:10,background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width={22} height={22} viewBox="0 0 40 40" fill="none"><path d="M10 14h20v3H10zm5 6h10v3H15zm3 6h4v3h-4z" fill="#fff"/></svg></div>
        <div><div style={{fontSize:18,fontWeight:900,color:"#fff",letterSpacing:-0.3}}>Ops Control Center</div><div style={{fontSize:11,color:"rgba(255,255,255,0.6)",fontWeight:600,marginTop:1}}>First-Mile Funnel Management</div></div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{background:"rgba(255,255,255,0.12)",borderRadius:20,padding:"5px 14px",display:"flex",alignItems:"center",gap:6}}><div style={{width:7,height:7,borderRadius:"50%",background:"#22C55E",boxShadow:"0 0 6px #22C55E"}}/><span style={{fontSize:12,color:"#fff",fontWeight:600}}>Live</span></div>
        <span style={{fontSize:12,color:"rgba(255,255,255,0.55)",fontWeight:600}}>{workers.length} workers</span>
      </div>
    </div>
    <div style={{maxWidth:1240,margin:"0 auto",padding:"20px 24px 60px"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:18}}>
        <Metric label="Total Workers" value={totalW} color={T.brand}/>
        <Metric label="In Progress" value={inProg} color={T.amber}/>
        <Metric label="Shift Ready" value={shiftReady} color={T.green}/>
        <Metric label="Blocked" value={blockedC} color={blockedC>0?T.red:T.textTer}/>
      </div>
      <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:10}}>
        <div style={{flex:"1 1 200px",minWidth:160}}><input value={search} onChange={function(e){setSearch(e.target.value)}} placeholder="Search name, phone, or ID..." style={{width:"100%",padding:"9px 14px",border:"1.5px solid "+T.border,borderRadius:12,background:T.bg,color:T.text,fontSize:14,outline:"none",boxSizing:"border-box"}} onFocus={function(e){e.target.style.borderColor=T.brand}} onBlur={function(e){e.target.style.borderColor=T.border}}/></div>
        <Sel value={acct} onChange={function(v){setAcct(v);setRole("_all");setLoc("_all");setStepF("_all")}} placeholder="Account" options={ACCOUNTS}/>
        <Sel value={eLoc} onChange={setLoc} placeholder="Location" options={availLocs}/>
        <Sel value={shift} onChange={setShift} placeholder="Shift" options={SHIFTS_LIST}/>
        <Sel value={eRole} onChange={setRole} placeholder="Role" options={availRoles.map(function(r){return{value:r,label:r}})}/>
        <Sel value={stepF} onChange={setStepF} placeholder="Step" options={stepOpts}/>
      </div>
      {hasF&&<div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
        <span style={{fontSize:12,color:T.textTer,fontWeight:600}}>Showing:</span>
        {acct!=="_all"&&<Badge color={T.brandDark} bg={T.brandBg2}>{acct} <span onClick={function(){setAcct("_all");setRole("_all");setLoc("_all");setStepF("_all")}} style={{cursor:"pointer",marginLeft:4,opacity:0.5,fontWeight:400}}>x</span></Badge>}
        {eLoc!=="_all"&&<Badge color={T.brandDark} bg={T.brandBg2}>{eLoc} <span onClick={function(){setLoc("_all")}} style={{cursor:"pointer",marginLeft:4,opacity:0.5,fontWeight:400}}>x</span></Badge>}
        {shift!=="_all"&&<Badge color={T.brandDark} bg={T.brandBg2}>{shift} <span onClick={function(){setShift("_all")}} style={{cursor:"pointer",marginLeft:4,opacity:0.5,fontWeight:400}}>x</span></Badge>}
        {eRole!=="_all"&&<Badge color={T.brandDark} bg={T.brandBg2}>{eRole} <span onClick={function(){setRole("_all")}} style={{cursor:"pointer",marginLeft:4,opacity:0.5,fontWeight:400}}>x</span></Badge>}
        {stepF!=="_all"&&<Badge color={T.brandDark} bg={T.brandBg2}>Step: {stepF} <span onClick={function(){setStepF("_all")}} style={{cursor:"pointer",marginLeft:4,opacity:0.5,fontWeight:400}}>x</span></Badge>}
        {search&&<Badge color={T.brandDark} bg={T.brandBg2}>{'"'+search+'"'} <span onClick={function(){setSearch("")}} style={{cursor:"pointer",marginLeft:4,opacity:0.5,fontWeight:400}}>x</span></Badge>}
        <button onClick={function(){setAcct("_all");setLoc("_all");setShift("_all");setRole("_all");setStepF("_all");setSearch("")}} style={{background:"none",border:"none",color:T.brand,fontSize:12,fontWeight:700,cursor:"pointer",textDecoration:"underline"}}>Clear all</button>
      </div>}
      <div style={{marginBottom:16}}>
        <Tabs tabs={[{id:"pipeline",label:"Pipeline",count:totalW},{id:"workers",label:"Workers"},{id:"spend",label:"Spend & Marketing"}]} active={tab} onChange={setTab}/>
      </div>
      {tab==="pipeline"&&<PipelineView workers={filtered} onSelect={setSelW} acctFilter={acct}/>}
      {tab==="workers"&&<WorkerTable workers={filtered} onSelect={setSelW}/>}
      {tab==="spend"&&<SpendView workers={filtered} spendData={spendData} filters={spendFilters}/>}
    </div>
    {selW&&<WorkerDetail worker={selW} onClose={function(){setSelW(null)}} onUpdate={updateW}/>}
  </div>;
}