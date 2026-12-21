import{_ as po,i as fo}from"./index-C9WEJwd_.js";import{S as mo,P as go,W as vo}from"./three-renderer-5bSFYzf0.js";import{i as ot,az as W,cg as ve,ay as U,V as I,bJ as at,ch as vt,ci as ee,cj as fs,j as yo,ck as xo,cl as wo,cm as bo,m as et,D as ws,aN as ie,cn as xi,C as se,co as Mo,cp as Ws,cq as zo,cr as bs,cs as Gs,ct as _o,cu as ko,cv as So,cw as To,o as te,cx as qs,cy as Vs,cz as Ms,cA as Co,cB as Ge,c4 as ms,d as Ao,aC as Lo,al as js,H as Fo,T as wi,X as bi,B as Po,cC as Eo,P as Do}from"./three-core-Co0FN-4_.js";const Qo={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Mr="fonts/hanzi-medians.bin",Nt={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task",simdLoader:"vision/vision_wasm_internal.js",simdWasm:"vision/vision_wasm_internal.wasm"},Ro=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);function Us(){try{return WebAssembly.validate(Ro)}catch{return!1}}const $o="vision/hand-worker.mjs",zr=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Bo(i){return Promise.allSettled(Object.entries(Qo).map(async([t,e])=>{const s=await i.url(e);if(!s)return;const a=new FontFace(t,`url("${s}")`);document.fonts.add(await a.load())}))}const _r={url:i=>new URL(i,new URL("/everlight/",document.baseURI)).href,async blob(i){const t=await fetch(this.url(i));if(!t.ok)throw new Error(`Could not load ${i}.`);return t.blob()}},rt=i=>globalThis.everlightLog?.(`camera: ${i}`);function Os(i){i?.getTracks().forEach(t=>t.stop())}class Io{constructor(t,e,s,a,r=!1){this.lite=r,this.video=t,this.resolveSource=e,this.onState=s,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:this.lite?{width:{ideal:320},height:{ideal:240},frameRate:{ideal:15,max:24},facingMode:"user"}:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(e){const s=e.name==="NotAllowedError"||e.name==="SecurityError";return rt(`getUserMedia failed: ${e.name} ${e.message}`),this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return Os(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer),rt("video playing");try{this.source=await this.resolveSource()}catch(e){return rt(`asset paths failed: ${e}`),this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",e=>{rt(`worker error: ${e.message||"could not load"} ${this.source.worker}`),this.useMainThread()}),t.addEventListener("message",({data:e})=>{this.worker!==t||this.closed||(e.type==="ready"?(rt("worker model ready"),clearTimeout(this.timer),this.queueFrame()):e.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(e.hands,e.time,e.scores,e.ms)):e.type==="error"&&(rt(`worker reported ${e.message||"an error"}`),this.useMainThread()))}),t.postMessage({type:"init",assets:this.source.settings}),rt(`worker started with ${JSON.stringify(this.source.settings)}`)}catch(t){rt(`worker could not start: ${t}`),this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,rt("falling back to the main thread"),this.timer=setTimeout(()=>{rt("main-thread model timed out"),this.fail("cameraModelError")},2e4);try{const{createHandDetector:t}=await po(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const e=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return e.close();this.detector=e,clearTimeout(this.timer),rt("main-thread model ready"),this.queueFrame()}catch(t){rt(`main-thread model failed: ${t?.stack||t}`),this.fail("cameraModelError")}}}deliver(t,e,s=[],a=0){this.ready||(rt("first hand frame received"),this.ready=!0,this.onState("ready"));const r=performance.now()-e;this.onStats?.({hands:t,scores:s,ms:a,latency:r}),r<900&&this.onHands(t,e)}queueFrame(){const t=e=>{if(this.closed)return;const s=this.lite?this.detector?100:80:this.detector?80:32;!this.pending&&this.video.readyState>=2&&e-this.lastFrame>=s&&!document.hidden&&this.processFrame(e),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{const{landmarks:s,handedness:a}=this.detector.detectForVideo(this.video,t);this.deliver(s,t,a.map(r=>r[0]?.score??0),performance.now()-t)}catch{this.fail("cameraModelError")}return}const e=this.worker;e&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(e,t))}async sendFrame(t,e){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:s,time:e},[s]),s=void 0}catch{this.worker===t&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Os(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const Ho=300,Wo=180,Go=110,Mi=650,_t=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y);function Ns(i,t,e){const s=t.x-i.x,a=t.y-i.y,r=(t.z??0)-(i.z??0),o=e.x-t.x,l=e.y-t.y,n=(e.z??0)-(t.z??0),c=Math.hypot(s,a,r)*Math.hypot(o,l,n);return c?(s*o+a*l+r*n)/c:-1}function zi(i){if(!i||i.length!==21)return null;const t=i[0],e=_t(i[5],i[17]),s=_t(t,i[9]);if(s<.025)return null;const[a,r,o,l]=[5,9,13,17].map(c=>{const[u,p,f,h]=i.slice(c,c+4);return Ns(u,p,h)>.54&&Ns(p,f,h)>.36&&_t(t,h)>_t(t,p)+s*.12}),n=_t(i[8],i[12])>e*.29;return a&&r&&o&&l?"palm":a&&r&&!o&&!l&&n?"peace":a&&!r&&!o&&!l?"point":!a&&!r&&!o&&!l&&[8,12,16,20].every(c=>_t(i[c],i[9])<s*.9)?"fist":null}class _i{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,e){if(this.previous!==null&&e-this.previous>Mi&&this.reset(),this.previous!==null){const a=e-this.previous;this.interval=this.interval?this.interval*.8+a*.2:a}this.previous=e,t!==this.pose&&(this.pose=t,this.since=e,this.sent=!1);const s=this.interval>Go?Wo:Ho;t&&!this.sent&&e-this.since>=s&&(this.sent=!0,this.trigger(t))}}const Xs=Mi,qo=.035,Vo=i=>Math.max(0,Math.min(1,i));function Ys(i){const t=[0,5,9,13,17];return{x:1-t.reduce((e,s)=>e+i[s].x,0)/t.length,y:t.reduce((e,s)=>e+i[s].y,0)/t.length}}class jo{constructor({onPose:t,onOrbit:e,onScale:s,onLost:a}){this.hold=new _i(t),this.onOrbit=e,this.onScale=s,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,e,s,a){this.lastSample!==null&&e-this.lastSample>Xs&&this.lose();const r=t.filter(p=>p.length===21),o=Math.min(r.length,2);if(this.lastSample=e,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=e,o||this.onLost()),!o||e-this.topologySince<65)return;const l=Ys(r[0]);if(o===2){const p=Math.max(.1,_t(l,Ys(r[1])));!a&&this.span&&Math.abs(Math.log(p/this.span))>.025&&(this.onScale(p/this.span),this.span=p),this.span??=p;return}const n=zi(r[0]),c=s&&n==="point";if(n!==this.lastPose&&(this.firedPose=null),this.lastPose=n,this.anchor??=l,this.center??=l,_t(l,this.anchor)>qo){const p=e<this.movingUntil?this.center:this.anchor;!c&&!a&&this.onOrbit(l.x-p.x,l.y-p.y),this.anchor=l,this.movingUntil=e+110}else e<this.movingUntil&&_t(l,this.center)>.009&&(!c&&!a&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=e+110);this.center=l;const u=e>=this.movingUntil&&n!=="point"&&n!==this.firedPose;if(this.hold.update(u?n:null,e),this.hold.sent&&(this.firedPose=n),c){const p=r[0][8],f=h=>Vo((h-.12)/.76);this.pointTarget={x:f(1-p.x),y:f(p.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,e){if(this.lastSample!==null&&t-this.lastSample>Xs&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-e*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}const zs={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},ye={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Yt={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},_s={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Uo={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],swipeDown:["Swipe down to hide the letter","下滑收起祝福"],posesShort:["Ready: palm scatters · fist gathers · peace makes a heart","已就绪：张手散开 · 握拳聚拢 · 比耶爱心"],cameraTouchOnly:["Camera gestures are unavailable here; touch still works.","此处无法使用摄像头手势，触摸操作仍可使用。"],wechatIos:['Tap ··· in the top-right corner and choose "Open in Safari" for the full experience (music and gestures).',"点击右上角 ··· ，选择「在 Safari 中打开」，体验完整效果（音乐与手势）"],wechatAndroid:['Tap ··· in the top-right corner and choose "Open in Browser" for the full experience (music and gestures).',"点击右上角 ··· ，选择「在浏览器打开」，体验完整效果（音乐与手势）"],wechatStay:["Keep watching in WeChat","继续在微信中观看"],motionPause:["Pause motion","暂停动画"],motionPlay:["Resume motion","继续动画"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand gesture model failed to load. Check that the entire gift is extracted, then reopen the tree launcher. You can keep using your mouse.","手势模型加载失败。请确认已完整解压礼物，然后重新打开圣诞树启动器。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function $e(i,t){return Uo[t]?.[i==="zh"?1:0]??""}function Oo(i){const t=i.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${i.to||$e(t,"friend")},`},{role:"message",text:i.message||$e(t,"blessing")},{role:"from",text:i.signature||$e(t,"signature")}]}const No=20,Ze=(i,t)=>typeof i=="string"?i.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function Xo(i){return typeof i!="string"?"":Array.from(i.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,No).join("")}const Be=i=>Xo(i).trim(),Ke=(i,t)=>typeof t=="string"&&Object.hasOwn(i,t),Yo=["star","heart","snowflake","custom"];function Je(i={}){const t=Array.isArray(i.shape)?i.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(l=>Number.isFinite(l)&&Math.abs(l)<=1)):[],e=Yo.includes(i.topper)&&(i.topper!=="custom"||t.length)?i.topper:"star",s=Array.isArray(i.colors)&&i.colors.length===2&&i.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...i.colors]:ye.rose,a=Array.isArray(i.photos)?i.photos.filter(o=>/^photo-\d+$/u.test(o)):[],r=Array.isArray(i.captions)?i.captions.slice(0,Math.max(a.length,i.captions.length)).map(o=>Be(o)):[];return{version:1,language:i.language==="zh"?"zh":"en",to:Ze(i.to,64),message:Ze(i.message,600),signature:Ze(i.signature,64),topper:e,shape:t,colors:s,palette:Ke(ye,i.palette)?i.palette:i.palette==="custom"?"custom":"rose",background:Ke(_s,i.background)||i.background==="custom"?i.background:"night",track:Ke(zs,i.track)||i.track==="custom"?i.track:"track1",ink:typeof i.ink=="string"&&/^#[0-9a-f]{6}$/i.test(i.ink)?i.ink.toLowerCase():Yt.gold,photos:a,captions:r}}function ki(i,t=!1){const e=i[0].index!==null,s=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,n=new ot;let c=0;for(let u=0;u<i.length;++u){const p=i[u];let f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in p.attributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in p.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(p.morphAttributes[h])}if(t){let h;if(e)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;n.addGroup(c,h,u),c+=h}}if(e){let u=0;const p=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let g=0;g<h.count;++g)p.push(h.getX(g)+u);u+=i[f].attributes.position.count}n.setIndex(p)}for(const u in r){const p=Zs(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;n.setAttribute(u,p)}for(const u in o){const p=o[u][0].length;if(p===0)break;n.morphAttributes=n.morphAttributes||{},n.morphAttributes[u]=[];for(let f=0;f<p;++f){const h=[];for(let y=0;y<o[u].length;++y)h.push(o[u][y][f]);const g=Zs(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;n.morphAttributes[u].push(g)}}return n}function Zs(i){let t,e,s,a=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=u.normalized),s!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),l=new W(o,e,s);let n=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const p=n/e;for(let f=0,h=u.count;f<h;f++)for(let g=0;g<e;g++){const y=u.getComponent(f,g);l.setComponent(f+p,g,y)}}else o.set(u.array,n);n+=u.count*e}return a!==void 0&&(l.gpuType=a),l}const xe=10,X=-3.43;function Zo(i){const t=Math.min(1,Math.max(0,i/(xe-1))),e=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:e,droop:.09+.165*e,branches:13-Math.floor(i*.7)}}function Ko(i,t,e){const{attach:s,reach:a,droop:r}=Zo(i),o=Math.max(0,(t-.68)/.32),l=a*t,n=s-r*(.08*t+.58*t**1.95+.34*o*o);return[Math.cos(e)*l,n,Math.sin(e)*l]}const Si=`
  const float TIERS = ${xe}.;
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
  }`,Vt=`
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
      float rise = max(.9 + home.y * .73 + lift * 4.2, -2.5 * (home.y - ${X}));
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
    p.y = max(p.y, min(home.y, ${X+.012}));
    return p;
  }
`;function Ti(i,t,e=new Float32Array(i.length),s){const a=new ot;a.setAttribute("position",new W(e,3).setUsage(ve)),a.setAttribute("style",new W(i,3)),a.setAttribute("hue",new W(t,3)),a.setAttribute("visibility",new W(new Float32Array(i.length/3).fill(1),1).setUsage(ve));const r=new U({transparent:!0,depthWrite:!1,depthTest:!0,blending:at,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new I(1,1,1)},uFloor:{value:.18},uSize:{value:1},...s},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
      varying float vLight;
      varying vec3 vHue;
      ${s?Vt:""}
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
      }`}),o=new vt(a,r);return o.frustumCulled=!1,o.renderOrder=2,o}const Ci=`(function(){"use strict";function st(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const s=a[1];s&&s.isStackTrace?a[0]+=" "+s.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function it(...a){a=st(a);const t="THREE."+a.shift();{const s=a[0];s&&s.isStackTrace?console.warn(s.getError(t)):console.warn(t,...a)}}function I(a,t,s){return Math.max(t,Math.min(s,a))}class ht{constructor(t=0,s=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=s,this._z=i,this._w=n}static slerpFlat(t,s,i,n,h,x,l){let y=i[n+0],e=i[n+1],r=i[n+2],c=i[n+3],_=h[x+0],o=h[x+1],M=h[x+2],P=h[x+3];if(c!==P||y!==_||e!==o||r!==M){let u=y*_+e*o+r*M+c*P;u<0&&(_=-_,o=-o,M=-M,P=-P,u=-u);let g=1-l;if(u<.9995){const d=Math.acos(u),z=Math.sin(d);g=Math.sin(g*d)/z,l=Math.sin(l*d)/z,y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l}else{y=y*g+_*l,e=e*g+o*l,r=r*g+M*l,c=c*g+P*l;const d=1/Math.sqrt(y*y+e*e+r*r+c*c);y*=d,e*=d,r*=d,c*=d}}t[s]=y,t[s+1]=e,t[s+2]=r,t[s+3]=c}static multiplyQuaternionsFlat(t,s,i,n,h,x){const l=i[n],y=i[n+1],e=i[n+2],r=i[n+3],c=h[x],_=h[x+1],o=h[x+2],M=h[x+3];return t[s]=l*M+r*c+y*o-e*_,t[s+1]=y*M+r*_+e*c-l*o,t[s+2]=e*M+r*o+l*_-y*c,t[s+3]=r*M-l*c-y*_-e*o,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,s,i,n){return this._x=t,this._y=s,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,s=!0){const i=t._x,n=t._y,h=t._z,x=t._order,l=Math.cos,y=Math.sin,e=l(i/2),r=l(n/2),c=l(h/2),_=y(i/2),o=y(n/2),M=y(h/2);switch(x){case"XYZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"YXZ":this._x=_*r*c+e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"ZXY":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c-_*o*M;break;case"ZYX":this._x=_*r*c-e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c+_*o*M;break;case"YZX":this._x=_*r*c+e*o*M,this._y=e*o*c+_*r*M,this._z=e*r*M-_*o*c,this._w=e*r*c-_*o*M;break;case"XZY":this._x=_*r*c-e*o*M,this._y=e*o*c-_*r*M,this._z=e*r*M+_*o*c,this._w=e*r*c+_*o*M;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+x)}return s===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,s){const i=s/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const s=t.elements,i=s[0],n=s[4],h=s[8],x=s[1],l=s[5],y=s[9],e=s[2],r=s[6],c=s[10],_=i+l+c;if(_>0){const o=.5/Math.sqrt(_+1);this._w=.25/o,this._x=(r-y)*o,this._y=(h-e)*o,this._z=(x-n)*o}else if(i>l&&i>c){const o=2*Math.sqrt(1+i-l-c);this._w=(r-y)/o,this._x=.25*o,this._y=(n+x)/o,this._z=(h+e)/o}else if(l>c){const o=2*Math.sqrt(1+l-i-c);this._w=(h-e)/o,this._x=(n+x)/o,this._y=.25*o,this._z=(y+r)/o}else{const o=2*Math.sqrt(1+c-i-l);this._w=(x-n)/o,this._x=(h+e)/o,this._y=(y+r)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(t,s){let i=t.dot(s)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*s.z-t.z*s.y,this._y=t.z*s.x-t.x*s.z,this._z=t.x*s.y-t.y*s.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(I(this.dot(t),-1,1)))}rotateTowards(t,s){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,s/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,s){const i=t._x,n=t._y,h=t._z,x=t._w,l=s._x,y=s._y,e=s._z,r=s._w;return this._x=i*r+x*l+n*e-h*y,this._y=n*r+x*y+h*l-i*e,this._z=h*r+x*e+i*y-n*l,this._w=x*r-i*l-n*y-h*e,this._onChangeCallback(),this}slerp(t,s){let i=t._x,n=t._y,h=t._z,x=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,h=-h,x=-x,l=-l);let y=1-s;if(l<.9995){const e=Math.acos(l),r=Math.sin(e);y=Math.sin(y*e)/r,s=Math.sin(s*e)/r,this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this._onChangeCallback()}else this._x=this._x*y+i*s,this._y=this._y*y+n*s,this._z=this._z*y+h*s,this._w=this._w*y+x*s,this.normalize();return this}slerpQuaternions(t,s,i){return this.copy(t).slerp(s,i)}random(){const t=2*Math.PI*Math.random(),s=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),h=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),h*Math.sin(s),h*Math.cos(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,s=0){return this._x=t[s],this._y=t[s+1],this._z=t[s+2],this._w=t[s+3],this._onChangeCallback(),this}toArray(t=[],s=0){return t[s]=this._x,t[s+1]=this._y,t[s+2]=this._z,t[s+3]=this._w,t}fromBufferAttribute(t,s){return this._x=t.getX(s),this._y=t.getY(s),this._z=t.getZ(s),this._w=t.getW(s),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,s=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=s,this.z=i}set(t,s,i){return i===void 0&&(i=this.z),this.x=t,this.y=s,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,s){switch(t){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,s){return this.x=t.x+s.x,this.y=t.y+s.y,this.z=t.z+s.z,this}addScaledVector(t,s){return this.x+=t.x*s,this.y+=t.y*s,this.z+=t.z*s,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,s){return this.x=t.x-s.x,this.y=t.y-s.y,this.z=t.z-s.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,s){return this.x=t.x*s.x,this.y=t.y*s.y,this.z=t.z*s.z,this}applyEuler(t){return this.applyQuaternion($.setFromEuler(t))}applyAxisAngle(t,s){return this.applyQuaternion($.setFromAxisAngle(t,s))}applyMatrix3(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[3]*i+h[6]*n,this.y=h[1]*s+h[4]*i+h[7]*n,this.z=h[2]*s+h[5]*i+h[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const s=this.x,i=this.y,n=this.z,h=t.elements,x=1/(h[3]*s+h[7]*i+h[11]*n+h[15]);return this.x=(h[0]*s+h[4]*i+h[8]*n+h[12])*x,this.y=(h[1]*s+h[5]*i+h[9]*n+h[13])*x,this.z=(h[2]*s+h[6]*i+h[10]*n+h[14])*x,this}applyQuaternion(t){const s=this.x,i=this.y,n=this.z,h=t.x,x=t.y,l=t.z,y=t.w,e=2*(x*n-l*i),r=2*(l*s-h*n),c=2*(h*i-x*s);return this.x=s+y*e+x*c-l*r,this.y=i+y*r+l*e-h*c,this.z=n+y*c+h*r-x*e,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const s=this.x,i=this.y,n=this.z,h=t.elements;return this.x=h[0]*s+h[4]*i+h[8]*n,this.y=h[1]*s+h[5]*i+h[9]*n,this.z=h[2]*s+h[6]*i+h[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,s){return this.x=I(this.x,t.x,s.x),this.y=I(this.y,t.y,s.y),this.z=I(this.z,t.z,s.z),this}clampScalar(t,s){return this.x=I(this.x,t,s),this.y=I(this.y,t,s),this.z=I(this.z,t,s),this}clampLength(t,s){const i=this.length();return this.divideScalar(i||1).multiplyScalar(I(i,t,s))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,s){return this.x+=(t.x-this.x)*s,this.y+=(t.y-this.y)*s,this.z+=(t.z-this.z)*s,this}lerpVectors(t,s,i){return this.x=t.x+(s.x-t.x)*i,this.y=t.y+(s.y-t.y)*i,this.z=t.z+(s.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,s){const i=t.x,n=t.y,h=t.z,x=s.x,l=s.y,y=s.z;return this.x=n*y-h*l,this.y=h*x-i*y,this.z=i*l-n*x,this}projectOnVector(t){const s=t.lengthSq();if(s===0)return this.set(0,0,0);const i=t.dot(this)/s;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return G.copy(this).projectOnVector(t),this.sub(G)}reflect(t){return this.sub(G.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const s=Math.sqrt(this.lengthSq()*t.lengthSq());if(s===0)return Math.PI/2;const i=this.dot(t)/s;return Math.acos(I(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const s=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return s*s+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,s,i){const n=Math.sin(s)*t;return this.x=n*Math.sin(i),this.y=Math.cos(s)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,s,i){return this.x=t*Math.sin(s),this.y=i,this.z=t*Math.cos(s),this}setFromMatrixPosition(t){const s=t.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this}setFromMatrixScale(t){const s=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=s,this.y=i,this.z=n,this}setFromMatrixColumn(t,s){return this.fromArray(t.elements,s*4)}setFromMatrix3Column(t,s){return this.fromArray(t.elements,s*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,s=0){return this.x=t[s],this.y=t[s+1],this.z=t[s+2],this}toArray(t=[],s=0){return t[s]=this.x,t[s+1]=this.y,t[s+2]=this.z,t}fromBufferAttribute(t,s){return this.x=t.getX(s),this.y=t.getY(s),this.z=t.getZ(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,s=Math.random()*2-1,i=Math.sqrt(1-s*s);return this.x=i*Math.cos(t),this.y=s,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const G=new F,$=new ht,Z=-3.43,Y=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],L=2*Math.PI,nt=new F(0,1,0),U=[.04,.53,.16,.66,.36],O=a=>(U[a]??(a-U.length)*.382+.13)*L/Y[a][2];function N(a){return new F(.052*Math.sin(a*8)*a,Z+a*6.54,.065*Math.sin(a*11)*a)}function et(a,t){const[s,i,n]=Y[a],h=N((s-Z)/6.54),x=i*(a<2?.132:a<U.length?.179:.2),l=t*L/n+O(a),y=new F(Math.cos(l),0,Math.sin(l)),e=h.clone().addScaledVector(y,i);return e.y-=x,{angle:l,direction:y,at:r=>W(h,e,x*.19,r)}}function W(a,t,s,i){const n=a.clone().lerp(t,i);return n.y+=s*Math.sin(Math.PI*i),n}class B{constructor(t,s){this.values=new Float32Array(t*s),this.stride=s,this.length=0}push(...t){if(this.length+t.length>this.values.length){const s=new Float32Array(this.values.length*2);s.set(this.values),this.values=s}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function J(a){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function rt(a){const t=J(27199),s=J(10871),i=J(32801),n=new B(a?186e3:255e3,12),h=new B(a?77e3:11e4,12),x=new B(a?88e3:25e4,6),l=new B(a?14e3:26e3,6),y=a?.86:.91,e=new F,r=new F,c=new F;function _(u,g,d,z,p,m){e.subVectors(g,u).cross(r.subVectors(d,u)).normalize();for(const w of[u,g,d])n.push(w.x,w.y,w.z,e.x,e.y,e.z,m,0,z.x,z.y,z.z,p)}function o(u,g,d,z){const p=Array.from({length:z},(w,f)=>.98+.1*Math.cos(f*L*3/z+.19));let m;for(let w=0;w<=d;w++){const f=w/d,T=u(f),A=u(Math.min(1,f+.02)).sub(u(Math.max(0,f-.02))).normalize(),E=(Math.abs(A.y)>.9?new F(1,0,0):nt).clone().cross(A).normalize(),Q=A.clone().cross(E),C=p.map((k,q)=>{const V=q*L/z,S=g(f)*k*(1+.08*Math.sin(f*31+q*2.1));return T.clone().addScaledVector(E,Math.cos(V)*S).addScaledVector(Q,Math.sin(V)*S)});if(m)for(let k=0;k<z;k++){const q=(k+1)%z,V=.3+.48*p[k]+.16*s();c.copy(m[k]).lerp(C[q],.5);const S=i();_(m[k],C[k],C[q],c,S,V),_(m[k],C[q],m[q],c,S,V)}m=C}}function M(u,g,d,z,p,m){const w=u.clone().add(g),f=w.y-Z;f<.083&&(w.y=Z+Math.max(0,.093*Math.exp((f-.083)/.083)-.01));const T=d.clone().multiplyScalar(z);if(h.push(u.x,u.y,u.z,w.x-u.x,w.y-u.y,w.z-u.z,T.x,T.y,T.z,p,m,i()),m>.18){const A=a?2:4;for(let E=0;E<A;E++){const Q=.18+.8*s()**.65,C=u.clone().lerp(w,Q).addScaledVector(T,(s()-.5)*Math.sin(Q*Math.PI)*1.7),k=C.y+.008+s()*.014,q=.28+.72*m*(.43+.57*s())*(.57+.43*Q),V=s(),S=i();(S>=y?l:x).push(C.x,k,C.z,q,V,S)}}}function P(u,g,d,z,p,m,w=1,f=!1){const T=C=>W(u,g,d,C),A=g.clone().sub(u).normalize(),E=new F(-A.z,0,A.x).normalize(),Q=Math.min(z,u.distanceTo(g)*1.67);o(T,C=>Q*(.025*(1-C)**1.5+.003),a?2:3,5);for(let C=0;C<m;C++){const k=(C+.5)/m,q=T(k+Math.sin(C*2.39996)*.11/m),V=(.27-.17*k)*Q*(.62+.38*Math.sin(Math.PI*k)**.62);for(const S of[-1,1])for(let b=0;b<3;b++){const X=A.clone().multiplyScalar(V*(.62+.075*((C+b)%3))).addScaledVector(E,S*V*(.89-.16*b));X.y+=V*(.38-.37*b),f&&b===2&&(X.y-=.205*k**5),X.applyAxisAngle(A,Math.sin(C*2.39996+b*1.53+S*1.91)*.14);const K=new F(-X.z,.16*S*V,X.x).normalize(),R=p*(.73+.27*s()),j=R*(b===0?.98:b===1?.58:.19)*(.45+.55*k)*w;M(q,X,K,V*(.081-.011*b),R,j)}}}o(N,u=>.092*(1-u)**.78+.008+.039*Math.exp(-u*38),42,15),Y.forEach(([,u,g],d)=>{const z=d<U.length,p=d<2,m=d+1;for(let w=0;w<g;w++){const{angle:f,direction:T,at:A}=et(d,w),E=new F(-T.z,0,T.x),Q=m<Y.length?.5-.5*Math.cos((f-O(m))*Y[m][2]):1,C=(z?.43:.57)+.17*(.5+.5*Math.cos(f+.65))+(z?.44:.34)*Q+.08*s();o(A,q=>u*((z?.018:.033)*(1-q)**1.4+.003),8,7),P(A(z?.43:.54),A(1),u*.012,u*(z?.76:.92),C,z?a?9:12:a?11:15,1,d===0);const k=4;for(let q=0;q<k;q++)for(const V of[-1,1]){const S=q%2===1,b=q/(k-1),X=z?.044:.025,K=.21+.61*b+V*X*(1-b),R=A(K),j=u*(.43-.23*b),D=R.clone().addScaledVector(T,j*(.61+.12*b)).addScaledVector(E,V*j*.76);D.y-=j*(p?.202+.11*b:z?.31+.13*b:.44+.14*b),p&&(D.y=Math.max(D.y,Z+.112+.09*(1-b)));const v=C*(.74+.26*s());P(R,D,j*.046,u*((z?.74:.84)-.38*b),v*(S?1:z?.68:.8),z?a?5:7:a?7:10);const tt=W(R,D,j*.046,.58),H=tt.clone().lerp(D,S?.71:.43).addScaledVector(E,-V*j*(S?.28:.2));H.y-=j*(p?S?.25:.15:S?.38:.22),p&&(H.y=Math.max(H.y,Z+(S?.047:.13))),P(tt,H,j*.025,u*((z?.49:.56)-.22*b),v*(S?1.07:.77),z?a?3:4:a?4:6,S?1.23:.89)}}});for(let u=0;u<Y.length;u++){const[g,d]=Y[u];for(let z=0;z<3;z++){const p=z*L/3+u*1.618,m=N((g-Z)/6.54);m.y+=.1;const w=d*(.24+.16*t()),f=m.clone().add(new F(Math.cos(p)*w,-.21-w*.15,Math.sin(p)*w));P(m,f,.034,d*.6,.59+.26*t(),a?8:12,.86)}}for(let u=0;u<5;u++){const g=2.93+.12*t(),d=N((g-Z)/6.54),z=u*2.39996,p=.16+.13*t(),m=d.clone().add(new F(Math.cos(z)*p,-.08-.13*t(),Math.sin(z)*p));P(d,m,.012,.34,.81+.15*t(),a?6:9)}for(const[u,g,d]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let z=0;z<7;z++){const p=d+z*L/7+(t()-.5)*.28,m=N((u-Z)/6.54);m.y+=(t()-.5)*.16;const w=g*(.76+.34*t()),f=m.clone().add(new F(Math.cos(p)*w,-.14-w*.22,Math.sin(p)*w)),T=.62+.28*t();P(m,f,.026,g*1.09,T,a?8:12,.9);const A=W(m,f,.026,.54),E=A.clone().lerp(f,.68);E.x+=Math.sin(p)*w*.21,E.z-=Math.cos(p)*w*.21,E.y-=.063,P(A,E,.012,g*.58,T*.9,a?5:8,.9)}return{bark:n.finish(),needles:h.finish(),sparks:l.finish(),frost:x.finish()}}self.onmessage=({data:a})=>{const t=rt(a);self.postMessage(t,Object.values(t).map(s=>s.buffer))}})();
`,Ks=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",Ci],{type:"text/javascript;charset=utf-8"});function Jo(i){let t;try{if(t=Ks&&(self.URL||self.webkitURL).createObjectURL(Ks),!t)throw"";const e=new Worker(t,{name:i?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(Ci),{name:i?.name})}}function ta(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ea(...i){i=ta(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Mt(i,t,e){return Math.max(t,Math.min(e,i))}class sa{constructor(t=0,e=0,s=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=a}static slerpFlat(t,e,s,a,r,o,l){let n=s[a+0],c=s[a+1],u=s[a+2],p=s[a+3],f=r[o+0],h=r[o+1],g=r[o+2],y=r[o+3];if(p!==y||n!==f||c!==h||u!==g){let v=n*f+c*h+u*g+p*y;v<0&&(f=-f,h=-h,g=-g,y=-y,v=-v);let b=1-l;if(v<.9995){const m=Math.acos(v),w=Math.sin(m);b=Math.sin(b*m)/w,l=Math.sin(l*m)/w,n=n*b+f*l,c=c*b+h*l,u=u*b+g*l,p=p*b+y*l}else{n=n*b+f*l,c=c*b+h*l,u=u*b+g*l,p=p*b+y*l;const m=1/Math.sqrt(n*n+c*c+u*u+p*p);n*=m,c*=m,u*=m,p*=m}}t[e]=n,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,s,a,r,o){const l=s[a],n=s[a+1],c=s[a+2],u=s[a+3],p=r[o],f=r[o+1],h=r[o+2],g=r[o+3];return t[e]=l*g+u*p+n*h-c*f,t[e+1]=n*g+u*f+c*p-l*h,t[e+2]=c*g+u*h+l*f-n*p,t[e+3]=u*g-l*p-n*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,a){return this._x=t,this._y=e,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,a=t._y,r=t._z,o=t._order,l=Math.cos,n=Math.sin,c=l(s/2),u=l(a/2),p=l(r/2),f=n(s/2),h=n(a/2),g=n(r/2);switch(o){case"XYZ":this._x=f*u*p+c*h*g,this._y=c*h*p-f*u*g,this._z=c*u*g+f*h*p,this._w=c*u*p-f*h*g;break;case"YXZ":this._x=f*u*p+c*h*g,this._y=c*h*p-f*u*g,this._z=c*u*g-f*h*p,this._w=c*u*p+f*h*g;break;case"ZXY":this._x=f*u*p-c*h*g,this._y=c*h*p+f*u*g,this._z=c*u*g+f*h*p,this._w=c*u*p-f*h*g;break;case"ZYX":this._x=f*u*p-c*h*g,this._y=c*h*p+f*u*g,this._z=c*u*g-f*h*p,this._w=c*u*p+f*h*g;break;case"YZX":this._x=f*u*p+c*h*g,this._y=c*h*p+f*u*g,this._z=c*u*g-f*h*p,this._w=c*u*p-f*h*g;break;case"XZY":this._x=f*u*p-c*h*g,this._y=c*h*p-f*u*g,this._z=c*u*g+f*h*p,this._w=c*u*p+f*h*g;break;default:ea("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,a=Math.sin(s);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],a=e[4],r=e[8],o=e[1],l=e[5],n=e[9],c=e[2],u=e[6],p=e[10],f=s+l+p;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-n)*h,this._y=(r-c)*h,this._z=(o-a)*h}else if(s>l&&s>p){const h=2*Math.sqrt(1+s-l-p);this._w=(u-n)/h,this._x=.25*h,this._y=(a+o)/h,this._z=(r+c)/h}else if(l>p){const h=2*Math.sqrt(1+l-s-p);this._w=(r-c)/h,this._x=(a+o)/h,this._y=.25*h,this._z=(n+u)/h}else{const h=2*Math.sqrt(1+p-s-l);this._w=(o-a)/h,this._x=(r+c)/h,this._y=(n+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mt(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const a=Math.min(1,e/s);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,a=t._y,r=t._z,o=t._w,l=e._x,n=e._y,c=e._z,u=e._w;return this._x=s*u+o*l+a*c-r*n,this._y=a*u+o*n+r*l-s*c,this._z=r*u+o*c+s*n-a*l,this._w=o*u-s*l-a*n-r*c,this._onChangeCallback(),this}slerp(t,e){let s=t._x,a=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(s=-s,a=-a,r=-r,o=-o,l=-l);let n=1-e;if(l<.9995){const c=Math.acos(l),u=Math.sin(c);n=Math.sin(n*c)/u,e=Math.sin(e*c)/u,this._x=this._x*n+s*e,this._y=this._y*n+a*e,this._z=this._z*n+r*e,this._w=this._w*n+o*e,this._onChangeCallback()}else this._x=this._x*n+s*e,this._y=this._y*n+a*e,this._z=this._z*n+r*e,this._w=this._w*n+o*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),r=Math.sqrt(s);return this.set(a*Math.sin(t),a*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(t=0,e=0,s=0){K.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Js.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Js.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[3]*s+r[6]*a,this.y=r[1]*e+r[4]*s+r[7]*a,this.z=r[2]*e+r[5]*s+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,a=this.z,r=t.elements,o=1/(r[3]*e+r[7]*s+r[11]*a+r[15]);return this.x=(r[0]*e+r[4]*s+r[8]*a+r[12])*o,this.y=(r[1]*e+r[5]*s+r[9]*a+r[13])*o,this.z=(r[2]*e+r[6]*s+r[10]*a+r[14])*o,this}applyQuaternion(t){const e=this.x,s=this.y,a=this.z,r=t.x,o=t.y,l=t.z,n=t.w,c=2*(o*a-l*s),u=2*(l*e-r*a),p=2*(r*s-o*e);return this.x=e+n*c+o*p-l*u,this.y=s+n*u+l*c-r*p,this.z=a+n*p+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*a,this.y=r[1]*e+r[5]*s+r[9]*a,this.z=r[2]*e+r[6]*s+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Mt(this.x,t.x,e.x),this.y=Mt(this.y,t.y,e.y),this.z=Mt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Mt(this.x,t,e),this.y=Mt(this.y,t,e),this.z=Mt(this.z,t,e),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,a=t.y,r=t.z,o=e.x,l=e.y,n=e.z;return this.x=a*n-r*l,this.y=r*o-s*n,this.z=s*l-a*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return ts.copy(this).projectOnVector(t),this.sub(ts)}reflect(t){return this.sub(ts.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(Mt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,a=this.z-t.z;return e*e+s*s+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const a=Math.sin(e)*t;return this.x=a*Math.sin(s),this.y=Math.cos(e)*t,this.z=a*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ts=new K,Js=new sa,kt=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],es=kt,Zt=2*Math.PI,ia=new K(0,1,0),He=[.04,.53,.16,.66,.36],Ai=i=>(He[i]??(i-He.length)*.382+.13)*Zt/kt[i][2];function fe(i){return new K(.052*Math.sin(i*8)*i,X+i*6.54,.065*Math.sin(i*11)*i)}function Li(i,t){const[e,s,a]=kt[i],r=fe((e-X)/6.54),o=s*(i<2?.132:i<He.length?.179:.2),l=t*Zt/a+Ai(i),n=new K(Math.cos(l),0,Math.sin(l)),c=r.clone().addScaledVector(n,s);return c.y-=o,{angle:l,direction:n,at:u=>Ie(r,c,o*.19,u)}}function Fi(i,t,e=1,s=.06){const{direction:a,at:r}=Li(i,t),o=r(Math.min(1.06,e));return e>1&&o.addScaledVector(a,kt[i][1]*(e-1)),o.y+=s,o}function Ie(i,t,e,s){const a=i.clone().lerp(t,s);return a.y+=e*Math.sin(Math.PI*s),a}class Le{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){const e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}}function ss(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function is(i){const t=ss(27199),e=ss(10871),s=ss(32801),a=new Le(i?186e3:255e3,12),r=new Le(i?77e3:11e4,12),o=new Le(i?88e3:25e4,6),l=new Le(i?14e3:26e3,6),n=i?.86:.91,c=new K,u=new K,p=new K;function f(v,b,m,w,z,M){c.subVectors(b,v).cross(u.subVectors(m,v)).normalize();for(const T of[v,b,m])a.push(T.x,T.y,T.z,c.x,c.y,c.z,M,0,w.x,w.y,w.z,z)}function h(v,b,m,w){const z=Array.from({length:w},(T,S)=>.98+.1*Math.cos(S*Zt*3/w+.19));let M;for(let T=0;T<=m;T++){const S=T/m,L=v(S),A=v(Math.min(1,S+.02)).sub(v(Math.max(0,S-.02))).normalize(),P=(Math.abs(A.y)>.9?new K(1,0,0):ia).clone().cross(A).normalize(),_=A.clone().cross(P),F=z.map((R,C)=>{const Q=C*Zt/w,D=b(S)*R*(1+.08*Math.sin(S*31+C*2.1));return L.clone().addScaledVector(P,Math.cos(Q)*D).addScaledVector(_,Math.sin(Q)*D)});if(M)for(let R=0;R<w;R++){const C=(R+1)%w,Q=.3+.48*z[R]+.16*e();p.copy(M[R]).lerp(F[C],.5);const D=s();f(M[R],F[R],F[C],p,D,Q),f(M[R],F[C],M[C],p,D,Q)}M=F}}function g(v,b,m,w,z,M){const T=v.clone().add(b),S=T.y-X;S<.083&&(T.y=X+Math.max(0,.093*Math.exp((S-.083)/.083)-.01));const L=m.clone().multiplyScalar(w);if(r.push(v.x,v.y,v.z,T.x-v.x,T.y-v.y,T.z-v.z,L.x,L.y,L.z,z,M,s()),M>.18){const A=i?2:4;for(let P=0;P<A;P++){const _=.18+.8*e()**.65,F=v.clone().lerp(T,_).addScaledVector(L,(e()-.5)*Math.sin(_*Math.PI)*1.7),R=F.y+.008+e()*.014,C=.28+.72*M*(.43+.57*e())*(.57+.43*_),Q=e(),D=s();(D>=n?l:o).push(F.x,R,F.z,C,Q,D)}}}function y(v,b,m,w,z,M,T=1,S=!1){const L=F=>Ie(v,b,m,F),A=b.clone().sub(v).normalize(),P=new K(-A.z,0,A.x).normalize(),_=Math.min(w,v.distanceTo(b)*1.67);h(L,F=>_*(.025*(1-F)**1.5+.003),i?2:3,5);for(let F=0;F<M;F++){const R=(F+.5)/M,C=L(R+Math.sin(F*2.39996)*.11/M),Q=(.27-.17*R)*_*(.62+.38*Math.sin(Math.PI*R)**.62);for(const D of[-1,1])for(let $=0;$<3;$++){const H=A.clone().multiplyScalar(Q*(.62+.075*((F+$)%3))).addScaledVector(P,D*Q*(.89-.16*$));H.y+=Q*(.38-.37*$),S&&$===2&&(H.y-=.205*R**5),H.applyAxisAngle(A,Math.sin(F*2.39996+$*1.53+D*1.91)*.14);const G=new K(-H.z,.16*D*Q,H.x).normalize(),Z=z*(.73+.27*e()),q=Z*($===0?.98:$===1?.58:.19)*(.45+.55*R)*T;g(C,H,G,Q*(.081-.011*$),Z,q)}}}h(fe,v=>.092*(1-v)**.78+.008+.039*Math.exp(-v*38),42,15),kt.forEach(([,v,b],m)=>{const w=m<He.length,z=m<2,M=m+1;for(let T=0;T<b;T++){const{angle:S,direction:L,at:A}=Li(m,T),P=new K(-L.z,0,L.x),_=M<kt.length?.5-.5*Math.cos((S-Ai(M))*kt[M][2]):1,F=(w?.43:.57)+.17*(.5+.5*Math.cos(S+.65))+(w?.44:.34)*_+.08*e();h(A,C=>v*((w?.018:.033)*(1-C)**1.4+.003),8,7),y(A(w?.43:.54),A(1),v*.012,v*(w?.76:.92),F,w?i?9:12:i?11:15,1,m===0);const R=4;for(let C=0;C<R;C++)for(const Q of[-1,1]){const D=C%2===1,$=C/(R-1),H=w?.044:.025,G=.21+.61*$+Q*H*(1-$),Z=A(G),q=v*(.43-.23*$),J=Z.clone().addScaledVector(L,q*(.61+.12*$)).addScaledVector(P,Q*q*.76);J.y-=q*(z?.202+.11*$:w?.31+.13*$:.44+.14*$),z&&(J.y=Math.max(J.y,X+.112+.09*(1-$)));const ae=F*(.74+.26*e());y(Z,J,q*.046,v*((w?.74:.84)-.38*$),ae*(D?1:w?.68:.8),w?i?5:7:i?7:10);const re=Ie(Z,J,q*.046,.58),Dt=re.clone().lerp(J,D?.71:.43).addScaledVector(P,-Q*q*(D?.28:.2));Dt.y-=q*(z?D?.25:.15:D?.38:.22),z&&(Dt.y=Math.max(Dt.y,X+(D?.047:.13))),y(re,Dt,q*.025,v*((w?.49:.56)-.22*$),ae*(D?1.07:.77),w?i?3:4:i?4:6,D?1.23:.89)}}});for(let v=0;v<kt.length;v++){const[b,m]=kt[v];for(let w=0;w<3;w++){const z=w*Zt/3+v*1.618,M=fe((b-X)/6.54);M.y+=.1;const T=m*(.24+.16*t()),S=M.clone().add(new K(Math.cos(z)*T,-.21-T*.15,Math.sin(z)*T));y(M,S,.034,m*.6,.59+.26*t(),i?8:12,.86)}}for(let v=0;v<5;v++){const b=2.93+.12*t(),m=fe((b-X)/6.54),w=v*2.39996,z=.16+.13*t(),M=m.clone().add(new K(Math.cos(w)*z,-.08-.13*t(),Math.sin(w)*z));y(m,M,.012,.34,.81+.15*t(),i?6:9)}for(const[v,b,m]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let w=0;w<7;w++){const z=m+w*Zt/7+(t()-.5)*.28,M=fe((v-X)/6.54);M.y+=(t()-.5)*.16;const T=b*(.76+.34*t()),S=M.clone().add(new K(Math.cos(z)*T,-.14-T*.22,Math.sin(z)*T)),L=.62+.28*t();y(M,S,.026,b*1.09,L,i?8:12,.9);const A=Ie(M,S,.026,.54),P=A.clone().lerp(S,.68);P.x+=Math.sin(z)*T*.21,P.z-=Math.cos(z)*T*.21,P.y-=.063,y(A,P,.012,b*.58,L*.9,i?5:8,.9)}return{bark:a.finish(),needles:r.finish(),sparks:l.finish(),frost:o.finish()}}function Fe(i,t,e,s=!1){const a=e.reduce((l,[,n])=>l+n,0),r=s?new xo(t,a):new wo(t,a);let o=0;for(const[l,n]of e)i.setAttribute(l,new bo(r,n,o)),o+=n;return i}function oa({bark:i,needles:t,sparks:e,frost:s},a){const r=Fe(new ot,i,[["position",3],["normal",3],["style",2],["piece",4]]),o=Fe(new fs,t,[["root",3],["aim",3],["edge",3],["needleStyle",3]],!0);o.setAttribute("position",new yo([0,0,0,.28,-1,0,.28,1,0,1,0,0],3)),o.setIndex([0,1,2,1,3,2]),o.instanceCount=t.length/12;const l=[["position",3],["style",2],["piece",1]];return[ti(r,a,!0),ti(o,a,!1),ei(Fe(new ot,e,l),a,!0),ei(Fe(new ot,s,l),a,!1),aa(a)]}const ks=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function ti(i,t,e){const s=new et(i,new U({side:ws,uniforms:t,vertexShader:`
      ${e?"attribute vec2 style; attribute vec4 piece;":`
        attribute vec3 root, aim, edge, needleStyle;
        varying float vBlade;
      `}
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      ${Vt}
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
      ${ks}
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
      }`}));return s.frustumCulled=!1,s}function ei(i,t,e){return new vt(i,new U({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      attribute float piece;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      ${Vt}
      ${ks}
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
      }`}))}function aa(i){const t=new ie(1.45,1.3).rotateX(-Math.PI/2).translate(0,X+.003,0);return new et(t,new U({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      uniform vec3 uWeights;
      ${ks}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * smoothstep(.73, 1., uWeights.x)
          * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}class ra extends ee{constructor(t,e,s,a=!1,r){super(),this.uniforms={uCover:{value:1},uBuild:e.uBuild,uDpr:e.uDpr,uLow:e.uLow,uHigh:e.uHigh,...s};const o=n=>{this.add(...n),this.update(this.uniforms.uCover.value,s.uWeights.value.y+s.uWeights.value.z)},l=n=>{const c=oa(n,this.uniforms);if(!r)return o(c);const u=new ee().add(...c);r(u).finally(()=>o(c))};if(a){l(is(t));return}try{const n=new Jo;n.onmessage=({data:c})=>{n.terminate(),l(c)},n.onerror=c=>{c.preventDefault(),n.terminate(),l(is(t))},n.postMessage(t)}catch{l(is(t))}}update(t,e){this.visible=t>.001,this.uniforms.uCover.value=t,this.children.length&&(this.children[0].visible=this.children[1].visible=e<.74,this.children[3].visible=e<.52,this.children[4].visible=e<.27)}}const na="iceCrystal",si={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function gs(i,{phone:t=!1,phoneOpacity:e=.34,core:s=null,coreStrength:a=1,rim:r="#cfe6ff",rimStrength:o=1}={}){const l={...i.glass};t&&Object.assign(l,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:e});const n=new xi({...l,flatShading:!0,depthWrite:!1}),c=new se(r),u=new se(i.spark.color).multiplyScalar(s?i.spark.intensity*a:0);return n.userData.rimColor=c,n.userData.coreColor=u,n.onBeforeCompile=p=>{p.uniforms.uRim={value:c},p.uniforms.uCore={value:u},p.uniforms.uCoreY={value:s??0},p.uniforms.uRimStrength={value:o},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),p.fragmentShader=p.fragmentShader.replace("#include <transmission_fragment>",mo.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},n.customProgramCacheKey=()=>`crystal-${t}-${!!s}`,n}const Pi=Math.PI*2,{lerp:ut,smoothstep:ii}=Ms,vs=.288,la=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],oi=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],ha=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],Bt=[...oi,...ha].map(([i,t,e],s)=>{const a=Fi(i,t,.985,0),r=s>=oi.length,o=(.96-i*.012+.045*(s%3))*(r?.72:1),l=.58+.055*(s%4);return{point:a,size:o,flightSize:l,kind:e,color:s%3,yaw:-Math.atan2(a.z,a.x)+.42}});function ai(i,t,e){for(let s=0;s<10;s++){const a=(s%2?.056:.113)*t,r=s*Pi/10*(e?-1:1)+Math.PI/2;s===0?i.moveTo(Math.cos(r)*a,Math.sin(r)*a):i.lineTo(Math.cos(r)*a,Math.sin(r)*a)}return i.closePath(),i}function Ei(i=!1){const t=ai(new _o,i?1.12:.92);return i&&t.holes.push(ai(new ko,.86,!0)),new So(t,{depth:i?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:i?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function ca(){const i=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new To(i.map(([t,e])=>new te(t,e)),20)}function ua(i){const t=new qs(.024,.028,.027,9).translate(0,.106,0),e=new qs(.0038,.0038,vs-.113,5).translate(0,(vs+.113)/2,0),s=new Vs(.02,.0036,5,12).translate(0,.136,0),a=[t,e,s];i===2&&a.push(Ei(!0)),i===3&&a.push(new Vs(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new bs(.023,10,7).translate(0,-.093,0));const r=a.map(l=>l.index?l.toNonIndexed():l),o=ki(r);for(const l of new Set([...a,...r]))l.dispose();return o}class da extends ee{constructor(t,e=!1){super(),this.pose=new Mo,this.anchors=new Float32Array(Bt.length*3),this.scatterGlintSize=e?2.85:2.65,this.flares=Ti(Float32Array.from(Bt.flatMap(({size:l},n)=>[n*1.873,18*l+6,.9+n%9*.17])),Float32Array.from(Bt.flatMap(({color:l})=>la[l])));const s=new Ws({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),a=gs({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:e}),r=new Ws({...t.ribbon,color:t.ornament.rim,side:ws}),o=[new zo(.106,1),new bs(.098,18,14),Ei(),ca()];this.batches=o.map((l,n)=>{const c=Bt.flatMap((f,h)=>f.kind===n?[h]:[]),u=new Gs(l,[a,s,a,r][n],c.length),p=new Gs(ua(n),r,c.length);return u.frustumCulled=!1,p.frustumCulled=!1,u.instanceMatrix.setUsage(ve),p.instanceMatrix.setUsage(ve),u.material===a&&c.forEach((f,h)=>u.setColorAt(h,new se(t.ornament.crystal[Bt[f].color]))),this.add(u,p),{indices:c,mesh:u,trim:p}}),this.add(this.flares)}update(t,e,s,a,r){const o=s.z,l=1-ii(s.y,.04,.66);if(this.visible=(r+o)*l>.001,!this.visible)return;const n=this.flares.material.uniforms;n.uTime.value=t,n.uAlpha.value=ut(.24,.94,o),n.uFloor.value=ut(.18,.42,o),n.uSize.value=ut(1,this.scatterGlintSize,o);const c=this.flares.geometry.attributes.position,u=this.flares.geometry.attributes.visibility,{spin:p,sin:f,cos:h,radiusX:g,radiusZ:y}=e;for(const{indices:v,mesh:b,trim:m}of this.batches)v.forEach((w,z)=>{const{point:M,size:T,flightSize:S,yaw:L}=Bt[w],A=p+w*Pi/Bt.length+.75,P=w%2?.88:1.02,_=Math.sin(A)*g*P,F=Math.cos(A)*y*P,R=.36+Math.sin(w*2.4)*1.25+Math.sin(t*.76+w)*.12,C=Math.sin(t*(1.17+w%5*.11)+w*1.873)*ut(.095,.38,o),Q=ii(a-(M.y+3.43)/6.64,-.05,.17),D=ut(Q,1,o)*l,$=ut(T,S,o)*D,H=o*(1-o)*(1-o),Z=(H*(2.6+w%5*.55)+s.y*l*1.5)/Math.max(.35,Math.hypot(M.x,M.z));this.pose.position.set(ut(M.x,_*h+F*f,o)+M.x*Z,ut(M.y,R,o)+H*(1.3+M.y*.66),ut(M.z,F*h-_*f,o)+M.z*Z),this.pose.position.toArray(this.anchors,w*3),this.pose.rotation.set(0,L+o*Math.sin(t*.62+w)*1.2,C,"YXZ"),this.pose.translateY(-vs*$),this.pose.scale.setScalar($),this.pose.updateMatrix(),b.setMatrixAt(z,this.pose.matrix),m.setMatrixAt(z,this.pose.matrix),c.setXYZ(w,this.pose.position.x+f*.125*$,this.pose.position.y+ut(.013,.13*$,o),this.pose.position.z+h*.125*$),u.setX(w,D*ut(1,.59+.41*(1+Math.cos(A))/2,o))}),b.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0;c.needsUpdate=u.needsUpdate=!0}}const pa=1e6,It=1e3,Di=6,Kt=12,fa=new ie(2,2),os=new Co,ma=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,as=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${Si}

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
    return ${Di}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${Kt-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${Kt-1}.;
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
  }`;function rs(i,t,e=!1){const s=new Ge,a=new U({glslVersion:ms,uniforms:t,vertexShader:ma,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:e?at:Lo,transparent:e}),r=new et(fa,a);return r.frustumCulled=!1,s.add(r),s}function ns(i,t,e){return new Ao(i,t,{depthBuffer:!1,...e})}class ga{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new I(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new I(.69,.11,.34)},uHigh:{value:new I(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};const e=t.getContext();this.gpu=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>ns(It,It,{type:Fo,minFilter:js,magFilter:js})),t.setRenderTarget(this.buffers[0]),this.gpu=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=rs(`${as}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${It} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Ge,this.glowScene.add(this.glow),this.glowBuffer=ns(1,1),this.blurBuffer=ns(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new te}},this.spread=rs(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new te}},this.composite=rs(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){const t=new fs,e=[],s=[],a=6,r=7;for(let n=0;n<=r;n++)for(let c=0;c<=a;c++){if(e.push(n/r,c/a*2*Math.PI,0),n===r||c===a)continue;const u=n*(a+1)+c,p=u+a+1;s.push(u,p,u+1,u+1,p,p+1)}t.setAttribute("position",new W(new Float32Array(e),3)),t.setIndex(s);const o=Di*Kt;t.instanceCount=(xe-1)*o;const l=new et(t,new U({uniforms:this.uniforms,glslVersion:ms,vertexShader:`${as}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${Kt}.);
          float sprig = mod(index, ${Kt}.);
          bool interior = sprig == ${Kt-1}.;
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
        }`}));return l.frustumCulled=!1,l}createPoints(t){const e=new fs;e.setAttribute("position",new W(new Float32Array(3),3)),e.instanceCount=0;const s={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},a=new U({uniforms:s,glslVersion:ms,transparent:!0,blending:at,depthTest:!t,depthWrite:!1,vertexShader:`${as}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${It}, index / ${It}), 0) : target(id, noise);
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
        }`}),r=new vt(e,a);return r.frustumCulled=!1,r}resize(t,e,s,a){this.uniforms.uDpr.value=s,this.uniforms.uScreen.value=Math.min(t,e)*s,this.glow.material.uniforms.uGlowDpr.value=a*s,this.glowBuffer.setSize(Math.ceil(t*s*a),Math.ceil(e*s*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,e,s,a,r){const o=this.renderer,l=this.uniforms.uCanopyBlend.value;if(this.points.visible=l<1,this.boughCores.visible=l<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,l>=1){this.previousCount=0,o.render(t,e);return}if(this.gpu){const n=this.buffers[this.index];n.scissor.set(0,0,It,Math.ceil(s/It)),n.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(n),o.render(this.simulation,os),this.uniforms.uPositions.value=n.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(a),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,e),o.setRenderTarget(this.blurBuffer),o.render(this.spread,os),o.setRenderTarget(null),o.render(t,e),o.autoClear=!1,o.render(this.composite,os),o.autoClear=!0}}const pe=new I;function ht(i,t,e,s,a,r){const o=2*Math.PI*a/4,l=Math.max(r-2*a,0),n=Math.PI/4;pe.copy(t),pe[s]=0,pe.normalize();const c=.5*o/(o+l),u=1-pe.angleTo(i)/n;return Math.sign(pe[e])===1?u*c:l/(o+l)+c+c*(1-u)}class Ss extends wi{constructor(t=1,e=1,s=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(t/2,e/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:a,radius:r},o===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const n=new I,c=new I,u=new I(t,e,s).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,g=p.length/6,y=new I,v=.5/o;for(let b=0,m=0;b<p.length;b+=3,m+=2)switch(n.fromArray(p,b),c.copy(n),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),p[b+0]=u.x*Math.sign(n.x)+c.x*r,p[b+1]=u.y*Math.sign(n.y)+c.y*r,p[b+2]=u.z*Math.sign(n.z)+c.z*r,f[b+0]=c.x,f[b+1]=c.y,f[b+2]=c.z,Math.floor(b/g)){case 0:y.set(1,0,0),h[m+0]=ht(y,c,"z","y",r,s),h[m+1]=1-ht(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),h[m+0]=1-ht(y,c,"z","y",r,s),h[m+1]=1-ht(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),h[m+0]=1-ht(y,c,"x","z",r,t),h[m+1]=ht(y,c,"z","x",r,s);break;case 3:y.set(0,-1,0),h[m+0]=1-ht(y,c,"x","z",r,t),h[m+1]=1-ht(y,c,"z","x",r,s);break;case 4:y.set(0,0,1),h[m+0]=1-ht(y,c,"x","y",r,t),h[m+1]=1-ht(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),h[m+0]=ht(y,c,"x","y",r,t),h[m+1]=1-ht(y,c,"y","x",r,e);break}}static fromJSON(t){return new Ss(t.width,t.height,t.depth,t.segments,t.radius)}}const zt=.642,it=.647,ct=.155,ft=.085,ri=Math.PI/4,{lerp:Pe,smoothstep:ni}=Ms,qt=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(i=>({...i,footprint:.346*Math.hypot(i.size[0],i.size[2])+.042}));function va(i,t){return qt.reduce((e,{x:s,z:a,footprint:r})=>Math.max(e,s*i+a*t+r),0)}const ya=Math.max(...qt.map(({x:i,z:t,footprint:e})=>Math.hypot(i,t)+e));function li(i,t,e){const s=[],a=[],r=[],o=[];for(let c=0;c<=i;c++){const u=c/i,[p,f,h,g,y=[0,Math.sin(g),Math.cos(g)]]=t(u);for(let v=0;v<=4;v++){const b=2*v/4-1,m=e(u)*b,w=(1-b*b)*.014*Math.sin(Math.PI*u);s.push(p+y[0]*m,f+y[1]*m+Math.cos(g)*w,h+y[2]*m-Math.sin(g)*w),a.push(b*.5+.5,u);const z=.74+.43*b*b+.15*Math.sin(u*17+b*2.4);if(r.push(z,z*.99,z*.96),c===0||v===4)continue;const M=(c-1)*5+v,T=M+4+1;o.push(M,M+1,T,T,M+1,T+1)}}const n=new ot;return n.setAttribute("position",new W(new Float32Array(s),3)),n.setAttribute("uv",new W(new Float32Array(a),2)),n.setAttribute("color",new W(new Float32Array(r),3)),n.setIndex(o),n.computeVertexNormals(),n}function hi(i){const t=i.map(s=>s.index?s.toNonIndexed():s),e=ki(t);for(const s of t)s.dispose();for(const s of i)s.index&&s.dispose();return e}function xa(){const i=(n,c,u,p,f,h,g)=>new Ss(n,c,u,2,p).translate(f,h,g),t=zt+.045,e=i(zt,it-ct,zt,.022,0,(it-ct)/2,0),s=e.groups.find(({materialIndex:n})=>n===2),a=[];for(let n=0;n<e.attributes.position.count;n++)(n<s.start||n>=s.start+s.count)&&a.push(n);e.setIndex(a),e.clearGroups();const r=i(t,ct,t,.023,0,it-ct/2+.003,0),o=[i(t,.009,ft,.003,0,it+.005,0),i(ft,.009,t,.003,0,it+.008,0),i(ft,.052,ft*.78,.017,0,it+.03,0)],l=[];for(const n of[-1,1]){const c=n*(zt/2+.004),u=n*(t/2+.003),p=it-ct;o.push(i(.011,p,ft,.004,c,p/2,0),i(ft,p,.011,.004,0,p/2,c),i(.01,ct,ft,.004,u,it-ct/2,0),i(ft,ct,.01,.004,0,it-ct/2,u));for(const h of[.014,p,it-.012]){const g=h>=p?t:zt,y=n*(g/2-.004);l.push(i(g,.009,.009,.003,0,h,y),i(.009,.009,g,.003,y,h,0))}for(const h of[-1,1])l.push(i(.011,p-.018,.011,.003,n*(zt/2-.005),p/2,h*(zt/2-.005))),l.push(i(.008,ct-.027,.008,.003,n*(t/2-.009),it-ct/2,h*(t/2-.009)));const f=n>0?.298:.28;o.push(li(42,h=>{const g=h*2*Math.PI,y=Math.cos(g),v=Math.sin(g),b=.36,m=Math.cos(b),w=Math.sin(b),z=f*.48,M=.056,T=-z*y,S=M*v,L=new I(n*(-y*M*m-v*z*w),-y*M*w+v*z*m,.062+.024*Math.cos(g*2)).normalize().toArray();return[n*(.159+T*m-S*w),it+.079+T*w+S*m,.064*v+n*.023*(1-y),n*(.35+.71*v),L]},h=>ft*(.28+.14*Math.sin(Math.PI*h))).rotateY(-ri)),o.push(li(18,h=>[n*h*(f+.014),it+.024+.03*Math.sin(Math.PI*h)-h*h*.019,h*(n>0?.146:.11),n*(.29+h*.53)],h=>ft*(h>.9?.22:.37)).rotateY(-ri))}for(const n of o)n.attributes.color||n.setAttribute("color",new W(new Float32Array(n.attributes.position.count*3).fill(1),3));return{shell:e,lid:r,bands:hi(o),frame:hi(l)}}function wa(i,t){const e=Math.round(215*t**1.4),s=[],a=[],r=new se(i);for(let n=0;n<e;n++){const c=n%3-1,u=n>=e*.8,p=n%2?-1:1,f=n*47%223/223,h=n*61%223/223,g=u?p*(.177+f*.119):(f-.5)*.519+.033*c,y=u?p*(.18+h*.113):(h-.5)*.528+.012*c,v=n*97%223/223,b=u?.068+v*.369:.042+Math.pow(v,1.24)*.435;s.push(g,b,y);const m=n%14===0?10.8:4+n%13*.44;a.push(m*(1-.32*v),n*1.43,.53+.46*(n*11%17)/16,Number(u))}const o=new ot;o.setAttribute("position",new W(new Float32Array(s),3)),o.setAttribute("aStar",new W(new Float32Array(a),4));const l=new vt(o,new U({transparent:!0,depthWrite:!1,blending:at,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new I(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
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
      }`}));return l.renderOrder=3,l}function ba(){const i=zt/2-.015,t=it-ct-.001,e=new wi(i*2,t,i*2).translate(0,t/2,0),s=new et(e,new U({transparent:!0,depthWrite:!1,blending:at,uniforms:{uAlpha:{value:0},uTint:{value:new I(1,.77,.69)},uEye:{value:new I}},vertexShader:`varying vec3 vLocal;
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
      }`}));return s.renderOrder=2,s}function Ma(i){const t=new ie(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),e=new et(t,new U({transparent:!0,depthWrite:!1,blending:at,uniforms:{uAlpha:i,uTint:{value:new I(.91,.66,.61)},uRibbon:{value:new I(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return e.renderOrder=1,e}function za(i){const e=new ie(2.3,1.15).translate(0,-.575,.2),s=new et(e,new U({transparent:!0,depthWrite:!1,blending:at,uniforms:{uAlpha:i,uTint:{value:new I(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return s.renderOrder=1,s}const _a=xa();class ka extends ee{constructor(t,e,s,a){super(),this.layout=s,this.restAngle=Math.atan2(s.x,s.z),this.restRadius=Math.hypot(s.x,s.z),this.phone=e,this.phase=a*2.4,this.satin=new se,this.grounded={value:0},this.contact=Ma(this.grounded),this.longLight=za(this.grounded),this.reflection=new ee,this.reflection.position.set(s.x,X,s.z),this.reflection.add(this.contact,this.longLight);const[r,o,l]=s.size,n=Math.sqrt(r*l);this.contact.scale.set(n,1,.66+.34*s.glow),this.longLight.scale.set(n,o,1),this.glass=gs({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:e,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=gs({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:e,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new xi({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:ws,vertexColors:!0}),this.frame=new bi({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});const{shell:c,lid:u,bands:p,frame:f}=_a;this.shell=new et(c,this.glass),this.lid=new et(u,this.lidGlass),this.ribbon=new et(p,this.gold),this.edges=new et(f,this.frame),this.edges.renderOrder=1,this.sparks=wa(t.spark.color,s.glow),this.lantern=ba(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,e,s){this.gold.color.set(this.layout.ribbon[t?0:e?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":e?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":e?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":e?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(s).lerp(new I(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(s,.22),this.longLight.material.uniforms.uTint.value.copy(s).lerp(new I(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(s).lerp(new I(1,.84,.72),.72)}update(t,e,s,a,r,o,l){const{x:n,z:c,yaw:u,lean:p,glow:f,rise:h,inner:g,size:[y,v,b]}=this.layout,m=ni(1-a,.012,.988),w=Math.max(r,m),z=this.restAngle+m*s,M=Math.sin(z),T=Math.cos(z),{sin:S,cos:L,radiusX:A,radiusZ:P}=e,_=M*L-T*S,F=T*L+M*S,R=Pe(this.restRadius,A*(g?.73:.99),m),C=Pe(this.restRadius,P*(g?.62:.78),m),Q=w*Pe(1,this.phone?.69:.84,m),D=g?m*Pe(1.29,1,m):m,$=p*(1-m),H=u+m*(2*Math.sin(s+this.phase)),G=Math.abs(Math.sin($))*zt/2*(y*Math.abs(Math.sin(H))+b*Math.abs(Math.cos(H)))*Q;this.position.set(_*R*L+F*C*S,X+G+D*(h+Math.sin(t*.81+this.phase)*.11),F*C*L-_*R*S),this.rotation.set($,H,0),this.scale.set(y*Q,v*Q,b*Q),this.visible=w>.015,this.grounded.value=f*r*ni(a,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=w*.82,this.lantern.material.uniforms.uAlpha.value=w*(.37+.63*f),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(o.x-n*l,o.z-c*l)}}function Sa(i,t=!1){const e=new Ge,s=new et(new bs(20,32,16),new U({side:Po,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));e.add(s);const a=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[g,y,v]of a){const b=new et(new ie(...y),new bi({color:new se(...v),side:2}));b.position.fromArray(g),b.lookAt(0,0,0),e.add(b)}const r=t?140:260,o=new Float32Array(r*3),l=new Float32Array(r*3);let n=4127;const c=()=>(n=n*1664525+1013904223>>>0)/4294967296;for(let g=0;g<r;g++){const y=c()*1.4-.45,v=c()*Math.PI*2,b=Math.sqrt(1-y*y)*9;o.set([Math.cos(v)*b,y*9,Math.sin(v)*b],g*3);const m=c()<.7,w=3+c()*9;l.set(m?[w,w*.82,w*.55]:[w*.6,w*.82,w],g*3)}const u=new ot;u.setAttribute("position",new W(o,3)),u.setAttribute("color",new W(l,3));const p=new vt(u,new U({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));e.add(p);const f=new go(i),h=f.fromScene(e,0,.1,30,{size:t?128:256});return f.dispose(),e.traverse(g=>{g.geometry?.dispose(),g.material?.dispose()}),h}const Ta=Math.PI*2;function Qi(i){return()=>(i=1664525*i+1013904223>>>0,i/4294967296)}function Ca(i){const t=13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i);return[16*Math.sin(i)**3/5.6,t/5.55+.46]}const ge=Array.from({length:257},(i,t)=>Ca(t/256*Ta)),Wt=[0];for(let i=1;i<ge.length;i++){const[t,e]=ge[i],[s,a]=ge[i-1];Wt.push(Wt[i-1]+Math.hypot(t-s,e-a))}function Ri(i){const t=i*Wt[256];let e=0,s=256;for(;s-e>1;){const r=e+s>>>1;Wt[r]<t?e=r:s=r}const a=(t-Wt[e])/(Wt[s]-Wt[e]);return ge[e].map((r,o)=>r+(ge[s][o]-r)*a)}function Aa(){const i=Qi(2736),t=520,e=new Float32Array(t*3),s=new Float32Array(t);for(let l=0;l<t;l++)e.set([(i()-.5)*19,(i()-.5)*14,i()*16-10],l*3),s[l]=i()**4;const a=new ot;a.setAttribute("position",new W(e,3)),a.setAttribute("aSize",new W(s,1));const r=new U({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:at,vertexShader:`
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
    `}),o=new vt(a,r);return o.frustumCulled=!1,o}const Jt=2*Math.PI;Array.from({length:10},(i,t)=>{const e=t*Jt/10,s=t%2?.39:1;return[Math.sin(e)*s,Math.cos(e)*s]});function $i(i){const t=i();if(t<.22){const f=i()*Jt,h=Math.pow(i(),1.3)*.24;return[Math.cos(f)*h,Math.sin(f)*h]}const e=Math.floor(i()*8),s=e%2===0,a=s?e===0||e===4?1.15:1.02:.78,r=s?.17:.125,o=e*Jt/8,l=Math.sin(o),n=Math.cos(o);if(t<.56){const f=i()<.5?-1:1,h=Math.pow(i(),.92),g=.12+h*(a-.12),y=(1-h)*r,v=(i()-.5)*.014;return[l*g+n*(f*y+v),n*g-l*(f*y+v)]}if(t<.76){const f=i()<.5?-1:1,h=Math.pow(i(),.95),g=.12+h*(a-.12),y=(1-h)*r*Math.pow(i(),.7);return[l*g+n*f*y,n*g-l*f*y]}if(t<.89){const f=(e+1)*Jt/8,h=i(),g=s?.36:.29,y=s?.29:.36,v=Math.sin(o)*g*(1-h)+Math.sin(f)*y*h,b=Math.cos(o)*g*(1-h)+Math.cos(f)*y*h;return[v+(i()-.5)*.012,b+(i()-.5)*.012]}const c=(e+.5)*Jt/8,p=.16+Math.pow(i(),.95)*.3;return[Math.sin(c)*p+(i()-.5)*.008,Math.cos(c)*p+(i()-.5)*.008]}function Bi(i,t,e=!1){const[s,a]=Ri((i+.5)/t),r=i*.61803398875%1,o=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,l=e?.67+.33*r:i%5?.78+.22*r:.3+.48*Math.sqrt(o);return[s*.35*l,((a-.46)*(5.55/16)+.125)*l]}function La(i,t){const e=i%6,s=e*Jt/6,a=Math.floor(i/6),r=(a*.61803398875+e*.133)%1-.5,o=a%6,l=(Math.floor(a/6)+.5)/Math.ceil(t/36);let n=r*.1,c=.035+.97*l;if(o>=2){const u=o>=4;n=(o%2?1:-1)*(u?.225:.27)*l+r*.068,c=(u?.64:.36)+(u?.19:.215)*l}return[Math.sin(s)*c+Math.cos(s)*n,Math.cos(s)*c-Math.sin(s)*n]}const ys=i=>i==="heart"||i==="snowflake";function Ii(i,t,e=i==="star"?2400:ys(i)?2880:1450){const s=Qi(937153),a=new Float32Array((e+1)*3),r=new Float32Array(e+1),o=i==="heart"?Bi:La,l=ys(i);r[0]=-1;for(let c=1;c<=e;c++){const[u,p]=i==="custom"&&t?.length?t[Math.floor(s()*t.length)]:l?o(c-1,e):$i(s);a.set([u,p,(s()-.5)*(l?.004:.012)],c*3),r[c]=s()}const n=new ot;return n.setAttribute("position",new W(a,3)),n.setAttribute("seed",new W(r,1)),n}function ci(i,t,e){const s=new U({transparent:!0,depthWrite:!1,depthTest:!1,blending:at,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new I(1,.72,.44)},flare:{value:1},bold:{value:ys(i)?1:0},...e},vertexShader:`attribute float seed;
      uniform float time, dpr, flare, bold;
      varying float vSeed, vLight;
      ${e?`${Vt}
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
      }`}),a=new vt(Ii(i,null,t),s);return a.frustumCulled=!1,a}async function kr(i){const t=await createImageBitmap(i),e=document.createElement("canvas");e.width=e.height=72;const s=e.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(t.width,t.height),r=t.width*a,o=t.height*a;s.drawImage(t,(72-r)/2,(72-o)/2,r,o),t.close();const l=s.getImageData(0,0,72,72).data,n=[];for(let v=0;v<72;v++)for(let b=0;b<72;b++){const m=(v*72+b)*4;l[m+3]>128&&Math.min(l[m],l[m+1],l[m+2])<235&&n.push([b,v])}if(n.length<12){for(let v=0;v<5184;v++)l[v*4+3]>128&&n.push([v%72,Math.floor(v/72)]);if(n.length>r*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(n.length<12)throw new Error("The shape has too few visible pixels.");const c=n.map(([v])=>v),u=n.map(([,v])=>v),p=Math.min(...c),f=Math.min(...u),h=Math.max(...c),g=Math.max(...u),y=Math.max(h-p,g-f,1)/2;return n.map(([v,b])=>[Math.round((v-(p+h)/2)/y*1e3)/1e3,Math.round(((f+g)/2-b)/y*1e3)/1e3])}function yt(i,t,e){let s=9241;const a=()=>(s=s*1664525+1013904223>>>0)/4294967296,r=new Float32Array(i*t);for(let l=0;l<i;l++)r.set(e(a,l),l*t);const o=new ot;return o.setAttribute("position",new W(new Float32Array(i*3),3)),o.setAttribute("seed",new W(r,t)),o}function xt(i,t,e,s){const a=new vt(i,new U({uniforms:t,vertexShader:e,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:at}));return a.frustumCulled=!1,a}const Hi=132e3,ui=6,Fa=7.8,Pa=qt.map(({x:i,z:t,size:e,footprint:s})=>`vec4(${i.toFixed(3)}, ${t.toFixed(3)}, ${(s-.08).toFixed(3)}, ${(.647*e[1]).toFixed(3)})`).join(", "),Ea=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${qt.length}] = vec4[${qt.length}](${Pa});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${qt.length}; i++) {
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
  }`;function Da(){const i=xt(yt(Hi,4,(t,e)=>[e%ui,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new I},uReach:{value:0},uGain:{value:0},uTint:{value:new I(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${Ea}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${Fa.toFixed(1)} + seed.x / ${ui.toFixed(1)});
      float radius = .24 + (6.46 + uReach * smoothstep(.17, .73, age)) * age;
      float edge = seed.z + fract(seed.y * 4379.) - 1.;
      float grains = step(.19, fract(seed.z * 127.));
      float angle = seed.y * 6.283185;
      float band = mix(.20, .69, age) * mix(1.8, 1., grains);
      float r = radius + edge * band + .038 * sin(3. * angle + seed.x + age * 2.);
      vec3 p = vec3(cos(angle) * r, ${X.toFixed(2)}, sin(angle) * r);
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
    }`);return i.material.depthTest=!0,i}const Ee=6,Qa=4200;function xs(){const i=yt(Qa*Ee,4,(t,e)=>{e%Ee===0&&(xs.seed=[t(),t(),t(),t()]);const[s,a,r,o]=xs.seed;return[s,a,r,e%Ee+o*.5]});return xt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new I(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${Si}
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
      float trail = 1. - k / ${Ee}.;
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
    }`)}function Ra(i){let e=71312;const s=()=>(e=e*1664525+1013904223>>>0)/4294967296,a=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(555),l=new Float32Array(185);for(let c=0;c<185;c++){const u=Math.min(xe-1,Math.floor(xe*(1-s()**.58))),p=s()<.72,f=p?.86+.2*s():.48+.38*s(),h=Ko(u,f,s()*Math.PI*2);a.set(h,c*3),r.set(c%4?[1,.95,.96]:[1,.92,.82],c*3),o.set([s()*32,p?18.6+s()**1.9*20:12+s()**2.2*14,.45+s()*1.8],c*3),l[c]=p?1.07:.96}const n=Ti(o,r,a,i);return n.geometry.attributes.visibility.array.set(l),n.material.depthTest=!1,n.material.uniforms.uFloor.value=.44,n}function $a(){return xt(yt(2048,3,(t,e)=>[e%4,Math.floor(e/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function Ba(){return xt(yt(100,4,i=>[i(),i(),i(),i()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const Wi=1100;function Ia(){const i=yt(Wi,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return xt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function Ha(i){const t=yt(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return xt(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new I(1,.5,.6)},uHigh:{value:new I(1,.85,.6)},...i},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    ${Vt}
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
    }`)}function Wa(){const i=yt(900,4,t=>{const e=t()*1.7-.7,s=t()*6.2832,a=Math.sqrt(1-e*e);return[Math.cos(s)*a,e,Math.sin(s)*a,t()]});return xt(i,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new I(0,3.5,0)}},`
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
    }`)}const Ga="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Gi=7e3;function qa(){const i=yt(Gi,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return xt(i,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new I(1,.5,.6)},uHigh:{value:new I(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${Ga}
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
    }`)}const De=20,di=12;function Va(i,t){let e=48271;const s=()=>(e=e*1664525+1013904223>>>0)/4294967296,a=[],r=De+di,o=[],l=[],n=2,c=es.length-3,u=(z,M,T,S)=>{const L=Fi(z,M,T,S),A=.78;for(const P of a)if(P.distanceTo(L)<A)return null;return L},p=(z,M,T=s)=>{a.push(z);const S=M?.145+.048*T():.125+.042*T(),L=T()*Math.PI*2,A=(T()-.5)*(M?.35:.28),P=M?t?210:240:t?300:380;o.push({anchor:z,isStar:M,size:S,phase:L,tilt:A,particles:P})};for(let z=0;z<r;z++){const M=z<De,T=M?z/De:(z-De)/di,S=n+(M?T:(T+.14)%1)*(c-n);let L=null;for(let A=0;A<28&&!L;A++){const P=Math.max(n,Math.min(c,Math.round(S+(s()-.5)*1.6))),_=es[P][2],F=Math.floor((z*1.618034*_+A*.618*_)%_),R=.9+.16*s(),C=.08+.08*s();L=u(P,F,R,C)}L?p(L,M):l.push({isStar:M,tierFloat:S})}for(const{isStar:z,tierFloat:M}of l){const T=Array.from({length:c-n+1},(L,A)=>n+A).sort((L,A)=>Math.abs(L-M)-Math.abs(A-M));let S;for(const L of T){for(let A=0;A<es[L][2]&&!S;A++)S=u(L,A,1,.12);if(S)break}S&&p(S,z,()=>.5)}const f=o.reduce((z,M)=>z+M.particles,0),h=new Float32Array(f*3),g=new Float32Array(f*3),y=new Float32Array(f*4),v=new Float32Array(f);let b=0;for(const z of o)for(let M=0;M<z.particles;M++){const[T,S]=z.isStar?$i(s):Bi(M,z.particles,!0);h[b*3]=z.anchor.x,h[b*3+1]=z.anchor.y,h[b*3+2]=z.anchor.z,g[b*3]=T,g[b*3+1]=S,g[b*3+2]=0,y[b*4]=z.size,y[b*4+1]=z.phase,y[b*4+2]=z.tilt,y[b*4+3]=z.isStar?1:0,v[b]=s(),b++}const m=new ot;m.setAttribute("position",new W(h,3)),m.setAttribute("localPos",new W(g,3)),m.setAttribute("meta",new W(y,4)),m.setAttribute("seed",new W(v,1));const w=new vt(m,new U({transparent:!0,depthWrite:!1,depthTest:!0,blending:at,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new I(1,.86,.88)},...i},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      ${Vt}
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
      }`}));return w.frustumCulled=!1,w.renderOrder=1,w}function ja(){const t=yt(2e4,4,(e,s)=>[s/2e4,e(),e(),e()]);return xt(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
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
    }`)}const Lt=4801,Xt=92,pi=.048,fi=10.6;class Ua extends vt{constructor(t,e){const s=new Eo(Array.from({length:145},(n,c)=>{const u=c/144,p=2.6-u*4.18*2*Math.PI,f=.16+2.84*(1-.95*u**1.15)**1.18;return new I(Math.cos(p)*f,-2.99+6.02*u,Math.sin(p)*f)}));s.arcLengthDivisions=1024;const a=Lt+Xt+1,r=new Float32Array(a*3);s.getSpacedPoints(Lt-1).forEach((n,c)=>n.toArray(r,c*3));const o=new Float32Array(a*2);for(let n=0;n<Lt;n++)o[n*2+1]=n/(Lt-1);o[Lt*2]=2;for(let n=1;n<=Xt;n++)o.set([1,n/Xt],(Lt+n)*2);const l=new ot;l.setAttribute("position",new W(r,3).setUsage(ve)),l.setAttribute("style",new W(o,2)),super(l,new U({transparent:!0,depthWrite:!1,depthTest:!0,blending:at,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:t?.89:1},...e},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        ${Vt}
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
            * smoothstep(0., .016, uTravel - style.y * ${pi});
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
        }`})),this.frustumCulled=!1,this.curve=s,this.sample=new I}update(t,e){if(this.visible=e>.01,!this.visible)return;const s=t%fi/fi;this.material.uniforms.uTravel.value=s,this.material.uniforms.uAlpha.value=e;const a=this.geometry.attributes.position;for(let r=0;r<=Xt;r++)this.curve.getPointAt(Math.max(0,s-r/Xt*pi),this.sample).toArray(a.array,(Lt+r)*3);a.clearUpdateRanges(),a.addUpdateRange(Lt*3,(Xt+1)*3),a.needsUpdate=!0}}function Oa(){const i=yt(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return xt(i,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function qi(i,t,e,s){const a=new ot;a.setAttribute("position",new W(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const r=new et(a,new U({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:at,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${i.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return r.frustumCulled=!1,r}function Na(){const i=new ie(15,15).rotateX(-Math.PI/2).translate(0,X-.004,0);return new et(i,new U({transparent:!0,depthWrite:!1,blending:at,uniforms:{uAlpha:{value:0},uLow:{value:new I},uHigh:{value:new I}},vertexShader:`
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
      }`}))}function Xa(){const i=qi(3.4,3.7,{uAlpha:{value:0},uLow:{value:new I},uHigh:{value:new I}},`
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
    }`);return i.position.y=-.1,i}function Ya(){return qi(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new I(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}const ls=new I(1,1,1),Za=new I(1,.82,.77),We=2300,Vi=3850,Qe=We+Vi+450,Ka={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},hs=16.62,cs=Math.tan(Math.PI*35/360),mi=.002,Ja=1.57,us=.8,{clamp:nt,damp:Ht,euclideanModulo:tr,lerp:tt,smoothstep:V}=Ms;class ji{constructor(t,e,s={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.phone=!!s.phone;const a=si[s.materialPreset]??si[na];if(this.renderer=new vo({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new Ge,this.environment=Sa(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new Do(35,1,.1,75),this.field=new ga(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.flight={uWeights:this.field.uniforms.uWeights,uFlightTime:this.field.uniforms.uTime,uFlightWidth:{value:1},uFlightScale:{value:1}},this.fir=new ra(this.phone,this.field.uniforms,this.flight,s.still,o=>this.prepare(o)),this.targetWeights=new I(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new ee,this.world.add(this.display),this.air=Aa(),this.world.add(this.air),this.wakes=$a(),this.stars=Array.from({length:5},()=>ci("star",350)),this.topper=ci("heart",void 0,this.flight),this.swirl=Ia(),this.streaks=Ha(this.flight),this.burst=Wa(),this.galaxy=qa(),this.ribbons=ja(),this.ribbons.material.depthTest=!0,this.track=new Ua(this.phone,this.flight),this.ornaments=new da(a,this.phone),this.boughs=Ra(this.flight),this.motifs=Va(this.flight,this.phone),this.streams=xs(),this.rings=Da(),this.firework=Ba(),this.flies=Oa(),this.glow=Xa(),this.mirror=Na(),this.flare=Ya(),this.gifts=qt.map((o,l)=>new ka(a,this.phone,o,l)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new te,this.orbitGoal=new te,this.cameraDistance=hs,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||(this.phone?24e3:14e4),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new I,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.prepare(this.world,[this.field.simulation,this.field.glowScene,this.field.spread,this.field.composite]).finally(()=>{this.previous=performance.now(),this.renderer.setAnimationLoop(o=>this.frame(o))})}async prepare(t,e=[]){if(!this.settings.still)try{const s=[t,...e.filter(Boolean)].map(a=>{const r=[];a.traverse(l=>{l.visible||(r.push(l),l.visible=!0)});const o=this.renderer.compileAsync(a,this.camera,a===t||!a.isScene?this.world:a);for(const l of r)l.visible=!1;return o});await Promise.all(s)}catch(s){console.warn("Shader warm-up skipped.",s)}}setTopper(t,e){this.topper.geometry.dispose(),this.topper.geometry=Ii(t,e),this.topper.material.uniforms.bold.value=t==="heart"||t==="snowflake"?1:0,this.topperKind=t}setColors(t,e=!1){for(const[r,o]of[this.low,this.high].entries()){const l=Number.parseInt(t[r].slice(1),16);o.set((l>>16)/255,(l>>8&255)/255,(l&255)/255)}const s=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,a=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(const r of this.gifts)r.setPalette(s,a,this.high);e&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(Ka[t])}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(const e of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(s=>s.longLight.material.uniforms)])e.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height;const t=this.phone?Ja:1;this.camera.zoom=this.frontDesign||this.phone?Math.min(1,this.camera.aspect*1.9/(16/9)*t):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign||this.phone?hs:hs*Math.max(1,.8/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,e){if(this.state==="cloud"){this.spinVelocity=nt(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=nt(this.orbitGoal.y+e*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=nt(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=nt(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(e=>({button:e,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,e){let s;for(const a of this.orbs)a.active&&Math.hypot(t-a.x,e-a.y)<=a.radius+11&&(!s||a.depth<s.depth)&&(s=a);return s?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(t=!0){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();const e=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height))),s=Math.max(.48,Math.round(e*this.dprScale*100)/100),a=this.weights&&this.targetWeights&&this.weights.distanceTo(this.targetWeights)>.01,r=this.renderer.getDrawingBufferSize(this.bufferSize??=new te),o=r.x===Math.floor(this.width*(this.dpr??s))&&r.y===Math.floor(this.height*(this.dpr??s));if(!(!t&&o&&(a||Math.abs(s-this.dpr)<.08))){this.dpr=s,this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.resizeGlow(),this.air.material.uniforms.uDpr.value=this.dpr;for(const l of[...this.stars,this.topper])l.material.uniforms.dpr.value=this.dpr;for(const l of this.fx)l.material.uniforms.uDpr.value=this.dpr}}setLowPower(t){this.lowPower=t,t&&(this.count=Math.min(this.count,15e3),this.dprScale>us&&(this.dprScale=us,this.resize(!0)))}resizeGlow(){this.field.resize(this.width,this.height,this.dpr,this.bloomScale)}adapt(t,e){if(this.settings.fixedCount||t<=0||!this.fir.children.length||(this.canopyAt??=e,e-this.canopyAt<1200)||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||e-(this.lastQuality??this.started)<275))return;this.lastQuality=e,this.intervals.sort((l,n)=>l-n);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?pa:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=e+950):s<17.65&&e>(this.slowUntil||0)&&(this.count=Math.min(this.lowPower?4e4:o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(this.lowPower?us:1,this.dprScale+.028)),r!==this.bloomScale&&this.resizeGlow(),a!==this.dprScale&&this.resize(!1)}frame(t){if(document.hidden&&!this.settings.still)return;const e=t-this.previous,s=nt(e/1e3,0,.05);this.previous=t,this.paused&&(this.started+=e);const a=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,o=this.reduced?2:nt((r-We)/Vi*1.1,-.07,2);this.adapt(e,t);const l=this.burstAt===void 0?0:V(a-this.burstAt,0,4.2),n=this.showStart!==void 0,c=n?tt(.95,1,l):1,u=n?tt(tt(-.32,.14,nt(o,0,1)),0,l):0;this.orbit.x=Ht(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=Ht(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=Ht(this.sweep??0,u,3,s),this.gestureScale=Ht(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const p=-.098,f=X*this.gestureScale-p,h=this.frameDistance*c*this.zoom;this.cameraDistance=Ht(this.cameraDistance,h,n?2.2:7,s);const g=Math.asin(nt((f+.46)/this.cameraDistance,-.95,.95)),y=Math.asin(nt(f/this.cameraDistance+.1,-.95,.95)),v=Math.max(g,y+this.orbit.y),b=Math.sin(v),m=Math.cos(v),w=this.orbit.x+this.sweep,M=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?va(Math.sin(w),Math.cos(w)):ya)*this.gestureScale,T=nt(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),S=cs/this.camera.zoom;this.clearance=M*m+f*b+(M*b-f*m)/(S*T),this.cameraDistance=Math.max(this.cameraDistance,this.clearance*V(this.weights.x,.12,.97));const L=this.cameraDistance*m;this.camera.position.set(Math.sin(w)*L,p+b*this.cameraDistance,Math.cos(w)*L),this.camera.lookAt(0,p,0),this.camera.updateMatrixWorld();const A=this.reduced?1:1-Math.exp(-4.5*s);this.fir.children.length&&this.weights.lerp(this.targetWeights,A),this.turn=Ht(this.turn,a*.068+this.pointer*.33,3.1,s);const P=this.field.uniforms;P.uBuild.value=o,P.uTime.value=a,P.uTurn.value=this.turn,P.uWide.value=Math.max(1,this.camera.aspect/1.6),this.flight.uFlightWidth.value=this.phone?.82:Math.min(1.5,P.uWide.value),this.flight.uFlightScale.value=this.gestureScale,P.uRim.value=this.phone?.45:1,P.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1);const _=(.2+this.spinVelocity)*s;this.spin+=_,this.state!=="tree"?(this.giftTurn+=_,this.weights.x<.012&&(this.giftTurn=tr(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(w),this.carousel.cos=Math.cos(w),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*S*this.camera.aspect*(this.phone?.74:.76)),P.uLow.value.lerp(this.low,A),P.uHigh.value.lerp(this.high,A),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=Ht(this.air.material.uniforms.uSnow.value,this.snow,2,s);const F=V(o,.12,1.19);this.fir.update(F,this.weights.y+this.weights.z),P.uCanopyBlend.value=F,this.updateStars(a,o),this.updateEffects(a,o,F),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(a),this.onFrame?.(t,s,r)}updateStars(t,e){const s=e>-.046&&e<1.15,a=V(e,-.045,.03)*(1-V(e,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=e,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=a;for(const[l,n]of this.stars.entries()){const c=nt(e-l*.034,0,1),u=e*Math.PI*6.5+l*Math.PI*.4+.6,p=(2.9*(1-c)**.84+.07)*(1-V(e,1.05,1.14)),f=V(e,-.045,.034);n.visible=s,n.position.set(tt((l-2)*.32,Math.cos(u)*p,f),tt(-.8,-3.42+6.56*c,f),Math.sin(u)*p*f),n.scale.setScalar(.25+(1-c)*.075),n.rotation.set(n.position.z*-.017,this.orbit.x,t*.6+l*2.1);const h=n.material.uniforms;h.opacity.value=a,h.time.value=t,h.flare.value=.83,h.tint.value.set(1,.85-l*.053,.49+l*.065)}const r=V(e,1.025,1.25);this.topper.visible=r>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;const o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(ls,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(Za,.78))}updateEffects(t,e,s){const a=this.weights.x,r=1-V(0,.15,this.weights.y+this.weights.z),o=V(e,1,1.3)*a,l=nt(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Wi*l*tt(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*tt(.33,1,this.snow)));const n=this.swirl.material.uniforms;n.uTime.value=t,n.uAlpha.value=V(e,.15,.9)*tt(.22,1,this.snow),n.uFocus.value=this.cameraDistance;const c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=V(e,1,1.3),c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&e>=1.07&&this.burstAt===void 0&&(this.burstAt=t);const u=this.burst.material.uniforms,p=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=p>=0&&p<4.5,u.uTime.value=p,u.uClock.value=t,u.uOrigin.value.set(0,3.5,0);const f=this.field.uniforms.uLow.value,h=this.field.uniforms.uHigh.value,g=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&e>-.07&&e<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Gi*l)),g.uBuild.value=e,g.uTime.value=t;const y=this.ribbons.material.uniforms;y.uBuild.value=e,y.uTime.value=t;const v=this.cameraDistance*cs*this.camera.aspect/(this.gestureScale*this.camera.zoom);y.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,v*.89/2.75):1,y.uFine.value=this.phone?.86:1;const b=this.phone?tt(.43,.57,V(this.count,24e3,105e3)):.74,m=V(e,1.1,1.19);m>0&&(this.trackStart??=t);const w=this.reduced||this.settings.still?2.2:t-(this.trackStart??t);y.uAlpha.value=V(e,.18,.92)*a*b*(1-m),this.ribbons.visible=y.uAlpha.value>.01,this.track.update(w,m*b),this.ornaments.update(t,this.carousel,this.weights,e,s);const z=this.boughs.material.uniforms;z.uTime.value=t,z.uSpin.value=this.turn,z.uAlpha.value=V(e,1,1.3)*tt(.15,.05,1-a),this.boughs.visible=z.uAlpha.value>.01;const M=this.motifs.material.uniforms;M.uTime.value=t,M.uTint.value.copy(h).lerp(ls,.32),M.uAlpha.value=V(e,.38,1.18)*(this.phone?.9:1),this.motifs.visible=M.uAlpha.value>.01,this.streams.visible=!1;const T=this.flies.material.uniforms;T.uTime.value=t,T.uAlpha.value=o*.34,g.uLow.value.copy(f),g.uHigh.value.copy(h);const S=this.glow.material.uniforms;S.uAlpha.value=V(e,.2,1.1)*r*(this.frontDesign?1.2:1),this.glow.visible=S.uAlpha.value>.001,S.uLow.value.copy(f),S.uHigh.value.copy(h),this.glow.quaternion.copy(this.camera.quaternion);const L=this.mirror.material.uniforms;L.uAlpha.value=o*(this.frontDesign?1.2:1),L.uLow.value.copy(f),L.uHigh.value.copy(h),this.mirror.visible=o>.01;const A=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible&&r>.001,A.uAge.value=p,A.uTime.value=t,A.uAlpha.value=r*(this.topperKind==="star"?.82:1),A.uSoft.value=this.topperKind==="star"?1:0,A.uTint.value.copy(h).lerp(ls,.3);for(const R of this.gifts)R.update(t,this.carousel,this.giftTurn,a,o,this.camera.position,this.gestureScale);const P=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(Hi*(this.phone?.48:.72+.28*l))),P.uTime.value=t,P.uAlpha.value=V(e,-.06,.57)*(.15+.85*a);const _=this.phone?0:V(this.camera.aspect,1.1,2.36);P.uReach.value=2.65*_,P.uGain.value=tt(this.phone?.05:.14,.42,_),P.uTint.value.copy(f).lerp(h,this.phone?.81:.68),P.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),P.uGift.value=this.gifts[0].grounded.value;const F=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&e>1.05&&a>.96&&F<1.85,this.firework.visible){const R=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:C,cos:Q}=this.carousel,D=R*(this.phone?2.75:5.2);this.firework.position.set(D*Q-5.3*C,1.6+R*.55,-5.3*Q-D*C),this.firework.material.uniforms.uTime.value=F,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){const e=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const f of this.orbs)f.active=!1,f.button.style.opacity=mi;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(s,.001),r=this.height*this.camera.zoom/(2*cs),{spin:o,sin:l,cos:n,radiusX:c,radiusZ:u}=this.carousel,p=Math.min(1,4/Math.sqrt(e));for(let f=0;f<e;f++){const h=this.orbs[f],g=f*2.39996,[y,v]=Ri((f+.53)/e),b=o+f*Math.PI*2/e+.38,m=Math.sin(b),w=Math.cos(b),z=m*c,M=w*u,T=(f%3-1)*.5+Math.sin(t*.7+g)*.13,S=tt(M*n-z*l,1.5+Math.cos(g+t*.42)*.33,a),L=tt(z*n+M*l,y*.91,a),A=tt(T,v*.9+.13,a);this.photoPosition.set(L*s,A*s,S).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const P=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const _=nt(r*.48*this.gestureScale/P*p,13,this.phone?46:76);h.x=(this.photoPosition.x*.5+.5)*this.width,h.y=(-this.photoPosition.y*.5+.5)*this.height,h.radius=_,h.depth=this.photoPosition.z,h.active=s>.62&&this.state!=="tree";const F=_/45*(.28+s*.72),R=V(s,.14,.72)*tt(.58+.42*V(w,-1,.78),1,a),C=m*-25*(1-a);h.button.style.transform=`translate3d(${h.x-45}px,${h.y-45}px,0) perspective(450px) rotateY(${C}deg) scale(${F})`,h.button.style.opacity=Math.max(mi,R).toFixed(3),h.button.style.zIndex=Math.round((1-h.depth)*1e4)}}}async function Sr(i){const t=document.createElement("canvas"),e=new ji({clientWidth:720,clientHeight:760},t,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return e.setColors(i.colors,!0),e.setTopper(i.topper,i.shape),e.setBackground(i.background),e.frame(e.started+1e3),await new Promise(s=>t.toBlob(s,"image/png"))}finally{e.environment.dispose(),e.renderer.dispose(),e.renderer.forceContextLoss()}}const er="http://www.w3.org/2000/svg",Ui=/[，。！？；、：,.!?;:—…]/u,Y=/\p{Script=Han}/u,sr=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),ir=new Intl.Segmenter("zh",{granularity:"word"}),Et=i=>Array.from(sr.segment(i),({segment:t})=>t),gt=document.createElement("canvas").getContext("2d"),oe='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Ts=.3,me=/^[，。、！？；：…）》」』】,.!?;:]+$/u,or=/^[（《「『【]+$/u,Oi=/\p{Script=Latin}/u,Gt=document.createElement("canvas");Gt.width=256;Gt.height=256;const Ft=Gt.getContext("2d",{willReadFrequently:!0}),Re=new Map;let gi=-1;function Pt(i,t){if(!i||!i.trim()||!Ft||t<=0)return null;const e=document.fonts?[...document.fonts].filter(m=>m.status==="loaded").length:0;e!==gi&&(Re.clear(),gi=e);const s=Math.round(t),a=`${i}@${s}`;if(Re.has(a))return Re.get(a);const r=Math.max(24,Math.ceil(s*.8)),o=Math.ceil(s*2.4+r*2),l=Math.ceil(s*2.8+r*2);Gt.width<o&&(Gt.width=o),Gt.height<l&&(Gt.height=l);const n=r,c=Math.ceil(r+s*1.55);Ft.clearRect(0,0,o,l),Ft.font=`${s}px ${oe}`,Ft.fillStyle="#fff",Ft.textBaseline="alphabetic",Ft.fillText(i,n,c);const u=Ft.measureText(i).width,p=Ft.getImageData(0,0,o,l).data;let f=o,h=-1,g=l,y=-1;for(let m=0;m<l;m++){const w=m*o*4;for(let z=0;z<o;z++)p[w+z*4+3]>20&&(z<f&&(f=z),z>h&&(h=z),m<g&&(g=m),m>y&&(y=m))}const v=t/s,b=h>=f?{width:u*v,left:(f-n)*v,right:(h-n)*v,top:(g-c)*v,bottom:(y-c)*v,center:((g+y)*.5-c)*v,height:(y-g)*v}:null;return Re.set(a,b),b}const ar={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},rr={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function lt(i,t={},e){const s=document.createElementNS(er,i);for(const[a,r]of Object.entries(t))s.setAttribute(a,r);return e!==void 0&&(s.textContent=e),s}function nr(i){const t=[];let e="";for(const{segment:s}of ir.segment(i))or.test(s)?e+=s:me.test(s)&&t.length?t[t.length-1]+=s:(t.push(e+s),e="");return e&&t.push(e),t}const lr=i=>i.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function ds(i,t,e,s,a,r=!1){gt.font=`${e}px ${oe}`;const o=n=>{const c=Array.from(n),u=a?c.slice(0,-1).filter(p=>Y.test(p)).length*e*Ts:0;return gt.measureText(n).width+s*c.length-u},l=[];for(const n of i.split(`
`)){let c="";const u=p=>{for(const f of p){c&&o(c+f)>t&&f.trim()&&(l.push(c.trimEnd()),c="");for(const h of o(f)>t?Et(f):[f])c&&o(c+h)>t&&(l.push(c.trimEnd()),c=""),(c||h.trim())&&(c+=h)}};if(!a)u(n.match(/\s+|\S+/gu)??[]);else for(const p of lr(n))if(o(c+p)<=t)c+=p;else if(o(p)<=t)l.push(c.trimEnd()),c=p;else if(r)u(nr(p));else{c.trim()&&l.push(c.trimEnd());const f=Ni(p,t,e,s,a,!0);l.push(...f.slice(0,-1)),c=f.at(-1)??""}l.push(c.trimEnd())}return l}function Ni(i,t,e,s,a,r=!1){const o=ds(i,t,e,s,a,r),l=o.at(-1)??"",n=Et(l).length<=3||l.length<(o[0]?.length??0)*.4;if(o.length<2||!n)return o;let c=t*.45,u=t;for(let p=0;p<14;p++){const f=(c+u)/2;ds(i,f,e,s,a,r).length>o.length?c=f:u=f}return ds(i,u,e,s,a,r)}const hr=(i,t,e,s,a)=>i.split(`
`).flatMap(r=>Ni(r,t,e,s,a));function cr(i,t){const e=Et(i.trimStart())[0];return e?(gt.font=`${t}px ${oe}`,gt.measureText(e).actualBoundingBoxLeft):0}function ur(i,t){let e=!1;return Et(i).flatMap(s=>{const a=e?-t*Ts:0;return e=Y.test(s),[a,...Array(s.length-1).fill(0)]}).join(" ")}function Xi(i,t,e,s){i.textContent="";const a=Et(t).map((m,w,z)=>{const M=w>0?z[w-1]:"";return m===","&&Y.test(M)?"，":m}),r=a.some(m=>Oi.test(m)),o=r?Pt("ear",e)??Pt("ar",e)??Pt("a",e):null,l=Pt("柯",s),n=r&&o?o.bottom:l?.bottom??-s*.03,c=[];let u=0;const p=(m,w)=>Y.test(m)?s:w>=0&&Y.test(a[w])&&me.test(m)?m==="，"?s*1.48:s*1.15:e,f=(m,w)=>{if(m<0||w>=a.length)return 0;const z=a[m],M=a[w];if(!z||!M||!z.trim()||!M.trim())return 0;const T=Y.test(z),S=Y.test(M),L=p(z,m-1),A=p(M,m),P=Pt(z,L),_=Pt(M,A);gt.font=`${e}px ${oe}`;const F=gt.measureText(" ").width,R=P?P.right-P.width:0,C=_?_.left:0,Q=F-R+C,D=!T&&!S?e*.23:e*.2;return Math.max(0,D-Q)};let h=null;const g=()=>{h=null};let y=-1,v=!1,b=e;for(let m=0;m<a.length;m++){const w=a[m],z=/^\s+$/u.test(w),M=Y.test(w),T=v&&me.test(w);if(z){g();let S=m+1;for(;S<a.length&&/^\s+$/u.test(a[S]);)S++;const L=f(y,S),A={"font-size":e};L>.2&&(A.dx=L.toFixed(2)),u!==0&&(A.dy=(-u).toFixed(2),u=0),i.append(lt("tspan",A,w)),c.push(0),v=!1,b=e;continue}if(M||T){g();const S=T&&w==="，"?s*1.48:T?s*1.15:s,L=Pt(w,S);let A=0;L&&(M&&L.height<s*.26?A=n-s*.3-L.center:A=n-L.bottom,A=Math.max(-s*.2,Math.min(s*.34,A)));let P=0;if(y>=0&&(v||me.test(a[y]))){const R=Pt(a[y],b);if(R&&L){const C=R.width-R.right,Q=me.test(a[y]);P=(T?s*.06:Q?s*.24:s*.1)-C-L.left}else P=-s*(T?.24:Ts)}else y>=0&&!/^\s+$/u.test(a[m-1])&&(P=s*.06);const _=A-u;u=A;const F={"font-size":S.toFixed(2),"letter-spacing":0};Math.abs(P)>.15&&(F.dx=P.toFixed(2)),Math.abs(_)>.15&&(F.dy=_.toFixed(2)),i.append(lt("tspan",F,w)),c.push(A),y=m,v=M,b=S;continue}if(!h){const S={"font-size":e};u!==0&&(S.dy=(-u).toFixed(2),u=0),h=lt("tspan",S,""),i.append(h)}h.textContent+=w,c.push(0),y=m,v=!1,b=e}return{glyphs:a,shifts:c}}function dr(i,t,e){i.replaceChildren();const s=(t??"").trim();if(!s)return;const a=Y.test(s)&&Oi.test(s),r=Y.test(s)&&!a,o=r?28:30,l=lt("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),n=lt("text",{x:0,y:0,"font-family":oe,"font-size":o,class:"ink-caption-text","xml:space":"preserve"});l.append(n),i.append(l);const c=r?o:Math.round(o*.94);Xi(n,s,o,c);const u=n.getBBox(),p=Math.max(4,Math.ceil(o*.16)),f=Math.max(4,Math.ceil(o*.14)),h=Math.max(10,u.width+p*2),g=Math.max(10,u.height+f*2);l.setAttribute("viewBox",`${(u.x-p).toFixed(1)} ${(u.y-f).toFixed(1)} ${h.toFixed(1)} ${g.toFixed(1)}`);const y=e?Math.min(1,e/h):1;l.setAttribute("width",(h*y).toFixed(1)),l.setAttribute("height",(g*y).toFixed(1))}function pr(i,t){const e=t?.[i];if(e)return e.map(r=>r.map(([o,l],n)=>`${n?"L":"M"}${(o/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=i.normalize("NFD")[0],a=rr[s]||ar[s?.toLowerCase()];return a?a.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const vi=i=>Ui.test(i)?255:Y.test(i)?155:/^\s+$/u.test(i)?32:71;let fr=0;class mr{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++fr,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,e){this.content=t,this.medians=e,this.accessible.textContent=t.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(t=!1){const e=this.viewport.clientWidth-3;if(!this.content||e<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&e===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=e,this.lines=[],this.container.replaceChildren(),this.current=null;const s=lt("svg",{width:e,"aria-hidden":"true"}),a=lt("defs");s.append(a);const r=lt("g");s.append(r),this.container.append(s);const o=(u,p,f)=>{const h=p==="title",g=Y.test(u)&&/\p{Script=Latin}/u.test(u),y=Y.test(u)&&!g,v=oe,b=0;let m=Math.min(y?39:40,e*(y?.105:.14))+(p==="from"?2:0);if(h){gt.font=`66px ${v}`;const S=gt.measureText(u);m=66*Math.min(1,(e-22)/(Math.max(S.width,S.actualBoundingBoxRight)+66*b*u.length))}m*=f;const w=h?m*b:y?m*.02:0,z=Math.round(m*(h?1.24:y?1.32:1.25));let M=Math.min(39,e*.105)*f;if(p==="to"&&g){gt.font=`${m}px ${v}`;const T=gt.measureText(u.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,S=Et(u).filter(A=>Y.test(A)).length,L=T+S*M*.92+m*.6;if(L>e-16){const A=Math.max(.68,(e-16)/L);m*=A,M*=A}}return{title:h,family:v,size:m,height:z,spacing:w,chinese:y,mixed:g,hanSize:M,lines:h||p==="to"&&g?[u]:hr(u,e-16,m,w,y)}};let l=1;for(;l>.5;l*=.94){let u=8;for(const{text:p,role:f}of this.content){if(!p)continue;const{title:h,height:g,lines:y}=o(p,f,l);f==="from"&&(u+=11*l);for(const v of y)u+=v?g:g*.65;h&&(u+=7*l),f==="to"&&(u+=6*l)}if(u<=this.viewportHeight)break}let n=0,c=0;for(const{text:u,role:p}of this.content){if(!u)continue;const{title:f,family:h,size:g,height:y,spacing:v,chinese:b,mixed:m,hanSize:w,lines:z}=o(u,p,l);p==="from"&&(n+=11*l);for(const M of z){if(!M){n+=y*.65,c+=225;continue}const T=`ink-${this.id}-${this.lines.length}`,S=lt("mask",{id:T,x:0,y:n-5,width:e,height:y+15,maskUnits:"userSpaceOnUse"}),L=lt("rect",{x:0,y:n-5,width:0,height:y+15,fill:"white"}),A=lt("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});S.append(L,A),a.append(S);const P=n+g*.9,_=p==="to"||m,F=lt("text",{x:8+cr(M,m&&Y.test(Et(M)[0])?w:g),y:P,"font-family":h,"font-size":g,"letter-spacing":v,class:`ink-${p}`,mask:`url(#${T})`,"xml:space":"preserve"},M);let R;_?{shifts:R}=Xi(F,M,g,m?w:g):b&&F.setAttribute("dx",ur(M,g)),r.append(F);const C=[];let Q=0;const D=Et(M);for(let $=0;$<D.length;$++){const H=D[$],G=F.getNumberOfChars(),Z=F.getStartPositionOfChar(Math.min(Q,G-1))?.x??8,q=F.getEndPositionOfChar(Math.min(Q+H.length-1,G-1))?.x??Z+g*.55,J=m&&Y.test(H)?w:g;C.push({glyph:H,offset:Q,start:Z,end:q,size:J,shift:R?R[$]??0:0,from:c,duration:vi(H)}),c+=vi(H),Q+=H.length}this.lines.push({label:F,completed:L,animated:A,letters:C,y:n,size:g,baseline:P,height:y,end:c,visible:-1,mask:T}),n+=y,c+=140}f&&(n+=7*l),p==="to"&&(n+=6*l)}s.setAttribute("height",Math.max(18,n+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,e){if(t.animated.replaceChildren(),this.current=e,this.paths=[],this.length=0,!e.glyph.trim())return;const s=Y.test(e.glyph),a=Math.max(3,e.end-e.start),r=e.size??t.size,o=e.start-(s?0:r*.1),l=a+(s?0:r*.24),n=t.baseline+(e.shift??0)-r*(s?.88:.74),c=r*(s?1:.8);this.strokeBox={x:o,top:n,width:l,height:c};let u=pr(e.glyph,this.medians);Ui.test(e.glyph)&&(u=["M.27 .71Q.68 .68 .64 .94"]);for(const p of u){const f=lt("path",{d:p,transform:`translate(${o} ${n}) scale(${l} ${c})`,"stroke-width":s?.22:.31,visibility:"hidden"});t.animated.append(f);const h=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${h} ${h+.02}`),this.paths.push({path:f,length:h}),this.length+=h}}setElapsed(t){this.elapsed=t;let e;for(const h of this.lines){if(t>=h.end){h.visible!==h.letters.length&&(h.completed.setAttribute("width",this.width),h.animated.replaceChildren(),h.visible=h.letters.length,h.label.removeAttribute("mask"),h.label.removeAttribute("visibility"));continue}const g=h.letters.findIndex(m=>t<m.from+m.duration),y=h.letters[g];if(!y)continue;const v=t>=y.from?g:-1,b=v>=0||g>0;b!==h.label.hasAttribute("mask")&&(b?(h.label.setAttribute("mask",`url(#${h.mask})`),h.label.removeAttribute("visibility")):(h.label.removeAttribute("mask"),h.label.setAttribute("visibility","hidden"))),v!==h.visible&&(h.completed.setAttribute("width",v>0?y.start+h.size*.035:0),h.animated.replaceChildren(),h.visible=v),v>=0&&!e&&(e={line:h,letter:y})}if(!e)return;const{line:s,letter:a}=e;this.current!==a&&this.prepareGlyph(s,a);let r=this.length*Math.min(1,(t-a.from)/a.duration*1.08),o;for(const{path:h,length:g}of this.paths)h.setAttribute("visibility",r>.001?"visible":"hidden"),h.setAttribute("stroke-dashoffset",Math.max(0,g-r)),r>0&&(o={path:h,distance:Math.min(g,r)}),r-=g;if(!o)return;const l=o.path.getPointAtLength(o.distance),{x:n,top:c,width:u,height:p}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:n+l.x*u,y:c+l.y*p};const f=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function Tr(i){const{medians:t}=await new Response(i.stream().pipeThrough(new DecompressionStream("gzip"))).json();return t}function Cr(i,t){return Object.fromEntries([...new Set(t.join(""))].filter(e=>Object.hasOwn(i,e)).map(e=>[e,i[e]]))}const gr={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',mute:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12 0 5 6m0-6-5 6"/>'};function mt(i){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${gr[i]}</svg>`}const yi=780,vr=2200,Yi={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function ps(i){return i.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function st(i,t,e=i){return`<button class="round-action" type="button" id="${i}" data-label="${e}">${mt(t)}</button>`}function yr(i,t=!1){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${mt("sparkle")}<span>Everlight</span></div>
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
          ${st("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          ${i?`<div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${mt("sparkle")}
              <select id="gift-palette" data-label="color">${ps([...Object.keys(ye),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${mt("moon")}
              <select id="gift-background" data-label="background">${ps([...Object.keys(_s),"custom"])}</select>
            </label>
            <label data-label="music">${mt("volume")}
              <select id="gift-track" data-label="music">${ps([...Object.keys(zs),"custom"])}</select>
            </label>
            <label data-label="ink">${mt("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Yt).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${mt("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(Yi).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>`:""}
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${i?st("dock-toggle","sliders","settings"):""}
            ${t?st("motion-toggle","pause","motionPause"):""}
            ${st("play-audio","play","play")}
            ${st("gesture-toggle","hand","camera")}
            ${st("meteor-toggle","meteor","meteor")}
            ${st("letter-toggle","email","edition")}
            ${st("shape-heart","heart","heart")}
            ${st("shape-burst","burst","burst")}
            ${st("view-reset","refresh","reset")}
            ${st("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${mt("sparkle")}</div>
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
        ${st("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${st("memory-next","right","next")}
        ${st("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function Ar(i,t,e,s={}){const a=fo(),r=!!s.creator&&!a;i.classList.add("everlight"),i.dataset.device=a&&!r?"phone":"desktop",a&&(i.dataset.card="hidden"),i.dataset.view=r?"studio":"gift",i.dataset.phase=r?"complete":"credit",i.innerHTML=yr(r,a&&!r);const o=d=>i.querySelector(`#${d}`),l=o("gift-stage"),n=matchMedia("(hover: hover)"),c=i.querySelector(".gift-backdrop"),u=new mr(o("gift-letter")),p=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,f=o("memory-dialog"),h=o("gesture-dialog");e.offline&&location.protocol==="file:"&&(h.querySelector('[data-text="cameraFile"]').hidden=!1,h.querySelector('[data-text="cameraNote"]').hidden=!0,h.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0);const g=a&&!r,y=g&&window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&location.protocol!=="file:";(g?!y:s.hosted)&&(o("gesture-toggle").hidden=!0),g&&/MicroMessenger/i.test(navigator.userAgent)&&v();function v(){const d="everlight-wechat-stay";try{if(sessionStorage.getItem(d))return}catch{}const x=/iPhone|iPad|iPod/i.test(navigator.userAgent),k=document.createElement("div");k.className="wechat-guide",k.setAttribute("role","dialog"),k.setAttribute("aria-modal","true"),k.innerHTML=`<svg class="wechat-arrow" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M18 108C40 70 66 44 104 18" /><path d="M76 14l30 3-6 29" /></svg>
      <p data-text="${x?"wechatIos":"wechatAndroid"}"></p>
      <button type="button" data-text="wechatStay"></button>`,i.append(k),k.querySelector("button").addEventListener("click",()=>{try{sessionStorage.setItem(d,"1")}catch{}k.remove()})}const b=o("gift-orbs"),m=o("gift-audio"),w=o("dock-settings"),z=o("swipe-hint"),M=matchMedia("(prefers-reduced-motion: reduce)").matches,T=o("meteor-toggle"),S=i.querySelector(".shooting-star");let L=!M,A,P,_=Je(t),F={...s.custom},R=s.medians,C,Q,D,$,H="tree",G=[];const Z=new Map;let q=-1,J=null,ae=0,re=0,Dt=0,Cs,qe=0;const dt=d=>d==="topper"?_.language==="zh"?"树顶装饰":"Tree topper":$e(_.language,d),St=()=>i.dataset.view!=="studio"&&!p&&_.palette==="rose"&&_.background==="night"&&_.topper==="star"&&_.colors.every((d,x)=>d.toLowerCase()===ye.rose[x]);function Zi(){qe=performance.now()+vr,i.dataset.chrome="shown"}function Ki(d){const x=St();i.toggleAttribute("data-front-design",x),C&&C.setFrontDesign(x);const k=document.activeElement,B=!x||a||H!=="tree"||$!=="complete"||d<qe||w&&!w.hidden||f.open||h.open||i.dataset.card==="shown"||i.contains(k)&&k.matches(":focus-visible")||n.matches&&i.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";i.dataset.chrome!==B&&(i.dataset.chrome=B)}for(const d of["pointermove","pointerdown","keydown","focusin"])i.addEventListener(d,Zi,{capture:!0,passive:!0});function we(d,x){const k=dt(x);d.dataset.label=x,d.setAttribute("aria-label",k),d.closest(".dock-actions")?d.dataset.tooltip=k:d.tagName!=="LABEL"&&(d.title=k)}function As(){clearTimeout(A),P?.cancel()}function ne(){As(),T.setAttribute("aria-pressed",String(L)),!(!L||document.hidden)&&(A=setTimeout(()=>{ne();const d=14+Math.random()*42,x=Math.random()<.5?d:180-d,k=22+Math.random()*20,E=Math.cos(x*Math.PI/180)*k,B=Math.sin(x*Math.PI/180)*k,O=x+180;S.style.left=`${8+Math.random()*84}%`,S.style.top=`${4+Math.random()*42}%`,S.style.width=`${70+Math.random()*150}px`,P=S.animate([{transform:`translate3d(0, 0, 0) rotate(${O}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${E}vw, ${B}vw, 0) rotate(${O}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}T.addEventListener("click",()=>{L=!L,ne()}),document.addEventListener("visibilitychange",ne),window.addEventListener("pagehide",As),window.addEventListener("pageshow",ne),ne();function Ls(){document.documentElement.lang=_.language==="zh"?"zh-CN":"en",i.querySelectorAll("[data-text]").forEach(x=>{x.textContent=dt(x.dataset.text)}),i.querySelectorAll("[data-label]").forEach(x=>we(x,x.dataset.label));for(const x of b.children)x.setAttribute("aria-label",Te(Number(x.dataset.index)));const d={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};if(r){for(const x of o("gift-ink").options)d[x.value]&&(x.textContent=dt(d[x.value]));for(const x of o("gift-topper").options)x.textContent=Yi[x.value][_.language==="zh"?1:0]}a&&(o("credit-open").textContent=dt("tapGift")),Oe(),r||(document.title=_.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let le;function be(){u.update(Oo(_),R),$==="awaiting-letter"?u.start():D===void 0&&u.finish()}async function Ve(d){const x=++ae,k=await(d==="custom"?F.background:e.url(_s[d]));x===ae&&(i.dataset.background=d,k&&c.style.setProperty("--scenery",`url("${k}")`),C?.setBackground(d))}async function Me(d,x=!1){const k=++Dt,E=await(d==="custom"?F.music:e.url(zs[d]));if(!(k!==Dt||!E)){if(m.getAttribute("src")!==E&&(m.src=E),!x)return!1;try{return await m.play(),!0}catch(B){return B.name!=="NotAllowedError"&&Tt("muteError"),!1}}}let je;async function ze(){cancelAnimationFrame(je),m.volume=0;const d=await Me(_.track,!0),x=performance.now(),k=E=>{m.volume=Math.max(0,Math.min(1,(E-x)/2e3)),m.volume<1&&(je=requestAnimationFrame(k))};return d?je=requestAnimationFrame(k):m.volume=1,d}let Ue=!1,he;async function Fs(){if(he?.(),St()){ce();const x=new AbortController;if(he=()=>x.abort(),await ze()||x.signal.aborted)return;const k=E=>{E.target.closest?.("#play-audio")||["Tab","Shift","Control","Alt","Meta"].includes(E.key)||(x.abort(),ze())};for(const E of["pointerdown","keydown"])window.addEventListener(E,k,{capture:!0,signal:x.signal});return}if(await ze()||M){if(r&&i.dataset.view!=="preview")return;ce();return}if(r&&i.dataset.view!=="preview")return;ce(),Ue=!0,i.dataset.gate="waiting",o("credit-open").hidden=!1;const d=x=>{x.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(x.key)||(he(),ze(),ce())};he=()=>{window.removeEventListener("pointerdown",d,!0),window.removeEventListener("keydown",d,!0),Ue=!1,delete i.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",d,!0),window.addEventListener("keydown",d,!0)}function Tt(d){const x=o("input-status");x.textContent=d?dt(d):"",x.hidden=!d}function Oe(){const d=o("play-audio"),x=m.paused?"play":"pause";d.innerHTML=mt(a&&!r?m.paused?"mute":"volume":x),d.toggleAttribute("data-playing",!m.paused),we(d,x)}function Ji(){i.style.setProperty("--ink",_.ink),r&&(o("gift-ink").value=Object.keys(Yt).find(d=>Yt[d]===_.ink)??"custom",o("gift-ink-color").value=_.ink)}function Ne(){if(Ji(),!!r){o("gift-palette").value=_.palette,o("gift-low").value=_.colors[0],o("gift-high").value=_.colors[1],o("gift-colors").hidden=_.palette!=="custom";for(const[d,x,k]of[["gift-background","background",_.background],["gift-track","music",_.track],["gift-topper","shape",_.topper]]){const E=o(d);E.querySelector('option[value="custom"]').hidden=x==="shape"?!_.shape.length&&!F.shape?.length:!F[x],E.value=k}}}let Ps=_.shape;const _e=()=>F.shape?.length?F.shape:Ps;function Qt(d){_=Je({..._,...d,shape:_e()}),Ne(),jt(),s.onSettings?.(_)}let Es;function to(){M||D!==void 0||$==="awaiting-letter"||(le=void 0,u.start(),D=performance.now()-Qe-yi,pt("writing"))}function ke(d){const x=H==="cloud"&&d==="tree";H=d,clearTimeout(Es),delete i.dataset.rewrite,x&&!M&&D===void 0&&$!=="awaiting-letter"&&(i.dataset.rewrite="pending",Es=setTimeout(()=>{delete i.dataset.rewrite,H==="tree"&&to()},950)),i.dataset.shape=d,C?.setState(d),b.inert=d==="tree",o("shape-heart").setAttribute("aria-pressed",String(d==="heart")),o("shape-burst").setAttribute("aria-pressed",String(d==="cloud"));const k=d==="cloud"?"gather":"burst";we(o("shape-burst"),k),jt(),Se(null)}function Se(d){J!==d&&(J?.classList.remove("targeted"),J=d,J?.classList.add("targeted"))}const Xe=new _i(Se),Ye=new jo({onPose(d){if(j.events.push(d),!h.open){if(f.open){d==="fist"&&f.close();return}d==="palm"&&H==="cloud"&&J?Ae(Number(J.dataset.index)):d==="palm"?Ct("cloud"):d==="fist"?Ct("tree"):d==="peace"&&Ct("heart")}},onOrbit(d,x){C?.orbitBy(d,x)},onScale(d){C?.scaleBy(d)},onLost(){Xe.reset(),Se(null)}}),j=window.everlightGestureStats={events:[]};function Ds(){Object.assign(j,{since:performance.now(),frames:0,withHands:0,ms:0,latency:0,poses:{},score:0,events:[]})}function eo({hands:d,scores:x,ms:k,latency:E}){j.frames+=1,j.ms+=k,j.latency+=E,d.length&&(j.withHands+=1);const B=d.length===1?zi(d[0])??"none":d.length?"two-hands":"no-hand";j.poses[B]=(j.poses[B]??0)+1,j.score=Math.max(j.score,...x,0);const O=performance.now()-j.since;if(O<1e3)return;const N=j.frames,[bt="no-hand",ho=0]=Object.entries(j.poses).sort((co,uo)=>uo[1]-co[1])[0]??[];j.last={fps:+(N*1e3/O).toFixed(1),inferMs:Math.round(j.ms/N),latencyMs:Math.round(j.latency/N),handFrames:j.withHands,top:bt,topCount:ho,score:+j.score.toFixed(2),events:j.events.slice()};const At=j.last;window.everlightLog?.(`gestures: ${At.fps} fps, infer ${At.inferMs} ms, latency ${At.latencyMs} ms, hands in ${At.handFrames}/${N}, top ${At.top} ${At.topCount}/${N} score ${At.score}, fired [${At.events.join(" ")}] shape ${H}`),Ds()}function so(d){let x="unknown";try{const k=document.createElement("canvas").getContext("webgl"),E=k?.getExtension("WEBGL_debug_renderer_info");x=k?k.getParameter(E?E.UNMASKED_RENDERER_WEBGL:k.RENDERER):"no WebGL",k?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}j.environment={simd:d,renderer:x,userAgent:navigator.userAgent},window.everlightLog?.(`gestures: start, wasm ${d?"SIMD":"nosimd"}, WebGL ${x}, UA ${navigator.userAgent}`)}function io(d){if(window.everlightLog?.(`camera state ${d}`),d==="ready"){i.dataset.camera="ready",o("gesture-status").textContent=dt(g?"posesShort":"ready");return}if(Rt(),Tt(d),g&&d!=="cameraModelError"){o("gesture-toggle").hidden=!0,Tt("cameraTouchOnly");return}d==="cameraModelError"&&(o("gesture-preview").hidden=!1,o("gesture-status").textContent=dt(d),i.dataset.camera="error")}function Rt(){Q?.stop(),Q=void 0,i.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,Ye.lose(),g&&C?.setLowPower(!1)}function Qs(){(g?!y:a||s.hosted)||(Rt(),Tt(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=dt("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),i.dataset.camera="starting",Q=new Io(o("gesture-video"),async()=>{const d=Us();so(d);const[x,k,E,B]=await Promise.all([e.url(e.offline||g?Nt.worker:$o),e.url(d?Nt.simdLoader:Nt.loader),e.url(d?Nt.simdWasm:Nt.wasm),e.url(Nt.model)]);return{worker:x,settings:{loader:k,wasm:E,model:B}}},io,(d,x)=>Ye.receive(d,x,H==="cloud",f.open),g||!Us()),Ds(),Q.onStats=eo,g&&C?.setLowPower(!0),Q.start())}function oo(d,x){if(!Q||!C)return;const k=Ye.frame(d,x),E=o("gesture-cursor");if(E.hidden=!k||H!=="cloud"||f.open,E.hidden){Xe.reset();return}const B=k.x*C.width,O=k.y*C.height;E.style.transform=`translate(${B}px, ${O}px)`;const N=C.findOrb(B,O);Xe.update(N??null,d)}function jt(){z.hidden=i.dataset.device!=="phone"||H!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes($);const d=i.dataset.card==="shown"?"swipeDown":"swipeUp";z.dataset.text!==d&&(z.dataset.text=d,z.textContent=dt(d)),z.setAttribute("aria-expanded",String(i.dataset.card==="shown"));const x=o("letter-toggle");x.hidden=!St(),x.setAttribute("aria-controls","gift-letter"),x.setAttribute("aria-expanded",String(i.dataset.card==="shown"))}function $t(d){i.dataset.card=d?"shown":"hidden",d&&$==="awaiting-letter"&&(D=performance.now()-Qe,pt("letter-in")),jt()}function pt(d){$!==d&&($=d,i.dataset.phase=d,d==="complete"&&g&&!y&&Tt("cameraTouchOnly"),o("show-credit").hidden=d!=="credit"&&d!=="dissolve",o("skip-show").hidden=d==="complete"||d==="awaiting-letter",St()&&["letter-in","writing","complete"].includes(d)&&(d!=="complete"?$t(!0):a||$t(!1)),jt(),d==="complete"&&(le=void 0,u.finish(),o("letter-scroll").scrollTop=0))}function ce(){if(Tt(),w&&!w.hidden&&o("dock-toggle").click(),St()&&$t(!1),ke("tree"),C?.resetView(),M){ue();return}D=performance.now(),C?.replay(D),le=void 0,u.start(),pt("credit")}function ue(){D=void 0,C?.skip(),pt("complete"),St()&&(qe=0)}function Rs(d){const x=Math.min(.05,(d-(Cs??d))/1e3);if(Cs=d,Ue&&D!==void 0&&(D=d,C&&(C.showStart=d)),D!==void 0&&!document.hidden){const k=d-D;if(k<We-200)pt("credit");else if(k<We+100)pt("dissolve");else if(k<Qe)pt("climb");else if(a&&!St()&&i.dataset.card==="hidden"&&!["letter-in","writing"].includes($))D=void 0,pt("awaiting-letter");else if(k<Qe+yi)pt("letter-in");else{pt("writing"),le??=d;const E=d-le;u.setElapsed(E),E>=(u.total??2e3)&&ue()}}Ki(d),oo(d,x),requestAnimationFrame(Rs)}function Ct(d){(D!==void 0||$==="awaiting-letter")&&ue(),ke(d)}const Te=d=>`${dt("photo")} ${d+1}`;function Ce(d){const x=o("memory-caption"),k=Be(d||"");if(!k){x.hidden=!0,x.replaceChildren(),x.removeAttribute("aria-label");return}x.hidden=!1,x.setAttribute("aria-label",k);const E=Math.max(180,Math.min(window.innerWidth*.72,760)-48);dr(x,k,E)}function Ae(d){if(!G[d])return;q=d;const x=G[d],k=o("memory-image");if(k.decoding="async",k.src=x.url,k.alt=x.caption||Te(d),o("memory-counter").value=`${d+1} / ${G.length}`,o("memory-previous").hidden=o("memory-next").hidden=G.length<2,Ce(x.caption),f.open)return;const E=()=>{q===d&&!f.open&&f.showModal()};Promise.race([k.decode(),new Promise(B=>setTimeout(B,180))]).then(E,E)}async function ao(d,x){try{const k=new Image;k.decoding="async",k.src=d,await k.decode();const E=Math.min(k.naturalWidth,k.naturalHeight);x.getContext("2d").drawImage(k,(k.naturalWidth-E)/2,(k.naturalHeight-E)/2,E,E,0,0,x.width,x.height),Z.set(d,k)}catch{}}async function $s(d){const x=++re,k=(await Promise.all(d.map(async(B,O)=>{if(typeof B=="object"&&B){const bt=B.url;return bt?{url:bt,caption:Be(B.caption||"")}:null}const N=await e.url(B);return N?{url:N,caption:Be(_.captions?.[O]||"")}:null}))).filter(Boolean);if(x!==re)return;G=k;for(const B of Z.keys())G.some(O=>O.url===B)||Z.delete(B);const E=G.map((B,O)=>{const N=document.createElement("button");N.type="button",N.className="memory-orb",N.dataset.index=O,N.setAttribute("aria-label",B.caption?`${Te(O)}: ${B.caption}`:Te(O));const bt=document.createElement("canvas");return bt.width=bt.height=192,N.append(bt),ao(B.url,bt),N.addEventListener("click",()=>Ae(O)),N});b.replaceChildren(...E),C?.setOrbs(E),f.open&&G[q]&&Ce(G[q].caption)}function ro(d,x,k={}){const E=_,B=F;F={...F,...k},_=Je(d),_.shape.length&&(Ps=_.shape),E.language!==_.language&&Ls(),(E.topper!==_.topper||_.topper==="custom"&&B.shape!==F.shape)&&C?.setTopper(_.topper,_e()),C?.setColors(_.colors),Ne(),jt(),be(),(E.background!==_.background||B.background!==F.background)&&Ve(_.background),(E.track!==_.track||B.music!==F.music)&&m.hasAttribute("src")&&Me(_.track,!m.paused),x&&$s(x)}if(r){o("gift-palette").addEventListener("change",d=>{const x=d.target.value,k=ye[x]??_.colors;Qt({palette:x,colors:k}),C?.setColors(k)});for(const d of["gift-low","gift-high"])o(d).addEventListener("input",()=>{const x=[o("gift-low").value,o("gift-high").value];Qt({colors:x,palette:"custom"}),C?.setColors(x)});o("gift-ink").addEventListener("change",d=>{Yt[d.target.value]?Qt({ink:Yt[d.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",d=>Qt({ink:d.target.value})),o("gift-background").addEventListener("change",d=>{Qt({background:d.target.value}),Ve(_.background)}),o("gift-track").addEventListener("change",d=>{Qt({track:d.target.value}),Me(_.track,!m.paused)}),o("gift-topper").addEventListener("change",d=>{Qt({topper:d.target.value}),C?.setTopper(_.topper,_e())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{w.hidden=!w.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!w.hidden))})}o("play-audio").addEventListener("click",()=>{Tt(),m.paused?Me(_.track,!0):m.pause()}),m.addEventListener("play",Oe),m.addEventListener("pause",Oe),m.addEventListener("error",()=>Tt("muteError")),o("skip-show").addEventListener("click",ue),o("motion-toggle")?.addEventListener("click",()=>{const d=!C?.paused;C&&(C.paused=d);const x=o("motion-toggle");x.innerHTML=mt(d?"play":"pause"),x.setAttribute("aria-pressed",String(d)),we(x,d?"motionPlay":"motionPause")}),o("letter-toggle").addEventListener("click",()=>$t(i.dataset.card!=="shown")),i.addEventListener("keydown",d=>{d.key==="Escape"&&St()&&!f.open&&!h.open&&i.dataset.card==="shown"&&($t(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",ce),o("shape-heart").addEventListener("click",()=>Ct(H==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>Ct(H==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>C?.resetView()),!a&&!s.hosted?o("gesture-toggle").addEventListener("click",()=>Q?Rt():h.showModal()):y&&o("gesture-toggle").addEventListener("click",()=>Q?Rt():Qs()),o("start-camera").addEventListener("click",()=>{h.close(),Qs()}),o("stop-camera").addEventListener("click",Rt),i.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>h.close()),o("memory-close").addEventListener("click",()=>f.close()),o("memory-previous").addEventListener("click",()=>Ae((q+G.length-1)%G.length)),o("memory-next").addEventListener("click",()=>Ae((q+1)%G.length)),f.addEventListener("click",d=>{d.target===f&&f.close()}),f.addEventListener("keydown",d=>{d.key==="ArrowLeft"&&o("memory-previous").click(),d.key==="ArrowRight"&&o("memory-next").click()}),f.addEventListener("close",()=>Se(null)),window.addEventListener("resize",()=>{f.open&&G[q]&&Ce(G[q].caption)});const Ut=o("gift-world"),wt=new Map;let de,Ot,Bs=-1/0;const Is=()=>{const[d,x]=[...wt.values()];return Math.hypot(d.x-x.x,d.y-x.y)};Ut.addEventListener("pointerdown",d=>{Q||d.button!==0||(Ut.setPointerCapture(d.pointerId),wt.set(d.pointerId,{x:d.clientX,y:d.clientY,x0:d.clientX,y0:d.clientY,t0:d.timeStamp}),de=wt.size===2?Is():void 0)}),Ut.addEventListener("pointermove",d=>{if(!C||Q)return;const x=wt.get(d.pointerId);if(!x){C.pointer=(d.offsetX/l.clientWidth-.5)*2;return}const[k,E]=[d.clientX-x.x,d.clientY-x.y];if(x.x=d.clientX,x.y=d.clientY,wt.size===2&&de){const B=Is();C.zoomBy(-Math.log(B/de)/85e-5),de=B}else wt.size===1&&(a?Math.abs(x.x-x.x0)>Math.abs(x.y-x.y0)&&C.orbitBy(k/l.clientWidth,0):C.orbitBy(k/l.clientWidth,E/l.clientHeight))});const no=d=>{const x=wt.get(d.pointerId);if(!x||(wt.delete(d.pointerId),de=void 0,d.type!=="pointerup"||d.pointerType!=="touch"||wt.size))return;const k=Math.hypot(d.clientX-x.x0,d.clientY-x.y0);d.timeStamp-x.t0<280&&k<14&&(Ot&&d.timeStamp-Ot.t<340&&Math.hypot(d.clientX-Ot.x,d.clientY-Ot.y)<40?(Ot=void 0,Bs=d.timeStamp,Ct(H==="cloud"?"tree":"cloud")):Ot={t:d.timeStamp,x:d.clientX,y:d.clientY})};for(const d of["pointerup","pointercancel","lostpointercapture"])Ut.addEventListener(d,no);if(a){let d;z.addEventListener("click",()=>$t(i.dataset.card!=="shown")),i.addEventListener("touchstart",x=>{d=x.touches.length===1?{x:x.touches[0].clientX,y:x.touches[0].clientY,t:x.timeStamp}:void 0},{passive:!0}),i.addEventListener("touchend",x=>{const k=x.changedTouches[0];if(!d||!k||x.touches.length)return;const E=k.clientX-d.x,B=k.clientY-d.y,O=x.timeStamp-d.t>900;d=void 0,i.dataset.view!=="studio"&&(O||Math.abs(B)<56||Math.abs(B)<Math.abs(E)*1.6||["credit","dissolve","climb"].includes($)||f.open||$t(B<0))},{passive:!0})}l.addEventListener("wheel",d=>{!C||d.ctrlKey||d.target.closest(".gift-dock")||(d.preventDefault(),C.zoomBy(d.deltaY*(d.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",d=>{d.timeStamp-Bs<800||!Q&&!d.target.closest("button, .gift-dock")&&Ct(H==="cloud"?"tree":"cloud")}),Ut.addEventListener("contextmenu",d=>{Q||(d.preventDefault(),Ct(H==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Rt);function Hs(d){r&&(i.dataset.view=d?"preview":"studio",o("leave-preview").hidden=!d,jt(),d?Fs():(he?.(),ue(),Rt(),ke("tree"),m.pause()))}o("leave-preview")?.addEventListener("click",()=>Hs(!1)),Ls(),Ne(),be(),ke("tree"),Ve(_.background),$s(_.photos),r||Fs();const lo=Bo(e).then(()=>{be(),f.open&&G[q]&&Ce(G[q].caption)});return requestAnimationFrame(Rs),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{C=new ji(l,Ut,{...s.performance,phone:a,materialPreset:p}),C.setTopper(_.topper,_e()),C.setColors(_.colors,!0),C.setBackground(_.background),C.setState(H),C.setOrbs([...b.children]),D!==void 0&&C.replay(D),s.profile&&s.profile(C)}catch(d){console.warn(d),o("stage-error").hidden=!1}})),{preview:Hs,setData:ro,setMedians(d){R=d,be()},fontsReady:lo,get data(){return _}}}function Lr(){const i=new URLSearchParams(location.search);return i.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:i.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:i.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:t=>{window.__everlightScene=t}}}export{No as M,Mr as a,ye as b,mt as c,Be as d,kr as e,Sr as f,Je as g,Xo as h,Yt as i,Uo as j,zr as k,Oo as l,Ar as m,_s as n,Qo as o,Lr as p,Cr as q,Tr as r,_r as s,zs as t,Nt as v};
