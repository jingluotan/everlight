import{_ as Co,i as _o}from"./index-ChVHaPCQ.js";import{S as So,P as Ao,W as To}from"./three-renderer-5bSFYzf0.js";import{i as ot,az as W,cg as Me,ay as V,V as Q,bJ as nt,ch as wt,ci as ne,cj as xs,j as Eo,ck as Fo,cl as Po,cm as Do,m as tt,D as _s,aN as re,cn as $i,C as ae,co as $o,cp as Ks,cq as Ro,cr as Ss,cs as Js,ct as Bo,cu as Qo,cv as Io,cw as Ho,o as ie,cx as ti,cy as ei,cz as As,cA as Wo,cB as Ue,c4 as bs,d as Go,aC as jo,al as si,H as qo,T as Ri,X as Bi,B as Vo,cC as Uo,P as Oo}from"./three-core-Co0FN-4_.js";const No={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Pr="fonts/hanzi-medians.bin",Yt={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task",simdLoader:"vision/vision_wasm_internal.js",simdWasm:"vision/vision_wasm_internal.wasm"},Zo=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);function Xo(){try{return WebAssembly.validate(Zo)}catch{return!1}}async function Yo(s,t){const e=await s.url(Yt.worker),i=await s.url(Yt.model),o=await Promise.all((t?[!0,!1]:[!1]).map(async a=>({simd:a,model:i,loader:await s.url(a?Yt.simdLoader:Yt.loader),wasm:await s.url(a?Yt.simdWasm:Yt.wasm)})));return{worker:e,models:o}}const Dr=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Ko(s){return Promise.allSettled(Object.entries(No).map(async([t,e])=>{const i=await s.url(e);if(!i)return;const o=new FontFace(t,`url("${i}")`);document.fonts.add(await o.load())}))}const $r={url:s=>new URL(s,new URL("/everlight/",document.baseURI)).href,async blob(s){const t=await fetch(this.url(s));if(!t.ok)throw new Error(`Could not load ${s}.`);return t.blob()}},$t=s=>globalThis.everlightLog?.(`camera: ${s}`),ii=s=>s?.getTracks().forEach(t=>t.stop());class Jo{constructor(t,e,i,o,a=!1){Object.assign(this,{video:t,resolveSource:e,onState:i,onHands:o,lite:a}),this.backend="permission",this.generation=0,this.lastFrame=-1/0,this.closed=!1,this.pending=!1}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");const t=this.video;t.defaultMuted=t.muted=t.playsInline=!0,t.setAttribute("playsinline",""),t.setAttribute("muted","");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:this.lite?{width:{ideal:320},height:{ideal:240},frameRate:{ideal:15},facingMode:"user"}:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(o){const a=o.name==="NotAllowedError"||o.name==="SecurityError";return $t(a?"permission denied":"capture unavailable"),this.fail(a?"cameraDenied":"cameraUnavailable")}if(this.closed)return ii(e);if(this.stream=e,this.track=e.getVideoTracks()[0],!this.track||this.track.readyState==="ended")return this.fail("cameraUnavailable");this.ended=()=>this.fail("cameraUnavailable"),this.track.addEventListener("ended",this.ended,{once:!0}),this.backend="playback",this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{t.srcObject=e,await t.play()}catch{return this.fail("cameraUnavailable")}if(this.closed)return;$t("video playing"),clearTimeout(this.timer),this.setupDeadline=setTimeout(()=>this.fail("cameraModelError"),65e3),this.backend="assets";try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}if(this.closed)return;const i=this.source.models;if(this.attempts=[],typeof OffscreenCanvas=="function"&&typeof createImageBitmap=="function")for(const o of i)this.attempts.push({thread:"worker",model:o});for(const o of i)this.attempts.push({thread:"main",model:o});if(location.protocol!=="file:")return this.loadModel();this.nextBackend()}async loadModel(t=0){if(this.closed)return;const e=this.download=new AbortController;this.timer=setTimeout(()=>e.abort(),3e4);try{const i=await fetch(this.source.models[0].model,{mode:"same-origin",signal:e.signal,cache:t?"reload":"default"});if(!i.ok||i.headers.get("content-type")?.includes("text/html"))throw new Error("Missing model");const o=await i.blob();if(!o.size)throw new Error("Empty model");if(this.closed)return;this.modelFile=o}catch{if(this.closed)return;if(clearTimeout(this.timer),t>=2)return this.fail("cameraModelError");const i=800*2**t;$t(`model download ${e.signal.aborted?"timeout":"failed"}, retry in ${i} ms`),this.timer=setTimeout(()=>this.loadModel(t+1),i);return}finally{this.download=void 0}this.nextBackend()}releaseBackend(){if(++this.generation,clearTimeout(this.timer),clearInterval(this.watch),this.visibility&&document.removeEventListener("visibilitychange",this.visibility),this.visibility=void 0,this.callback!=null)try{this.video.cancelVideoFrameCallback?.(this.callback)}catch{}this.callback=null,this.worker?.terminate(),this.worker=void 0;try{this.detector?.close()}catch{}this.detector=void 0,this.pending=!1}async nextBackend(t){if(this.closed)return;this.releaseBackend(),t&&(this.recovery=t,$t(`retry after ${t}`),this.ready=!1,this.onReset?.());const e=this.attempts.shift();if(!e)return this.fail(this.modelFile?"cameraModelError":"cameraUnavailable");const{thread:i}=e,o={...e.model,modelFile:this.modelFile},a=this.generation,n=()=>this.generation===a,l=u=>{if(n()){if(!this.modelFile||this.retriedLoader)return void this.nextBackend(u);this.retriedLoader=!0,this.releaseBackend(),this.attempts.unshift(e),this.timer=setTimeout(()=>this.nextBackend(u),800)}},r=`${i}/${o.simd?"SIMD":"nosimd"}`;this.backend="loading "+r,this.timer=setTimeout(()=>l("model timeout"),25e3);const h=()=>{clearTimeout(this.timer),clearTimeout(this.setupDeadline),this.modelFile=o.modelFile=void 0,this.backend=r,$t(`model ready ${r}`),this.startFrames()};try{if(i==="main"){const{createHandDetector:p}=await Co(async()=>{const{createHandDetector:c}=await import("./hand-model-BJmwHWsH.js");return{createHandDetector:c}},[]);if(!n())return;const f=await p(o,document.createElement("canvas"));if(!n())return f.close();this.detector=f,h();return}const u=this.worker=new Worker(this.source.worker);u.addEventListener("error",()=>l("worker error")),u.addEventListener("messageerror",()=>l("worker message")),u.addEventListener("message",({data:p})=>{n()&&(p.type==="ready"?h():p.type==="frame"&&this.pending&&p.time===this.lastFrame?(clearTimeout(this.timer),this.pending=!1,this.deliver(p.hands,p.time,p.ms)):p.type==="error"&&l(p.phase==="init"?"worker init":"worker frame"))}),u.postMessage({type:"init",assets:o})}catch{l(`${i} init`)}}deliver(t,e,i){const o=performance.now(),a=o-e,n=a>=900||document.hidden||e<this.resumeAt;if(this.onStats?.({hands:t,ms:i,latency:a,stale:n}),n){!document.hidden&&++this.staleCount>=3&&this.nextBackend("late frames");return}this.staleCount=0,this.ready||(this.ready=!0,$t("first inference result"),this.onState("ready")),this.onHands(t,o)}startFrames(){const t=this.video,e=this.generation,i=()=>e===this.generation;let o=performance.now(),a=o,n=!1,l=-1,r=-1;this.staleCount=0,this.resumeAt=0;const h=this.lite||this.detector||this.backend.endsWith("nosimd")?80:32,u=(m,w)=>{if(document.hidden){a=this.resumeAt=m;return}const v=t.currentTime;if(t.readyState<2||!t.videoWidth||!t.videoHeight||t.paused||this.track.muted||!Number.isFinite(v)||v===l)return;let M;try{M=t.getVideoPlaybackQuality?.()?.totalVideoFrames}catch{}!w&&M&&r===M||(l=v,r=M,a=m,n=!1,this.onCapture?.(this.pending,w),!this.pending&&m-this.lastFrame>=h&&this.processFrame(m))};let p=typeof t.requestVideoFrameCallback=="function";const f=()=>{try{this.callback=t.requestVideoFrameCallback(c)}catch{p=!1}},c=()=>{i()&&(o=performance.now(),u(o,!0),i()&&f())};p&&f(),this.visibility=()=>{a=this.resumeAt=performance.now(),this.onPause?.()},document.addEventListener("visibilitychange",this.visibility),this.watch=setInterval(()=>{if(!i())return;const m=performance.now();if((document.hidden||!p||m-o>600)&&u(m,!1),!(!i()||document.hidden||this.pending)){if(m-a>6e3)return this.fail("cameraUnavailable");m-a>1800&&!n&&(n=!0,$t("playback stalled, retrying play"),t.play().catch(()=>{i()&&this.fail("cameraUnavailable")}))}},p?100:Math.min(h,50))}processFrame(t){if(this.lastFrame=t,this.detector){try{const{landmarks:e}=this.detector.detectForVideo(this.video,t);this.deliver(e,t,performance.now()-t)}catch{this.nextBackend("main frame")}return}this.pending=!0,this.timer=setTimeout(()=>this.nextBackend("frame timeout"),5e3),this.sendFrame(this.worker,t)}async sendFrame(t,e){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:i,time:e},[i]),i=void 0}catch{this.worker===t&&(this.attempts=this.attempts.filter(({thread:o})=>o==="main"),this.nextBackend("bitmap transfer"))}finally{i?.close()}}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.setupDeadline),this.download?.abort(),this.modelFile=void 0,this.releaseBackend(),this.track?.removeEventListener("ended",this.ended),ii(this.stream),this.stream&&this.video.srcObject===this.stream&&(this.video.pause(),this.video.srcObject=null),this.stream=this.track=void 0)}}const tn=300,en=180,sn=110,Qi=650,it=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y);function oi(s,t,e){const i=t.x-s.x,o=t.y-s.y,a=(t.z??0)-(s.z??0),n=e.x-t.x,l=e.y-t.y,r=(e.z??0)-(t.z??0),h=Math.hypot(i,o,a)*Math.hypot(n,l,r);return h?(i*n+o*l+a*r)/h:-1}const on=.5,nn=.3;function Ii(s,t){const e=s[0];return[5,9,13,17].map(i=>{const[o,a,n,l]=s.slice(i,i+4);return Math.min(oi(o,a,l)-.54,oi(a,n,l)-.36,(it(e,l)-it(e,a))/t-.12)})}function Hi(s){if(!s||s.length!==21)return null;const t=it(s[5],s[17]),e=it(s[0],s[9]);if(e<.025)return null;const i=Ii(s,e),[o,a,n,l]=i,r=it(s[8],s[12])/Math.max(t,1e-6)-.29,h=it(s[4],s[5])/e-on,u=[8,12,16,20].map(c=>.9-it(s[c],s[9])/e),p={palm:Math.min(o,a,n,l),three:Math.min(o,a,n,-l),peace:Math.min(o,a,-n,-l,r),point:Math.min(o,-a,-n,-l,-h),pinch:Math.min(o,-a,-n,-l,h),fist:Math.min(-Math.max(...i),...u)},f={};for(const[c,m]of Object.entries(p))f[c]=Gi(.5+m);return f}function Wi(s){const t=Hi(s);if(!t)return null;const[e,i]=Object.entries(t).sort((o,a)=>a[1]-o[1])[0];return i>.5?{pose:e,score:i}:null}function an(s){const t=it(s[0],s[9]);if(t<.025)return!1;const[,e,i,o]=Ii(s,t);return Math.max(e,i,o)<.08&&it(s[4],s[5])/t>nn}function Ms(s){return it(s[4],s[8])/Math.max(it(s[0],s[9]),1e-6)}const ni=[.67,1.3],rn=.06,ln=.5;function hn(s,t){const e=Math.log(Math.max(t,.001)/Math.max(s,.001)),i=Math.max(0,Math.abs(e)-rn);return Math.exp(Math.sign(e)*i*ln)}const cn=s=>Math.max(ni[0],Math.min(ni[1],s));function un(s){return Wi(s)?.pose??null}class dn{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null,this.interval=0}get holdMs(){return this.interval>sn?en:tn}update(t,e,i){if(this.previous!==null&&e-this.previous>Qi&&this.reset(),this.previous!==null){const o=e-this.previous;this.interval=this.interval?this.interval*.8+o*.2:o}this.previous=e,t!==this.pose&&(this.pose=t,this.since=e,this.sent=!1),t&&!this.sent&&e-this.since>=(i??this.holdMs)&&(this.sent=!0,this.trigger(t))}}const pn=100,fn=150,ai=150,ri=1e3;class mn{constructor(t){this.onChange=t,this.target=null,this.reset()}reset(){this.candidate=null,this.candidateSince=0,this.onAt=-1/0,this.hiddenAt=null,this.armed=null}select(t){if(this.target===t)return;const e=this.target;this.target=t,this.onChange(t,e)}update(t,e){if(this.hiddenAt=null,this.armed=null,t&&t===this.target){this.onAt=e,this.candidate=null;return}if(t!==this.candidate&&(this.candidate=t,this.candidateSince=e),t&&e-this.candidateSince>=(this.target?fn:pn)){this.candidate=null,this.onAt=e,this.select(t);return}this.target&&e-this.onAt>ai&&this.select(null)}hide(t){this.hiddenAt===null?(this.hiddenAt=t,this.candidate=null,this.armed=this.target&&t-this.onAt<=ai?this.target:null,this.armed||this.select(null)):this.target&&t-this.hiddenAt>ri&&(this.armed=null,this.select(null))}suspend(t){this.hide(t)}clear(){this.reset(),this.select(null)}consume(t){const e=this.armed&&this.armed===this.target&&t-this.hiddenAt<=ri?this.armed:null;return this.clear(),e}}const li=Qi,gn=3e3,yn=.035,Gi=s=>Math.max(0,Math.min(1,s));function hi(s,t,e){const i=t-s,o=i<0?s:1-s,a=Math.min(e,Math.max(.08,o*.8));return Gi(.5+.5*i/a)}function ci(s){const t=[0,5,9,13,17];return{x:1-t.reduce((e,i)=>e+s[i].x,0)/t.length,y:t.reduce((e,i)=>e+s[i].y,0)/t.length}}const vn=90;class wn{constructor({onPose:t,onOrbit:e,onScale:i,onLost:o,onPinch:a,onRelease:n,pinch:l=!1}){this.hold=new dn(t),this.onOrbit=e,this.onScale=i,this.onLost=o,this.onPinch=a,this.onRelease=n,this.pinchEnabled=l,this.pinch=null,this.latched=this.releaseSince=null,this.reset()}reset(){this.pair=null,this.lastSample=null,this.topology=0,this.topologySince=0,this.releaseSince=null,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointOrigin=this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.endPinch(),this.hold.reset()}endPinch(){this.pinchSeen=0,this.pinch&&(this.pinch=null,this.onPinch?.(null))}trackPinch(t,e,i){if(!this.pinch){if(this.pinchSeen=e==="pinch"?this.pinchSeen+1:0,this.pinchSeen<2)return;const n=Ms(t);this.pinch={start:n,span:n,time:i,factor:1,misses:0},this.onPinch?.(1,!0);return}if(!an(t)){++this.pinch.misses>=2&&this.endPinch();return}const o=this.pinch;o.misses=0,o.span+=(Ms(t)-o.span)*(1-Math.exp(-(i-o.time)/vn)),o.time=i;const a=hn(o.start,o.span);Math.abs(Math.log(a/o.factor))>.004&&(o.factor=a,this.onPinch?.(a,!1))}get pinching(){return!!this.pinch}receive(t,e,i,o){this.lastSample!==null&&e-this.lastSample>li&&this.lose();const a=t.filter(f=>f.length===21),n=Math.min(a.length,2);if(this.lastSample=e,n!==this.topology&&(this.reanchor(),this.topology=n,this.topologySince=e,n||this.onLost()),!n||e-this.topologySince<65)return;const l=ci(a[0]);if(n===2){const f=Math.max(.1,it(l,ci(a[1])));this.span===null&&this.pair&&e-this.pair.time<=gn&&(this.span=this.pair.span),!o&&this.span&&Math.abs(Math.log(f/this.span))>.025&&(this.onScale(f/this.span),this.span=f),this.span??=f,this.pair={span:this.span,time:e};return}let r=un(a[0]);r==="pinch"&&!this.pinchEnabled&&(r="point"),this.pinchEnabled&&!o?this.trackPinch(a[0],r,e):this.endPinch();const h=this.pinching||r==="pinch",u=i&&!o&&r==="point";if(r!==this.lastPose&&(this.firedPose=null),this.lastPose=r,this.anchor??=l,this.center??=l,h)this.anchor=l,this.movingUntil=0;else if(it(l,this.anchor)>yn){const f=e<this.movingUntil?this.center:this.anchor;!u&&!o&&this.onOrbit(l.x-f.x,l.y-f.y),this.anchor=l,this.movingUntil=e+110}else e<this.movingUntil&&it(l,this.center)>.009&&(!u&&!o&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=e+110);this.center=l;const p=!h&&(r==="fist"||e>=this.movingUntil)&&r!=="point"&&r!==this.firedPose;if(this.hold.update(p?r:null,e),this.hold.sent&&(this.firedPose=r),this.watchRelease(r,e),u){const f=a[0][8];this.pointOrigin??={x:f.x,y:f.y},this.pointTarget={x:1-hi(this.pointOrigin.x,f.x,.25),y:hi(this.pointOrigin.y,f.y,1/3)}}else this.pointOrigin=this.pointTarget=this.cursor=null}watchRelease(t,e){if(t&&this.hold.sent&&this.hold.pose===t)this.latched&&this.latched!==t&&this.onRelease?.(this.latched),this.latched=t,this.releaseSince=null;else if(this.latched){if(t===this.latched){this.releaseSince=null;return}if(this.releaseSince??=e,e-this.releaseSince>=this.hold.holdMs){const i=this.latched;this.latched=this.releaseSince=null,this.onRelease?.(i)}}}lose(){this.reset(),this.onLost()}stop(){this.latched=null,this.lose()}frame(t,e){if(this.lastSample!==null&&t-this.lastSample>li&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const i=1-Math.exp(-e*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}}function me(s,t){const e=s==="shown"?"shown":"hidden";return t==="show"||t==="edit"?"shown":t==="hide"||t==="intro"?"hidden":e}const ui=700,ct=(s,t,e)=>s*(1-e)+t*e,xn=(s,t,e)=>({x:ct(s.x,t.x,e),y:ct(s.y,t.y,e),scale:ct(s.scale,t.scale,e),tilt:ct(s.tilt,t.tilt,e),opacity:ct(s.opacity,t.opacity,e)});class bn{constructor(t=!1){this.reduced=t,this.phase="closed",this.amount=0}open(t,e){this.origin={...t},this.start=e,this.amount=0,this.phase="opening"}close(t){this.phase!=="open"&&this.phase!=="opening"||(this.start=t,this.departure=this.amount,this.phase="closing")}sample(t,e){let i=this.origin;if(this.phase==="opening"){const o=this.progress(t,ui);this.amount=1-(1-o)**3,o===1&&(this.phase="open")}else if(this.phase==="closing"){const o=this.progress(t,ui*this.departure),a=o*o*(3-2*o);i=this.departure===1?e:xn(this.origin,e,a),this.amount=this.departure*(1-a),o===1&&(this.phase="closed")}return{orb:i,amount:this.amount}}progress(t,e){return this.reduced||!e?1:Math.min(1,Math.max(0,(t-this.start)/e))}}function Mn(s,t,e){const i=Math.min(t*.66,Math.max(1,t-154),Math.min(s-44,920)/e);return{width:i*e,height:i,x:s/2,y:Math.min(t/2,t-124-i/2)}}function kn({orb:s,amount:t},e){const i=ct(74*s.scale,e.width,t),o=ct(74*s.scale,e.height,t);return{x:ct(s.x,e.x,t),y:ct(s.y,e.y,t),tilt:ct(s.tilt,0,t),opacity:ct(s.opacity,1,Math.min(1,t*4)),outerWidth:ct(90*s.scale,e.width+16,t),outerHeight:ct(90*s.scale,e.height+16,t),innerWidth:i,innerHeight:o}}function zn(s,t,e){const i=new bn(e),o=s.querySelector("figure"),a=s.querySelector(".memory-mat"),n=s.querySelector(".memory-crop"),l=s.querySelector(".memory-shade"),r=s.querySelector(".memory-footer");let h,u,p,f;function c(){s.open&&(f=t.getBoundingClientRect(),p=Mn(s.clientWidth,s.clientHeight,u.naturalWidth/u.naturalHeight),o.style.width=p.width+"px",o.style.height=p.height+"px",r.style.top=p.y+p.height/2+8+"px")}function m(){return{x:f.left+h.x,y:f.top+h.y,tilt:h.tilt,scale:h.scale,opacity:h.opacity}}function w(y){const z=kn(y,p),{width:L,height:S}=p,A=z.innerWidth/L,E=z.innerHeight/S,$=Math.max(A,E);o.style.transform=`translate3d(${z.x-L/2}px,${z.y-S/2}px,0) perspective(450px) rotateY(${z.tilt}deg)`,a.style.transform=`scale(${z.outerWidth/(L+16)},${z.outerHeight/(S+16)})`,n.style.transform=`scale(${A},${E})`,u.style.transform=`scale(${$/A},${$/E})`,o.style.opacity=z.opacity,l.style.opacity=y.amount}function v(){h?.button.classList.remove("in-flight"),h=u=null,delete s.dataset.flight,s.close()}function M(){w({orb:{...p,tilt:0,opacity:1,scale:1},amount:1})}function g(y){if(!h||i.phase==="open"||i.phase==="closed")return;const z=i.sample(y,m());if(i.phase==="closed")return v();w(z),i.phase==="open"&&(s.dataset.flight="open")}function x(y,z,L){const S=s.open;h?.button.classList.remove("in-flight"),h=y,u=z;const A=L||h?.button.matches(":hover, :focus-visible, .targeted");if(S||s.showModal(),c(),h?.button.classList.add("in-flight"),!h?.scale||S){M(),s.dataset.flight="open";return}const E=m();A&&(E.opacity=1);const $=performance.now();i.open(E,$),s.dataset.flight="opening",g($)}function k(){if(!s.open||i.phase==="closing")return;if(!h?.scale||i.phase==="closed")return v();const y=performance.now();i.close(y),s.dataset.flight="closing",g(y)}return window.addEventListener("resize",()=>{s.open&&(c(),s.dataset.flight==="open"&&M())}),window.addEventListener("scroll",()=>{s.open&&(f=t.getBoundingClientRect())},{passive:!0}),{show:x,close:k,dismiss:v,frame:g,get settled(){return s.dataset.flight==="open"},get flying(){return s.dataset.flight==="opening"||s.dataset.flight==="closing"}}}const Ts={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},ke={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Jt={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},Es={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Ln={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],card:["Card","贺卡"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],swipeDown:["Swipe down to hide the letter","下滑收起祝福"],posesShort:["Ready: palm scatters · fist gathers · peace makes a heart","已就绪：张手散开 · 握拳聚拢 · 比耶爱心"],cameraTouchOnly:["Camera gestures are unavailable here; touch still works.","此处无法使用摄像头手势，触摸操作仍可使用。"],wechatIos:['Tap ··· in the top-right corner and choose "Open in Safari" for the full experience (music and gestures).',"点击右上角 ··· ，选择「在 Safari 中打开」，体验完整效果（音乐与手势）"],wechatAndroid:['Tap ··· in the top-right corner and choose "Open in Browser" for the full experience (music and gestures).',"点击右上角 ··· ，选择「在浏览器打开」，体验完整效果（音乐与手势）"],wechatStay:["Keep watching in WeChat","继续在微信中观看"],motionPause:["Pause motion","暂停动画"],motionPlay:["Resume motion","继续动画"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera blocked. Allow access in browser and system settings, then tap the hand to retry.","摄像头权限被拒绝。请在浏览器和系统设置中允许访问，再点手形按钮重试。"],cameraPhoneError:["Gestures unavailable. Open this link in Safari or Chrome and tap the hand to retry. Touch still works.","手势暂不可用。请用 Safari 或 Chrome 打开链接，点手形按钮重试。仍可触摸操作。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["Camera access is unavailable here. Open the HTTPS link in the latest Chrome, Edge or Safari. Mouse and touch still work.","当前无法使用摄像头。请用最新版 Chrome、Edge 或 Safari 打开 HTTPS 链接。仍可使用鼠标和触屏操作。"],cameraModelError:["Could not download the gesture model on this network. Refresh to retry. Mouse and touch still work.","当前网络下手势模型下载失败。请刷新重试，仍可使用鼠标和触屏操作。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],brandCredit:["Everlight by jingluoyun · AGPL-3.0","Everlight by jingluoyun · AGPL-3.0"],gestureHint:["Tap {hand} to control with hand gestures","点击 {hand} 开启手势控制"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function We(s,t){return Ln[t]?.[s==="zh"?1:0]??""}function Cn(s){const t=s.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${s.to||We(t,"friend")},`},{role:"message",text:s.message||We(t,"blessing")},{role:"from",text:s.signature||We(t,"signature")}]}const _n=20,is=(s,t)=>typeof s=="string"?s.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function Sn(s){return typeof s!="string"?"":Array.from(s.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,_n).join("")}const Ge=s=>Sn(s).trim(),os=(s,t)=>typeof t=="string"&&Object.hasOwn(s,t),An=["star","heart","snowflake","custom"];function ns(s={}){const t=Array.isArray(s.shape)?s.shape.slice(0,5184).filter(n=>Array.isArray(n)&&n.length===2&&n.every(l=>Number.isFinite(l)&&Math.abs(l)<=1)):[],e=An.includes(s.topper)&&(s.topper!=="custom"||t.length)?s.topper:"star",i=Array.isArray(s.colors)&&s.colors.length===2&&s.colors.every(n=>/^#[0-9a-f]{6}$/i.test(n))?[...s.colors]:ke.rose,o=Array.isArray(s.photos)?s.photos.filter(n=>/^photo-\d+$/u.test(n)):[],a=Array.isArray(s.captions)?s.captions.slice(0,Math.max(o.length,s.captions.length)).map(n=>Ge(n)):[];return{version:1,language:s.language==="zh"?"zh":"en",to:is(s.to,64),message:is(s.message,600),signature:is(s.signature,64),topper:e,shape:t,colors:i,palette:os(ke,s.palette)?s.palette:s.palette==="custom"?"custom":"rose",background:os(Es,s.background)||s.background==="custom"?s.background:"night",track:os(Ts,s.track)||s.track==="custom"?s.track:"track1",ink:typeof s.ink=="string"&&/^#[0-9a-f]{6}$/i.test(s.ink)?s.ink.toLowerCase():Jt.gold,photos:o,captions:a}}function ji(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),o=new Set(Object.keys(s[0].morphAttributes)),a={},n={},l=s[0].morphTargetsRelative,r=new ot;let h=0;for(let u=0;u<s.length;++u){const p=s[u];let f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const c in p.attributes){if(!i.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;a[c]===void 0&&(a[c]=[]),a[c].push(p.attributes[c]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const c in p.morphAttributes){if(!o.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;n[c]===void 0&&(n[c]=[]),n[c].push(p.morphAttributes[c])}if(t){let c;if(e)c=p.index.count;else if(p.attributes.position!==void 0)c=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;r.addGroup(h,c,u),h+=c}}if(e){let u=0;const p=[];for(let f=0;f<s.length;++f){const c=s[f].index;for(let m=0;m<c.count;++m)p.push(c.getX(m)+u);u+=s[f].attributes.position.count}r.setIndex(p)}for(const u in a){const p=di(a[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;r.setAttribute(u,p)}for(const u in n){const p=n[u][0].length;if(p===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[u]=[];for(let f=0;f<p;++f){const c=[];for(let w=0;w<n[u].length;++w)c.push(n[u][w][f]);const m=di(c);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;r.morphAttributes[u].push(m)}}return r}function di(s){let t,e,i,o=-1,a=0;for(let h=0;h<s.length;++h){const u=s[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*e}const n=new t(a),l=new W(n,e,i);let r=0;for(let h=0;h<s.length;++h){const u=s[h];if(u.isInterleavedBufferAttribute){const p=r/e;for(let f=0,c=u.count;f<c;f++)for(let m=0;m<e;m++){const w=u.getComponent(f,m);l.setComponent(f+p,m,w)}}else n.set(u.array,r);r+=u.count*e}return o!==void 0&&(l.gpuType=o),l}const ze=10,N=-3.43;function Tn(s){const t=Math.min(1,Math.max(0,s/(ze-1))),e=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:e,droop:.09+.165*e,branches:13-Math.floor(s*.7)}}function En(s,t,e){const{attach:i,reach:o,droop:a}=Tn(s),n=Math.max(0,(t-.68)/.32),l=o*t,r=i-a*(.08*t+.58*t**1.95+.34*n*n);return[Math.cos(e)*l,r,Math.sin(e)*l]}const qi=`
  const float TIERS = ${ze}.;
  vec3 tierShape(float i) {
    float t = clamp(i / (TIERS - 1.), 0., 1.);
    float reach = 2.98 * pow(1. - t, 1.04) + .09;
    return vec3(-2.02 + 5.10 * pow(t, .97) + .13 * pow(1. - t, 4.), reach, .09 + .165 * reach);
  }
  // Radius and height of point u along a branch at continuous level i:
  // wide gentle outward sweep with delicate downward-drooping feathered tip.
  vec2 bough(float i, float u) {
    vec3 s = tierShape(i);
    float curl = max(0., (u - .68) / .32);
    return vec2(s.y * u, s.x - s.z * (.08 * u + .58 * pow(max(u, 0.), 1.95) + .34 * curl * curl));
  }`,Gt=`
  uniform vec3 uWeights;
  uniform float uFlightWidth, uFlightTime;

  float flightHash(float seed, float lane) {
    return fract(sin(seed * 917.17 + lane * 43.31) * 15431.713);
  }

  vec3 flyFromTree(vec3 home, float seed, float reach) {
    float cloud = uWeights.z;
    float heart = uWeights.y;
    if (cloud + heart < .0001) return home;

    vec3 p = home;
    if (cloud > .0001) {
      float angle = flightHash(seed, 1.) * 6.2831853;
      vec2 axis = vec2(cos(angle), sin(angle));
      vec2 outward = normalize(home.xz + axis * .27 + vec2(.0001));
      float force = flightHash(seed, 2.);
      float fan = flightHash(seed, 3.) - .5;
      float lift = flightHash(seed, 4.);
      vec2 side = vec2(-outward.y, outward.x);
      // The short ballistic arc gives the launch its strongest outward impulse;
      // independent destinations break up each whorl as the sparks spread.
      float kick = cloud * (1. - cloud) * (1. - cloud);
      vec2 launch = outward * (4.2 + 9.4 * force * force) + side * (7.4 * fan);
      float radius = (.35 + 7.3 * sqrt(force)) * uFlightWidth * reach;
      vec3 farPoint = vec3(axis.x * radius, mix(-3.30, 5.7, lift), axis.y * radius);
      farPoint += .15 * sin(uFlightTime * vec3(.49, .61, .42) + seed * 290. + vec3(0., 4., 2.));
      // Front-loaded travel: pieces leave their branches at once instead of
      // lingering as a fading silhouette.
      float settle = 1. - pow(1. - cloud, 2.3);
      p += settle * (farPoint - home);
      float rise = max(.9 + home.y * .73 + lift * 4.2, -2.5 * (home.y - ${N}));
      p += kick * vec3(launch.x, rise, launch.y);
    }
    if (heart > .0001) {
      float a = flightHash(seed, 5.) * 6.2831853;
      float fill = .30 + .70 * sqrt(flightHash(seed, 6.));
      float s = sin(a), c = cos(a);
      vec3 shape = vec3(2.88 * s*s*s,
        (13.*c - 5.*cos(2.*a) - 2.*cos(3.*a) - cos(4.*a)) / 5.55 + .52,
        (flightHash(seed, 7.) - .5) * (.30 + 1.26 * (1. - fill))) * fill;
      p += heart * (shape - home);
    }
    p.y = max(p.y, min(home.y, ${N+.012}));
    return p;
  }
`;function Vi(s,t,e=new Float32Array(s.length),i){const o=new ot;o.setAttribute("position",new W(e,3).setUsage(Me)),o.setAttribute("style",new W(s,3)),o.setAttribute("hue",new W(t,3)),o.setAttribute("visibility",new W(new Float32Array(s.length/3).fill(1),1).setUsage(Me));const a=new V({transparent:!0,depthWrite:!1,depthTest:!0,blending:nt,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new Q(1,1,1)},uFloor:{value:.18},uSize:{value:1},...i},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
      varying float vLight;
      varying vec3 vHue;
      ${i?Gt:""}
      void main() {
        float c = cos(uSpin), s = sin(uSpin);
        vec3 p = position;
        p.xz = mat2(c, s, -s, c) * p.xz;
        ${i?"p = flyFromTree(p, fract(style.x * .381966), 1.);":""}
        vec4 eye = modelViewMatrix * vec4(p, 1.);
        float wave = .5 + .5 * sin(uTime * style.z + style.x);
        float pulse = pow(wave, 3.4);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = uDpr * uSize * style.y * (.58 + .44 * pulse) * clamp(15.5 / -eye.z, .57, 1.42);
        vLight = (uFloor + (1. - uFloor) * pulse) * visibility * uAlpha;
        vHue = hue;
      }`,fragmentShader:`
      varying float vLight;
      varying vec3 vHue;
      uniform vec3 uTint;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        // Crisp four-point diamond starburst: sharp slender beams, bright pinpoint core, subtle halo.
        float beam = exp(-abs(p.x) * 26. - abs(p.y) * 3.1) + exp(-abs(p.y) * 26. - abs(p.x) * 3.1);
        float diagonal = exp(-abs(p.x + p.y) * 32. - abs(p.x - p.y) * 9.5) + exp(-abs(p.x - p.y) * 32. - abs(p.x + p.y) * 9.5);
        float halo = exp(-r * r * 24.) * .16;
        float core = exp(-r * r * 74.) * 1.38;
        vec3 color = mix(vHue * uTint, vec3(1., .98, .96), min(1., core * 1.12));
        gl_FragColor = vec4(color * 1.52, (core + halo + beam * 1.12 + diagonal * .22) * vLight * (1. - smoothstep(.76, 1., r)));
      }`}),n=new wt(o,a);return n.frustumCulled=!1,n.renderOrder=2,n}const Ui=`(function(){"use strict";function st(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const s=a[1];s&&s.isStackTrace?a[0]+=" "+s.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function it(...a){a=st(a);const t="THREE."+a.shift();{const s=a[0];s&&s.isStackTrace?console.warn(s.getError(t)):console.warn(t,...a)}}function I(a,t,s){return Math.max(t,Math.min(s,a))}class ht{constructor(t=0,s=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=s,this._z=i,this._w=n}static slerpFlat(t,s,i,n,h,x,l){let y=i[n+0],e=i[n+1],r=i[n+2],c=i[n+3],_=h[x+0],o=h[x+1],M=h[x+2],P=h[x+3];if(c!==P||y!==_||e!==o||r!==M){let u=y*_+e*o+r*M+c*P;u<0&&(_=-_,o=-o,M=-M,P=-P,u=-u);let g=1-l;if(u<.9995){const d=Math.acos(u),z=Math.sin(d);g=Math.sin(g*d)/z,l=Math.sin(l*d)/z,y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l}else{y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l;const d=1/Math.sqrt(y*y+e*e+r*r+c*c);y*=d,e*=d,r*=d,c*=d}}t[s]=y,t[s+1]=e,t[s+2]=r,t[s+3]=c}static multiplyQuaternionsFlat(t,s,i,n,h,x){const l=i[n],y=i[n+1],e=i[n+2],r=i[n+3],c=h[x],_=h[x+1],o=h[x+2],M=h[x+3];return t[s]=l*M+r*c+y*o-e*_,t[s+1]=y*M+r*_+e*c-l*o,t[s+2]=e*M+r*o+l*_-y*c,t[s+3]=r*M-l*c-y*_-e*o,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,s,i,n){return this._x=t,this._y=s,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,s=!0){const i=t._x,n=t._y,h=t._z,x=t._order,l=Math.cos,y=Math.sin,e=l(i/2),r=l(n/2),c=l(h/2),_=y(i/2),o=y(n/2),M=y(h/2);switch(x){case"XYZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"YXZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"ZXY":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"ZYX":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"YZX":this._x=_*r*c+e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c-_*o*M;break;case"XZY":this._x=_*r*c-e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c+_*o*M;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+x)}return s===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,s){const i=s/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const s=t.elements,i=s[0],n=s[4],h=s[8],x=s[1],l=s[5],y=s[9],e=s[2],r=s[6],c=s[10],_=i+l+c;if(_>0){const o=.5/Math.sqrt(_+1);this._w=.25/o,this._x=(r-y)*o,this._y=(h-e)*o,this._z=(x-n)*o}else if(i>l&&i>c){const o=2*Math.sqrt(1+i-l-c);this._w=(r-y)/o,this._x=.25*o,this._y=(n+x)/o,this._z=(h+e)/o}else if(l>c){const o=2*Math.sqrt(1+l-i-c);this._w=(h-e)/o,this._x=(n+x)/o,this._y=.25*o,this._z=(y+r)/o}else{const o=2*Math.sqrt(1+c-i-l);this._w=(x-n)/o,this._x=(h+e)/o,this._y=(y+r)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(t,s){let i=t.dot(s)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*s.z-t.z*s.y,this._y=t.z*s.x-t.x*s.z,this._z=t.x*s.y-t.y*s.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(I(this.dot(t),-1,1)))}rotateTowards(t,s){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,s/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,s){const i=t._x,n=t._y,h=t._z,x=t._w,l=s._x,y=s._y,e=s._z,r=s._w;return this._x=i*r+x*l+n*e-h*y,this._y=n*r+x*y+h*l-i*e,this._z=h*r+x*e+i*y-n*l,this._w=x*r-i*l-n*y-h*e,this._onChangeCallback(),this}slerp(t,s){let i=t._x,n=t._y,h=t._z,x=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,h=-h,x=-x,l=-l);let y=1-s;if(l<.9995){const e=Math.acos(l),r=Math.sin(e);y=Math.sin(y*e)/r,s=Math.sin(s*e)/r,this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this._onChangeCallback()}else this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this.normalize();return this}slerpQuaternions(t,s,i){return this.copy(t).slerp(s,i)}random(){const t=2*Math.PI*Math.random(),s=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),h=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),h*Math.sin(s),h*Math.cos(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,s=0){return this._x=t[s],this._y=t[s+1],this._z=t[s+2],this._w=t[s+3],this._onChangeCallback(),this}toArray(t=[],s=0){return t[s]=this._x,t[s+1]=this._y,t[s+2]=this._z,t[s+3]=this._w,t}fromBufferAttribute(t,s){return this._x=t.getX(s),this._y=t.getY(s),this._z=t.getZ(s),this._w=t.getW(s),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,s=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=s,this.z=i}set(t,s,i){return i===void 0&&(i=this.z),this.x=t,this.y=s,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,s){switch(t){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,s){return this.x=t.x+s.x,this.y=t.y+s.y,this.z=t.z+s.z,this}addScaledVector(t,s){return this.x+=t.x*s,this.y+=t.y*s,this.z+=t.z*s,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,s){return this.x=t.x-s.x,this.y=t.y-s.y,this.z=t.z-s.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,s){return this.x=t.x*s.x,this.y=t.y*s.y,this.z=t.z*s.z,this}applyEuler(t){return this.applyQuaternion($.setFromEuler(t))}applyAxisAngle(t,s){return this.applyQuaternion($.setFromAxisAngle(t,s))}applyMatrix3(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[3]*i+h[6]*n,this.y=h[1]*s+h[4]*i+h[7]*n,this.z=h[2]*s+h[5]*i+h[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const s=this.x,i=this.y,n=this.z,h=t.elements,x=1/(h[3]*s+h[7]*i+h[11]*n+h[15]);return this.x=(h[0]*s+h[4]*i+h[8]*n+h[12])*x,this.y=(h[1]*s+h[5]*i+h[9]*n+h[13])*x,this.z=(h[2]*s+h[6]*i+h[10]*n+h[14])*x,this}applyQuaternion(t){const s=this.x,i=this.y,n=this.z,h=t.x,x=t.y,l=t.z,y=t.w,e=2*(x*n-l*i),r=2*(l*s-h*n),c=2*(h*i-x*s);return this.x=s+y*e+x*c-l*r,this.y=i+y*r+l*e-h*c,this.z=n+y*c+h*r-x*e,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[4]*i+h[8]*n,this.y=h[1]*s+h[5]*i+h[9]*n,this.z=h[2]*s+h[6]*i+h[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,s){return this.x=I(this.x,t.x,s.x),this.y=I(this.y,t.y,s.y),this.z=I(this.z,t.z,s.z),this}clampScalar(t,s){return this.x=I(this.x,t,s),this.y=I(this.y,t,s),this.z=I(this.z,t,s),this}clampLength(t,s){const i=this.length();return this.divideScalar(i||1).multiplyScalar(I(i,t,s))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,s){return this.x+=(t.x-this.x)*s,this.y+=(t.y-this.y)*s,this.z+=(t.z-this.z)*s,this}lerpVectors(t,s,i){return this.x=t.x+(s.x-t.x)*i,this.y=t.y+(s.y-t.y)*i,this.z=t.z+(s.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,s){const i=t.x,n=t.y,h=t.z,x=s.x,l=s.y,y=s.z;return this.x=n*y-h*l,this.y=h*x-i*y,this.z=i*l-n*x,this}projectOnVector(t){const s=t.lengthSq();if(s===0)return this.set(0,0,0);const i=t.dot(this)/s;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return G.copy(this).projectOnVector(t),this.sub(G)}reflect(t){return this.sub(G.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const s=Math.sqrt(this.lengthSq()*t.lengthSq());if(s===0)return Math.PI/2;const i=this.dot(t)/s;return Math.acos(I(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const s=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return s*s+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,s,i){const n=Math.sin(s)*t;return this.x=n*Math.sin(i),this.y=Math.cos(s)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,s,i){return this.x=t*Math.sin(s),this.y=i,this.z=t*Math.cos(s),this}setFromMatrixPosition(t){const s=t.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this}setFromMatrixScale(t){const s=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=s,this.y=i,this.z=n,this}setFromMatrixColumn(t,s){return this.fromArray(t.elements,s*4)}setFromMatrix3Column(t,s){return this.fromArray(t.elements,s*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,s=0){return this.x=t[s],this.y=t[s+1],this.z=t[s+2],this}toArray(t=[],s=0){return t[s]=this.x,t[s+1]=this.y,t[s+2]=this.z,t}fromBufferAttribute(t,s){return this.x=t.getX(s),this.y=t.getY(s),this.z=t.getZ(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,s=Math.random()*2-1,i=Math.sqrt(1-s*s);return this.x=i*Math.cos(t),this.y=s,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const G=new F,$=new ht,Z=-3.43,Y=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],L=2*Math.PI,nt=new F(0,1,0),U=[.04,.53,.16,.66,.36],O=a=>(U[a]??(a-U.length)*.382+.13)*L/Y[a][2];function N(a){return new F(.052*Math.sin(a*8)*a,Z+a*6.54,.065*Math.sin(a*11)*a)}function et(a,t){const[s,i,n]=Y[a],h=N((s-Z)/6.54),x=i*(a<2?.132:a<U.length?.179:.2),l=t*L/n+O(a),y=new F(Math.cos(l),0,Math.sin(l)),e=h.clone().addScaledVector(y,i);return e.y-=x,{angle:l,direction:y,at:r=>W(h,e,x*.19,r)}}function W(a,t,s,i){const n=a.clone().lerp(t,i);return n.y+=s*Math.sin(Math.PI*i),n}class B{constructor(t,s){this.values=new Float32Array(t*s),this.stride=s,this.length=0}push(...t){if(this.length+t.length>this.values.length){const s=new Float32Array(this.values.length*2);s.set(this.values),this.values=s}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function J(a){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function rt(a){const t=J(27199),s=J(10871),i=J(32801),n=new B(a?186e3:255e3,12),h=new B(a?77e3:11e4,12),x=new B(a?88e3:25e4,6),l=new B(a?14e3:26e3,6),y=a?.86:.91,e=new F,r=new F,c=new F;function _(u,g,d,z,p,m){e.subVectors(g,u).cross(r.subVectors(d,u)).normalize();for(const w of[u,g,d])n.push(w.x,w.y,w.z,e.x,e.y,e.z,m,0,z.x,z.y,z.z,p)}function o(u,g,d,z){const p=Array.from({length:z},(w,f)=>.98+.1*Math.cos(f*L*3/z+.19));let m;for(let w=0;w<=d;w++){const f=w/d,T=u(f),A=u(Math.min(1,f+.02)).sub(u(Math.max(0,f-.02))).normalize(),E=(Math.abs(A.y)>.9?new F(1,0,0):nt).clone().cross(A).normalize(),Q=A.clone().cross(E),C=p.map((k,q)=>{const V=q*L/z,S=g(f)*k*(1+.08*Math.sin(f*31+q*2.1));return T.clone().addScaledVector(E,Math.cos(V)*S).addScaledVector(Q,Math.sin(V)*S)});if(m)for(let k=0;k<z;k++){const q=(k+1)%z,V=.3+.48*p[k]+.16*s();c.copy(m[k]).lerp(C[q],.5);const S=i();_(m[k],C[k],C[q],c,S,V),_(m[k],C[q],m[q],c,S,V)}m=C}}function M(u,g,d,z,p,m){const w=u.clone().add(g),f=w.y-Z;f<.083&&(w.y=Z+Math.max(0,.093*Math.exp((f-.083)/.083)-.01));const T=d.clone().multiplyScalar(z);if(h.push(u.x,u.y,u.z,w.x-u.x,w.y-u.y,w.z-u.z,T.x,T.y,T.z,p,m,i()),m>.18){const A=a?2:4;for(let E=0;E<A;E++){const Q=.18+.8*s()**.65,C=u.clone().lerp(w,Q).addScaledVector(T,(s()-.5)*Math.sin(Q*Math.PI)*1.7),k=C.y+.008+s()*.014,q=.28+.72*m*(.43+.57*s())*(.57+.43*Q),V=s(),S=i();(S>=y?l:x).push(C.x,k,C.z,q,V,S)}}}function P(u,g,d,z,p,m,w=1,f=!1){const T=C=>W(u,g,d,C),A=g.clone().sub(u).normalize(),E=new F(-A.z,0,A.x).normalize(),Q=Math.min(z,u.distanceTo(g)*1.67);o(T,C=>Q*(.025*(1-C)**1.5+.003),a?2:3,5);for(let C=0;C<m;C++){const k=(C+.5)/m,q=T(k+Math.sin(C*2.39996)*.11/m),V=(.27-.17*k)*Q*(.62+.38*Math.sin(Math.PI*k)**.62);for(const S of[-1,1])for(let b=0;b<3;b++){const X=A.clone().multiplyScalar(V*(.62+.075*((C+b)%3))).addScaledVector(E,S*V*(.89-.16*b));X.y+=V*(.38-.37*b),f&&b===2&&(X.y-=.205*k**5),X.applyAxisAngle(A,Math.sin(C*2.39996+b*1.53+S*1.91)*.14);const K=new F(-X.z,.16*S*V,X.x).normalize(),R=p*(.73+.27*s()),j=R*(b===0?.98:b===1?.58:.19)*(.45+.55*k)*w;M(q,X,K,V*(.081-.011*b),R,j)}}}o(N,u=>.092*(1-u)**.78+.008+.039*Math.exp(-u*38),42,15),Y.forEach(([,u,g],d)=>{const z=d<U.length,p=d<2,m=d+1;for(let w=0;w<g;w++){const{angle:f,direction:T,at:A}=et(d,w),E=new F(-T.z,0,T.x),Q=m<Y.length?.5-.5*Math.cos((f-O(m))*Y[m][2]):1,C=(z?.43:.57)+.17*(.5+.5*Math.cos(f+.65))+(z?.44:.34)*Q+.08*s();o(A,q=>u*((z?.018:.033)*(1-q)**1.4+.003),8,7),P(A(z?.43:.54),A(1),u*.012,u*(z?.76:.92),C,z?a?9:12:a?11:15,1,d===0);const k=4;for(let q=0;q<k;q++)for(const V of[-1,1]){const S=q%2===1,b=q/(k-1),X=z?.044:.025,K=.21+.61*b+V*X*(1-b),R=A(K),j=u*(.43-.23*b),D=R.clone().addScaledVector(T,j*(.61+.12*b)).addScaledVector(E,V*j*.76);D.y-=j*(p?.202+.11*b:z?.31+.13*b:.44+.14*b),p&&(D.y=Math.max(D.y,Z+.112+.09*(1-b)));const v=C*(.74+.26*s());P(R,D,j*.046,u*((z?.74:.84)-.38*b),v*(S?1:z?.68:.8),z?a?5:7:a?7:10);const tt=W(R,D,j*.046,.58),H=tt.clone().lerp(D,S?.71:.43).addScaledVector(E,-V*j*(S?.28:.2));H.y-=j*(p?S?.25:.15:S?.38:.22),p&&(H.y=Math.max(H.y,Z+(S?.047:.13))),P(tt,H,j*.025,u*((z?.49:.56)-.22*b),v*(S?1.07:.77),z?a?3:4:a?4:6,S?1.23:.89)}}});for(let u=0;u<Y.length;u++){const[g,d]=Y[u];for(let z=0;z<3;z++){const p=z*L/3+u*1.618,m=N((g-Z)/6.54);m.y+=.1;const w=d*(.24+.16*t()),f=m.clone().add(new F(Math.cos(p)*w,-.21-w*.15,Math.sin(p)*w));P(m,f,.034,d*.6,.59+.26*t(),a?8:12,.86)}}for(let u=0;u<5;u++){const g=2.93+.12*t(),d=N((g-Z)/6.54),z=u*2.39996,p=.16+.13*t(),m=d.clone().add(new F(Math.cos(z)*p,-.08-.13*t(),Math.sin(z)*p));P(d,m,.012,.34,.81+.15*t(),a?6:9)}for(const[u,g,d]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let z=0;z<7;z++){const p=d+z*L/7+(t()-.5)*.28,m=N((u-Z)/6.54);m.y+=(t()-.5)*.16;const w=g*(.76+.34*t()),f=m.clone().add(new F(Math.cos(p)*w,-.14-w*.22,Math.sin(p)*w)),T=.62+.28*t();P(m,f,.026,g*1.09,T,a?8:12,.9);const A=W(m,f,.026,.54),E=A.clone().lerp(f,.68);E.x+=Math.sin(p)*w*.21,E.z-=Math.cos(p)*w*.21,E.y-=.063,P(A,E,.012,g*.58,T*.9,a?5:8,.9)}return{bark:n.finish(),needles:h.finish(),sparks:l.finish(),frost:x.finish()}}self.onmessage=({data:a})=>{const t=rt(a);self.postMessage(t,Object.values(t).map(s=>s.buffer))}})();
`,pi=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",Ui],{type:"text/javascript;charset=utf-8"});function Fn(s){let t;try{if(t=pi&&(self.URL||self.webkitURL).createObjectURL(pi),!t)throw"";const e=new Worker(t,{name:s?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(Ui),{name:s?.name})}}function Pn(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dn(...s){s=Pn(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(s,t,e){return Math.max(t,Math.min(e,s))}class $n{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,a,n,l){let r=i[o+0],h=i[o+1],u=i[o+2],p=i[o+3],f=a[n+0],c=a[n+1],m=a[n+2],w=a[n+3];if(p!==w||r!==f||h!==c||u!==m){let v=r*f+h*c+u*m+p*w;v<0&&(f=-f,c=-c,m=-m,w=-w,v=-v);let M=1-l;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);M=Math.sin(M*g)/x,l=Math.sin(l*g)/x,r=r*M+f*l,h=h*M+c*l,u=u*M+m*l,p=p*M+w*l}else{r=r*M+f*l,h=h*M+c*l,u=u*M+m*l,p=p*M+w*l;const g=1/Math.sqrt(r*r+h*h+u*u+p*p);r*=g,h*=g,u*=g,p*=g}}t[e]=r,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,o,a,n){const l=i[o],r=i[o+1],h=i[o+2],u=i[o+3],p=a[n],f=a[n+1],c=a[n+2],m=a[n+3];return t[e]=l*m+u*p+r*c-h*f,t[e+1]=r*m+u*f+h*p-l*c,t[e+2]=h*m+u*c+l*f-r*p,t[e+3]=u*m-l*p-r*f-h*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,a=t._z,n=t._order,l=Math.cos,r=Math.sin,h=l(i/2),u=l(o/2),p=l(a/2),f=r(i/2),c=r(o/2),m=r(a/2);switch(n){case"XYZ":this._x=f*u*p+h*c*m,this._y=h*c*p-f*u*m,this._z=h*u*m+f*c*p,this._w=h*u*p-f*c*m;break;case"YXZ":this._x=f*u*p+h*c*m,this._y=h*c*p-f*u*m,this._z=h*u*m-f*c*p,this._w=h*u*p+f*c*m;break;case"ZXY":this._x=f*u*p-h*c*m,this._y=h*c*p+f*u*m,this._z=h*u*m+f*c*p,this._w=h*u*p-f*c*m;break;case"ZYX":this._x=f*u*p-h*c*m,this._y=h*c*p+f*u*m,this._z=h*u*m-f*c*p,this._w=h*u*p+f*c*m;break;case"YZX":this._x=f*u*p+h*c*m,this._y=h*c*p+f*u*m,this._z=h*u*m-f*c*p,this._w=h*u*p-f*c*m;break;case"XZY":this._x=f*u*p-h*c*m,this._y=h*c*p-f*u*m,this._z=h*u*m+f*c*p,this._w=h*u*p+f*c*m;break;default:Dn("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],a=e[8],n=e[1],l=e[5],r=e[9],h=e[2],u=e[6],p=e[10],f=i+l+p;if(f>0){const c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(u-r)*c,this._y=(a-h)*c,this._z=(n-o)*c}else if(i>l&&i>p){const c=2*Math.sqrt(1+i-l-p);this._w=(u-r)/c,this._x=.25*c,this._y=(o+n)/c,this._z=(a+h)/c}else if(l>p){const c=2*Math.sqrt(1+l-i-p);this._w=(a-h)/c,this._x=(o+n)/c,this._y=.25*c,this._z=(r+u)/c}else{const c=2*Math.sqrt(1+p-i-l);this._w=(n-o)/c,this._x=(a+h)/c,this._y=(r+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,a=t._z,n=t._w,l=e._x,r=e._y,h=e._z,u=e._w;return this._x=i*u+n*l+o*h-a*r,this._y=o*u+n*r+a*l-i*h,this._z=a*u+n*h+i*r-o*l,this._w=n*u-i*l-o*r-a*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,o=t._y,a=t._z,n=t._w,l=this.dot(t);l<0&&(i=-i,o=-o,a=-a,n=-n,l=-l);let r=1-e;if(l<.9995){const h=Math.acos(l),u=Math.sin(h);r=Math.sin(r*h)/u,e=Math.sin(e*h)/u,this._x=this._x*r+i*e,this._y=this._y*r+o*e,this._z=this._z*r+a*e,this._w=this._w*r+n*e,this._onChangeCallback()}else this._x=this._x*r+i*e,this._y=this._y*r+o*e,this._z=this._z*r+a*e,this._w=this._w*r+n*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(t=0,e=0,i=0){K.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fi.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fi.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*o,this.y=a[1]*e+a[4]*i+a[7]*o,this.z=a[2]*e+a[5]*i+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,a=t.elements,n=1/(a[3]*e+a[7]*i+a[11]*o+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*o+a[12])*n,this.y=(a[1]*e+a[5]*i+a[9]*o+a[13])*n,this.z=(a[2]*e+a[6]*i+a[10]*o+a[14])*n,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,a=t.x,n=t.y,l=t.z,r=t.w,h=2*(n*o-l*i),u=2*(l*e-a*o),p=2*(a*i-n*e);return this.x=e+r*h+n*p-l*u,this.y=i+r*u+l*h-a*p,this.z=o+r*p+a*u-n*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*o,this.y=a[1]*e+a[5]*i+a[9]*o,this.z=a[2]*e+a[6]*i+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,a=t.z,n=e.x,l=e.y,r=e.z;return this.x=o*r-a*l,this.y=a*n-i*r,this.z=i*l-o*n,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return as.copy(this).projectOnVector(t),this.sub(as)}reflect(t){return this.sub(as.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const as=new K,fi=new $n,Ct=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],rs=Ct,te=2*Math.PI,Rn=new K(0,1,0),qe=[.04,.53,.16,.66,.36],Oi=s=>(qe[s]??(s-qe.length)*.382+.13)*te/Ct[s][2];function ve(s){return new K(.052*Math.sin(s*8)*s,N+s*6.54,.065*Math.sin(s*11)*s)}function Ni(s,t){const[e,i,o]=Ct[s],a=ve((e-N)/6.54),n=i*(s<2?.132:s<qe.length?.179:.2),l=t*te/o+Oi(s),r=new K(Math.cos(l),0,Math.sin(l)),h=a.clone().addScaledVector(r,i);return h.y-=n,{angle:l,direction:r,at:u=>je(a,h,n*.19,u)}}function Zi(s,t,e=1,i=.06){const{direction:o,at:a}=Ni(s,t),n=a(Math.min(1.06,e));return e>1&&n.addScaledVector(o,Ct[s][1]*(e-1)),n.y+=i,n}function je(s,t,e,i){const o=s.clone().lerp(t,i);return o.y+=e*Math.sin(Math.PI*i),o}class $e{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){const e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function ls(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function hs(s){const t=ls(27199),e=ls(10871),i=ls(32801),o=new $e(s?186e3:255e3,12),a=new $e(s?77e3:11e4,12),n=new $e(s?88e3:25e4,6),l=new $e(s?14e3:26e3,6),r=s?.86:.91,h=new K,u=new K,p=new K;function f(v,M,g,x,k,y){h.subVectors(M,v).cross(u.subVectors(g,v)).normalize();for(const z of[v,M,g])o.push(z.x,z.y,z.z,h.x,h.y,h.z,y,0,x.x,x.y,x.z,k)}function c(v,M,g,x){const k=Array.from({length:x},(z,L)=>.98+.1*Math.cos(L*te*3/x+.19));let y;for(let z=0;z<=g;z++){const L=z/g,S=v(L),A=v(Math.min(1,L+.02)).sub(v(Math.max(0,L-.02))).normalize(),E=(Math.abs(A.y)>.9?new K(1,0,0):Rn).clone().cross(A).normalize(),$=A.clone().cross(E),F=k.map((D,C)=>{const R=C*te/x,H=M(L)*D*(1+.08*Math.sin(L*31+C*2.1));return S.clone().addScaledVector(E,Math.cos(R)*H).addScaledVector($,Math.sin(R)*H)});if(y)for(let D=0;D<x;D++){const C=(D+1)%x,R=.3+.48*k[D]+.16*e();p.copy(y[D]).lerp(F[C],.5);const H=i();f(y[D],F[D],F[C],p,H,R),f(y[D],F[C],y[C],p,H,R)}y=F}}function m(v,M,g,x,k,y){const z=v.clone().add(M),L=z.y-N;L<.083&&(z.y=N+Math.max(0,.093*Math.exp((L-.083)/.083)-.01));const S=g.clone().multiplyScalar(x);if(a.push(v.x,v.y,v.z,z.x-v.x,z.y-v.y,z.z-v.z,S.x,S.y,S.z,k,y,i()),y>.18){const A=s?2:4;for(let E=0;E<A;E++){const $=.18+.8*e()**.65,F=v.clone().lerp(z,$).addScaledVector(S,(e()-.5)*Math.sin($*Math.PI)*1.7),D=F.y+.008+e()*.014,C=.28+.72*y*(.43+.57*e())*(.57+.43*$),R=e(),H=i();(H>=r?l:n).push(F.x,D,F.z,C,R,H)}}}function w(v,M,g,x,k,y,z=1,L=!1){const S=F=>je(v,M,g,F),A=M.clone().sub(v).normalize(),E=new K(-A.z,0,A.x).normalize(),$=Math.min(x,v.distanceTo(M)*1.67);c(S,F=>$*(.025*(1-F)**1.5+.003),s?2:3,5);for(let F=0;F<y;F++){const D=(F+.5)/y,C=S(D+Math.sin(F*2.39996)*.11/y),R=(.27-.17*D)*$*(.62+.38*Math.sin(Math.PI*D)**.62);for(const H of[-1,1])for(let _=0;_<3;_++){const I=A.clone().multiplyScalar(R*(.62+.075*((F+_)%3))).addScaledVector(E,H*R*(.89-.16*_));I.y+=R*(.38-.37*_),L&&_===2&&(I.y-=.205*D**5),I.applyAxisAngle(A,Math.sin(F*2.39996+_*1.53+H*1.91)*.14);const j=new K(-I.z,.16*H*R,I.x).normalize(),U=k*(.73+.27*e()),O=U*(_===0?.98:_===1?.58:.19)*(.45+.55*D)*z;m(C,I,j,R*(.081-.011*_),U,O)}}}c(ve,v=>.092*(1-v)**.78+.008+.039*Math.exp(-v*38),42,15),Ct.forEach(([,v,M],g)=>{const x=g<qe.length,k=g<2,y=g+1;for(let z=0;z<M;z++){const{angle:L,direction:S,at:A}=Ni(g,z),E=new K(-S.z,0,S.x),$=y<Ct.length?.5-.5*Math.cos((L-Oi(y))*Ct[y][2]):1,F=(x?.43:.57)+.17*(.5+.5*Math.cos(L+.65))+(x?.44:.34)*$+.08*e();c(A,C=>v*((x?.018:.033)*(1-C)**1.4+.003),8,7),w(A(x?.43:.54),A(1),v*.012,v*(x?.76:.92),F,x?s?9:12:s?11:15,1,g===0);const D=4;for(let C=0;C<D;C++)for(const R of[-1,1]){const H=C%2===1,_=C/(D-1),I=x?.044:.025,j=.21+.61*_+R*I*(1-_),U=A(j),O=v*(.43-.23*_),G=U.clone().addScaledVector(S,O*(.61+.12*_)).addScaledVector(E,R*O*.76);G.y-=O*(k?.202+.11*_:x?.31+.13*_:.44+.14*_),k&&(G.y=Math.max(G.y,N+.112+.09*(1-_)));const X=F*(.74+.26*e());w(U,G,O*.046,v*((x?.74:.84)-.38*_),X*(H?1:x?.68:.8),x?s?5:7:s?7:10);const _t=je(U,G,O*.046,.58),at=_t.clone().lerp(G,H?.71:.43).addScaledVector(E,-R*O*(H?.28:.2));at.y-=O*(k?H?.25:.15:H?.38:.22),k&&(at.y=Math.max(at.y,N+(H?.047:.13))),w(_t,at,O*.025,v*((x?.49:.56)-.22*_),X*(H?1.07:.77),x?s?3:4:s?4:6,H?1.23:.89)}}});for(let v=0;v<Ct.length;v++){const[M,g]=Ct[v];for(let x=0;x<3;x++){const k=x*te/3+v*1.618,y=ve((M-N)/6.54);y.y+=.1;const z=g*(.24+.16*t()),L=y.clone().add(new K(Math.cos(k)*z,-.21-z*.15,Math.sin(k)*z));w(y,L,.034,g*.6,.59+.26*t(),s?8:12,.86)}}for(let v=0;v<5;v++){const M=2.93+.12*t(),g=ve((M-N)/6.54),x=v*2.39996,k=.16+.13*t(),y=g.clone().add(new K(Math.cos(x)*k,-.08-.13*t(),Math.sin(x)*k));w(g,y,.012,.34,.81+.15*t(),s?6:9)}for(const[v,M,g]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let x=0;x<7;x++){const k=g+x*te/7+(t()-.5)*.28,y=ve((v-N)/6.54);y.y+=(t()-.5)*.16;const z=M*(.76+.34*t()),L=y.clone().add(new K(Math.cos(k)*z,-.14-z*.22,Math.sin(k)*z)),S=.62+.28*t();w(y,L,.026,M*1.09,S,s?8:12,.9);const A=je(y,L,.026,.54),E=A.clone().lerp(L,.68);E.x+=Math.sin(k)*z*.21,E.z-=Math.cos(k)*z*.21,E.y-=.063,w(A,E,.012,M*.58,S*.9,s?5:8,.9)}return{bark:o.finish(),needles:a.finish(),sparks:l.finish(),frost:n.finish()}}function Re(s,t,e,i=!1){const o=e.reduce((l,[,r])=>l+r,0),a=i?new Fo(t,o):new Po(t,o);let n=0;for(const[l,r]of e)s.setAttribute(l,new Do(a,r,n)),n+=r;return s}function Bn({bark:s,needles:t,sparks:e,frost:i},o){const a=Re(new ot,s,[["position",3],["normal",3],["style",2],["piece",4]]),n=Re(new xs,t,[["root",3],["aim",3],["edge",3],["needleStyle",3]],!0);n.setAttribute("position",new Eo([0,0,0,.28,-1,0,.28,1,0,1,0,0],3)),n.setIndex([0,1,2,1,3,2]),n.instanceCount=t.length/12;const l=[["position",3],["style",2],["piece",1]];return[mi(a,o,!0),mi(n,o,!1),gi(Re(new ot,e,l),o,!0),gi(Re(new ot,i,l),o,!1),Qn(o)]}const Fs=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function mi(s,t,e){const i=new tt(s,new V({side:_s,uniforms:t,vertexShader:`
      ${e?"attribute vec2 style; attribute vec4 piece;":`
        attribute vec3 root, aim, edge, needleStyle;
        varying float vBlade;
      `}
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      ${Gt}
      void main() {
        ${e?`
          vec3 home = position;
          vec3 n = normal;
          vec4 fragment = piece;
          vec2 pigment = style;
        `:`
          vec3 home = root + aim * position.x + edge * position.y;
          vec3 n = normalize(cross(aim, edge));
          vec4 fragment = vec4(root + .28 * aim, needleStyle.z);
          vec2 pigment = needleStyle.xy;
          vBlade = position.x;
        `}
        vec3 p = home;
        float spread = uWeights.y + uWeights.z;
        if (spread > .0001) {
          float angle = spread * (fragment.w - .5) * 9.;
          mat2 tumble = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
          vec3 offset = home - fragment.xyz;
          offset.xy = tumble * offset.xy;
          n.xy = tumble * n.xy;
          // Pieces keep their full size while they leave, then break into sparks.
          float size = 1. - smoothstep(.22, .74, spread);
          p = flyFromTree(fragment.xyz, fragment.w, 1.) + offset * size;
        }
        vec4 eye = modelViewMatrix * vec4(p, 1.);
        vPosition = home;
        vNormal = n;
        vShade = pigment.x;
        vSnow = pigment.y;
        vNear = eye.z - modelViewMatrix[3].z;
        gl_Position = projectionMatrix * eye;
      }`,fragmentShader:`
      uniform float uCover, uBuild;
      uniform vec3 uLow, uHigh;
      varying vec3 vNormal, vPosition;
      varying float vShade, vSnow, vNear;
      ${e?"":"varying float vBlade;"}
      ${Fs}
      void main() {
        float visibility = reveal(vPosition.y);
        if (visibility < 1. && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > visibility) discard;
        vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
        float key = max(0., dot(n, normalize(vec3(-.44, .81, .38))));
        float near = smoothstep(-.95, 1.17, vNear);
        ${e?`
          float rill = .84 + .16 * sin(atan(vPosition.z, vPosition.x) * 26. + vPosition.y * 6.);
          float grain = rill * (.92 + .08 * sin(vPosition.y * 62. + vPosition.x * 93.));
          float water = .56 + .44 * smoothstep(-3.43, -3.17, vPosition.y);
          vec3 color = mix(vec3(.126, .068, .092), vec3(.28, .139, .173), key * .52 + vShade * .26);
          color = mix(color, uLow * vec3(.69, .57, .63), .49 * smoothstep(.22, .62, length(vPosition.xz)));
          gl_FragColor = vec4(color * grain * water, 1.);
        `:`
          float tip = step(.28, vBlade);
          float snow = vSnow * mix(.59, 1., tip);
          float shade = vShade * mix(.79, 1., tip);
          vec3 tone = mix(uLow * vec3(.49, .34, .44), uHigh, clamp(snow * .78 + key * .20, 0., 1.));
          tone += vec3(1., .85, .81) * (.34 * snow * snow + .13 * key * snow);
          float lower = 1. - smoothstep(.75, 1.65, vPosition.y);
          float exposed = smoothstep(.23, .80, .55 * shade + .32 * key + .13 * near);
          // The same sprig carries frosted tips above its shaded base and underside.
          vec3 shadow = mix(vec3(.72, .47, .61), vec3(1.06, 1., 1.), exposed);
          float span = mix(2.20, .23, smoothstep(-2.25, 3.04, vPosition.y));
          float inside = 1. - smoothstep(span * .15, span * .61, length(vPosition.xz));
          vec3 occlusion = mix(vec3(1.), vec3(.86, .71, .81), inside * (1. - .58 * exposed));
          gl_FragColor = vec4(tone * mix(vec3(1.), shadow, lower) * occlusion * (.53 + .43 * near), 1.);
        `}
      }`}));return i.frustumCulled=!1,i}function gi(s,t,e){return new wt(s,new V({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      attribute float piece;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      ${Gt}
      ${Fs}
      void main() {
        float cloud = uWeights.z;
        float heart = uWeights.y;
        vec4 home = modelViewMatrix * vec4(position, 1.);
        vec4 eye = modelViewMatrix * vec4(flyFromTree(position, piece, 1.), 1.);
        float near = smoothstep(-1.54, 1.1, home.z - modelViewMatrix[3].z);
        vShade = style.x * (.54 + .46 * near);
        vSpark = ${e?"smoothstep(.996, .9996, piece)":"0."};
        vOpen = smoothstep(.015, .48, cloud);
        vec2 streak = eye.xy - home.xy;
        vAngle = atan(streak.y, streak.x + .0001);
        float twinkle = .72 + .28 * sin(uFlightTime * (2.1 + style.y * 3.) + piece * 163.);
        float pop = 4. * cloud * (1. - cloud);
        float size = .68 + 1.05 * pow(style.y, 2.2);
        ${e?`
          float mote = smoothstep(.972, .993, piece);
          vMote = mote;
          // Every launched spark reads as a bold grain; a fifth become star flares.
          size += (cloud + heart * .6) * (1.7 + 2.2 * style.y + 6.2 * mote + vSpark * (6.5 + 4.1 * twinkle));
          size += pop * (vSpark * 7.4 + 2.6 * mote + .9);
          vShow = reveal(position.y) * mix(1., .70 + .18 * style.x + .22 * twinkle, vOpen);
        `:`
          vMote = 0.;
          size += pop * .21 * style.y;
          vShow = reveal(position.y) * (1. - smoothstep(.035 + .10 * piece, .32 + .20 * piece, cloud + heart));
        `}
        gl_Position = projectionMatrix * eye;
        float perspective = mix(clamp(14.5 / -eye.z, .58, 1.22), clamp(15. / -eye.z, .49, 1.83), vOpen);
        gl_PointSize = max(1., uDpr * size * perspective);
      }`,fragmentShader:`
      uniform vec3 uLow, uHigh;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      void main() {
        vec2 p = 2. * gl_PointCoord - 1.;
        float d = dot(p, p);
        vec3 tint = mix(uLow * .90, mix(uHigh, vec3(1., .91, .89), .68), clamp((vShade - .08) * 1.94, 0., 1.));
        tint = mix(tint, vec3(1., .93, .90), .34 * smoothstep(.50, .92, vShade));
        float grain = exp(-3.4 * d) * (1. - smoothstep(.38, .90, d));
        float c = cos(vAngle), s = sin(vAngle);
        vec2 q = abs(mat2(c, -s, s, c) * p);
        float rays = max(exp(-28. * q.y - 4.8 * q.x), .48 * exp(-37. * q.x - 6. * q.y));
        float star = (exp(-24. * d) + .95 * rays + .06 * exp(-6.3 * d)) * (1. - smoothstep(.43, 1., d));
        float spark = vOpen * max(vSpark, .75 * vMote);
        tint = mix(tint, mix(uHigh, vec3(1., .91, .77), .64), spark * .50);
        float alpha = vShow * mix(.22 + .78 * smoothstep(.12, .75, vShade), 1., vOpen * .65) * mix(grain, star * 2.8, spark);
        gl_FragColor = vec4(tint, alpha);
      }`}))}function Qn(s){const t=new re(1.45,1.3).rotateX(-Math.PI/2).translate(0,N+.003,0);return new tt(t,new V({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      uniform vec3 uWeights;
      ${Fs}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * smoothstep(.73, 1., uWeights.x)
          * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}class In extends ne{constructor(t,e,i,o=!1,a){super(),this.uniforms={uCover:{value:1},uBuild:e.uBuild,uDpr:e.uDpr,uLow:e.uLow,uHigh:e.uHigh,...i};const n=r=>{this.add(...r),this.update(this.uniforms.uCover.value,i.uWeights.value.y+i.uWeights.value.z)},l=r=>{const h=Bn(r,this.uniforms);if(o||!a)return n(h);const u=new ne().add(...h);a(u).finally(()=>n(h))};if(o){l(hs(t));return}try{const r=new Fn;r.onmessage=({data:h})=>{r.terminate(),l(h)},r.onerror=h=>{h.preventDefault(),r.terminate(),l(hs(t))},r.postMessage(t)}catch{l(hs(t))}}update(t,e){this.visible=t>.001,this.uniforms.uCover.value=t,this.children.length&&(this.children[0].visible=this.children[1].visible=e<.74,this.children[3].visible=e<.52,this.children[4].visible=e<.27)}}const Hn="iceCrystal",yi={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function ks(s,{phone:t=!1,phoneOpacity:e=.34,core:i=null,coreStrength:o=1,rim:a="#cfe6ff",rimStrength:n=1}={}){const l={...s.glass};t&&Object.assign(l,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:e});const r=new $i({...l,flatShading:!0,depthWrite:!1}),h=new ae(a),u=new ae(s.spark.color).multiplyScalar(i?s.spark.intensity*o:0);return r.userData.rimColor=h,r.userData.coreColor=u,r.onBeforeCompile=p=>{p.uniforms.uRim={value:h},p.uniforms.uCore={value:u},p.uniforms.uCoreY={value:i??0},p.uniforms.uRimStrength={value:n},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uCoreY;
varying vec4 vCore;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCore = vec4((modelViewMatrix * instanceMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(instanceMatrix[0].xyz));
        #else
          vCore = vec4((modelViewMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(modelMatrix[0].xyz));
        #endif`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim, uCore;
uniform float uRimStrength;
varying vec4 vCore;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 eyeDir = normalize(vViewPosition);
        // Flat-shaded normals from derivatives can face away; orient them toward the eye.
        vec3 surface = dot(normal, eyeDir) < 0. ? -normal : normal;
        float facing = saturate(dot(surface, eyeDir));
        float fresnel = pow(1. - facing, 3.2);
        totalEmissiveRadiance += uRim * uRimStrength * (fresnel * .85 + pow(1. - facing, 9.) * 1.6);
        // Bend the view ray into the glass and measure how close it passes the spark core.
        vec3 ray = refract(-eyeDir, surface, .62);
        vec3 toCore = vCore.xyz + vViewPosition;
        float along = max(0., dot(toCore, ray));
        float miss = length(toCore - ray * along) / max(.001, vCore.w);
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),p.fragmentShader=p.fragmentShader.replace("#include <transmission_fragment>",So.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},r.customProgramCacheKey=()=>`crystal-${t}-${!!i}`,r}const Xi=Math.PI*2,{lerp:gt,smoothstep:vi}=As,zs=.288,Wn=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],wi=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],Gn=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],Rt=[...wi,...Gn].map(([s,t,e],i)=>{const o=Zi(s,t,.985,0),a=i>=wi.length,n=(.96-s*.012+.045*(i%3))*(a?.72:1),l=.58+.055*(i%4);return{point:o,size:n,flightSize:l,kind:e,color:i%3,yaw:-Math.atan2(o.z,o.x)+.42}});function xi(s,t,e){for(let i=0;i<10;i++){const o=(i%2?.056:.113)*t,a=i*Xi/10*(e?-1:1)+Math.PI/2;i===0?s.moveTo(Math.cos(a)*o,Math.sin(a)*o):s.lineTo(Math.cos(a)*o,Math.sin(a)*o)}return s.closePath(),s}function Yi(s=!1){const t=xi(new Bo,s?1.12:.92);return s&&t.holes.push(xi(new Qo,.86,!0)),new Io(t,{depth:s?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:s?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function jn(){const s=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Ho(s.map(([t,e])=>new ie(t,e)),20)}function qn(s){const t=new ti(.024,.028,.027,9).translate(0,.106,0),e=new ti(.0038,.0038,zs-.113,5).translate(0,(zs+.113)/2,0),i=new ei(.02,.0036,5,12).translate(0,.136,0),o=[t,e,i];s===2&&o.push(Yi(!0)),s===3&&o.push(new ei(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new Ss(.023,10,7).translate(0,-.093,0));const a=o.map(l=>l.index?l.toNonIndexed():l),n=ji(a);for(const l of new Set([...o,...a]))l.dispose();return n}class Vn extends ne{constructor(t,e=!1){super(),this.pose=new $o,this.anchors=new Float32Array(Rt.length*3),this.scatterGlintSize=e?2.85:2.65,this.flares=Vi(Float32Array.from(Rt.flatMap(({size:l},r)=>[r*1.873,18*l+6,.9+r%9*.17])),Float32Array.from(Rt.flatMap(({color:l})=>Wn[l])));const i=new Ks({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),o=ks({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:e}),a=new Ks({...t.ribbon,color:t.ornament.rim,side:_s}),n=[new Ro(.106,1),new Ss(.098,18,14),Yi(),jn()];this.batches=n.map((l,r)=>{const h=Rt.flatMap((f,c)=>f.kind===r?[c]:[]),u=new Js(l,[o,i,o,a][r],h.length),p=new Js(qn(r),a,h.length);return u.frustumCulled=!1,p.frustumCulled=!1,u.instanceMatrix.setUsage(Me),p.instanceMatrix.setUsage(Me),u.material===o&&h.forEach((f,c)=>u.setColorAt(c,new ae(t.ornament.crystal[Rt[f].color]))),this.add(u,p),{indices:h,mesh:u,trim:p}}),this.add(this.flares)}update(t,e,i,o,a){const n=i.z,l=1-vi(i.y,.04,.66);if(this.visible=(a+n)*l>.001,!this.visible)return;const r=this.flares.material.uniforms;r.uTime.value=t,r.uAlpha.value=gt(.24,.94,n),r.uFloor.value=gt(.18,.42,n),r.uSize.value=gt(1,this.scatterGlintSize,n);const h=this.flares.geometry.attributes.position,u=this.flares.geometry.attributes.visibility,{spin:p,sin:f,cos:c,radiusX:m,radiusZ:w}=e;for(const{indices:v,mesh:M,trim:g}of this.batches)v.forEach((x,k)=>{const{point:y,size:z,flightSize:L,yaw:S}=Rt[x],A=p+x*Xi/Rt.length+.75,E=x%2?.88:1.02,$=Math.sin(A)*m*E,F=Math.cos(A)*w*E,D=.36+Math.sin(x*2.4)*1.25+Math.sin(t*.76+x)*.12,C=Math.sin(t*(1.17+x%5*.11)+x*1.873)*gt(.095,.38,n),R=vi(o-(y.y+3.43)/6.64,-.05,.17),H=gt(R,1,n)*l,_=gt(z,L,n)*H,I=n*(1-n)*(1-n),U=(I*(2.6+x%5*.55)+i.y*l*1.5)/Math.max(.35,Math.hypot(y.x,y.z));this.pose.position.set(gt(y.x,$*c+F*f,n)+y.x*U,gt(y.y,D,n)+I*(1.3+y.y*.66),gt(y.z,F*c-$*f,n)+y.z*U),this.pose.position.toArray(this.anchors,x*3),this.pose.rotation.set(0,S+n*Math.sin(t*.62+x)*1.2,C,"YXZ"),this.pose.translateY(-zs*_),this.pose.scale.setScalar(_),this.pose.updateMatrix(),M.setMatrixAt(k,this.pose.matrix),g.setMatrixAt(k,this.pose.matrix),h.setXYZ(x,this.pose.position.x+f*.125*_,this.pose.position.y+gt(.013,.13*_,n),this.pose.position.z+c*.125*_),u.setX(x,H*gt(1,.59+.41*(1+Math.cos(A))/2,n))}),M.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;h.needsUpdate=u.needsUpdate=!0}}const Un=1e6,Bt=1e3,Ki=6,ee=12,On=new re(2,2),cs=new Wo,Nn=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,us=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${qi}

  float random(uint x) {
    x = ((x >> 16u) ^ x) * 0x45d9f3bu;
    x = ((x >> 16u) ^ x) * 0x45d9f3bu;
    return float((x >> 16u) ^ x) / 4294967296.;
  }
  vec3 noiseFor(uint id) {
    return vec3(random(id + 742u), random(id + 901042u), random(id + 3637221u));
  }
  vec3 spiral(float rise, float lane) {
    float h = clamp(rise - lane * .034, 0., 1.);
    float angle = rise * TAU * 3.25 + lane * TAU / 5. + .6;
    float radius = 2.9 * pow(1. - h, .84) + .07;
    return vec3(cos(angle) * radius, -3.42 + 6.56 * h, sin(angle) * radius);
  }
  const float GOLDEN = 2.3999632;
  const float FROND = .527;
  const float TRUNK = .562;
  const float INNER = .9936;

  struct Bough {
    float attach;
    float reach;
    float droop;
    float angle;
    float height;
    uint seed;
  };
  struct Spray {
    vec2 axis;
    vec2 crossAxis;
    float root;
    float width;
    float variation;
    bool center;
  };
  float branchCount(float level) {
    return ${Ki}. - floor(level / (TIERS - 1.) * 2.);
  }
  Bough boughPose(float level, float branch) {
    float h = level / (TIERS - 1.);
    uint seed = uint(level * 16. + branch);
    vec3 whorl = tierShape(level);
    // Stagger the whorls while keeping neighbouring lower limbs close in reach.
    float base = pow(1. - h, 4.);
    float azimuth = branch / branchCount(level) * TAU;
    float stagger = fract(branch * .618034 + level * .371) - .5;
    stagger = mix(stagger, .34 * cos(2. * azimuth + .65 * level - .80), .84 * base);
    float lift = (.17 + .10 * cos(azimuth + 1.07)) * base
      + stagger * (.56 + .31 * h - .16 * base) + (random(seed + 1301u) - .5) * .23;
    float reach = .94 + .18 * random(seed + 901u) + .59 * h * h - .13 * base;
    float phase = level * GOLDEN + .19 * (1. - h);
    return Bough(
      whorl.x + lift, whorl.y * reach, whorl.z,
      azimuth + phase + (random(seed + 163u) - .5) * (.27 + .21 * h) + uTurn,
      h, seed);
  }
  Spray boughSpray(Bough bough, float sprig, bool center) {
    float side = mod(sprig, 2.) * 2. - 1.;
    float rank = clamp((floor((sprig - 1.) * .5) + .42) / 5., 0., 1.);
    uint twig = bough.seed * 13u + uint(sprig);
    float variation = random(twig + 3321u);
    float length = center ? .88 : (.45 - .17 * rank) * (.71 + .49 * random(twig + 437u));
    float wing = center ? (random(bough.seed + 1789u) - .5) * .20 : side * (.37 - .15 * rank) * (.68 + .70 * variation);
    return Spray(vec2(length, wing), normalize(vec2(-wing, length)),
      center ? .028 : .15 + rank * .59 + (variation - .5) * .15,
      center ? .191 : .121 - .035 * rank, variation, center);
  }
  Bough interiorShoot(Bough bough) {
    bough.attach += .24 + .15 * random(bough.seed + 478u);
    bough.reach *= .75;
    bough.angle += .39;
    return bough;
  }
  // The fleecy surface and the projected light samples use the same swept lobe.
  vec3 sprayPoint(Bough bough, Spray spray, float t, vec2 across, vec3 fork) {
    float shape = pow(max(0., sin(3.14159265 * t)), .72);
    float longitude = spray.root + t * spray.axis.x + fork.x * .72;
    vec2 offset = vec2(spray.root, 0.) + t * spray.axis + fork.x * normalize(spray.axis)
      + fork.y * spray.crossAxis
      + spray.crossAxis * (across.x * shape * spray.width);
    offset.y += (random(bough.seed + 2101u) - .5) * .108 * longitude * longitude;
    float curtain = max(0., (longitude - .66) / .42);
    float pitch = .25 + .30 * random(bough.seed + 1917u);
    float fall = bough.droop * (pitch * longitude + .12 * curtain * curtain);
    float droop = (spray.center ? .14 : .115 + .68 * spray.variation) * bough.droop * t * t;
    float thickness = (.138 + bough.reach * .095) * shape * (spray.center ? 1.27 + .81 * bough.height : .83 + .24 * spray.variation);
    float y = bough.attach - fall - droop + across.y * thickness - fork.z * bough.droop;
    // Narrow the last sprays into the leader as they approach the topper.
    float crown = max(0., y - 2.75);
    y -= crown * crown / (.62 + crown);
    y += .16 * smoothstep(1.70, 3.02, y);
    offset *= .868 * (1. - .39 * smoothstep(0., .55, crown));
    float c = cos(bough.angle), sn = sin(bough.angle);
    return vec3((c * offset.x - sn * offset.y) * bough.reach, y, (sn * offset.x + c * offset.y) * bough.reach);
  }

  vec4 canopy(uint id, bool frost) {
    // Lobe area falls quadratically toward the apex, giving larger lower whorls enough samples.
    float area = frost ? .53 : .67;
    float level = floor((1. - pow(random(id + 11u), area)) * (TIERS - 1.));
    float branch = floor(random(id + 407u) * branchCount(level));
    Bough bough = boughPose(level, branch);
    if (frost && level < 1. && random(id + 4229u) < .087) {
      // A few short inner tips hang under the lowest whorl above the bow.
      float t = random(id + 71u);
      float spread = sin(t * 3.14159265);
      float finger = random(id + 727u) - .5;
      float radius = .22 + t * (.46 + .14 * random(bough.seed + 513u));
      float angle = bough.angle + finger * (.28 + .28 * t);
      float y = -2.00 - t * (.41 + .17 * random(bough.seed + 773u)) + (random(id + 834u) - .5) * .16 * spread;
      return vec4(cos(angle) * radius, y, sin(angle) * radius, .60 + .39 * spread * random(id + 732u));
    }
    float pick = random(id + 61u);
    float sprig = floor(pick * ${ee-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${ee-1}.;
      center = true;
    }
    Spray spray = boughSpray(bough, sprig, center);
    float t = random(id + 71u);
    if (!frost) t = mix(t, sqrt(t), .24);
    bool comb = frost && random(id + 806u) < (center ? .76 : .87);
    float end = mix(t, .34 + .62 * t, .46);
    float tooth = floor(random(id + 704u) * 5.);
    float finger = tooth - 2.;
    uint forkSeed = bough.seed * 61u + uint(sprig * 5. + tooth);
    float twig = random(forkSeed + 5291u);
    if (comb) t = .71 - abs(finger) * .107 + (twig - .5) * .21;

    float needle = random(id + 1429u), turn = random(id + 8443u);
    float theta = turn * TAU;
    if (frost && needle > .38) theta = (.09 + turn * .82) * 3.14159265;
    float shell = frost ? .73 + .24 * needle : sqrt(needle) * .86;
    float fluted = frost ? .79 + .23 * (sin(t * 59. + spray.variation * TAU) * .5 + .5) : 1.;
    vec2 across = vec2(cos(theta) * fluted, sin(theta)) * shell;
    float upper = smoothstep(-.78, .70, across.y);
    vec3 tips = vec3(0.);
    float tip = .40 * smoothstep(.50, 1., t);
    if (comb) {
      // Five irregular short ends share a spray. Each stays broad at its root and thins into frost.
      float cap = sin(3.14159265 * pow(end, .82));
      float tipTaper = .08 + .75 * cap;
      across *= vec2(tipTaper, tipTaper * .71);
      float length = .077 + .074 * twig + .023 * (1. - abs(finger) * .5);
      float fan = finger * (.058 + .027 * twig);
      tips = vec3(length * end, fan * end, (.24 + .27 * twig) * end * end);
      // Each fork wears a cap of frost, visible as a compact bright cluster above its shaded root.
      float coat = random(bough.seed * 13u + uint(sprig) + 907u);
      float snow = .46 + .20 * random(forkSeed + 401u) + .34 * smoothstep(.22, .79, coat);
      tip = smoothstep(.28, .61, end) * (.35 + .65 * cap) * (.56 + .44 * upper) * snow;
    }
    float shine = tip * upper * (.48 + .52 * spray.variation);
    float contrast = frost ? .34 + .33 * upper + .54 * tip + .67 * shine : .54 + .28 * upper;
    return vec4(sprayPoint(bough, spray, t, across, tips), contrast);
  }
  vec4 target(uint id, vec3 noise) {
    float kind = noise.x;
    float lane = float(id % 5u);
    float angle = random(id + 67u) * TAU;
    vec3 tree;
    float contrast;
    if (kind <= FROND || (kind > TRUNK && kind <= INNER)) {
      vec4 samplePoint = canopy(id, kind <= FROND);
      tree = samplePoint.xyz;
      contrast = samplePoint.w;
    } else if (kind <= TRUNK) {
      float rise = random(id + 53101u);
      float flare = pow(1. - rise, 5.) * .13;
      float r = (.14 - .07 * rise + flare) * (.30 + .70 * sqrt(random(id + 79u)));
      tree = vec3(cos(angle + uTurn) * r, -2.45 + rise * 2.82, sin(angle + uTurn) * r);
      contrast = .27 + .23 * rise;
    } else if (kind < .996) {
      float level = (1. - pow(random(id + 53101u), .55)) * (TIERS - 1.);
      vec3 whorl = tierShape(level);
      float r = whorl.y * (.87 + .14 * random(id + 79u));
      float y = whorl.x - whorl.z * .44 + (random(id + 8443u) - .5) * .49;
      tree = vec3(cos(angle + uTurn) * r, y, sin(angle + uTurn) * r);
      contrast = .47;
    } else {
      // Short leader joins the last whorl to the topper without a concentrated knot of light.
      float rise = random(id + 53101u);
      float r = (.26 * (1. - rise) + .02) * sqrt(random(id + 79u));
      tree = vec3(cos(angle + uTurn) * r, 2.42 + rise * .86, sin(angle + uTurn) * r);
      contrast = .44 + .22 * rise;
    }
    float h = clamp((tree.y + 3.4) / 6.6, 0., 1.);
    float age = uBuild - h - lane * .034;
    float appeared = smoothstep(-.012, .036, age);
    if (age < .24) {
      vec3 source = spiral(h + lane * .034, lane);
      source += vec3(cos(angle) * .09, noise.z * .14, sin(angle) * .09);
      tree = mix(source, tree, smoothstep(0., .24, age));
    }
    float a = noise.z * TAU;
    float s = sin(a), c = cos(a);
    float fill = kind < .24 ? .88 + .13 * noise.y : .14 + .85 * pow(noise.y, .40);
    vec3 heart = vec3(2.88 * s*s*s, (13.*c - 5.*cos(2.*a) - 2.*cos(3.*a) - cos(4.*a)) / 5.55 + .52, 0.) * fill;
    heart.z += (random(id + 2143u) - .5) * (.24 + (1. - fill) * 1.8);
    // Burst: a fast outward blast that overshoots, then a slow widening drift.
    float blast = 1. + .42 * exp(-uBurstAge * 2.6) * (1. - exp(-uBurstAge * 14.)) + .14 * (1. - exp(-uBurstAge * .2));
    // Independent angle and radius per point keep the cloud an even, rounded volume.
    float swirl = random(id + 9127u) * TAU + uTurn + uBurstAge * .035;
    float spread = pow(random(id + 5531u), .6);
    // The burst fills the whole screen.
    float orbit = (.8 + 7.2 * spread) * blast * mix(1., uWide, smoothstep(.3, 1., spread));
    float height = (random(id + 13221u) - .5) * 11. * (1.08 - .38 * spread * spread);
    vec3 cloud = vec3(cos(swirl) * orbit, height * (1. + (blast - 1.) * .6), sin(swirl) * orbit);
    cloud += vec3(sin(uTime*.56 + a*11.), cos(uTime*.72 + a*3.), sin(uTime*.62 + a*4.)) * .17;
    return vec4(tree * uWeights.x + heart * uWeights.y + cloud * uWeights.z,
      mix(1., appeared * contrast, uWeights.x));
  }`;function ds(s,t,e=!1){const i=new Ue,o=new V({glslVersion:bs,uniforms:t,vertexShader:Nn,fragmentShader:s,depthTest:!1,depthWrite:!1,blending:e?nt:jo,transparent:e}),a=new tt(On,o);return a.frustumCulled=!1,i.add(a),i}function ps(s,t,e){return new Go(s,t,{depthBuffer:!1,...e})}class Zn{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new Q(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new Q(.69,.11,.34)},uHigh:{value:new Q(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};const e=t.getContext();this.gpu=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>ps(Bt,Bt,{type:qo,minFilter:si,magFilter:si})),t.setRenderTarget(this.buffers[0]),this.gpu=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(o=>o.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=ds(`${us}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${Bt} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Ue,this.glowScene.add(this.glow),this.glowBuffer=ps(1,1),this.blurBuffer=ps(1,1);const i=`in vec2 uvScreen;
      uniform sampler2D source;
      uniform vec2 stepSize;
      out vec4 pixel;
      void main() {
        vec3 glow = texture(source, uvScreen).rgb * .227;
        glow += (texture(source, uvScreen + stepSize * 1.385).rgb
          + texture(source, uvScreen - stepSize * 1.385).rgb) * .316;
        glow += (texture(source, uvScreen + stepSize * 3.23).rgb
          + texture(source, uvScreen - stepSize * 3.23).rgb) * .070;
        float strength = max(max(glow.r, glow.g), glow.b);
        pixel = vec4(glow, 1.);
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new ie}},this.spread=ds(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new ie}},this.composite=ds(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){const t=new xs,e=[],i=[],o=6,a=7;for(let r=0;r<=a;r++)for(let h=0;h<=o;h++){if(e.push(r/a,h/o*2*Math.PI,0),r===a||h===o)continue;const u=r*(o+1)+h,p=u+o+1;i.push(u,p,u+1,u+1,p,p+1)}t.setAttribute("position",new W(new Float32Array(e),3)),t.setIndex(i);const n=Ki*ee;t.instanceCount=(ze-1)*n;const l=new tt(t,new V({uniforms:this.uniforms,glslVersion:bs,vertexShader:`${us}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${n}.);
          float branch = floor(mod(index, ${n}.) / ${ee}.);
          float sprig = mod(index, ${ee}.);
          bool interior = sprig == ${ee-1}.;
          if (branch >= branchCount(level) || (interior && level < 3.) || sprig == 2. || sprig == 8. || sprig == 10.) {
            gl_Position = vec4(2., 2., 2., 1.);
            coverage = 0.;
            return;
          }
          Bough bough = boughPose(level, branch);
          if (interior) bough = interiorShoot(bough);
          Spray spray = boughSpray(bough, sprig, sprig < 1. || interior);
          float t = mix(.04, .94, position.x);
          vec2 ring = vec2(cos(position.y), sin(position.y));
          vec3 p = sprayPoint(bough, spray, t, ring * vec2(.56, .57), vec3(0.));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
          float heading = bough.angle + atan(spray.axis.y, spray.axis.x);
          vec3 normal = normalize(normalMatrix * vec3(-sin(heading) * ring.x, ring.y, cos(heading) * ring.x));
          crest = smoothstep(-.35, .83, dot(normal, vec3(-.31, .79, .53)));
          surface = vec3(t, ring.x, ring.y);
          lobe = uint(gl_InstanceID);
          float fade = smoothstep(.11, .29, uBuild - (p.y + 3.4) / 6.6);
          float end = smoothstep(.01, .18, t) * (1. - smoothstep(.77, .94, t));
          coverage = fade * end * uWeights.x * uWeights.x * (.17 + .30 * abs(normal.z)) * (1. + bough.height * .30);
        }`,fragmentShader:`
        in vec3 surface;
        in float coverage, crest;
        flat in uint lobe;
        uniform vec3 uLow, uHigh;
        uniform float uFrontDesign;
        out vec4 pixel;
        void main() {
          // Hash pixel coordinates so the feathered depth mask has no visible screen-door bands.
          uint seed = uint(gl_FragCoord.x) + 131071u * uint(gl_FragCoord.y) + lobe * 16381u;
          seed = (seed ^ (seed >> 16u)) * 0x45d9f3bu;
          seed = (seed ^ (seed >> 16u)) * 0x45d9f3bu;
          float dither = float(seed ^ (seed >> 16u)) / 4294967296.;
          if (dither > coverage) discard;
          float grain = .90 + .10 * sin(surface.x * 74. + surface.y * 6.) * sin(surface.z * 33. + surface.x * 26.);
          float frosting = smoothstep(.41, .91, crest) * (.59 + .41 * sin(surface.x * 23.) * sin(surface.x * 23.));
          float rose = clamp((uLow.r - uLow.g) * 4.5, 0., 1.) * clamp(1. - (uLow.r - uLow.b) * 3.0, 0., 1.);
          vec3 mid = mix(uLow * .71, uHigh * .66, crest * .25 + frosting * .30);
          mid *= mix(vec3(1.), vec3(1.12, .92, .93), rose);
          mid *= mix(vec3(1.), vec3(1.14, 1.21, 1.19), uFrontDesign);
          pixel = vec4(mid * grain, 1.);
        }`}));return l.frustumCulled=!1,l}createPoints(t){const e=new xs;e.setAttribute("position",new W(new Float32Array(3),3)),e.instanceCount=0;const i={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},o=new V({uniforms:i,glslVersion:bs,transparent:!0,blending:nt,depthTest:!t,depthWrite:!1,vertexShader:`${us}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr, uRim, uScreen, uFrontDesign, uCanopyBlend;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          bool interior = noise.x > TRUNK && noise.x <= INNER;
          bool sparse = (id & 7u) != 0u;
          if (sparse && uWeights.z > .995) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${Bt}, index / ${Bt}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          bool needles = noise.x <= FROND;
          float edge = needles ? smoothstep(.75, 1.18, p.w) * uWeights.x : 0.;
          float crest = needles ? smoothstep(.24, .83, noise.y) * uWeights.x : 0.;
          float phone = 1. - smoothstep(.45, 1., uRim);
          float sparsePhone = phone * (1. - smoothstep(18000., 105000., uCount));
          float frost = edge * (.61 + .39 * crest);
          // Damp the rims when a sparse budget draws fewer, larger points.
          float calm = uRim * clamp(.4 + .6 * sqrt(uCount / 600000.), .4, 1.) / max(1., density * density);
          bool rim = uWeights.x > .5 ? edge > .38 : noise.x < .37;
          bool jewel = random(id + 777u) < .007;
          float sparkling = pow(.52 + .48 * sin(uTime * (1.6 + noise.z * 3.8) + noise.x * 91.), 4.);
          float icyTip = needles ? smoothstep(.96, 1.26, p.w) * smoothstep(.57, .91, noise.z) * uWeights.x : 0.;
          // Ultra-fine silky fairy-dust particle sizes (never crunchy white blobs).
          float size = jewel ? (1.65 + 1.8 * sparkling) : .92 + (.48 * edge + (rim ? .18 : 0.)) * calm + noise.z * .38;
          float opacity = (jewel ? .82 : .52 + .36 * edge + .18 * crest) * (.78 + .40 * sparkling);
          float roseFinish = uFrontDesign * uWeights.x;
          if (jewel) size *= mix(1., .80, roseFinish);
          if (uGlow) {
            float glowMask = smoothstep(.24, .92, edge) * (.50 + .50 * crest) + (jewel ? .80 : .14);
            size = (jewel ? 15. : 5.5 + 7.0 * edge * calm) * uGlowDpr;
            opacity = (jewel ? .22 : .21 * glowMask * calm) * mix(max(.19, density), clamp(density * density * 5.0, .09, .82), uWeights.x);
          } else {
            size *= uDpr * max(.54, density);
            // A smaller render (or narrow portrait phone) packs the same points into fewer pixels; dim them so the colour holds.
            float packed = clamp(pow(uScreen / 900., 1.65), .26, 1.);
            opacity *= mix(max(.38, density), clamp(density * density * 9.8, .09, 1.32) * packed, uWeights.x);
            // The bough pads get first claim on the lower mobile budget.
            opacity *= 1. + phone * (.59 * uWeights.x + .75 * frost) + sparsePhone * .58 * frost;
          }
          // Give the orbit room to read against a softer field of scattered light.
          float burst = uWeights.z;
          if (sparse) opacity *= 1. - burst;
          else {
            size *= 1. + burst * (uGlow ? .85 : 1.85);
            if (!uGlow) size *= 1. + mix(.17, .12, phone) * smoothstep(.16, 1., burst);
            opacity *= 1. + burst * .65;
          }
          float needleFloor = 1.;
          if (!uGlow) {
            if (needles) needleFloor += (.29 + .50 * phone + .84 * sparsePhone) * frost + mix(.71, .32, roseFinish) * icyTip;
            if (interior) needleFloor += (.20 + .31 * phone + .41 * sparsePhone) * uWeights.x;
          }
          gl_PointSize = max(needleFloor, size * clamp(15. / -eye.z, .52, 1.55));
          vec3 color = mix(uLow, uHigh, clamp(noise.y * .38 + noise.z * .25 + (rim ? .38 : .04), 0., 1.));
          // Reserve the palest tone for the ends of the frosted sprays.
          vec3 tipColor = mix(uHigh, vec3(1., .91, .90), .47);
          tipColor = mix(tipColor, vec3(.90, .76, .75), uFrontDesign);
          float rosePalette = clamp((uLow.r - uLow.g) * 4.5, 0., 1.) * clamp(1. - (uLow.r - uLow.b) * 3.0, 0., 1.);
          vec3 fir;
          float strayLight = .24 + .58 * sparkling;
          float treeShade = 1.;
          float previousShade = noise.x > .955 ? strayLight : noise.x > .765 ? .74 : noise.x > .73 ? .95 : 1.;
          if (noise.x > FROND && noise.x <= TRUNK) {
            // Grounded slender trunk: soft warm dark mauve-bark.
            fir = uLow * vec3(.66, .56, .58);
            treeShade = .95;
          } else if (noise.x > TRUNK && noise.x <= INNER) {
            // Lower-contrast sprays between each tier's bright needles.
            fir = mix(uLow * .87, uHigh * .75, .13 + .36 * smoothstep(.53, .86, p.w));
            treeShade = .80;
          } else if (noise.x > INNER) {
            // Airy stray fairy-dust motes around the feathered silhouette.
            fir = mix(uHigh, vec3(1., .92, .93), .38);
            treeShade = strayLight;
          } else {
            float midTone = .21 + .44 * smoothstep(.54, 1.12, p.w) * (.64 + .36 * crest);
            fir = mix(uLow * .92, uHigh * 1.02, clamp(midTone, 0., 1.));
            float tipMask = smoothstep(.36, .88, edge) * (.54 + .46 * crest);
            fir = mix(fir, tipColor, tipMask * .75);
            float luma = dot(fir, vec3(.299, .587, .114));
            float sat = mix(1.06, 1.08, rosePalette);
            fir = max(vec3(0.), mix(vec3(luma), fir, sat));
            fir *= mix(vec3(1.), vec3(1.08, .91, .94), rosePalette);
            fir *= .92 + .19 * tipMask * calm;
            // Separate each pale cap from the darker needles under it.
            float frosted = smoothstep(.68, 1.16, p.w);
            treeShade = mix(.63 + .88 * frosted, .85 + .19 * frosted, uFrontDesign);
          }
          if (needles || interior) {
            float radius = mix(2.65, .39, smoothstep(-2.7, 2.9, p.y));
            float nearBough = smoothstep(-.61, .66, (eye.z - modelViewMatrix[3].z) / radius);
            float crown = smoothstep(.55, 2.3, p.y);
            treeShade *= mix(needles ? .43 : .63, 1.00, nearBough) * (.86 + crown * .26);
          }
          treeShade += icyTip * mix(.30, .085, uFrontDesign);
          opacity *= mix(previousShade, treeShade, uWeights.x);
          if (uGlow) fir = mix(uHigh, tipColor, smoothstep(.48, .96, edge)) * mix(vec3(1.), vec3(1.07, .91, .94), rosePalette);
          color = mix(color, fir, uWeights.x);
          if (jewel) {
            color = mix(color, mix(vec3(1., .95, .93), vec3(1., .83, .77), roseFinish), .68);
            opacity *= mix(1., .56, roseFinish);
          }
          light = vec4(color, opacity * p.w * (1. - uCanopyBlend));
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),a=new wt(e,o);return a.frustumCulled=!1,a}resize(t,e,i,o){this.uniforms.uDpr.value=i,this.uniforms.uScreen.value=Math.min(t,e)*i,this.glow.material.uniforms.uGlowDpr.value=o*i,this.glowBuffer.setSize(Math.ceil(t*i*o),Math.ceil(e*i*o)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,e,i,o,a){const n=this.renderer,l=this.uniforms.uCanopyBlend.value;if(this.points.visible=l<1,this.boughCores.visible=l<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,l>=1){this.previousCount=0,n.render(t,e);return}if(this.gpu){const r=this.buffers[this.index];r.scissor.set(0,0,Bt,Math.ceil(i/Bt)),r.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,a)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,n.setRenderTarget(r),n.render(this.simulation,cs),this.uniforms.uPositions.value=r.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(o),n.setRenderTarget(this.glowBuffer),n.render(this.glowScene,e),n.setRenderTarget(this.blurBuffer),n.render(this.spread,cs),n.setRenderTarget(null),n.render(t,e),n.autoClear=!1,n.render(this.composite,cs),n.autoClear=!0}}const ge=new Q;function pt(s,t,e,i,o,a){const n=2*Math.PI*o/4,l=Math.max(a-2*o,0),r=Math.PI/4;ge.copy(t),ge[i]=0,ge.normalize();const h=.5*n/(n+l),u=1-ge.angleTo(s)/r;return Math.sign(ge[e])===1?u*h:l/(n+l)+h+h*(1-u)}class Ps extends Ri{constructor(t=1,e=1,i=1,o=2,a=.1){const n=o*2+1;if(a=Math.min(t/2,e/2,i/2,a),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:o,radius:a},n===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const r=new Q,h=new Q,u=new Q(t,e,i).divideScalar(2).subScalar(a),p=this.attributes.position.array,f=this.attributes.normal.array,c=this.attributes.uv.array,m=p.length/6,w=new Q,v=.5/n;for(let M=0,g=0;M<p.length;M+=3,g+=2)switch(r.fromArray(p,M),h.copy(r),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),p[M+0]=u.x*Math.sign(r.x)+h.x*a,p[M+1]=u.y*Math.sign(r.y)+h.y*a,p[M+2]=u.z*Math.sign(r.z)+h.z*a,f[M+0]=h.x,f[M+1]=h.y,f[M+2]=h.z,Math.floor(M/m)){case 0:w.set(1,0,0),c[g+0]=pt(w,h,"z","y",a,i),c[g+1]=1-pt(w,h,"y","z",a,e);break;case 1:w.set(-1,0,0),c[g+0]=1-pt(w,h,"z","y",a,i),c[g+1]=1-pt(w,h,"y","z",a,e);break;case 2:w.set(0,1,0),c[g+0]=1-pt(w,h,"x","z",a,t),c[g+1]=pt(w,h,"z","x",a,i);break;case 3:w.set(0,-1,0),c[g+0]=1-pt(w,h,"x","z",a,t),c[g+1]=1-pt(w,h,"z","x",a,i);break;case 4:w.set(0,0,1),c[g+0]=1-pt(w,h,"x","y",a,t),c[g+1]=1-pt(w,h,"y","x",a,e);break;case 5:w.set(0,0,-1),c[g+0]=pt(w,h,"x","y",a,t),c[g+1]=1-pt(w,h,"y","x",a,e);break}}static fromJSON(t){return new Ps(t.width,t.height,t.depth,t.segments,t.radius)}}const Lt=.642,st=.647,mt=.155,yt=.085,bi=Math.PI/4,{lerp:Be,smoothstep:Mi}=As,Wt=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(s=>({...s,footprint:.346*Math.hypot(s.size[0],s.size[2])+.042}));function Xn(s,t){return Wt.reduce((e,{x:i,z:o,footprint:a})=>Math.max(e,i*s+o*t+a),0)}const Yn=Math.max(...Wt.map(({x:s,z:t,footprint:e})=>Math.hypot(s,t)+e));function ki(s,t,e){const i=[],o=[],a=[],n=[];for(let h=0;h<=s;h++){const u=h/s,[p,f,c,m,w=[0,Math.sin(m),Math.cos(m)]]=t(u);for(let v=0;v<=4;v++){const M=2*v/4-1,g=e(u)*M,x=(1-M*M)*.014*Math.sin(Math.PI*u);i.push(p+w[0]*g,f+w[1]*g+Math.cos(m)*x,c+w[2]*g-Math.sin(m)*x),o.push(M*.5+.5,u);const k=.74+.43*M*M+.15*Math.sin(u*17+M*2.4);if(a.push(k,k*.99,k*.96),h===0||v===4)continue;const y=(h-1)*5+v,z=y+4+1;n.push(y,y+1,z,z,y+1,z+1)}}const r=new ot;return r.setAttribute("position",new W(new Float32Array(i),3)),r.setAttribute("uv",new W(new Float32Array(o),2)),r.setAttribute("color",new W(new Float32Array(a),3)),r.setIndex(n),r.computeVertexNormals(),r}function zi(s){const t=s.map(i=>i.index?i.toNonIndexed():i),e=ji(t);for(const i of t)i.dispose();for(const i of s)i.index&&i.dispose();return e}function Kn(){const s=(r,h,u,p,f,c,m)=>new Ps(r,h,u,2,p).translate(f,c,m),t=Lt+.045,e=s(Lt,st-mt,Lt,.022,0,(st-mt)/2,0),i=e.groups.find(({materialIndex:r})=>r===2),o=[];for(let r=0;r<e.attributes.position.count;r++)(r<i.start||r>=i.start+i.count)&&o.push(r);e.setIndex(o),e.clearGroups();const a=s(t,mt,t,.023,0,st-mt/2+.003,0),n=[s(t,.009,yt,.003,0,st+.005,0),s(yt,.009,t,.003,0,st+.008,0),s(yt,.052,yt*.78,.017,0,st+.03,0)],l=[];for(const r of[-1,1]){const h=r*(Lt/2+.004),u=r*(t/2+.003),p=st-mt;n.push(s(.011,p,yt,.004,h,p/2,0),s(yt,p,.011,.004,0,p/2,h),s(.01,mt,yt,.004,u,st-mt/2,0),s(yt,mt,.01,.004,0,st-mt/2,u));for(const c of[.014,p,st-.012]){const m=c>=p?t:Lt,w=r*(m/2-.004);l.push(s(m,.009,.009,.003,0,c,w),s(.009,.009,m,.003,w,c,0))}for(const c of[-1,1])l.push(s(.011,p-.018,.011,.003,r*(Lt/2-.005),p/2,c*(Lt/2-.005))),l.push(s(.008,mt-.027,.008,.003,r*(t/2-.009),st-mt/2,c*(t/2-.009)));const f=r>0?.298:.28;n.push(ki(42,c=>{const m=c*2*Math.PI,w=Math.cos(m),v=Math.sin(m),M=.36,g=Math.cos(M),x=Math.sin(M),k=f*.48,y=.056,z=-k*w,L=y*v,S=new Q(r*(-w*y*g-v*k*x),-w*y*x+v*k*g,.062+.024*Math.cos(m*2)).normalize().toArray();return[r*(.159+z*g-L*x),st+.079+z*x+L*g,.064*v+r*.023*(1-w),r*(.35+.71*v),S]},c=>yt*(.28+.14*Math.sin(Math.PI*c))).rotateY(-bi)),n.push(ki(18,c=>[r*c*(f+.014),st+.024+.03*Math.sin(Math.PI*c)-c*c*.019,c*(r>0?.146:.11),r*(.29+c*.53)],c=>yt*(c>.9?.22:.37)).rotateY(-bi))}for(const r of n)r.attributes.color||r.setAttribute("color",new W(new Float32Array(r.attributes.position.count*3).fill(1),3));return{shell:e,lid:a,bands:zi(n),frame:zi(l)}}function Jn(s,t){const e=Math.round(215*t**1.4),i=[],o=[],a=new ae(s);for(let r=0;r<e;r++){const h=r%3-1,u=r>=e*.8,p=r%2?-1:1,f=r*47%223/223,c=r*61%223/223,m=u?p*(.177+f*.119):(f-.5)*.519+.033*h,w=u?p*(.18+c*.113):(c-.5)*.528+.012*h,v=r*97%223/223,M=u?.068+v*.369:.042+Math.pow(v,1.24)*.435;i.push(m,M,w);const g=r%14===0?10.8:4+r%13*.44;o.push(g*(1-.32*v),r*1.43,.53+.46*(r*11%17)/16,Number(u))}const n=new ot;n.setAttribute("position",new W(new Float32Array(i),3)),n.setAttribute("aStar",new W(new Float32Array(o),4));const l=new wt(n,new V({transparent:!0,depthWrite:!1,blending:nt,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new Q(a.r,.79+.17*a.g,.73+.18*a.b)}},vertexShader:`
      attribute vec4 aStar;
      uniform float uAlpha, uTime, uDpr;
      varying float vLight, vFlash, vRose;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * eye;
        float pulse = pow(.5 + .5 * sin(aStar.y + uTime * aStar.z), 2.);
        float layer = .72 + .28 * sin(8. * position.z + aStar.y);
        vFlash = smoothstep(7.9, 10.7, aStar.x);
        vRose = aStar.w;
        float baseFade = mix(.48, 1., smoothstep(.015, .24, position.y));
        vLight = uAlpha * (.45 + .55 * pulse) * layer * baseFade * (1. - .39 * smoothstep(.18, .49, position.y))
          * mix(1., .84, vRose);
        gl_PointSize = aStar.x * (.79 + .27 * pulse) * uDpr * clamp(14.5 / -eye.z, .62, 1.32);
      }`,fragmentShader:`
      uniform vec3 uTint;
      varying float vLight, vFlash, vRose;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p, p);
        float bloom = exp(-d * 7.8) * .40;
        float pin = exp(-d * 32.) * .46;
        float rays = vFlash * .18 * (exp(-22. * abs(p.x) - 6. * abs(p.y)) + exp(-22. * abs(p.y) - 6. * abs(p.x)));
        vec3 color = mix(uTint, vec3(1., .66, .66), vRose * .36);
        gl_FragColor = vec4(mix(color, vec3(1., .97, .91), pin * .65), (bloom + pin + rays) * vLight * (1. - smoothstep(.56, 1., d)));
      }`}));return l.renderOrder=3,l}function ta(){const s=Lt/2-.015,t=st-mt-.001,e=new Ri(s*2,t,s*2).translate(0,t/2,0),i=new tt(e,new V({transparent:!0,depthWrite:!1,blending:nt,uniforms:{uAlpha:{value:0},uTint:{value:new Q(1,.77,.69)},uEye:{value:new Q}},vertexShader:`varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uTint, uEye;
      varying vec3 vLocal;
      void main() {
        const vec3 boxMin = vec3(-${s.toFixed(4)}, 0., -${s.toFixed(4)});
        const vec3 boxMax = vec3(${s.toFixed(4)}, ${t.toFixed(4)}, ${s.toFixed(4)});
        vec3 ray = normalize(vLocal - uEye);
        vec3 farSide = mix(boxMin, boxMax, step(vec3(0.), ray));
        vec3 distance = abs(farSide - vLocal) / max(vec3(.0001), abs(ray));
        float lengthInGlass = min(distance.x, min(distance.y, distance.z));
        float radiance = 0., coreLight = 0.;
        for (int i = 0; i < 6; i++) {
          vec3 p = vLocal + ray * (lengthInGlass * (float(i) + .5) / 6.);
          float lateral = 1. - smoothstep(.245, ${s.toFixed(4)}, max(abs(p.x), abs(p.z)));
          float headroom = 1. - smoothstep(.27, .50, p.y);
          float center = exp(-5.7 * dot(p.xz, p.xz));
          float fold = .82 + .18 * sin(25. * p.x + 11. * p.y) * sin(23. * p.z - 8. * p.y);
          radiance += center * lateral * headroom * fold;
          coreLight += exp(-19. * p.y) * center * lateral;
        }
        float volume = 1. - exp(-lengthInGlass * (.67 * radiance + .47 * coreLight) / 6.);
        float hot = min(.62, coreLight * lengthInGlass * .26);
        gl_FragColor = vec4(mix(uTint, vec3(1., .94, .84), hot), volume * uAlpha * 1.38);
      }`}));return i.renderOrder=2,i}function ea(s){const t=new re(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),e=new tt(t,new V({transparent:!0,depthWrite:!1,blending:nt,uniforms:{uAlpha:s,uTint:{value:new Q(.91,.66,.61)},uRibbon:{value:new Q(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
      void main() {
        vLocal = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uTime, uAlpha;
      uniform vec3 uTint, uRibbon;
      varying vec2 vLocal;
      float streak(float x, float center, float width) {
        float q = (x - center) / width;
        return exp(-q * q);
      }
      void main() {
        float x = vLocal.x, z = vLocal.y;
        float reach = max(0., z - .31);
        float contact = exp(-5.4 * x * x - 13. * (z - .24) * (z - .24)) * .42;
        float phase = uTime * .18;
        float drift = sin(reach * 8.6 + phase) * .014 + sin(reach * 19. - x * 38. + phase) * .009;
        float blur = .018 + reach * .024;
        float s = x + drift * smoothstep(0., .46, reach);
        // The streaks soften and merge with travel, mirroring the base, satin and stars.
        float diffuse = exp(-5.7 * s * s / (1. + reach * .28)) * .29;
        float glass = streak(s, -.076, blur * 1.05) * .74 + streak(s, .049, blur * .77) * .88
          + (streak(s, -.34, blur * .95) + streak(s, .33, blur * 1.05)) * .42;
        float satin = streak(s, -.189, blur * 1.37) * .57 + streak(s, .202, blur * 1.52) * .67;
        float fade = smoothstep(.28, .86, z) * exp(-reach * .39) * (1. - smoothstep(4.25, 6.7, reach));
        float ripple = .83 + .17 * cos(reach * 7.1 - phase + x * 3.);
        float farSheen = .095 * exp(-pow((abs(s) - 1.03) * 2.15, 2.) - pow((reach - 3.5) * .56, 2.));
        float shimmer = fade * ripple * (glass * .32 + satin * .34 + diffuse);
        float alpha = contact + shimmer + farSheen * smoothstep(.75, 1.9, reach);
        vec3 color = mix(uTint, uRibbon, satin / max(.40, 2.8 * (glass + satin)));
        gl_FragColor = vec4(color, min(.72, alpha) * uAlpha);
      }`}));return e.renderOrder=1,e}function sa(s){const e=new re(2.3,1.15).translate(0,-.575,.2),i=new tt(e,new V({transparent:!0,depthWrite:!1,blending:nt,uniforms:{uAlpha:s,uTint:{value:new Q(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
      void main() {
        vLocal = vec2(position.x, 1. - uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha, uTime, uFrontDesign;
      uniform vec3 uTint;
      varying vec2 vLocal;
      float streak(float x, float center, float width) {
        float d = (x - center) / width;
        return exp(-d * d);
      }
      void main() {
        float drop = vLocal.y;
        float drift = sin(drop * 42. - uTime * .37) * .012 + sin(drop * 68. + vLocal.x * 18.) * .008;
        float x = vLocal.x + drift * smoothstep(.02, .24, drop);
        float w = .022 + .079 * drop;
        float rays = .82 * streak(x, -.073, w * .83) + .78 * streak(x, .052, w * .82)
          + .54 * streak(x, -.19, w * 1.36) + .49 * streak(x, .193, w * 1.36)
          + .34 * streak(x, -.34, w * .68) + .34 * streak(x, .33, w * .68);
        float overcast = .48 * exp(-mix(8.3, 6.8, uFrontDesign) * x * x / (1. + 1.4 * drop));
        float pool = .115 * exp(-18. * drop) * exp(-18. * x * x);
        float fall = smoothstep(0., .037, drop) * exp(-drop * mix(2.38, 1.78, uFrontDesign)) * (1. - smoothstep(.62, 1., drop));
        float alpha = pool + (mix(.35, .23, uFrontDesign) * rays + overcast * mix(.75, .99, uFrontDesign)) * fall;
        vec3 warm = mix(uTint, vec3(1., .91, .83), .41 * (1. - drop));
        gl_FragColor = vec4(warm, alpha * uAlpha);
      }`}));return i.renderOrder=1,i}const ia=Kn();class oa extends ne{constructor(t,e,i,o){super(),this.layout=i,this.restAngle=Math.atan2(i.x,i.z),this.restRadius=Math.hypot(i.x,i.z),this.phone=e,this.phase=o*2.4,this.satin=new ae,this.grounded={value:0},this.contact=ea(this.grounded),this.longLight=sa(this.grounded),this.reflection=new ne,this.reflection.position.set(i.x,N,i.z),this.reflection.add(this.contact,this.longLight);const[a,n,l]=i.size,r=Math.sqrt(a*l);this.contact.scale.set(r,1,.66+.34*i.glow),this.longLight.scale.set(r,n,1),this.glass=ks({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:e,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=ks({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:e,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new $i({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:_s,vertexColors:!0}),this.frame=new Bi({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});const{shell:h,lid:u,bands:p,frame:f}=ia;this.shell=new tt(h,this.glass),this.lid=new tt(u,this.lidGlass),this.ribbon=new tt(p,this.gold),this.edges=new tt(f,this.frame),this.edges.renderOrder=1,this.sparks=Jn(t.spark.color,i.glow),this.lantern=ta(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,e,i){this.gold.color.set(this.layout.ribbon[t?0:e?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":e?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":e?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":e?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(i).lerp(new Q(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(i,.22),this.longLight.material.uniforms.uTint.value.copy(i).lerp(new Q(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(i).lerp(new Q(1,.84,.72),.72)}update(t,e,i,o,a,n,l){const{x:r,z:h,yaw:u,lean:p,glow:f,rise:c,inner:m,size:[w,v,M]}=this.layout,g=Mi(1-o,.012,.988),x=Math.max(a,g),k=this.restAngle+g*i,y=Math.sin(k),z=Math.cos(k),{sin:L,cos:S,radiusX:A,radiusZ:E}=e,$=y*S-z*L,F=z*S+y*L,D=Be(this.restRadius,A*(m?.73:.99),g),C=Be(this.restRadius,E*(m?.62:.78),g),R=x*Be(1,this.phone?.69:.84,g),H=m?g*Be(1.29,1,g):g,_=p*(1-g),I=u+g*(2*Math.sin(i+this.phase)),j=Math.abs(Math.sin(_))*Lt/2*(w*Math.abs(Math.sin(I))+M*Math.abs(Math.cos(I)))*R;this.position.set($*D*S+F*C*L,N+j+H*(c+Math.sin(t*.81+this.phase)*.11),F*C*S-$*D*L),this.rotation.set(_,I,0),this.scale.set(w*R,v*R,M*R),this.visible=x>.015,this.grounded.value=f*a*Mi(o,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=x*.82,this.lantern.material.uniforms.uAlpha.value=x*(.37+.63*f),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(n)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(n.x-r*l,n.z-h*l)}}function na(s,t=!1){const e=new Ue,i=new tt(new Ss(20,32,16),new V({side:Vo,depthWrite:!1,vertexShader:`varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vDir;
      void main() {
        float y = vDir.y;
        vec3 zenith = vec3(.085, .095, .16);
        vec3 horizon = vec3(.46, .36, .30);
        vec3 floorGlow = vec3(.30, .20, .16);
        vec3 c = mix(horizon, zenith, smoothstep(.02, .62, y));
        c = mix(c, floorGlow, smoothstep(.0, -.35, y));
        c += vec3(.95, .70, .42) * exp(-pow(y * 7.5, 2.)) * .55;
        gl_FragColor = vec4(c, 1.);
      }`}));e.add(i);const o=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[m,w,v]of o){const M=new tt(new re(...w),new Bi({color:new ae(...v),side:2}));M.position.fromArray(m),M.lookAt(0,0,0),e.add(M)}const a=t?140:260,n=new Float32Array(a*3),l=new Float32Array(a*3);let r=4127;const h=()=>(r=r*1664525+1013904223>>>0)/4294967296;for(let m=0;m<a;m++){const w=h()*1.4-.45,v=h()*Math.PI*2,M=Math.sqrt(1-w*w)*9;n.set([Math.cos(v)*M,w*9,Math.sin(v)*M],m*3);const g=h()<.7,x=3+h()*9;l.set(g?[x,x*.82,x*.55]:[x*.6,x*.82,x],m*3)}const u=new ot;u.setAttribute("position",new W(n,3)),u.setAttribute("color",new W(l,3));const p=new wt(u,new V({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));e.add(p);const f=new Ao(s),c=f.fromScene(e,0,.1,30,{size:t?128:256});return f.dispose(),e.traverse(m=>{m.geometry?.dispose(),m.material?.dispose()}),c}const aa=Math.PI*2;function Ji(s){return()=>(s=1664525*s+1013904223>>>0,s/4294967296)}function ra(s){const t=13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s);return[16*Math.sin(s)**3/5.6,t/5.55+.46]}const be=Array.from({length:257},(s,t)=>ra(t/256*aa)),It=[0];for(let s=1;s<be.length;s++){const[t,e]=be[s],[i,o]=be[s-1];It.push(It[s-1]+Math.hypot(t-i,e-o))}function to(s){const t=s*It[256];let e=0,i=256;for(;i-e>1;){const a=e+i>>>1;It[a]<t?e=a:i=a}const o=(t-It[e])/(It[i]-It[e]);return be[e].map((a,n)=>a+(be[i][n]-a)*o)}function la(){const s=Ji(2736),t=520,e=new Float32Array(t*3),i=new Float32Array(t);for(let l=0;l<t;l++)e.set([(s()-.5)*19,(s()-.5)*14,s()*16-10],l*3),i[l]=s()**4;const o=new ot;o.setAttribute("position",new W(e,3)),o.setAttribute("aSize",new W(i,1));const a=new V({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:nt,vertexShader:`
      attribute float aSize;
      uniform float uTime, uDpr, uSnow;
      varying float vLight;
      void main() {
        vec3 p = position;
        p.x += uSnow * sin(uTime * .32 + p.y) * .42;
        p.y = mix(p.y, mod(p.y + 7. - uTime * (.22 + aSize * .36), 14.) - 7., uSnow);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = (1.25 + aSize * (1.7 + 3.3 * uSnow))
          * clamp(15. / -view.z, .55, 1.5) * uDpr;
        vLight = (.19 + aSize * .43) * (.76 + .24 * sin(aSize * 177. + uTime));
      }
    `,fragmentShader:`
      uniform float uSnow;
      varying float vLight;
      void main() {
        vec2 uv = gl_PointCoord - .5;
        float r = dot(uv, uv) * 4.;
        float alpha = exp(-r * 3.2) * (1. - smoothstep(.55, 1., r));
        gl_FragColor = vec4(mix(vec3(1., .79, .57), vec3(.72, .85, .99), uSnow),
          alpha * vLight);
      }
    `}),n=new wt(o,a);return n.frustumCulled=!1,n}const oe=128,we=160;function ha(s){if(s.length!==oe*we*4)return!1;const t=oe/2;let e=0,i=0;for(const[o,a]of[[48,6],[65,11],[84,16],[101,22]])for(const n of[-1,1]){let l=0,r=0;for(let u=o-7;u<o+7;u++){const p=u*oe+t+(n<0?-1:0);for(let f=0;f<a;f++){const c=(p+n*f)*4;s[c+3]>=180&&l++,s[(p+n*(t-1-f))*4+3]<100&&r++,(Math.abs(s[c]-s[c-4])>=8||Math.abs(s[c+1]-s[c-3])>=8||Math.abs(s[c+2]-s[c-2])>=8)&&e++}}const h=a*14;if(l<h*.45||r<h*.6)return!1;i+=h}return e>=i*.1}async function ca(s){if(!s?.size)throw new Error("Empty tree capture.");const t=new Image;t.src=URL.createObjectURL(s);try{await t.decode();const e=document.createElement("canvas");e.width=oe,e.height=we;const i=e.getContext("2d"),o=t.naturalWidth*we/t.naturalHeight;if(i.drawImage(t,(oe-o)/2,0,o,we),!ha(i.getImageData(0,0,oe,we).data))throw new Error("Missing branches in the tree capture.")}finally{URL.revokeObjectURL(t.src)}}const se=2*Math.PI;Array.from({length:10},(s,t)=>{const e=t*se/10,i=t%2?.39:1;return[Math.sin(e)*i,Math.cos(e)*i]});function eo(s){const t=s();if(t<.22){const f=s()*se,c=Math.pow(s(),1.3)*.24;return[Math.cos(f)*c,Math.sin(f)*c]}const e=Math.floor(s()*8),i=e%2===0,o=i?e===0||e===4?1.15:1.02:.78,a=i?.17:.125,n=e*se/8,l=Math.sin(n),r=Math.cos(n);if(t<.56){const f=s()<.5?-1:1,c=Math.pow(s(),.92),m=.12+c*(o-.12),w=(1-c)*a,v=(s()-.5)*.014;return[l*m+r*(f*w+v),r*m-l*(f*w+v)]}if(t<.76){const f=s()<.5?-1:1,c=Math.pow(s(),.95),m=.12+c*(o-.12),w=(1-c)*a*Math.pow(s(),.7);return[l*m+r*f*w,r*m-l*f*w]}if(t<.89){const f=(e+1)*se/8,c=s(),m=i?.36:.29,w=i?.29:.36,v=Math.sin(n)*m*(1-c)+Math.sin(f)*w*c,M=Math.cos(n)*m*(1-c)+Math.cos(f)*w*c;return[v+(s()-.5)*.012,M+(s()-.5)*.012]}const h=(e+.5)*se/8,p=.16+Math.pow(s(),.95)*.3;return[Math.sin(h)*p+(s()-.5)*.008,Math.cos(h)*p+(s()-.5)*.008]}function so(s,t,e=!1){const[i,o]=to((s+.5)/t),a=s*.61803398875%1,n=Math.abs(Math.sin(s*12.9898)*43758.5453)%1,l=e?.67+.33*a:s%5?.78+.22*a:.3+.48*Math.sqrt(n);return[i*.35*l,((o-.46)*(5.55/16)+.125)*l]}function ua(s,t){const e=s%6,i=e*se/6,o=Math.floor(s/6),a=(o*.61803398875+e*.133)%1-.5,n=o%6,l=(Math.floor(o/6)+.5)/Math.ceil(t/36);let r=a*.1,h=.035+.97*l;if(n>=2){const u=n>=4;r=(n%2?1:-1)*(u?.225:.27)*l+a*.068,h=(u?.64:.36)+(u?.19:.215)*l}return[Math.sin(i)*h+Math.cos(i)*r,Math.cos(i)*h-Math.sin(i)*r]}const Ls=s=>s==="heart"||s==="snowflake";function io(s,t,e=s==="star"?2400:Ls(s)?2880:1450){const i=Ji(937153),o=new Float32Array((e+1)*3),a=new Float32Array(e+1),n=s==="heart"?so:ua,l=Ls(s);a[0]=-1;for(let h=1;h<=e;h++){const[u,p]=s==="custom"&&t?.length?t[Math.floor(i()*t.length)]:l?n(h-1,e):eo(i);o.set([u,p,(i()-.5)*(l?.004:.012)],h*3),a[h]=i()}const r=new ot;return r.setAttribute("position",new W(o,3)),r.setAttribute("seed",new W(a,1)),r}function Li(s,t,e){const i=new V({transparent:!0,depthWrite:!1,depthTest:!1,blending:nt,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new Q(1,.72,.44)},flare:{value:1},bold:{value:Ls(s)?1:0},...e},vertexShader:`attribute float seed;
      uniform float time, dpr, flare, bold;
      varying float vSeed, vLight;
      ${e?`${Gt}
        uniform float uFlightScale;`:""}
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        float spread = 0.;
        ${e?`
          spread = uWeights.y + uWeights.z;
          if (spread > .0001) {
            vec3 home = (modelMatrix * vec4(position, 1.)).xyz / uFlightScale;
            eye = viewMatrix * vec4(flyFromTree(home, abs(seed), .91) * uFlightScale, 1.);
          }`:""}
        gl_Position = projectionMatrix * eye;
        float s = .5 + .5 * sin(seed * 291. + time * (3. + seed * 4.));
        float spark = smoothstep(.94, .998, seed);
        // Heart and snowflake outlines use thicker, brighter grains so the motif reads at a glance.
        float size = (.9 + s * 1.15) * (1. + .62 * bold) * mix(1., clamp(15. / -eye.z, .55, 1.60), spread);
        gl_PointSize = (seed < 0. ? 34. * flare : size * (1. + spread * (.42 + 2.2 * spark))) * dpr;
        vSeed = seed;
        vLight = (.32 + s * .42) * (1. + .22 * bold) * mix(1., .42 + .32 * spark, spread);
      }`,fragmentShader:`uniform float opacity, flare;
      uniform vec3 tint;
      varying float vSeed, vLight;
      ${e?"uniform vec3 uWeights;":""}
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p,p);
        float a = vLight * exp(-d*2.) * (1.-smoothstep(.45,1.,d));
        if (vSeed < 0.) {
          float halo = exp(-d * 5.);
          float cross = exp(-min(abs(p.x), abs(p.y))*91. - sqrt(d)*5.);
          a = (halo * .25 + cross * .55) * flare * (1.-smoothstep(.45,1.,d));
          ${e?"a *= 1. - smoothstep(0., .24, uWeights.y + uWeights.z);":""}
        }
        gl_FragColor = vec4(tint, a * opacity);
      }`}),o=new wt(io(s,null,t),i);return o.frustumCulled=!1,o}async function Rr(s){const t=await createImageBitmap(s),e=document.createElement("canvas");e.width=e.height=72;const i=e.getContext("2d",{willReadFrequently:!0}),o=68/Math.max(t.width,t.height),a=t.width*o,n=t.height*o;i.drawImage(t,(72-a)/2,(72-n)/2,a,n),t.close();const l=i.getImageData(0,0,72,72).data,r=[];for(let v=0;v<72;v++)for(let M=0;M<72;M++){const g=(v*72+M)*4;l[g+3]>128&&Math.min(l[g],l[g+1],l[g+2])<235&&r.push([M,v])}if(r.length<12){for(let v=0;v<5184;v++)l[v*4+3]>128&&r.push([v%72,Math.floor(v/72)]);if(r.length>a*n*.86)throw new Error("Upload a shape with a visible silhouette.")}if(r.length<12)throw new Error("The shape has too few visible pixels.");const h=r.map(([v])=>v),u=r.map(([,v])=>v),p=Math.min(...h),f=Math.min(...u),c=Math.max(...h),m=Math.max(...u),w=Math.max(c-p,m-f,1)/2;return r.map(([v,M])=>[Math.round((v-(p+c)/2)/w*1e3)/1e3,Math.round(((f+m)/2-M)/w*1e3)/1e3])}function xt(s,t,e){let i=9241;const o=()=>(i=i*1664525+1013904223>>>0)/4294967296,a=new Float32Array(s*t);for(let l=0;l<s;l++)a.set(e(o,l),l*t);const n=new ot;return n.setAttribute("position",new W(new Float32Array(s*3),3)),n.setAttribute("seed",new W(a,t)),n}function bt(s,t,e,i){const o=new wt(s,new V({uniforms:t,vertexShader:e,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:nt}));return o.frustumCulled=!1,o}const oo=132e3,Ci=6,da=7.8,pa=Wt.map(({x:s,z:t,size:e,footprint:i})=>`vec4(${s.toFixed(3)}, ${t.toFixed(3)}, ${(i-.08).toFixed(3)}, ${(.647*e[1]).toFixed(3)})`).join(", "),fa=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Wt.length}] = vec4[${Wt.length}](${pa});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Wt.length}; i++) {
      vec4 box = boxes[i];
      vec2 toBox = box.xy - p.xz;
      float along = dot(toBox, direction);
      float across = abs(dot(toBox, vec2(-direction.y, direction.x)));
      if (along <= .04 || across >= box.z) continue;
      float height = along * (eye.y - p.y) / rayLength;
      float glass = smoothstep(.04, .24, along) * (1. - smoothstep(box.z * .76, box.z, across));
      glass *= 1. - smoothstep(box.w - .10, box.w, height);
      strongest = max(strongest, glass);
    }
    return 1. - .87 * gift * strongest;
  }`;function ma(){const s=bt(xt(oo,4,(t,e)=>[e%Ci,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new Q},uReach:{value:0},uGain:{value:0},uTint:{value:new Q(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${fa}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${da.toFixed(1)} + seed.x / ${Ci.toFixed(1)});
      float radius = .24 + (6.46 + uReach * smoothstep(.17, .73, age)) * age;
      float edge = seed.z + fract(seed.y * 4379.) - 1.;
      float grains = step(.19, fract(seed.z * 127.));
      float angle = seed.y * 6.283185;
      float band = mix(.20, .69, age) * mix(1.8, 1., grains);
      float r = radius + edge * band + .038 * sin(3. * angle + seed.x + age * 2.);
      vec3 p = vec3(cos(angle) * r, ${N.toFixed(2)}, sin(angle) * r);
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      float life = smoothstep(.025, .20, age) * (1. - smoothstep(.68, .98, age));
      float profile = exp(-edge * edge * 4.2) * mix(.26, 1., grains);
      float shimmer = .94 + .06 * sin(uTime * .95 + angle * 39. + seed.w * 9.);
      gl_PointSize = max(1., uDpr * (.92 + seed.w * .54) * clamp(15.5 / -eye.z, .64, 1.22));
      float emphasis = 1. + uGain * smoothstep(.14, .73, age);
      vLight = uAlpha * life * profile * shimmer * mix(.19, .58, age) * emphasis * glassShade(p, uEye, uGift);
      vPearl = (1. - age * .57) * (1. - abs(edge));
    }`,`
    uniform vec3 uTint;
    uniform float uGain;
    varying float vLight, vPearl;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      float tone = dot(uTint, vec3(.299, .587, .114));
      vec3 color = max(vec3(0.), mix(vec3(tone), uTint, 1. + uGain * .84));
      vec3 tint = mix(color, vec3(1., .74, .61), vPearl * .25);
      gl_FragColor = vec4(tint, vLight * exp(-d * 2.) * (1. - smoothstep(.55, 1., d)));
    }`);return s.material.depthTest=!0,s}const Qe=6,ga=4200;function Cs(){const s=xt(ga*Qe,4,(t,e)=>{e%Qe===0&&(Cs.seed=[t(),t(),t(),t()]);const[i,o,a,n]=Cs.seed;return[i,o,a,e%Qe+n*.5]});return bt(s,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new Q(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${qi}
    void main() {
      float level = min(TIERS - 1., floor(TIERS * (1. - pow(seed.x, .62))));
      float k = floor(seed.w);
      float run = fract(uTime * (.16 + .12 * seed.z) + seed.y * 7.);
      float u = .18 + run * .86 - k * .022;
      vec2 b = bough(level, clamp(u, 0., 1.02));
      float a = seed.y * 6.283185 + uSpin + (seed.z - .5) * .18 * u;
      vec3 p = vec3(cos(a) * b.x, b.y - (seed.z - .5) * .05, sin(a) * b.x);
      // A third of the beads drip: they leave a tier's drooping tip and fall in a fine thread towards the tier below.
      bool drip = seed.z < .22 && level > 0.;
      if (drip) {
        vec2 tip = bough(level, .98 + seed.y * .04);
        float fall = run * (bough(level, .5).y - bough(level - 1., .9).y + .25) * .9 - k * .035;
        p = vec3(cos(a) * tip.x * (1. + run * .05), tip.y - max(0., fall), sin(a) * tip.x * (1. + run * .05));
      }
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      float trail = 1. - k / ${Qe}.;
      gl_PointSize = uDpr * (1.1 + 1.9 * trail * trail) * clamp(15. / -eye.z, .6, 1.6);
      vLight = uAlpha * trail * trail * smoothstep(.0, .12, run) * (1. - smoothstep(.82, 1., run)) * (drip ? 1.25 : step(.0, u));
      vHead = step(k, .5);
    }`,`
    uniform vec3 uTint;
    varying float vLight;
    varying float vHead;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(mix(uTint, vec3(1., .98, .96), .35 + .5 * vHead), vLight * exp(-d * 2.8) * (1. - smoothstep(.6, 1., d)));
    }`)}function ya(s){let e=71312;const i=()=>(e=e*1664525+1013904223>>>0)/4294967296,o=new Float32Array(555),a=new Float32Array(555),n=new Float32Array(555),l=new Float32Array(185);for(let h=0;h<185;h++){const u=Math.min(ze-1,Math.floor(ze*(1-i()**.58))),p=i()<.72,f=p?.86+.2*i():.48+.38*i(),c=En(u,f,i()*Math.PI*2);o.set(c,h*3),a.set(h%4?[1,.95,.96]:[1,.92,.82],h*3),n.set([i()*32,p?18.6+i()**1.9*20:12+i()**2.2*14,.45+i()*1.8],h*3),l[h]=p?1.07:.96}const r=Vi(n,a,o,s);return r.geometry.attributes.visibility.array.set(l),r.material.depthTest=!1,r.material.uniforms.uFloor.value=.44,r}function va(){return bt(xt(2048,3,(t,e)=>[e%4,Math.floor(e/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
    attribute vec3 seed;
    uniform float uBuild, uDpr, uAlpha, uTime;
    varying vec3 tint;
    varying float light, core;
    void main() {
      float tail = seed.y;
      float lane = seed.x;
      float lead = uBuild - lane * .067 + .028;
      float h = lead - tail * (.25 + lane * .031);
      float a = h * (19.3 + lane * .72) + lane * 1.57 + uTime * .31;
      float soft = seed.z - .5;
      float r = 2.97 * pow(max(0., 1. - h), .89) + .30 + lane * .063;
      r += soft * (.042 + tail * .36);
      vec3 p = vec3(cos(a) * r, -3.32 + 6.49 * h + soft * (.055 + tail * .32), sin(a) * r);
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      core = 1. - step(.001, tail);
      gl_PointSize = uDpr * (1.6 + pow(1. - tail, 3.) * 3.8 + core * 22.) * clamp(15. / -eye.z, .65, 1.55);
      light = (core * .87 + .49 * pow(1. - tail, 2.1)) * smoothstep(-.02, .075, h)
        * (1. - smoothstep(.98, 1.085, h)) * (1. - smoothstep(1.02, 1.21, lead)) * uAlpha;
      tint = mod(lane, 2.) < .5 ? vec3(1., .77, .37) : vec3(.47, .76, 1.);
    }`,`
    varying vec3 tint;
    varying float light, core;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      float profile = exp(-d * mix(2.8, 7.5, core));
      profile += core * exp(-min(abs(p.x), abs(p.y)) * 53. - sqrt(d) * 3.8) * .53;
      vec3 color = mix(tint, vec3(1., .96, .82), core * exp(-d * 31.));
      gl_FragColor = vec4(color, light * profile * (1. - smoothstep(.53, 1., d)));
    }`)}function wa(){return bt(xt(100,4,s=>[s(),s(),s(),s()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float light;
    void main() {
      float a = seed.x * 6.283185;
      float r = (1. - exp(-uTime * 2.)) * (.46 + seed.y * 1.04);
      vec3 p = vec3(cos(a) * r, sin(a) * r - uTime * uTime * .12, (seed.z - .5) * r * .66);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      gl_PointSize = uDpr * (1.0 + seed.w * 1.5);
      light = uAlpha * (.42 + seed.w * .58) * smoothstep(.0, .18, uTime)
        * (1. - smoothstep(.55, 1.85, uTime));
    }`,`
    varying float light;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(.79, .71, .92, light * exp(-d * 3.) * (1. - smoothstep(.4, 1., d)));
    }`)}const no=1100;function xa(){const s=xt(no,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return bt(s,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uFocus;
    varying float vLight, vBlur;
    void main() {
      float radius = seed.x + sin(uTime * .21 + seed.y * 3.) * .25;
      float angle = seed.y + uTime * (.045 + .12 / radius);
      float y = mod(seed.z * 9.4 - uTime * (.11 + seed.w * .14), 9.4) - 4.3;
      vec3 p = vec3(cos(angle) * radius, y, sin(angle) * radius);
      vec4 view = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * view;
      float blur = clamp(abs(-view.z - uFocus) / 5.5, 0., 1.4);
      gl_PointSize = uDpr * (1.3 + seed.w * 2.6) * (1. + blur * 2.6) * clamp(15. / -view.z, .5, 1.9);
      vBlur = blur;
      vLight = uAlpha * (.2 + seed.w * .34) / (1. + blur * 2.4) * smoothstep(-4.3, -3.6, y) * (1. - smoothstep(4.4, 5.1, y));
    }`,`
    varying float vLight, vBlur;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      float edge = mix(5.5, 1.6, clamp(vBlur, 0., 1.));
      gl_FragColor = vec4(.86, .92, 1., vLight * exp(-d * edge) * (1. - smoothstep(.7, 1., d)));
    }`)}function ba(s){const t=xt(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return bt(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new Q(1,.5,.6)},uHigh:{value:new Q(1,.85,.6)},...s},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    ${Gt}
    void main() {
      float h = fract(seed.z + uTime * seed.y * .16);
      float angle = seed.x + uTime * .1 + h * 1.4;
      float radius = 2.9 * pow(max(0., 1. - h), .84) + .2 + seed.w * .35;
      vec3 p = vec3(cos(angle) * radius, -3.42 + 6.9 * h, sin(angle) * radius);
      vec4 view = modelViewMatrix * vec4(flyFromTree(p, seed.w, 1.), 1.);
      gl_Position = projectionMatrix * view;
      gl_PointSize = uDpr * (9. + seed.w * 9.) * clamp(15. / -view.z, .6, 1.6);
      vMix = seed.w;
      vLight = uAlpha * sin(h * 3.1416) * (.35 + .45 * seed.w) * (1. - .80 * (uWeights.y + uWeights.z));
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vMix;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float core = exp(-abs(p.x) * 7. - max(0., p.y + .55) * 2.6 - max(0., -.55 - p.y) * 14.) * (1. - smoothstep(.9, 1., abs(p.x)));
      vec3 color = mix(mix(uLow, uHigh, vMix), vec3(1.), .55);
      gl_FragColor = vec4(color, vLight * core);
    }`)}function Ma(){const s=xt(900,4,t=>{const e=t()*1.7-.7,i=t()*6.2832,o=Math.sqrt(1-e*e);return[Math.cos(i)*o,e,Math.sin(i)*o,t()]});return bt(s,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new Q(0,3.5,0)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uClock;
    uniform vec3 uOrigin;
    varying float vLight, vTint;
    void main() {
      float t = uTime;
      float speed = 1.2 + seed.w * 3.4;
      vec3 p = uOrigin + seed.xyz * speed * (1. - exp(-t * 2.6)) + vec3(0., -.32 * t * t, 0.);
      vec4 view = modelViewMatrix * vec4(p, 1.);
      gl_Position = t < 0. ? vec4(2., 2., 2., 1.) : projectionMatrix * view;
      float twinkle = .55 + .45 * sin(uClock * (9. + seed.w * 14.) + seed.w * 60.);
      gl_PointSize = uDpr * (2. + seed.w * 4.5) * twinkle * clamp(15. / -view.z, .6, 1.8);
      vTint = seed.w;
      vLight = t < 0. ? 0. : exp(-t * (1.1 + seed.w * .7)) * smoothstep(0., .06, t) * twinkle;
    }`,`
    varying float vLight, vTint;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      float star = exp(-d * 4.) + exp(-abs(p.x) * 14. - abs(p.y) * 2.2) * .5 + exp(-abs(p.y) * 14. - abs(p.x) * 2.2) * .5;
      vec3 color = mix(vec3(1., .86, .58), vTint > .7 ? vec3(.75, .88, 1.) : vec3(1., .7, .78), smoothstep(.4, 1., vTint));
      gl_FragColor = vec4(color, vLight * star);
    }`)}const ka="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",ao=7e3;function za(){const s=xt(ao,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return bt(s,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new Q(1,.5,.6)},uHigh:{value:new Q(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${ka}
    void main() {
      float h = seed.x;
      float arrive = .08 + h * .92;
      float p = clamp((uBuild - (arrive - .62)) / .62, 0., 1.);
      float e = p * p * (3. - 2. * p);
      float spin = seed.y + e * 4.2 + uTime * .05;
      float r = seed.z * (1. - e * .82);
      vec3 swirl = vec3(cos(spin) * r * 1.25, sin(spin) * r * .72 + .2, sin(spin * 1.7 + seed.w * 6.) * 1.6 * (1. - e));
      float a = seed.y * 3. + h * 21.;
      vec3 target = vec3(cos(a) * coneRadius(h) * (.55 + .45 * seed.w), -3.42 + 6.56 * h, sin(a) * coneRadius(h) * (.55 + .45 * seed.w));
      vec3 pos = mix(swirl, target, smoothstep(.5, 1., e));
      vec4 view = modelViewMatrix * vec4(pos, 1.);
      gl_Position = projectionMatrix * view;
      float moving = 1. - smoothstep(.8, 1., e);
      gl_PointSize = uDpr * (1.4 + seed.w * 2.4 + moving * 2.) * clamp(15. / -view.z, .5, 1.8);
      vMix = seed.w;
      vLight = smoothstep(-.06, .12, uBuild) * (1. - smoothstep(.86, 1., p)) * (.5 + .6 * seed.w);
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vMix;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      gl_FragColor = vec4(mix(mix(uLow, uHigh, vMix), vec3(1.), .35), vLight * exp(-dot(p, p) * 3.5));
    }`)}const Ie=20,_i=12;function La(s,t){let e=48271;const i=()=>(e=e*1664525+1013904223>>>0)/4294967296,o=[],a=Ie+_i,n=[],l=[],r=2,h=rs.length-3,u=(k,y,z,L)=>{const S=Zi(k,y,z,L),A=.78;for(const E of o)if(E.distanceTo(S)<A)return null;return S},p=(k,y,z=i)=>{o.push(k);const L=y?.145+.048*z():.125+.042*z(),S=z()*Math.PI*2,A=(z()-.5)*(y?.35:.28),E=y?t?210:240:t?300:380;n.push({anchor:k,isStar:y,size:L,phase:S,tilt:A,particles:E})};for(let k=0;k<a;k++){const y=k<Ie,z=y?k/Ie:(k-Ie)/_i,L=r+(y?z:(z+.14)%1)*(h-r);let S=null;for(let A=0;A<28&&!S;A++){const E=Math.max(r,Math.min(h,Math.round(L+(i()-.5)*1.6))),$=rs[E][2],F=Math.floor((k*1.618034*$+A*.618*$)%$),D=.9+.16*i(),C=.08+.08*i();S=u(E,F,D,C)}S?p(S,y):l.push({isStar:y,tierFloat:L})}for(const{isStar:k,tierFloat:y}of l){const z=Array.from({length:h-r+1},(S,A)=>r+A).sort((S,A)=>Math.abs(S-y)-Math.abs(A-y));let L;for(const S of z){for(let A=0;A<rs[S][2]&&!L;A++)L=u(S,A,1,.12);if(L)break}L&&p(L,k,()=>.5)}const f=n.reduce((k,y)=>k+y.particles,0),c=new Float32Array(f*3),m=new Float32Array(f*3),w=new Float32Array(f*4),v=new Float32Array(f);let M=0;for(const k of n)for(let y=0;y<k.particles;y++){const[z,L]=k.isStar?eo(i):so(y,k.particles,!0);c[M*3]=k.anchor.x,c[M*3+1]=k.anchor.y,c[M*3+2]=k.anchor.z,m[M*3]=z,m[M*3+1]=L,m[M*3+2]=0,w[M*4]=k.size,w[M*4+1]=k.phase,w[M*4+2]=k.tilt,w[M*4+3]=k.isStar?1:0,v[M]=i(),M++}const g=new ot;g.setAttribute("position",new W(c,3)),g.setAttribute("localPos",new W(m,3)),g.setAttribute("meta",new W(w,4)),g.setAttribute("seed",new W(v,1));const x=new wt(g,new V({transparent:!0,depthWrite:!1,depthTest:!0,blending:nt,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new Q(1,.86,.88)},...s},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      ${Gt}
      void main() {
        float scale = meta.x;
        float phase = meta.y;
        float breathe = 0.94 + 0.08 * sin(uTime * 1.15 + phase);
        float ang = meta.z + sin(uTime * 0.55 + phase) * 0.06;
        float ca = cos(ang), sa = sin(ang);
        vec2 rotated = mat2(ca, -sa, sa, ca) * (localPos.xy * scale * breathe);
        // Billboard cleanly in view space so every mini star & heart is crisp from any angle.
        float spread = uWeights.y + uWeights.z;
        vec4 eye = modelViewMatrix * vec4(flyFromTree(position, seed, .93), 1.);
        eye.xy += rotated * (1. - spread * .68);
        gl_Position = projectionMatrix * eye;
        float twinkle = .75 + .25 * pow(.5 + .5 * sin(uTime * (2.2 + seed * 2.8) + seed * 91. + phase), 2.5);
        float spark = smoothstep(.91, .99, seed);
        gl_PointSize = max(1., uDpr * (1.05 + .80 * twinkle + spread * 2.9 * spark) * clamp(15. / -eye.z, .56, 1.55));
        vStar = meta.w;
        vLight = uAlpha * (.68 + .32 * twinkle) * (.90 + .10 * sin(uTime * .9 + phase));
        vLight *= mix(1., .20 + .50 * spark, spread);
      }`,fragmentShader:`
      uniform vec3 uTint;
      varying float vLight, vStar;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p, p);
        vec3 starColor = mix(vec3(1., .91, .73), mix(uTint, vec3(1., .97, .93), .62), .38);
        vec3 heartColor = mix(vec3(1., .76, .83), mix(uTint, vec3(1., .92, .94), .48), .32);
        vec3 color = mix(heartColor, starColor, vStar);
        float alpha = vLight * exp(-d * 3.6) * (1. - smoothstep(.42, .95, d));
        gl_FragColor = vec4(color, alpha);
      }`}));return x.frustumCulled=!1,x.renderOrder=1,x}function Ca(){const t=xt(2e4,4,(e,i)=>[i/2e4,e(),e(),e()]);return bt(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime, uAlpha, uRadiusScale, uFine, uFrontDesign;
    varying float vLight, vCore, vHalo, vPulse;
    void main() {
      bool isCore = seed.y < .54;
      bool isHalo = !isCore && seed.y < .78;
      // Continuous spiral progress from bottom (0) to crown (1), smoothly rotating around the tree.
      float h = seed.x;
      float turns = 4.45;
      float spin = uTime * .14;
      float angle = -h * 6.283185 * turns + 2.02 + spin;
      // Clear envelope outside the wide feathered noble-fir cone so the spiral reads uninterrupted.
      float baseR = 2.51 * pow(max(0., 1. - h * .95), 1.18) + .16;
      baseR -= .18 * smoothstep(.025, .12, h) * (1. - smoothstep(.30, .74, h));
      float breathe = 1. + .04 * sin(h * 12. + .6 + uTime * .45);
      float r = baseR * breathe * mix(uRadiusScale, 1., smoothstep(.03, .65, h));
      float y = -2.17 + pow(h, .84) * 5.25;
      // Start registered to the hero artwork at t=0, then continuously rotate & flow.
      if (uFrontDesign > .5) {
        angle = 4.22 - h * 6.283185 * 4.16 + spin;
        baseR = 2.13 * pow(1. - h * .95, .77) + .064;
        r = baseR + .30 * (1. - h);
        y = -2.23 + 5.30 * pow(h, 1.19) + .30 * sin(h * 3.141593);
      }
      // Crisp razor-silky core thread; tight subtle aura; sparkling comet-dust wake drifting behind.
      float jitter = isCore ? .010 : isHalo ? (.028 + .072 * seed.z) : (.065 + .26 * pow(seed.z, 1.45));
      float wakeBack = isCore ? 0. : isHalo ? -seed.w * .022 : -seed.w * (.11 + .05 * sin(uTime * .7 + seed.z * 21.));
      float aWake = angle + wakeBack;
      float rWake = r + (seed.z - .5) * jitter * (isCore ? 1. : 1.15);
      float yWake = y + (seed.w - .5) * jitter * (isCore ? .65 : 1.0);
      vec3 pos = vec3(cos(aWake) * rWake, yWake, sin(aWake) * rWake * mix(1., .98, uFrontDesign));
      vec4 eye = modelViewMatrix * vec4(pos, 1.);
      vec4 center = modelViewMatrix * vec4(0., yWake, 0., 1.);
      gl_Position = projectionMatrix * eye;
      // Smooth 3D wrap-around occlusion: front arcs gleam, back arcs glide softly behind the tree.
      float relativeDepth = (eye.z - center.z) / baseR;
      float front = smoothstep(-.42, .28, relativeDepth);
      float depthShade = mix(.14, 1.08, front);
      depthShade *= mix(1., mix(.42, 1., smoothstep(.035, .45, abs(relativeDepth))), uFrontDesign);
      // Traveling bright comet/pulse waves climbing upward along the rotating spiral.
      float wave1 = pow(.5 + .5 * sin(h * 12.56637 - uTime * 1.55), 6.);
      float wave2 = pow(.5 + .5 * sin(h * 6.283185 - uTime * .92 + 2.1), 8.);
      float pulse = clamp(wave1 + wave2 * .85, 0., 1.2);
      float flow = (.78 + .22 * sin(h * 22. - uTime * 1.6)) * (1. + 1.05 * pulse);
      float twinkle = isCore ? 1. : isHalo ? .92 : (.36 + .64 * pow(.5 + .5 * sin(uTime * 3.8 + seed.z * 127.), 4.));
      float ends = smoothstep(0., .018, h) * (1. - smoothstep(.95, 1., h));
      vCore = isCore ? 1. : 0.;
      vHalo = isHalo ? 1. : 0.;
      vPulse = pulse;
      bool silkyGlow = isCore && fract(seed.z * 37.3) < .24;
      float size = isCore ? (silkyGlow ? 3.4 : 1.55 + .36 * seed.z) : isHalo ? (2.6 + 1.8 * seed.w) : (0.95 + 1.35 * seed.w);
      size *= (1. + .28 * pulse * vCore);
      size *= mix(1., .70, smoothstep(.31, 1., h));
      gl_PointSize = max(1., uDpr * size * uFine * clamp(15. / -eye.z, .64, 1.62));
      float alpha = isCore ? (silkyGlow ? .20 : .86) : isHalo ? .046 : .44 * (1. - seed.z * .48);
      alpha *= mix(1., isCore ? .56 : .78, uFrontDesign);
      alpha *= mix(1., .84, smoothstep(.40, 1., h));
      vLight = uAlpha * alpha * depthShade * flow * twinkle * ends * smoothstep(.04, .18, uBuild - h);
    }`,`
    varying float vLight, vCore, vHalo, vPulse;
    uniform float uFrontDesign;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      // #FFE8BE silky champagne core + crisp warm-gold highlight on traveling comet crests.
      vec3 c = mix(vec3(.92, .77, .54), vec3(1., .92, .77), vCore * .82 + exp(-d * 8.) * .18);
      c = mix(c, vec3(1., .82, .67), uFrontDesign * .48);
      c = mix(c, vec3(1., .97, .89), min(1., vPulse * .55 * vCore));
      float falloff = exp(-d * mix(3.2, 5.2, vCore)) * (1. - smoothstep(.46, .96, d));
      gl_FragColor = vec4(c, vLight * falloff);
    }`)}const At=4801,Kt=92,Si=.048,Ai=10.6;class _a extends wt{constructor(t,e){const i=new Uo(Array.from({length:145},(r,h)=>{const u=h/144,p=2.6-u*4.18*2*Math.PI,f=.16+2.84*(1-.95*u**1.15)**1.18;return new Q(Math.cos(p)*f,-2.99+6.02*u,Math.sin(p)*f)}));i.arcLengthDivisions=1024;const o=At+Kt+1,a=new Float32Array(o*3);i.getSpacedPoints(At-1).forEach((r,h)=>r.toArray(a,h*3));const n=new Float32Array(o*2);for(let r=0;r<At;r++)n[r*2+1]=r/(At-1);n[At*2]=2;for(let r=1;r<=Kt;r++)n.set([1,r/Kt],(At+r)*2);const l=new ot;l.setAttribute("position",new W(a,3).setUsage(Me)),l.setAttribute("style",new W(n,2)),super(l,new V({transparent:!0,depthWrite:!1,depthTest:!0,blending:nt,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:t?.89:1},...e},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        ${Gt}
        void main() {
          float spread = uWeights.y + uWeights.z;
          vHead = step(1.5, style.x);
          vTail = step(.5, style.x) - vHead;
          float isRail = 1. - vHead - vTail;
          float piece = fract(floor(style.y * 486.) * .61803399 + style.x * .27);
          vec3 p = flyFromTree(position, piece, .91);
          vec4 eye = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * eye;
          float depth = (eye.z - (modelViewMatrix * vec4(0., position.y, 0., 1.)).z)
            / max(.22, length(position.xz));
          float front = smoothstep(-.33, .55, depth);
          float rail = smoothstep(0., .018, style.y) * (1. - smoothstep(.985, 1., style.y))
            * mix(.11, .46, front);
          // At either end the entire moving highlight is dark before the wrap.
          float cycle = smoothstep(.004, .034, uTravel) * (1. - smoothstep(.947, .992, uTravel));
          float tail = (1. - style.y) * (1. - style.y)
            * smoothstep(0., .016, uTravel - style.y * ${Si});
          // Triple the rail's core diameter. Divide its point intensity by the
          // most of that factor to account for the extra overlap along the curve.
          float core = mix(2.15 * 3., 1.9, smoothstep(0., .78, spread));
          float size = core * isRail + mix(2.15, 15.65, vHead) * vHead
            + mix(2.4, 6., 1. - style.y) * vTail;
          size *= 1. - .58 * spread * vHead;
          gl_PointSize = max(1., uDpr * size * uFine * clamp(15. / -eye.z, .65, 1.5));
          float filigree = .88 + .12 * sin(style.y * 159.);
          float fleck = mix(filigree, mix(.17, .88, piece * piece), spread);
          vLight = uAlpha * (rail * isRail * fleck / 2.1
            + cycle * mix(.45, 1., front) * (vHead * 3.6 + vTail * tail * .77) * (1. - .70 * spread));
        }`,fragmentShader:`
        varying float vLight, vHead, vTail;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          float profile = exp(-d * mix(4.3, 12., vHead)) + vHead * .16 * exp(-d * 3.3);
          vec3 gold = mix(vec3(1., .86, .66), vec3(1., .76, .49), vTail * .33);
          vec3 color = mix(gold, vec3(1., .98, .88), vHead * exp(-d * 9.));
          gl_FragColor = vec4(color, vLight * profile * (1. - smoothstep(.48, 1., d)));
        }`})),this.frustumCulled=!1,this.curve=i,this.sample=new Q}update(t,e){if(this.visible=e>.01,!this.visible)return;const i=t%Ai/Ai;this.material.uniforms.uTravel.value=i,this.material.uniforms.uAlpha.value=e;const o=this.geometry.attributes.position;for(let a=0;a<=Kt;a++)this.curve.getPointAt(Math.max(0,i-a/Kt*Si),this.sample).toArray(o.array,(At+a)*3);o.clearUpdateRanges(),o.addUpdateRange(At*3,(Kt+1)*3),o.needsUpdate=!0}}function Sa(){const s=xt(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return bt(s,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight;
    void main() {
      float a = seed.y + uTime * (.08 + seed.w * .07);
      float y = seed.z + sin(uTime * (.4 + seed.w * .5) + seed.y * 5.) * .45;
      vec4 view = modelViewMatrix * vec4(cos(a) * seed.x, y, sin(a) * seed.x, 1.);
      gl_Position = projectionMatrix * view;
      float flicker = .55 + .45 * sin(uTime * (2. + seed.w * 3.) + seed.y * 9.);
      gl_PointSize = uDpr * (7. + seed.w * 6.) * clamp(15. / -view.z, .6, 1.7);
      vLight = uAlpha * flicker * .5;
    }`,`
    varying float vLight;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(1., .84, .55, vLight * (exp(-d * 14.) + exp(-d * 3.) * .35));
    }`)}function ro(s,t,e,i){const o=new ot;o.setAttribute("position",new W(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const a=new tt(o,new V({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:nt,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${s.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:i}));return a.frustumCulled=!1,a}function Aa(){const s=new re(15,15).rotateX(-Math.PI/2).translate(0,N-.004,0);return new tt(s,new V({transparent:!0,depthWrite:!1,blending:nt,uniforms:{uAlpha:{value:0},uLow:{value:new Q},uHigh:{value:new Q}},vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uLow, uHigh;
      varying vec2 vFloor;
      void main() {
        vec2 p = vFloor;
        float spread = exp(-dot(p, p) * .090);
        float sheen = exp(-p.x * p.x * .58 - (p.y - 1.2) * (p.y - 1.2) * .36);
        float fade = 1. - smoothstep(4.8, 7.3, length(p));
        gl_FragColor = vec4(mix(uLow, uHigh, .49), (spread * .13 + sheen * .13) * fade * uAlpha);
      }`}))}function Ta(){const s=ro(3.4,3.7,{uAlpha:{value:0},uLow:{value:new Q},uHigh:{value:new Q}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float h = vPos.y * .5 + .5;
      float width = max(.04, (1. - h) * .85);
      float d = abs(vPos.x) / width;
      float glow = exp(-d * d * 2.6) * smoothstep(0., .12, h) * (1. - smoothstep(.85, 1., h));
      // A warm ambient glow inside the tree; warm palettes lean further towards amber.
      float warm = clamp((uLow.r - uLow.b) * 3., 0., 1.);
      vec3 tint = mix(uLow, uHigh, .45) * mix(vec3(1.), vec3(1.08, .9, .78), warm);
      float warmHeart = exp(-d * d * 4.5 - pow((h - .51) * 3.2, 2.)) * smoothstep(.05, .24, h);
      gl_FragColor = vec4(tint, (glow * .09 + warmHeart * .105) * uAlpha);
    }`);return s.position.y=-.1,s}function Ea(){return ro(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new Q(1,.9,.92)},uFrontDesign:{value:0}},`
    uniform float uAge, uTime, uAlpha, uSoft, uFrontDesign;
    uniform vec3 uTint;
    varying vec2 vPos;
    void main() {
      vec2 p = vPos * 2.0;
      float r = length(p);
      float ignite = uAge < 0. ? 0. : smoothstep(0., .1, uAge) * exp(-uAge * .9);
      float rest = .32 + .03 * sin(uTime * 1.25);
      float k = ignite * .45 + rest;
      float core = exp(-r * r * mix(42., 28., uSoft)) * .95 + exp(-r * r * 6.) * mix(.18, .37, uSoft);
      // Subtle hairline sheen strictly reinforcing the 8 crystalline points without blurring them.
      float cross = (exp(-abs(p.y) * 90.) * exp(-abs(p.x) * 3.2) + exp(-abs(p.x) * 90.) * exp(-abs(p.y) * 2.8)) * .48;
      float diag = (exp(-abs(p.x - p.y) * 85.) + exp(-abs(p.x + p.y) * 85.)) * exp(-r * 3.8) * .36;
      vec3 pearl = mix(vec3(1., .97, .98), vec3(1., .90, .84), uSoft);
      vec3 color = mix(uTint, pearl, .45) * (core + cross + diag);
      if (uFrontDesign > .5) {
        // A luminous core under the filigree keeps the star warm between its rays.
        float filled = 1.90 * exp(-r * r * 11.) + .42 * exp(-r * r * 3.8);
        color = vec3(1., .80, .73) * (filled + (cross + diag) * .85);
      }
      float light = max(color.r, max(color.g, color.b));
      gl_FragColor = vec4(color / max(light, .001), clamp(light * k * uAlpha, 0., 1.) * (1. - smoothstep(1.3, 2.0, r)));
    }`)}const fs=new Q(1,1,1),Fa=new Q(1,.82,.77),Ve=2300,lo=3850,Pa=Ve+lo+450,Da={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},$a=s=>Math.round(s/(Math.PI*2))*Math.PI*2,ms=16.62,gs=Math.tan(Math.PI*35/360),Ti=.002,Ra=1.57,ys=.8,{clamp:ft,damp:Qt,euclideanModulo:Ba,lerp:J,smoothstep:q}=As;class ho{constructor(t,e,i={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.phone=!!i.phone;const o=yi[i.materialPreset]??yi[Hn];if(this.renderer=new To({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new Ue,this.environment=na(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new Oo(35,1,.1,75),this.field=new Zn(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.flight={uWeights:this.field.uniforms.uWeights,uFlightTime:this.field.uniforms.uTime,uFlightWidth:{value:1},uFlightScale:{value:1}},this.fir=new In(this.phone,this.field.uniforms,this.flight,i.still,n=>this.prepare(n)),this.targetWeights=new Q(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new ne,this.world.add(this.display),this.air=la(),this.world.add(this.air),this.wakes=va(),this.stars=Array.from({length:5},()=>Li("star",350)),this.topper=Li("heart",void 0,this.flight),this.swirl=xa(),this.streaks=ba(this.flight),this.burst=Ma(),this.galaxy=za(),this.ribbons=Ca(),this.ribbons.material.depthTest=!0,this.track=new _a(this.phone,this.flight),this.ornaments=new Vn(o,this.phone),this.boughs=ya(this.flight),this.motifs=La(this.flight,this.phone),this.streams=Cs(),this.rings=ma(),this.firework=wa(),this.flies=Sa(),this.glow=Ta(),this.mirror=Aa(),this.flare=Ea(),this.gifts=Wt.map((n,l)=>new oa(o,this.phone,n,l)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(n=>n.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(n=>[n,n.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new ie,this.orbitGoal=new ie,this.cameraDistance=ms,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=i.fixedCount||(this.phone?24e3:14e4),this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new Q,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),i.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.prepare(this.world,[this.field.simulation,this.field.glowScene,this.field.spread,this.field.composite]).finally(()=>{this.previous=performance.now(),this.renderer.setAnimationLoop(n=>this.frame(n))})}async prepare(t,e=[]){if(!this.settings.still)try{const i=[t,...e.filter(Boolean)].map(o=>{const a=[];o.traverse(l=>{l.visible||(a.push(l),l.visible=!0)});const n=this.renderer.compileAsync(o,this.camera,o===t||!o.isScene?this.world:o);for(const l of a)l.visible=!1;return n});await Promise.all(i)}catch(i){console.warn("Shader warm-up skipped.",i)}}setTopper(t,e){this.topper.geometry.dispose(),this.topper.geometry=io(t,e),this.topper.material.uniforms.bold.value=t==="heart"||t==="snowflake"?1:0,this.topperKind=t}setColors(t,e=!1){for(const[a,n]of[this.low,this.high].entries()){const l=Number.parseInt(t[a].slice(1),16);n.set((l>>16)/255,(l>>8&255)/255,(l&255)/255)}const i=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,o=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(const a of this.gifts)a.setPalette(i,o,this.high);e&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(Da[t]),t==="heart"&&this.faceFront()}faceFront(){this.orbitGoal.x=$a(this.orbit.x),this.orbitGoal.y=0}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(const e of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(i=>i.longLight.material.uniforms)])e.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height;const t=this.phone?Ra:1;this.camera.zoom=this.frontDesign||this.phone?Math.min(1,this.camera.aspect*1.9/(16/9)*t):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign||this.phone?ms:ms*Math.max(1,.8/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.faceFront()}orbitBy(t,e){if(this.state==="cloud"){this.spinVelocity=ft(this.spinVelocity+t*16,-7,7);return}this.state!=="heart"&&(this.orbitGoal.x-=t*7.8,this.orbitGoal.y=ft(this.orbitGoal.y+e*4.6,-.23,.35))}scaleBy(t){this.setScale(this.scaleTarget*t)}setScale(t){this.scaleTarget=cn(t)}zoomBy(t){this.zoom=ft(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(e=>({button:e,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,e){let i;for(const o of this.orbs)o.active&&Math.hypot(t-o.x,e-o.y)<=o.radius+11&&(!i||o.depth<i.depth)&&(i=o);return i?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(t=!0){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();const e=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height))),i=Math.max(.48,Math.round(e*this.dprScale*100)/100),o=this.weights&&this.targetWeights&&this.weights.distanceTo(this.targetWeights)>.01,a=this.renderer.getDrawingBufferSize(this.bufferSize??=new ie),n=a.x===Math.floor(this.width*(this.dpr??i))&&a.y===Math.floor(this.height*(this.dpr??i));if(!(!t&&n&&(o||Math.abs(i-this.dpr)<.08))){this.dpr=i,this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.resizeGlow(),this.air.material.uniforms.uDpr.value=this.dpr;for(const l of[...this.stars,this.topper])l.material.uniforms.dpr.value=this.dpr;for(const l of this.fx)l.material.uniforms.uDpr.value=this.dpr}}setLowPower(t){this.lowPower=t,t&&(this.count=Math.min(this.count,15e3),this.dprScale>ys&&(this.dprScale=ys,this.resize(!0)))}resizeGlow(){this.field.resize(this.width,this.height,this.dpr,this.bloomScale)}adapt(t,e){if(this.settings.fixedCount||t<=0||!this.fir.children.length||(this.canopyAt??=e,e-this.canopyAt<1200)||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||e-(this.lastQuality??this.started)<275))return;this.lastQuality=e,this.intervals.sort((l,r)=>l-r);const i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const o=this.dprScale,a=this.bloomScale,n=Math.min(this.field.gpu?Un:3e5,this.phone?14e4:1/0);i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=e+950):i<17.65&&e>(this.slowUntil||0)&&(this.count=Math.min(this.lowPower?4e4:n,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(this.lowPower?ys:1,this.dprScale+.028)),a!==this.bloomScale&&this.resizeGlow(),o!==this.dprScale&&this.resize(!1)}frame(t){if(document.hidden&&!this.settings.still)return;const e=t-this.previous,i=ft(e/1e3,0,.05);this.previous=t;const o=this.photoViewer?.flying;this.holdParticles=o&&(this.holdParticles||t<this.slowUntil||e>33),(this.paused||this.holdParticles)&&(this.started+=e);const a=this.reduced?12:(t-this.started)/1e3,n=this.showStart===void 0?1/0:t-this.showStart,l=this.reduced?2:ft((n-Ve)/lo*1.1,-.07,2);o||this.adapt(e,t);const r=this.burstAt===void 0?0:q(a-this.burstAt,0,4.2),h=this.showStart!==void 0,u=h?J(.95,1,r):1,p=h?J(J(-.32,.14,ft(l,0,1)),0,r):0,f=this.state==="heart"?3.6:9;this.orbit.x=Qt(this.orbit.x,this.orbitGoal.x,f,i),this.orbit.y=Qt(this.orbit.y,this.orbitGoal.y,f,i),this.sweep=Qt(this.sweep??0,p,3,i),this.gestureScale=Qt(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);const c=-.098,m=N*this.gestureScale-c,w=this.frameDistance*u*this.zoom;this.cameraDistance=Qt(this.cameraDistance,w,h?2.2:7,i);const v=Math.asin(ft((m+.46)/this.cameraDistance,-.95,.95)),M=Math.asin(ft(m/this.cameraDistance+.1,-.95,.95)),g=Math.max(v,M+this.orbit.y),x=Math.sin(g),k=Math.cos(g),y=this.orbit.x+this.sweep,L=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?Xn(Math.sin(y),Math.cos(y)):Yn)*this.gestureScale,S=ft(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),A=gs/this.camera.zoom;this.clearance=L*k+m*x+(L*x-m*k)/(A*S),this.cameraDistance=Math.max(this.cameraDistance,this.clearance*q(this.weights.x,.12,.97));const E=this.cameraDistance*k;this.camera.position.set(Math.sin(y)*E,c+x*this.cameraDistance,Math.cos(y)*E),this.camera.lookAt(0,c,0),this.camera.updateMatrixWorld();const $=this.reduced?1:1-Math.exp(-4.5*i);this.fir.children.length&&this.weights.lerp(this.targetWeights,$),this.turn=Qt(this.turn,a*.068+this.pointer*.33,3.1,i);const F=this.field.uniforms;F.uBuild.value=l,F.uTime.value=a,F.uTurn.value=this.turn,F.uWide.value=Math.max(1,this.camera.aspect/1.6),this.flight.uFlightWidth.value=this.phone?.82:Math.min(1.5,F.uWide.value),this.flight.uFlightScale.value=this.gestureScale,F.uRim.value=this.phone?.45:1,F.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-i*1.1);const D=(.2+this.spinVelocity)*i;this.spin+=D,this.state!=="tree"&&!this.holdParticles?(this.giftTurn+=D,this.weights.x<.012&&(this.giftTurn=Ba(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(y),this.carousel.cos=Math.cos(y),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*A*this.camera.aspect*(this.phone?.74:.76)),F.uLow.value.lerp(this.low,$),F.uHigh.value.lerp(this.high,$),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=Qt(this.air.material.uniforms.uSnow.value,this.snow,2,i);const C=q(l,.12,1.19);this.fir.update(C,this.weights.y+this.weights.z),F.uCanopyBlend.value=C,this.updateStars(a,l),this.updateEffects(a,l,C),this.holdParticles||this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(a),this.photoViewer?.frame(t),this.onFrame?.(t,i,n)}updateStars(t,e){const i=e>-.046&&e<1.15,o=q(e,-.045,.03)*(1-q(e,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.uBuild.value=e,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=o;for(const[l,r]of this.stars.entries()){const h=ft(e-l*.034,0,1),u=e*Math.PI*6.5+l*Math.PI*.4+.6,p=(2.9*(1-h)**.84+.07)*(1-q(e,1.05,1.14)),f=q(e,-.045,.034);r.visible=i,r.position.set(J((l-2)*.32,Math.cos(u)*p,f),J(-.8,-3.42+6.56*h,f),Math.sin(u)*p*f),r.scale.setScalar(.25+(1-h)*.075),r.rotation.set(r.position.z*-.017,this.orbit.x,t*.6+l*2.1);const c=r.material.uniforms;c.opacity.value=o,c.time.value=t,c.flare.value=.83,c.tint.value.set(1,.85-l*.053,.49+l*.065)}const a=q(e,1.025,1.25);this.topper.visible=a>.001,this.topper.position.set(0,3.44-(1-a)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*a)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;const n=this.topper.material.uniforms;n.time.value=t,n.opacity.value=(this.topperKind==="star"?1.12:1.65)*a,n.flare.value=this.topperKind==="star"?.28:.79,n.tint.value.copy(this.field.uniforms.uHigh.value).lerp(fs,.56),this.frontDesign&&(n.opacity.value*=.3,n.tint.value.lerp(Fa,.78))}updateEffects(t,e,i){const o=this.weights.x,a=1-q(0,.15,this.weights.y+this.weights.z),n=q(e,1,1.3)*o,l=ft(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(no*l*J(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*J(.33,1,this.snow)));const r=this.swirl.material.uniforms;r.uTime.value=t,r.uAlpha.value=q(e,.15,.9)*J(.22,1,this.snow),r.uFocus.value=this.cameraDistance;const h=this.streaks.material.uniforms;h.uTime.value=t,h.uAlpha.value=q(e,1,1.3),h.uLow.value.copy(this.field.uniforms.uLow.value),h.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&e>=1.07&&this.burstAt===void 0&&(this.burstAt=t);const u=this.burst.material.uniforms,p=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=p>=0&&p<4.5,u.uTime.value=p,u.uClock.value=t,u.uOrigin.value.set(0,3.5,0);const f=this.field.uniforms.uLow.value,c=this.field.uniforms.uHigh.value,m=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&e>-.07&&e<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(ao*l)),m.uBuild.value=e,m.uTime.value=t;const w=this.ribbons.material.uniforms;w.uBuild.value=e,w.uTime.value=t;const v=this.cameraDistance*gs*this.camera.aspect/(this.gestureScale*this.camera.zoom);w.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,v*.89/2.75):1,w.uFine.value=this.phone?.86:1;const M=this.phone?J(.43,.57,q(this.count,24e3,105e3)):.74,g=q(e,1.1,1.19);g>0&&(this.trackStart??=t);const x=this.reduced||this.settings.still?2.2:t-(this.trackStart??t);w.uAlpha.value=q(e,.18,.92)*o*M*(1-g),this.ribbons.visible=w.uAlpha.value>.01,this.track.update(x,g*M),this.ornaments.update(t,this.carousel,this.weights,e,i);const k=this.boughs.material.uniforms;k.uTime.value=t,k.uSpin.value=this.turn,k.uAlpha.value=q(e,1,1.3)*J(.15,.05,1-o),this.boughs.visible=k.uAlpha.value>.01;const y=this.motifs.material.uniforms;y.uTime.value=t,y.uTint.value.copy(c).lerp(fs,.32),y.uAlpha.value=q(e,.38,1.18)*(this.phone?.9:1),this.motifs.visible=y.uAlpha.value>.01,this.streams.visible=!1;const z=this.flies.material.uniforms;z.uTime.value=t,z.uAlpha.value=n*.34,m.uLow.value.copy(f),m.uHigh.value.copy(c);const L=this.glow.material.uniforms;L.uAlpha.value=q(e,.2,1.1)*a*(this.frontDesign?1.2:1),this.glow.visible=L.uAlpha.value>.001,L.uLow.value.copy(f),L.uHigh.value.copy(c),this.glow.quaternion.copy(this.camera.quaternion);const S=this.mirror.material.uniforms;S.uAlpha.value=n*(this.frontDesign?1.2:1),S.uLow.value.copy(f),S.uHigh.value.copy(c),this.mirror.visible=n>.01;const A=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible&&a>.001,A.uAge.value=p,A.uTime.value=t,A.uAlpha.value=a*(this.topperKind==="star"?.82:1),A.uSoft.value=this.topperKind==="star"?1:0,A.uTint.value.copy(c).lerp(fs,.3);for(const D of this.gifts)D.update(t,this.carousel,this.giftTurn,o,n,this.camera.position,this.gestureScale);const E=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(oo*(this.phone?.48:.72+.28*l))),E.uTime.value=t,E.uAlpha.value=q(e,-.06,.57)*(.15+.85*o);const $=this.phone?0:q(this.camera.aspect,1.1,2.36);E.uReach.value=2.65*$,E.uGain.value=J(this.phone?.05:.14,.42,$),E.uTint.value.copy(f).lerp(c,this.phone?.81:.68),E.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),E.uGift.value=this.gifts[0].grounded.value;const F=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&e>1.05&&o>.96&&F<1.85,this.firework.visible){const D=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:C,cos:R}=this.carousel,H=D*(this.phone?2.75:5.2);this.firework.position.set(H*R-5.3*C,1.6+D*.55,-5.3*R-H*C),this.firework.material.uniforms.uTime.value=F,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){const e=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(const f of this.orbs)f.active=!1,f.button.style.opacity=Ti;this.orbsVisible=!1;return}this.orbsVisible=!0;const o=this.weights.y/Math.max(i,.001),a=this.height*this.camera.zoom/(2*gs),{spin:n,sin:l,cos:r,radiusX:h,radiusZ:u}=this.carousel,p=Math.min(1,4/Math.sqrt(e));for(let f=0;f<e;f++){const c=this.orbs[f],m=f*2.39996,[w,v]=to((f+.53)/e),M=n+f*Math.PI*2/e+.38,g=Math.sin(M),x=Math.cos(M),k=g*h,y=x*u,z=(f%3-1)*.5+Math.sin(t*.7+m)*.13,L=J(y*r-k*l,1.5+Math.cos(m+t*.42)*.33,o),S=J(k*r+y*l,w*.91,o),A=J(z,v*.9+.13,o);this.photoPosition.set(S*i,A*i,L).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const E=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const $=ft(a*.48*this.gestureScale/E*p,13,this.phone?46:76);c.x=(this.photoPosition.x*.5+.5)*this.width,c.y=(-this.photoPosition.y*.5+.5)*this.height,c.radius=$,c.depth=this.photoPosition.z,c.active=i>.62&&this.state!=="tree";const F=$/45*(.28+i*.72),D=q(i,.14,.72)*J(.58+.42*q(x,-1,.78),1,o),C=g*-25*(1-o);c.scale=F,c.tilt=C,c.opacity=D,c.button.style.transform=`translate3d(${c.x-45}px,${c.y-45}px,0) perspective(450px) rotateY(${C}deg) scale(${F})`,c.button.style.opacity=Math.max(Ti,D).toFixed(3),c.button.style.zIndex=Math.round((1-c.depth)*1e4)}}}async function Qa(s){const t=document.createElement("canvas"),e=new ho({clientWidth:1160,clientHeight:760},t,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{e.setColors(s.colors,!0),e.setTopper(s.topper,s.shape),e.setBackground(s.background);const i=e.fir.children;if(!i.some(a=>a.geometry.instanceCount>0))throw new Error("Fir needles are not mounted.");const o=new Set(i);for(const a of i)a.onAfterRender=()=>o.delete(a);if(e.frame(e.started+1e3),o.size||e.renderer.getContext().isContextLost())throw new Error("Incomplete fir draw.");return await new Promise(a=>t.toBlob(a,"image/png"))}finally{e.environment.dispose(),e.renderer.dispose(),e.renderer.forceContextLoss()}}class Ia extends Error{}async function Br(s){try{const t=await Qa(s);return await ca(t),t}catch(t){throw new Ia("Could not capture the complete poster tree.",{cause:t})}}const Ha="http://www.w3.org/2000/svg",co=/[，。！？；、：,.!?;:—…]/u,Z=/\p{Script=Han}/u,Wa=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Ga=new Intl.Segmenter("zh",{granularity:"word"}),Ft=s=>Array.from(Wa.segment(s),({segment:t})=>t),vt=document.createElement("canvas").getContext("2d"),le='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Ds=.3,xe=/^[，。、！？；：…）》」』】,.!?;:]+$/u,ja=/^[（《「『【]+$/u,uo=/\p{Script=Latin}/u,Ht=document.createElement("canvas");Ht.width=256;Ht.height=256;const Tt=Ht.getContext("2d",{willReadFrequently:!0}),He=new Map;let Ei=-1;function Et(s,t){if(!s||!s.trim()||!Tt||t<=0)return null;const e=document.fonts?[...document.fonts].filter(g=>g.status==="loaded").length:0;e!==Ei&&(He.clear(),Ei=e);const i=Math.round(t),o=`${s}@${i}`;if(He.has(o))return He.get(o);const a=Math.max(24,Math.ceil(i*.8)),n=Math.ceil(i*2.4+a*2),l=Math.ceil(i*2.8+a*2);Ht.width<n&&(Ht.width=n),Ht.height<l&&(Ht.height=l);const r=a,h=Math.ceil(a+i*1.55);Tt.clearRect(0,0,n,l),Tt.font=`${i}px ${le}`,Tt.fillStyle="#fff",Tt.textBaseline="alphabetic",Tt.fillText(s,r,h);const u=Tt.measureText(s).width,p=Tt.getImageData(0,0,n,l).data;let f=n,c=-1,m=l,w=-1;for(let g=0;g<l;g++){const x=g*n*4;for(let k=0;k<n;k++)p[x+k*4+3]>20&&(k<f&&(f=k),k>c&&(c=k),g<m&&(m=g),g>w&&(w=g))}const v=t/i,M=c>=f?{width:u*v,left:(f-r)*v,right:(c-r)*v,top:(m-h)*v,bottom:(w-h)*v,center:((m+w)*.5-h)*v,height:(w-m)*v}:null;return He.set(o,M),M}const qa={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},Va={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function ut(s,t={},e){const i=document.createElementNS(Ha,s);for(const[o,a]of Object.entries(t))i.setAttribute(o,a);return e!==void 0&&(i.textContent=e),i}function Ua(s){const t=[];let e="";for(const{segment:i}of Ga.segment(s))ja.test(i)?e+=i:xe.test(i)&&t.length?t[t.length-1]+=i:(t.push(e+i),e="");return e&&t.push(e),t}const Oa=s=>s.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function vs(s,t,e,i,o,a=!1){vt.font=`${e}px ${le}`;const n=r=>{const h=Array.from(r),u=o?h.slice(0,-1).filter(p=>Z.test(p)).length*e*Ds:0;return vt.measureText(r).width+i*h.length-u},l=[];for(const r of s.split(`
`)){let h="";const u=p=>{for(const f of p){h&&n(h+f)>t&&f.trim()&&(l.push(h.trimEnd()),h="");for(const c of n(f)>t?Ft(f):[f])h&&n(h+c)>t&&(l.push(h.trimEnd()),h=""),(h||c.trim())&&(h+=c)}};if(!o)u(r.match(/\s+|\S+/gu)??[]);else for(const p of Oa(r))if(n(h+p)<=t)h+=p;else if(n(p)<=t)l.push(h.trimEnd()),h=p;else if(a)u(Ua(p));else{h.trim()&&l.push(h.trimEnd());const f=po(p,t,e,i,o,!0);l.push(...f.slice(0,-1)),h=f.at(-1)??""}l.push(h.trimEnd())}return l}function po(s,t,e,i,o,a=!1){const n=vs(s,t,e,i,o,a),l=n.at(-1)??"",r=Ft(l).length<=3||l.length<(n[0]?.length??0)*.4;if(n.length<2||!r)return n;let h=t*.45,u=t;for(let p=0;p<14;p++){const f=(h+u)/2;vs(s,f,e,i,o,a).length>n.length?h=f:u=f}return vs(s,u,e,i,o,a)}const Na=(s,t,e,i,o)=>s.split(`
`).flatMap(a=>po(a,t,e,i,o));function Za(s,t){const e=Ft(s.trimStart())[0];return e?(vt.font=`${t}px ${le}`,vt.measureText(e).actualBoundingBoxLeft):0}function Xa(s,t){let e=!1;return Ft(s).flatMap(i=>{const o=e?-t*Ds:0;return e=Z.test(i),[o,...Array(i.length-1).fill(0)]}).join(" ")}function fo(s,t,e,i){s.textContent="";const o=Ft(t).map((g,x,k)=>{const y=x>0?k[x-1]:"";return g===","&&Z.test(y)?"，":g}),a=o.some(g=>uo.test(g)),n=a?Et("ear",e)??Et("ar",e)??Et("a",e):null,l=Et("柯",i),r=a&&n?n.bottom:l?.bottom??-i*.03,h=[];let u=0;const p=(g,x)=>Z.test(g)?i:x>=0&&Z.test(o[x])&&xe.test(g)?g==="，"?i*1.48:i*1.15:e,f=(g,x)=>{if(g<0||x>=o.length)return 0;const k=o[g],y=o[x];if(!k||!y||!k.trim()||!y.trim())return 0;const z=Z.test(k),L=Z.test(y),S=p(k,g-1),A=p(y,g),E=Et(k,S),$=Et(y,A);vt.font=`${e}px ${le}`;const F=vt.measureText(" ").width,D=E?E.right-E.width:0,C=$?$.left:0,R=F-D+C,H=!z&&!L?e*.23:e*.2;return Math.max(0,H-R)};let c=null;const m=()=>{c=null};let w=-1,v=!1,M=e;for(let g=0;g<o.length;g++){const x=o[g],k=/^\s+$/u.test(x),y=Z.test(x),z=v&&xe.test(x);if(k){m();let L=g+1;for(;L<o.length&&/^\s+$/u.test(o[L]);)L++;const S=f(w,L),A={"font-size":e};S>.2&&(A.dx=S.toFixed(2)),u!==0&&(A.dy=(-u).toFixed(2),u=0),s.append(ut("tspan",A,x)),h.push(0),v=!1,M=e;continue}if(y||z){m();const L=z&&x==="，"?i*1.48:z?i*1.15:i,S=Et(x,L);let A=0;S&&(y&&S.height<i*.26?A=r-i*.3-S.center:A=r-S.bottom,A=Math.max(-i*.2,Math.min(i*.34,A)));let E=0;if(w>=0&&(v||xe.test(o[w]))){const D=Et(o[w],M);if(D&&S){const C=D.width-D.right,R=xe.test(o[w]);E=(z?i*.06:R?i*.24:i*.1)-C-S.left}else E=-i*(z?.24:Ds)}else w>=0&&!/^\s+$/u.test(o[g-1])&&(E=i*.06);const $=A-u;u=A;const F={"font-size":L.toFixed(2),"letter-spacing":0};Math.abs(E)>.15&&(F.dx=E.toFixed(2)),Math.abs($)>.15&&(F.dy=$.toFixed(2)),s.append(ut("tspan",F,x)),h.push(A),w=g,v=y,M=L;continue}if(!c){const L={"font-size":e};u!==0&&(L.dy=(-u).toFixed(2),u=0),c=ut("tspan",L,""),s.append(c)}c.textContent+=x,h.push(0),w=g,v=!1,M=e}return{glyphs:o,shifts:h}}function Ya(s,t,e){s.replaceChildren();const i=(t??"").trim();if(!i)return;const o=Z.test(i)&&uo.test(i),a=Z.test(i)&&!o,n=a?28:30,l=ut("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),r=ut("text",{x:0,y:0,"font-family":le,"font-size":n,class:"ink-caption-text","xml:space":"preserve"});l.append(r),s.append(l);const h=a?n:Math.round(n*.94);fo(r,i,n,h);const u=r.getBBox(),p=Math.max(4,Math.ceil(n*.16)),f=Math.max(4,Math.ceil(n*.14)),c=Math.max(10,u.width+p*2),m=Math.max(10,u.height+f*2);l.setAttribute("viewBox",`${(u.x-p).toFixed(1)} ${(u.y-f).toFixed(1)} ${c.toFixed(1)} ${m.toFixed(1)}`);const w=e?Math.min(1,e/c):1;l.setAttribute("width",(c*w).toFixed(1)),l.setAttribute("height",(m*w).toFixed(1))}function Ka(s,t){const e=t?.[s];if(e)return e.map(a=>a.map(([n,l],r)=>`${r?"L":"M"}${(n/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const i=s.normalize("NFD")[0],o=Va[i]||qa[i?.toLowerCase()];return o?o.split(" M").map((a,n)=>n?`M${a}`:a):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const Fi=s=>co.test(s)?255:Z.test(s)?155:/^\s+$/u.test(s)?32:71;let Ja=0;class tr{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++Ja,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,e){this.content=t,this.medians=e,this.accessible.textContent=t.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(t=!1){const e=this.viewport.clientWidth-3;if(!this.content||e<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&e===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=e,this.lines=[],this.container.replaceChildren(),this.current=null;const i=ut("svg",{width:e,"aria-hidden":"true"}),o=ut("defs");i.append(o);const a=ut("g");i.append(a),this.container.append(i);const n=(u,p,f)=>{const c=p==="title",m=Z.test(u)&&/\p{Script=Latin}/u.test(u),w=Z.test(u)&&!m,v=le,M=0;let g=Math.min(w?39:40,e*(w?.105:.14))+(p==="from"?2:0);if(c){vt.font=`66px ${v}`;const L=vt.measureText(u);g=66*Math.min(1,(e-22)/(Math.max(L.width,L.actualBoundingBoxRight)+66*M*u.length))}g*=f;const x=c?g*M:w?g*.02:0,k=Math.round(g*(c?1.24:w?1.32:1.25));let y=Math.min(39,e*.105)*f;if(p==="to"&&m){vt.font=`${g}px ${v}`;const z=vt.measureText(u.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,L=Ft(u).filter(A=>Z.test(A)).length,S=z+L*y*.92+g*.6;if(S>e-16){const A=Math.max(.68,(e-16)/S);g*=A,y*=A}}return{title:c,family:v,size:g,height:k,spacing:x,chinese:w,mixed:m,hanSize:y,lines:c||p==="to"&&m?[u]:Na(u,e-16,g,x,w)}};let l=1;for(;l>.5;l*=.94){let u=8;for(const{text:p,role:f}of this.content){if(!p)continue;const{title:c,height:m,lines:w}=n(p,f,l);f==="from"&&(u+=11*l);for(const v of w)u+=v?m:m*.65;c&&(u+=7*l),f==="to"&&(u+=6*l)}if(u<=this.viewportHeight)break}let r=0,h=0;for(const{text:u,role:p}of this.content){if(!u)continue;const{title:f,family:c,size:m,height:w,spacing:v,chinese:M,mixed:g,hanSize:x,lines:k}=n(u,p,l);p==="from"&&(r+=11*l);for(const y of k){if(!y){r+=w*.65,h+=225;continue}const z=`ink-${this.id}-${this.lines.length}`,L=ut("mask",{id:z,x:0,y:r-5,width:e,height:w+15,maskUnits:"userSpaceOnUse"}),S=ut("rect",{x:0,y:r-5,width:0,height:w+15,fill:"white"}),A=ut("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});L.append(S,A),o.append(L);const E=r+m*.9,$=p==="to"||g,F=ut("text",{x:8+Za(y,g&&Z.test(Ft(y)[0])?x:m),y:E,"font-family":c,"font-size":m,"letter-spacing":v,class:`ink-${p}`,mask:`url(#${z})`,"xml:space":"preserve"},y);let D;$?{shifts:D}=fo(F,y,m,g?x:m):M&&F.setAttribute("dx",Xa(y,m)),a.append(F);const C=[];let R=0;const H=Ft(y);for(let _=0;_<H.length;_++){const I=H[_],j=F.getNumberOfChars(),U=F.getStartPositionOfChar(Math.min(R,j-1))?.x??8,O=F.getEndPositionOfChar(Math.min(R+I.length-1,j-1))?.x??U+m*.55,G=g&&Z.test(I)?x:m;C.push({glyph:I,offset:R,start:U,end:O,size:G,shift:D?D[_]??0:0,from:h,duration:Fi(I)}),h+=Fi(I),R+=I.length}this.lines.push({label:F,completed:S,animated:A,letters:C,y:r,size:m,baseline:E,height:w,end:h,visible:-1,mask:z}),r+=w,h+=140}f&&(r+=7*l),p==="to"&&(r+=6*l)}i.setAttribute("height",Math.max(18,r+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=h,this.setElapsed(this.elapsed)}prepareGlyph(t,e){if(t.animated.replaceChildren(),this.current=e,this.paths=[],this.length=0,!e.glyph.trim())return;const i=Z.test(e.glyph),o=Math.max(3,e.end-e.start),a=e.size??t.size,n=e.start-(i?0:a*.1),l=o+(i?0:a*.24),r=t.baseline+(e.shift??0)-a*(i?.88:.74),h=a*(i?1:.8);this.strokeBox={x:n,top:r,width:l,height:h};let u=Ka(e.glyph,this.medians);co.test(e.glyph)&&(u=["M.27 .71Q.68 .68 .64 .94"]);for(const p of u){const f=ut("path",{d:p,transform:`translate(${n} ${r}) scale(${l} ${h})`,"stroke-width":i?.22:.31,visibility:"hidden"});t.animated.append(f);const c=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${c} ${c+.02}`),this.paths.push({path:f,length:c}),this.length+=c}}setElapsed(t){this.elapsed=t;let e;for(const c of this.lines){if(t>=c.end){c.visible!==c.letters.length&&(c.completed.setAttribute("width",this.width),c.animated.replaceChildren(),c.visible=c.letters.length,c.label.removeAttribute("mask"),c.label.removeAttribute("visibility"));continue}const m=c.letters.findIndex(g=>t<g.from+g.duration),w=c.letters[m];if(!w)continue;const v=t>=w.from?m:-1,M=v>=0||m>0;(M!==c.label.hasAttribute("mask")||!M&&!c.label.hasAttribute("visibility"))&&(M?(c.label.setAttribute("mask",`url(#${c.mask})`),c.label.removeAttribute("visibility")):(c.label.removeAttribute("mask"),c.label.setAttribute("visibility","hidden"))),v!==c.visible&&(c.completed.setAttribute("width",v>0?w.start+c.size*.035:0),c.animated.replaceChildren(),c.visible=v),v>=0&&!e&&(e={line:c,letter:w})}if(!e)return;const{line:i,letter:o}=e;this.current!==o&&this.prepareGlyph(i,o);let a=this.length*Math.min(1,(t-o.from)/o.duration*1.08),n;for(const{path:c,length:m}of this.paths)c.setAttribute("visibility",a>.001?"visible":"hidden"),c.setAttribute("stroke-dashoffset",Math.max(0,m-a)),a>0&&(n={path:c,distance:Math.min(m,a)}),a-=m;if(!n)return;const l=n.path.getPointAtLength(n.distance),{x:r,top:h,width:u,height:p}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:r+l.x*u,y:h+l.y*p};const f=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function Qr(s){const{medians:t}=await new Response(s.stream().pipeThrough(new DecompressionStream("gzip"))).json();return t}function Ir(s,t){return Object.fromEntries([...new Set(t.join(""))].filter(e=>Object.hasOwn(s,e)).map(e=>[e,s[e]]))}function Pi(s){try{const t=s?.renderer.getContext(),e=t?.getExtension("WEBGL_debug_renderer_info");return t?.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)||"unavailable"}catch{return"unavailable"}}function Di(){return{since:performance.now(),captured:0,busy:0,polled:0,frames:0,stale:0,hands:0,handFrames:0,ms:0,latency:0,poses:new Map,events:new Set,scores:null,span:null}}function er(s,t){let e,i,o,a;new URLSearchParams(location.search).get("debug")==="1"&&(e=document.createElement("div"),e.id="gesture-debug",e.textContent=`Camera off · secure ${window.isSecureContext} · getUserMedia ${!!navigator.mediaDevices?.getUserMedia}
${navigator.userAgent}`,s.append(e));function n(l){const{scene:r,mode:h}=t(),{video:u,backend:p,pending:f,recovery:c}=a,m=o,w=Math.max(.001,(performance.now()-m.since)/1e3),v=L=>+(L/w).toFixed(1),[M,g]=[...m.poses].sort((L,S)=>S[1].count-L[1].count)[0]||["–",{count:0,score:0}],x={state:l,backend:p,recovery:c,pending:f,mode:h,scene:r?.state||"unavailable",weights:r?.weights.toArray().map(L=>+L.toFixed(2)),captureFps:v(m.captured),fps:v(m.frames),busy:m.busy,polled:m.polled,stale:m.stale,inferMs:Math.round(m.ms/(m.frames||1)),latencyMs:Math.round(m.latency/(m.frames||1)),hands:m.hands,handFrames:m.handFrames,frames:m.frames,top:M,topCount:g.count,score:+(g.score/(g.count||1)).toFixed(2),events:[...m.events],scores:m.scores,pinchSpan:m.span,scale:r?+r.scaleTarget.toFixed(2):null},k=window.everlightGestureStats;k.last=x;const y=k.environment;y.renderer==="unavailable"&&(y.renderer=Pi(r));const z=[`${l} · ${p} · SIMD ${y.simd}${c?" · retry "+c:""}`,`video ${u.videoWidth}×${u.videoHeight} t=${u.currentTime.toFixed(1)} ready=${u.readyState} ${u.paused?"paused":""}`,`capture ${x.captureFps} fps (poll ${x.polled}, busy ${x.busy}) · infer ${x.fps} fps ${f?"pending":""}`,`infer ${x.inferMs} ms · latency ${x.latencyMs} ms · stale ${x.stale}`,`hands ${m.hands} · seen ${m.handFrames}/${m.frames} · ${M} ×${x.topCount} score ${x.score}`,`scores ${x.scores?Object.entries(x.scores).map(([L,S])=>`${L} ${S.toFixed(2)}`).join(" · "):"–"}`,`pinch gap ${x.pinchSpan??"–"} · scale ${x.scale??"–"}`,`events [${x.events.join(" ")}] · ${h} · scene ${x.scene} [${x.weights||""}]`,`WebGL ${y.renderer}`,`UA ${y.userAgent}`];e&&(e.textContent=z.join(`
`)),window.everlightLog?.("gestures: "+z.join(" | ")),o=Di()}return{enabled:!!e,start(l,r){!e&&!window.everlightLog||(a=l,o=Di(),window.everlightGestureStats={environment:{simd:r,renderer:Pi(t().scene),userAgent:navigator.userAgent}},l.onCapture=(h,u)=>{o.captured++,h&&o.busy++,u||o.polled++},l.onStats=({hands:h,ms:u,latency:p,stale:f})=>{o.frames++,o.ms+=u,o.latency+=p,f&&o.stale++,o.hands=h.length,h.length&&o.handFrames++;const c=h.length===1&&Wi(h[0]);h.length===1&&(o.scores=Hi(h[0]),o.span=+Ms(h[0]).toFixed(2));const m=c?.pose??(h.length===2?"two-hands":h.length?"none":"no-hand"),w=o.poses.get(m)||{count:0,score:0};w.count++,w.score+=c?.score??0,o.poses.set(m,w)},n("starting"),i=setInterval(()=>n(s.dataset.camera),1e3))},event(l){o?.events.add(l)},stop(l){clearInterval(i),a&&n(l),a=o=void 0}}}const sr={zh:"手势说明",en:"Gesture guide"},ir={zh:"手势说明",en:"Gesture guide"},or={zh:"关闭",en:"Close"},nr={en:"Turn on the camera with the hand button below the tree. Hold each pose still for about 0.3 seconds.",zh:"点树下的手形按钮开启摄像头。摆好手势，停留约 0.3 秒。"},ar=[{id:1,frames:["gesture-1-a.svg","gesture-1-b.svg"],title:{zh:"炸开",en:"Burst"},desc:{zh:"张开手掌，圣诞树散开。选中照片时，张掌打开照片。",en:"Hold an open palm to scatter the tree or open a highlighted photo."}},{id:2,frames:["gesture-2-a.svg","gesture-2-b.svg"],title:{zh:"合拢成树",en:"Gather"},desc:{zh:"握拳聚拢成树。查看大图时，只有握拳生效，用来关闭照片。",en:"Make a fist to gather the tree. In an open photo, only a fist works and closes it."}},{id:3,frames:["gesture-3-a.svg","gesture-3-b.svg"],title:{zh:"爱心",en:"Heart"},desc:{zh:"伸出食指和中指，比 V 变成爱心。",en:"Hold up two fingers in a V to form a heart."}},{id:4,frames:["gesture-4-a.svg","gesture-4-b.svg"],title:{zh:"选中照片",en:"Pick a photo"},desc:{zh:"散开后伸出食指，光标从屏幕中央开始。移到照片上，等它高亮后张掌打开。",en:"After a burst, raise one finger. Move the cursor from the centre to a photo. When it lights up, open your palm."}},{id:5,frames:["gesture-5-a.svg","gesture-5-b.svg"],title:{zh:"旋转",en:"Rotate"},desc:{zh:"单手移动可旋转和俯仰。散开后左右移动转动相册，伸食指时只选照片。",en:"Move one hand to turn or tilt. After a burst, move sideways to spin the carousel. Pointing selects instead."}},{id:6,frames:["gesture-6-a.svg","gesture-6-b.svg"],title:{zh:"放大、缩小",en:"Zoom"},desc:{zh:"电脑上双手拉开放大，靠拢缩小。",en:"On a computer, move both hands apart to enlarge, together to shrink."}},{id:7,frames:["gesture-7-a.svg","gesture-7-b.svg"],title:{zh:"捏合缩放",en:"Pinch to zoom"},desc:{zh:"手机上伸出拇指和食指，其余收起。张开放大，捏合缩小。",en:"On a phone, hold out thumb and index finger, others curled. Spread to enlarge, close to shrink."}},{id:8,frames:["gesture-8-a.svg","gesture-8-b.svg"],title:{zh:"三指：显示贺卡",en:"Three fingers: show card"},desc:{zh:"伸出食指、中指和无名指，贺卡逐字出现。收起手指，贺卡淡出。",en:"Hold up index, middle and ring fingers to write out the card. Curl them to fade it away."}}],rr={en:"Camera unavailable here. Open the link in Safari or Chrome, or use touch controls.",zh:"当前浏览器无法使用摄像头，请用 Safari 或 Chrome 打开链接，也可继续触摸操作。"},lr={en:"For camera gestures, open the extracted gift with Everlight.app or Everlight.exe.",zh:"要使用摄像头手势，请先完整解压，再打开 Everlight.app 或 Everlight.exe。"},ye={title:sr,buttonLabel:ir,closeLabel:or,hint:nr,gestures:ar,unavailable:rr,file:lr},hr={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',mute:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12 0 5 6m0-6-5 6"/>'};function dt(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${hr[s]}</svg>`}const cr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="60" cy="56" r="26" stroke="#EAD09E" stroke-width="1.0" stroke-dasharray="2 4" opacity="0.40"/>
  <circle cx="60" cy="56" r="18" stroke="#EAD09E" stroke-width="0.9" opacity="0.22"/>
  <g transform="translate(0.0 2.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M47 93 L47 82 C41 79 39 72 39 63 L39 54 C39 49 44 47 47 50"/>
    <path d="M73 93 L73 82 C79 78 81 71 81 62 L81 53 C81 48 76 46 73 49"/>
    <!-- 4 curled knuckles (index, middle, ring, pinky) -->
    <path d="M46 53 C46 44 54 43 54 53 L54 61 C54 65 46 65 46 61 Z"/>
    <path d="M54 50 C54 41 63 40 63 50 L63 60 C63 64 54 64 54 60 Z"/>
    <path d="M63 51 C63 43 71 42 71 51 L71 60 C71 64 63 64 63 60 Z"/>
    <path d="M71 55 C71 48 79 48 79 55 L79 62 C79 66 71 66 71 62 Z"/>
    <!-- thumb resting cleanly across lower fingers -->
    <path d="M42 70 C47 64 59 63 65 68 C67 70 66 74 62 74 C56 74 49 74 45 77"/>
    <!-- subtle palm contour -->
    <path d="M50 84 C56 86 64 86 70 84" stroke-width="1.15" opacity="0.45"/>
  </g>
  <path d="M60.0 26.0 L60.7 28.3 L63.0 29.0 L60.7 29.7 L60.0 32.0 L59.3 29.7 L57.0 29.0 L59.3 28.3 Z" fill="#FFF2D6" stroke="none" opacity="0.55"/>
</svg>
`,ur=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#EAD09E" stroke-width="1.1" opacity="0.55">
    <path d="M60 22 L60 16"/>
    <path d="M40 27 L35 21"/>
    <path d="M80 27 L85 21"/>
    <path d="M24 44 L17 41"/>
    <path d="M96 44 L103 41"/>
    <path d="M21 63 L14 65"/>
    <path d="M99 63 L106 65"/>
  </g>
  <circle cx="60" cy="56" r="40" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="2 5" opacity="0.28"/>
  <g transform="translate(0.0 3.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <path d="M27.0 23.0 L28.0 26.0 L31.0 27.0 L28.0 28.0 L27.0 31.0 L26.0 28.0 L23.0 27.0 L26.0 26.0 Z" fill="#FFF2D6" stroke="none" opacity="0.90"/>
  <path d="M94.0 24.5 L94.8 27.2 L97.5 28.0 L94.8 28.8 L94.0 31.5 L93.2 28.8 L90.5 28.0 L93.2 27.2 Z" fill="#FFF2D6" stroke="none" opacity="0.85"/>
  <path d="M60.0 4.5 L60.8 7.2 L63.5 8.0 L60.8 8.8 L60.0 11.5 L59.2 8.8 L56.5 8.0 L59.2 7.2 Z" fill="#FFF2D6" stroke="none" opacity="0.88"/>
  <circle cx="18.0" cy="52.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.65"/>
  <circle cx="102.0" cy="54.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.65"/>
  <circle cx="46.0" cy="17.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="75.0" cy="16.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`,dr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#EAD09E" stroke-width="1.1" opacity="0.55">
    <path d="M22 25 L31 33"/><path d="M27 33 L31 33 L31 29"/>
    <path d="M98 25 L89 33"/><path d="M93 33 L89 33 L89 29"/>
    <path d="M60 9 L60 19"/><path d="M57 16 L60 19 L63 16"/>
    <path d="M16 58 L25 58"/><path d="M22 55 L25 58 L22 61"/>
    <path d="M104 58 L95 58"/><path d="M98 55 L95 58 L98 61"/>
  </g>
  <g transform="translate(0.0 4.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <circle cx="22.0" cy="25.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.70"/>
  <circle cx="98.0" cy="25.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.70"/>
  <circle cx="60.0" cy="9.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.70"/>
  <circle cx="16.0" cy="58.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="104.0" cy="58.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`,pr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="60" cy="59" r="24" stroke="#EAD09E" stroke-width="1.15" opacity="0.55"/>
  <circle cx="60" cy="59" r="30" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="1.5 4.5" opacity="0.32"/>
  <g transform="translate(0.0 2.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M47 93 L47 82 C41 79 39 72 39 63 L39 54 C39 49 44 47 47 50"/>
    <path d="M73 93 L73 82 C79 78 81 71 81 62 L81 53 C81 48 76 46 73 49"/>
    <!-- 4 curled knuckles (index, middle, ring, pinky) -->
    <path d="M46 53 C46 44 54 43 54 53 L54 61 C54 65 46 65 46 61 Z"/>
    <path d="M54 50 C54 41 63 40 63 50 L63 60 C63 64 54 64 54 60 Z"/>
    <path d="M63 51 C63 43 71 42 71 51 L71 60 C71 64 63 64 63 60 Z"/>
    <path d="M71 55 C71 48 79 48 79 55 L79 62 C79 66 71 66 71 62 Z"/>
    <!-- thumb resting cleanly across lower fingers -->
    <path d="M42 70 C47 64 59 63 65 68 C67 70 66 74 62 74 C56 74 49 74 45 77"/>
    <!-- subtle palm contour -->
    <path d="M50 84 C56 86 64 86 70 84" stroke-width="1.15" opacity="0.45"/>
  </g>
  <path d="M60.0 17.4 L61.1 20.9 L64.6 22.0 L61.1 23.1 L60.0 26.6 L58.9 23.1 L55.4 22.0 L58.9 20.9 Z" fill="#FFF2D6" stroke="none" opacity="0.95"/>
  <circle cx="42.0" cy="34.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.65"/>
  <circle cx="79.0" cy="36.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`,fr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(52.0 20.0) scale(0.680)"><path d="M0 9 C-2 6 -12 0 -12 -6.5 C-12 -11 -8 -13.5 -4.5 -12.5 C-2 -11.8 -0.6 -9.8 0 -8.3 C0.6 -9.8 2 -11.8 4.5 -12.5 C8 -13.5 12 -11 12 -6.5 C12 0 2 6 0 9 Z" stroke="#EAD09E" stroke-width="1.15" stroke-dasharray="2.5 3" opacity="0.45"/></g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & lower palm -->
    <path d="M49 95 L49 82 C44 79 42 73 43 65 L45 58"/>
    <path d="M71 95 L71 82 C75 78 76 72 76 66"/>
    <!-- index finger angled left-up -->
    <path d="M45 64 L36 39 C34 33 41 31 43 37 L53 60"/>
    <!-- middle finger angled right-up -->
    <path d="M53 60 L60 33 C62 27 69 29 67 35 L60 62"/>
    <!-- curled ring & pinky fingers -->
    <path d="M60 62 C61 56 68 56 68 62 L67 69 C67 73 60 73 60 69 Z"/>
    <path d="M68 64 C69 59 76 59 76 64 L75 71 C75 75 68 75 68 71 Z"/>
    <!-- thumb crossing gracefully over folded knuckles -->
    <path d="M45 71 C49 65 58 64 62 67 C64 69 62 73 58 73 C53 73 49 74 46 77"/>
  </g>
  <circle cx="52.0" cy="21.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.55"/>
</svg>
`,mr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="52" cy="19" r="14" stroke="#EAD09E" stroke-width="0.85" stroke-dasharray="1.5 4" opacity="0.35"/>
  <g transform="translate(52.0 19.0) scale(0.920)"><path d="M0 9 C-2 6 -12 0 -12 -6.5 C-12 -11 -8 -13.5 -4.5 -12.5 C-2 -11.8 -0.6 -9.8 0 -8.3 C0.6 -9.8 2 -11.8 4.5 -12.5 C8 -13.5 12 -11 12 -6.5 C12 0 2 6 0 9 Z" stroke="#EAD09E" stroke-width="1.55" opacity="0.98"/></g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & lower palm -->
    <path d="M49 95 L49 82 C44 79 42 73 43 65 L45 58"/>
    <path d="M71 95 L71 82 C75 78 76 72 76 66"/>
    <!-- index finger angled left-up -->
    <path d="M45 64 L36 39 C34 33 41 31 43 37 L53 60"/>
    <!-- middle finger angled right-up -->
    <path d="M53 60 L60 33 C62 27 69 29 67 35 L60 62"/>
    <!-- curled ring & pinky fingers -->
    <path d="M60 62 C61 56 68 56 68 62 L67 69 C67 73 60 73 60 69 Z"/>
    <path d="M68 64 C69 59 76 59 76 64 L75 71 C75 75 68 75 68 71 Z"/>
    <!-- thumb crossing gracefully over folded knuckles -->
    <path d="M45 71 C49 65 58 64 62 67 C64 69 62 73 58 73 C53 73 49 74 46 77"/>
  </g>
  <path d="M34.0 9.7 L34.8 12.2 L37.3 13.0 L34.8 13.8 L34.0 16.3 L33.2 13.8 L30.7 13.0 L33.2 12.2 Z" fill="#FFF2D6" stroke="none" opacity="0.85"/>
  <path d="M72.0 12.0 L72.7 14.3 L75.0 15.0 L72.7 15.7 L72.0 18.0 L71.3 15.7 L69.0 15.0 L71.3 14.3 Z" fill="#FFF2D6" stroke="none" opacity="0.80"/>
  <circle cx="65.0" cy="9.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`,gr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(80 24) rotate(6)" stroke="#EAD09E" stroke-width="1.2" opacity="0.52">
    <rect x="-15" y="-12" width="30" height="24" rx="3"/>
    <path d="M-9 6 L-3 -1 L2 4 L6 0 L10 6" stroke-width="1.0" opacity="0.65"/>
    <circle cx="-6" cy="-5" r="2" stroke-width="1.0" opacity="0.65"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M35 95 L35 84 C29 80 28 73 30 65 L35 55"/>
    <path d="M58 95 L58 84 C64 80 67 73 66 64"/>
    <!-- extended index finger pointing toward upper-right -->
    <path d="M40 58 L54 36 C57 31 63 35 60 40 L49 60"/>
    <!-- curled middle, ring, pinky -->
    <path d="M49 60 C52 55 58 56 57 62 L54 67 C52 71 46 69 48 64"/>
    <path d="M55 64 C58 59 64 61 62 66 L60 71 C58 75 52 73 54 68"/>
    <path d="M61 68 C63 64 68 66 66 71 L64 75 C62 78 58 77 59 72"/>
    <!-- thumb tucked gently across palm -->
    <path d="M32 69 C35 62 43 60 46 64 C47 67 44 70 40 71 C37 72 34 74 33 77"/>
  </g>
</svg>
`,yr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(80 24) rotate(6)">
    <rect x="-19" y="-16" width="38" height="32" rx="5" stroke="#EAD09E" stroke-width="0.95" stroke-dasharray="2 3.5" opacity="0.48"/>
    <rect x="-15" y="-12" width="30" height="24" rx="3" stroke="#EAD09E" stroke-width="1.65" opacity="0.98"/>
    <path d="M-9 6 L-3 -1 L2 4 L6 0 L10 6" stroke="#EAD09E" stroke-width="1.15" opacity="0.80"/>
    <circle cx="-6" cy="-5" r="2" stroke="#EAD09E" stroke-width="1.15" opacity="0.80"/>
  </g>
  <circle cx="59" cy="35" r="5.5" stroke="#FFF2D6" stroke-width="0.95" opacity="0.58"/>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M35 95 L35 84 C29 80 28 73 30 65 L35 55"/>
    <path d="M58 95 L58 84 C64 80 67 73 66 64"/>
    <!-- extended index finger pointing toward upper-right -->
    <path d="M40 58 L54 36 C57 31 63 35 60 40 L49 60"/>
    <!-- curled middle, ring, pinky -->
    <path d="M49 60 C52 55 58 56 57 62 L54 67 C52 71 46 69 48 64"/>
    <path d="M55 64 C58 59 64 61 62 66 L60 71 C58 75 52 73 54 68"/>
    <path d="M61 68 C63 64 68 66 66 71 L64 75 C62 78 58 77 59 72"/>
    <!-- thumb tucked gently across palm -->
    <path d="M32 69 C35 62 43 60 46 64 C47 67 44 70 40 71 C37 72 34 74 33 77"/>
  </g>
  <path d="M98.0 8.0 L99.0 11.0 L102.0 12.0 L99.0 13.0 L98.0 16.0 L97.0 13.0 L94.0 12.0 L97.0 11.0 Z" fill="#FFF2D6" stroke="none" opacity="0.95"/>
  <path d="M61.0 9.2 L61.7 11.3 L63.8 12.0 L61.7 12.7 L61.0 14.8 L60.3 12.7 L58.2 12.0 L60.3 11.3 Z" fill="#FFF2D6" stroke="none" opacity="0.78"/>
</svg>
`,vr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M16 79 C36 93 84 93 104 79" stroke="#EAD09E" stroke-width="1.0" stroke-dasharray="2 3.5" opacity="0.38"/>
  <path d="M58 86 C73 87 86 84 95 79" stroke="#EAD09E" stroke-width="1.35" opacity="0.82"/>
  <path d="M89 78 L96 78.5 L93 85" stroke="#EAD09E" stroke-width="1.35" opacity="0.82"/>
  <g transform="translate(-8.0 -2.0) scale(0.800)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <circle cx="99.0" cy="77.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.65"/>
</svg>
`,wr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M16 79 C36 93 84 93 104 79" stroke="#EAD09E" stroke-width="1.0" stroke-dasharray="2 3.5" opacity="0.38"/>
  <path d="M25 79 C40 86 55 87 67 84" stroke="#EAD09E" stroke-width="1.35" opacity="0.72"/>
  <path d="M31 78 L24 78.5 L27 85" stroke="#EAD09E" stroke-width="1.2" opacity="0.55"/>
  <g transform="translate(28.0 -2.0) scale(0.800)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <path d="M90.0 20.8 L90.8 23.2 L93.2 24.0 L90.8 24.8 L90.0 27.2 L89.2 24.8 L86.8 24.0 L89.2 23.2 Z" fill="#FFF2D6" stroke="none" opacity="0.85"/>
  <circle cx="35.0" cy="83.0" r="1.15" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="48.0" cy="86.0" r="1.15" fill="#EAD09E" stroke="none" opacity="0.68"/>
</svg>
`,xr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(8 14) scale(0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g transform="translate(112 14) scale(-0.58 0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g stroke="#EAD09E" stroke-width="1.3" opacity="0.82">
    <path d="M51 87 L24 87"/><path d="M29 82.5 L24 87 L29 91.5"/>
    <path d="M69 87 L96 87"/><path d="M91 82.5 L96 87 L91 91.5"/>
  </g>
  <path d="M60.0 18.8 L60.8 21.2 L63.2 22.0 L60.8 22.8 L60.0 25.2 L59.2 22.8 L56.8 22.0 L59.2 21.2 Z" fill="#FFF2D6" stroke="none" opacity="0.72"/>
  <circle cx="60.0" cy="87.0" r="1.40" fill="#EAD09E" stroke="none" opacity="0.70"/>
</svg>
`,br=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(-8 14) scale(0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g transform="translate(128 14) scale(-0.58 0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g stroke="#EAD09E" stroke-width="1.3" opacity="0.78">
    <path d="M25 87 L50 87"/><path d="M45 82.5 L50 87 L45 91.5"/>
    <path d="M95 87 L70 87"/><path d="M75 82.5 L70 87 L75 91.5"/>
  </g>
  <circle cx="60" cy="46" r="11" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="1.5 3.5" opacity="0.48"/>
  <path d="M60.0 39.8 L61.5 44.5 L66.2 46.0 L61.5 47.5 L60.0 52.2 L58.5 47.5 L53.8 46.0 L58.5 44.5 Z" fill="#FFF2D6" stroke="none" opacity="0.96"/>
  <circle cx="60.0" cy="30.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="60.0" cy="62.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`,Mr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(88 30) scale(0.70)"><path d="M0 -6.2 L1.5 -1.5 L6.2 0 L1.5 1.5 L0 6.2 L-1.5 1.5 L-6.2 0 L-1.5 -1.5 Z" fill="#FFF2D6" stroke="none" opacity="0.70"/></g>
  <circle cx="88" cy="30" r="8" stroke="#EAD09E" stroke-width="0.85" stroke-dasharray="1.5 3.5" opacity="0.40"/>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- index tilted toward the thumb, tips close together -->
    <path d="M49 63 L41 45 C39 40 45 37 47 42 L56 61"/>
    <!-- curled middle, ring, pinky -->
    <path d="M56 62 C58 57 64 57 64 63 L62 69 C61 73 55 72 56 67"/>
    <path d="M63 65 C65 60 71 61 70 66 L68 72 C67 76 61 75 62 70"/>
    <path d="M69 69 C71 65 76 67 74 72 L72 76 C71 79 66 78 67 74"/>
    <!-- wrist & palm -->
    <path d="M50 97 L50 86 C46 83 45 80 46 76"/>
    <path d="M72 97 L72 86 C76 82 77 78 75 74"/>
    <!-- thumb reaching up toward the index tip -->
    <path d="M46 77 C41 72 37 66 35 59 C34 54 40 52 41 57 L47 67"/>
  </g>
</svg>
`,kr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(88 30) scale(1.55)"><path d="M0 -6.2 L1.5 -1.5 L6.2 0 L1.5 1.5 L0 6.2 L-1.5 1.5 L-6.2 0 L-1.5 -1.5 Z" fill="#FFF2D6" stroke="none" opacity="0.95"/></g>
  <circle cx="88" cy="30" r="17" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="1.5 3.5" opacity="0.45"/>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- index straight up -->
    <path d="M49 63 L46 33 C45 27 52 26 53 32 L57 61"/>
    <!-- curled middle, ring, pinky -->
    <path d="M56 62 C58 57 64 57 64 63 L62 69 C61 73 55 72 56 67"/>
    <path d="M63 65 C65 60 71 61 70 66 L68 72 C67 76 61 75 62 70"/>
    <path d="M69 69 C71 65 76 67 74 72 L72 76 C71 79 66 78 67 74"/>
    <!-- wrist & palm -->
    <path d="M50 97 L50 86 C46 83 45 80 46 76"/>
    <path d="M72 97 L72 86 C76 82 77 78 75 74"/>
    <!-- thumb spread out to the side -->
    <path d="M46 77 C39 73 31 67 24 60 C20 56 24 51 28 54 L44 64"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.2" opacity="0.80">
    <path d="M28 46 C30 38 36 33 42 31"/><path d="M27.5 41.5 L28 46 L32 44"/><path d="M38 29.5 L42 31 L39.5 34.5"/>
  </g>
  <circle cx="70.0" cy="12.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="106.0" cy="46.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.55"/>
</svg>
`,zr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(93 34) rotate(6)" stroke="#EAD09E" stroke-width="1.1" stroke-dasharray="2.5 3" opacity="0.42">
    <rect x="-14" y="-18" width="28" height="36" rx="2.5"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M42 97 L42 85 C37 81 36 74 38 67 L41 62"/>
    <path d="M68 97 L68 85 C72 81 73 76 71 70"/>
    <!-- index, middle and ring fingers raised -->
    <path d="M41 63 L37 37 C36 31 43 30 44 36 L48 60"/>
    <path d="M48 60 L49 31 C49 25 56 25 56 31 L56 59"/>
    <path d="M56 59 L60 37 C61 31 68 32 67 38 L63 62"/>
    <!-- little finger curled -->
    <path d="M63 63 C65 58 71 59 70 65 L68 71 C67 75 61 74 62 69"/>
    <!-- thumb folded across the palm -->
    <path d="M39 73 C43 67 52 66 56 69 C58 71 56 75 52 75 C47 75 43 76 40 79"/>
  </g>
</svg>
`,Lr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(93 34) rotate(6)" stroke="#EAD09E" opacity="1.00">
    <rect x="-14" y="-18" width="28" height="36" rx="2.5" stroke-width="1.3"/>
    <g stroke-width="1.05" opacity="0.80">
      <path d="M-9 -10 C-6 -12 -3 -8 0 -10 C3 -12 5 -9 8 -10"/>
      <path d="M-9 -3 C-6 -5 -3 -1 0 -3 C3 -5 5 -2 9 -3"/>
      <path d="M-9 4 C-6 2 -3 6 0 4 C2 3 3 5 5 4"/>
    </g>
    <path d="M2 12 L9 12" stroke-width="1.0" opacity="0.60"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M42 97 L42 85 C37 81 36 74 38 67 L41 62"/>
    <path d="M68 97 L68 85 C72 81 73 76 71 70"/>
    <!-- index, middle and ring fingers raised -->
    <path d="M41 63 L37 37 C36 31 43 30 44 36 L48 60"/>
    <path d="M48 60 L49 31 C49 25 56 25 56 31 L56 59"/>
    <path d="M56 59 L60 37 C61 31 68 32 67 38 L63 62"/>
    <!-- little finger curled -->
    <path d="M63 63 C65 58 71 59 70 65 L68 71 C67 75 61 74 62 69"/>
    <!-- thumb folded across the palm -->
    <path d="M39 73 C43 67 52 66 56 69 C58 71 56 75 52 75 C47 75 43 76 40 79"/>
  </g>
  <path d="M77.0 9.0 L77.8 11.4 L80.2 12.2 L77.8 13.0 L77.0 15.4 L76.2 13.0 L73.8 12.2 L76.2 11.4 Z" fill="#FFF2D6" stroke="none" opacity="0.88"/>
  <path d="M110.0 50.0 L110.7 52.2 L112.9 52.9 L110.7 53.6 L110.0 55.8 L109.3 53.6 L107.1 52.9 L109.3 52.2 Z" fill="#FFF2D6" stroke="none" opacity="0.80"/>
</svg>
`,Cr=[[cr,ur],[dr,pr],[fr,mr],[gr,yr],[vr,wr],[xr,br],[Mr,kr],[zr,Lr]];function _r(s,t,e){const i=s.querySelector("#gesture-help"),o=document.createElement("dialog");o.id="gesture-guide",o.setAttribute("aria-labelledby","guide-title"),s.append(o);let a;function n(r){a=r,i.textContent=ye.buttonLabel[r],o.open&&l(r)}function l(r){o.lang=r==="zh"?"zh-CN":"en",o.innerHTML=`
      <div class="guide-inner">
        <header>
          <h2 id="guide-title">${ye.title[r]}</h2>
          <button type="button" id="guide-language">${r==="zh"?"English":"中文"}</button>
          <button type="button" autofocus id="guide-close" aria-label="${ye.closeLabel[r]}">${dt("close")}</button>
        </header>
        <div class="guide-body" tabindex="0">
          <p>${ye[t][r]}</p>
          <ul>${ye.gestures.map(({title:h,desc:u},p)=>`<li>
            <div aria-hidden="true" class="guide-frames">${Cr[p].join("")}</div>
            <div><strong>${h[r]}</strong><p>${u[r]}</p></div>
          </li>`).join("")}</ul>
        </div>
      </div>`,o.querySelector("#guide-language").onclick=()=>{l(r==="zh"?"en":"zh"),o.querySelector("#guide-language").focus()},o.querySelector("#guide-close").onclick=()=>o.close()}return i.addEventListener("click",()=>{e(),l(a),o.showModal()}),o.addEventListener("click",r=>{r.target===o&&o.close()}),o.addEventListener("close",()=>{o.replaceChildren(),i.focus({preventScroll:!0})}),{dialog:o,translate:n}}const Sr=2200,mo={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function ws(s){return s.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function ht(s,t,e=s){return`<button class="round-action" type="button" id="${s}" data-label="${e}">${dt(t)}</button>`}function Ar(s,t=!1){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${dt("sparkle")}<span>Everlight</span>
        <button type="button" id="gesture-help" aria-haspopup="dialog" aria-controls="gesture-guide"></button>
      </div>
      <div class="gift-header-actions">
        ${s?'<button type="button" id="leave-preview" data-text="back" hidden></button>':""}
        <button type="button" id="skip-show" data-text="skip" hidden></button>
      </div>
    </header>
    <main class="gift-layout">
      ${s?'<aside id="studio-slot" class="studio-slot"></aside>':""}
      <section class="gift-stage" id="gift-stage" aria-label="Everlight">
        <canvas id="gift-world" aria-hidden="true"></canvas>
        <div id="gift-orbs" class="gift-orbs" inert></div>
        <div class="gesture-cursor" id="gesture-cursor" hidden aria-hidden="true"></div>
        <p id="stage-error" data-text="webgl" role="status" hidden></p>
        <div class="gesture-preview" id="gesture-preview" hidden>
          <video autoplay muted playsinline id="gesture-video" aria-hidden="true"></video>
          <span id="gesture-status" role="status"></span>
          ${ht("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          ${s?`<div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${dt("sparkle")}
              <select id="gift-palette" data-label="color">${ws([...Object.keys(ke),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${dt("moon")}
              <select id="gift-background" data-label="background">${ws([...Object.keys(Es),"custom"])}</select>
            </label>
            <label data-label="music">${dt("volume")}
              <select id="gift-track" data-label="music">${ws([...Object.keys(Ts),"custom"])}</select>
            </label>
            <label data-label="ink">${dt("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Jt).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${dt("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(mo).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>`:""}
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${s?ht("dock-toggle","sliders","settings"):""}
            ${t?ht("motion-toggle","pause","motionPause"):""}
            ${ht("play-audio","play","play")}
            ${ht("meteor-toggle","meteor","meteor")}
            ${ht("gesture-toggle","hand","camera")}
            <button class="round-action" type="button" id="letter-toggle" data-label="card" aria-controls="gift-letter" hidden>
              ${dt("email")}<span data-text="card"></span>
            </button>
            ${ht("shape-heart","heart","heart")}
            ${ht("shape-burst","burst","burst")}
            ${ht("view-reset","refresh","reset")}
            ${ht("replay-show","replay","replay")}
          </div>
          <p class="gesture-hint" id="gesture-hint" hidden></p>
          <div class="mouse-instructions" data-text="hints"></div>
          <div class="touch-instructions" data-text="touchHints"></div>
          <span id="input-status" role="status" hidden></span>
        </div>
      </section>
      <aside class="letter-slot">
        <article class="gift-letter" id="gift-letter" aria-labelledby="letter-heading">
          <div class="letter-content">
            <h2 class="sr-only" id="letter-heading" data-text="edition"></h2>
            <div class="letter-writing">
              <div class="letter-scroll" id="letter-scroll" tabindex="0" aria-label="Letter">
                <div class="ink" aria-hidden="true"></div>
              </div>
              <span class="ink-quill" aria-hidden="true"></span>
            </div>
            <div class="letter-text sr-only"></div>
          </div>
        </article>
      </aside>
    </main>
    <div class="show-credit" id="show-credit" hidden aria-live="off">
      <div class="credit-ornament" aria-hidden="true">${dt("sparkle")}</div>
      <p class="credit-brand">Everlight</p>
      <p class="credit-name" data-text="credit"></p>
      <p class="credit-open" id="credit-open" data-text="openGift" hidden></p>
      <div class="credit-lights" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    </div>
    <dialog id="gesture-dialog" class="gift-dialog">
      <h2 data-text="cameraTitle"></h2>
      <p data-text="cameraNote"></p><p data-text="cameraPoses"></p><p data-text="cameraFile" hidden></p>
      <div class="dialog-actions">
        <button data-text="close" type="button" data-close="gesture-dialog"></button>
        <button data-text="enable" id="start-camera" type="button"></button>
      </div>
    </dialog>
    <dialog id="memory-dialog" class="memory-dialog" aria-label="Photo">
      <div class="memory-shade" aria-hidden="true"></div>
      <figure>
        <div class="memory-mat"></div>
        <div class="memory-crop"><img id="memory-image" alt="" /></div>
      </figure>
      <div class="memory-footer">
        <div id="memory-caption" class="memory-caption" hidden></div>
        <div class="memory-controls">
          ${ht("memory-previous","left","previous")}
          <output id="memory-counter"></output>
          ${ht("memory-next","right","next")}
          ${ht("memory-close","close","close")}
        </div>
      </div>
    </dialog>
    <p class="brand-credit" data-text="brandCredit"></p>
    <audio id="gift-audio" preload="none" loop></audio>`}function Hr(s,t,e,i={}){const o=_o(),a=!!i.creator&&!o;s.classList.add("everlight"),s.dataset.device=o&&!a?"phone":"desktop",s.dataset.card=me(void 0,a?"edit":"intro"),s.dataset.view=a?"studio":"gift",s.dataset.phase=a?"complete":"credit",s.innerHTML=Ar(a,o&&!a);const n=d=>s.querySelector(`#${d}`),l=n("gift-stage"),r=matchMedia("(hover: hover)"),h=s.querySelector(".gift-backdrop"),u=new tr(n("gift-letter")),p=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,f=n("memory-dialog"),c=n("gesture-dialog");e.offline&&location.protocol==="file:"&&(c.querySelector('[data-text="cameraFile"]').hidden=!1,c.querySelector('[data-text="cameraNote"]').hidden=!0,c.querySelector('[data-text="cameraPoses"]').hidden=!0,n("start-camera").hidden=!0);const m=o&&!a,w=m&&window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&location.protocol!=="file:",v=m&&/MicroMessenger/i.test(navigator.userAgent),M=location.protocol==="file:"?"file":m&&!w?"unavailable":"hint",g=_r(s,M,()=>qt.lose());v&&x();function x(d=!1){const b="everlight-wechat-stay";try{if(!d&&sessionStorage.getItem(b))return}catch{}const T=/iPhone|iPad|iPod/i.test(navigator.userAgent),P=document.createElement("div");P.className="wechat-guide",P.setAttribute("role","dialog"),P.setAttribute("aria-modal","true"),P.innerHTML=`<svg class="wechat-arrow" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M18 108C40 70 66 44 104 18" /><path d="M76 14l30 3-6 29" /></svg>
      <p data-text="${T?"wechatIos":"wechatAndroid"}"></p>
      <button type="button" data-text="wechatStay"></button>`,d&&P.querySelectorAll("[data-text]").forEach(B=>{B.textContent=et(B.dataset.text)}),s.append(P),P.querySelector("button").addEventListener("click",()=>{try{sessionStorage.setItem(b,"1")}catch{}P.remove()})}const k=n("gift-orbs"),y=n("gift-audio"),z=n("dock-settings"),L=n("swipe-hint"),S=matchMedia("(prefers-reduced-motion: reduce)").matches,A=n("meteor-toggle"),E=s.querySelector(".shooting-star");let $=!S,F,D,C=ns(t),R={...i.custom},H=i.medians,_,I,j,U;const O=zn(f,k,S);let G="tree",X=[];const _t=new Map;let at=-1,$s=0,Rs=0,Bs=0,Qs,Oe=0;const et=d=>d==="topper"?C.language==="zh"?"树顶装饰":"Tree topper":We(C.language,d),Ne=()=>s.dataset.view!=="studio"&&!p&&C.palette==="rose"&&C.background==="night"&&C.topper==="star"&&C.colors.every((d,b)=>d.toLowerCase()===ke.rose[b]);function go(){Oe=performance.now()+Sr,s.dataset.chrome="shown"}function yo(d){const b=Ne();s.toggleAttribute("data-front-design",b),_&&_.setFrontDesign(b);const T=document.activeElement,B=!b||o||G!=="tree"||U!=="complete"||d<Oe||z&&!z.hidden||f.open||c.open||g.dialog.open||I||s.dataset.card==="shown"||s.dataset.hint==="shown"||s.contains(T)&&T.matches(":focus-visible")||r.matches&&s.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";s.dataset.chrome!==B&&(s.dataset.chrome=B)}for(const d of["pointermove","pointerdown","keydown","focusin"])s.addEventListener(d,go,{capture:!0,passive:!0});function Le(d,b){const T=et(b);d.dataset.label=b,d.setAttribute("aria-label",T),d.closest(".dock-actions")?d.dataset.tooltip=T:d.tagName!=="LABEL"&&(d.title=T)}function Is(){clearTimeout(F),D?.cancel()}function he(){Is(),A.setAttribute("aria-pressed",String($)),!(!$||document.hidden)&&(F=setTimeout(()=>{he();const d=14+Math.random()*42,b=Math.random()<.5?d:180-d,T=22+Math.random()*20,P=Math.cos(b*Math.PI/180)*T,B=Math.sin(b*Math.PI/180)*T,Y=b+180;E.style.left=`${8+Math.random()*84}%`,E.style.top=`${4+Math.random()*42}%`,E.style.width=`${70+Math.random()*150}px`,D=E.animate([{transform:`translate3d(0, 0, 0) rotate(${Y}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${P}vw, ${B}vw, 0) rotate(${Y}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}A.addEventListener("click",()=>{$=!$,he()}),document.addEventListener("visibilitychange",he),window.addEventListener("pagehide",Is),window.addEventListener("pageshow",he),he();function Hs(){document.documentElement.lang=C.language==="zh"?"zh-CN":"en",s.querySelectorAll("[data-text]").forEach(b=>{b.textContent=et(b.dataset.text)}),s.querySelectorAll("[data-label]").forEach(b=>Le(b,b.dataset.label));for(const b of k.children)b.setAttribute("aria-label",Fe(Number(b.dataset.index)));const d={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};if(a){for(const b of n("gift-ink").options)d[b.value]&&(b.textContent=et(d[b.value]));for(const b of n("gift-topper").options)b.textContent=mo[b.value][C.language==="zh"?1:0]}o&&(n("credit-open").textContent=et("tapGift")),bo(),Ke(),g.translate(C.language),a||(document.title=C.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let St;function Ce(){u.update(Cn(C),H),St===void 0&&u.finish()}async function Ze(d){const b=++$s,T=await(d==="custom"?R.background:e.url(Es[d]));b===$s&&(s.dataset.background=d,T&&h.style.setProperty("--scenery",`url("${T}")`),_?.setBackground(d))}async function _e(d,b=!1){const T=++Bs,P=await(d==="custom"?R.music:e.url(Ts[d]));if(!(T!==Bs||!P)){if(y.getAttribute("src")!==P&&(y.src=P),!b)return!1;try{return await y.play(),!0}catch(B){return B.name!=="NotAllowedError"&&jt("muteError"),!1}}}let Xe;async function Se(){cancelAnimationFrame(Xe),y.volume=0;const d=await _e(C.track,!0),b=performance.now(),T=P=>{y.volume=Math.max(0,Math.min(1,(P-b)/2e3)),y.volume<1&&(Xe=requestAnimationFrame(T))};return d?Xe=requestAnimationFrame(T):y.volume=1,d}let Ye=!1,ce;async function Ws(){if(ce?.(),Ne()){de();const b=new AbortController;if(ce=()=>b.abort(),await Se()||b.signal.aborted)return;const T=P=>{P.target.closest?.("#play-audio, #gesture-help, #gesture-guide")||["Tab","Shift","Control","Alt","Meta"].includes(P.key)||(b.abort(),Se())};for(const P of["pointerdown","keydown"])window.addEventListener(P,T,{capture:!0,signal:b.signal});return}if(await Se()||S){if(a&&s.dataset.view!=="preview")return;de();return}if(a&&s.dataset.view!=="preview")return;de(),Ye=!0,s.dataset.gate="waiting",n("credit-open").hidden=!1;const d=b=>{b.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(b.key)||(ce(),Se(),de())};ce=()=>{window.removeEventListener("pointerdown",d,!0),window.removeEventListener("keydown",d,!0),Ye=!1,delete s.dataset.gate,n("credit-open").hidden=!0},window.addEventListener("pointerdown",d,!0),window.addEventListener("keydown",d,!0)}function jt(d){const b=n("input-status");b.textContent=d?et(d):"",b.hidden=!d}function Ke(){const d=n("play-audio"),b=y.paused?"play":"pause";d.innerHTML=dt(o&&!a?y.paused?"mute":"volume":b),d.toggleAttribute("data-playing",!y.paused),Le(d,b)}function vo(){s.style.setProperty("--ink",C.ink),a&&(n("gift-ink").value=Object.keys(Jt).find(d=>Jt[d]===C.ink)??"custom",n("gift-ink-color").value=C.ink)}function Je(){if(vo(),!!a){n("gift-palette").value=C.palette,n("gift-low").value=C.colors[0],n("gift-high").value=C.colors[1],n("gift-colors").hidden=C.palette!=="custom";for(const[d,b,T]of[["gift-background","background",C.background],["gift-track","music",C.track],["gift-topper","shape",C.topper]]){const P=n(d);P.querySelector('option[value="custom"]').hidden=b==="shape"?!C.shape.length&&!R.shape?.length:!R[b],P.value=T}}}let Gs=C.shape;const Ae=()=>R.shape?.length?R.shape:Gs;function Pt(d){C=ns({...C,...d,shape:Ae()}),Je(),Ut(),i.onSettings?.(C)}let Te;function Ee(d){G=d,s.dataset.card&&(s.dataset.card=me(s.dataset.card,"reshape")),s.dataset.shape=d,_?.setState(d),k.inert=d==="tree",n("shape-heart").setAttribute("aria-pressed",String(d==="heart")),n("shape-burst").setAttribute("aria-pressed",String(d==="cloud"));const b=d==="cloud"?"gather":"burst";Le(n("shape-burst"),b),Ut(),Mt.clear()}const rt=er(s,()=>({scene:_,mode:g.dialog.open?"guide":f.open?"photo":I?G==="cloud"?"carousel":"gestures":"manual"})),Mt=new mn((d,b)=>{b?.classList.remove("targeted"),d?.classList.add("targeted"),d&&rt.event("point:highlight")}),qt=new wn({onPose(d){if(g.dialog.open||c.open)return;if(f.open){d==="fist"&&(De(),rt.event("fist:close"));return}if(d==="palm"&&G==="cloud"){const T=Mt.consume(performance.now());T&&(Pe(Number(T.dataset.index),!0),rt.event("palm:photo"));return}if(d==="three"){Ot(!0),rt.event("three:card");return}const b={palm:"cloud",fist:"tree",peace:"heart"}[d];b&&(Nt(b),rt.event(d+":"+b))},onRelease(d){d!=="three"||f.open||qs()},onPinch(d,b){if(_){if(d===null){Te=void 0,rt.event("pinch:end");return}(b||Te===void 0)&&(Te=_.scaleTarget),_.setScale(Te*d),rt.event(b?"pinch:start":d>1?"pinch:enlarge":"pinch:shrink")}},pinch:m,onOrbit(d,b){_&&(_.orbitBy(d,b),rt.event(G==="cloud"?"spin":"orbit"))},onScale(d){_&&(_.scaleBy(d),rt.event(d>1?"enlarge":"shrink"))},onLost(){Mt.clear()}});function wo(d){if(window.everlightLog?.(`camera state ${d}`),d==="ready"){s.dataset.camera="ready",n("gesture-status").textContent=et(m?"posesShort":"ready");return}Vt(d),n("gesture-preview").hidden=!1;const b=m&&d==="cameraUnavailable"?"cameraPhoneError":d;n("gesture-status").textContent=et(b),s.dataset.camera="error",v&&x(!0)}function Vt(d="off"){I?.stop(),I=void 0,rt.stop(typeof d=="string"?d:"off"),s.dataset.camera="off",n("gesture-preview").hidden=!0,n("gesture-toggle").setAttribute("aria-pressed","false"),n("gesture-cursor").hidden=!0,qt.stop(),m&&_?.setLowPower(!1)}function js(){Vt(),jt(),n("gesture-preview").hidden=!1,n("gesture-status").textContent=et("starting"),n("gesture-toggle").setAttribute("aria-pressed","true"),s.dataset.camera="starting";const d=Xo(),b=(P,B)=>{!g.dialog.open&&!c.open&&qt.receive(P,B,G==="cloud",f.open)};let T=-1/0;I=new Jo(n("gesture-video"),()=>Yo(e,d),wo,(P,B)=>{B-T>1e3&&b(P,B)},m||!d),rt.enabled&&(window.everlightInjectHands=P=>{T=performance.now(),I?.onStats?.({hands:P,ms:0,latency:0,stale:!1}),b(P,T)}),I.onPause=()=>qt.lose(),I.onReset=()=>{qt.lose(),s.dataset.camera="recovering",n("gesture-status").textContent=et("starting")},rt.start(I,d),m&&_?.setLowPower(!0),I.start()}function xo(d,b){if(!I||!_)return;const T=qt.frame(d,b),P=n("gesture-cursor");if(P.hidden=!T||G!=="cloud"||f.open,P.hidden){Mt.hide(d);return}const B=T.x*_.width,Y=T.y*_.height;P.style.transform=`translate(${B}px, ${Y}px)`;const lt=_.findOrb(B,Y);Mt.update(lt??null,d)}function Ut(){L.hidden=!o||G!=="tree"||U!=="complete";const d=s.dataset.card==="shown"?"swipeDown":"swipeUp";L.dataset.text!==d&&(L.dataset.text=d,L.textContent=et(d)),L.setAttribute("aria-expanded",String(s.dataset.card==="shown"));const b=n("letter-toggle");b.hidden=o||s.dataset.view==="studio",b.setAttribute("aria-expanded",String(s.dataset.card==="shown"))}function qs(){s.dataset.card==="shown"&&(Ot(!1),s.dataset.cardExit="slow",rt.event("card:hide"))}function Ot(d){j===void 0&&(d&&delete s.dataset.cardExit,s.dataset.card=me(s.dataset.card,d?"show":"hide"),d&&!S?(u.start(),St=performance.now()):(St=void 0,d?u.finish():u.parkQuill()),Ut())}let ts=!1,es;function bo(){const d=n("gesture-hint");d.innerHTML=et("gestureHint").replace("{hand}",`<span class="hint-icon" role="img" aria-label="${et("camera")}">${dt("hand")}</span>`)}function Vs(){ts||m&&!w||(ts=!0,n("gesture-hint").hidden=!1,s.dataset.hint="shown",es=setTimeout(Us,6500))}function Us(){clearTimeout(es),s.dataset.hint==="shown"&&(s.dataset.hint="fading",es=setTimeout(()=>{n("gesture-hint").hidden=!0,delete s.dataset.hint},650))}function ue(d){U!==d&&(U=d,d==="complete"&&Vs(),s.dataset.phase=d,d==="complete"&&m&&!w&&jt("cameraTouchOnly"),n("show-credit").hidden=d!=="credit"&&d!=="dissolve",n("skip-show").hidden=d==="complete",Ut())}function de(){if(jt(),z&&!z.hidden&&n("dock-toggle").click(),s.dataset.card=me(s.dataset.card,"intro"),St=void 0,u.parkQuill(),Ee("tree"),_?.resetView(),S){pe();return}j=performance.now(),_?.replay(j),ue("credit")}function pe(){j=void 0,_?.skip(),ue("complete"),Ne()&&(Oe=0)}function Os(d){const b=Math.min(.05,(d-(Qs??d))/1e3);if(Qs=d,Ye&&j!==void 0&&(j=d,_&&(_.showStart=d)),j!==void 0&&!document.hidden){const T=d-j;T<Ve-200?ue("credit"):T<Ve+100?ue("dissolve"):T<Pa?ue("climb"):pe()}if(St!==void 0&&!document.hidden){const T=Math.max(0,d-St);T<(u.total??2e3)?u.setElapsed(T):(St=void 0,u.finish(),n("letter-scroll").scrollTop=0)}yo(d),xo(d,b),requestAnimationFrame(Os)}function Nt(d){j!==void 0&&pe(),d==="cloud"&&s.dataset.view!=="studio"&&qs(),Ee(d)}const Fe=d=>`${et("photo")} ${d+1}`;function ss(d){const b=n("memory-caption"),T=Ge(d||"");if(!T){b.hidden=!0,b.replaceChildren(),b.removeAttribute("aria-label");return}b.hidden=!1,b.setAttribute("aria-label",T);const P=Math.max(180,Math.min(window.innerWidth*.72,760)-48);Ya(b,T,P)}function Pe(d,b=!1){const T=X[d],P=T&&_t.get(T.url);!P||g.dialog.open||f.open&&!O.settled||f.open&&at===d||(at=d,P.id="memory-image",P.alt=T.caption||Fe(d),n("memory-image").replaceWith(P),n("memory-counter").value=`${d+1} / ${X.length}`,n("memory-previous").hidden=n("memory-next").hidden=X.length<2,O.show(_?.orbs[d],P,b),Mt.clear(),ss(T.caption))}function De(){Mt.clear(),O.close()}async function Mo(d,b){try{let T=_t.get(d);if(!T){if(T=new Image,T.decoding="async",T.src=d,await T.decode(),!b.isConnected)return;_t.set(d,T)}const P=Math.min(T.naturalWidth,T.naturalHeight);b.getContext("2d").drawImage(T,(T.naturalWidth-P)/2,(T.naturalHeight-P)/2,P,P,0,0,b.width,b.height),b.parentElement.disabled=!1}catch{}}async function Ns(d){const b=++Rs,T=(await Promise.all(d.map(async(B,Y)=>{if(typeof B=="object"&&B){const Dt=B.url;return Dt?{url:Dt,caption:Ge(B.caption||"")}:null}const lt=await e.url(B);return lt?{url:lt,caption:Ge(C.captions?.[Y]||"")}:null}))).filter(Boolean);if(b!==Rs)return;Mt.clear(),f.open&&O.dismiss(),X=T;for(const B of _t.keys())X.some(Y=>Y.url===B)||_t.delete(B);const P=X.map((B,Y)=>{const lt=document.createElement("button");lt.type="button",lt.className="memory-orb",lt.dataset.index=Y,lt.setAttribute("aria-label",B.caption?`${Fe(Y)}: ${B.caption}`:Fe(Y));const Dt=document.createElement("canvas");return Dt.width=Dt.height=192,lt.append(Dt),lt.disabled=!0,Mo(B.url,Dt),lt.addEventListener("click",()=>Pe(Y)),lt});k.replaceChildren(...P),_?.setOrbs(P)}function ko(d,b,T={}){const P=C,B=R;R={...R,...T},C=ns(d),C.shape.length&&(Gs=C.shape),P.language!==C.language&&Hs(),(P.topper!==C.topper||C.topper==="custom"&&B.shape!==R.shape)&&_?.setTopper(C.topper,Ae()),_?.setColors(C.colors),Je(),Ut(),Ce(),(P.background!==C.background||B.background!==R.background)&&Ze(C.background),(P.track!==C.track||B.music!==R.music)&&y.hasAttribute("src")&&_e(C.track,!y.paused),b&&Ns(b)}if(a){n("gift-palette").addEventListener("change",d=>{const b=d.target.value,T=ke[b]??C.colors;Pt({palette:b,colors:T}),_?.setColors(T)});for(const d of["gift-low","gift-high"])n(d).addEventListener("input",()=>{const b=[n("gift-low").value,n("gift-high").value];Pt({colors:b,palette:"custom"}),_?.setColors(b)});n("gift-ink").addEventListener("change",d=>{Jt[d.target.value]?Pt({ink:Jt[d.target.value]}):n("gift-ink-color").click()}),n("gift-ink-color").addEventListener("input",d=>Pt({ink:d.target.value})),n("gift-background").addEventListener("change",d=>{Pt({background:d.target.value}),Ze(C.background)}),n("gift-track").addEventListener("change",d=>{Pt({track:d.target.value}),_e(C.track,!y.paused)}),n("gift-topper").addEventListener("change",d=>{Pt({topper:d.target.value}),_?.setTopper(C.topper,Ae())}),n("dock-toggle").setAttribute("aria-expanded","false"),n("dock-toggle").setAttribute("aria-controls","dock-settings"),n("dock-toggle").addEventListener("click",()=>{z.hidden=!z.hidden,n("dock-toggle").setAttribute("aria-expanded",String(!z.hidden))})}n("play-audio").addEventListener("click",()=>{jt(),y.paused?_e(C.track,!0):y.pause()}),y.addEventListener("play",Ke),y.addEventListener("pause",Ke),y.addEventListener("error",()=>jt("muteError")),n("skip-show").addEventListener("click",pe),n("motion-toggle")?.addEventListener("click",()=>{const d=!_?.paused;_&&(_.paused=d);const b=n("motion-toggle");b.innerHTML=dt(d?"play":"pause"),b.setAttribute("aria-pressed",String(d)),Le(b,d?"motionPlay":"motionPause")}),n("letter-toggle").addEventListener("click",()=>Ot(s.dataset.card!=="shown")),s.addEventListener("keydown",d=>{d.key==="Escape"&&s.dataset.view!=="studio"&&!f.open&&!c.open&&!g.dialog.open&&s.dataset.card==="shown"&&(Ot(!1),n("letter-toggle").focus())}),n("replay-show").addEventListener("click",de),n("shape-heart").addEventListener("click",()=>Nt(G==="heart"?"tree":"heart")),n("shape-burst").addEventListener("click",()=>Nt(G==="cloud"?"tree":"cloud")),n("view-reset").addEventListener("click",()=>_?.resetView()),n("gesture-toggle").addEventListener("click",()=>{ts=!0,Us(),I?Vt():o&&location.protocol!=="file:"?js():c.showModal()}),n("start-camera").addEventListener("click",()=>{c.close(),js()}),n("stop-camera").addEventListener("click",Vt),s.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>c.close()),n("memory-close").addEventListener("click",De),n("memory-previous").addEventListener("click",()=>Pe((at+X.length-1)%X.length)),n("memory-next").addEventListener("click",()=>Pe((at+1)%X.length)),f.addEventListener("click",d=>{d.target===f&&De()}),f.addEventListener("cancel",d=>{d.preventDefault(),De()}),f.addEventListener("keydown",d=>{d.key==="ArrowLeft"&&n("memory-previous").click(),d.key==="ArrowRight"&&n("memory-next").click()}),f.addEventListener("close",()=>{f.open||Mt.clear()}),window.addEventListener("resize",()=>{f.open&&X[at]&&ss(X[at].caption)});const Zt=n("gift-world"),kt=new Map;let fe,Xt,Zs=-1/0;const Xs=()=>{const[d,b]=[...kt.values()];return Math.hypot(d.x-b.x,d.y-b.y)};Zt.addEventListener("pointerdown",d=>{I||d.button!==0||(Zt.setPointerCapture(d.pointerId),kt.set(d.pointerId,{x:d.clientX,y:d.clientY,x0:d.clientX,y0:d.clientY,t0:d.timeStamp}),fe=kt.size===2?Xs():void 0)}),Zt.addEventListener("pointermove",d=>{if(!_||I)return;const b=kt.get(d.pointerId);if(!b){_.pointer=(d.offsetX/l.clientWidth-.5)*2;return}const[T,P]=[d.clientX-b.x,d.clientY-b.y];if(b.x=d.clientX,b.y=d.clientY,kt.size===2&&fe){const B=Xs();_.zoomBy(-Math.log(B/fe)/85e-5),fe=B}else kt.size===1&&(o?Math.abs(b.x-b.x0)>Math.abs(b.y-b.y0)&&_.orbitBy(T/l.clientWidth,0):_.orbitBy(T/l.clientWidth,P/l.clientHeight))});const zo=d=>{const b=kt.get(d.pointerId);if(!b||(kt.delete(d.pointerId),fe=void 0,d.type!=="pointerup"||d.pointerType!=="touch"||kt.size))return;const T=Math.hypot(d.clientX-b.x0,d.clientY-b.y0);d.timeStamp-b.t0<280&&T<14&&(Xt&&d.timeStamp-Xt.t<340&&Math.hypot(d.clientX-Xt.x,d.clientY-Xt.y)<40?(Xt=void 0,Zs=d.timeStamp,Nt(G==="cloud"?"tree":"cloud")):Xt={t:d.timeStamp,x:d.clientX,y:d.clientY})};for(const d of["pointerup","pointercancel","lostpointercapture"])Zt.addEventListener(d,zo);if(o){let d;L.addEventListener("click",()=>Ot(s.dataset.card!=="shown")),s.addEventListener("touchstart",b=>{d=!g.dialog.open&&!b.target.closest("dialog, button, .wechat-guide")&&b.touches.length===1?{x:b.touches[0].clientX,y:b.touches[0].clientY,t:b.timeStamp}:void 0},{passive:!0}),s.addEventListener("touchend",b=>{const T=b.changedTouches[0];if(g.dialog.open||!d||!T||b.touches.length)return;const P=T.clientX-d.x,B=T.clientY-d.y,Y=b.timeStamp-d.t>900;d=void 0,s.dataset.view!=="studio"&&(Y||Math.abs(B)<56||Math.abs(B)<Math.abs(P)*1.6||["credit","dissolve","climb"].includes(U)||f.open||Ot(B<0))},{passive:!0})}l.addEventListener("wheel",d=>{!_||d.ctrlKey||d.target.closest(".gift-dock")||(d.preventDefault(),_.zoomBy(d.deltaY*(d.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",d=>{d.timeStamp-Zs<800||!I&&!d.target.closest("button, .gift-dock")&&Nt(G==="cloud"?"tree":"cloud")}),Zt.addEventListener("contextmenu",d=>{I||(d.preventDefault(),Nt(G==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Vt);function Ys(d){a&&(s.dataset.view=d?"preview":"studio",s.dataset.card=me(s.dataset.card,d?"intro":"edit"),St=void 0,d||u.finish(),n("leave-preview").hidden=!d,Ut(),d?Ws():(ce?.(),pe(),Vt(),Ee("tree"),y.pause()))}n("leave-preview")?.addEventListener("click",()=>Ys(!1)),Hs(),Je(),Ce(),Ee("tree"),Ze(C.background),Ns(C.photos),a?setTimeout(()=>{j===void 0&&Vs()},1500):Ws();const Lo=Ko(e).then(()=>{Ce(),f.open&&X[at]&&ss(X[at].caption)});return requestAnimationFrame(Os),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{_=new ho(l,Zt,{...i.performance,phone:o,materialPreset:p}),_.photoViewer=O,_.setTopper(C.topper,Ae()),_.setColors(C.colors,!0),_.setBackground(C.background),_.setState(G),_.setOrbs([...k.children]),j!==void 0&&_.replay(j),i.profile&&i.profile(_)}catch(d){console.warn(d),n("stage-error").hidden=!1}})),{preview:Ys,setData:ko,setMedians(d){H=d,Ce()},fontsReady:Lo,get data(){return C}}}function Wr(){const s=new URLSearchParams(location.search);return s.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:s.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:s.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:t=>{window.__everlightScene=t}}}export{_n as M,Ia as P,Pr as a,Ln as b,Ge as c,Dr as d,Es as e,No as f,ns as g,Ir as h,ke as i,Jt as j,dt as k,Cn as l,Hr as m,Rr as n,Br as o,Wr as p,Sn as q,Qr as r,$r as s,Ts as t,Yt as v};
