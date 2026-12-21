import{_ as Zi,i as Ki}from"./index-C5cfildA.js";import{S as Ji,P as to,W as eo}from"./three-renderer-5bSFYzf0.js";import{i as st,az as W,cg as pe,ay as q,V as B,bJ as it,ch as gt,ci as Kt,cj as hs,j as so,ck as io,cl as oo,cm as ao,m as J,D as ms,aN as te,cn as ci,C as Jt,co as ro,cp as Es,cq as no,cr as gs,cs as Qs,ct as lo,cu as ho,cv as co,cw as uo,o as Zt,cx as Ds,cy as Rs,cz as vs,cA as po,cB as Ie,c4 as cs,d as fo,aC as mo,al as $s,H as go,T as ui,X as di,B as vo,cC as yo,P as xo}from"./three-core-Co0FN-4_.js";const wo={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},ar="fonts/hanzi-medians.bin",Se={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},bo="vision/hand-worker.mjs",rr=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Mo(i){return Promise.allSettled(Object.entries(wo).map(async([t,e])=>{const s=await i.url(e);if(!s)return;const a=new FontFace(t,`url("${s}")`);document.fonts.add(await a.load())}))}const nr={url:i=>new URL(i,new URL("/everlight/",document.baseURI)).href,async blob(i){const t=await fetch(this.url(i));if(!t.ok)throw new Error(`Could not load ${i}.`);return t.blob()}},ot=i=>globalThis.everlightLog?.(`camera: ${i}`);function Bs(i){i?.getTracks().forEach(t=>t.stop())}class zo{constructor(t,e,s,a){this.video=t,this.resolveSource=e,this.onState=s,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(e){const s=e.name==="NotAllowedError"||e.name==="SecurityError";return ot(`getUserMedia failed: ${e.name} ${e.message}`),this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return Bs(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer),ot("video playing");try{this.source=await this.resolveSource()}catch(e){return ot(`asset paths failed: ${e}`),this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",e=>{ot(`worker error: ${e.message||"could not load"} ${this.source.worker}`),this.useMainThread()}),t.addEventListener("message",({data:e})=>{this.worker!==t||this.closed||(e.type==="ready"?(ot("worker model ready"),clearTimeout(this.timer),this.queueFrame()):e.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(e.hands,e.time)):e.type==="error"&&(ot(`worker reported ${e.message||"an error"}`),this.useMainThread()))}),t.postMessage({type:"init",assets:this.source.settings}),ot(`worker started with ${JSON.stringify(this.source.settings)}`)}catch(t){ot(`worker could not start: ${t}`),this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,ot("falling back to the main thread"),this.timer=setTimeout(()=>{ot("main-thread model timed out"),this.fail("cameraModelError")},2e4);try{const{createHandDetector:t}=await Zi(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const e=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return e.close();this.detector=e,clearTimeout(this.timer),ot("main-thread model ready"),this.queueFrame()}catch(t){ot(`main-thread model failed: ${t?.stack||t}`),this.fail("cameraModelError")}}}deliver(t,e){this.ready||(ot("first hand frame received"),this.ready=!0,this.onState("ready")),performance.now()-e<220&&this.onHands(t,e)}queueFrame(){const t=e=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&e-this.lastFrame>=s&&!document.hidden&&this.processFrame(e),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,t);this.deliver(s,t)}catch{this.fail("cameraModelError")}return}const e=this.worker;e&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(e,t))}async sendFrame(t,e){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:s,time:e},[s]),s=void 0}catch{this.worker===t&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Bs(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const _o=300,Mt=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y);function Is(i,t,e){const s=t.x-i.x,a=t.y-i.y,r=(t.z??0)-(i.z??0),o=e.x-t.x,l=e.y-t.y,n=(e.z??0)-(t.z??0),c=Math.hypot(s,a,r)*Math.hypot(o,l,n);return c?(s*o+a*l+r*n)/c:-1}function ko(i){if(!i||i.length!==21)return null;const t=i[0],e=Mt(i[5],i[17]),s=Mt(t,i[9]);if(s<.025)return null;const[a,r,o,l]=[5,9,13,17].map(c=>{const[u,p,f,h]=i.slice(c,c+4);return Is(u,p,h)>.54&&Is(p,f,h)>.36&&Mt(t,h)>Mt(t,p)+s*.12}),n=Mt(i[8],i[12])>e*.29;return a&&r&&o&&l?"palm":a&&r&&!o&&!l&&n?"peace":a&&!r&&!o&&!l?"point":!a&&!r&&!o&&!l&&[8,12,16,20].every(c=>Mt(i[c],i[9])<s*.9)?"fist":null}class pi{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,e){this.previous!==null&&e-this.previous>200&&this.reset(),this.previous=e,t!==this.pose&&(this.pose=t,this.since=e,this.sent=!1),t&&!this.sent&&e-this.since>=_o&&(this.sent=!0,this.trigger(t))}}const Hs=200,So=.035,To=i=>Math.max(0,Math.min(1,i));function Ws(i){const t=[0,5,9,13,17];return{x:1-t.reduce((e,s)=>e+i[s].x,0)/t.length,y:t.reduce((e,s)=>e+i[s].y,0)/t.length}}class Co{constructor({onPose:t,onOrbit:e,onScale:s,onLost:a}){this.hold=new pi(t),this.onOrbit=e,this.onScale=s,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,e,s,a){this.lastSample!==null&&e-this.lastSample>Hs&&this.lose();const r=t.filter(p=>p.length===21),o=Math.min(r.length,2);if(this.lastSample=e,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=e,o||this.onLost()),!o||e-this.topologySince<65)return;const l=Ws(r[0]);if(o===2){const p=Math.max(.1,Mt(l,Ws(r[1])));!a&&this.span&&Math.abs(Math.log(p/this.span))>.025&&(this.onScale(p/this.span),this.span=p),this.span??=p;return}const n=ko(r[0]),c=s&&n==="point";if(n!==this.lastPose&&(this.firedPose=null),this.lastPose=n,this.anchor??=l,this.center??=l,Mt(l,this.anchor)>So){const p=e<this.movingUntil?this.center:this.anchor;!c&&!a&&this.onOrbit(l.x-p.x,l.y-p.y),this.anchor=l,this.movingUntil=e+110}else e<this.movingUntil&&Mt(l,this.center)>.009&&(!c&&!a&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=e+110);this.center=l;const u=e>=this.movingUntil&&n!=="point"&&n!==this.firedPose;if(this.hold.update(u?n:null,e),this.hold.sent&&(this.firedPose=n),c){const p=r[0][8],f=h=>To((h-.12)/.76);this.pointTarget={x:f(1-p.x),y:f(p.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,e){if(this.lastSample!==null&&t-this.lastSample>Hs&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-e*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}const ys={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},fe={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Nt={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},xs={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Ao={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],swipeDown:["Swipe down to hide the letter","下滑收起祝福"],motionPause:["Pause motion","暂停动画"],motionPlay:["Resume motion","继续动画"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand gesture model failed to load. Check that the entire gift is extracted, then reopen the tree launcher. You can keep using your mouse.","手势模型加载失败。请确认已完整解压礼物，然后重新打开圣诞树启动器。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function Qe(i,t){return Ao[t]?.[i==="zh"?1:0]??""}function Lo(i){const t=i.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${i.to||Qe(t,"friend")},`},{role:"message",text:i.message||Qe(t,"blessing")},{role:"from",text:i.signature||Qe(t,"signature")}]}const Fo=20,Ne=(i,t)=>typeof i=="string"?i.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function Po(i){return typeof i!="string"?"":Array.from(i.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,Fo).join("")}const De=i=>Po(i).trim(),Oe=(i,t)=>typeof t=="string"&&Object.hasOwn(i,t),Eo=["star","heart","snowflake","custom"];function Xe(i={}){const t=Array.isArray(i.shape)?i.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(l=>Number.isFinite(l)&&Math.abs(l)<=1)):[],e=Eo.includes(i.topper)&&(i.topper!=="custom"||t.length)?i.topper:"star",s=Array.isArray(i.colors)&&i.colors.length===2&&i.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...i.colors]:fe.rose,a=Array.isArray(i.photos)?i.photos.filter(o=>/^photo-\d+$/u.test(o)):[],r=Array.isArray(i.captions)?i.captions.slice(0,Math.max(a.length,i.captions.length)).map(o=>De(o)):[];return{version:1,language:i.language==="zh"?"zh":"en",to:Ne(i.to,64),message:Ne(i.message,600),signature:Ne(i.signature,64),topper:e,shape:t,colors:s,palette:Oe(fe,i.palette)?i.palette:i.palette==="custom"?"custom":"rose",background:Oe(xs,i.background)||i.background==="custom"?i.background:"night",track:Oe(ys,i.track)||i.track==="custom"?i.track:"track1",ink:typeof i.ink=="string"&&/^#[0-9a-f]{6}$/i.test(i.ink)?i.ink.toLowerCase():Nt.gold,photos:a,captions:r}}function fi(i,t=!1){const e=i[0].index!==null,s=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,n=new st;let c=0;for(let u=0;u<i.length;++u){const p=i[u];let f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in p.attributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in p.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(p.morphAttributes[h])}if(t){let h;if(e)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;n.addGroup(c,h,u),c+=h}}if(e){let u=0;const p=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let m=0;m<h.count;++m)p.push(h.getX(m)+u);u+=i[f].attributes.position.count}n.setIndex(p)}for(const u in r){const p=Gs(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;n.setAttribute(u,p)}for(const u in o){const p=o[u][0].length;if(p===0)break;n.morphAttributes=n.morphAttributes||{},n.morphAttributes[u]=[];for(let f=0;f<p;++f){const h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][f]);const m=Gs(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;n.morphAttributes[u].push(m)}}return n}function Gs(i){let t,e,s,a=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=u.normalized),s!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),l=new W(o,e,s);let n=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const p=n/e;for(let f=0,h=u.count;f<h;f++)for(let m=0;m<e;m++){const v=u.getComponent(f,m);l.setComponent(f+p,m,v)}}else o.set(u.array,n);n+=u.count*e}return a!==void 0&&(l.gpuType=a),l}const me=10,V=-3.43;function Qo(i){const t=Math.min(1,Math.max(0,i/(me-1))),e=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:e,droop:.09+.165*e,branches:13-Math.floor(i*.7)}}function Do(i,t,e){const{attach:s,reach:a,droop:r}=Qo(i),o=Math.max(0,(t-.68)/.32),l=a*t,n=s-r*(.08*t+.58*t**1.95+.34*o*o);return[Math.cos(e)*l,n,Math.sin(e)*l]}const mi=`
  const float TIERS = ${me}.;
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
  }`,It=`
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
      float rise = max(.9 + home.y * .73 + lift * 4.2, -2.5 * (home.y - ${V}));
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
    p.y = max(p.y, min(home.y, ${V+.012}));
    return p;
  }
`;function gi(i,t,e=new Float32Array(i.length),s){const a=new st;a.setAttribute("position",new W(e,3).setUsage(pe)),a.setAttribute("style",new W(i,3)),a.setAttribute("hue",new W(t,3)),a.setAttribute("visibility",new W(new Float32Array(i.length/3).fill(1),1).setUsage(pe));const r=new q({transparent:!0,depthWrite:!1,depthTest:!0,blending:it,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new B(1,1,1)},uFloor:{value:.18},uSize:{value:1},...s},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
      varying float vLight;
      varying vec3 vHue;
      ${s?It:""}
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
      }`}),o=new gt(a,r);return o.frustumCulled=!1,o.renderOrder=2,o}const vi=`(function(){"use strict";function st(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const s=a[1];s&&s.isStackTrace?a[0]+=" "+s.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function it(...a){a=st(a);const t="THREE."+a.shift();{const s=a[0];s&&s.isStackTrace?console.warn(s.getError(t)):console.warn(t,...a)}}function I(a,t,s){return Math.max(t,Math.min(s,a))}class ht{constructor(t=0,s=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=s,this._z=i,this._w=n}static slerpFlat(t,s,i,n,h,x,l){let y=i[n+0],e=i[n+1],r=i[n+2],c=i[n+3],_=h[x+0],o=h[x+1],M=h[x+2],P=h[x+3];if(c!==P||y!==_||e!==o||r!==M){let u=y*_+e*o+r*M+c*P;u<0&&(_=-_,o=-o,M=-M,P=-P,u=-u);let g=1-l;if(u<.9995){const d=Math.acos(u),z=Math.sin(d);g=Math.sin(g*d)/z,l=Math.sin(l*d)/z,y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l}else{y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l;const d=1/Math.sqrt(y*y+e*e+r*r+c*c);y*=d,e*=d,r*=d,c*=d}}t[s]=y,t[s+1]=e,t[s+2]=r,t[s+3]=c}static multiplyQuaternionsFlat(t,s,i,n,h,x){const l=i[n],y=i[n+1],e=i[n+2],r=i[n+3],c=h[x],_=h[x+1],o=h[x+2],M=h[x+3];return t[s]=l*M+r*c+y*o-e*_,t[s+1]=y*M+r*_+e*c-l*o,t[s+2]=e*M+r*o+l*_-y*c,t[s+3]=r*M-l*c-y*_-e*o,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,s,i,n){return this._x=t,this._y=s,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,s=!0){const i=t._x,n=t._y,h=t._z,x=t._order,l=Math.cos,y=Math.sin,e=l(i/2),r=l(n/2),c=l(h/2),_=y(i/2),o=y(n/2),M=y(h/2);switch(x){case"XYZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"YXZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"ZXY":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"ZYX":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"YZX":this._x=_*r*c+e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c-_*o*M;break;case"XZY":this._x=_*r*c-e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c+_*o*M;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+x)}return s===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,s){const i=s/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const s=t.elements,i=s[0],n=s[4],h=s[8],x=s[1],l=s[5],y=s[9],e=s[2],r=s[6],c=s[10],_=i+l+c;if(_>0){const o=.5/Math.sqrt(_+1);this._w=.25/o,this._x=(r-y)*o,this._y=(h-e)*o,this._z=(x-n)*o}else if(i>l&&i>c){const o=2*Math.sqrt(1+i-l-c);this._w=(r-y)/o,this._x=.25*o,this._y=(n+x)/o,this._z=(h+e)/o}else if(l>c){const o=2*Math.sqrt(1+l-i-c);this._w=(h-e)/o,this._x=(n+x)/o,this._y=.25*o,this._z=(y+r)/o}else{const o=2*Math.sqrt(1+c-i-l);this._w=(x-n)/o,this._x=(h+e)/o,this._y=(y+r)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(t,s){let i=t.dot(s)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*s.z-t.z*s.y,this._y=t.z*s.x-t.x*s.z,this._z=t.x*s.y-t.y*s.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(I(this.dot(t),-1,1)))}rotateTowards(t,s){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,s/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,s){const i=t._x,n=t._y,h=t._z,x=t._w,l=s._x,y=s._y,e=s._z,r=s._w;return this._x=i*r+x*l+n*e-h*y,this._y=n*r+x*y+h*l-i*e,this._z=h*r+x*e+i*y-n*l,this._w=x*r-i*l-n*y-h*e,this._onChangeCallback(),this}slerp(t,s){let i=t._x,n=t._y,h=t._z,x=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,h=-h,x=-x,l=-l);let y=1-s;if(l<.9995){const e=Math.acos(l),r=Math.sin(e);y=Math.sin(y*e)/r,s=Math.sin(s*e)/r,this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this._onChangeCallback()}else this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this.normalize();return this}slerpQuaternions(t,s,i){return this.copy(t).slerp(s,i)}random(){const t=2*Math.PI*Math.random(),s=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),h=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),h*Math.sin(s),h*Math.cos(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,s=0){return this._x=t[s],this._y=t[s+1],this._z=t[s+2],this._w=t[s+3],this._onChangeCallback(),this}toArray(t=[],s=0){return t[s]=this._x,t[s+1]=this._y,t[s+2]=this._z,t[s+3]=this._w,t}fromBufferAttribute(t,s){return this._x=t.getX(s),this._y=t.getY(s),this._z=t.getZ(s),this._w=t.getW(s),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,s=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=s,this.z=i}set(t,s,i){return i===void 0&&(i=this.z),this.x=t,this.y=s,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,s){switch(t){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,s){return this.x=t.x+s.x,this.y=t.y+s.y,this.z=t.z+s.z,this}addScaledVector(t,s){return this.x+=t.x*s,this.y+=t.y*s,this.z+=t.z*s,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,s){return this.x=t.x-s.x,this.y=t.y-s.y,this.z=t.z-s.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,s){return this.x=t.x*s.x,this.y=t.y*s.y,this.z=t.z*s.z,this}applyEuler(t){return this.applyQuaternion($.setFromEuler(t))}applyAxisAngle(t,s){return this.applyQuaternion($.setFromAxisAngle(t,s))}applyMatrix3(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[3]*i+h[6]*n,this.y=h[1]*s+h[4]*i+h[7]*n,this.z=h[2]*s+h[5]*i+h[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const s=this.x,i=this.y,n=this.z,h=t.elements,x=1/(h[3]*s+h[7]*i+h[11]*n+h[15]);return this.x=(h[0]*s+h[4]*i+h[8]*n+h[12])*x,this.y=(h[1]*s+h[5]*i+h[9]*n+h[13])*x,this.z=(h[2]*s+h[6]*i+h[10]*n+h[14])*x,this}applyQuaternion(t){const s=this.x,i=this.y,n=this.z,h=t.x,x=t.y,l=t.z,y=t.w,e=2*(x*n-l*i),r=2*(l*s-h*n),c=2*(h*i-x*s);return this.x=s+y*e+x*c-l*r,this.y=i+y*r+l*e-h*c,this.z=n+y*c+h*r-x*e,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[4]*i+h[8]*n,this.y=h[1]*s+h[5]*i+h[9]*n,this.z=h[2]*s+h[6]*i+h[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,s){return this.x=I(this.x,t.x,s.x),this.y=I(this.y,t.y,s.y),this.z=I(this.z,t.z,s.z),this}clampScalar(t,s){return this.x=I(this.x,t,s),this.y=I(this.y,t,s),this.z=I(this.z,t,s),this}clampLength(t,s){const i=this.length();return this.divideScalar(i||1).multiplyScalar(I(i,t,s))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,s){return this.x+=(t.x-this.x)*s,this.y+=(t.y-this.y)*s,this.z+=(t.z-this.z)*s,this}lerpVectors(t,s,i){return this.x=t.x+(s.x-t.x)*i,this.y=t.y+(s.y-t.y)*i,this.z=t.z+(s.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,s){const i=t.x,n=t.y,h=t.z,x=s.x,l=s.y,y=s.z;return this.x=n*y-h*l,this.y=h*x-i*y,this.z=i*l-n*x,this}projectOnVector(t){const s=t.lengthSq();if(s===0)return this.set(0,0,0);const i=t.dot(this)/s;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return G.copy(this).projectOnVector(t),this.sub(G)}reflect(t){return this.sub(G.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const s=Math.sqrt(this.lengthSq()*t.lengthSq());if(s===0)return Math.PI/2;const i=this.dot(t)/s;return Math.acos(I(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const s=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return s*s+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,s,i){const n=Math.sin(s)*t;return this.x=n*Math.sin(i),this.y=Math.cos(s)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,s,i){return this.x=t*Math.sin(s),this.y=i,this.z=t*Math.cos(s),this}setFromMatrixPosition(t){const s=t.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this}setFromMatrixScale(t){const s=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=s,this.y=i,this.z=n,this}setFromMatrixColumn(t,s){return this.fromArray(t.elements,s*4)}setFromMatrix3Column(t,s){return this.fromArray(t.elements,s*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,s=0){return this.x=t[s],this.y=t[s+1],this.z=t[s+2],this}toArray(t=[],s=0){return t[s]=this.x,t[s+1]=this.y,t[s+2]=this.z,t}fromBufferAttribute(t,s){return this.x=t.getX(s),this.y=t.getY(s),this.z=t.getZ(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,s=Math.random()*2-1,i=Math.sqrt(1-s*s);return this.x=i*Math.cos(t),this.y=s,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const G=new F,$=new ht,Z=-3.43,Y=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],L=2*Math.PI,nt=new F(0,1,0),U=[.04,.53,.16,.66,.36],O=a=>(U[a]??(a-U.length)*.382+.13)*L/Y[a][2];function N(a){return new F(.052*Math.sin(a*8)*a,Z+a*6.54,.065*Math.sin(a*11)*a)}function et(a,t){const[s,i,n]=Y[a],h=N((s-Z)/6.54),x=i*(a<2?.132:a<U.length?.179:.2),l=t*L/n+O(a),y=new F(Math.cos(l),0,Math.sin(l)),e=h.clone().addScaledVector(y,i);return e.y-=x,{angle:l,direction:y,at:r=>W(h,e,x*.19,r)}}function W(a,t,s,i){const n=a.clone().lerp(t,i);return n.y+=s*Math.sin(Math.PI*i),n}class B{constructor(t,s){this.values=new Float32Array(t*s),this.stride=s,this.length=0}push(...t){if(this.length+t.length>this.values.length){const s=new Float32Array(this.values.length*2);s.set(this.values),this.values=s}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function J(a){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function rt(a){const t=J(27199),s=J(10871),i=J(32801),n=new B(a?186e3:255e3,12),h=new B(a?77e3:11e4,12),x=new B(a?88e3:25e4,6),l=new B(a?14e3:26e3,6),y=a?.86:.91,e=new F,r=new F,c=new F;function _(u,g,d,z,p,m){e.subVectors(g,u).cross(r.subVectors(d,u)).normalize();for(const w of[u,g,d])n.push(w.x,w.y,w.z,e.x,e.y,e.z,m,0,z.x,z.y,z.z,p)}function o(u,g,d,z){const p=Array.from({length:z},(w,f)=>.98+.1*Math.cos(f*L*3/z+.19));let m;for(let w=0;w<=d;w++){const f=w/d,T=u(f),A=u(Math.min(1,f+.02)).sub(u(Math.max(0,f-.02))).normalize(),E=(Math.abs(A.y)>.9?new F(1,0,0):nt).clone().cross(A).normalize(),Q=A.clone().cross(E),C=p.map((k,q)=>{const V=q*L/z,S=g(f)*k*(1+.08*Math.sin(f*31+q*2.1));return T.clone().addScaledVector(E,Math.cos(V)*S).addScaledVector(Q,Math.sin(V)*S)});if(m)for(let k=0;k<z;k++){const q=(k+1)%z,V=.3+.48*p[k]+.16*s();c.copy(m[k]).lerp(C[q],.5);const S=i();_(m[k],C[k],C[q],c,S,V),_(m[k],C[q],m[q],c,S,V)}m=C}}function M(u,g,d,z,p,m){const w=u.clone().add(g),f=w.y-Z;f<.083&&(w.y=Z+Math.max(0,.093*Math.exp((f-.083)/.083)-.01));const T=d.clone().multiplyScalar(z);if(h.push(u.x,u.y,u.z,w.x-u.x,w.y-u.y,w.z-u.z,T.x,T.y,T.z,p,m,i()),m>.18){const A=a?2:4;for(let E=0;E<A;E++){const Q=.18+.8*s()**.65,C=u.clone().lerp(w,Q).addScaledVector(T,(s()-.5)*Math.sin(Q*Math.PI)*1.7),k=C.y+.008+s()*.014,q=.28+.72*m*(.43+.57*s())*(.57+.43*Q),V=s(),S=i();(S>=y?l:x).push(C.x,k,C.z,q,V,S)}}}function P(u,g,d,z,p,m,w=1,f=!1){const T=C=>W(u,g,d,C),A=g.clone().sub(u).normalize(),E=new F(-A.z,0,A.x).normalize(),Q=Math.min(z,u.distanceTo(g)*1.67);o(T,C=>Q*(.025*(1-C)**1.5+.003),a?2:3,5);for(let C=0;C<m;C++){const k=(C+.5)/m,q=T(k+Math.sin(C*2.39996)*.11/m),V=(.27-.17*k)*Q*(.62+.38*Math.sin(Math.PI*k)**.62);for(const S of[-1,1])for(let b=0;b<3;b++){const X=A.clone().multiplyScalar(V*(.62+.075*((C+b)%3))).addScaledVector(E,S*V*(.89-.16*b));X.y+=V*(.38-.37*b),f&&b===2&&(X.y-=.205*k**5),X.applyAxisAngle(A,Math.sin(C*2.39996+b*1.53+S*1.91)*.14);const K=new F(-X.z,.16*S*V,X.x).normalize(),R=p*(.73+.27*s()),j=R*(b===0?.98:b===1?.58:.19)*(.45+.55*k)*w;M(q,X,K,V*(.081-.011*b),R,j)}}}o(N,u=>.092*(1-u)**.78+.008+.039*Math.exp(-u*38),42,15),Y.forEach(([,u,g],d)=>{const z=d<U.length,p=d<2,m=d+1;for(let w=0;w<g;w++){const{angle:f,direction:T,at:A}=et(d,w),E=new F(-T.z,0,T.x),Q=m<Y.length?.5-.5*Math.cos((f-O(m))*Y[m][2]):1,C=(z?.43:.57)+.17*(.5+.5*Math.cos(f+.65))+(z?.44:.34)*Q+.08*s();o(A,q=>u*((z?.018:.033)*(1-q)**1.4+.003),8,7),P(A(z?.43:.54),A(1),u*.012,u*(z?.76:.92),C,z?a?9:12:a?11:15,1,d===0);const k=4;for(let q=0;q<k;q++)for(const V of[-1,1]){const S=q%2===1,b=q/(k-1),X=z?.044:.025,K=.21+.61*b+V*X*(1-b),R=A(K),j=u*(.43-.23*b),D=R.clone().addScaledVector(T,j*(.61+.12*b)).addScaledVector(E,V*j*.76);D.y-=j*(p?.202+.11*b:z?.31+.13*b:.44+.14*b),p&&(D.y=Math.max(D.y,Z+.112+.09*(1-b)));const v=C*(.74+.26*s());P(R,D,j*.046,u*((z?.74:.84)-.38*b),v*(S?1:z?.68:.8),z?a?5:7:a?7:10);const tt=W(R,D,j*.046,.58),H=tt.clone().lerp(D,S?.71:.43).addScaledVector(E,-V*j*(S?.28:.2));H.y-=j*(p?S?.25:.15:S?.38:.22),p&&(H.y=Math.max(H.y,Z+(S?.047:.13))),P(tt,H,j*.025,u*((z?.49:.56)-.22*b),v*(S?1.07:.77),z?a?3:4:a?4:6,S?1.23:.89)}}});for(let u=0;u<Y.length;u++){const[g,d]=Y[u];for(let z=0;z<3;z++){const p=z*L/3+u*1.618,m=N((g-Z)/6.54);m.y+=.1;const w=d*(.24+.16*t()),f=m.clone().add(new F(Math.cos(p)*w,-.21-w*.15,Math.sin(p)*w));P(m,f,.034,d*.6,.59+.26*t(),a?8:12,.86)}}for(let u=0;u<5;u++){const g=2.93+.12*t(),d=N((g-Z)/6.54),z=u*2.39996,p=.16+.13*t(),m=d.clone().add(new F(Math.cos(z)*p,-.08-.13*t(),Math.sin(z)*p));P(d,m,.012,.34,.81+.15*t(),a?6:9)}for(const[u,g,d]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let z=0;z<7;z++){const p=d+z*L/7+(t()-.5)*.28,m=N((u-Z)/6.54);m.y+=(t()-.5)*.16;const w=g*(.76+.34*t()),f=m.clone().add(new F(Math.cos(p)*w,-.14-w*.22,Math.sin(p)*w)),T=.62+.28*t();P(m,f,.026,g*1.09,T,a?8:12,.9);const A=W(m,f,.026,.54),E=A.clone().lerp(f,.68);E.x+=Math.sin(p)*w*.21,E.z-=Math.cos(p)*w*.21,E.y-=.063,P(A,E,.012,g*.58,T*.9,a?5:8,.9)}return{bark:n.finish(),needles:h.finish(),sparks:l.finish(),frost:x.finish()}}self.onmessage=({data:a})=>{const t=rt(a);self.postMessage(t,Object.values(t).map(s=>s.buffer))}})();
`,qs=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",vi],{type:"text/javascript;charset=utf-8"});function Ro(i){let t;try{if(t=qs&&(self.URL||self.webkitURL).createObjectURL(qs),!t)throw"";const e=new Worker(t,{name:i?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(vi),{name:i?.name})}}function $o(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bo(...i){i=$o(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function wt(i,t,e){return Math.max(t,Math.min(e,i))}class Io{constructor(t=0,e=0,s=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=a}static slerpFlat(t,e,s,a,r,o,l){let n=s[a+0],c=s[a+1],u=s[a+2],p=s[a+3],f=r[o+0],h=r[o+1],m=r[o+2],v=r[o+3];if(p!==v||n!==f||c!==h||u!==m){let y=n*f+c*h+u*m+p*v;y<0&&(f=-f,h=-h,m=-m,v=-v,y=-y);let w=1-l;if(y<.9995){const g=Math.acos(y),b=Math.sin(g);w=Math.sin(w*g)/b,l=Math.sin(l*g)/b,n=n*w+f*l,c=c*w+h*l,u=u*w+m*l,p=p*w+v*l}else{n=n*w+f*l,c=c*w+h*l,u=u*w+m*l,p=p*w+v*l;const g=1/Math.sqrt(n*n+c*c+u*u+p*p);n*=g,c*=g,u*=g,p*=g}}t[e]=n,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,s,a,r,o){const l=s[a],n=s[a+1],c=s[a+2],u=s[a+3],p=r[o],f=r[o+1],h=r[o+2],m=r[o+3];return t[e]=l*m+u*p+n*h-c*f,t[e+1]=n*m+u*f+c*p-l*h,t[e+2]=c*m+u*h+l*f-n*p,t[e+3]=u*m-l*p-n*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,a){return this._x=t,this._y=e,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,a=t._y,r=t._z,o=t._order,l=Math.cos,n=Math.sin,c=l(s/2),u=l(a/2),p=l(r/2),f=n(s/2),h=n(a/2),m=n(r/2);switch(o){case"XYZ":this._x=f*u*p+c*h*m,this._y=c*h*p-f*u*m,this._z=c*u*m+f*h*p,this._w=c*u*p-f*h*m;break;case"YXZ":this._x=f*u*p+c*h*m,this._y=c*h*p-f*u*m,this._z=c*u*m-f*h*p,this._w=c*u*p+f*h*m;break;case"ZXY":this._x=f*u*p-c*h*m,this._y=c*h*p+f*u*m,this._z=c*u*m+f*h*p,this._w=c*u*p-f*h*m;break;case"ZYX":this._x=f*u*p-c*h*m,this._y=c*h*p+f*u*m,this._z=c*u*m-f*h*p,this._w=c*u*p+f*h*m;break;case"YZX":this._x=f*u*p+c*h*m,this._y=c*h*p+f*u*m,this._z=c*u*m-f*h*p,this._w=c*u*p-f*h*m;break;case"XZY":this._x=f*u*p-c*h*m,this._y=c*h*p-f*u*m,this._z=c*u*m+f*h*p,this._w=c*u*p+f*h*m;break;default:Bo("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,a=Math.sin(s);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],a=e[4],r=e[8],o=e[1],l=e[5],n=e[9],c=e[2],u=e[6],p=e[10],f=s+l+p;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-n)*h,this._y=(r-c)*h,this._z=(o-a)*h}else if(s>l&&s>p){const h=2*Math.sqrt(1+s-l-p);this._w=(u-n)/h,this._x=.25*h,this._y=(a+o)/h,this._z=(r+c)/h}else if(l>p){const h=2*Math.sqrt(1+l-s-p);this._w=(r-c)/h,this._x=(a+o)/h,this._y=.25*h,this._z=(n+u)/h}else{const h=2*Math.sqrt(1+p-s-l);this._w=(o-a)/h,this._x=(r+c)/h,this._y=(n+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wt(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const a=Math.min(1,e/s);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,a=t._y,r=t._z,o=t._w,l=e._x,n=e._y,c=e._z,u=e._w;return this._x=s*u+o*l+a*c-r*n,this._y=a*u+o*n+r*l-s*c,this._z=r*u+o*c+s*n-a*l,this._w=o*u-s*l-a*n-r*c,this._onChangeCallback(),this}slerp(t,e){let s=t._x,a=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(s=-s,a=-a,r=-r,o=-o,l=-l);let n=1-e;if(l<.9995){const c=Math.acos(l),u=Math.sin(c);n=Math.sin(n*c)/u,e=Math.sin(e*c)/u,this._x=this._x*n+s*e,this._y=this._y*n+a*e,this._z=this._z*n+r*e,this._w=this._w*n+o*e,this._onChangeCallback()}else this._x=this._x*n+s*e,this._y=this._y*n+a*e,this._z=this._z*n+r*e,this._w=this._w*n+o*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),r=Math.sqrt(s);return this.set(a*Math.sin(t),a*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,s=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vs.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[3]*s+r[6]*a,this.y=r[1]*e+r[4]*s+r[7]*a,this.z=r[2]*e+r[5]*s+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,a=this.z,r=t.elements,o=1/(r[3]*e+r[7]*s+r[11]*a+r[15]);return this.x=(r[0]*e+r[4]*s+r[8]*a+r[12])*o,this.y=(r[1]*e+r[5]*s+r[9]*a+r[13])*o,this.z=(r[2]*e+r[6]*s+r[10]*a+r[14])*o,this}applyQuaternion(t){const e=this.x,s=this.y,a=this.z,r=t.x,o=t.y,l=t.z,n=t.w,c=2*(o*a-l*s),u=2*(l*e-r*a),p=2*(r*s-o*e);return this.x=e+n*c+o*p-l*u,this.y=s+n*u+l*c-r*p,this.z=a+n*p+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*a,this.y=r[1]*e+r[5]*s+r[9]*a,this.z=r[2]*e+r[6]*s+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=wt(this.x,t.x,e.x),this.y=wt(this.y,t.y,e.y),this.z=wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=wt(this.x,t,e),this.y=wt(this.y,t,e),this.z=wt(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(wt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,a=t.y,r=t.z,o=e.x,l=e.y,n=e.z;return this.x=a*n-r*l,this.y=r*o-s*n,this.z=s*l-a*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Ye.copy(this).projectOnVector(t),this.sub(Ye)}reflect(t){return this.sub(Ye.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(wt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,a=this.z-t.z;return e*e+s*s+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const a=Math.sin(e)*t;return this.x=a*Math.sin(s),this.y=Math.cos(e)*t,this.z=a*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ye=new O,Vs=new Io,zt=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],Ze=zt,Ot=2*Math.PI,Ho=new O(0,1,0),$e=[.04,.53,.16,.66,.36],yi=i=>($e[i]??(i-$e.length)*.382+.13)*Ot/zt[i][2];function ce(i){return new O(.052*Math.sin(i*8)*i,V+i*6.54,.065*Math.sin(i*11)*i)}function xi(i,t){const[e,s,a]=zt[i],r=ce((e-V)/6.54),o=s*(i<2?.132:i<$e.length?.179:.2),l=t*Ot/a+yi(i),n=new O(Math.cos(l),0,Math.sin(l)),c=r.clone().addScaledVector(n,s);return c.y-=o,{angle:l,direction:n,at:u=>Re(r,c,o*.19,u)}}function wi(i,t,e=1,s=.06){const{direction:a,at:r}=xi(i,t),o=r(Math.min(1.06,e));return e>1&&o.addScaledVector(a,zt[i][1]*(e-1)),o.y+=s,o}function Re(i,t,e,s){const a=i.clone().lerp(t,s);return a.y+=e*Math.sin(Math.PI*s),a}class Te{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){const e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function Ke(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Je(i){const t=Ke(27199),e=Ke(10871),s=Ke(32801),a=new Te(i?186e3:255e3,12),r=new Te(i?77e3:11e4,12),o=new Te(i?88e3:25e4,6),l=new Te(i?14e3:26e3,6),n=i?.86:.91,c=new O,u=new O,p=new O;function f(y,w,g,b,_,z){c.subVectors(w,y).cross(u.subVectors(g,y)).normalize();for(const S of[y,w,g])a.push(S.x,S.y,S.z,c.x,c.y,c.z,z,0,b.x,b.y,b.z,_)}function h(y,w,g,b){const _=Array.from({length:b},(S,T)=>.98+.1*Math.cos(T*Ot*3/b+.19));let z;for(let S=0;S<=g;S++){const T=S/g,M=y(T),k=y(Math.min(1,T+.02)).sub(y(Math.max(0,T-.02))).normalize(),F=(Math.abs(k.y)>.9?new O(1,0,0):Ho).clone().cross(k).normalize(),C=k.clone().cross(F),L=_.map((P,D)=>{const Q=D*Ot/b,E=w(T)*P*(1+.08*Math.sin(T*31+D*2.1));return M.clone().addScaledVector(F,Math.cos(Q)*E).addScaledVector(C,Math.sin(Q)*E)});if(z)for(let P=0;P<b;P++){const D=(P+1)%b,Q=.3+.48*_[P]+.16*e();p.copy(z[P]).lerp(L[D],.5);const E=s();f(z[P],L[P],L[D],p,E,Q),f(z[P],L[D],z[D],p,E,Q)}z=L}}function m(y,w,g,b,_,z){const S=y.clone().add(w),T=S.y-V;T<.083&&(S.y=V+Math.max(0,.093*Math.exp((T-.083)/.083)-.01));const M=g.clone().multiplyScalar(b);if(r.push(y.x,y.y,y.z,S.x-y.x,S.y-y.y,S.z-y.z,M.x,M.y,M.z,_,z,s()),z>.18){const k=i?2:4;for(let F=0;F<k;F++){const C=.18+.8*e()**.65,L=y.clone().lerp(S,C).addScaledVector(M,(e()-.5)*Math.sin(C*Math.PI)*1.7),P=L.y+.008+e()*.014,D=.28+.72*z*(.43+.57*e())*(.57+.43*C),Q=e(),E=s();(E>=n?l:o).push(L.x,P,L.z,D,Q,E)}}}function v(y,w,g,b,_,z,S=1,T=!1){const M=L=>Re(y,w,g,L),k=w.clone().sub(y).normalize(),F=new O(-k.z,0,k.x).normalize(),C=Math.min(b,y.distanceTo(w)*1.67);h(M,L=>C*(.025*(1-L)**1.5+.003),i?2:3,5);for(let L=0;L<z;L++){const P=(L+.5)/z,D=M(P+Math.sin(L*2.39996)*.11/z),Q=(.27-.17*P)*C*(.62+.38*Math.sin(Math.PI*P)**.62);for(const E of[-1,1])for(let $=0;$<3;$++){const H=k.clone().multiplyScalar(Q*(.62+.075*((L+$)%3))).addScaledVector(F,E*Q*(.89-.16*$));H.y+=Q*(.38-.37*$),T&&$===2&&(H.y-=.205*P**5),H.applyAxisAngle(k,Math.sin(L*2.39996+$*1.53+E*1.91)*.14);const U=new O(-H.z,.16*E*Q,H.x).normalize(),X=_*(.73+.27*e()),Y=X*($===0?.98:$===1?.58:.19)*(.45+.55*P)*S;m(D,H,U,Q*(.081-.011*$),X,Y)}}}h(ce,y=>.092*(1-y)**.78+.008+.039*Math.exp(-y*38),42,15),zt.forEach(([,y,w],g)=>{const b=g<$e.length,_=g<2,z=g+1;for(let S=0;S<w;S++){const{angle:T,direction:M,at:k}=xi(g,S),F=new O(-M.z,0,M.x),C=z<zt.length?.5-.5*Math.cos((T-yi(z))*zt[z][2]):1,L=(b?.43:.57)+.17*(.5+.5*Math.cos(T+.65))+(b?.44:.34)*C+.08*e();h(k,D=>y*((b?.018:.033)*(1-D)**1.4+.003),8,7),v(k(b?.43:.54),k(1),y*.012,y*(b?.76:.92),L,b?i?9:12:i?11:15,1,g===0);const P=4;for(let D=0;D<P;D++)for(const Q of[-1,1]){const E=D%2===1,$=D/(P-1),H=b?.044:.025,U=.21+.61*$+Q*H*(1-$),X=k(U),Y=y*(.43-.23*$),ct=X.clone().addScaledVector(M,Y*(.61+.12*$)).addScaledVector(F,Q*Y*.76);ct.y-=Y*(_?.202+.11*$:b?.31+.13*$:.44+.14*$),_&&(ct.y=Math.max(ct.y,V+.112+.09*(1-$)));const se=L*(.74+.26*e());v(X,ct,Y*.046,y*((b?.74:.84)-.38*$),se*(E?1:b?.68:.8),b?i?5:7:i?7:10);const Ht=Re(X,ct,Y*.046,.58),Z=Ht.clone().lerp(ct,E?.71:.43).addScaledVector(F,-Q*Y*(E?.28:.2));Z.y-=Y*(_?E?.25:.15:E?.38:.22),_&&(Z.y=Math.max(Z.y,V+(E?.047:.13))),v(Ht,Z,Y*.025,y*((b?.49:.56)-.22*$),se*(E?1.07:.77),b?i?3:4:i?4:6,E?1.23:.89)}}});for(let y=0;y<zt.length;y++){const[w,g]=zt[y];for(let b=0;b<3;b++){const _=b*Ot/3+y*1.618,z=ce((w-V)/6.54);z.y+=.1;const S=g*(.24+.16*t()),T=z.clone().add(new O(Math.cos(_)*S,-.21-S*.15,Math.sin(_)*S));v(z,T,.034,g*.6,.59+.26*t(),i?8:12,.86)}}for(let y=0;y<5;y++){const w=2.93+.12*t(),g=ce((w-V)/6.54),b=y*2.39996,_=.16+.13*t(),z=g.clone().add(new O(Math.cos(b)*_,-.08-.13*t(),Math.sin(b)*_));v(g,z,.012,.34,.81+.15*t(),i?6:9)}for(const[y,w,g]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let b=0;b<7;b++){const _=g+b*Ot/7+(t()-.5)*.28,z=ce((y-V)/6.54);z.y+=(t()-.5)*.16;const S=w*(.76+.34*t()),T=z.clone().add(new O(Math.cos(_)*S,-.14-S*.22,Math.sin(_)*S)),M=.62+.28*t();v(z,T,.026,w*1.09,M,i?8:12,.9);const k=Re(z,T,.026,.54),F=k.clone().lerp(T,.68);F.x+=Math.sin(_)*S*.21,F.z-=Math.cos(_)*S*.21,F.y-=.063,v(k,F,.012,w*.58,M*.9,i?5:8,.9)}return{bark:a.finish(),needles:r.finish(),sparks:l.finish(),frost:o.finish()}}function Ce(i,t,e,s=!1){const a=e.reduce((l,[,n])=>l+n,0),r=s?new io(t,a):new oo(t,a);let o=0;for(const[l,n]of e)i.setAttribute(l,new ao(r,n,o)),o+=n;return i}function Wo({bark:i,needles:t,sparks:e,frost:s},a){const r=Ce(new st,i,[["position",3],["normal",3],["style",2],["piece",4]]),o=Ce(new hs,t,[["root",3],["aim",3],["edge",3],["needleStyle",3]],!0);o.setAttribute("position",new so([0,0,0,.28,-1,0,.28,1,0,1,0,0],3)),o.setIndex([0,1,2,1,3,2]),o.instanceCount=t.length/12;const l=[["position",3],["style",2],["piece",1]];return[js(r,a,!0),js(o,a,!1),Us(Ce(new st,e,l),a,!0),Us(Ce(new st,s,l),a,!1),Go(a)]}const ws=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function js(i,t,e){const s=new J(i,new q({side:ms,uniforms:t,vertexShader:`
      ${e?"attribute vec2 style; attribute vec4 piece;":`
        attribute vec3 root, aim, edge, needleStyle;
        varying float vBlade;
      `}
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      ${It}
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
      ${ws}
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
      }`}));return s.frustumCulled=!1,s}function Us(i,t,e){return new gt(i,new q({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      attribute float piece;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      ${It}
      ${ws}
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
      }`}))}function Go(i){const t=new te(1.45,1.3).rotateX(-Math.PI/2).translate(0,V+.003,0);return new J(t,new q({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      uniform vec3 uWeights;
      ${ws}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * smoothstep(.73, 1., uWeights.x)
          * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}class qo extends Kt{constructor(t,e,s,a=!1,r){super(),this.uniforms={uCover:{value:1},uBuild:e.uBuild,uDpr:e.uDpr,uLow:e.uLow,uHigh:e.uHigh,...s};const o=n=>{this.add(...n),this.update(this.uniforms.uCover.value,s.uWeights.value.y+s.uWeights.value.z)},l=n=>{const c=Wo(n,this.uniforms);if(!r)return o(c);const u=new Kt().add(...c);r(u).finally(()=>o(c))};if(a){l(Je(t));return}try{const n=new Ro;n.onmessage=({data:c})=>{n.terminate(),l(c)},n.onerror=c=>{c.preventDefault(),n.terminate(),l(Je(t))},n.postMessage(t)}catch{l(Je(t))}}update(t,e){this.visible=t>.001,this.uniforms.uCover.value=t,this.children.length&&(this.children[0].visible=this.children[1].visible=e<.74,this.children[3].visible=e<.52,this.children[4].visible=e<.27)}}const Vo="iceCrystal",Ns={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function us(i,{phone:t=!1,phoneOpacity:e=.34,core:s=null,coreStrength:a=1,rim:r="#cfe6ff",rimStrength:o=1}={}){const l={...i.glass};t&&Object.assign(l,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:e});const n=new ci({...l,flatShading:!0,depthWrite:!1}),c=new Jt(r),u=new Jt(i.spark.color).multiplyScalar(s?i.spark.intensity*a:0);return n.userData.rimColor=c,n.userData.coreColor=u,n.onBeforeCompile=p=>{p.uniforms.uRim={value:c},p.uniforms.uCore={value:u},p.uniforms.uCoreY={value:s??0},p.uniforms.uRimStrength={value:o},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),p.fragmentShader=p.fragmentShader.replace("#include <transmission_fragment>",Ji.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},n.customProgramCacheKey=()=>`crystal-${t}-${!!s}`,n}const bi=Math.PI*2,{lerp:ut,smoothstep:Os}=vs,ds=.288,jo=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],Xs=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],Uo=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],Et=[...Xs,...Uo].map(([i,t,e],s)=>{const a=wi(i,t,.985,0),r=s>=Xs.length,o=(.96-i*.012+.045*(s%3))*(r?.72:1),l=.58+.055*(s%4);return{point:a,size:o,flightSize:l,kind:e,color:s%3,yaw:-Math.atan2(a.z,a.x)+.42}});function Ys(i,t,e){for(let s=0;s<10;s++){const a=(s%2?.056:.113)*t,r=s*bi/10*(e?-1:1)+Math.PI/2;s===0?i.moveTo(Math.cos(r)*a,Math.sin(r)*a):i.lineTo(Math.cos(r)*a,Math.sin(r)*a)}return i.closePath(),i}function Mi(i=!1){const t=Ys(new lo,i?1.12:.92);return i&&t.holes.push(Ys(new ho,.86,!0)),new co(t,{depth:i?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:i?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function No(){const i=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new uo(i.map(([t,e])=>new Zt(t,e)),20)}function Oo(i){const t=new Ds(.024,.028,.027,9).translate(0,.106,0),e=new Ds(.0038,.0038,ds-.113,5).translate(0,(ds+.113)/2,0),s=new Rs(.02,.0036,5,12).translate(0,.136,0),a=[t,e,s];i===2&&a.push(Mi(!0)),i===3&&a.push(new Rs(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new gs(.023,10,7).translate(0,-.093,0));const r=a.map(l=>l.index?l.toNonIndexed():l),o=fi(r);for(const l of new Set([...a,...r]))l.dispose();return o}class Xo extends Kt{constructor(t,e=!1){super(),this.pose=new ro,this.anchors=new Float32Array(Et.length*3),this.scatterGlintSize=e?2.85:2.65,this.flares=gi(Float32Array.from(Et.flatMap(({size:l},n)=>[n*1.873,18*l+6,.9+n%9*.17])),Float32Array.from(Et.flatMap(({color:l})=>jo[l])));const s=new Es({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),a=us({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:e}),r=new Es({...t.ribbon,color:t.ornament.rim,side:ms}),o=[new no(.106,1),new gs(.098,18,14),Mi(),No()];this.batches=o.map((l,n)=>{const c=Et.flatMap((f,h)=>f.kind===n?[h]:[]),u=new Qs(l,[a,s,a,r][n],c.length),p=new Qs(Oo(n),r,c.length);return u.frustumCulled=!1,p.frustumCulled=!1,u.instanceMatrix.setUsage(pe),p.instanceMatrix.setUsage(pe),u.material===a&&c.forEach((f,h)=>u.setColorAt(h,new Jt(t.ornament.crystal[Et[f].color]))),this.add(u,p),{indices:c,mesh:u,trim:p}}),this.add(this.flares)}update(t,e,s,a,r){const o=s.z,l=1-Os(s.y,.04,.66);if(this.visible=(r+o)*l>.001,!this.visible)return;const n=this.flares.material.uniforms;n.uTime.value=t,n.uAlpha.value=ut(.24,.94,o),n.uFloor.value=ut(.18,.42,o),n.uSize.value=ut(1,this.scatterGlintSize,o);const c=this.flares.geometry.attributes.position,u=this.flares.geometry.attributes.visibility,{spin:p,sin:f,cos:h,radiusX:m,radiusZ:v}=e;for(const{indices:y,mesh:w,trim:g}of this.batches)y.forEach((b,_)=>{const{point:z,size:S,flightSize:T,yaw:M}=Et[b],k=p+b*bi/Et.length+.75,F=b%2?.88:1.02,C=Math.sin(k)*m*F,L=Math.cos(k)*v*F,P=.36+Math.sin(b*2.4)*1.25+Math.sin(t*.76+b)*.12,D=Math.sin(t*(1.17+b%5*.11)+b*1.873)*ut(.095,.38,o),Q=Os(a-(z.y+3.43)/6.64,-.05,.17),E=ut(Q,1,o)*l,$=ut(S,T,o)*E,H=o*(1-o)*(1-o),X=(H*(2.6+b%5*.55)+s.y*l*1.5)/Math.max(.35,Math.hypot(z.x,z.z));this.pose.position.set(ut(z.x,C*h+L*f,o)+z.x*X,ut(z.y,P,o)+H*(1.3+z.y*.66),ut(z.z,L*h-C*f,o)+z.z*X),this.pose.position.toArray(this.anchors,b*3),this.pose.rotation.set(0,M+o*Math.sin(t*.62+b)*1.2,D,"YXZ"),this.pose.translateY(-ds*$),this.pose.scale.setScalar($),this.pose.updateMatrix(),w.setMatrixAt(_,this.pose.matrix),g.setMatrixAt(_,this.pose.matrix),c.setXYZ(b,this.pose.position.x+f*.125*$,this.pose.position.y+ut(.013,.13*$,o),this.pose.position.z+h*.125*$),u.setX(b,E*ut(1,.59+.41*(1+Math.cos(k))/2,o))}),w.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;c.needsUpdate=u.needsUpdate=!0}}const Yo=1e6,Qt=1e3,zi=6,Xt=12,Zo=new te(2,2),ts=new po,Ko=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,es=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${mi}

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
    return ${zi}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${Xt-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${Xt-1}.;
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
  }`;function ss(i,t,e=!1){const s=new Ie,a=new q({glslVersion:cs,uniforms:t,vertexShader:Ko,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:e?it:mo,transparent:e}),r=new J(Zo,a);return r.frustumCulled=!1,s.add(r),s}function is(i,t,e){return new fo(i,t,{depthBuffer:!1,...e})}class Jo{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new B(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new B(.69,.11,.34)},uHigh:{value:new B(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};const e=t.getContext();this.gpu=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>is(Qt,Qt,{type:go,minFilter:$s,magFilter:$s})),t.setRenderTarget(this.buffers[0]),this.gpu=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=ss(`${es}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${Qt} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Ie,this.glowScene.add(this.glow),this.glowBuffer=is(1,1),this.blurBuffer=is(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Zt}},this.spread=ss(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Zt}},this.composite=ss(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){const t=new hs,e=[],s=[],a=6,r=7;for(let n=0;n<=r;n++)for(let c=0;c<=a;c++){if(e.push(n/r,c/a*2*Math.PI,0),n===r||c===a)continue;const u=n*(a+1)+c,p=u+a+1;s.push(u,p,u+1,u+1,p,p+1)}t.setAttribute("position",new W(new Float32Array(e),3)),t.setIndex(s);const o=zi*Xt;t.instanceCount=(me-1)*o;const l=new J(t,new q({uniforms:this.uniforms,glslVersion:cs,vertexShader:`${es}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${Xt}.);
          float sprig = mod(index, ${Xt}.);
          bool interior = sprig == ${Xt-1}.;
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
        }`}));return l.frustumCulled=!1,l}createPoints(t){const e=new hs;e.setAttribute("position",new W(new Float32Array(3),3)),e.instanceCount=0;const s={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},a=new q({uniforms:s,glslVersion:cs,transparent:!0,blending:it,depthTest:!t,depthWrite:!1,vertexShader:`${es}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${Qt}, index / ${Qt}), 0) : target(id, noise);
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
        }`}),r=new gt(e,a);return r.frustumCulled=!1,r}resize(t,e,s,a){this.uniforms.uDpr.value=s,this.uniforms.uScreen.value=Math.min(t,e)*s,this.glow.material.uniforms.uGlowDpr.value=a*s,this.glowBuffer.setSize(Math.ceil(t*s*a),Math.ceil(e*s*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,e,s,a,r){const o=this.renderer,l=this.uniforms.uCanopyBlend.value;if(this.points.visible=l<1,this.boughCores.visible=l<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,l>=1){this.previousCount=0,o.render(t,e);return}if(this.gpu){const n=this.buffers[this.index];n.scissor.set(0,0,Qt,Math.ceil(s/Qt)),n.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(n),o.render(this.simulation,ts),this.uniforms.uPositions.value=n.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(a),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,e),o.setRenderTarget(this.blurBuffer),o.render(this.spread,ts),o.setRenderTarget(null),o.render(t,e),o.autoClear=!1,o.render(this.composite,ts),o.autoClear=!0}}const he=new B;function lt(i,t,e,s,a,r){const o=2*Math.PI*a/4,l=Math.max(r-2*a,0),n=Math.PI/4;he.copy(t),he[s]=0,he.normalize();const c=.5*o/(o+l),u=1-he.angleTo(i)/n;return Math.sign(he[e])===1?u*c:l/(o+l)+c+c*(1-u)}class bs extends ui{constructor(t=1,e=1,s=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(t/2,e/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:a,radius:r},o===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const n=new B,c=new B,u=new B(t,e,s).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=p.length/6,v=new B,y=.5/o;for(let w=0,g=0;w<p.length;w+=3,g+=2)switch(n.fromArray(p,w),c.copy(n),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),p[w+0]=u.x*Math.sign(n.x)+c.x*r,p[w+1]=u.y*Math.sign(n.y)+c.y*r,p[w+2]=u.z*Math.sign(n.z)+c.z*r,f[w+0]=c.x,f[w+1]=c.y,f[w+2]=c.z,Math.floor(w/m)){case 0:v.set(1,0,0),h[g+0]=lt(v,c,"z","y",r,s),h[g+1]=1-lt(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),h[g+0]=1-lt(v,c,"z","y",r,s),h[g+1]=1-lt(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),h[g+0]=1-lt(v,c,"x","z",r,t),h[g+1]=lt(v,c,"z","x",r,s);break;case 3:v.set(0,-1,0),h[g+0]=1-lt(v,c,"x","z",r,t),h[g+1]=1-lt(v,c,"z","x",r,s);break;case 4:v.set(0,0,1),h[g+0]=1-lt(v,c,"x","y",r,t),h[g+1]=1-lt(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),h[g+0]=lt(v,c,"x","y",r,t),h[g+1]=1-lt(v,c,"y","x",r,e);break}}static fromJSON(t){return new bs(t.width,t.height,t.depth,t.segments,t.radius)}}const bt=.642,et=.647,ht=.155,pt=.085,Zs=Math.PI/4,{lerp:Ae,smoothstep:Ks}=vs,Bt=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(i=>({...i,footprint:.346*Math.hypot(i.size[0],i.size[2])+.042}));function ta(i,t){return Bt.reduce((e,{x:s,z:a,footprint:r})=>Math.max(e,s*i+a*t+r),0)}const ea=Math.max(...Bt.map(({x:i,z:t,footprint:e})=>Math.hypot(i,t)+e));function Js(i,t,e){const s=[],a=[],r=[],o=[];for(let c=0;c<=i;c++){const u=c/i,[p,f,h,m,v=[0,Math.sin(m),Math.cos(m)]]=t(u);for(let y=0;y<=4;y++){const w=2*y/4-1,g=e(u)*w,b=(1-w*w)*.014*Math.sin(Math.PI*u);s.push(p+v[0]*g,f+v[1]*g+Math.cos(m)*b,h+v[2]*g-Math.sin(m)*b),a.push(w*.5+.5,u);const _=.74+.43*w*w+.15*Math.sin(u*17+w*2.4);if(r.push(_,_*.99,_*.96),c===0||y===4)continue;const z=(c-1)*5+y,S=z+4+1;o.push(z,z+1,S,S,z+1,S+1)}}const n=new st;return n.setAttribute("position",new W(new Float32Array(s),3)),n.setAttribute("uv",new W(new Float32Array(a),2)),n.setAttribute("color",new W(new Float32Array(r),3)),n.setIndex(o),n.computeVertexNormals(),n}function ti(i){const t=i.map(s=>s.index?s.toNonIndexed():s),e=fi(t);for(const s of t)s.dispose();for(const s of i)s.index&&s.dispose();return e}function sa(){const i=(n,c,u,p,f,h,m)=>new bs(n,c,u,2,p).translate(f,h,m),t=bt+.045,e=i(bt,et-ht,bt,.022,0,(et-ht)/2,0),s=e.groups.find(({materialIndex:n})=>n===2),a=[];for(let n=0;n<e.attributes.position.count;n++)(n<s.start||n>=s.start+s.count)&&a.push(n);e.setIndex(a),e.clearGroups();const r=i(t,ht,t,.023,0,et-ht/2+.003,0),o=[i(t,.009,pt,.003,0,et+.005,0),i(pt,.009,t,.003,0,et+.008,0),i(pt,.052,pt*.78,.017,0,et+.03,0)],l=[];for(const n of[-1,1]){const c=n*(bt/2+.004),u=n*(t/2+.003),p=et-ht;o.push(i(.011,p,pt,.004,c,p/2,0),i(pt,p,.011,.004,0,p/2,c),i(.01,ht,pt,.004,u,et-ht/2,0),i(pt,ht,.01,.004,0,et-ht/2,u));for(const h of[.014,p,et-.012]){const m=h>=p?t:bt,v=n*(m/2-.004);l.push(i(m,.009,.009,.003,0,h,v),i(.009,.009,m,.003,v,h,0))}for(const h of[-1,1])l.push(i(.011,p-.018,.011,.003,n*(bt/2-.005),p/2,h*(bt/2-.005))),l.push(i(.008,ht-.027,.008,.003,n*(t/2-.009),et-ht/2,h*(t/2-.009)));const f=n>0?.298:.28;o.push(Js(42,h=>{const m=h*2*Math.PI,v=Math.cos(m),y=Math.sin(m),w=.36,g=Math.cos(w),b=Math.sin(w),_=f*.48,z=.056,S=-_*v,T=z*y,M=new B(n*(-v*z*g-y*_*b),-v*z*b+y*_*g,.062+.024*Math.cos(m*2)).normalize().toArray();return[n*(.159+S*g-T*b),et+.079+S*b+T*g,.064*y+n*.023*(1-v),n*(.35+.71*y),M]},h=>pt*(.28+.14*Math.sin(Math.PI*h))).rotateY(-Zs)),o.push(Js(18,h=>[n*h*(f+.014),et+.024+.03*Math.sin(Math.PI*h)-h*h*.019,h*(n>0?.146:.11),n*(.29+h*.53)],h=>pt*(h>.9?.22:.37)).rotateY(-Zs))}for(const n of o)n.attributes.color||n.setAttribute("color",new W(new Float32Array(n.attributes.position.count*3).fill(1),3));return{shell:e,lid:r,bands:ti(o),frame:ti(l)}}function ia(i,t){const e=Math.round(215*t**1.4),s=[],a=[],r=new Jt(i);for(let n=0;n<e;n++){const c=n%3-1,u=n>=e*.8,p=n%2?-1:1,f=n*47%223/223,h=n*61%223/223,m=u?p*(.177+f*.119):(f-.5)*.519+.033*c,v=u?p*(.18+h*.113):(h-.5)*.528+.012*c,y=n*97%223/223,w=u?.068+y*.369:.042+Math.pow(y,1.24)*.435;s.push(m,w,v);const g=n%14===0?10.8:4+n%13*.44;a.push(g*(1-.32*y),n*1.43,.53+.46*(n*11%17)/16,Number(u))}const o=new st;o.setAttribute("position",new W(new Float32Array(s),3)),o.setAttribute("aStar",new W(new Float32Array(a),4));const l=new gt(o,new q({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new B(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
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
      }`}));return l.renderOrder=3,l}function oa(){const i=bt/2-.015,t=et-ht-.001,e=new ui(i*2,t,i*2).translate(0,t/2,0),s=new J(e,new q({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:{value:0},uTint:{value:new B(1,.77,.69)},uEye:{value:new B}},vertexShader:`varying vec3 vLocal;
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
      }`}));return s.renderOrder=2,s}function aa(i){const t=new te(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),e=new J(t,new q({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:i,uTint:{value:new B(.91,.66,.61)},uRibbon:{value:new B(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return e.renderOrder=1,e}function ra(i){const e=new te(2.3,1.15).translate(0,-.575,.2),s=new J(e,new q({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:i,uTint:{value:new B(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return s.renderOrder=1,s}const na=sa();class la extends Kt{constructor(t,e,s,a){super(),this.layout=s,this.restAngle=Math.atan2(s.x,s.z),this.restRadius=Math.hypot(s.x,s.z),this.phone=e,this.phase=a*2.4,this.satin=new Jt,this.grounded={value:0},this.contact=aa(this.grounded),this.longLight=ra(this.grounded),this.reflection=new Kt,this.reflection.position.set(s.x,V,s.z),this.reflection.add(this.contact,this.longLight);const[r,o,l]=s.size,n=Math.sqrt(r*l);this.contact.scale.set(n,1,.66+.34*s.glow),this.longLight.scale.set(n,o,1),this.glass=us({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:e,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=us({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:e,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new ci({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:ms,vertexColors:!0}),this.frame=new di({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});const{shell:c,lid:u,bands:p,frame:f}=na;this.shell=new J(c,this.glass),this.lid=new J(u,this.lidGlass),this.ribbon=new J(p,this.gold),this.edges=new J(f,this.frame),this.edges.renderOrder=1,this.sparks=ia(t.spark.color,s.glow),this.lantern=oa(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,e,s){this.gold.color.set(this.layout.ribbon[t?0:e?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":e?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":e?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":e?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(s).lerp(new B(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(s,.22),this.longLight.material.uniforms.uTint.value.copy(s).lerp(new B(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(s).lerp(new B(1,.84,.72),.72)}update(t,e,s,a,r,o,l){const{x:n,z:c,yaw:u,lean:p,glow:f,rise:h,inner:m,size:[v,y,w]}=this.layout,g=Ks(1-a,.012,.988),b=Math.max(r,g),_=this.restAngle+g*s,z=Math.sin(_),S=Math.cos(_),{sin:T,cos:M,radiusX:k,radiusZ:F}=e,C=z*M-S*T,L=S*M+z*T,P=Ae(this.restRadius,k*(m?.73:.99),g),D=Ae(this.restRadius,F*(m?.62:.78),g),Q=b*Ae(1,this.phone?.69:.84,g),E=m?g*Ae(1.29,1,g):g,$=p*(1-g),H=u+g*(2*Math.sin(s+this.phase)),U=Math.abs(Math.sin($))*bt/2*(v*Math.abs(Math.sin(H))+w*Math.abs(Math.cos(H)))*Q;this.position.set(C*P*M+L*D*T,V+U+E*(h+Math.sin(t*.81+this.phase)*.11),L*D*M-C*P*T),this.rotation.set($,H,0),this.scale.set(v*Q,y*Q,w*Q),this.visible=b>.015,this.grounded.value=f*r*Ks(a,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=b*.82,this.lantern.material.uniforms.uAlpha.value=b*(.37+.63*f),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(o.x-n*l,o.z-c*l)}}function ha(i,t=!1){const e=new Ie,s=new J(new gs(20,32,16),new q({side:vo,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));e.add(s);const a=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[m,v,y]of a){const w=new J(new te(...v),new di({color:new Jt(...y),side:2}));w.position.fromArray(m),w.lookAt(0,0,0),e.add(w)}const r=t?140:260,o=new Float32Array(r*3),l=new Float32Array(r*3);let n=4127;const c=()=>(n=n*1664525+1013904223>>>0)/4294967296;for(let m=0;m<r;m++){const v=c()*1.4-.45,y=c()*Math.PI*2,w=Math.sqrt(1-v*v)*9;o.set([Math.cos(y)*w,v*9,Math.sin(y)*w],m*3);const g=c()<.7,b=3+c()*9;l.set(g?[b,b*.82,b*.55]:[b*.6,b*.82,b],m*3)}const u=new st;u.setAttribute("position",new W(o,3)),u.setAttribute("color",new W(l,3));const p=new gt(u,new q({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));e.add(p);const f=new to(i),h=f.fromScene(e,0,.1,30,{size:t?128:256});return f.dispose(),e.traverse(m=>{m.geometry?.dispose(),m.material?.dispose()}),h}const ca=Math.PI*2;function _i(i){return()=>(i=1664525*i+1013904223>>>0,i/4294967296)}function ua(i){const t=13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i);return[16*Math.sin(i)**3/5.6,t/5.55+.46]}const de=Array.from({length:257},(i,t)=>ua(t/256*ca)),Rt=[0];for(let i=1;i<de.length;i++){const[t,e]=de[i],[s,a]=de[i-1];Rt.push(Rt[i-1]+Math.hypot(t-s,e-a))}function ki(i){const t=i*Rt[256];let e=0,s=256;for(;s-e>1;){const r=e+s>>>1;Rt[r]<t?e=r:s=r}const a=(t-Rt[e])/(Rt[s]-Rt[e]);return de[e].map((r,o)=>r+(de[s][o]-r)*a)}function da(){const i=_i(2736),t=520,e=new Float32Array(t*3),s=new Float32Array(t);for(let l=0;l<t;l++)e.set([(i()-.5)*19,(i()-.5)*14,i()*16-10],l*3),s[l]=i()**4;const a=new st;a.setAttribute("position",new W(e,3)),a.setAttribute("aSize",new W(s,1));const r=new q({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:it,vertexShader:`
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
    `}),o=new gt(a,r);return o.frustumCulled=!1,o}const Yt=2*Math.PI;Array.from({length:10},(i,t)=>{const e=t*Yt/10,s=t%2?.39:1;return[Math.sin(e)*s,Math.cos(e)*s]});function Si(i){const t=i();if(t<.22){const f=i()*Yt,h=Math.pow(i(),1.3)*.24;return[Math.cos(f)*h,Math.sin(f)*h]}const e=Math.floor(i()*8),s=e%2===0,a=s?e===0||e===4?1.15:1.02:.78,r=s?.17:.125,o=e*Yt/8,l=Math.sin(o),n=Math.cos(o);if(t<.56){const f=i()<.5?-1:1,h=Math.pow(i(),.92),m=.12+h*(a-.12),v=(1-h)*r,y=(i()-.5)*.014;return[l*m+n*(f*v+y),n*m-l*(f*v+y)]}if(t<.76){const f=i()<.5?-1:1,h=Math.pow(i(),.95),m=.12+h*(a-.12),v=(1-h)*r*Math.pow(i(),.7);return[l*m+n*f*v,n*m-l*f*v]}if(t<.89){const f=(e+1)*Yt/8,h=i(),m=s?.36:.29,v=s?.29:.36,y=Math.sin(o)*m*(1-h)+Math.sin(f)*v*h,w=Math.cos(o)*m*(1-h)+Math.cos(f)*v*h;return[y+(i()-.5)*.012,w+(i()-.5)*.012]}const c=(e+.5)*Yt/8,p=.16+Math.pow(i(),.95)*.3;return[Math.sin(c)*p+(i()-.5)*.008,Math.cos(c)*p+(i()-.5)*.008]}function Ti(i,t,e=!1){const[s,a]=ki((i+.5)/t),r=i*.61803398875%1,o=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,l=e?.67+.33*r:i%5?.78+.22*r:.3+.48*Math.sqrt(o);return[s*.35*l,((a-.46)*(5.55/16)+.125)*l]}function pa(i,t){const e=i%6,s=e*Yt/6,a=Math.floor(i/6),r=(a*.61803398875+e*.133)%1-.5,o=a%6,l=(Math.floor(a/6)+.5)/Math.ceil(t/36);let n=r*.1,c=.035+.97*l;if(o>=2){const u=o>=4;n=(o%2?1:-1)*(u?.225:.27)*l+r*.068,c=(u?.64:.36)+(u?.19:.215)*l}return[Math.sin(s)*c+Math.cos(s)*n,Math.cos(s)*c-Math.sin(s)*n]}const ps=i=>i==="heart"||i==="snowflake";function Ci(i,t,e=i==="star"?2400:ps(i)?2880:1450){const s=_i(937153),a=new Float32Array((e+1)*3),r=new Float32Array(e+1),o=i==="heart"?Ti:pa,l=ps(i);r[0]=-1;for(let c=1;c<=e;c++){const[u,p]=i==="custom"&&t?.length?t[Math.floor(s()*t.length)]:l?o(c-1,e):Si(s);a.set([u,p,(s()-.5)*(l?.004:.012)],c*3),r[c]=s()}const n=new st;return n.setAttribute("position",new W(a,3)),n.setAttribute("seed",new W(r,1)),n}function ei(i,t,e){const s=new q({transparent:!0,depthWrite:!1,depthTest:!1,blending:it,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new B(1,.72,.44)},flare:{value:1},bold:{value:ps(i)?1:0},...e},vertexShader:`attribute float seed;
      uniform float time, dpr, flare, bold;
      varying float vSeed, vLight;
      ${e?`${It}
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
      }`}),a=new gt(Ci(i,null,t),s);return a.frustumCulled=!1,a}async function lr(i){const t=await createImageBitmap(i),e=document.createElement("canvas");e.width=e.height=72;const s=e.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(t.width,t.height),r=t.width*a,o=t.height*a;s.drawImage(t,(72-r)/2,(72-o)/2,r,o),t.close();const l=s.getImageData(0,0,72,72).data,n=[];for(let y=0;y<72;y++)for(let w=0;w<72;w++){const g=(y*72+w)*4;l[g+3]>128&&Math.min(l[g],l[g+1],l[g+2])<235&&n.push([w,y])}if(n.length<12){for(let y=0;y<5184;y++)l[y*4+3]>128&&n.push([y%72,Math.floor(y/72)]);if(n.length>r*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(n.length<12)throw new Error("The shape has too few visible pixels.");const c=n.map(([y])=>y),u=n.map(([,y])=>y),p=Math.min(...c),f=Math.min(...u),h=Math.max(...c),m=Math.max(...u),v=Math.max(h-p,m-f,1)/2;return n.map(([y,w])=>[Math.round((y-(p+h)/2)/v*1e3)/1e3,Math.round(((f+m)/2-w)/v*1e3)/1e3])}function vt(i,t,e){let s=9241;const a=()=>(s=s*1664525+1013904223>>>0)/4294967296,r=new Float32Array(i*t);for(let l=0;l<i;l++)r.set(e(a,l),l*t);const o=new st;return o.setAttribute("position",new W(new Float32Array(i*3),3)),o.setAttribute("seed",new W(r,t)),o}function yt(i,t,e,s){const a=new gt(i,new q({uniforms:t,vertexShader:e,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:it}));return a.frustumCulled=!1,a}const Ai=132e3,si=6,fa=7.8,ma=Bt.map(({x:i,z:t,size:e,footprint:s})=>`vec4(${i.toFixed(3)}, ${t.toFixed(3)}, ${(s-.08).toFixed(3)}, ${(.647*e[1]).toFixed(3)})`).join(", "),ga=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Bt.length}] = vec4[${Bt.length}](${ma});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Bt.length}; i++) {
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
  }`;function va(){const i=yt(vt(Ai,4,(t,e)=>[e%si,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new B},uReach:{value:0},uGain:{value:0},uTint:{value:new B(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${ga}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${fa.toFixed(1)} + seed.x / ${si.toFixed(1)});
      float radius = .24 + (6.46 + uReach * smoothstep(.17, .73, age)) * age;
      float edge = seed.z + fract(seed.y * 4379.) - 1.;
      float grains = step(.19, fract(seed.z * 127.));
      float angle = seed.y * 6.283185;
      float band = mix(.20, .69, age) * mix(1.8, 1., grains);
      float r = radius + edge * band + .038 * sin(3. * angle + seed.x + age * 2.);
      vec3 p = vec3(cos(angle) * r, ${V.toFixed(2)}, sin(angle) * r);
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
    }`);return i.material.depthTest=!0,i}const Le=6,ya=4200;function fs(){const i=vt(ya*Le,4,(t,e)=>{e%Le===0&&(fs.seed=[t(),t(),t(),t()]);const[s,a,r,o]=fs.seed;return[s,a,r,e%Le+o*.5]});return yt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new B(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${mi}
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
      float trail = 1. - k / ${Le}.;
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
    }`)}function xa(i){let e=71312;const s=()=>(e=e*1664525+1013904223>>>0)/4294967296,a=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(555),l=new Float32Array(185);for(let c=0;c<185;c++){const u=Math.min(me-1,Math.floor(me*(1-s()**.58))),p=s()<.72,f=p?.86+.2*s():.48+.38*s(),h=Do(u,f,s()*Math.PI*2);a.set(h,c*3),r.set(c%4?[1,.95,.96]:[1,.92,.82],c*3),o.set([s()*32,p?18.6+s()**1.9*20:12+s()**2.2*14,.45+s()*1.8],c*3),l[c]=p?1.07:.96}const n=gi(o,r,a,i);return n.geometry.attributes.visibility.array.set(l),n.material.depthTest=!1,n.material.uniforms.uFloor.value=.44,n}function wa(){return yt(vt(2048,3,(t,e)=>[e%4,Math.floor(e/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function ba(){return yt(vt(100,4,i=>[i(),i(),i(),i()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const Li=1100;function Ma(){const i=vt(Li,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return yt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function za(i){const t=vt(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return yt(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new B(1,.5,.6)},uHigh:{value:new B(1,.85,.6)},...i},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    ${It}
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
    }`)}function _a(){const i=vt(900,4,t=>{const e=t()*1.7-.7,s=t()*6.2832,a=Math.sqrt(1-e*e);return[Math.cos(s)*a,e,Math.sin(s)*a,t()]});return yt(i,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new B(0,3.5,0)}},`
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
    }`)}const ka="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Fi=7e3;function Sa(){const i=vt(Fi,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return yt(i,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new B(1,.5,.6)},uHigh:{value:new B(1,.85,.6)}},`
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
    }`)}const Fe=20,ii=12;function Ta(i,t){let e=48271;const s=()=>(e=e*1664525+1013904223>>>0)/4294967296,a=[],r=Fe+ii,o=[],l=[],n=2,c=Ze.length-3,u=(_,z,S,T)=>{const M=wi(_,z,S,T),k=.78;for(const F of a)if(F.distanceTo(M)<k)return null;return M},p=(_,z,S=s)=>{a.push(_);const T=z?.145+.048*S():.125+.042*S(),M=S()*Math.PI*2,k=(S()-.5)*(z?.35:.28),F=z?t?210:240:t?300:380;o.push({anchor:_,isStar:z,size:T,phase:M,tilt:k,particles:F})};for(let _=0;_<r;_++){const z=_<Fe,S=z?_/Fe:(_-Fe)/ii,T=n+(z?S:(S+.14)%1)*(c-n);let M=null;for(let k=0;k<28&&!M;k++){const F=Math.max(n,Math.min(c,Math.round(T+(s()-.5)*1.6))),C=Ze[F][2],L=Math.floor((_*1.618034*C+k*.618*C)%C),P=.9+.16*s(),D=.08+.08*s();M=u(F,L,P,D)}M?p(M,z):l.push({isStar:z,tierFloat:T})}for(const{isStar:_,tierFloat:z}of l){const S=Array.from({length:c-n+1},(M,k)=>n+k).sort((M,k)=>Math.abs(M-z)-Math.abs(k-z));let T;for(const M of S){for(let k=0;k<Ze[M][2]&&!T;k++)T=u(M,k,1,.12);if(T)break}T&&p(T,_,()=>.5)}const f=o.reduce((_,z)=>_+z.particles,0),h=new Float32Array(f*3),m=new Float32Array(f*3),v=new Float32Array(f*4),y=new Float32Array(f);let w=0;for(const _ of o)for(let z=0;z<_.particles;z++){const[S,T]=_.isStar?Si(s):Ti(z,_.particles,!0);h[w*3]=_.anchor.x,h[w*3+1]=_.anchor.y,h[w*3+2]=_.anchor.z,m[w*3]=S,m[w*3+1]=T,m[w*3+2]=0,v[w*4]=_.size,v[w*4+1]=_.phase,v[w*4+2]=_.tilt,v[w*4+3]=_.isStar?1:0,y[w]=s(),w++}const g=new st;g.setAttribute("position",new W(h,3)),g.setAttribute("localPos",new W(m,3)),g.setAttribute("meta",new W(v,4)),g.setAttribute("seed",new W(y,1));const b=new gt(g,new q({transparent:!0,depthWrite:!1,depthTest:!0,blending:it,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new B(1,.86,.88)},...i},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      ${It}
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
      }`}));return b.frustumCulled=!1,b.renderOrder=1,b}function Ca(){const t=vt(2e4,4,(e,s)=>[s/2e4,e(),e(),e()]);return yt(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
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
    }`)}const St=4801,Ut=92,oi=.048,ai=10.6;class Aa extends gt{constructor(t,e){const s=new yo(Array.from({length:145},(n,c)=>{const u=c/144,p=2.6-u*4.18*2*Math.PI,f=.16+2.84*(1-.95*u**1.15)**1.18;return new B(Math.cos(p)*f,-2.99+6.02*u,Math.sin(p)*f)}));s.arcLengthDivisions=1024;const a=St+Ut+1,r=new Float32Array(a*3);s.getSpacedPoints(St-1).forEach((n,c)=>n.toArray(r,c*3));const o=new Float32Array(a*2);for(let n=0;n<St;n++)o[n*2+1]=n/(St-1);o[St*2]=2;for(let n=1;n<=Ut;n++)o.set([1,n/Ut],(St+n)*2);const l=new st;l.setAttribute("position",new W(r,3).setUsage(pe)),l.setAttribute("style",new W(o,2)),super(l,new q({transparent:!0,depthWrite:!1,depthTest:!0,blending:it,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:t?.89:1},...e},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        ${It}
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
            * smoothstep(0., .016, uTravel - style.y * ${oi});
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
        }`})),this.frustumCulled=!1,this.curve=s,this.sample=new B}update(t,e){if(this.visible=e>.01,!this.visible)return;const s=t%ai/ai;this.material.uniforms.uTravel.value=s,this.material.uniforms.uAlpha.value=e;const a=this.geometry.attributes.position;for(let r=0;r<=Ut;r++)this.curve.getPointAt(Math.max(0,s-r/Ut*oi),this.sample).toArray(a.array,(St+r)*3);a.clearUpdateRanges(),a.addUpdateRange(St*3,(Ut+1)*3),a.needsUpdate=!0}}function La(){const i=vt(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return yt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Pi(i,t,e,s){const a=new st;a.setAttribute("position",new W(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const r=new J(a,new q({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:it,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${i.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return r.frustumCulled=!1,r}function Fa(){const i=new te(15,15).rotateX(-Math.PI/2).translate(0,V-.004,0);return new J(i,new q({transparent:!0,depthWrite:!1,blending:it,uniforms:{uAlpha:{value:0},uLow:{value:new B},uHigh:{value:new B}},vertexShader:`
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
      }`}))}function Pa(){const i=Pi(3.4,3.7,{uAlpha:{value:0},uLow:{value:new B},uHigh:{value:new B}},`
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
    }`);return i.position.y=-.1,i}function Ea(){return Pi(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new B(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}const os=new B(1,1,1),Qa=new B(1,.82,.77),Be=2300,Ei=3850,Pe=Be+Ei+450,Da={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},as=16.62,rs=Math.tan(Math.PI*35/360),ri=.002,Ra=1.57,{clamp:at,damp:Dt,euclideanModulo:$a,lerp:K,smoothstep:G}=vs;class Qi{constructor(t,e,s={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.phone=!!s.phone;const a=Ns[s.materialPreset]??Ns[Vo];if(this.renderer=new eo({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new Ie,this.environment=ha(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new xo(35,1,.1,75),this.field=new Jo(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.flight={uWeights:this.field.uniforms.uWeights,uFlightTime:this.field.uniforms.uTime,uFlightWidth:{value:1},uFlightScale:{value:1}},this.fir=new qo(this.phone,this.field.uniforms,this.flight,s.still,o=>this.prepare(o)),this.targetWeights=new B(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new Kt,this.world.add(this.display),this.air=da(),this.world.add(this.air),this.wakes=wa(),this.stars=Array.from({length:5},()=>ei("star",350)),this.topper=ei("heart",void 0,this.flight),this.swirl=Ma(),this.streaks=za(this.flight),this.burst=_a(),this.galaxy=Sa(),this.ribbons=Ca(),this.ribbons.material.depthTest=!0,this.track=new Aa(this.phone,this.flight),this.ornaments=new Xo(a,this.phone),this.boughs=xa(this.flight),this.motifs=Ta(this.flight,this.phone),this.streams=fs(),this.rings=va(),this.firework=ba(),this.flies=La(),this.glow=Pa(),this.mirror=Fa(),this.flare=Ea(),this.gifts=Bt.map((o,l)=>new la(a,this.phone,o,l)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new Zt,this.orbitGoal=new Zt,this.cameraDistance=as,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||(this.phone?24e3:14e4),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new B,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.prepare(this.world,[this.field.simulation,this.field.glowScene,this.field.spread,this.field.composite]).finally(()=>{this.previous=performance.now(),this.renderer.setAnimationLoop(o=>this.frame(o))})}async prepare(t,e=[]){if(!this.settings.still)try{const s=[t,...e.filter(Boolean)].map(a=>{const r=[];a.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});const o=this.renderer.compileAsync(a,this.camera,a===t||!a.isScene?this.world:a);for(const l of r)l.visible=!1;return o});await Promise.all(s)}catch(s){console.warn("Shader warm-up skipped.",s)}}setTopper(t,e){this.topper.geometry.dispose(),this.topper.geometry=Ci(t,e),this.topper.material.uniforms.bold.value=t==="heart"||t==="snowflake"?1:0,this.topperKind=t}setColors(t,e=!1){for(const[r,o]of[this.low,this.high].entries()){const l=Number.parseInt(t[r].slice(1),16);o.set((l>>16)/255,(l>>8&255)/255,(l&255)/255)}const s=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,a=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(const r of this.gifts)r.setPalette(s,a,this.high);e&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(Da[t])}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(const e of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(s=>s.longLight.material.uniforms)])e.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height;const t=this.phone?Ra:1;this.camera.zoom=this.frontDesign||this.phone?Math.min(1,this.camera.aspect*1.9/(16/9)*t):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign||this.phone?as:as*Math.max(1,.8/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,e){if(this.state==="cloud"){this.spinVelocity=at(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=at(this.orbitGoal.y+e*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=at(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=at(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(e=>({button:e,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,e){let s;for(const a of this.orbs)a.active&&Math.hypot(t-a.x,e-a.y)<=a.radius+11&&(!s||a.depth<s.depth)&&(s=a);return s?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(t=!0){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();const e=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height))),s=Math.max(.48,Math.round(e*this.dprScale*100)/100),a=this.weights&&this.targetWeights&&this.weights.distanceTo(this.targetWeights)>.01,r=this.renderer.getDrawingBufferSize(this.bufferSize??=new Zt),o=r.x===Math.floor(this.width*(this.dpr??s))&&r.y===Math.floor(this.height*(this.dpr??s));if(!(!t&&o&&(a||Math.abs(s-this.dpr)<.08))){this.dpr=s,this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.resizeGlow(),this.air.material.uniforms.uDpr.value=this.dpr;for(const l of[...this.stars,this.topper])l.material.uniforms.dpr.value=this.dpr;for(const l of this.fx)l.material.uniforms.uDpr.value=this.dpr}}resizeGlow(){this.field.resize(this.width,this.height,this.dpr,this.bloomScale)}adapt(t,e){if(this.settings.fixedCount||t<=0||!this.fir.children.length||(this.canopyAt??=e,e-this.canopyAt<1200)||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||e-(this.lastQuality??this.started)<275))return;this.lastQuality=e,this.intervals.sort((l,n)=>l-n);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?Yo:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=e+950):s<17.65&&e>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),r!==this.bloomScale&&this.resizeGlow(),a!==this.dprScale&&this.resize(!1)}frame(t){if(document.hidden&&!this.settings.still)return;const e=t-this.previous,s=at(e/1e3,0,.05);this.previous=t,this.paused&&(this.started+=e);const a=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,o=this.reduced?2:at((r-Be)/Ei*1.1,-.07,2);this.adapt(e,t);const l=this.burstAt===void 0?0:G(a-this.burstAt,0,4.2),n=this.showStart!==void 0,c=n?K(.95,1,l):1,u=n?K(K(-.32,.14,at(o,0,1)),0,l):0;this.orbit.x=Dt(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=Dt(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=Dt(this.sweep??0,u,3,s),this.gestureScale=Dt(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const p=-.098,f=V*this.gestureScale-p,h=this.frameDistance*c*this.zoom;this.cameraDistance=Dt(this.cameraDistance,h,n?2.2:7,s);const m=Math.asin(at((f+.46)/this.cameraDistance,-.95,.95)),v=Math.asin(at(f/this.cameraDistance+.1,-.95,.95)),y=Math.max(m,v+this.orbit.y),w=Math.sin(y),g=Math.cos(y),b=this.orbit.x+this.sweep,z=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?ta(Math.sin(b),Math.cos(b)):ea)*this.gestureScale,S=at(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),T=rs/this.camera.zoom;this.clearance=z*g+f*w+(z*w-f*g)/(T*S),this.cameraDistance=Math.max(this.cameraDistance,this.clearance*G(this.weights.x,.12,.97));const M=this.cameraDistance*g;this.camera.position.set(Math.sin(b)*M,p+w*this.cameraDistance,Math.cos(b)*M),this.camera.lookAt(0,p,0),this.camera.updateMatrixWorld();const k=this.reduced?1:1-Math.exp(-4.5*s);this.fir.children.length&&this.weights.lerp(this.targetWeights,k),this.turn=Dt(this.turn,a*.068+this.pointer*.33,3.1,s);const F=this.field.uniforms;F.uBuild.value=o,F.uTime.value=a,F.uTurn.value=this.turn,F.uWide.value=Math.max(1,this.camera.aspect/1.6),this.flight.uFlightWidth.value=this.phone?.82:Math.min(1.5,F.uWide.value),this.flight.uFlightScale.value=this.gestureScale,F.uRim.value=this.phone?.45:1,F.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1);const C=(.2+this.spinVelocity)*s;this.spin+=C,this.state!=="tree"?(this.giftTurn+=C,this.weights.x<.012&&(this.giftTurn=$a(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(b),this.carousel.cos=Math.cos(b),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*T*this.camera.aspect*(this.phone?.74:.76)),F.uLow.value.lerp(this.low,k),F.uHigh.value.lerp(this.high,k),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=Dt(this.air.material.uniforms.uSnow.value,this.snow,2,s);const L=G(o,.12,1.19);this.fir.update(L,this.weights.y+this.weights.z),F.uCanopyBlend.value=L,this.updateStars(a,o),this.updateEffects(a,o,L),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(a),this.onFrame?.(t,s,r)}updateStars(t,e){const s=e>-.046&&e<1.15,a=G(e,-.045,.03)*(1-G(e,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=e,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=a;for(const[l,n]of this.stars.entries()){const c=at(e-l*.034,0,1),u=e*Math.PI*6.5+l*Math.PI*.4+.6,p=(2.9*(1-c)**.84+.07)*(1-G(e,1.05,1.14)),f=G(e,-.045,.034);n.visible=s,n.position.set(K((l-2)*.32,Math.cos(u)*p,f),K(-.8,-3.42+6.56*c,f),Math.sin(u)*p*f),n.scale.setScalar(.25+(1-c)*.075),n.rotation.set(n.position.z*-.017,this.orbit.x,t*.6+l*2.1);const h=n.material.uniforms;h.opacity.value=a,h.time.value=t,h.flare.value=.83,h.tint.value.set(1,.85-l*.053,.49+l*.065)}const r=G(e,1.025,1.25);this.topper.visible=r>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;const o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(os,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(Qa,.78))}updateEffects(t,e,s){const a=this.weights.x,r=1-G(0,.15,this.weights.y+this.weights.z),o=G(e,1,1.3)*a,l=at(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Li*l*K(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*K(.33,1,this.snow)));const n=this.swirl.material.uniforms;n.uTime.value=t,n.uAlpha.value=G(e,.15,.9)*K(.22,1,this.snow),n.uFocus.value=this.cameraDistance;const c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=G(e,1,1.3),c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&e>=1.07&&this.burstAt===void 0&&(this.burstAt=t);const u=this.burst.material.uniforms,p=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=p>=0&&p<4.5,u.uTime.value=p,u.uClock.value=t,u.uOrigin.value.set(0,3.5,0);const f=this.field.uniforms.uLow.value,h=this.field.uniforms.uHigh.value,m=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&e>-.07&&e<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Fi*l)),m.uBuild.value=e,m.uTime.value=t;const v=this.ribbons.material.uniforms;v.uBuild.value=e,v.uTime.value=t;const y=this.cameraDistance*rs*this.camera.aspect/(this.gestureScale*this.camera.zoom);v.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,y*.89/2.75):1,v.uFine.value=this.phone?.86:1;const w=this.phone?K(.43,.57,G(this.count,24e3,105e3)):.74,g=G(e,1.1,1.19);g>0&&(this.trackStart??=t);const b=this.reduced||this.settings.still?2.2:t-(this.trackStart??t);v.uAlpha.value=G(e,.18,.92)*a*w*(1-g),this.ribbons.visible=v.uAlpha.value>.01,this.track.update(b,g*w),this.ornaments.update(t,this.carousel,this.weights,e,s);const _=this.boughs.material.uniforms;_.uTime.value=t,_.uSpin.value=this.turn,_.uAlpha.value=G(e,1,1.3)*K(.15,.05,1-a),this.boughs.visible=_.uAlpha.value>.01;const z=this.motifs.material.uniforms;z.uTime.value=t,z.uTint.value.copy(h).lerp(os,.32),z.uAlpha.value=G(e,.38,1.18)*(this.phone?.9:1),this.motifs.visible=z.uAlpha.value>.01,this.streams.visible=!1;const S=this.flies.material.uniforms;S.uTime.value=t,S.uAlpha.value=o*.34,m.uLow.value.copy(f),m.uHigh.value.copy(h);const T=this.glow.material.uniforms;T.uAlpha.value=G(e,.2,1.1)*r*(this.frontDesign?1.2:1),this.glow.visible=T.uAlpha.value>.001,T.uLow.value.copy(f),T.uHigh.value.copy(h),this.glow.quaternion.copy(this.camera.quaternion);const M=this.mirror.material.uniforms;M.uAlpha.value=o*(this.frontDesign?1.2:1),M.uLow.value.copy(f),M.uHigh.value.copy(h),this.mirror.visible=o>.01;const k=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible&&r>.001,k.uAge.value=p,k.uTime.value=t,k.uAlpha.value=r*(this.topperKind==="star"?.82:1),k.uSoft.value=this.topperKind==="star"?1:0,k.uTint.value.copy(h).lerp(os,.3);for(const P of this.gifts)P.update(t,this.carousel,this.giftTurn,a,o,this.camera.position,this.gestureScale);const F=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(Ai*(this.phone?.48:.72+.28*l))),F.uTime.value=t,F.uAlpha.value=G(e,-.06,.57)*(.15+.85*a);const C=this.phone?0:G(this.camera.aspect,1.1,2.36);F.uReach.value=2.65*C,F.uGain.value=K(this.phone?.05:.14,.42,C),F.uTint.value.copy(f).lerp(h,this.phone?.81:.68),F.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),F.uGift.value=this.gifts[0].grounded.value;const L=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&e>1.05&&a>.96&&L<1.85,this.firework.visible){const P=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:D,cos:Q}=this.carousel,E=P*(this.phone?2.75:5.2);this.firework.position.set(E*Q-5.3*D,1.6+P*.55,-5.3*Q-E*D),this.firework.material.uniforms.uTime.value=L,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){const e=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const f of this.orbs)f.active=!1,f.button.style.opacity=ri;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(s,.001),r=this.height*this.camera.zoom/(2*rs),{spin:o,sin:l,cos:n,radiusX:c,radiusZ:u}=this.carousel,p=Math.min(1,4/Math.sqrt(e));for(let f=0;f<e;f++){const h=this.orbs[f],m=f*2.39996,[v,y]=ki((f+.53)/e),w=o+f*Math.PI*2/e+.38,g=Math.sin(w),b=Math.cos(w),_=g*c,z=b*u,S=(f%3-1)*.5+Math.sin(t*.7+m)*.13,T=K(z*n-_*l,1.5+Math.cos(m+t*.42)*.33,a),M=K(_*n+z*l,v*.91,a),k=K(S,y*.9+.13,a);this.photoPosition.set(M*s,k*s,T).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const F=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const C=at(r*.48*this.gestureScale/F*p,13,this.phone?46:76);h.x=(this.photoPosition.x*.5+.5)*this.width,h.y=(-this.photoPosition.y*.5+.5)*this.height,h.radius=C,h.depth=this.photoPosition.z,h.active=s>.62&&this.state!=="tree";const L=C/45*(.28+s*.72),P=G(s,.14,.72)*K(.58+.42*G(b,-1,.78),1,a),D=g*-25*(1-a);h.button.style.transform=`translate3d(${h.x-45}px,${h.y-45}px,0) perspective(450px) rotateY(${D}deg) scale(${L})`,h.button.style.opacity=Math.max(ri,P).toFixed(3),h.button.style.zIndex=Math.round((1-h.depth)*1e4)}}}async function hr(i){const t=document.createElement("canvas"),e=new Qi({clientWidth:720,clientHeight:760},t,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return e.setColors(i.colors,!0),e.setTopper(i.topper,i.shape),e.setBackground(i.background),e.frame(e.started+1e3),await new Promise(s=>t.toBlob(s,"image/png"))}finally{e.environment.dispose(),e.renderer.dispose(),e.renderer.forceContextLoss()}}const Ba="http://www.w3.org/2000/svg",Di=/[，。！？；、：,.!?;:—…]/u,j=/\p{Script=Han}/u,Ia=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Ha=new Intl.Segmenter("zh",{granularity:"word"}),At=i=>Array.from(Ia.segment(i),({segment:t})=>t),mt=document.createElement("canvas").getContext("2d"),ee='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Ms=.3,ue=/^[，。、！？；：…）》」』】,.!?;:]+$/u,Wa=/^[（《「『【]+$/u,Ri=/\p{Script=Latin}/u,$t=document.createElement("canvas");$t.width=256;$t.height=256;const Tt=$t.getContext("2d",{willReadFrequently:!0}),Ee=new Map;let ni=-1;function Ct(i,t){if(!i||!i.trim()||!Tt||t<=0)return null;const e=document.fonts?[...document.fonts].filter(g=>g.status==="loaded").length:0;e!==ni&&(Ee.clear(),ni=e);const s=Math.round(t),a=`${i}@${s}`;if(Ee.has(a))return Ee.get(a);const r=Math.max(24,Math.ceil(s*.8)),o=Math.ceil(s*2.4+r*2),l=Math.ceil(s*2.8+r*2);$t.width<o&&($t.width=o),$t.height<l&&($t.height=l);const n=r,c=Math.ceil(r+s*1.55);Tt.clearRect(0,0,o,l),Tt.font=`${s}px ${ee}`,Tt.fillStyle="#fff",Tt.textBaseline="alphabetic",Tt.fillText(i,n,c);const u=Tt.measureText(i).width,p=Tt.getImageData(0,0,o,l).data;let f=o,h=-1,m=l,v=-1;for(let g=0;g<l;g++){const b=g*o*4;for(let _=0;_<o;_++)p[b+_*4+3]>20&&(_<f&&(f=_),_>h&&(h=_),g<m&&(m=g),g>v&&(v=g))}const y=t/s,w=h>=f?{width:u*y,left:(f-n)*y,right:(h-n)*y,top:(m-c)*y,bottom:(v-c)*y,center:((m+v)*.5-c)*y,height:(v-m)*y}:null;return Ee.set(a,w),w}const Ga={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},qa={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function rt(i,t={},e){const s=document.createElementNS(Ba,i);for(const[a,r]of Object.entries(t))s.setAttribute(a,r);return e!==void 0&&(s.textContent=e),s}function Va(i){const t=[];let e="";for(const{segment:s}of Ha.segment(i))Wa.test(s)?e+=s:ue.test(s)&&t.length?t[t.length-1]+=s:(t.push(e+s),e="");return e&&t.push(e),t}const ja=i=>i.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function ns(i,t,e,s,a,r=!1){mt.font=`${e}px ${ee}`;const o=n=>{const c=Array.from(n),u=a?c.slice(0,-1).filter(p=>j.test(p)).length*e*Ms:0;return mt.measureText(n).width+s*c.length-u},l=[];for(const n of i.split(`
`)){let c="";const u=p=>{for(const f of p){c&&o(c+f)>t&&f.trim()&&(l.push(c.trimEnd()),c="");for(const h of o(f)>t?At(f):[f])c&&o(c+h)>t&&(l.push(c.trimEnd()),c=""),(c||h.trim())&&(c+=h)}};if(!a)u(n.match(/\s+|\S+/gu)??[]);else for(const p of ja(n))if(o(c+p)<=t)c+=p;else if(o(p)<=t)l.push(c.trimEnd()),c=p;else if(r)u(Va(p));else{c.trim()&&l.push(c.trimEnd());const f=$i(p,t,e,s,a,!0);l.push(...f.slice(0,-1)),c=f.at(-1)??""}l.push(c.trimEnd())}return l}function $i(i,t,e,s,a,r=!1){const o=ns(i,t,e,s,a,r),l=o.at(-1)??"",n=At(l).length<=3||l.length<(o[0]?.length??0)*.4;if(o.length<2||!n)return o;let c=t*.45,u=t;for(let p=0;p<14;p++){const f=(c+u)/2;ns(i,f,e,s,a,r).length>o.length?c=f:u=f}return ns(i,u,e,s,a,r)}const Ua=(i,t,e,s,a)=>i.split(`
`).flatMap(r=>$i(r,t,e,s,a));function Na(i,t){const e=At(i.trimStart())[0];return e?(mt.font=`${t}px ${ee}`,mt.measureText(e).actualBoundingBoxLeft):0}function Oa(i,t){let e=!1;return At(i).flatMap(s=>{const a=e?-t*Ms:0;return e=j.test(s),[a,...Array(s.length-1).fill(0)]}).join(" ")}function Bi(i,t,e,s){i.textContent="";const a=At(t).map((g,b,_)=>{const z=b>0?_[b-1]:"";return g===","&&j.test(z)?"，":g}),r=a.some(g=>Ri.test(g)),o=r?Ct("ear",e)??Ct("ar",e)??Ct("a",e):null,l=Ct("柯",s),n=r&&o?o.bottom:l?.bottom??-s*.03,c=[];let u=0;const p=(g,b)=>j.test(g)?s:b>=0&&j.test(a[b])&&ue.test(g)?g==="，"?s*1.48:s*1.15:e,f=(g,b)=>{if(g<0||b>=a.length)return 0;const _=a[g],z=a[b];if(!_||!z||!_.trim()||!z.trim())return 0;const S=j.test(_),T=j.test(z),M=p(_,g-1),k=p(z,g),F=Ct(_,M),C=Ct(z,k);mt.font=`${e}px ${ee}`;const L=mt.measureText(" ").width,P=F?F.right-F.width:0,D=C?C.left:0,Q=L-P+D,E=!S&&!T?e*.23:e*.2;return Math.max(0,E-Q)};let h=null;const m=()=>{h=null};let v=-1,y=!1,w=e;for(let g=0;g<a.length;g++){const b=a[g],_=/^\s+$/u.test(b),z=j.test(b),S=y&&ue.test(b);if(_){m();let T=g+1;for(;T<a.length&&/^\s+$/u.test(a[T]);)T++;const M=f(v,T),k={"font-size":e};M>.2&&(k.dx=M.toFixed(2)),u!==0&&(k.dy=(-u).toFixed(2),u=0),i.append(rt("tspan",k,b)),c.push(0),y=!1,w=e;continue}if(z||S){m();const T=S&&b==="，"?s*1.48:S?s*1.15:s,M=Ct(b,T);let k=0;M&&(z&&M.height<s*.26?k=n-s*.3-M.center:k=n-M.bottom,k=Math.max(-s*.2,Math.min(s*.34,k)));let F=0;if(v>=0&&(y||ue.test(a[v]))){const P=Ct(a[v],w);if(P&&M){const D=P.width-P.right,Q=ue.test(a[v]);F=(S?s*.06:Q?s*.24:s*.1)-D-M.left}else F=-s*(S?.24:Ms)}else v>=0&&!/^\s+$/u.test(a[g-1])&&(F=s*.06);const C=k-u;u=k;const L={"font-size":T.toFixed(2),"letter-spacing":0};Math.abs(F)>.15&&(L.dx=F.toFixed(2)),Math.abs(C)>.15&&(L.dy=C.toFixed(2)),i.append(rt("tspan",L,b)),c.push(k),v=g,y=z,w=T;continue}if(!h){const T={"font-size":e};u!==0&&(T.dy=(-u).toFixed(2),u=0),h=rt("tspan",T,""),i.append(h)}h.textContent+=b,c.push(0),v=g,y=!1,w=e}return{glyphs:a,shifts:c}}function Xa(i,t,e){i.replaceChildren();const s=(t??"").trim();if(!s)return;const a=j.test(s)&&Ri.test(s),r=j.test(s)&&!a,o=r?28:30,l=rt("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),n=rt("text",{x:0,y:0,"font-family":ee,"font-size":o,class:"ink-caption-text","xml:space":"preserve"});l.append(n),i.append(l);const c=r?o:Math.round(o*.94);Bi(n,s,o,c);const u=n.getBBox(),p=Math.max(4,Math.ceil(o*.16)),f=Math.max(4,Math.ceil(o*.14)),h=Math.max(10,u.width+p*2),m=Math.max(10,u.height+f*2);l.setAttribute("viewBox",`${(u.x-p).toFixed(1)} ${(u.y-f).toFixed(1)} ${h.toFixed(1)} ${m.toFixed(1)}`);const v=e?Math.min(1,e/h):1;l.setAttribute("width",(h*v).toFixed(1)),l.setAttribute("height",(m*v).toFixed(1))}function Ya(i,t){const e=t?.[i];if(e)return e.map(r=>r.map(([o,l],n)=>`${n?"L":"M"}${(o/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=i.normalize("NFD")[0],a=qa[s]||Ga[s?.toLowerCase()];return a?a.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const li=i=>Di.test(i)?255:j.test(i)?155:/^\s+$/u.test(i)?32:71;let Za=0;class Ka{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++Za,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,e){this.content=t,this.medians=e,this.accessible.textContent=t.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(t=!1){const e=this.viewport.clientWidth-3;if(!this.content||e<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&e===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=e,this.lines=[],this.container.replaceChildren(),this.current=null;const s=rt("svg",{width:e,"aria-hidden":"true"}),a=rt("defs");s.append(a);const r=rt("g");s.append(r),this.container.append(s);const o=(u,p,f)=>{const h=p==="title",m=j.test(u)&&/\p{Script=Latin}/u.test(u),v=j.test(u)&&!m,y=ee,w=0;let g=Math.min(v?39:40,e*(v?.105:.14))+(p==="from"?2:0);if(h){mt.font=`66px ${y}`;const T=mt.measureText(u);g=66*Math.min(1,(e-22)/(Math.max(T.width,T.actualBoundingBoxRight)+66*w*u.length))}g*=f;const b=h?g*w:v?g*.02:0,_=Math.round(g*(h?1.24:v?1.32:1.25));let z=Math.min(39,e*.105)*f;if(p==="to"&&m){mt.font=`${g}px ${y}`;const S=mt.measureText(u.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,T=At(u).filter(k=>j.test(k)).length,M=S+T*z*.92+g*.6;if(M>e-16){const k=Math.max(.68,(e-16)/M);g*=k,z*=k}}return{title:h,family:y,size:g,height:_,spacing:b,chinese:v,mixed:m,hanSize:z,lines:h||p==="to"&&m?[u]:Ua(u,e-16,g,b,v)}};let l=1;for(;l>.5;l*=.94){let u=8;for(const{text:p,role:f}of this.content){if(!p)continue;const{title:h,height:m,lines:v}=o(p,f,l);f==="from"&&(u+=11*l);for(const y of v)u+=y?m:m*.65;h&&(u+=7*l),f==="to"&&(u+=6*l)}if(u<=this.viewportHeight)break}let n=0,c=0;for(const{text:u,role:p}of this.content){if(!u)continue;const{title:f,family:h,size:m,height:v,spacing:y,chinese:w,mixed:g,hanSize:b,lines:_}=o(u,p,l);p==="from"&&(n+=11*l);for(const z of _){if(!z){n+=v*.65,c+=225;continue}const S=`ink-${this.id}-${this.lines.length}`,T=rt("mask",{id:S,x:0,y:n-5,width:e,height:v+15,maskUnits:"userSpaceOnUse"}),M=rt("rect",{x:0,y:n-5,width:0,height:v+15,fill:"white"}),k=rt("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});T.append(M,k),a.append(T);const F=n+m*.9,C=p==="to"||g,L=rt("text",{x:8+Na(z,g&&j.test(At(z)[0])?b:m),y:F,"font-family":h,"font-size":m,"letter-spacing":y,class:`ink-${p}`,mask:`url(#${S})`,"xml:space":"preserve"},z);let P;C?{shifts:P}=Bi(L,z,m,g?b:m):w&&L.setAttribute("dx",Oa(z,m)),r.append(L);const D=[];let Q=0;const E=At(z);for(let $=0;$<E.length;$++){const H=E[$],U=L.getNumberOfChars(),X=L.getStartPositionOfChar(Math.min(Q,U-1))?.x??8,Y=L.getEndPositionOfChar(Math.min(Q+H.length-1,U-1))?.x??X+m*.55,ct=g&&j.test(H)?b:m;D.push({glyph:H,offset:Q,start:X,end:Y,size:ct,shift:P?P[$]??0:0,from:c,duration:li(H)}),c+=li(H),Q+=H.length}this.lines.push({label:L,completed:M,animated:k,letters:D,y:n,size:m,baseline:F,height:v,end:c,visible:-1,mask:S}),n+=v,c+=140}f&&(n+=7*l),p==="to"&&(n+=6*l)}s.setAttribute("height",Math.max(18,n+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,e){if(t.animated.replaceChildren(),this.current=e,this.paths=[],this.length=0,!e.glyph.trim())return;const s=j.test(e.glyph),a=Math.max(3,e.end-e.start),r=e.size??t.size,o=e.start-(s?0:r*.1),l=a+(s?0:r*.24),n=t.baseline+(e.shift??0)-r*(s?.88:.74),c=r*(s?1:.8);this.strokeBox={x:o,top:n,width:l,height:c};let u=Ya(e.glyph,this.medians);Di.test(e.glyph)&&(u=["M.27 .71Q.68 .68 .64 .94"]);for(const p of u){const f=rt("path",{d:p,transform:`translate(${o} ${n}) scale(${l} ${c})`,"stroke-width":s?.22:.31,visibility:"hidden"});t.animated.append(f);const h=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${h} ${h+.02}`),this.paths.push({path:f,length:h}),this.length+=h}}setElapsed(t){this.elapsed=t;let e;for(const h of this.lines){if(t>=h.end){h.visible!==h.letters.length&&(h.completed.setAttribute("width",this.width),h.animated.replaceChildren(),h.visible=h.letters.length,h.label.removeAttribute("mask"),h.label.removeAttribute("visibility"));continue}const m=h.letters.findIndex(g=>t<g.from+g.duration),v=h.letters[m];if(!v)continue;const y=t>=v.from?m:-1,w=y>=0||m>0;w!==h.label.hasAttribute("mask")&&(w?(h.label.setAttribute("mask",`url(#${h.mask})`),h.label.removeAttribute("visibility")):(h.label.removeAttribute("mask"),h.label.setAttribute("visibility","hidden"))),y!==h.visible&&(h.completed.setAttribute("width",y>0?v.start+h.size*.035:0),h.animated.replaceChildren(),h.visible=y),y>=0&&!e&&(e={line:h,letter:v})}if(!e)return;const{line:s,letter:a}=e;this.current!==a&&this.prepareGlyph(s,a);let r=this.length*Math.min(1,(t-a.from)/a.duration*1.08),o;for(const{path:h,length:m}of this.paths)h.setAttribute("visibility",r>.001?"visible":"hidden"),h.setAttribute("stroke-dashoffset",Math.max(0,m-r)),r>0&&(o={path:h,distance:Math.min(m,r)}),r-=m;if(!o)return;const l=o.path.getPointAtLength(o.distance),{x:n,top:c,width:u,height:p}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:n+l.x*u,y:c+l.y*p};const f=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function cr(i){const{medians:t}=await new Response(i.stream().pipeThrough(new DecompressionStream("gzip"))).json();return t}function ur(i,t){return Object.fromEntries([...new Set(t.join(""))].filter(e=>Object.hasOwn(i,e)).map(e=>[e,i[e]]))}const Ja={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',mute:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12 0 5 6m0-6-5 6"/>'};function ft(i){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ja[i]}</svg>`}const hi=780,tr=2200,Ii={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function ls(i){return i.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function tt(i,t,e=i){return`<button class="round-action" type="button" id="${i}" data-label="${e}">${ft(t)}</button>`}function er(i,t=!1){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${ft("sparkle")}<span>Everlight</span></div>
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
            <label data-label="color">${ft("sparkle")}
              <select id="gift-palette" data-label="color">${ls([...Object.keys(fe),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${ft("moon")}
              <select id="gift-background" data-label="background">${ls([...Object.keys(xs),"custom"])}</select>
            </label>
            <label data-label="music">${ft("volume")}
              <select id="gift-track" data-label="music">${ls([...Object.keys(ys),"custom"])}</select>
            </label>
            <label data-label="ink">${ft("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Nt).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${ft("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(Ii).map(e=>`<option value="${e}"></option>`).join("")}</select>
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
      <div class="credit-ornament" aria-hidden="true">${ft("sparkle")}</div>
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
    <audio id="gift-audio" preload="none" loop></audio>`}function dr(i,t,e,s={}){const a=Ki(),r=!!s.creator&&!a;i.classList.add("everlight"),i.dataset.device=a&&!r?"phone":"desktop",a&&(i.dataset.card="hidden"),i.dataset.view=r?"studio":"gift",i.dataset.phase=r?"complete":"credit",i.innerHTML=er(r,a&&!r);const o=d=>i.querySelector(`#${d}`),l=o("gift-stage"),n=matchMedia("(hover: hover)"),c=i.querySelector(".gift-backdrop"),u=new Ka(o("gift-letter")),p=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,f=o("memory-dialog"),h=o("gesture-dialog");e.offline&&location.protocol==="file:"&&(h.querySelector('[data-text="cameraFile"]').hidden=!1,h.querySelector('[data-text="cameraNote"]').hidden=!0,h.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(a&&!r||s.hosted)&&(o("gesture-toggle").hidden=!0);const m=o("gift-orbs"),v=o("gift-audio"),y=o("dock-settings"),w=o("swipe-hint"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,b=o("meteor-toggle"),_=i.querySelector(".shooting-star");let z=!g,S,T,M=Xe(t),k={...s.custom},F=s.medians,C,L,P,D,Q="tree",E=[];const $=new Map;let H=-1,U=null,X=0,Y=0,ct=0,se,Ht=0;const Z=d=>d==="topper"?M.language==="zh"?"树顶装饰":"Tree topper":Qe(M.language,d),_t=()=>i.dataset.view!=="studio"&&!p&&M.palette==="rose"&&M.background==="night"&&M.topper==="star"&&M.colors.every((d,x)=>d.toLowerCase()===fe.rose[x]);function Hi(){Ht=performance.now()+tr,i.dataset.chrome="shown"}function Wi(d){const x=_t();i.toggleAttribute("data-front-design",x),C&&C.setFrontDesign(x);const A=document.activeElement,I=!x||a||Q!=="tree"||D!=="complete"||d<Ht||y&&!y.hidden||f.open||h.open||i.dataset.card==="shown"||i.contains(A)&&A.matches(":focus-visible")||n.matches&&i.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";i.dataset.chrome!==I&&(i.dataset.chrome=I)}for(const d of["pointermove","pointerdown","keydown","focusin"])i.addEventListener(d,Hi,{capture:!0,passive:!0});function ge(d,x){const A=Z(x);d.dataset.label=x,d.setAttribute("aria-label",A),d.closest(".dock-actions")?d.dataset.tooltip=A:d.tagName!=="LABEL"&&(d.title=A)}function zs(){clearTimeout(S),T?.cancel()}function ie(){zs(),b.setAttribute("aria-pressed",String(z)),!(!z||document.hidden)&&(S=setTimeout(()=>{ie();const d=14+Math.random()*42,x=Math.random()<.5?d:180-d,A=22+Math.random()*20,R=Math.cos(x*Math.PI/180)*A,I=Math.sin(x*Math.PI/180)*A,N=x+180;_.style.left=`${8+Math.random()*84}%`,_.style.top=`${4+Math.random()*42}%`,_.style.width=`${70+Math.random()*150}px`,T=_.animate([{transform:`translate3d(0, 0, 0) rotate(${N}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${R}vw, ${I}vw, 0) rotate(${N}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}b.addEventListener("click",()=>{z=!z,ie()}),document.addEventListener("visibilitychange",ie),window.addEventListener("pagehide",zs),window.addEventListener("pageshow",ie),ie();function _s(){document.documentElement.lang=M.language==="zh"?"zh-CN":"en",i.querySelectorAll("[data-text]").forEach(x=>{x.textContent=Z(x.dataset.text)}),i.querySelectorAll("[data-label]").forEach(x=>ge(x,x.dataset.label));for(const x of m.children)x.setAttribute("aria-label",ze(Number(x.dataset.index)));const d={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};if(r){for(const x of o("gift-ink").options)d[x.value]&&(x.textContent=Z(d[x.value]));for(const x of o("gift-topper").options)x.textContent=Ii[x.value][M.language==="zh"?1:0]}a&&(o("credit-open").textContent=Z("tapGift")),qe(),r||(document.title=M.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let oe;function ve(){u.update(Lo(M),F),D==="awaiting-letter"?u.start():P===void 0&&u.finish()}async function He(d){const x=++X,A=await(d==="custom"?k.background:e.url(xs[d]));x===X&&(i.dataset.background=d,A&&c.style.setProperty("--scenery",`url("${A}")`),C?.setBackground(d))}async function ye(d,x=!1){const A=++ct,R=await(d==="custom"?k.music:e.url(ys[d]));if(!(A!==ct||!R)){if(v.getAttribute("src")!==R&&(v.src=R),!x)return!1;try{return await v.play(),!0}catch(I){return I.name!=="NotAllowedError"&&Wt("muteError"),!1}}}let We;async function xe(){cancelAnimationFrame(We),v.volume=0;const d=await ye(M.track,!0),x=performance.now(),A=R=>{v.volume=Math.max(0,Math.min(1,(R-x)/2e3)),v.volume<1&&(We=requestAnimationFrame(A))};return d?We=requestAnimationFrame(A):v.volume=1,d}let Ge=!1,ae;async function ks(){if(ae?.(),_t()){re();const x=new AbortController;if(ae=()=>x.abort(),await xe()||x.signal.aborted)return;const A=R=>{R.target.closest?.("#play-audio")||["Tab","Shift","Control","Alt","Meta"].includes(R.key)||(x.abort(),xe())};for(const R of["pointerdown","keydown"])window.addEventListener(R,A,{capture:!0,signal:x.signal});return}if(await xe()||g){if(r&&i.dataset.view!=="preview")return;re();return}if(r&&i.dataset.view!=="preview")return;re(),Ge=!0,i.dataset.gate="waiting",o("credit-open").hidden=!1;const d=x=>{x.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(x.key)||(ae(),xe(),re())};ae=()=>{window.removeEventListener("pointerdown",d,!0),window.removeEventListener("keydown",d,!0),Ge=!1,delete i.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",d,!0),window.addEventListener("keydown",d,!0)}function Wt(d){const x=o("input-status");x.textContent=d?Z(d):"",x.hidden=!d}function qe(){const d=o("play-audio"),x=v.paused?"play":"pause";d.innerHTML=ft(a&&!r?v.paused?"mute":"volume":x),d.toggleAttribute("data-playing",!v.paused),ge(d,x)}function Gi(){i.style.setProperty("--ink",M.ink),r&&(o("gift-ink").value=Object.keys(Nt).find(d=>Nt[d]===M.ink)??"custom",o("gift-ink-color").value=M.ink)}function Ve(){if(Gi(),!!r){o("gift-palette").value=M.palette,o("gift-low").value=M.colors[0],o("gift-high").value=M.colors[1],o("gift-colors").hidden=M.palette!=="custom";for(const[d,x,A]of[["gift-background","background",M.background],["gift-track","music",M.track],["gift-topper","shape",M.topper]]){const R=o(d);R.querySelector('option[value="custom"]').hidden=x==="shape"?!M.shape.length&&!k.shape?.length:!k[x],R.value=A}}}let Ss=M.shape;const we=()=>k.shape?.length?k.shape:Ss;function Lt(d){M=Xe({...M,...d,shape:we()}),Ve(),qt(),s.onSettings?.(M)}let Ts;function qi(){g||P!==void 0||D==="awaiting-letter"||(oe=void 0,u.start(),P=performance.now()-Pe-hi,dt("writing"))}function be(d){const x=Q==="cloud"&&d==="tree";Q=d,clearTimeout(Ts),delete i.dataset.rewrite,x&&!g&&P===void 0&&D!=="awaiting-letter"&&(i.dataset.rewrite="pending",Ts=setTimeout(()=>{delete i.dataset.rewrite,Q==="tree"&&qi()},950)),i.dataset.shape=d,C?.setState(d),m.inert=d==="tree",o("shape-heart").setAttribute("aria-pressed",String(d==="heart")),o("shape-burst").setAttribute("aria-pressed",String(d==="cloud"));const A=d==="cloud"?"gather":"burst";ge(o("shape-burst"),A),qt(),Me(null)}function Me(d){U!==d&&(U?.classList.remove("targeted"),U=d,U?.classList.add("targeted"))}const je=new pi(Me),Ue=new Co({onPose(d){if(!h.open){if(f.open){d==="fist"&&f.close();return}d==="palm"&&Q==="cloud"&&U?ke(Number(U.dataset.index)):d==="palm"?kt("cloud"):d==="fist"?kt("tree"):d==="peace"&&kt("heart")}},onOrbit(d,x){C?.orbitBy(d,x)},onScale(d){C?.scaleBy(d)},onLost(){je.reset(),Me(null)}});function Vi(d){if(window.everlightLog?.(`camera state ${d}`),d==="ready"){i.dataset.camera="ready",o("gesture-status").textContent=Z("ready");return}Gt(),Wt(d),d==="cameraModelError"&&(o("gesture-preview").hidden=!1,o("gesture-status").textContent=Z(d),i.dataset.camera="error")}function Gt(){L?.stop(),L=void 0,i.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,Ue.lose()}function ji(){a||s.hosted||(Gt(),Wt(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=Z("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),i.dataset.camera="starting",L=new zo(o("gesture-video"),async()=>{const[d,x,A,R]=await Promise.all([e.url(e.offline?Se.worker:bo),e.url(Se.loader),e.url(Se.wasm),e.url(Se.model)]);return{worker:d,settings:{loader:x,wasm:A,model:R}}},Vi,(d,x)=>Ue.receive(d,x,Q==="cloud",f.open)),L.start())}function Ui(d,x){if(!L||!C)return;const A=Ue.frame(d,x),R=o("gesture-cursor");if(R.hidden=!A||Q!=="cloud"||f.open,R.hidden){je.reset();return}const I=A.x*C.width,N=A.y*C.height;R.style.transform=`translate(${I}px, ${N}px)`;const nt=C.findOrb(I,N);je.update(nt??null,d)}function qt(){w.hidden=i.dataset.device!=="phone"||Q!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(D);const d=i.dataset.card==="shown"?"swipeDown":"swipeUp";w.dataset.text!==d&&(w.dataset.text=d,w.textContent=Z(d)),w.setAttribute("aria-expanded",String(i.dataset.card==="shown"));const x=o("letter-toggle");x.hidden=!_t(),x.setAttribute("aria-controls","gift-letter"),x.setAttribute("aria-expanded",String(i.dataset.card==="shown"))}function Ft(d){i.dataset.card=d?"shown":"hidden",d&&D==="awaiting-letter"&&(P=performance.now()-Pe,dt("letter-in")),qt()}function dt(d){D!==d&&(D=d,i.dataset.phase=d,o("show-credit").hidden=d!=="credit"&&d!=="dissolve",o("skip-show").hidden=d==="complete"||d==="awaiting-letter",_t()&&["letter-in","writing","complete"].includes(d)&&(d!=="complete"?Ft(!0):a||Ft(!1)),qt(),d==="complete"&&(oe=void 0,u.finish(),o("letter-scroll").scrollTop=0))}function re(){if(Wt(),y&&!y.hidden&&o("dock-toggle").click(),_t()&&Ft(!1),be("tree"),C?.resetView(),g){ne();return}P=performance.now(),C?.replay(P),oe=void 0,u.start(),dt("credit")}function ne(){P=void 0,C?.skip(),dt("complete"),_t()&&(Ht=0)}function Cs(d){const x=Math.min(.05,(d-(se??d))/1e3);if(se=d,Ge&&P!==void 0&&(P=d,C&&(C.showStart=d)),P!==void 0&&!document.hidden){const A=d-P;if(A<Be-200)dt("credit");else if(A<Be+100)dt("dissolve");else if(A<Pe)dt("climb");else if(a&&!_t()&&i.dataset.card==="hidden"&&!["letter-in","writing"].includes(D))P=void 0,dt("awaiting-letter");else if(A<Pe+hi)dt("letter-in");else{dt("writing"),oe??=d;const R=d-oe;u.setElapsed(R),R>=(u.total??2e3)&&ne()}}Wi(d),Ui(d,x),requestAnimationFrame(Cs)}function kt(d){(P!==void 0||D==="awaiting-letter")&&ne(),be(d)}const ze=d=>`${Z("photo")} ${d+1}`;function _e(d){const x=o("memory-caption"),A=De(d||"");if(!A){x.hidden=!0,x.replaceChildren(),x.removeAttribute("aria-label");return}x.hidden=!1,x.setAttribute("aria-label",A);const R=Math.max(180,Math.min(window.innerWidth*.72,760)-48);Xa(x,A,R)}function ke(d){if(!E[d])return;H=d;const x=E[d],A=o("memory-image");if(A.decoding="async",A.src=x.url,A.alt=x.caption||ze(d),o("memory-counter").value=`${d+1} / ${E.length}`,o("memory-previous").hidden=o("memory-next").hidden=E.length<2,_e(x.caption),f.open)return;const R=()=>{H===d&&!f.open&&f.showModal()};Promise.race([A.decode(),new Promise(I=>setTimeout(I,180))]).then(R,R)}async function Ni(d,x){try{const A=new Image;A.decoding="async",A.src=d,await A.decode();const R=Math.min(A.naturalWidth,A.naturalHeight);x.getContext("2d").drawImage(A,(A.naturalWidth-R)/2,(A.naturalHeight-R)/2,R,R,0,0,x.width,x.height),$.set(d,A)}catch{}}async function As(d){const x=++Y,A=(await Promise.all(d.map(async(I,N)=>{if(typeof I=="object"&&I){const Pt=I.url;return Pt?{url:Pt,caption:De(I.caption||"")}:null}const nt=await e.url(I);return nt?{url:nt,caption:De(M.captions?.[N]||"")}:null}))).filter(Boolean);if(x!==Y)return;E=A;for(const I of $.keys())E.some(N=>N.url===I)||$.delete(I);const R=E.map((I,N)=>{const nt=document.createElement("button");nt.type="button",nt.className="memory-orb",nt.dataset.index=N,nt.setAttribute("aria-label",I.caption?`${ze(N)}: ${I.caption}`:ze(N));const Pt=document.createElement("canvas");return Pt.width=Pt.height=192,nt.append(Pt),Ni(I.url,Pt),nt.addEventListener("click",()=>ke(N)),nt});m.replaceChildren(...R),C?.setOrbs(R),f.open&&E[H]&&_e(E[H].caption)}function Oi(d,x,A={}){const R=M,I=k;k={...k,...A},M=Xe(d),M.shape.length&&(Ss=M.shape),R.language!==M.language&&_s(),(R.topper!==M.topper||M.topper==="custom"&&I.shape!==k.shape)&&C?.setTopper(M.topper,we()),C?.setColors(M.colors),Ve(),qt(),ve(),(R.background!==M.background||I.background!==k.background)&&He(M.background),(R.track!==M.track||I.music!==k.music)&&v.hasAttribute("src")&&ye(M.track,!v.paused),x&&As(x)}if(r){o("gift-palette").addEventListener("change",d=>{const x=d.target.value,A=fe[x]??M.colors;Lt({palette:x,colors:A}),C?.setColors(A)});for(const d of["gift-low","gift-high"])o(d).addEventListener("input",()=>{const x=[o("gift-low").value,o("gift-high").value];Lt({colors:x,palette:"custom"}),C?.setColors(x)});o("gift-ink").addEventListener("change",d=>{Nt[d.target.value]?Lt({ink:Nt[d.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",d=>Lt({ink:d.target.value})),o("gift-background").addEventListener("change",d=>{Lt({background:d.target.value}),He(M.background)}),o("gift-track").addEventListener("change",d=>{Lt({track:d.target.value}),ye(M.track,!v.paused)}),o("gift-topper").addEventListener("change",d=>{Lt({topper:d.target.value}),C?.setTopper(M.topper,we())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{y.hidden=!y.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!y.hidden))})}o("play-audio").addEventListener("click",()=>{Wt(),v.paused?ye(M.track,!0):v.pause()}),v.addEventListener("play",qe),v.addEventListener("pause",qe),v.addEventListener("error",()=>Wt("muteError")),o("skip-show").addEventListener("click",ne),o("motion-toggle")?.addEventListener("click",()=>{const d=!C?.paused;C&&(C.paused=d);const x=o("motion-toggle");x.innerHTML=ft(d?"play":"pause"),x.setAttribute("aria-pressed",String(d)),ge(x,d?"motionPlay":"motionPause")}),o("letter-toggle").addEventListener("click",()=>Ft(i.dataset.card!=="shown")),i.addEventListener("keydown",d=>{d.key==="Escape"&&_t()&&!f.open&&!h.open&&i.dataset.card==="shown"&&(Ft(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",re),o("shape-heart").addEventListener("click",()=>kt(Q==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>kt(Q==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>C?.resetView()),!a&&!s.hosted&&o("gesture-toggle").addEventListener("click",()=>L?Gt():h.showModal()),o("start-camera").addEventListener("click",()=>{h.close(),ji()}),o("stop-camera").addEventListener("click",Gt),i.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>h.close()),o("memory-close").addEventListener("click",()=>f.close()),o("memory-previous").addEventListener("click",()=>ke((H+E.length-1)%E.length)),o("memory-next").addEventListener("click",()=>ke((H+1)%E.length)),f.addEventListener("click",d=>{d.target===f&&f.close()}),f.addEventListener("keydown",d=>{d.key==="ArrowLeft"&&o("memory-previous").click(),d.key==="ArrowRight"&&o("memory-next").click()}),f.addEventListener("close",()=>Me(null)),window.addEventListener("resize",()=>{f.open&&E[H]&&_e(E[H].caption)});const Vt=o("gift-world"),xt=new Map;let le,jt,Ls=-1/0;const Fs=()=>{const[d,x]=[...xt.values()];return Math.hypot(d.x-x.x,d.y-x.y)};Vt.addEventListener("pointerdown",d=>{L||d.button!==0||(Vt.setPointerCapture(d.pointerId),xt.set(d.pointerId,{x:d.clientX,y:d.clientY,x0:d.clientX,y0:d.clientY,t0:d.timeStamp}),le=xt.size===2?Fs():void 0)}),Vt.addEventListener("pointermove",d=>{if(!C||L)return;const x=xt.get(d.pointerId);if(!x){C.pointer=(d.offsetX/l.clientWidth-.5)*2;return}const[A,R]=[d.clientX-x.x,d.clientY-x.y];if(x.x=d.clientX,x.y=d.clientY,xt.size===2&&le){const I=Fs();C.zoomBy(-Math.log(I/le)/85e-5),le=I}else xt.size===1&&(a?Math.abs(x.x-x.x0)>Math.abs(x.y-x.y0)&&C.orbitBy(A/l.clientWidth,0):C.orbitBy(A/l.clientWidth,R/l.clientHeight))});const Xi=d=>{const x=xt.get(d.pointerId);if(!x||(xt.delete(d.pointerId),le=void 0,d.type!=="pointerup"||d.pointerType!=="touch"||xt.size))return;const A=Math.hypot(d.clientX-x.x0,d.clientY-x.y0);d.timeStamp-x.t0<280&&A<14&&(jt&&d.timeStamp-jt.t<340&&Math.hypot(d.clientX-jt.x,d.clientY-jt.y)<40?(jt=void 0,Ls=d.timeStamp,kt(Q==="cloud"?"tree":"cloud")):jt={t:d.timeStamp,x:d.clientX,y:d.clientY})};for(const d of["pointerup","pointercancel","lostpointercapture"])Vt.addEventListener(d,Xi);if(a){let d;w.addEventListener("click",()=>Ft(i.dataset.card!=="shown")),i.addEventListener("touchstart",x=>{d=x.touches.length===1?{x:x.touches[0].clientX,y:x.touches[0].clientY,t:x.timeStamp}:void 0},{passive:!0}),i.addEventListener("touchend",x=>{const A=x.changedTouches[0];if(!d||!A||x.touches.length)return;const R=A.clientX-d.x,I=A.clientY-d.y,N=x.timeStamp-d.t>900;d=void 0,i.dataset.view!=="studio"&&(N||Math.abs(I)<56||Math.abs(I)<Math.abs(R)*1.6||["credit","dissolve","climb"].includes(D)||f.open||Ft(I<0))},{passive:!0})}l.addEventListener("wheel",d=>{!C||d.ctrlKey||d.target.closest(".gift-dock")||(d.preventDefault(),C.zoomBy(d.deltaY*(d.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",d=>{d.timeStamp-Ls<800||!L&&!d.target.closest("button, .gift-dock")&&kt(Q==="cloud"?"tree":"cloud")}),Vt.addEventListener("contextmenu",d=>{L||(d.preventDefault(),kt(Q==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Gt);function Ps(d){r&&(i.dataset.view=d?"preview":"studio",o("leave-preview").hidden=!d,qt(),d?ks():(ae?.(),ne(),Gt(),be("tree"),v.pause()))}o("leave-preview")?.addEventListener("click",()=>Ps(!1)),_s(),Ve(),ve(),be("tree"),He(M.background),As(M.photos),r||ks();const Yi=Mo(e).then(()=>{ve(),f.open&&E[H]&&_e(E[H].caption)});return requestAnimationFrame(Cs),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{C=new Qi(l,Vt,{...s.performance,phone:a,materialPreset:p}),C.setTopper(M.topper,we()),C.setColors(M.colors,!0),C.setBackground(M.background),C.setState(Q),C.setOrbs([...m.children]),P!==void 0&&C.replay(P),s.profile&&s.profile(C)}catch(d){console.warn(d),o("stage-error").hidden=!1}})),{preview:Ps,setData:Oi,setMedians(d){F=d,ve()},fontsReady:Yi,get data(){return M}}}function pr(){const i=new URLSearchParams(location.search);return i.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:i.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:i.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:t=>{window.__everlightScene=t}}}export{Fo as M,ar as a,fe as b,ft as c,De as d,lr as e,hr as f,Xe as g,Po as h,Nt as i,Ao as j,rr as k,Lo as l,dr as m,xs as n,wo as o,pr as p,ur as q,cr as r,nr as s,ys as t,Se as v};
