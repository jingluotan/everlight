import{_ as fo,i as mo}from"./index-BJwziIJ_.js";import{S as go,P as yo,W as vo}from"./three-renderer-5bSFYzf0.js";import{i as st,az as G,cg as xe,ay as O,V as Q,bJ as it,ch as yt,ci as oe,cj as gs,j as wo,ck as xo,cl as bo,cm as Mo,m as J,D as Ms,aN as ne,cn as zi,C as ae,co as ko,cp as Vs,cq as zo,cr as ks,cs as Us,ct as _o,cu as Co,cv as Lo,cw as So,o as se,cx as Os,cy as Ns,cz as zs,cA as Ao,cB as Ve,c4 as ys,d as To,aC as Eo,al as Zs,H as Fo,T as _i,X as Ci,B as Po,cC as Do,P as $o}from"./three-core-Co0FN-4_.js";const Bo={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Yn="fonts/hanzi-medians.bin",Zt={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task",simdLoader:"vision/vision_wasm_internal.js",simdWasm:"vision/vision_wasm_internal.wasm"},Qo=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);function Ro(){try{return WebAssembly.validate(Qo)}catch{return!1}}async function Io(i,t){const e=await i.url(Zt.worker),s=await i.url(Zt.model),o=await Promise.all((t?[!0,!1]:[!1]).map(async n=>({simd:n,model:s,loader:await i.url(n?Zt.simdLoader:Zt.loader),wasm:await i.url(n?Zt.simdWasm:Zt.wasm)})));return{worker:e,models:o}}const Kn=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Ho(i){return Promise.allSettled(Object.entries(Bo).map(async([t,e])=>{const s=await i.url(e);if(!s)return;const o=new FontFace(t,`url("${s}")`);document.fonts.add(await o.load())}))}const Jn={url:i=>new URL(i,new URL("/everlight/",document.baseURI)).href,async blob(i){const t=await fetch(this.url(i));if(!t.ok)throw new Error(`Could not load ${i}.`);return t.blob()}},Xt=i=>globalThis.everlightLog?.(`camera: ${i}`),Xs=i=>i?.getTracks().forEach(t=>t.stop());class Wo{constructor(t,e,s,o,n=!1){Object.assign(this,{video:t,resolveSource:e,onState:s,onHands:o,lite:n}),this.backend="permission",this.generation=0,this.lastFrame=-1/0,this.closed=!1,this.pending=!1}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");const t=this.video;t.defaultMuted=t.muted=t.playsInline=!0,t.setAttribute("playsinline",""),t.setAttribute("muted","");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:this.lite?{width:{ideal:320},height:{ideal:240},frameRate:{ideal:15},facingMode:"user"}:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(o){const n=o.name==="NotAllowedError"||o.name==="SecurityError";return Xt(n?"permission denied":"capture unavailable"),this.fail(n?"cameraDenied":"cameraUnavailable")}if(this.closed)return Xs(e);if(this.stream=e,this.track=e.getVideoTracks()[0],!this.track||this.track.readyState==="ended")return this.fail("cameraUnavailable");this.ended=()=>this.fail("cameraUnavailable"),this.track.addEventListener("ended",this.ended,{once:!0}),this.backend="playback",this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{t.srcObject=e,await t.play()}catch{return this.fail("cameraUnavailable")}if(this.closed)return;Xt("video playing"),this.backend="assets";try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}if(this.closed)return;const s=this.source.models;if(this.attempts=[],typeof OffscreenCanvas=="function"&&typeof createImageBitmap=="function")for(const o of s)this.attempts.push({thread:"worker",model:o});for(const o of s)this.attempts.push({thread:"main",model:o});this.nextBackend()}releaseBackend(){if(++this.generation,clearTimeout(this.timer),clearInterval(this.watch),this.visibility&&document.removeEventListener("visibilitychange",this.visibility),this.visibility=void 0,this.callback!=null)try{this.video.cancelVideoFrameCallback?.(this.callback)}catch{}this.callback=null,this.worker?.terminate(),this.worker=void 0;try{this.detector?.close()}catch{}this.detector=void 0,this.pending=!1}async nextBackend(t){if(this.closed)return;this.releaseBackend(),t&&(this.recovery=t,Xt(`retry after ${t}`),this.ready=!1,this.onReset?.());const e=this.attempts.shift();if(!e)return this.fail("cameraModelError");const{thread:s,model:o}=e,n=this.generation,a=()=>this.generation===n,l=u=>{a()&&this.nextBackend(u)},r=`${s}/${o.simd?"SIMD":"nosimd"}`;this.backend="loading "+r,this.timer=setTimeout(()=>l("model timeout"),s==="worker"?12e3:2e4);const h=()=>{clearTimeout(this.timer),this.backend=r,Xt(`model ready ${r}`),this.startFrames()};try{if(s==="main"){const{createHandDetector:d}=await fo(async()=>{const{createHandDetector:c}=await import("./hand-model-BcvwF899.js");return{createHandDetector:c}},[]);if(!a())return;const f=await d(o,document.createElement("canvas"));if(!a())return f.close();this.detector=f,h();return}const u=this.worker=new Worker(this.source.worker);u.addEventListener("error",()=>l("worker error")),u.addEventListener("messageerror",()=>l("worker message")),u.addEventListener("message",({data:d})=>{a()&&(d.type==="ready"?h():d.type==="frame"&&this.pending&&d.time===this.lastFrame?(clearTimeout(this.timer),this.pending=!1,this.deliver(d.hands,d.time,d.ms)):d.type==="error"&&l(d.phase==="init"?"worker init":"worker frame"))}),u.postMessage({type:"init",assets:o})}catch{l(`${s} init`)}}deliver(t,e,s){const o=performance.now(),n=o-e,a=n>=900||document.hidden||e<this.resumeAt;if(this.onStats?.({hands:t,ms:s,latency:n,stale:a}),a){!document.hidden&&++this.staleCount>=3&&this.nextBackend("late frames");return}this.staleCount=0,this.ready||(this.ready=!0,Xt("first inference result"),this.onState("ready")),this.onHands(t,o)}startFrames(){const t=this.video,e=this.generation,s=()=>e===this.generation;let o=performance.now(),n=o,a=!1,l=-1,r=-1;this.staleCount=0,this.resumeAt=0;const h=this.lite||this.detector||this.backend.endsWith("nosimd")?80:32,u=(m,y)=>{if(document.hidden){n=this.resumeAt=m;return}const v=t.currentTime;if(t.readyState<2||!t.videoWidth||!t.videoHeight||t.paused||this.track.muted||!Number.isFinite(v)||v===l)return;let M;try{M=t.getVideoPlaybackQuality?.()?.totalVideoFrames}catch{}!y&&M&&r===M||(l=v,r=M,n=m,a=!1,this.onCapture?.(this.pending,y),!this.pending&&m-this.lastFrame>=h&&this.processFrame(m))};let d=typeof t.requestVideoFrameCallback=="function";const f=()=>{try{this.callback=t.requestVideoFrameCallback(c)}catch{d=!1}},c=()=>{s()&&(o=performance.now(),u(o,!0),s()&&f())};d&&f(),this.visibility=()=>{n=this.resumeAt=performance.now(),this.onPause?.()},document.addEventListener("visibilitychange",this.visibility),this.watch=setInterval(()=>{if(!s())return;const m=performance.now();if((document.hidden||!d||m-o>600)&&u(m,!1),!(!s()||document.hidden||this.pending)){if(m-n>6e3)return this.fail("cameraUnavailable");m-n>1800&&!a&&(a=!0,Xt("playback stalled, retrying play"),t.play().catch(()=>{s()&&this.fail("cameraUnavailable")}))}},d?100:Math.min(h,50))}processFrame(t){if(this.lastFrame=t,this.detector){try{const{landmarks:e}=this.detector.detectForVideo(this.video,t);this.deliver(e,t,performance.now()-t)}catch{this.nextBackend("main frame")}return}this.pending=!0,this.timer=setTimeout(()=>this.nextBackend("frame timeout"),5e3),this.sendFrame(this.worker,t)}async sendFrame(t,e){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:s,time:e},[s]),s=void 0}catch{this.worker===t&&(this.attempts=this.attempts.filter(({thread:o})=>o==="main"),this.nextBackend("bitmap transfer"))}finally{s?.close()}}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,this.releaseBackend(),this.track?.removeEventListener("ended",this.ended),Xs(this.stream),this.stream&&this.video.srcObject===this.stream&&(this.video.pause(),this.video.srcObject=null),this.stream=this.track=void 0)}}const Go=300,jo=180,qo=110,Li=650,kt=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y);function Ys(i,t,e){const s=t.x-i.x,o=t.y-i.y,n=(t.z??0)-(i.z??0),a=e.x-t.x,l=e.y-t.y,r=(e.z??0)-(t.z??0),h=Math.hypot(s,o,n)*Math.hypot(a,l,r);return h?(s*a+o*l+n*r)/h:-1}function Si(i){if(!i||i.length!==21)return null;const t=i[0],e=kt(i[5],i[17]),s=kt(t,i[9]);if(s<.025)return null;const o=[5,9,13,17].map(d=>{const[f,c,m,y]=i.slice(d,d+4);return Math.min(Ys(f,c,y)-.54,Ys(c,m,y)-.36,(kt(t,y)-kt(t,c))/s-.12)}),[n,a,l,r]=o,h=kt(i[8],i[12])/Math.max(e,1e-6)-.29,u=(d,f)=>({pose:d,score:Ti(.5+f)});if(o.every(d=>d>0))return u("palm",Math.min(...o));if(n>0&&a>0&&l<=0&&r<=0&&h>0)return u("peace",Math.min(n,a,-l,-r,h));if(n>0&&a<=0&&l<=0&&r<=0)return u("point",Math.min(n,-a,-l,-r));if(o.every(d=>d<=0)){const d=[8,12,16,20].map(f=>.9-kt(i[f],i[9])/s);if(d.every(f=>f>0))return u("fist",Math.min(-Math.max(...o),...d))}return null}function Vo(i){return Si(i)?.pose??null}class Ai{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null,this.interval=0}update(t,e){if(this.previous!==null&&e-this.previous>Li&&this.reset(),this.previous!==null){const o=e-this.previous;this.interval=this.interval?this.interval*.8+o*.2:o}this.previous=e,t!==this.pose&&(this.pose=t,this.since=e,this.sent=!1);const s=this.interval>qo?jo:Go;t&&!this.sent&&e-this.since>=s&&(this.sent=!0,this.trigger(t))}}const Ks=Li,Uo=.035,Ti=i=>Math.max(0,Math.min(1,i));function Js(i){const t=[0,5,9,13,17];return{x:1-t.reduce((e,s)=>e+i[s].x,0)/t.length,y:t.reduce((e,s)=>e+i[s].y,0)/t.length}}class Oo{constructor({onPose:t,onOrbit:e,onScale:s,onLost:o}){this.hold=new Ai(t),this.onOrbit=e,this.onScale=s,this.onLost=o,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,e,s,o){this.lastSample!==null&&e-this.lastSample>Ks&&this.lose();const n=t.filter(d=>d.length===21),a=Math.min(n.length,2);if(this.lastSample=e,a!==this.topology&&(this.reanchor(),this.topology=a,this.topologySince=e,a||this.onLost()),!a||e-this.topologySince<65)return;const l=Js(n[0]);if(a===2){const d=Math.max(.1,kt(l,Js(n[1])));!o&&this.span&&Math.abs(Math.log(d/this.span))>.025&&(this.onScale(d/this.span),this.span=d),this.span??=d;return}const r=Vo(n[0]),h=s&&r==="point";if(r!==this.lastPose&&(this.firedPose=null),this.lastPose=r,this.anchor??=l,this.center??=l,kt(l,this.anchor)>Uo){const d=e<this.movingUntil?this.center:this.anchor;!h&&!o&&this.onOrbit(l.x-d.x,l.y-d.y),this.anchor=l,this.movingUntil=e+110}else e<this.movingUntil&&kt(l,this.center)>.009&&(!h&&!o&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=e+110);this.center=l;const u=e>=this.movingUntil&&r!=="point"&&r!==this.firedPose;if(this.hold.update(u?r:null,e),this.hold.sent&&(this.firedPose=r),h){const d=n[0][8],f=c=>Ti((c-.12)/.76);this.pointTarget={x:f(1-d.x),y:f(d.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,e){if(this.lastSample!==null&&t-this.lastSample>Ks&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-e*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}const _s={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},be={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Kt={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},Cs={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},No={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],swipeDown:["Swipe down to hide the letter","下滑收起祝福"],posesShort:["Ready: palm scatters · fist gathers · peace makes a heart","已就绪：张手散开 · 握拳聚拢 · 比耶爱心"],cameraTouchOnly:["Camera gestures are unavailable here; touch still works.","此处无法使用摄像头手势，触摸操作仍可使用。"],wechatIos:['Tap ··· in the top-right corner and choose "Open in Safari" for the full experience (music and gestures).',"点击右上角 ··· ，选择「在 Safari 中打开」，体验完整效果（音乐与手势）"],wechatAndroid:['Tap ··· in the top-right corner and choose "Open in Browser" for the full experience (music and gestures).',"点击右上角 ··· ，选择「在浏览器打开」，体验完整效果（音乐与手势）"],wechatStay:["Keep watching in WeChat","继续在微信中观看"],motionPause:["Pause motion","暂停动画"],motionPlay:["Resume motion","继续动画"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera blocked. Allow access in browser and system settings, then tap the hand to retry.","摄像头权限被拒绝。请在浏览器和系统设置中允许访问，再点手形按钮重试。"],cameraPhoneError:["Gestures unavailable. Open this link in Safari or Chrome and tap the hand to retry. Touch still works.","手势暂不可用。请用 Safari 或 Chrome 打开链接，点手形按钮重试。仍可触摸操作。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand gesture model failed to load. Check that the entire gift is extracted, then reopen the tree launcher. You can keep using your mouse.","手势模型加载失败。请确认已完整解压礼物，然后重新打开圣诞树启动器。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function He(i,t){return No[t]?.[i==="zh"?1:0]??""}function Zo(i){const t=i.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${i.to||He(t,"friend")},`},{role:"message",text:i.message||He(t,"blessing")},{role:"from",text:i.signature||He(t,"signature")}]}const Xo=20,Je=(i,t)=>typeof i=="string"?i.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function Yo(i){return typeof i!="string"?"":Array.from(i.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,Xo).join("")}const We=i=>Yo(i).trim(),ts=(i,t)=>typeof t=="string"&&Object.hasOwn(i,t),Ko=["star","heart","snowflake","custom"];function es(i={}){const t=Array.isArray(i.shape)?i.shape.slice(0,5184).filter(a=>Array.isArray(a)&&a.length===2&&a.every(l=>Number.isFinite(l)&&Math.abs(l)<=1)):[],e=Ko.includes(i.topper)&&(i.topper!=="custom"||t.length)?i.topper:"star",s=Array.isArray(i.colors)&&i.colors.length===2&&i.colors.every(a=>/^#[0-9a-f]{6}$/i.test(a))?[...i.colors]:be.rose,o=Array.isArray(i.photos)?i.photos.filter(a=>/^photo-\d+$/u.test(a)):[],n=Array.isArray(i.captions)?i.captions.slice(0,Math.max(o.length,i.captions.length)).map(a=>We(a)):[];return{version:1,language:i.language==="zh"?"zh":"en",to:Je(i.to,64),message:Je(i.message,600),signature:Je(i.signature,64),topper:e,shape:t,colors:s,palette:ts(be,i.palette)?i.palette:i.palette==="custom"?"custom":"rose",background:ts(Cs,i.background)||i.background==="custom"?i.background:"night",track:ts(_s,i.track)||i.track==="custom"?i.track:"track1",ink:typeof i.ink=="string"&&/^#[0-9a-f]{6}$/i.test(i.ink)?i.ink.toLowerCase():Kt.gold,photos:o,captions:n}}function Ei(i,t=!1){const e=i[0].index!==null,s=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),n={},a={},l=i[0].morphTargetsRelative,r=new st;let h=0;for(let u=0;u<i.length;++u){const d=i[u];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const c in d.attributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;n[c]===void 0&&(n[c]=[]),n[c].push(d.attributes[c]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const c in d.morphAttributes){if(!o.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[c]===void 0&&(a[c]=[]),a[c].push(d.morphAttributes[c])}if(t){let c;if(e)c=d.index.count;else if(d.attributes.position!==void 0)c=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;r.addGroup(h,c,u),h+=c}}if(e){let u=0;const d=[];for(let f=0;f<i.length;++f){const c=i[f].index;for(let m=0;m<c.count;++m)d.push(c.getX(m)+u);u+=i[f].attributes.position.count}r.setIndex(d)}for(const u in n){const d=ti(n[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;r.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[u]=[];for(let f=0;f<d;++f){const c=[];for(let y=0;y<a[u].length;++y)c.push(a[u][y][f]);const m=ti(c);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;r.morphAttributes[u].push(m)}}return r}function ti(i){let t,e,s,o=-1,n=0;for(let h=0;h<i.length;++h){const u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=u.normalized),s!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=u.count*e}const a=new t(n),l=new G(a,e,s);let r=0;for(let h=0;h<i.length;++h){const u=i[h];if(u.isInterleavedBufferAttribute){const d=r/e;for(let f=0,c=u.count;f<c;f++)for(let m=0;m<e;m++){const y=u.getComponent(f,m);l.setComponent(f+d,m,y)}}else a.set(u.array,r);r+=u.count*e}return o!==void 0&&(l.gpuType=o),l}const Me=10,N=-3.43;function Jo(i){const t=Math.min(1,Math.max(0,i/(Me-1))),e=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:e,droop:.09+.165*e,branches:13-Math.floor(i*.7)}}function ta(i,t,e){const{attach:s,reach:o,droop:n}=Jo(i),a=Math.max(0,(t-.68)/.32),l=o*t,r=s-n*(.08*t+.58*t**1.95+.34*a*a);return[Math.cos(e)*l,r,Math.sin(e)*l]}const Fi=`
  const float TIERS = ${Me}.;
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
  }`,Ht=`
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
`;function Pi(i,t,e=new Float32Array(i.length),s){const o=new st;o.setAttribute("position",new G(e,3).setUsage(xe)),o.setAttribute("style",new G(i,3)),o.setAttribute("hue",new G(t,3)),o.setAttribute("visibility",new G(new Float32Array(i.length/3).fill(1),1).setUsage(xe));const n=new O({transparent:!0,depthWrite:!1,depthTest:!0,blending:it,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new Q(1,1,1)},uFloor:{value:.18},uSize:{value:1},...s},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
      varying float vLight;
      varying vec3 vHue;
      ${s?Ht:""}
      void main() {
        float c = cos(uSpin), s = sin(uSpin);
        vec3 p = position;
        p.xz = mat2(c, s, -s, c) * p.xz;
        ${s?"p = flyFromTree(p, fract(style.x * .381966), 1.);":""}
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
      }`}),a=new yt(o,n);return a.frustumCulled=!1,a.renderOrder=2,a}const Di=`(function(){"use strict";function st(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const s=a[1];s&&s.isStackTrace?a[0]+=" "+s.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function it(...a){a=st(a);const t="THREE."+a.shift();{const s=a[0];s&&s.isStackTrace?console.warn(s.getError(t)):console.warn(t,...a)}}function I(a,t,s){return Math.max(t,Math.min(s,a))}class ht{constructor(t=0,s=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=s,this._z=i,this._w=n}static slerpFlat(t,s,i,n,h,x,l){let y=i[n+0],e=i[n+1],r=i[n+2],c=i[n+3],_=h[x+0],o=h[x+1],M=h[x+2],P=h[x+3];if(c!==P||y!==_||e!==o||r!==M){let u=y*_+e*o+r*M+c*P;u<0&&(_=-_,o=-o,M=-M,P=-P,u=-u);let g=1-l;if(u<.9995){const d=Math.acos(u),z=Math.sin(d);g=Math.sin(g*d)/z,l=Math.sin(l*d)/z,y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l}else{y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l;const d=1/Math.sqrt(y*y+e*e+r*r+c*c);y*=d,e*=d,r*=d,c*=d}}t[s]=y,t[s+1]=e,t[s+2]=r,t[s+3]=c}static multiplyQuaternionsFlat(t,s,i,n,h,x){const l=i[n],y=i[n+1],e=i[n+2],r=i[n+3],c=h[x],_=h[x+1],o=h[x+2],M=h[x+3];return t[s]=l*M+r*c+y*o-e*_,t[s+1]=y*M+r*_+e*c-l*o,t[s+2]=e*M+r*o+l*_-y*c,t[s+3]=r*M-l*c-y*_-e*o,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,s,i,n){return this._x=t,this._y=s,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,s=!0){const i=t._x,n=t._y,h=t._z,x=t._order,l=Math.cos,y=Math.sin,e=l(i/2),r=l(n/2),c=l(h/2),_=y(i/2),o=y(n/2),M=y(h/2);switch(x){case"XYZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"YXZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"ZXY":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"ZYX":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"YZX":this._x=_*r*c+e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c-_*o*M;break;case"XZY":this._x=_*r*c-e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c+_*o*M;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+x)}return s===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,s){const i=s/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const s=t.elements,i=s[0],n=s[4],h=s[8],x=s[1],l=s[5],y=s[9],e=s[2],r=s[6],c=s[10],_=i+l+c;if(_>0){const o=.5/Math.sqrt(_+1);this._w=.25/o,this._x=(r-y)*o,this._y=(h-e)*o,this._z=(x-n)*o}else if(i>l&&i>c){const o=2*Math.sqrt(1+i-l-c);this._w=(r-y)/o,this._x=.25*o,this._y=(n+x)/o,this._z=(h+e)/o}else if(l>c){const o=2*Math.sqrt(1+l-i-c);this._w=(h-e)/o,this._x=(n+x)/o,this._y=.25*o,this._z=(y+r)/o}else{const o=2*Math.sqrt(1+c-i-l);this._w=(x-n)/o,this._x=(h+e)/o,this._y=(y+r)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(t,s){let i=t.dot(s)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*s.z-t.z*s.y,this._y=t.z*s.x-t.x*s.z,this._z=t.x*s.y-t.y*s.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(I(this.dot(t),-1,1)))}rotateTowards(t,s){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,s/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,s){const i=t._x,n=t._y,h=t._z,x=t._w,l=s._x,y=s._y,e=s._z,r=s._w;return this._x=i*r+x*l+n*e-h*y,this._y=n*r+x*y+h*l-i*e,this._z=h*r+x*e+i*y-n*l,this._w=x*r-i*l-n*y-h*e,this._onChangeCallback(),this}slerp(t,s){let i=t._x,n=t._y,h=t._z,x=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,h=-h,x=-x,l=-l);let y=1-s;if(l<.9995){const e=Math.acos(l),r=Math.sin(e);y=Math.sin(y*e)/r,s=Math.sin(s*e)/r,this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this._onChangeCallback()}else this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this.normalize();return this}slerpQuaternions(t,s,i){return this.copy(t).slerp(s,i)}random(){const t=2*Math.PI*Math.random(),s=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),h=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),h*Math.sin(s),h*Math.cos(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,s=0){return this._x=t[s],this._y=t[s+1],this._z=t[s+2],this._w=t[s+3],this._onChangeCallback(),this}toArray(t=[],s=0){return t[s]=this._x,t[s+1]=this._y,t[s+2]=this._z,t[s+3]=this._w,t}fromBufferAttribute(t,s){return this._x=t.getX(s),this._y=t.getY(s),this._z=t.getZ(s),this._w=t.getW(s),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,s=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=s,this.z=i}set(t,s,i){return i===void 0&&(i=this.z),this.x=t,this.y=s,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,s){switch(t){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,s){return this.x=t.x+s.x,this.y=t.y+s.y,this.z=t.z+s.z,this}addScaledVector(t,s){return this.x+=t.x*s,this.y+=t.y*s,this.z+=t.z*s,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,s){return this.x=t.x-s.x,this.y=t.y-s.y,this.z=t.z-s.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,s){return this.x=t.x*s.x,this.y=t.y*s.y,this.z=t.z*s.z,this}applyEuler(t){return this.applyQuaternion($.setFromEuler(t))}applyAxisAngle(t,s){return this.applyQuaternion($.setFromAxisAngle(t,s))}applyMatrix3(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[3]*i+h[6]*n,this.y=h[1]*s+h[4]*i+h[7]*n,this.z=h[2]*s+h[5]*i+h[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const s=this.x,i=this.y,n=this.z,h=t.elements,x=1/(h[3]*s+h[7]*i+h[11]*n+h[15]);return this.x=(h[0]*s+h[4]*i+h[8]*n+h[12])*x,this.y=(h[1]*s+h[5]*i+h[9]*n+h[13])*x,this.z=(h[2]*s+h[6]*i+h[10]*n+h[14])*x,this}applyQuaternion(t){const s=this.x,i=this.y,n=this.z,h=t.x,x=t.y,l=t.z,y=t.w,e=2*(x*n-l*i),r=2*(l*s-h*n),c=2*(h*i-x*s);return this.x=s+y*e+x*c-l*r,this.y=i+y*r+l*e-h*c,this.z=n+y*c+h*r-x*e,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[4]*i+h[8]*n,this.y=h[1]*s+h[5]*i+h[9]*n,this.z=h[2]*s+h[6]*i+h[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,s){return this.x=I(this.x,t.x,s.x),this.y=I(this.y,t.y,s.y),this.z=I(this.z,t.z,s.z),this}clampScalar(t,s){return this.x=I(this.x,t,s),this.y=I(this.y,t,s),this.z=I(this.z,t,s),this}clampLength(t,s){const i=this.length();return this.divideScalar(i||1).multiplyScalar(I(i,t,s))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,s){return this.x+=(t.x-this.x)*s,this.y+=(t.y-this.y)*s,this.z+=(t.z-this.z)*s,this}lerpVectors(t,s,i){return this.x=t.x+(s.x-t.x)*i,this.y=t.y+(s.y-t.y)*i,this.z=t.z+(s.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,s){const i=t.x,n=t.y,h=t.z,x=s.x,l=s.y,y=s.z;return this.x=n*y-h*l,this.y=h*x-i*y,this.z=i*l-n*x,this}projectOnVector(t){const s=t.lengthSq();if(s===0)return this.set(0,0,0);const i=t.dot(this)/s;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return G.copy(this).projectOnVector(t),this.sub(G)}reflect(t){return this.sub(G.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const s=Math.sqrt(this.lengthSq()*t.lengthSq());if(s===0)return Math.PI/2;const i=this.dot(t)/s;return Math.acos(I(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const s=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return s*s+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,s,i){const n=Math.sin(s)*t;return this.x=n*Math.sin(i),this.y=Math.cos(s)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,s,i){return this.x=t*Math.sin(s),this.y=i,this.z=t*Math.cos(s),this}setFromMatrixPosition(t){const s=t.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this}setFromMatrixScale(t){const s=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=s,this.y=i,this.z=n,this}setFromMatrixColumn(t,s){return this.fromArray(t.elements,s*4)}setFromMatrix3Column(t,s){return this.fromArray(t.elements,s*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,s=0){return this.x=t[s],this.y=t[s+1],this.z=t[s+2],this}toArray(t=[],s=0){return t[s]=this.x,t[s+1]=this.y,t[s+2]=this.z,t}fromBufferAttribute(t,s){return this.x=t.getX(s),this.y=t.getY(s),this.z=t.getZ(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,s=Math.random()*2-1,i=Math.sqrt(1-s*s);return this.x=i*Math.cos(t),this.y=s,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const G=new F,$=new ht,Z=-3.43,Y=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],L=2*Math.PI,nt=new F(0,1,0),U=[.04,.53,.16,.66,.36],O=a=>(U[a]??(a-U.length)*.382+.13)*L/Y[a][2];function N(a){return new F(.052*Math.sin(a*8)*a,Z+a*6.54,.065*Math.sin(a*11)*a)}function et(a,t){const[s,i,n]=Y[a],h=N((s-Z)/6.54),x=i*(a<2?.132:a<U.length?.179:.2),l=t*L/n+O(a),y=new F(Math.cos(l),0,Math.sin(l)),e=h.clone().addScaledVector(y,i);return e.y-=x,{angle:l,direction:y,at:r=>W(h,e,x*.19,r)}}function W(a,t,s,i){const n=a.clone().lerp(t,i);return n.y+=s*Math.sin(Math.PI*i),n}class B{constructor(t,s){this.values=new Float32Array(t*s),this.stride=s,this.length=0}push(...t){if(this.length+t.length>this.values.length){const s=new Float32Array(this.values.length*2);s.set(this.values),this.values=s}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function J(a){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function rt(a){const t=J(27199),s=J(10871),i=J(32801),n=new B(a?186e3:255e3,12),h=new B(a?77e3:11e4,12),x=new B(a?88e3:25e4,6),l=new B(a?14e3:26e3,6),y=a?.86:.91,e=new F,r=new F,c=new F;function _(u,g,d,z,p,m){e.subVectors(g,u).cross(r.subVectors(d,u)).normalize();for(const w of[u,g,d])n.push(w.x,w.y,w.z,e.x,e.y,e.z,m,0,z.x,z.y,z.z,p)}function o(u,g,d,z){const p=Array.from({length:z},(w,f)=>.98+.1*Math.cos(f*L*3/z+.19));let m;for(let w=0;w<=d;w++){const f=w/d,T=u(f),A=u(Math.min(1,f+.02)).sub(u(Math.max(0,f-.02))).normalize(),E=(Math.abs(A.y)>.9?new F(1,0,0):nt).clone().cross(A).normalize(),Q=A.clone().cross(E),C=p.map((k,q)=>{const V=q*L/z,S=g(f)*k*(1+.08*Math.sin(f*31+q*2.1));return T.clone().addScaledVector(E,Math.cos(V)*S).addScaledVector(Q,Math.sin(V)*S)});if(m)for(let k=0;k<z;k++){const q=(k+1)%z,V=.3+.48*p[k]+.16*s();c.copy(m[k]).lerp(C[q],.5);const S=i();_(m[k],C[k],C[q],c,S,V),_(m[k],C[q],m[q],c,S,V)}m=C}}function M(u,g,d,z,p,m){const w=u.clone().add(g),f=w.y-Z;f<.083&&(w.y=Z+Math.max(0,.093*Math.exp((f-.083)/.083)-.01));const T=d.clone().multiplyScalar(z);if(h.push(u.x,u.y,u.z,w.x-u.x,w.y-u.y,w.z-u.z,T.x,T.y,T.z,p,m,i()),m>.18){const A=a?2:4;for(let E=0;E<A;E++){const Q=.18+.8*s()**.65,C=u.clone().lerp(w,Q).addScaledVector(T,(s()-.5)*Math.sin(Q*Math.PI)*1.7),k=C.y+.008+s()*.014,q=.28+.72*m*(.43+.57*s())*(.57+.43*Q),V=s(),S=i();(S>=y?l:x).push(C.x,k,C.z,q,V,S)}}}function P(u,g,d,z,p,m,w=1,f=!1){const T=C=>W(u,g,d,C),A=g.clone().sub(u).normalize(),E=new F(-A.z,0,A.x).normalize(),Q=Math.min(z,u.distanceTo(g)*1.67);o(T,C=>Q*(.025*(1-C)**1.5+.003),a?2:3,5);for(let C=0;C<m;C++){const k=(C+.5)/m,q=T(k+Math.sin(C*2.39996)*.11/m),V=(.27-.17*k)*Q*(.62+.38*Math.sin(Math.PI*k)**.62);for(const S of[-1,1])for(let b=0;b<3;b++){const X=A.clone().multiplyScalar(V*(.62+.075*((C+b)%3))).addScaledVector(E,S*V*(.89-.16*b));X.y+=V*(.38-.37*b),f&&b===2&&(X.y-=.205*k**5),X.applyAxisAngle(A,Math.sin(C*2.39996+b*1.53+S*1.91)*.14);const K=new F(-X.z,.16*S*V,X.x).normalize(),R=p*(.73+.27*s()),j=R*(b===0?.98:b===1?.58:.19)*(.45+.55*k)*w;M(q,X,K,V*(.081-.011*b),R,j)}}}o(N,u=>.092*(1-u)**.78+.008+.039*Math.exp(-u*38),42,15),Y.forEach(([,u,g],d)=>{const z=d<U.length,p=d<2,m=d+1;for(let w=0;w<g;w++){const{angle:f,direction:T,at:A}=et(d,w),E=new F(-T.z,0,T.x),Q=m<Y.length?.5-.5*Math.cos((f-O(m))*Y[m][2]):1,C=(z?.43:.57)+.17*(.5+.5*Math.cos(f+.65))+(z?.44:.34)*Q+.08*s();o(A,q=>u*((z?.018:.033)*(1-q)**1.4+.003),8,7),P(A(z?.43:.54),A(1),u*.012,u*(z?.76:.92),C,z?a?9:12:a?11:15,1,d===0);const k=4;for(let q=0;q<k;q++)for(const V of[-1,1]){const S=q%2===1,b=q/(k-1),X=z?.044:.025,K=.21+.61*b+V*X*(1-b),R=A(K),j=u*(.43-.23*b),D=R.clone().addScaledVector(T,j*(.61+.12*b)).addScaledVector(E,V*j*.76);D.y-=j*(p?.202+.11*b:z?.31+.13*b:.44+.14*b),p&&(D.y=Math.max(D.y,Z+.112+.09*(1-b)));const v=C*(.74+.26*s());P(R,D,j*.046,u*((z?.74:.84)-.38*b),v*(S?1:z?.68:.8),z?a?5:7:a?7:10);const tt=W(R,D,j*.046,.58),H=tt.clone().lerp(D,S?.71:.43).addScaledVector(E,-V*j*(S?.28:.2));H.y-=j*(p?S?.25:.15:S?.38:.22),p&&(H.y=Math.max(H.y,Z+(S?.047:.13))),P(tt,H,j*.025,u*((z?.49:.56)-.22*b),v*(S?1.07:.77),z?a?3:4:a?4:6,S?1.23:.89)}}});for(let u=0;u<Y.length;u++){const[g,d]=Y[u];for(let z=0;z<3;z++){const p=z*L/3+u*1.618,m=N((g-Z)/6.54);m.y+=.1;const w=d*(.24+.16*t()),f=m.clone().add(new F(Math.cos(p)*w,-.21-w*.15,Math.sin(p)*w));P(m,f,.034,d*.6,.59+.26*t(),a?8:12,.86)}}for(let u=0;u<5;u++){const g=2.93+.12*t(),d=N((g-Z)/6.54),z=u*2.39996,p=.16+.13*t(),m=d.clone().add(new F(Math.cos(z)*p,-.08-.13*t(),Math.sin(z)*p));P(d,m,.012,.34,.81+.15*t(),a?6:9)}for(const[u,g,d]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let z=0;z<7;z++){const p=d+z*L/7+(t()-.5)*.28,m=N((u-Z)/6.54);m.y+=(t()-.5)*.16;const w=g*(.76+.34*t()),f=m.clone().add(new F(Math.cos(p)*w,-.14-w*.22,Math.sin(p)*w)),T=.62+.28*t();P(m,f,.026,g*1.09,T,a?8:12,.9);const A=W(m,f,.026,.54),E=A.clone().lerp(f,.68);E.x+=Math.sin(p)*w*.21,E.z-=Math.cos(p)*w*.21,E.y-=.063,P(A,E,.012,g*.58,T*.9,a?5:8,.9)}return{bark:n.finish(),needles:h.finish(),sparks:l.finish(),frost:x.finish()}}self.onmessage=({data:a})=>{const t=rt(a);self.postMessage(t,Object.values(t).map(s=>s.buffer))}})();
`,ei=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",Di],{type:"text/javascript;charset=utf-8"});function ea(i){let t;try{if(t=ei&&(self.URL||self.webkitURL).createObjectURL(ei),!t)throw"";const e=new Worker(t,{name:i?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(Di),{name:i?.name})}}function sa(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ia(...i){i=sa(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function bt(i,t,e){return Math.max(t,Math.min(e,i))}class oa{constructor(t=0,e=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=o}static slerpFlat(t,e,s,o,n,a,l){let r=s[o+0],h=s[o+1],u=s[o+2],d=s[o+3],f=n[a+0],c=n[a+1],m=n[a+2],y=n[a+3];if(d!==y||r!==f||h!==c||u!==m){let v=r*f+h*c+u*m+d*y;v<0&&(f=-f,c=-c,m=-m,y=-y,v=-v);let M=1-l;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);M=Math.sin(M*g)/x,l=Math.sin(l*g)/x,r=r*M+f*l,h=h*M+c*l,u=u*M+m*l,d=d*M+y*l}else{r=r*M+f*l,h=h*M+c*l,u=u*M+m*l,d=d*M+y*l;const g=1/Math.sqrt(r*r+h*h+u*u+d*d);r*=g,h*=g,u*=g,d*=g}}t[e]=r,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,s,o,n,a){const l=s[o],r=s[o+1],h=s[o+2],u=s[o+3],d=n[a],f=n[a+1],c=n[a+2],m=n[a+3];return t[e]=l*m+u*d+r*c-h*f,t[e+1]=r*m+u*f+h*d-l*c,t[e+2]=h*m+u*c+l*f-r*d,t[e+3]=u*m-l*d-r*f-h*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,o){return this._x=t,this._y=e,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,o=t._y,n=t._z,a=t._order,l=Math.cos,r=Math.sin,h=l(s/2),u=l(o/2),d=l(n/2),f=r(s/2),c=r(o/2),m=r(n/2);switch(a){case"XYZ":this._x=f*u*d+h*c*m,this._y=h*c*d-f*u*m,this._z=h*u*m+f*c*d,this._w=h*u*d-f*c*m;break;case"YXZ":this._x=f*u*d+h*c*m,this._y=h*c*d-f*u*m,this._z=h*u*m-f*c*d,this._w=h*u*d+f*c*m;break;case"ZXY":this._x=f*u*d-h*c*m,this._y=h*c*d+f*u*m,this._z=h*u*m+f*c*d,this._w=h*u*d-f*c*m;break;case"ZYX":this._x=f*u*d-h*c*m,this._y=h*c*d+f*u*m,this._z=h*u*m-f*c*d,this._w=h*u*d+f*c*m;break;case"YZX":this._x=f*u*d+h*c*m,this._y=h*c*d+f*u*m,this._z=h*u*m-f*c*d,this._w=h*u*d-f*c*m;break;case"XZY":this._x=f*u*d-h*c*m,this._y=h*c*d-f*u*m,this._z=h*u*m+f*c*d,this._w=h*u*d+f*c*m;break;default:ia("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],o=e[4],n=e[8],a=e[1],l=e[5],r=e[9],h=e[2],u=e[6],d=e[10],f=s+l+d;if(f>0){const c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(u-r)*c,this._y=(n-h)*c,this._z=(a-o)*c}else if(s>l&&s>d){const c=2*Math.sqrt(1+s-l-d);this._w=(u-r)/c,this._x=.25*c,this._y=(o+a)/c,this._z=(n+h)/c}else if(l>d){const c=2*Math.sqrt(1+l-s-d);this._w=(n-h)/c,this._x=(o+a)/c,this._y=.25*c,this._z=(r+u)/c}else{const c=2*Math.sqrt(1+d-s-l);this._w=(a-o)/c,this._x=(n+h)/c,this._y=(r+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bt(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const o=Math.min(1,e/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,o=t._y,n=t._z,a=t._w,l=e._x,r=e._y,h=e._z,u=e._w;return this._x=s*u+a*l+o*h-n*r,this._y=o*u+a*r+n*l-s*h,this._z=n*u+a*h+s*r-o*l,this._w=a*u-s*l-o*r-n*h,this._onChangeCallback(),this}slerp(t,e){let s=t._x,o=t._y,n=t._z,a=t._w,l=this.dot(t);l<0&&(s=-s,o=-o,n=-n,a=-a,l=-l);let r=1-e;if(l<.9995){const h=Math.acos(l),u=Math.sin(h);r=Math.sin(r*h)/u,e=Math.sin(e*h)/u,this._x=this._x*r+s*e,this._y=this._y*r+o*e,this._z=this._z*r+n*e,this._w=this._w*r+a*e,this._onChangeCallback()}else this._x=this._x*r+s*e,this._y=this._y*r+o*e,this._z=this._z*r+n*e,this._w=this._w*r+a*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),n=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(t=0,e=0,s=0){Y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(si.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(si.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,o=this.z,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6]*o,this.y=n[1]*e+n[4]*s+n[7]*o,this.z=n[2]*e+n[5]*s+n[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,o=this.z,n=t.elements,a=1/(n[3]*e+n[7]*s+n[11]*o+n[15]);return this.x=(n[0]*e+n[4]*s+n[8]*o+n[12])*a,this.y=(n[1]*e+n[5]*s+n[9]*o+n[13])*a,this.z=(n[2]*e+n[6]*s+n[10]*o+n[14])*a,this}applyQuaternion(t){const e=this.x,s=this.y,o=this.z,n=t.x,a=t.y,l=t.z,r=t.w,h=2*(a*o-l*s),u=2*(l*e-n*o),d=2*(n*s-a*e);return this.x=e+r*h+a*d-l*u,this.y=s+r*u+l*h-n*d,this.z=o+r*d+n*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,o=this.z,n=t.elements;return this.x=n[0]*e+n[4]*s+n[8]*o,this.y=n[1]*e+n[5]*s+n[9]*o,this.z=n[2]*e+n[6]*s+n[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=bt(this.x,t.x,e.x),this.y=bt(this.y,t.y,e.y),this.z=bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=bt(this.x,t,e),this.y=bt(this.y,t,e),this.z=bt(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(bt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,o=t.y,n=t.z,a=e.x,l=e.y,r=e.z;return this.x=o*r-n*l,this.y=n*a-s*r,this.z=s*l-o*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return ss.copy(this).projectOnVector(t),this.sub(ss)}reflect(t){return this.sub(ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(bt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return e*e+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const o=Math.sin(e)*t;return this.x=o*Math.sin(s),this.y=Math.cos(e)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ss=new Y,si=new oa,zt=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],is=zt,Jt=2*Math.PI,aa=new Y(0,1,0),je=[.04,.53,.16,.66,.36],$i=i=>(je[i]??(i-je.length)*.382+.13)*Jt/zt[i][2];function ge(i){return new Y(.052*Math.sin(i*8)*i,N+i*6.54,.065*Math.sin(i*11)*i)}function Bi(i,t){const[e,s,o]=zt[i],n=ge((e-N)/6.54),a=s*(i<2?.132:i<je.length?.179:.2),l=t*Jt/o+$i(i),r=new Y(Math.cos(l),0,Math.sin(l)),h=n.clone().addScaledVector(r,s);return h.y-=a,{angle:l,direction:r,at:u=>Ge(n,h,a*.19,u)}}function Qi(i,t,e=1,s=.06){const{direction:o,at:n}=Bi(i,t),a=n(Math.min(1.06,e));return e>1&&a.addScaledVector(o,zt[i][1]*(e-1)),a.y+=s,a}function Ge(i,t,e,s){const o=i.clone().lerp(t,s);return o.y+=e*Math.sin(Math.PI*s),o}class Pe{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){const e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function os(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function as(i){const t=os(27199),e=os(10871),s=os(32801),o=new Pe(i?186e3:255e3,12),n=new Pe(i?77e3:11e4,12),a=new Pe(i?88e3:25e4,6),l=new Pe(i?14e3:26e3,6),r=i?.86:.91,h=new Y,u=new Y,d=new Y;function f(v,M,g,x,k,w){h.subVectors(M,v).cross(u.subVectors(g,v)).normalize();for(const _ of[v,M,g])o.push(_.x,_.y,_.z,h.x,h.y,h.z,w,0,x.x,x.y,x.z,k)}function c(v,M,g,x){const k=Array.from({length:x},(_,z)=>.98+.1*Math.cos(z*Jt*3/x+.19));let w;for(let _=0;_<=g;_++){const z=_/g,A=v(z),S=v(Math.min(1,z+.02)).sub(v(Math.max(0,z-.02))).normalize(),E=(Math.abs(S.y)>.9?new Y(1,0,0):aa).clone().cross(S).normalize(),B=S.clone().cross(E),F=k.map(($,C)=>{const D=C*Jt/x,R=M(z)*$*(1+.08*Math.sin(z*31+C*2.1));return A.clone().addScaledVector(E,Math.cos(D)*R).addScaledVector(B,Math.sin(D)*R)});if(w)for(let $=0;$<x;$++){const C=($+1)%x,D=.3+.48*k[$]+.16*e();d.copy(w[$]).lerp(F[C],.5);const R=s();f(w[$],F[$],F[C],d,R,D),f(w[$],F[C],w[C],d,R,D)}w=F}}function m(v,M,g,x,k,w){const _=v.clone().add(M),z=_.y-N;z<.083&&(_.y=N+Math.max(0,.093*Math.exp((z-.083)/.083)-.01));const A=g.clone().multiplyScalar(x);if(n.push(v.x,v.y,v.z,_.x-v.x,_.y-v.y,_.z-v.z,A.x,A.y,A.z,k,w,s()),w>.18){const S=i?2:4;for(let E=0;E<S;E++){const B=.18+.8*e()**.65,F=v.clone().lerp(_,B).addScaledVector(A,(e()-.5)*Math.sin(B*Math.PI)*1.7),$=F.y+.008+e()*.014,C=.28+.72*w*(.43+.57*e())*(.57+.43*B),D=e(),R=s();(R>=r?l:a).push(F.x,$,F.z,C,D,R)}}}function y(v,M,g,x,k,w,_=1,z=!1){const A=F=>Ge(v,M,g,F),S=M.clone().sub(v).normalize(),E=new Y(-S.z,0,S.x).normalize(),B=Math.min(x,v.distanceTo(M)*1.67);c(A,F=>B*(.025*(1-F)**1.5+.003),i?2:3,5);for(let F=0;F<w;F++){const $=(F+.5)/w,C=A($+Math.sin(F*2.39996)*.11/w),D=(.27-.17*$)*B*(.62+.38*Math.sin(Math.PI*$)**.62);for(const R of[-1,1])for(let L=0;L<3;L++){const I=S.clone().multiplyScalar(D*(.62+.075*((F+L)%3))).addScaledVector(E,R*D*(.89-.16*L));I.y+=D*(.38-.37*L),z&&L===2&&(I.y-=.205*$**5),I.applyAxisAngle(S,Math.sin(F*2.39996+L*1.53+R*1.91)*.14);const j=new Y(-I.z,.16*R*D,I.x).normalize(),V=k*(.73+.27*e()),W=V*(L===0?.98:L===1?.58:.19)*(.45+.55*$)*_;m(C,I,j,D*(.081-.011*L),V,W)}}}c(ge,v=>.092*(1-v)**.78+.008+.039*Math.exp(-v*38),42,15),zt.forEach(([,v,M],g)=>{const x=g<je.length,k=g<2,w=g+1;for(let _=0;_<M;_++){const{angle:z,direction:A,at:S}=Bi(g,_),E=new Y(-A.z,0,A.x),B=w<zt.length?.5-.5*Math.cos((z-$i(w))*zt[w][2]):1,F=(x?.43:.57)+.17*(.5+.5*Math.cos(z+.65))+(x?.44:.34)*B+.08*e();c(S,C=>v*((x?.018:.033)*(1-C)**1.4+.003),8,7),y(S(x?.43:.54),S(1),v*.012,v*(x?.76:.92),F,x?i?9:12:i?11:15,1,g===0);const $=4;for(let C=0;C<$;C++)for(const D of[-1,1]){const R=C%2===1,L=C/($-1),I=x?.044:.025,j=.21+.61*L+D*I*(1-L),V=S(j),W=v*(.43-.23*L),q=V.clone().addScaledVector(A,W*(.61+.12*L)).addScaledVector(E,D*W*.76);q.y-=W*(k?.202+.11*L:x?.31+.13*L:.44+.14*L),k&&(q.y=Math.max(q.y,N+.112+.09*(1-L)));const Wt=F*(.74+.26*e());y(V,q,W*.046,v*((x?.74:.84)-.38*L),Wt*(R?1:x?.68:.8),x?i?5:7:i?7:10);const ot=Ge(V,q,W*.046,.58),dt=ot.clone().lerp(q,R?.71:.43).addScaledVector(E,-D*W*(R?.28:.2));dt.y-=W*(k?R?.25:.15:R?.38:.22),k&&(dt.y=Math.max(dt.y,N+(R?.047:.13))),y(ot,dt,W*.025,v*((x?.49:.56)-.22*L),Wt*(R?1.07:.77),x?i?3:4:i?4:6,R?1.23:.89)}}});for(let v=0;v<zt.length;v++){const[M,g]=zt[v];for(let x=0;x<3;x++){const k=x*Jt/3+v*1.618,w=ge((M-N)/6.54);w.y+=.1;const _=g*(.24+.16*t()),z=w.clone().add(new Y(Math.cos(k)*_,-.21-_*.15,Math.sin(k)*_));y(w,z,.034,g*.6,.59+.26*t(),i?8:12,.86)}}for(let v=0;v<5;v++){const M=2.93+.12*t(),g=ge((M-N)/6.54),x=v*2.39996,k=.16+.13*t(),w=g.clone().add(new Y(Math.cos(x)*k,-.08-.13*t(),Math.sin(x)*k));y(g,w,.012,.34,.81+.15*t(),i?6:9)}for(const[v,M,g]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let x=0;x<7;x++){const k=g+x*Jt/7+(t()-.5)*.28,w=ge((v-N)/6.54);w.y+=(t()-.5)*.16;const _=M*(.76+.34*t()),z=w.clone().add(new Y(Math.cos(k)*_,-.14-_*.22,Math.sin(k)*_)),A=.62+.28*t();y(w,z,.026,M*1.09,A,i?8:12,.9);const S=Ge(w,z,.026,.54),E=S.clone().lerp(z,.68);E.x+=Math.sin(k)*_*.21,E.z-=Math.cos(k)*_*.21,E.y-=.063,y(S,E,.012,M*.58,A*.9,i?5:8,.9)}return{bark:o.finish(),needles:n.finish(),sparks:l.finish(),frost:a.finish()}}function De(i,t,e,s=!1){const o=e.reduce((l,[,r])=>l+r,0),n=s?new xo(t,o):new bo(t,o);let a=0;for(const[l,r]of e)i.setAttribute(l,new Mo(n,r,a)),a+=r;return i}function na({bark:i,needles:t,sparks:e,frost:s},o){const n=De(new st,i,[["position",3],["normal",3],["style",2],["piece",4]]),a=De(new gs,t,[["root",3],["aim",3],["edge",3],["needleStyle",3]],!0);a.setAttribute("position",new wo([0,0,0,.28,-1,0,.28,1,0,1,0,0],3)),a.setIndex([0,1,2,1,3,2]),a.instanceCount=t.length/12;const l=[["position",3],["style",2],["piece",1]];return[ii(n,o,!0),ii(a,o,!1),oi(De(new st,e,l),o,!0),oi(De(new st,s,l),o,!1),ra(o)]}const Ls=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function ii(i,t,e){const s=new J(i,new O({side:Ms,uniforms:t,vertexShader:`
      ${e?"attribute vec2 style; attribute vec4 piece;":`
        attribute vec3 root, aim, edge, needleStyle;
        varying float vBlade;
      `}
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      ${Ht}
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
      ${Ls}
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
      }`}));return s.frustumCulled=!1,s}function oi(i,t,e){return new yt(i,new O({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      attribute float piece;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      ${Ht}
      ${Ls}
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
      }`}))}function ra(i){const t=new ne(1.45,1.3).rotateX(-Math.PI/2).translate(0,N+.003,0);return new J(t,new O({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      uniform vec3 uWeights;
      ${Ls}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * smoothstep(.73, 1., uWeights.x)
          * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}class la extends oe{constructor(t,e,s,o=!1,n){super(),this.uniforms={uCover:{value:1},uBuild:e.uBuild,uDpr:e.uDpr,uLow:e.uLow,uHigh:e.uHigh,...s};const a=r=>{this.add(...r),this.update(this.uniforms.uCover.value,s.uWeights.value.y+s.uWeights.value.z)},l=r=>{const h=na(r,this.uniforms);if(o||!n)return a(h);const u=new oe().add(...h);n(u).finally(()=>a(h))};if(o){l(as(t));return}try{const r=new ea;r.onmessage=({data:h})=>{r.terminate(),l(h)},r.onerror=h=>{h.preventDefault(),r.terminate(),l(as(t))},r.postMessage(t)}catch{l(as(t))}}update(t,e){this.visible=t>.001,this.uniforms.uCover.value=t,this.children.length&&(this.children[0].visible=this.children[1].visible=e<.74,this.children[3].visible=e<.52,this.children[4].visible=e<.27)}}const ha="iceCrystal",ai={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function vs(i,{phone:t=!1,phoneOpacity:e=.34,core:s=null,coreStrength:o=1,rim:n="#cfe6ff",rimStrength:a=1}={}){const l={...i.glass};t&&Object.assign(l,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:e});const r=new zi({...l,flatShading:!0,depthWrite:!1}),h=new ae(n),u=new ae(i.spark.color).multiplyScalar(s?i.spark.intensity*o:0);return r.userData.rimColor=h,r.userData.coreColor=u,r.onBeforeCompile=d=>{d.uniforms.uRim={value:h},d.uniforms.uCore={value:u},d.uniforms.uCoreY={value:s??0},d.uniforms.uRimStrength={value:a},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uCoreY;
varying vec4 vCore;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCore = vec4((modelViewMatrix * instanceMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(instanceMatrix[0].xyz));
        #else
          vCore = vec4((modelViewMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(modelMatrix[0].xyz));
        #endif`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),d.fragmentShader=d.fragmentShader.replace("#include <transmission_fragment>",go.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(d.fragmentShader=d.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},r.customProgramCacheKey=()=>`crystal-${t}-${!!s}`,r}const Ri=Math.PI*2,{lerp:pt,smoothstep:ni}=zs,ws=.288,ca=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],ri=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],ua=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],Dt=[...ri,...ua].map(([i,t,e],s)=>{const o=Qi(i,t,.985,0),n=s>=ri.length,a=(.96-i*.012+.045*(s%3))*(n?.72:1),l=.58+.055*(s%4);return{point:o,size:a,flightSize:l,kind:e,color:s%3,yaw:-Math.atan2(o.z,o.x)+.42}});function li(i,t,e){for(let s=0;s<10;s++){const o=(s%2?.056:.113)*t,n=s*Ri/10*(e?-1:1)+Math.PI/2;s===0?i.moveTo(Math.cos(n)*o,Math.sin(n)*o):i.lineTo(Math.cos(n)*o,Math.sin(n)*o)}return i.closePath(),i}function Ii(i=!1){const t=li(new _o,i?1.12:.92);return i&&t.holes.push(li(new Co,.86,!0)),new Lo(t,{depth:i?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:i?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function da(){const i=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new So(i.map(([t,e])=>new se(t,e)),20)}function pa(i){const t=new Os(.024,.028,.027,9).translate(0,.106,0),e=new Os(.0038,.0038,ws-.113,5).translate(0,(ws+.113)/2,0),s=new Ns(.02,.0036,5,12).translate(0,.136,0),o=[t,e,s];i===2&&o.push(Ii(!0)),i===3&&o.push(new Ns(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new ks(.023,10,7).translate(0,-.093,0));const n=o.map(l=>l.index?l.toNonIndexed():l),a=Ei(n);for(const l of new Set([...o,...n]))l.dispose();return a}class fa extends oe{constructor(t,e=!1){super(),this.pose=new ko,this.anchors=new Float32Array(Dt.length*3),this.scatterGlintSize=e?2.85:2.65,this.flares=Pi(Float32Array.from(Dt.flatMap(({size:l},r)=>[r*1.873,18*l+6,.9+r%9*.17])),Float32Array.from(Dt.flatMap(({color:l})=>ca[l])));const s=new Vs({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),o=vs({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:e}),n=new Vs({...t.ribbon,color:t.ornament.rim,side:Ms}),a=[new zo(.106,1),new ks(.098,18,14),Ii(),da()];this.batches=a.map((l,r)=>{const h=Dt.flatMap((f,c)=>f.kind===r?[c]:[]),u=new Us(l,[o,s,o,n][r],h.length),d=new Us(pa(r),n,h.length);return u.frustumCulled=!1,d.frustumCulled=!1,u.instanceMatrix.setUsage(xe),d.instanceMatrix.setUsage(xe),u.material===o&&h.forEach((f,c)=>u.setColorAt(c,new ae(t.ornament.crystal[Dt[f].color]))),this.add(u,d),{indices:h,mesh:u,trim:d}}),this.add(this.flares)}update(t,e,s,o,n){const a=s.z,l=1-ni(s.y,.04,.66);if(this.visible=(n+a)*l>.001,!this.visible)return;const r=this.flares.material.uniforms;r.uTime.value=t,r.uAlpha.value=pt(.24,.94,a),r.uFloor.value=pt(.18,.42,a),r.uSize.value=pt(1,this.scatterGlintSize,a);const h=this.flares.geometry.attributes.position,u=this.flares.geometry.attributes.visibility,{spin:d,sin:f,cos:c,radiusX:m,radiusZ:y}=e;for(const{indices:v,mesh:M,trim:g}of this.batches)v.forEach((x,k)=>{const{point:w,size:_,flightSize:z,yaw:A}=Dt[x],S=d+x*Ri/Dt.length+.75,E=x%2?.88:1.02,B=Math.sin(S)*m*E,F=Math.cos(S)*y*E,$=.36+Math.sin(x*2.4)*1.25+Math.sin(t*.76+x)*.12,C=Math.sin(t*(1.17+x%5*.11)+x*1.873)*pt(.095,.38,a),D=ni(o-(w.y+3.43)/6.64,-.05,.17),R=pt(D,1,a)*l,L=pt(_,z,a)*R,I=a*(1-a)*(1-a),V=(I*(2.6+x%5*.55)+s.y*l*1.5)/Math.max(.35,Math.hypot(w.x,w.z));this.pose.position.set(pt(w.x,B*c+F*f,a)+w.x*V,pt(w.y,$,a)+I*(1.3+w.y*.66),pt(w.z,F*c-B*f,a)+w.z*V),this.pose.position.toArray(this.anchors,x*3),this.pose.rotation.set(0,A+a*Math.sin(t*.62+x)*1.2,C,"YXZ"),this.pose.translateY(-ws*L),this.pose.scale.setScalar(L),this.pose.updateMatrix(),M.setMatrixAt(k,this.pose.matrix),g.setMatrixAt(k,this.pose.matrix),h.setXYZ(x,this.pose.position.x+f*.125*L,this.pose.position.y+pt(.013,.13*L,a),this.pose.position.z+c*.125*L),u.setX(x,R*pt(1,.59+.41*(1+Math.cos(S))/2,a))}),M.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;h.needsUpdate=u.needsUpdate=!0}}const ma=1e6,$t=1e3,Hi=6,te=12,ga=new ne(2,2),ns=new Ao,ya=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,rs=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${Fi}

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
    return ${Hi}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${te-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${te-1}.;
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
  }`;function ls(i,t,e=!1){const s=new Ve,o=new O({glslVersion:ys,uniforms:t,vertexShader:ya,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:e?it:Eo,transparent:e}),n=new J(ga,o);return n.frustumCulled=!1,s.add(n),s}function hs(i,t,e){return new To(i,t,{depthBuffer:!1,...e})}class va{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new Q(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new Q(.69,.11,.34)},uHigh:{value:new Q(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};const e=t.getContext();this.gpu=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>hs($t,$t,{type:Fo,minFilter:Zs,magFilter:Zs})),t.setRenderTarget(this.buffers[0]),this.gpu=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(o=>o.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=ls(`${rs}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${$t} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Ve,this.glowScene.add(this.glow),this.glowBuffer=hs(1,1),this.blurBuffer=hs(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new se}},this.spread=ls(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new se}},this.composite=ls(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){const t=new gs,e=[],s=[],o=6,n=7;for(let r=0;r<=n;r++)for(let h=0;h<=o;h++){if(e.push(r/n,h/o*2*Math.PI,0),r===n||h===o)continue;const u=r*(o+1)+h,d=u+o+1;s.push(u,d,u+1,u+1,d,d+1)}t.setAttribute("position",new G(new Float32Array(e),3)),t.setIndex(s);const a=Hi*te;t.instanceCount=(Me-1)*a;const l=new J(t,new O({uniforms:this.uniforms,glslVersion:ys,vertexShader:`${rs}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${a}.);
          float branch = floor(mod(index, ${a}.) / ${te}.);
          float sprig = mod(index, ${te}.);
          bool interior = sprig == ${te-1}.;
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
        }`}));return l.frustumCulled=!1,l}createPoints(t){const e=new gs;e.setAttribute("position",new G(new Float32Array(3),3)),e.instanceCount=0;const s={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},o=new O({uniforms:s,glslVersion:ys,transparent:!0,blending:it,depthTest:!t,depthWrite:!1,vertexShader:`${rs}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${$t}, index / ${$t}), 0) : target(id, noise);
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
        }`}),n=new yt(e,o);return n.frustumCulled=!1,n}resize(t,e,s,o){this.uniforms.uDpr.value=s,this.uniforms.uScreen.value=Math.min(t,e)*s,this.glow.material.uniforms.uGlowDpr.value=o*s,this.glowBuffer.setSize(Math.ceil(t*s*o),Math.ceil(e*s*o)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,e,s,o,n){const a=this.renderer,l=this.uniforms.uCanopyBlend.value;if(this.points.visible=l<1,this.boughCores.visible=l<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,l>=1){this.previousCount=0,a.render(t,e);return}if(this.gpu){const r=this.buffers[this.index];r.scissor.set(0,0,$t,Math.ceil(s/$t)),r.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,n)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,a.setRenderTarget(r),a.render(this.simulation,ns),this.uniforms.uPositions.value=r.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(o),a.setRenderTarget(this.glowBuffer),a.render(this.glowScene,e),a.setRenderTarget(this.blurBuffer),a.render(this.spread,ns),a.setRenderTarget(null),a.render(t,e),a.autoClear=!1,a.render(this.composite,ns),a.autoClear=!0}}const fe=new Q;function ht(i,t,e,s,o,n){const a=2*Math.PI*o/4,l=Math.max(n-2*o,0),r=Math.PI/4;fe.copy(t),fe[s]=0,fe.normalize();const h=.5*a/(a+l),u=1-fe.angleTo(i)/r;return Math.sign(fe[e])===1?u*h:l/(a+l)+h+h*(1-u)}class Ss extends _i{constructor(t=1,e=1,s=1,o=2,n=.1){const a=o*2+1;if(n=Math.min(t/2,e/2,s/2,n),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:o,radius:n},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const r=new Q,h=new Q,u=new Q(t,e,s).divideScalar(2).subScalar(n),d=this.attributes.position.array,f=this.attributes.normal.array,c=this.attributes.uv.array,m=d.length/6,y=new Q,v=.5/a;for(let M=0,g=0;M<d.length;M+=3,g+=2)switch(r.fromArray(d,M),h.copy(r),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),d[M+0]=u.x*Math.sign(r.x)+h.x*n,d[M+1]=u.y*Math.sign(r.y)+h.y*n,d[M+2]=u.z*Math.sign(r.z)+h.z*n,f[M+0]=h.x,f[M+1]=h.y,f[M+2]=h.z,Math.floor(M/m)){case 0:y.set(1,0,0),c[g+0]=ht(y,h,"z","y",n,s),c[g+1]=1-ht(y,h,"y","z",n,e);break;case 1:y.set(-1,0,0),c[g+0]=1-ht(y,h,"z","y",n,s),c[g+1]=1-ht(y,h,"y","z",n,e);break;case 2:y.set(0,1,0),c[g+0]=1-ht(y,h,"x","z",n,t),c[g+1]=ht(y,h,"z","x",n,s);break;case 3:y.set(0,-1,0),c[g+0]=1-ht(y,h,"x","z",n,t),c[g+1]=1-ht(y,h,"z","x",n,s);break;case 4:y.set(0,0,1),c[g+0]=1-ht(y,h,"x","y",n,t),c[g+1]=1-ht(y,h,"y","x",n,e);break;case 5:y.set(0,0,-1),c[g+0]=ht(y,h,"x","y",n,t),c[g+1]=1-ht(y,h,"y","x",n,e);break}}static fromJSON(t){return new Ss(t.width,t.height,t.depth,t.segments,t.radius)}}const Mt=.642,et=.647,ct=.155,mt=.085,hi=Math.PI/4,{lerp:$e,smoothstep:ci}=zs,It=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(i=>({...i,footprint:.346*Math.hypot(i.size[0],i.size[2])+.042}));function wa(i,t){return It.reduce((e,{x:s,z:o,footprint:n})=>Math.max(e,s*i+o*t+n),0)}const xa=Math.max(...It.map(({x:i,z:t,footprint:e})=>Math.hypot(i,t)+e));function ui(i,t,e){const s=[],o=[],n=[],a=[];for(let h=0;h<=i;h++){const u=h/i,[d,f,c,m,y=[0,Math.sin(m),Math.cos(m)]]=t(u);for(let v=0;v<=4;v++){const M=2*v/4-1,g=e(u)*M,x=(1-M*M)*.014*Math.sin(Math.PI*u);s.push(d+y[0]*g,f+y[1]*g+Math.cos(m)*x,c+y[2]*g-Math.sin(m)*x),o.push(M*.5+.5,u);const k=.74+.43*M*M+.15*Math.sin(u*17+M*2.4);if(n.push(k,k*.99,k*.96),h===0||v===4)continue;const w=(h-1)*5+v,_=w+4+1;a.push(w,w+1,_,_,w+1,_+1)}}const r=new st;return r.setAttribute("position",new G(new Float32Array(s),3)),r.setAttribute("uv",new G(new Float32Array(o),2)),r.setAttribute("color",new G(new Float32Array(n),3)),r.setIndex(a),r.computeVertexNormals(),r}function di(i){const t=i.map(s=>s.index?s.toNonIndexed():s),e=Ei(t);for(const s of t)s.dispose();for(const s of i)s.index&&s.dispose();return e}function ba(){const i=(r,h,u,d,f,c,m)=>new Ss(r,h,u,2,d).translate(f,c,m),t=Mt+.045,e=i(Mt,et-ct,Mt,.022,0,(et-ct)/2,0),s=e.groups.find(({materialIndex:r})=>r===2),o=[];for(let r=0;r<e.attributes.position.count;r++)(r<s.start||r>=s.start+s.count)&&o.push(r);e.setIndex(o),e.clearGroups();const n=i(t,ct,t,.023,0,et-ct/2+.003,0),a=[i(t,.009,mt,.003,0,et+.005,0),i(mt,.009,t,.003,0,et+.008,0),i(mt,.052,mt*.78,.017,0,et+.03,0)],l=[];for(const r of[-1,1]){const h=r*(Mt/2+.004),u=r*(t/2+.003),d=et-ct;a.push(i(.011,d,mt,.004,h,d/2,0),i(mt,d,.011,.004,0,d/2,h),i(.01,ct,mt,.004,u,et-ct/2,0),i(mt,ct,.01,.004,0,et-ct/2,u));for(const c of[.014,d,et-.012]){const m=c>=d?t:Mt,y=r*(m/2-.004);l.push(i(m,.009,.009,.003,0,c,y),i(.009,.009,m,.003,y,c,0))}for(const c of[-1,1])l.push(i(.011,d-.018,.011,.003,r*(Mt/2-.005),d/2,c*(Mt/2-.005))),l.push(i(.008,ct-.027,.008,.003,r*(t/2-.009),et-ct/2,c*(t/2-.009)));const f=r>0?.298:.28;a.push(ui(42,c=>{const m=c*2*Math.PI,y=Math.cos(m),v=Math.sin(m),M=.36,g=Math.cos(M),x=Math.sin(M),k=f*.48,w=.056,_=-k*y,z=w*v,A=new Q(r*(-y*w*g-v*k*x),-y*w*x+v*k*g,.062+.024*Math.cos(m*2)).normalize().toArray();return[r*(.159+_*g-z*x),et+.079+_*x+z*g,.064*v+r*.023*(1-y),r*(.35+.71*v),A]},c=>mt*(.28+.14*Math.sin(Math.PI*c))).rotateY(-hi)),a.push(ui(18,c=>[r*c*(f+.014),et+.024+.03*Math.sin(Math.PI*c)-c*c*.019,c*(r>0?.146:.11),r*(.29+c*.53)],c=>mt*(c>.9?.22:.37)).rotateY(-hi))}for(const r of a)r.attributes.color||r.setAttribute("color",new G(new Float32Array(r.attributes.position.count*3).fill(1),3));return{shell:e,lid:n,bands:di(a),frame:di(l)}}function Ma(i,t){const e=Math.round(215*t**1.4),s=[],o=[],n=new ae(i);for(let r=0;r<e;r++){const h=r%3-1,u=r>=e*.8,d=r%2?-1:1,f=r*47%223/223,c=r*61%223/223,m=u?d*(.177+f*.119):(f-.5)*.519+.033*h,y=u?d*(.18+c*.113):(c-.5)*.528+.012*h,v=r*97%223/223,M=u?.068+v*.369:.042+Math.pow(v,1.24)*.435;s.push(m,M,y);const g=r%14===0?10.8:4+r%13*.44;o.push(g*(1-.32*v),r*1.43,.53+.46*(r*11%17)/16,Number(u))}const a=new st;a.setAttribute("position",new G(new Float32Array(s),3)),a.setAttribute("aStar",new G(new Float32Array(o),4));const l=new yt(a,new O({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new Q(n.r,.79+.17*n.g,.73+.18*n.b)}},vertexShader:`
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
      }`}));return l.renderOrder=3,l}function ka(){const i=Mt/2-.015,t=et-ct-.001,e=new _i(i*2,t,i*2).translate(0,t/2,0),s=new J(e,new O({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:{value:0},uTint:{value:new Q(1,.77,.69)},uEye:{value:new Q}},vertexShader:`varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uTint, uEye;
      varying vec3 vLocal;
      void main() {
        const vec3 boxMin = vec3(-${i.toFixed(4)}, 0., -${i.toFixed(4)});
        const vec3 boxMax = vec3(${i.toFixed(4)}, ${t.toFixed(4)}, ${i.toFixed(4)});
        vec3 ray = normalize(vLocal - uEye);
        vec3 farSide = mix(boxMin, boxMax, step(vec3(0.), ray));
        vec3 distance = abs(farSide - vLocal) / max(vec3(.0001), abs(ray));
        float lengthInGlass = min(distance.x, min(distance.y, distance.z));
        float radiance = 0., coreLight = 0.;
        for (int i = 0; i < 6; i++) {
          vec3 p = vLocal + ray * (lengthInGlass * (float(i) + .5) / 6.);
          float lateral = 1. - smoothstep(.245, ${i.toFixed(4)}, max(abs(p.x), abs(p.z)));
          float headroom = 1. - smoothstep(.27, .50, p.y);
          float center = exp(-5.7 * dot(p.xz, p.xz));
          float fold = .82 + .18 * sin(25. * p.x + 11. * p.y) * sin(23. * p.z - 8. * p.y);
          radiance += center * lateral * headroom * fold;
          coreLight += exp(-19. * p.y) * center * lateral;
        }
        float volume = 1. - exp(-lengthInGlass * (.67 * radiance + .47 * coreLight) / 6.);
        float hot = min(.62, coreLight * lengthInGlass * .26);
        gl_FragColor = vec4(mix(uTint, vec3(1., .94, .84), hot), volume * uAlpha * 1.38);
      }`}));return s.renderOrder=2,s}function za(i){const t=new ne(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),e=new J(t,new O({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:i,uTint:{value:new Q(.91,.66,.61)},uRibbon:{value:new Q(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return e.renderOrder=1,e}function _a(i){const e=new ne(2.3,1.15).translate(0,-.575,.2),s=new J(e,new O({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:i,uTint:{value:new Q(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return s.renderOrder=1,s}const Ca=ba();class La extends oe{constructor(t,e,s,o){super(),this.layout=s,this.restAngle=Math.atan2(s.x,s.z),this.restRadius=Math.hypot(s.x,s.z),this.phone=e,this.phase=o*2.4,this.satin=new ae,this.grounded={value:0},this.contact=za(this.grounded),this.longLight=_a(this.grounded),this.reflection=new oe,this.reflection.position.set(s.x,N,s.z),this.reflection.add(this.contact,this.longLight);const[n,a,l]=s.size,r=Math.sqrt(n*l);this.contact.scale.set(r,1,.66+.34*s.glow),this.longLight.scale.set(r,a,1),this.glass=vs({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:e,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=vs({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:e,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new zi({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:Ms,vertexColors:!0}),this.frame=new Ci({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});const{shell:h,lid:u,bands:d,frame:f}=Ca;this.shell=new J(h,this.glass),this.lid=new J(u,this.lidGlass),this.ribbon=new J(d,this.gold),this.edges=new J(f,this.frame),this.edges.renderOrder=1,this.sparks=Ma(t.spark.color,s.glow),this.lantern=ka(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,e,s){this.gold.color.set(this.layout.ribbon[t?0:e?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":e?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":e?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":e?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(s).lerp(new Q(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(s,.22),this.longLight.material.uniforms.uTint.value.copy(s).lerp(new Q(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(s).lerp(new Q(1,.84,.72),.72)}update(t,e,s,o,n,a,l){const{x:r,z:h,yaw:u,lean:d,glow:f,rise:c,inner:m,size:[y,v,M]}=this.layout,g=ci(1-o,.012,.988),x=Math.max(n,g),k=this.restAngle+g*s,w=Math.sin(k),_=Math.cos(k),{sin:z,cos:A,radiusX:S,radiusZ:E}=e,B=w*A-_*z,F=_*A+w*z,$=$e(this.restRadius,S*(m?.73:.99),g),C=$e(this.restRadius,E*(m?.62:.78),g),D=x*$e(1,this.phone?.69:.84,g),R=m?g*$e(1.29,1,g):g,L=d*(1-g),I=u+g*(2*Math.sin(s+this.phase)),j=Math.abs(Math.sin(L))*Mt/2*(y*Math.abs(Math.sin(I))+M*Math.abs(Math.cos(I)))*D;this.position.set(B*$*A+F*C*z,N+j+R*(c+Math.sin(t*.81+this.phase)*.11),F*C*A-B*$*z),this.rotation.set(L,I,0),this.scale.set(y*D,v*D,M*D),this.visible=x>.015,this.grounded.value=f*n*ci(o,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=x*.82,this.lantern.material.uniforms.uAlpha.value=x*(.37+.63*f),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(a)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(a.x-r*l,a.z-h*l)}}function Sa(i,t=!1){const e=new Ve,s=new J(new ks(20,32,16),new O({side:Po,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));e.add(s);const o=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[m,y,v]of o){const M=new J(new ne(...y),new Ci({color:new ae(...v),side:2}));M.position.fromArray(m),M.lookAt(0,0,0),e.add(M)}const n=t?140:260,a=new Float32Array(n*3),l=new Float32Array(n*3);let r=4127;const h=()=>(r=r*1664525+1013904223>>>0)/4294967296;for(let m=0;m<n;m++){const y=h()*1.4-.45,v=h()*Math.PI*2,M=Math.sqrt(1-y*y)*9;a.set([Math.cos(v)*M,y*9,Math.sin(v)*M],m*3);const g=h()<.7,x=3+h()*9;l.set(g?[x,x*.82,x*.55]:[x*.6,x*.82,x],m*3)}const u=new st;u.setAttribute("position",new G(a,3)),u.setAttribute("color",new G(l,3));const d=new yt(u,new O({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));e.add(d);const f=new yo(i),c=f.fromScene(e,0,.1,30,{size:t?128:256});return f.dispose(),e.traverse(m=>{m.geometry?.dispose(),m.material?.dispose()}),c}const Aa=Math.PI*2;function Wi(i){return()=>(i=1664525*i+1013904223>>>0,i/4294967296)}function Ta(i){const t=13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i);return[16*Math.sin(i)**3/5.6,t/5.55+.46]}const we=Array.from({length:257},(i,t)=>Ta(t/256*Aa)),Qt=[0];for(let i=1;i<we.length;i++){const[t,e]=we[i],[s,o]=we[i-1];Qt.push(Qt[i-1]+Math.hypot(t-s,e-o))}function Gi(i){const t=i*Qt[256];let e=0,s=256;for(;s-e>1;){const n=e+s>>>1;Qt[n]<t?e=n:s=n}const o=(t-Qt[e])/(Qt[s]-Qt[e]);return we[e].map((n,a)=>n+(we[s][a]-n)*o)}function Ea(){const i=Wi(2736),t=520,e=new Float32Array(t*3),s=new Float32Array(t);for(let l=0;l<t;l++)e.set([(i()-.5)*19,(i()-.5)*14,i()*16-10],l*3),s[l]=i()**4;const o=new st;o.setAttribute("position",new G(e,3)),o.setAttribute("aSize",new G(s,1));const n=new O({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:it,vertexShader:`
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
    `}),a=new yt(o,n);return a.frustumCulled=!1,a}const ie=128,ye=160;function Fa(i){if(i.length!==ie*ye*4)return!1;const t=ie/2;let e=0,s=0;for(const[o,n]of[[48,6],[65,11],[84,16],[101,22]])for(const a of[-1,1]){let l=0,r=0;for(let u=o-7;u<o+7;u++){const d=u*ie+t+(a<0?-1:0);for(let f=0;f<n;f++){const c=(d+a*f)*4;i[c+3]>=180&&l++,i[(d+a*(t-1-f))*4+3]<100&&r++,(Math.abs(i[c]-i[c-4])>=8||Math.abs(i[c+1]-i[c-3])>=8||Math.abs(i[c+2]-i[c-2])>=8)&&e++}}const h=n*14;if(l<h*.45||r<h*.6)return!1;s+=h}return e>=s*.1}async function Pa(i){if(!i?.size)throw new Error("Empty tree capture.");const t=new Image;t.src=URL.createObjectURL(i);try{await t.decode();const e=document.createElement("canvas");e.width=ie,e.height=ye;const s=e.getContext("2d"),o=t.naturalWidth*ye/t.naturalHeight;if(s.drawImage(t,(ie-o)/2,0,o,ye),!Fa(s.getImageData(0,0,ie,ye).data))throw new Error("Missing branches in the tree capture.")}finally{URL.revokeObjectURL(t.src)}}const ee=2*Math.PI;Array.from({length:10},(i,t)=>{const e=t*ee/10,s=t%2?.39:1;return[Math.sin(e)*s,Math.cos(e)*s]});function ji(i){const t=i();if(t<.22){const f=i()*ee,c=Math.pow(i(),1.3)*.24;return[Math.cos(f)*c,Math.sin(f)*c]}const e=Math.floor(i()*8),s=e%2===0,o=s?e===0||e===4?1.15:1.02:.78,n=s?.17:.125,a=e*ee/8,l=Math.sin(a),r=Math.cos(a);if(t<.56){const f=i()<.5?-1:1,c=Math.pow(i(),.92),m=.12+c*(o-.12),y=(1-c)*n,v=(i()-.5)*.014;return[l*m+r*(f*y+v),r*m-l*(f*y+v)]}if(t<.76){const f=i()<.5?-1:1,c=Math.pow(i(),.95),m=.12+c*(o-.12),y=(1-c)*n*Math.pow(i(),.7);return[l*m+r*f*y,r*m-l*f*y]}if(t<.89){const f=(e+1)*ee/8,c=i(),m=s?.36:.29,y=s?.29:.36,v=Math.sin(a)*m*(1-c)+Math.sin(f)*y*c,M=Math.cos(a)*m*(1-c)+Math.cos(f)*y*c;return[v+(i()-.5)*.012,M+(i()-.5)*.012]}const h=(e+.5)*ee/8,d=.16+Math.pow(i(),.95)*.3;return[Math.sin(h)*d+(i()-.5)*.008,Math.cos(h)*d+(i()-.5)*.008]}function qi(i,t,e=!1){const[s,o]=Gi((i+.5)/t),n=i*.61803398875%1,a=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,l=e?.67+.33*n:i%5?.78+.22*n:.3+.48*Math.sqrt(a);return[s*.35*l,((o-.46)*(5.55/16)+.125)*l]}function Da(i,t){const e=i%6,s=e*ee/6,o=Math.floor(i/6),n=(o*.61803398875+e*.133)%1-.5,a=o%6,l=(Math.floor(o/6)+.5)/Math.ceil(t/36);let r=n*.1,h=.035+.97*l;if(a>=2){const u=a>=4;r=(a%2?1:-1)*(u?.225:.27)*l+n*.068,h=(u?.64:.36)+(u?.19:.215)*l}return[Math.sin(s)*h+Math.cos(s)*r,Math.cos(s)*h-Math.sin(s)*r]}const xs=i=>i==="heart"||i==="snowflake";function Vi(i,t,e=i==="star"?2400:xs(i)?2880:1450){const s=Wi(937153),o=new Float32Array((e+1)*3),n=new Float32Array(e+1),a=i==="heart"?qi:Da,l=xs(i);n[0]=-1;for(let h=1;h<=e;h++){const[u,d]=i==="custom"&&t?.length?t[Math.floor(s()*t.length)]:l?a(h-1,e):ji(s);o.set([u,d,(s()-.5)*(l?.004:.012)],h*3),n[h]=s()}const r=new st;return r.setAttribute("position",new G(o,3)),r.setAttribute("seed",new G(n,1)),r}function pi(i,t,e){const s=new O({transparent:!0,depthWrite:!1,depthTest:!1,blending:it,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new Q(1,.72,.44)},flare:{value:1},bold:{value:xs(i)?1:0},...e},vertexShader:`attribute float seed;
      uniform float time, dpr, flare, bold;
      varying float vSeed, vLight;
      ${e?`${Ht}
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
      }`}),o=new yt(Vi(i,null,t),s);return o.frustumCulled=!1,o}async function tr(i){const t=await createImageBitmap(i),e=document.createElement("canvas");e.width=e.height=72;const s=e.getContext("2d",{willReadFrequently:!0}),o=68/Math.max(t.width,t.height),n=t.width*o,a=t.height*o;s.drawImage(t,(72-n)/2,(72-a)/2,n,a),t.close();const l=s.getImageData(0,0,72,72).data,r=[];for(let v=0;v<72;v++)for(let M=0;M<72;M++){const g=(v*72+M)*4;l[g+3]>128&&Math.min(l[g],l[g+1],l[g+2])<235&&r.push([M,v])}if(r.length<12){for(let v=0;v<5184;v++)l[v*4+3]>128&&r.push([v%72,Math.floor(v/72)]);if(r.length>n*a*.86)throw new Error("Upload a shape with a visible silhouette.")}if(r.length<12)throw new Error("The shape has too few visible pixels.");const h=r.map(([v])=>v),u=r.map(([,v])=>v),d=Math.min(...h),f=Math.min(...u),c=Math.max(...h),m=Math.max(...u),y=Math.max(c-d,m-f,1)/2;return r.map(([v,M])=>[Math.round((v-(d+c)/2)/y*1e3)/1e3,Math.round(((f+m)/2-M)/y*1e3)/1e3])}function vt(i,t,e){let s=9241;const o=()=>(s=s*1664525+1013904223>>>0)/4294967296,n=new Float32Array(i*t);for(let l=0;l<i;l++)n.set(e(o,l),l*t);const a=new st;return a.setAttribute("position",new G(new Float32Array(i*3),3)),a.setAttribute("seed",new G(n,t)),a}function wt(i,t,e,s){const o=new yt(i,new O({uniforms:t,vertexShader:e,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:it}));return o.frustumCulled=!1,o}const Ui=132e3,fi=6,$a=7.8,Ba=It.map(({x:i,z:t,size:e,footprint:s})=>`vec4(${i.toFixed(3)}, ${t.toFixed(3)}, ${(s-.08).toFixed(3)}, ${(.647*e[1]).toFixed(3)})`).join(", "),Qa=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${It.length}] = vec4[${It.length}](${Ba});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${It.length}; i++) {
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
  }`;function Ra(){const i=wt(vt(Ui,4,(t,e)=>[e%fi,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new Q},uReach:{value:0},uGain:{value:0},uTint:{value:new Q(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${Qa}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${$a.toFixed(1)} + seed.x / ${fi.toFixed(1)});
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
    }`);return i.material.depthTest=!0,i}const Be=6,Ia=4200;function bs(){const i=vt(Ia*Be,4,(t,e)=>{e%Be===0&&(bs.seed=[t(),t(),t(),t()]);const[s,o,n,a]=bs.seed;return[s,o,n,e%Be+a*.5]});return wt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new Q(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${Fi}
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
      float trail = 1. - k / ${Be}.;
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
    }`)}function Ha(i){let e=71312;const s=()=>(e=e*1664525+1013904223>>>0)/4294967296,o=new Float32Array(555),n=new Float32Array(555),a=new Float32Array(555),l=new Float32Array(185);for(let h=0;h<185;h++){const u=Math.min(Me-1,Math.floor(Me*(1-s()**.58))),d=s()<.72,f=d?.86+.2*s():.48+.38*s(),c=ta(u,f,s()*Math.PI*2);o.set(c,h*3),n.set(h%4?[1,.95,.96]:[1,.92,.82],h*3),a.set([s()*32,d?18.6+s()**1.9*20:12+s()**2.2*14,.45+s()*1.8],h*3),l[h]=d?1.07:.96}const r=Pi(a,n,o,i);return r.geometry.attributes.visibility.array.set(l),r.material.depthTest=!1,r.material.uniforms.uFloor.value=.44,r}function Wa(){return wt(vt(2048,3,(t,e)=>[e%4,Math.floor(e/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function Ga(){return wt(vt(100,4,i=>[i(),i(),i(),i()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const Oi=1100;function ja(){const i=vt(Oi,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return wt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function qa(i){const t=vt(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return wt(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new Q(1,.5,.6)},uHigh:{value:new Q(1,.85,.6)},...i},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    ${Ht}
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
    }`)}function Va(){const i=vt(900,4,t=>{const e=t()*1.7-.7,s=t()*6.2832,o=Math.sqrt(1-e*e);return[Math.cos(s)*o,e,Math.sin(s)*o,t()]});return wt(i,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new Q(0,3.5,0)}},`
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
    }`)}const Ua="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Ni=7e3;function Oa(){const i=vt(Ni,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return wt(i,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new Q(1,.5,.6)},uHigh:{value:new Q(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${Ua}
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
    }`)}const Qe=20,mi=12;function Na(i,t){let e=48271;const s=()=>(e=e*1664525+1013904223>>>0)/4294967296,o=[],n=Qe+mi,a=[],l=[],r=2,h=is.length-3,u=(k,w,_,z)=>{const A=Qi(k,w,_,z),S=.78;for(const E of o)if(E.distanceTo(A)<S)return null;return A},d=(k,w,_=s)=>{o.push(k);const z=w?.145+.048*_():.125+.042*_(),A=_()*Math.PI*2,S=(_()-.5)*(w?.35:.28),E=w?t?210:240:t?300:380;a.push({anchor:k,isStar:w,size:z,phase:A,tilt:S,particles:E})};for(let k=0;k<n;k++){const w=k<Qe,_=w?k/Qe:(k-Qe)/mi,z=r+(w?_:(_+.14)%1)*(h-r);let A=null;for(let S=0;S<28&&!A;S++){const E=Math.max(r,Math.min(h,Math.round(z+(s()-.5)*1.6))),B=is[E][2],F=Math.floor((k*1.618034*B+S*.618*B)%B),$=.9+.16*s(),C=.08+.08*s();A=u(E,F,$,C)}A?d(A,w):l.push({isStar:w,tierFloat:z})}for(const{isStar:k,tierFloat:w}of l){const _=Array.from({length:h-r+1},(A,S)=>r+S).sort((A,S)=>Math.abs(A-w)-Math.abs(S-w));let z;for(const A of _){for(let S=0;S<is[A][2]&&!z;S++)z=u(A,S,1,.12);if(z)break}z&&d(z,k,()=>.5)}const f=a.reduce((k,w)=>k+w.particles,0),c=new Float32Array(f*3),m=new Float32Array(f*3),y=new Float32Array(f*4),v=new Float32Array(f);let M=0;for(const k of a)for(let w=0;w<k.particles;w++){const[_,z]=k.isStar?ji(s):qi(w,k.particles,!0);c[M*3]=k.anchor.x,c[M*3+1]=k.anchor.y,c[M*3+2]=k.anchor.z,m[M*3]=_,m[M*3+1]=z,m[M*3+2]=0,y[M*4]=k.size,y[M*4+1]=k.phase,y[M*4+2]=k.tilt,y[M*4+3]=k.isStar?1:0,v[M]=s(),M++}const g=new st;g.setAttribute("position",new G(c,3)),g.setAttribute("localPos",new G(m,3)),g.setAttribute("meta",new G(y,4)),g.setAttribute("seed",new G(v,1));const x=new yt(g,new O({transparent:!0,depthWrite:!1,depthTest:!0,blending:it,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new Q(1,.86,.88)},...i},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      ${Ht}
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
      }`}));return x.frustumCulled=!1,x.renderOrder=1,x}function Za(){const t=vt(2e4,4,(e,s)=>[s/2e4,e(),e(),e()]);return wt(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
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
    }`)}const Lt=4801,Yt=92,gi=.048,yi=10.6;class Xa extends yt{constructor(t,e){const s=new Do(Array.from({length:145},(r,h)=>{const u=h/144,d=2.6-u*4.18*2*Math.PI,f=.16+2.84*(1-.95*u**1.15)**1.18;return new Q(Math.cos(d)*f,-2.99+6.02*u,Math.sin(d)*f)}));s.arcLengthDivisions=1024;const o=Lt+Yt+1,n=new Float32Array(o*3);s.getSpacedPoints(Lt-1).forEach((r,h)=>r.toArray(n,h*3));const a=new Float32Array(o*2);for(let r=0;r<Lt;r++)a[r*2+1]=r/(Lt-1);a[Lt*2]=2;for(let r=1;r<=Yt;r++)a.set([1,r/Yt],(Lt+r)*2);const l=new st;l.setAttribute("position",new G(n,3).setUsage(xe)),l.setAttribute("style",new G(a,2)),super(l,new O({transparent:!0,depthWrite:!1,depthTest:!0,blending:it,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:t?.89:1},...e},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        ${Ht}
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
            * smoothstep(0., .016, uTravel - style.y * ${gi});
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
        }`})),this.frustumCulled=!1,this.curve=s,this.sample=new Q}update(t,e){if(this.visible=e>.01,!this.visible)return;const s=t%yi/yi;this.material.uniforms.uTravel.value=s,this.material.uniforms.uAlpha.value=e;const o=this.geometry.attributes.position;for(let n=0;n<=Yt;n++)this.curve.getPointAt(Math.max(0,s-n/Yt*gi),this.sample).toArray(o.array,(Lt+n)*3);o.clearUpdateRanges(),o.addUpdateRange(Lt*3,(Yt+1)*3),o.needsUpdate=!0}}function Ya(){const i=vt(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return wt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Zi(i,t,e,s){const o=new st;o.setAttribute("position",new G(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const n=new J(o,new O({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:it,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${i.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return n.frustumCulled=!1,n}function Ka(){const i=new ne(15,15).rotateX(-Math.PI/2).translate(0,N-.004,0);return new J(i,new O({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:{value:0},uLow:{value:new Q},uHigh:{value:new Q}},vertexShader:`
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
      }`}))}function Ja(){const i=Zi(3.4,3.7,{uAlpha:{value:0},uLow:{value:new Q},uHigh:{value:new Q}},`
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
    }`);return i.position.y=-.1,i}function tn(){return Zi(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new Q(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}const cs=new Q(1,1,1),en=new Q(1,.82,.77),qe=2300,Xi=3850,Re=qe+Xi+450,sn={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},us=16.62,ds=Math.tan(Math.PI*35/360),vi=.002,on=1.57,ps=.8,{clamp:at,damp:Bt,euclideanModulo:an,lerp:K,smoothstep:U}=zs;class Yi{constructor(t,e,s={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.phone=!!s.phone;const o=ai[s.materialPreset]??ai[ha];if(this.renderer=new vo({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new Ve,this.environment=Sa(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new $o(35,1,.1,75),this.field=new va(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.flight={uWeights:this.field.uniforms.uWeights,uFlightTime:this.field.uniforms.uTime,uFlightWidth:{value:1},uFlightScale:{value:1}},this.fir=new la(this.phone,this.field.uniforms,this.flight,s.still,a=>this.prepare(a)),this.targetWeights=new Q(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new oe,this.world.add(this.display),this.air=Ea(),this.world.add(this.air),this.wakes=Wa(),this.stars=Array.from({length:5},()=>pi("star",350)),this.topper=pi("heart",void 0,this.flight),this.swirl=ja(),this.streaks=qa(this.flight),this.burst=Va(),this.galaxy=Oa(),this.ribbons=Za(),this.ribbons.material.depthTest=!0,this.track=new Xa(this.phone,this.flight),this.ornaments=new fa(o,this.phone),this.boughs=Ha(this.flight),this.motifs=Na(this.flight,this.phone),this.streams=bs(),this.rings=Ra(),this.firework=Ga(),this.flies=Ya(),this.glow=Ja(),this.mirror=Ka(),this.flare=tn(),this.gifts=It.map((a,l)=>new La(o,this.phone,a,l)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(a=>a.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(a=>[a,a.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new se,this.orbitGoal=new se,this.cameraDistance=us,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||(this.phone?24e3:14e4),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new Q,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.prepare(this.world,[this.field.simulation,this.field.glowScene,this.field.spread,this.field.composite]).finally(()=>{this.previous=performance.now(),this.renderer.setAnimationLoop(a=>this.frame(a))})}async prepare(t,e=[]){if(!this.settings.still)try{const s=[t,...e.filter(Boolean)].map(o=>{const n=[];o.traverse(l=>{l.visible||(n.push(l),l.visible=!0)});const a=this.renderer.compileAsync(o,this.camera,o===t||!o.isScene?this.world:o);for(const l of n)l.visible=!1;return a});await Promise.all(s)}catch(s){console.warn("Shader warm-up skipped.",s)}}setTopper(t,e){this.topper.geometry.dispose(),this.topper.geometry=Vi(t,e),this.topper.material.uniforms.bold.value=t==="heart"||t==="snowflake"?1:0,this.topperKind=t}setColors(t,e=!1){for(const[n,a]of[this.low,this.high].entries()){const l=Number.parseInt(t[n].slice(1),16);a.set((l>>16)/255,(l>>8&255)/255,(l&255)/255)}const s=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,o=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(const n of this.gifts)n.setPalette(s,o,this.high);e&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(sn[t])}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(const e of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(s=>s.longLight.material.uniforms)])e.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height;const t=this.phone?on:1;this.camera.zoom=this.frontDesign||this.phone?Math.min(1,this.camera.aspect*1.9/(16/9)*t):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign||this.phone?us:us*Math.max(1,.8/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,e){if(this.state==="cloud"){this.spinVelocity=at(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=at(this.orbitGoal.y+e*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=at(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=at(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(e=>({button:e,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,e){let s;for(const o of this.orbs)o.active&&Math.hypot(t-o.x,e-o.y)<=o.radius+11&&(!s||o.depth<s.depth)&&(s=o);return s?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(t=!0){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();const e=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height))),s=Math.max(.48,Math.round(e*this.dprScale*100)/100),o=this.weights&&this.targetWeights&&this.weights.distanceTo(this.targetWeights)>.01,n=this.renderer.getDrawingBufferSize(this.bufferSize??=new se),a=n.x===Math.floor(this.width*(this.dpr??s))&&n.y===Math.floor(this.height*(this.dpr??s));if(!(!t&&a&&(o||Math.abs(s-this.dpr)<.08))){this.dpr=s,this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.resizeGlow(),this.air.material.uniforms.uDpr.value=this.dpr;for(const l of[...this.stars,this.topper])l.material.uniforms.dpr.value=this.dpr;for(const l of this.fx)l.material.uniforms.uDpr.value=this.dpr}}setLowPower(t){this.lowPower=t,t&&(this.count=Math.min(this.count,15e3),this.dprScale>ps&&(this.dprScale=ps,this.resize(!0)))}resizeGlow(){this.field.resize(this.width,this.height,this.dpr,this.bloomScale)}adapt(t,e){if(this.settings.fixedCount||t<=0||!this.fir.children.length||(this.canopyAt??=e,e-this.canopyAt<1200)||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||e-(this.lastQuality??this.started)<275))return;this.lastQuality=e,this.intervals.sort((l,r)=>l-r);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const o=this.dprScale,n=this.bloomScale,a=Math.min(this.field.gpu?ma:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=e+950):s<17.65&&e>(this.slowUntil||0)&&(this.count=Math.min(this.lowPower?4e4:a,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(this.lowPower?ps:1,this.dprScale+.028)),n!==this.bloomScale&&this.resizeGlow(),o!==this.dprScale&&this.resize(!1)}frame(t){if(document.hidden&&!this.settings.still)return;const e=t-this.previous,s=at(e/1e3,0,.05);this.previous=t,this.paused&&(this.started+=e);const o=this.reduced?12:(t-this.started)/1e3,n=this.showStart===void 0?1/0:t-this.showStart,a=this.reduced?2:at((n-qe)/Xi*1.1,-.07,2);this.adapt(e,t);const l=this.burstAt===void 0?0:U(o-this.burstAt,0,4.2),r=this.showStart!==void 0,h=r?K(.95,1,l):1,u=r?K(K(-.32,.14,at(a,0,1)),0,l):0;this.orbit.x=Bt(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=Bt(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=Bt(this.sweep??0,u,3,s),this.gestureScale=Bt(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const d=-.098,f=N*this.gestureScale-d,c=this.frameDistance*h*this.zoom;this.cameraDistance=Bt(this.cameraDistance,c,r?2.2:7,s);const m=Math.asin(at((f+.46)/this.cameraDistance,-.95,.95)),y=Math.asin(at(f/this.cameraDistance+.1,-.95,.95)),v=Math.max(m,y+this.orbit.y),M=Math.sin(v),g=Math.cos(v),x=this.orbit.x+this.sweep,w=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?wa(Math.sin(x),Math.cos(x)):xa)*this.gestureScale,_=at(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),z=ds/this.camera.zoom;this.clearance=w*g+f*M+(w*M-f*g)/(z*_),this.cameraDistance=Math.max(this.cameraDistance,this.clearance*U(this.weights.x,.12,.97));const A=this.cameraDistance*g;this.camera.position.set(Math.sin(x)*A,d+M*this.cameraDistance,Math.cos(x)*A),this.camera.lookAt(0,d,0),this.camera.updateMatrixWorld();const S=this.reduced?1:1-Math.exp(-4.5*s);this.fir.children.length&&this.weights.lerp(this.targetWeights,S),this.turn=Bt(this.turn,o*.068+this.pointer*.33,3.1,s);const E=this.field.uniforms;E.uBuild.value=a,E.uTime.value=o,E.uTurn.value=this.turn,E.uWide.value=Math.max(1,this.camera.aspect/1.6),this.flight.uFlightWidth.value=this.phone?.82:Math.min(1.5,E.uWide.value),this.flight.uFlightScale.value=this.gestureScale,E.uRim.value=this.phone?.45:1,E.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,o-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1);const B=(.2+this.spinVelocity)*s;this.spin+=B,this.state!=="tree"?(this.giftTurn+=B,this.weights.x<.012&&(this.giftTurn=an(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(x),this.carousel.cos=Math.cos(x),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*z*this.camera.aspect*(this.phone?.74:.76)),E.uLow.value.lerp(this.low,S),E.uHigh.value.lerp(this.high,S),this.air.material.uniforms.uTime.value=o,this.air.material.uniforms.uSnow.value=Bt(this.air.material.uniforms.uSnow.value,this.snow,2,s);const F=U(a,.12,1.19);this.fir.update(F,this.weights.y+this.weights.z),E.uCanopyBlend.value=F,this.updateStars(o,a),this.updateEffects(o,a,F),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(o),this.onFrame?.(t,s,n)}updateStars(t,e){const s=e>-.046&&e<1.15,o=U(e,-.045,.03)*(1-U(e,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=e,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=o;for(const[l,r]of this.stars.entries()){const h=at(e-l*.034,0,1),u=e*Math.PI*6.5+l*Math.PI*.4+.6,d=(2.9*(1-h)**.84+.07)*(1-U(e,1.05,1.14)),f=U(e,-.045,.034);r.visible=s,r.position.set(K((l-2)*.32,Math.cos(u)*d,f),K(-.8,-3.42+6.56*h,f),Math.sin(u)*d*f),r.scale.setScalar(.25+(1-h)*.075),r.rotation.set(r.position.z*-.017,this.orbit.x,t*.6+l*2.1);const c=r.material.uniforms;c.opacity.value=o,c.time.value=t,c.flare.value=.83,c.tint.value.set(1,.85-l*.053,.49+l*.065)}const n=U(e,1.025,1.25);this.topper.visible=n>.001,this.topper.position.set(0,3.44-(1-n)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*n)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;const a=this.topper.material.uniforms;a.time.value=t,a.opacity.value=(this.topperKind==="star"?1.12:1.65)*n,a.flare.value=this.topperKind==="star"?.28:.79,a.tint.value.copy(this.field.uniforms.uHigh.value).lerp(cs,.56),this.frontDesign&&(a.opacity.value*=.3,a.tint.value.lerp(en,.78))}updateEffects(t,e,s){const o=this.weights.x,n=1-U(0,.15,this.weights.y+this.weights.z),a=U(e,1,1.3)*o,l=at(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Oi*l*K(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*K(.33,1,this.snow)));const r=this.swirl.material.uniforms;r.uTime.value=t,r.uAlpha.value=U(e,.15,.9)*K(.22,1,this.snow),r.uFocus.value=this.cameraDistance;const h=this.streaks.material.uniforms;h.uTime.value=t,h.uAlpha.value=U(e,1,1.3),h.uLow.value.copy(this.field.uniforms.uLow.value),h.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&e>=1.07&&this.burstAt===void 0&&(this.burstAt=t);const u=this.burst.material.uniforms,d=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=d>=0&&d<4.5,u.uTime.value=d,u.uClock.value=t,u.uOrigin.value.set(0,3.5,0);const f=this.field.uniforms.uLow.value,c=this.field.uniforms.uHigh.value,m=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&e>-.07&&e<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Ni*l)),m.uBuild.value=e,m.uTime.value=t;const y=this.ribbons.material.uniforms;y.uBuild.value=e,y.uTime.value=t;const v=this.cameraDistance*ds*this.camera.aspect/(this.gestureScale*this.camera.zoom);y.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,v*.89/2.75):1,y.uFine.value=this.phone?.86:1;const M=this.phone?K(.43,.57,U(this.count,24e3,105e3)):.74,g=U(e,1.1,1.19);g>0&&(this.trackStart??=t);const x=this.reduced||this.settings.still?2.2:t-(this.trackStart??t);y.uAlpha.value=U(e,.18,.92)*o*M*(1-g),this.ribbons.visible=y.uAlpha.value>.01,this.track.update(x,g*M),this.ornaments.update(t,this.carousel,this.weights,e,s);const k=this.boughs.material.uniforms;k.uTime.value=t,k.uSpin.value=this.turn,k.uAlpha.value=U(e,1,1.3)*K(.15,.05,1-o),this.boughs.visible=k.uAlpha.value>.01;const w=this.motifs.material.uniforms;w.uTime.value=t,w.uTint.value.copy(c).lerp(cs,.32),w.uAlpha.value=U(e,.38,1.18)*(this.phone?.9:1),this.motifs.visible=w.uAlpha.value>.01,this.streams.visible=!1;const _=this.flies.material.uniforms;_.uTime.value=t,_.uAlpha.value=a*.34,m.uLow.value.copy(f),m.uHigh.value.copy(c);const z=this.glow.material.uniforms;z.uAlpha.value=U(e,.2,1.1)*n*(this.frontDesign?1.2:1),this.glow.visible=z.uAlpha.value>.001,z.uLow.value.copy(f),z.uHigh.value.copy(c),this.glow.quaternion.copy(this.camera.quaternion);const A=this.mirror.material.uniforms;A.uAlpha.value=a*(this.frontDesign?1.2:1),A.uLow.value.copy(f),A.uHigh.value.copy(c),this.mirror.visible=a>.01;const S=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible&&n>.001,S.uAge.value=d,S.uTime.value=t,S.uAlpha.value=n*(this.topperKind==="star"?.82:1),S.uSoft.value=this.topperKind==="star"?1:0,S.uTint.value.copy(c).lerp(cs,.3);for(const $ of this.gifts)$.update(t,this.carousel,this.giftTurn,o,a,this.camera.position,this.gestureScale);const E=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(Ui*(this.phone?.48:.72+.28*l))),E.uTime.value=t,E.uAlpha.value=U(e,-.06,.57)*(.15+.85*o);const B=this.phone?0:U(this.camera.aspect,1.1,2.36);E.uReach.value=2.65*B,E.uGain.value=K(this.phone?.05:.14,.42,B),E.uTint.value.copy(f).lerp(c,this.phone?.81:.68),E.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),E.uGift.value=this.gifts[0].grounded.value;const F=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&e>1.05&&o>.96&&F<1.85,this.firework.visible){const $=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:C,cos:D}=this.carousel,R=$*(this.phone?2.75:5.2);this.firework.position.set(R*D-5.3*C,1.6+$*.55,-5.3*D-R*C),this.firework.material.uniforms.uTime.value=F,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){const e=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const f of this.orbs)f.active=!1,f.button.style.opacity=vi;this.orbsVisible=!1;return}this.orbsVisible=!0;const o=this.weights.y/Math.max(s,.001),n=this.height*this.camera.zoom/(2*ds),{spin:a,sin:l,cos:r,radiusX:h,radiusZ:u}=this.carousel,d=Math.min(1,4/Math.sqrt(e));for(let f=0;f<e;f++){const c=this.orbs[f],m=f*2.39996,[y,v]=Gi((f+.53)/e),M=a+f*Math.PI*2/e+.38,g=Math.sin(M),x=Math.cos(M),k=g*h,w=x*u,_=(f%3-1)*.5+Math.sin(t*.7+m)*.13,z=K(w*r-k*l,1.5+Math.cos(m+t*.42)*.33,o),A=K(k*r+w*l,y*.91,o),S=K(_,v*.9+.13,o);this.photoPosition.set(A*s,S*s,z).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const E=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const B=at(n*.48*this.gestureScale/E*d,13,this.phone?46:76);c.x=(this.photoPosition.x*.5+.5)*this.width,c.y=(-this.photoPosition.y*.5+.5)*this.height,c.radius=B,c.depth=this.photoPosition.z,c.active=s>.62&&this.state!=="tree";const F=B/45*(.28+s*.72),$=U(s,.14,.72)*K(.58+.42*U(x,-1,.78),1,o),C=g*-25*(1-o);c.button.style.transform=`translate3d(${c.x-45}px,${c.y-45}px,0) perspective(450px) rotateY(${C}deg) scale(${F})`,c.button.style.opacity=Math.max(vi,$).toFixed(3),c.button.style.zIndex=Math.round((1-c.depth)*1e4)}}}async function nn(i){const t=document.createElement("canvas"),e=new Yi({clientWidth:1160,clientHeight:760},t,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{e.setColors(i.colors,!0),e.setTopper(i.topper,i.shape),e.setBackground(i.background);const s=e.fir.children;if(!s.some(n=>n.geometry.instanceCount>0))throw new Error("Fir needles are not mounted.");const o=new Set(s);for(const n of s)n.onAfterRender=()=>o.delete(n);if(e.frame(e.started+1e3),o.size||e.renderer.getContext().isContextLost())throw new Error("Incomplete fir draw.");return await new Promise(n=>t.toBlob(n,"image/png"))}finally{e.environment.dispose(),e.renderer.dispose(),e.renderer.forceContextLoss()}}class rn extends Error{}async function er(i){try{const t=await nn(i);return await Pa(t),t}catch(t){throw new rn("Could not capture the complete poster tree.",{cause:t})}}const ln="http://www.w3.org/2000/svg",Ki=/[，。！？；、：,.!?;:—…]/u,Z=/\p{Script=Han}/u,hn=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),cn=new Intl.Segmenter("zh",{granularity:"word"}),Tt=i=>Array.from(hn.segment(i),({segment:t})=>t),gt=document.createElement("canvas").getContext("2d"),re='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',As=.3,ve=/^[，。、！？；：…）》」』】,.!?;:]+$/u,un=/^[（《「『【]+$/u,Ji=/\p{Script=Latin}/u,Rt=document.createElement("canvas");Rt.width=256;Rt.height=256;const St=Rt.getContext("2d",{willReadFrequently:!0}),Ie=new Map;let wi=-1;function At(i,t){if(!i||!i.trim()||!St||t<=0)return null;const e=document.fonts?[...document.fonts].filter(g=>g.status==="loaded").length:0;e!==wi&&(Ie.clear(),wi=e);const s=Math.round(t),o=`${i}@${s}`;if(Ie.has(o))return Ie.get(o);const n=Math.max(24,Math.ceil(s*.8)),a=Math.ceil(s*2.4+n*2),l=Math.ceil(s*2.8+n*2);Rt.width<a&&(Rt.width=a),Rt.height<l&&(Rt.height=l);const r=n,h=Math.ceil(n+s*1.55);St.clearRect(0,0,a,l),St.font=`${s}px ${re}`,St.fillStyle="#fff",St.textBaseline="alphabetic",St.fillText(i,r,h);const u=St.measureText(i).width,d=St.getImageData(0,0,a,l).data;let f=a,c=-1,m=l,y=-1;for(let g=0;g<l;g++){const x=g*a*4;for(let k=0;k<a;k++)d[x+k*4+3]>20&&(k<f&&(f=k),k>c&&(c=k),g<m&&(m=g),g>y&&(y=g))}const v=t/s,M=c>=f?{width:u*v,left:(f-r)*v,right:(c-r)*v,top:(m-h)*v,bottom:(y-h)*v,center:((m+y)*.5-h)*v,height:(y-m)*v}:null;return Ie.set(o,M),M}const dn={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},pn={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function nt(i,t={},e){const s=document.createElementNS(ln,i);for(const[o,n]of Object.entries(t))s.setAttribute(o,n);return e!==void 0&&(s.textContent=e),s}function fn(i){const t=[];let e="";for(const{segment:s}of cn.segment(i))un.test(s)?e+=s:ve.test(s)&&t.length?t[t.length-1]+=s:(t.push(e+s),e="");return e&&t.push(e),t}const mn=i=>i.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function fs(i,t,e,s,o,n=!1){gt.font=`${e}px ${re}`;const a=r=>{const h=Array.from(r),u=o?h.slice(0,-1).filter(d=>Z.test(d)).length*e*As:0;return gt.measureText(r).width+s*h.length-u},l=[];for(const r of i.split(`
`)){let h="";const u=d=>{for(const f of d){h&&a(h+f)>t&&f.trim()&&(l.push(h.trimEnd()),h="");for(const c of a(f)>t?Tt(f):[f])h&&a(h+c)>t&&(l.push(h.trimEnd()),h=""),(h||c.trim())&&(h+=c)}};if(!o)u(r.match(/\s+|\S+/gu)??[]);else for(const d of mn(r))if(a(h+d)<=t)h+=d;else if(a(d)<=t)l.push(h.trimEnd()),h=d;else if(n)u(fn(d));else{h.trim()&&l.push(h.trimEnd());const f=to(d,t,e,s,o,!0);l.push(...f.slice(0,-1)),h=f.at(-1)??""}l.push(h.trimEnd())}return l}function to(i,t,e,s,o,n=!1){const a=fs(i,t,e,s,o,n),l=a.at(-1)??"",r=Tt(l).length<=3||l.length<(a[0]?.length??0)*.4;if(a.length<2||!r)return a;let h=t*.45,u=t;for(let d=0;d<14;d++){const f=(h+u)/2;fs(i,f,e,s,o,n).length>a.length?h=f:u=f}return fs(i,u,e,s,o,n)}const gn=(i,t,e,s,o)=>i.split(`
`).flatMap(n=>to(n,t,e,s,o));function yn(i,t){const e=Tt(i.trimStart())[0];return e?(gt.font=`${t}px ${re}`,gt.measureText(e).actualBoundingBoxLeft):0}function vn(i,t){let e=!1;return Tt(i).flatMap(s=>{const o=e?-t*As:0;return e=Z.test(s),[o,...Array(s.length-1).fill(0)]}).join(" ")}function eo(i,t,e,s){i.textContent="";const o=Tt(t).map((g,x,k)=>{const w=x>0?k[x-1]:"";return g===","&&Z.test(w)?"，":g}),n=o.some(g=>Ji.test(g)),a=n?At("ear",e)??At("ar",e)??At("a",e):null,l=At("柯",s),r=n&&a?a.bottom:l?.bottom??-s*.03,h=[];let u=0;const d=(g,x)=>Z.test(g)?s:x>=0&&Z.test(o[x])&&ve.test(g)?g==="，"?s*1.48:s*1.15:e,f=(g,x)=>{if(g<0||x>=o.length)return 0;const k=o[g],w=o[x];if(!k||!w||!k.trim()||!w.trim())return 0;const _=Z.test(k),z=Z.test(w),A=d(k,g-1),S=d(w,g),E=At(k,A),B=At(w,S);gt.font=`${e}px ${re}`;const F=gt.measureText(" ").width,$=E?E.right-E.width:0,C=B?B.left:0,D=F-$+C,R=!_&&!z?e*.23:e*.2;return Math.max(0,R-D)};let c=null;const m=()=>{c=null};let y=-1,v=!1,M=e;for(let g=0;g<o.length;g++){const x=o[g],k=/^\s+$/u.test(x),w=Z.test(x),_=v&&ve.test(x);if(k){m();let z=g+1;for(;z<o.length&&/^\s+$/u.test(o[z]);)z++;const A=f(y,z),S={"font-size":e};A>.2&&(S.dx=A.toFixed(2)),u!==0&&(S.dy=(-u).toFixed(2),u=0),i.append(nt("tspan",S,x)),h.push(0),v=!1,M=e;continue}if(w||_){m();const z=_&&x==="，"?s*1.48:_?s*1.15:s,A=At(x,z);let S=0;A&&(w&&A.height<s*.26?S=r-s*.3-A.center:S=r-A.bottom,S=Math.max(-s*.2,Math.min(s*.34,S)));let E=0;if(y>=0&&(v||ve.test(o[y]))){const $=At(o[y],M);if($&&A){const C=$.width-$.right,D=ve.test(o[y]);E=(_?s*.06:D?s*.24:s*.1)-C-A.left}else E=-s*(_?.24:As)}else y>=0&&!/^\s+$/u.test(o[g-1])&&(E=s*.06);const B=S-u;u=S;const F={"font-size":z.toFixed(2),"letter-spacing":0};Math.abs(E)>.15&&(F.dx=E.toFixed(2)),Math.abs(B)>.15&&(F.dy=B.toFixed(2)),i.append(nt("tspan",F,x)),h.push(S),y=g,v=w,M=z;continue}if(!c){const z={"font-size":e};u!==0&&(z.dy=(-u).toFixed(2),u=0),c=nt("tspan",z,""),i.append(c)}c.textContent+=x,h.push(0),y=g,v=!1,M=e}return{glyphs:o,shifts:h}}function wn(i,t,e){i.replaceChildren();const s=(t??"").trim();if(!s)return;const o=Z.test(s)&&Ji.test(s),n=Z.test(s)&&!o,a=n?28:30,l=nt("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),r=nt("text",{x:0,y:0,"font-family":re,"font-size":a,class:"ink-caption-text","xml:space":"preserve"});l.append(r),i.append(l);const h=n?a:Math.round(a*.94);eo(r,s,a,h);const u=r.getBBox(),d=Math.max(4,Math.ceil(a*.16)),f=Math.max(4,Math.ceil(a*.14)),c=Math.max(10,u.width+d*2),m=Math.max(10,u.height+f*2);l.setAttribute("viewBox",`${(u.x-d).toFixed(1)} ${(u.y-f).toFixed(1)} ${c.toFixed(1)} ${m.toFixed(1)}`);const y=e?Math.min(1,e/c):1;l.setAttribute("width",(c*y).toFixed(1)),l.setAttribute("height",(m*y).toFixed(1))}function xn(i,t){const e=t?.[i];if(e)return e.map(n=>n.map(([a,l],r)=>`${r?"L":"M"}${(a/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=i.normalize("NFD")[0],o=pn[s]||dn[s?.toLowerCase()];return o?o.split(" M").map((n,a)=>a?`M${n}`:n):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const xi=i=>Ki.test(i)?255:Z.test(i)?155:/^\s+$/u.test(i)?32:71;let bn=0;class Mn{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++bn,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,e){this.content=t,this.medians=e,this.accessible.textContent=t.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(t=!1){const e=this.viewport.clientWidth-3;if(!this.content||e<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&e===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=e,this.lines=[],this.container.replaceChildren(),this.current=null;const s=nt("svg",{width:e,"aria-hidden":"true"}),o=nt("defs");s.append(o);const n=nt("g");s.append(n),this.container.append(s);const a=(u,d,f)=>{const c=d==="title",m=Z.test(u)&&/\p{Script=Latin}/u.test(u),y=Z.test(u)&&!m,v=re,M=0;let g=Math.min(y?39:40,e*(y?.105:.14))+(d==="from"?2:0);if(c){gt.font=`66px ${v}`;const z=gt.measureText(u);g=66*Math.min(1,(e-22)/(Math.max(z.width,z.actualBoundingBoxRight)+66*M*u.length))}g*=f;const x=c?g*M:y?g*.02:0,k=Math.round(g*(c?1.24:y?1.32:1.25));let w=Math.min(39,e*.105)*f;if(d==="to"&&m){gt.font=`${g}px ${v}`;const _=gt.measureText(u.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,z=Tt(u).filter(S=>Z.test(S)).length,A=_+z*w*.92+g*.6;if(A>e-16){const S=Math.max(.68,(e-16)/A);g*=S,w*=S}}return{title:c,family:v,size:g,height:k,spacing:x,chinese:y,mixed:m,hanSize:w,lines:c||d==="to"&&m?[u]:gn(u,e-16,g,x,y)}};let l=1;for(;l>.5;l*=.94){let u=8;for(const{text:d,role:f}of this.content){if(!d)continue;const{title:c,height:m,lines:y}=a(d,f,l);f==="from"&&(u+=11*l);for(const v of y)u+=v?m:m*.65;c&&(u+=7*l),f==="to"&&(u+=6*l)}if(u<=this.viewportHeight)break}let r=0,h=0;for(const{text:u,role:d}of this.content){if(!u)continue;const{title:f,family:c,size:m,height:y,spacing:v,chinese:M,mixed:g,hanSize:x,lines:k}=a(u,d,l);d==="from"&&(r+=11*l);for(const w of k){if(!w){r+=y*.65,h+=225;continue}const _=`ink-${this.id}-${this.lines.length}`,z=nt("mask",{id:_,x:0,y:r-5,width:e,height:y+15,maskUnits:"userSpaceOnUse"}),A=nt("rect",{x:0,y:r-5,width:0,height:y+15,fill:"white"}),S=nt("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});z.append(A,S),o.append(z);const E=r+m*.9,B=d==="to"||g,F=nt("text",{x:8+yn(w,g&&Z.test(Tt(w)[0])?x:m),y:E,"font-family":c,"font-size":m,"letter-spacing":v,class:`ink-${d}`,mask:`url(#${_})`,"xml:space":"preserve"},w);let $;B?{shifts:$}=eo(F,w,m,g?x:m):M&&F.setAttribute("dx",vn(w,m)),n.append(F);const C=[];let D=0;const R=Tt(w);for(let L=0;L<R.length;L++){const I=R[L],j=F.getNumberOfChars(),V=F.getStartPositionOfChar(Math.min(D,j-1))?.x??8,W=F.getEndPositionOfChar(Math.min(D+I.length-1,j-1))?.x??V+m*.55,q=g&&Z.test(I)?x:m;C.push({glyph:I,offset:D,start:V,end:W,size:q,shift:$?$[L]??0:0,from:h,duration:xi(I)}),h+=xi(I),D+=I.length}this.lines.push({label:F,completed:A,animated:S,letters:C,y:r,size:m,baseline:E,height:y,end:h,visible:-1,mask:_}),r+=y,h+=140}f&&(r+=7*l),d==="to"&&(r+=6*l)}s.setAttribute("height",Math.max(18,r+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=h,this.setElapsed(this.elapsed)}prepareGlyph(t,e){if(t.animated.replaceChildren(),this.current=e,this.paths=[],this.length=0,!e.glyph.trim())return;const s=Z.test(e.glyph),o=Math.max(3,e.end-e.start),n=e.size??t.size,a=e.start-(s?0:n*.1),l=o+(s?0:n*.24),r=t.baseline+(e.shift??0)-n*(s?.88:.74),h=n*(s?1:.8);this.strokeBox={x:a,top:r,width:l,height:h};let u=xn(e.glyph,this.medians);Ki.test(e.glyph)&&(u=["M.27 .71Q.68 .68 .64 .94"]);for(const d of u){const f=nt("path",{d,transform:`translate(${a} ${r}) scale(${l} ${h})`,"stroke-width":s?.22:.31,visibility:"hidden"});t.animated.append(f);const c=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${c} ${c+.02}`),this.paths.push({path:f,length:c}),this.length+=c}}setElapsed(t){this.elapsed=t;let e;for(const c of this.lines){if(t>=c.end){c.visible!==c.letters.length&&(c.completed.setAttribute("width",this.width),c.animated.replaceChildren(),c.visible=c.letters.length,c.label.removeAttribute("mask"),c.label.removeAttribute("visibility"));continue}const m=c.letters.findIndex(g=>t<g.from+g.duration),y=c.letters[m];if(!y)continue;const v=t>=y.from?m:-1,M=v>=0||m>0;M!==c.label.hasAttribute("mask")&&(M?(c.label.setAttribute("mask",`url(#${c.mask})`),c.label.removeAttribute("visibility")):(c.label.removeAttribute("mask"),c.label.setAttribute("visibility","hidden"))),v!==c.visible&&(c.completed.setAttribute("width",v>0?y.start+c.size*.035:0),c.animated.replaceChildren(),c.visible=v),v>=0&&!e&&(e={line:c,letter:y})}if(!e)return;const{line:s,letter:o}=e;this.current!==o&&this.prepareGlyph(s,o);let n=this.length*Math.min(1,(t-o.from)/o.duration*1.08),a;for(const{path:c,length:m}of this.paths)c.setAttribute("visibility",n>.001?"visible":"hidden"),c.setAttribute("stroke-dashoffset",Math.max(0,m-n)),n>0&&(a={path:c,distance:Math.min(m,n)}),n-=m;if(!a)return;const l=a.path.getPointAtLength(a.distance),{x:r,top:h,width:u,height:d}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:r+l.x*u,y:h+l.y*d};const f=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function sr(i){const{medians:t}=await new Response(i.stream().pipeThrough(new DecompressionStream("gzip"))).json();return t}function ir(i,t){return Object.fromEntries([...new Set(t.join(""))].filter(e=>Object.hasOwn(i,e)).map(e=>[e,i[e]]))}function bi(i){try{const t=i?.renderer.getContext(),e=t?.getExtension("WEBGL_debug_renderer_info");return t?.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)||"unavailable"}catch{return"unavailable"}}function Mi(){return{since:performance.now(),captured:0,busy:0,polled:0,frames:0,stale:0,hands:0,handFrames:0,ms:0,latency:0,poses:new Map,events:new Set}}function kn(i,t){let e,s,o,n;new URLSearchParams(location.search).get("debug")==="1"&&(e=document.createElement("div"),e.id="gesture-debug",e.textContent=`Camera off · secure ${window.isSecureContext} · getUserMedia ${!!navigator.mediaDevices?.getUserMedia}
${navigator.userAgent}`,i.append(e));function a(l){const{scene:r,mode:h}=t(),{video:u,backend:d,pending:f,recovery:c}=n,m=o,y=Math.max(.001,(performance.now()-m.since)/1e3),v=z=>+(z/y).toFixed(1),[M,g]=[...m.poses].sort((z,A)=>A[1].count-z[1].count)[0]||["–",{count:0,score:0}],x={state:l,backend:d,recovery:c,pending:f,mode:h,scene:r?.state||"unavailable",weights:r?.weights.toArray().map(z=>+z.toFixed(2)),captureFps:v(m.captured),fps:v(m.frames),busy:m.busy,polled:m.polled,stale:m.stale,inferMs:Math.round(m.ms/(m.frames||1)),latencyMs:Math.round(m.latency/(m.frames||1)),hands:m.hands,handFrames:m.handFrames,frames:m.frames,top:M,topCount:g.count,score:+(g.score/(g.count||1)).toFixed(2),events:[...m.events]},k=window.everlightGestureStats;k.last=x;const w=k.environment;w.renderer==="unavailable"&&(w.renderer=bi(r));const _=[`${l} · ${d} · SIMD ${w.simd}${c?" · retry "+c:""}`,`video ${u.videoWidth}×${u.videoHeight} t=${u.currentTime.toFixed(1)} ready=${u.readyState} ${u.paused?"paused":""}`,`capture ${x.captureFps} fps (poll ${x.polled}, busy ${x.busy}) · infer ${x.fps} fps ${f?"pending":""}`,`infer ${x.inferMs} ms · latency ${x.latencyMs} ms · stale ${x.stale}`,`hands ${m.hands} · seen ${m.handFrames}/${m.frames} · ${M} ×${x.topCount} score ${x.score}`,`events [${x.events.join(" ")}] · ${h} · scene ${x.scene} [${x.weights||""}]`,`WebGL ${w.renderer}`,`UA ${w.userAgent}`];e&&(e.textContent=_.join(`
`)),window.everlightLog?.("gestures: "+_.join(" | ")),o=Mi()}return{start(l,r){!e&&!window.everlightLog||(n=l,o=Mi(),window.everlightGestureStats={environment:{simd:r,renderer:bi(t().scene),userAgent:navigator.userAgent}},l.onCapture=(h,u)=>{o.captured++,h&&o.busy++,u||o.polled++},l.onStats=({hands:h,ms:u,latency:d,stale:f})=>{o.frames++,o.ms+=u,o.latency+=d,f&&o.stale++,o.hands=h.length,h.length&&o.handFrames++;const c=h.length===1&&Si(h[0]),m=c?.pose??(h.length===2?"two-hands":h.length?"none":"no-hand"),y=o.poses.get(m)||{count:0,score:0};y.count++,y.score+=c?.score??0,o.poses.set(m,y)},a("starting"),s=setInterval(()=>a(i.dataset.camera),1e3))},event(l){o?.events.add(l)},stop(l){clearInterval(s),n&&a(l),n=o=void 0}}}const zn={zh:"手势说明",en:"Gesture guide"},_n={zh:"手势说明",en:"Gesture guide"},Cn={zh:"关闭",en:"Close"},Ln={en:"Turn on the camera with the hand button below the tree. Hold each pose still for about 0.3 seconds.",zh:"点树下的手形按钮开启摄像头。摆好手势，停留约 0.3 秒。"},Sn=[{id:1,frames:["gesture-1-a.svg","gesture-1-b.svg"],title:{zh:"炸开",en:"Burst"},desc:{zh:"张开手掌，圣诞树散开。选中照片时，张掌打开照片。",en:"Hold an open palm to scatter the tree or open a highlighted photo."}},{id:2,frames:["gesture-2-a.svg","gesture-2-b.svg"],title:{zh:"合拢成树",en:"Gather"},desc:{zh:"握拳聚拢成树。查看大图时，只有握拳生效，用来关闭照片。",en:"Make a fist to gather the tree. In an open photo, only a fist works and closes it."}},{id:3,frames:["gesture-3-a.svg","gesture-3-b.svg"],title:{zh:"爱心",en:"Heart"},desc:{zh:"伸出食指和中指，比 V 变成爱心。",en:"Hold up two fingers in a V to form a heart."}},{id:4,frames:["gesture-4-a.svg","gesture-4-b.svg"],title:{zh:"选中照片",en:"Pick a photo"},desc:{zh:"散开后如有照片，伸出食指指向一张，停到高亮后张掌。",en:"After a burst, point at a photo with one index finger until it lights up, then open your palm."}},{id:5,frames:["gesture-5-a.svg","gesture-5-b.svg"],title:{zh:"旋转",en:"Rotate"},desc:{zh:"单手移动可旋转和俯仰。散开后左右移动转动相册，伸食指时只选照片。",en:"Move one hand to turn or tilt. After a burst, move sideways to spin the carousel. Pointing selects instead."}},{id:6,frames:["gesture-6-a.svg","gesture-6-b.svg"],title:{zh:"放大、缩小",en:"Zoom"},desc:{zh:"双手拉开放大，靠拢缩小。",en:"Move both hands apart to enlarge, together to shrink."}}],An={en:"Camera unavailable here. Open the link in Safari or Chrome, or use touch controls.",zh:"当前浏览器无法使用摄像头，请用 Safari 或 Chrome 打开链接，也可继续触摸操作。"},Tn={en:"For camera gestures, open the extracted gift with Everlight.app or Everlight.exe.",zh:"要使用摄像头手势，请先完整解压，再打开 Everlight.app 或 Everlight.exe。"},me={title:zn,buttonLabel:_n,closeLabel:Cn,hint:Ln,gestures:Sn,unavailable:An,file:Tn},En={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',mute:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12 0 5 6m0-6-5 6"/>'};function ut(i){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${En[i]}</svg>`}const Fn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Pn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Dn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,$n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Bn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Qn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Rn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,In=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Hn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Wn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,Gn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,jn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`,qn=[[Fn,Pn],[Dn,$n],[Bn,Qn],[Rn,In],[Hn,Wn],[Gn,jn]];function Vn(i,t,e){const s=i.querySelector("#gesture-help"),o=document.createElement("dialog");o.id="gesture-guide",o.setAttribute("aria-labelledby","guide-title"),i.append(o);let n;function a(r){n=r,s.title=me.buttonLabel[r],s.setAttribute("aria-label",s.title),o.open&&l(r)}function l(r){o.lang=r==="zh"?"zh-CN":"en",o.innerHTML=`
      <div class="guide-inner">
        <header>
          <h2 id="guide-title">${me.title[r]}</h2>
          <button type="button" id="guide-language">${r==="zh"?"English":"中文"}</button>
          <button type="button" autofocus id="guide-close" aria-label="${me.closeLabel[r]}">${ut("close")}</button>
        </header>
        <div class="guide-body" tabindex="0">
          <p>${me[t][r]}</p>
          <ul>${me.gestures.map(({title:h,desc:u},d)=>`<li>
            <div aria-hidden="true" class="guide-frames">${qn[d].join("")}</div>
            <div><strong>${h[r]}</strong><p>${u[r]}</p></div>
          </li>`).join("")}</ul>
        </div>
      </div>`,o.querySelector("#guide-language").onclick=()=>{l(r==="zh"?"en":"zh"),o.querySelector("#guide-language").focus()},o.querySelector("#guide-close").onclick=()=>o.close()}return s.addEventListener("click",()=>{e(),l(n),o.showModal()}),o.addEventListener("click",r=>{r.target===o&&o.close()}),o.addEventListener("close",()=>{o.replaceChildren(),s.focus({preventScroll:!0})}),{dialog:o,translate:a}}const ki=780,Un=2200,so={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function ms(i){return i.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function tt(i,t,e=i){return`<button class="round-action" type="button" id="${i}" data-label="${e}">${ut(t)}</button>`}function On(i,t=!1){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${ut("sparkle")}<span>Everlight</span>
        <button type="button" id="gesture-help" aria-haspopup="dialog" aria-controls="gesture-guide">${ut("hand")}</button>
      </div>
      <div class="gift-header-actions">
        ${i?'<button type="button" id="leave-preview" data-text="back" hidden></button>':""}
        <button type="button" id="skip-show" data-text="skip" hidden></button>
      </div>
    </header>
    <main class="gift-layout">
      ${i?'<aside id="studio-slot" class="studio-slot"></aside>':""}
      <section class="gift-stage" id="gift-stage" aria-label="Everlight">
        <canvas id="gift-world" aria-hidden="true"></canvas>
        <div id="gift-orbs" class="gift-orbs" inert></div>
        <div class="gesture-cursor" id="gesture-cursor" hidden aria-hidden="true"></div>
        <p id="stage-error" data-text="webgl" role="status" hidden></p>
        <div class="gesture-preview" id="gesture-preview" hidden>
          <video autoplay muted playsinline id="gesture-video" aria-hidden="true"></video>
          <span id="gesture-status" role="status"></span>
          ${tt("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          ${i?`<div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${ut("sparkle")}
              <select id="gift-palette" data-label="color">${ms([...Object.keys(be),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${ut("moon")}
              <select id="gift-background" data-label="background">${ms([...Object.keys(Cs),"custom"])}</select>
            </label>
            <label data-label="music">${ut("volume")}
              <select id="gift-track" data-label="music">${ms([...Object.keys(_s),"custom"])}</select>
            </label>
            <label data-label="ink">${ut("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Kt).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${ut("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(so).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>`:""}
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${i?tt("dock-toggle","sliders","settings"):""}
            ${t?tt("motion-toggle","pause","motionPause"):""}
            ${tt("play-audio","play","play")}
            ${tt("gesture-toggle","hand","camera")}
            ${tt("meteor-toggle","meteor","meteor")}
            ${tt("letter-toggle","email","edition")}
            ${tt("shape-heart","heart","heart")}
            ${tt("shape-burst","burst","burst")}
            ${tt("view-reset","refresh","reset")}
            ${tt("replay-show","replay","replay")}
          </div>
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
      <div class="credit-ornament" aria-hidden="true">${ut("sparkle")}</div>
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
      <figure><img id="memory-image" alt="" /></figure>
      <div id="memory-caption" class="memory-caption" hidden></div>
      <div class="memory-controls">
        ${tt("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${tt("memory-next","right","next")}
        ${tt("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function or(i,t,e,s={}){const o=mo(),n=!!s.creator&&!o;i.classList.add("everlight"),i.dataset.device=o&&!n?"phone":"desktop",o&&(i.dataset.card="hidden"),i.dataset.view=n?"studio":"gift",i.dataset.phase=n?"complete":"credit",i.innerHTML=On(n,o&&!n);const a=p=>i.querySelector(`#${p}`),l=a("gift-stage"),r=matchMedia("(hover: hover)"),h=i.querySelector(".gift-backdrop"),u=new Mn(a("gift-letter")),d=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,f=a("memory-dialog"),c=a("gesture-dialog");e.offline&&location.protocol==="file:"&&(c.querySelector('[data-text="cameraFile"]').hidden=!1,c.querySelector('[data-text="cameraNote"]').hidden=!0,c.querySelector('[data-text="cameraPoses"]').hidden=!0,a("start-camera").hidden=!0);const m=o&&!n,y=m&&window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&location.protocol!=="file:",v=m&&/MicroMessenger/i.test(navigator.userAgent),M=location.protocol==="file:"?"file":m&&!y?"unavailable":"hint",g=Vn(i,M,()=>jt.lose());v&&x();function x(p=!1){const b="everlight-wechat-stay";try{if(!p&&sessionStorage.getItem(b))return}catch{}const T=/iPhone|iPad|iPod/i.test(navigator.userAgent),P=document.createElement("div");P.className="wechat-guide",P.setAttribute("role","dialog"),P.setAttribute("aria-modal","true"),P.innerHTML=`<svg class="wechat-arrow" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M18 108C40 70 66 44 104 18" /><path d="M76 14l30 3-6 29" /></svg>
      <p data-text="${T?"wechatIos":"wechatAndroid"}"></p>
      <button type="button" data-text="wechatStay"></button>`,p&&P.querySelectorAll("[data-text]").forEach(H=>{H.textContent=rt(H.dataset.text)}),i.append(P),P.querySelector("button").addEventListener("click",()=>{try{sessionStorage.setItem(b,"1")}catch{}P.remove()})}const k=a("gift-orbs"),w=a("gift-audio"),_=a("dock-settings"),z=a("swipe-hint"),A=matchMedia("(prefers-reduced-motion: reduce)").matches,S=a("meteor-toggle"),E=i.querySelector(".shooting-star");let B=!A,F,$,C=es(t),D={...s.custom},R=s.medians,L,I,j,V,W="tree",q=[];const Wt=new Map;let ot=-1,dt=null,Ts=0,Es=0,Fs=0,Ps,Ue=0;const rt=p=>p==="topper"?C.language==="zh"?"树顶装饰":"Tree topper":He(C.language,p),_t=()=>i.dataset.view!=="studio"&&!d&&C.palette==="rose"&&C.background==="night"&&C.topper==="star"&&C.colors.every((p,b)=>p.toLowerCase()===be.rose[b]);function io(){Ue=performance.now()+Un,i.dataset.chrome="shown"}function oo(p){const b=_t();i.toggleAttribute("data-front-design",b),L&&L.setFrontDesign(b);const T=document.activeElement,H=!b||o||W!=="tree"||V!=="complete"||p<Ue||_&&!_.hidden||f.open||c.open||g.dialog.open||I||i.dataset.card==="shown"||i.contains(T)&&T.matches(":focus-visible")||r.matches&&i.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";i.dataset.chrome!==H&&(i.dataset.chrome=H)}for(const p of["pointermove","pointerdown","keydown","focusin"])i.addEventListener(p,io,{capture:!0,passive:!0});function ke(p,b){const T=rt(b);p.dataset.label=b,p.setAttribute("aria-label",T),p.closest(".dock-actions")?p.dataset.tooltip=T:p.tagName!=="LABEL"&&(p.title=T)}function Ds(){clearTimeout(F),$?.cancel()}function le(){Ds(),S.setAttribute("aria-pressed",String(B)),!(!B||document.hidden)&&(F=setTimeout(()=>{le();const p=14+Math.random()*42,b=Math.random()<.5?p:180-p,T=22+Math.random()*20,P=Math.cos(b*Math.PI/180)*T,H=Math.sin(b*Math.PI/180)*T,X=b+180;E.style.left=`${8+Math.random()*84}%`,E.style.top=`${4+Math.random()*42}%`,E.style.width=`${70+Math.random()*150}px`,$=E.animate([{transform:`translate3d(0, 0, 0) rotate(${X}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${P}vw, ${H}vw, 0) rotate(${X}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}S.addEventListener("click",()=>{B=!B,le()}),document.addEventListener("visibilitychange",le),window.addEventListener("pagehide",Ds),window.addEventListener("pageshow",le),le();function $s(){document.documentElement.lang=C.language==="zh"?"zh-CN":"en",i.querySelectorAll("[data-text]").forEach(b=>{b.textContent=rt(b.dataset.text)}),i.querySelectorAll("[data-label]").forEach(b=>ke(b,b.dataset.label));for(const b of k.children)b.setAttribute("aria-label",Te(Number(b.dataset.index)));const p={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};if(n){for(const b of a("gift-ink").options)p[b.value]&&(b.textContent=rt(p[b.value]));for(const b of a("gift-topper").options)b.textContent=so[b.value][C.language==="zh"?1:0]}o&&(a("credit-open").textContent=rt("tapGift")),Xe(),g.translate(C.language),n||(document.title=C.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let he;function ze(){u.update(Zo(C),R),V==="awaiting-letter"?u.start():j===void 0&&u.finish()}async function Oe(p){const b=++Ts,T=await(p==="custom"?D.background:e.url(Cs[p]));b===Ts&&(i.dataset.background=p,T&&h.style.setProperty("--scenery",`url("${T}")`),L?.setBackground(p))}async function _e(p,b=!1){const T=++Fs,P=await(p==="custom"?D.music:e.url(_s[p]));if(!(T!==Fs||!P)){if(w.getAttribute("src")!==P&&(w.src=P),!b)return!1;try{return await w.play(),!0}catch(H){return H.name!=="NotAllowedError"&&Gt("muteError"),!1}}}let Ne;async function Ce(){cancelAnimationFrame(Ne),w.volume=0;const p=await _e(C.track,!0),b=performance.now(),T=P=>{w.volume=Math.max(0,Math.min(1,(P-b)/2e3)),w.volume<1&&(Ne=requestAnimationFrame(T))};return p?Ne=requestAnimationFrame(T):w.volume=1,p}let Ze=!1,ce;async function Bs(){if(ce?.(),_t()){ue();const b=new AbortController;if(ce=()=>b.abort(),await Ce()||b.signal.aborted)return;const T=P=>{P.target.closest?.("#play-audio, #gesture-help, #gesture-guide")||["Tab","Shift","Control","Alt","Meta"].includes(P.key)||(b.abort(),Ce())};for(const P of["pointerdown","keydown"])window.addEventListener(P,T,{capture:!0,signal:b.signal});return}if(await Ce()||A){if(n&&i.dataset.view!=="preview")return;ue();return}if(n&&i.dataset.view!=="preview")return;ue(),Ze=!0,i.dataset.gate="waiting",a("credit-open").hidden=!1;const p=b=>{b.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(b.key)||(ce(),Ce(),ue())};ce=()=>{window.removeEventListener("pointerdown",p,!0),window.removeEventListener("keydown",p,!0),Ze=!1,delete i.dataset.gate,a("credit-open").hidden=!0},window.addEventListener("pointerdown",p,!0),window.addEventListener("keydown",p,!0)}function Gt(p){const b=a("input-status");b.textContent=p?rt(p):"",b.hidden=!p}function Xe(){const p=a("play-audio"),b=w.paused?"play":"pause";p.innerHTML=ut(o&&!n?w.paused?"mute":"volume":b),p.toggleAttribute("data-playing",!w.paused),ke(p,b)}function ao(){i.style.setProperty("--ink",C.ink),n&&(a("gift-ink").value=Object.keys(Kt).find(p=>Kt[p]===C.ink)??"custom",a("gift-ink-color").value=C.ink)}function Ye(){if(ao(),!!n){a("gift-palette").value=C.palette,a("gift-low").value=C.colors[0],a("gift-high").value=C.colors[1],a("gift-colors").hidden=C.palette!=="custom";for(const[p,b,T]of[["gift-background","background",C.background],["gift-track","music",C.track],["gift-topper","shape",C.topper]]){const P=a(p);P.querySelector('option[value="custom"]').hidden=b==="shape"?!C.shape.length&&!D.shape?.length:!D[b],P.value=T}}}let Qs=C.shape;const Le=()=>D.shape?.length?D.shape:Qs;function Et(p){C=es({...C,...p,shape:Le()}),Ye(),Vt(),s.onSettings?.(C)}let Rs;function no(){A||j!==void 0||V==="awaiting-letter"||(he=void 0,u.start(),j=performance.now()-Re-ki,ft("writing"))}function Se(p){const b=W==="cloud"&&p==="tree";W=p,clearTimeout(Rs),delete i.dataset.rewrite,b&&!A&&j===void 0&&V!=="awaiting-letter"&&(i.dataset.rewrite="pending",Rs=setTimeout(()=>{delete i.dataset.rewrite,W==="tree"&&no()},950)),i.dataset.shape=p,L?.setState(p),k.inert=p==="tree",a("shape-heart").setAttribute("aria-pressed",String(p==="heart")),a("shape-burst").setAttribute("aria-pressed",String(p==="cloud"));const T=p==="cloud"?"gather":"burst";ke(a("shape-burst"),T),Vt(),Ae(null)}function Ae(p){dt!==p&&(dt?.classList.remove("targeted"),dt=p,dt?.classList.add("targeted"))}const Ct=kn(i,()=>({scene:L,mode:g.dialog.open?"guide":f.open?"photo":I?W==="cloud"?"carousel":"gestures":"manual"})),Ke=new Ai(p=>{Ae(p),p&&Ct.event("point:highlight")}),jt=new Oo({onPose(p){if(g.dialog.open||c.open)return;if(f.open){p==="fist"&&(f.close(),Ct.event("fist:close"));return}if(p==="palm"&&W==="cloud"&&dt){Fe(Number(dt.dataset.index)),Ct.event("palm:photo");return}const b={palm:"cloud",fist:"tree",peace:"heart"}[p];b&&(Ut(b),Ct.event(p+":"+b))},onOrbit(p,b){L&&(L.orbitBy(p,b),Ct.event(W==="cloud"?"spin":"orbit"))},onScale(p){L&&(L.scaleBy(p),Ct.event(p>1?"enlarge":"shrink"))},onLost(){Ke.reset(),Ae(null)}});function ro(p){if(window.everlightLog?.(`camera state ${p}`),p==="ready"){i.dataset.camera="ready",a("gesture-status").textContent=rt(m?"posesShort":"ready");return}qt(p),a("gesture-preview").hidden=!1;const b=m&&p!=="cameraDenied"?"cameraPhoneError":p;a("gesture-status").textContent=rt(b),i.dataset.camera="error",v&&x(!0)}function qt(p="off"){I?.stop(),I=void 0,Ct.stop(typeof p=="string"?p:"off"),i.dataset.camera="off",a("gesture-preview").hidden=!0,a("gesture-toggle").setAttribute("aria-pressed","false"),a("gesture-cursor").hidden=!0,jt.lose(),m&&L?.setLowPower(!1)}function Is(){qt(),Gt(),a("gesture-preview").hidden=!1,a("gesture-status").textContent=rt("starting"),a("gesture-toggle").setAttribute("aria-pressed","true"),i.dataset.camera="starting";const p=Ro();I=new Wo(a("gesture-video"),()=>Io(e,p),ro,(b,T)=>{!g.dialog.open&&!c.open&&jt.receive(b,T,W==="cloud",f.open)},m||!p),I.onPause=()=>jt.lose(),I.onReset=()=>{jt.lose(),i.dataset.camera="recovering",a("gesture-status").textContent=rt("starting")},Ct.start(I,p),m&&L?.setLowPower(!0),I.start()}function lo(p,b){if(!I||!L)return;const T=jt.frame(p,b),P=a("gesture-cursor");if(P.hidden=!T||W!=="cloud"||f.open,P.hidden){Ke.reset();return}const H=T.x*L.width,X=T.y*L.height;P.style.transform=`translate(${H}px, ${X}px)`;const lt=L.findOrb(H,X);Ke.update(lt??null,p)}function Vt(){z.hidden=i.dataset.device!=="phone"||W!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(V);const p=i.dataset.card==="shown"?"swipeDown":"swipeUp";z.dataset.text!==p&&(z.dataset.text=p,z.textContent=rt(p)),z.setAttribute("aria-expanded",String(i.dataset.card==="shown"));const b=a("letter-toggle");b.hidden=!_t(),b.setAttribute("aria-controls","gift-letter"),b.setAttribute("aria-expanded",String(i.dataset.card==="shown"))}function Ft(p){i.dataset.card=p?"shown":"hidden",p&&V==="awaiting-letter"&&(j=performance.now()-Re,ft("letter-in")),Vt()}function ft(p){V!==p&&(V=p,i.dataset.phase=p,p==="complete"&&m&&!y&&Gt("cameraTouchOnly"),a("show-credit").hidden=p!=="credit"&&p!=="dissolve",a("skip-show").hidden=p==="complete"||p==="awaiting-letter",_t()&&["letter-in","writing","complete"].includes(p)&&(p!=="complete"?Ft(!0):o||Ft(!1)),Vt(),p==="complete"&&(he=void 0,u.finish(),a("letter-scroll").scrollTop=0))}function ue(){if(Gt(),_&&!_.hidden&&a("dock-toggle").click(),_t()&&Ft(!1),Se("tree"),L?.resetView(),A){de();return}j=performance.now(),L?.replay(j),he=void 0,u.start(),ft("credit")}function de(){j=void 0,L?.skip(),ft("complete"),_t()&&(Ue=0)}function Hs(p){const b=Math.min(.05,(p-(Ps??p))/1e3);if(Ps=p,Ze&&j!==void 0&&(j=p,L&&(L.showStart=p)),j!==void 0&&!document.hidden){const T=p-j;if(T<qe-200)ft("credit");else if(T<qe+100)ft("dissolve");else if(T<Re)ft("climb");else if(o&&!_t()&&i.dataset.card==="hidden"&&!["letter-in","writing"].includes(V))j=void 0,ft("awaiting-letter");else if(T<Re+ki)ft("letter-in");else{ft("writing"),he??=p;const P=p-he;u.setElapsed(P),P>=(u.total??2e3)&&de()}}oo(p),lo(p,b),requestAnimationFrame(Hs)}function Ut(p){(j!==void 0||V==="awaiting-letter")&&de(),Se(p)}const Te=p=>`${rt("photo")} ${p+1}`;function Ee(p){const b=a("memory-caption"),T=We(p||"");if(!T){b.hidden=!0,b.replaceChildren(),b.removeAttribute("aria-label");return}b.hidden=!1,b.setAttribute("aria-label",T);const P=Math.max(180,Math.min(window.innerWidth*.72,760)-48);wn(b,T,P)}function Fe(p){if(!q[p])return;ot=p;const b=q[p],T=a("memory-image");if(T.decoding="async",T.src=b.url,T.alt=b.caption||Te(p),a("memory-counter").value=`${p+1} / ${q.length}`,a("memory-previous").hidden=a("memory-next").hidden=q.length<2,Ee(b.caption),f.open)return;const P=()=>{ot===p&&!f.open&&!g.dialog.open&&f.showModal()};Promise.race([T.decode(),new Promise(H=>setTimeout(H,180))]).then(P,P)}async function ho(p,b){try{const T=new Image;T.decoding="async",T.src=p,await T.decode();const P=Math.min(T.naturalWidth,T.naturalHeight);b.getContext("2d").drawImage(T,(T.naturalWidth-P)/2,(T.naturalHeight-P)/2,P,P,0,0,b.width,b.height),Wt.set(p,T)}catch{}}async function Ws(p){const b=++Es,T=(await Promise.all(p.map(async(H,X)=>{if(typeof H=="object"&&H){const Pt=H.url;return Pt?{url:Pt,caption:We(H.caption||"")}:null}const lt=await e.url(H);return lt?{url:lt,caption:We(C.captions?.[X]||"")}:null}))).filter(Boolean);if(b!==Es)return;q=T;for(const H of Wt.keys())q.some(X=>X.url===H)||Wt.delete(H);const P=q.map((H,X)=>{const lt=document.createElement("button");lt.type="button",lt.className="memory-orb",lt.dataset.index=X,lt.setAttribute("aria-label",H.caption?`${Te(X)}: ${H.caption}`:Te(X));const Pt=document.createElement("canvas");return Pt.width=Pt.height=192,lt.append(Pt),ho(H.url,Pt),lt.addEventListener("click",()=>Fe(X)),lt});k.replaceChildren(...P),L?.setOrbs(P),f.open&&q[ot]&&Ee(q[ot].caption)}function co(p,b,T={}){const P=C,H=D;D={...D,...T},C=es(p),C.shape.length&&(Qs=C.shape),P.language!==C.language&&$s(),(P.topper!==C.topper||C.topper==="custom"&&H.shape!==D.shape)&&L?.setTopper(C.topper,Le()),L?.setColors(C.colors),Ye(),Vt(),ze(),(P.background!==C.background||H.background!==D.background)&&Oe(C.background),(P.track!==C.track||H.music!==D.music)&&w.hasAttribute("src")&&_e(C.track,!w.paused),b&&Ws(b)}if(n){a("gift-palette").addEventListener("change",p=>{const b=p.target.value,T=be[b]??C.colors;Et({palette:b,colors:T}),L?.setColors(T)});for(const p of["gift-low","gift-high"])a(p).addEventListener("input",()=>{const b=[a("gift-low").value,a("gift-high").value];Et({colors:b,palette:"custom"}),L?.setColors(b)});a("gift-ink").addEventListener("change",p=>{Kt[p.target.value]?Et({ink:Kt[p.target.value]}):a("gift-ink-color").click()}),a("gift-ink-color").addEventListener("input",p=>Et({ink:p.target.value})),a("gift-background").addEventListener("change",p=>{Et({background:p.target.value}),Oe(C.background)}),a("gift-track").addEventListener("change",p=>{Et({track:p.target.value}),_e(C.track,!w.paused)}),a("gift-topper").addEventListener("change",p=>{Et({topper:p.target.value}),L?.setTopper(C.topper,Le())}),a("dock-toggle").setAttribute("aria-expanded","false"),a("dock-toggle").setAttribute("aria-controls","dock-settings"),a("dock-toggle").addEventListener("click",()=>{_.hidden=!_.hidden,a("dock-toggle").setAttribute("aria-expanded",String(!_.hidden))})}a("play-audio").addEventListener("click",()=>{Gt(),w.paused?_e(C.track,!0):w.pause()}),w.addEventListener("play",Xe),w.addEventListener("pause",Xe),w.addEventListener("error",()=>Gt("muteError")),a("skip-show").addEventListener("click",de),a("motion-toggle")?.addEventListener("click",()=>{const p=!L?.paused;L&&(L.paused=p);const b=a("motion-toggle");b.innerHTML=ut(p?"play":"pause"),b.setAttribute("aria-pressed",String(p)),ke(b,p?"motionPlay":"motionPause")}),a("letter-toggle").addEventListener("click",()=>Ft(i.dataset.card!=="shown")),i.addEventListener("keydown",p=>{p.key==="Escape"&&_t()&&!f.open&&!c.open&&!g.dialog.open&&i.dataset.card==="shown"&&(Ft(!1),a("letter-toggle").focus())}),a("replay-show").addEventListener("click",ue),a("shape-heart").addEventListener("click",()=>Ut(W==="heart"?"tree":"heart")),a("shape-burst").addEventListener("click",()=>Ut(W==="cloud"?"tree":"cloud")),a("view-reset").addEventListener("click",()=>L?.resetView()),a("gesture-toggle").addEventListener("click",()=>{I?qt():o&&location.protocol!=="file:"?Is():c.showModal()}),a("start-camera").addEventListener("click",()=>{c.close(),Is()}),a("stop-camera").addEventListener("click",qt),i.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>c.close()),a("memory-close").addEventListener("click",()=>f.close()),a("memory-previous").addEventListener("click",()=>Fe((ot+q.length-1)%q.length)),a("memory-next").addEventListener("click",()=>Fe((ot+1)%q.length)),f.addEventListener("click",p=>{p.target===f&&f.close()}),f.addEventListener("keydown",p=>{p.key==="ArrowLeft"&&a("memory-previous").click(),p.key==="ArrowRight"&&a("memory-next").click()}),f.addEventListener("close",()=>Ae(null)),window.addEventListener("resize",()=>{f.open&&q[ot]&&Ee(q[ot].caption)});const Ot=a("gift-world"),xt=new Map;let pe,Nt,Gs=-1/0;const js=()=>{const[p,b]=[...xt.values()];return Math.hypot(p.x-b.x,p.y-b.y)};Ot.addEventListener("pointerdown",p=>{I||p.button!==0||(Ot.setPointerCapture(p.pointerId),xt.set(p.pointerId,{x:p.clientX,y:p.clientY,x0:p.clientX,y0:p.clientY,t0:p.timeStamp}),pe=xt.size===2?js():void 0)}),Ot.addEventListener("pointermove",p=>{if(!L||I)return;const b=xt.get(p.pointerId);if(!b){L.pointer=(p.offsetX/l.clientWidth-.5)*2;return}const[T,P]=[p.clientX-b.x,p.clientY-b.y];if(b.x=p.clientX,b.y=p.clientY,xt.size===2&&pe){const H=js();L.zoomBy(-Math.log(H/pe)/85e-5),pe=H}else xt.size===1&&(o?Math.abs(b.x-b.x0)>Math.abs(b.y-b.y0)&&L.orbitBy(T/l.clientWidth,0):L.orbitBy(T/l.clientWidth,P/l.clientHeight))});const uo=p=>{const b=xt.get(p.pointerId);if(!b||(xt.delete(p.pointerId),pe=void 0,p.type!=="pointerup"||p.pointerType!=="touch"||xt.size))return;const T=Math.hypot(p.clientX-b.x0,p.clientY-b.y0);p.timeStamp-b.t0<280&&T<14&&(Nt&&p.timeStamp-Nt.t<340&&Math.hypot(p.clientX-Nt.x,p.clientY-Nt.y)<40?(Nt=void 0,Gs=p.timeStamp,Ut(W==="cloud"?"tree":"cloud")):Nt={t:p.timeStamp,x:p.clientX,y:p.clientY})};for(const p of["pointerup","pointercancel","lostpointercapture"])Ot.addEventListener(p,uo);if(o){let p;z.addEventListener("click",()=>Ft(i.dataset.card!=="shown")),i.addEventListener("touchstart",b=>{p=!g.dialog.open&&!b.target.closest("dialog, button, .wechat-guide")&&b.touches.length===1?{x:b.touches[0].clientX,y:b.touches[0].clientY,t:b.timeStamp}:void 0},{passive:!0}),i.addEventListener("touchend",b=>{const T=b.changedTouches[0];if(g.dialog.open||!p||!T||b.touches.length)return;const P=T.clientX-p.x,H=T.clientY-p.y,X=b.timeStamp-p.t>900;p=void 0,i.dataset.view!=="studio"&&(X||Math.abs(H)<56||Math.abs(H)<Math.abs(P)*1.6||["credit","dissolve","climb"].includes(V)||f.open||Ft(H<0))},{passive:!0})}l.addEventListener("wheel",p=>{!L||p.ctrlKey||p.target.closest(".gift-dock")||(p.preventDefault(),L.zoomBy(p.deltaY*(p.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",p=>{p.timeStamp-Gs<800||!I&&!p.target.closest("button, .gift-dock")&&Ut(W==="cloud"?"tree":"cloud")}),Ot.addEventListener("contextmenu",p=>{I||(p.preventDefault(),Ut(W==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",qt);function qs(p){n&&(i.dataset.view=p?"preview":"studio",a("leave-preview").hidden=!p,Vt(),p?Bs():(ce?.(),de(),qt(),Se("tree"),w.pause()))}a("leave-preview")?.addEventListener("click",()=>qs(!1)),$s(),Ye(),ze(),Se("tree"),Oe(C.background),Ws(C.photos),n||Bs();const po=Ho(e).then(()=>{ze(),f.open&&q[ot]&&Ee(q[ot].caption)});return requestAnimationFrame(Hs),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{L=new Yi(l,Ot,{...s.performance,phone:o,materialPreset:d}),L.setTopper(C.topper,Le()),L.setColors(C.colors,!0),L.setBackground(C.background),L.setState(W),L.setOrbs([...k.children]),j!==void 0&&L.replay(j),s.profile&&s.profile(L)}catch(p){console.warn(p),a("stage-error").hidden=!1}})),{preview:qs,setData:co,setMedians(p){R=p,ze()},fontsReady:po,get data(){return C}}}function ar(){const i=new URLSearchParams(location.search);return i.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:i.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:i.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:t=>{window.__everlightScene=t}}}export{Xo as M,rn as P,Yn as a,be as b,ut as c,We as d,tr as e,er as f,es as g,Yo as h,Kt as i,No as j,Kn as k,Zo as l,or as m,Cs as n,Bo as o,ar as p,ir as q,sr as r,Jn as s,_s as t,Zt as v};
