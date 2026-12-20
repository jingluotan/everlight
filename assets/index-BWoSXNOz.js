const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-BFBvcq1q.js","assets/three-renderer-VbrCwNW4.js","assets/three-core-DkZxr6U8.js"])))=>i.map(i=>d[i]);
import{S as Si,P as Ai,W as Ti}from"./three-renderer-VbrCwNW4.js";import{i as ae,az as $,cg as Ne,ay as Z,V as B,bJ as ue,ch as Fe,ci as Li,C as _e,cj as Nt,ck as Xt,cl as jt,D as Yt,cm as Ci,cn as Xe,co as qt,cp as Pi,cq as zi,cr as Ei,cs as Os,o as Le,ct as Ht,cu as Ms,cv as Zt,aN as Jt,cw as Qi,cx as vt,cy as Bi,c4 as js,d as _i,aC as Fi,m as Ce,al as ks,H as $i,T as qe,a as Di,X as qs,B as Ii,P as Ri}from"./three-core-DkZxr6U8.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=s(r);fetch(r.href,a)}})();const Ui="modulepreload",Gi=function(t){return"/everlight/"+t},Ss={},Kt=function(e,s,i){let r=Promise.resolve();if(s&&s.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");r=c(s.map(h=>{if(h=Gi(h),h in Ss)return;Ss[h]=!0;const d=h.endsWith(".css"),p=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${p}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":Ui,d||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((u,g)=>{f.addEventListener("load",u),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return r.then(o=>{for(const l of o||[])l.status==="rejected"&&a(l.reason);return e().catch(a)})},Oi=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
Thanks for making this year a lot easier to laugh through.
Hope you get a few quiet days and good food this week.`,zh:`圣诞快乐！
谢谢你这一年陪我吐槽、陪我笑。
祝这几天吃好睡好，什么都不用赶。`},{id:"friend-2",category:"friend",label:{en:"Catch up",zh:"叙旧"},en:`Happy holidays, friend.
We don't talk every day, but I'm always glad when we do.
Let's grab coffee or dinner soon in the new year.`,zh:`节日快乐呀。
平时不常联系，但每次聊起来还是很开心。
新年找时间一起吃顿饭吧。`},{id:"partner-1",category:"partner",label:{en:"Everyday",zh:"日常"},en:`Merry Christmas, love.
My favorite part of this year was just the ordinary days with you.
Here's to more late dinners and slow mornings next year.`,zh:`圣诞快乐。
这一年最喜欢的，还是跟你在一起的普通日子。
明年继续一起吃宵夜、睡懒觉。`},{id:"partner-2",category:"partner",label:{en:"Movie night",zh:"温暖"},en:`You make winter feel a lot less cold.
Save a night for us this week—no phones, just a good movie.
Love you, and Merry Christmas.`,zh:`有你在，冬天好像也没那么冷了。
这周留一个晚上给我吧，不看手机，找部电影看。
圣诞快乐，爱你。`},{id:"family-1",category:"family",label:{en:"Missing home",zh:"想家"},en:`Merry Christmas!
Miss being home with everyone around the table.
Stay warm, take it easy, and I'll see you soon.`,zh:`圣诞快乐！
有点想念大家坐在一桌吃饭的时候了。
注意保暖，别太累，很快就能见面。`},{id:"family-2",category:"family",label:{en:"Simple & grateful",zh:"简短"},en:`Thinking of you all today.
Thank you for always having my back, no matter what.
Wishing everyone a healthy, peaceful new year.`,zh:`今天很想你们。
不管什么时候，谢谢你们一直都在。
祝家里人新的一年平平安安、身体健康。`},{id:"colleague-1",category:"colleague",label:{en:"Off the clock",zh:"轻松"},en:`Merry Christmas!
Really glad we got to work together this year.
Hope you get a real break away from your inbox.`,zh:`圣诞快乐！
今年一起共事很开心，多谢关照。
这几天好好休息，少看工作消息。`},{id:"colleague-2",category:"colleague",label:{en:"Thank you",zh:"感谢"},en:`Happy holidays!
Thanks for all your help and steady hands through the busy weeks.
See you fresh in the new year.`,zh:`节日快乐！
忙起来的时候多亏有你搭把手，真的帮了大忙。
新年见，祝假期愉快。`}],yt={templates:Oi},ji={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},qi="fonts/hanzi-medians.bin",lt={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Hi="vision/hand-worker.mjs",Ca=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Vi(t){return Promise.allSettled(Object.entries(ji).map(async([e,s])=>{const i=await t.url(s);if(!i)return;const r=new FontFace(e,`url("${i}")`);document.fonts.add(await r.load())}))}const es={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},Ye={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},Te={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},ts={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Wi={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function ut(t,e){return Wi[e]?.[t==="zh"?1:0]??""}function Ni(t){const e=t.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:t.to?e==="zh"?`亲爱的${t.to}：`:`Dear ${t.to},`:ut(e,"dedication")},{role:"message",text:t.message||ut(e,"blessing")},{role:"from",text:t.signature||ut(e,"signature")}]}const Et=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",Qt=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),Xi=["star","heart","snowflake","custom"];function He(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(r=>Array.isArray(r)&&r.length===2&&r.every(a=>Number.isFinite(a)&&Math.abs(a)<=1)):[],s=Xi.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"heart",i=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(r=>/^#[0-9a-f]{6}$/i.test(r))?[...t.colors]:Ye.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:Et(t.to,64),message:Et(t.message,600),signature:Et(t.signature,64),topper:s,shape:e,colors:i,palette:Qt(Ye,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:Qt(ts,t.background)||t.background==="custom"?t.background:"night",track:Qt(es,t.track)||t.track==="custom"?t.track:"track1",ink:typeof t.ink=="string"&&/^#[0-9a-f]{6}$/i.test(t.ink)?t.ink.toLowerCase():Te.gold,photos:Array.isArray(t.photos)?t.photos.filter(r=>/^photo-\d+$/u.test(r)):[]}}function As(t){t?.getTracks().forEach(e=>e.stop())}class Yi{constructor(e,s,i,r){this.video=e,this.resolveSource=s,this.onState=i,this.onHands=r,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(s){const i=s.name==="NotAllowedError"||s.name==="SecurityError";return this.fail(i?"cameraDenied":"cameraUnavailable")}if(this.closed)return As(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:s})=>{this.worker!==e||this.closed||(s.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):s.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(s.hands,s.time)):s.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await Kt(async()=>{const{createHandDetector:i}=await import("./hand-model-BcvwF899.js");return{createHandDetector:i}},[]);if(this.closed)return;const s=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return s.close();this.detector=s,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,s){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-s<220&&this.onHands(e,s)}queueFrame(){const e=s=>{if(this.closed)return;const i=this.detector?80:32;!this.pending&&this.video.readyState>=2&&s-this.lastFrame>=i&&!document.hidden&&this.processFrame(s),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:i}=this.detector.detectForVideo(this.video,e);this.deliver(i,e)}catch{this.fail("cameraModelError")}return}const s=this.worker;s&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(s,e))}async sendFrame(e,s){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:i,time:s},[i]),i=void 0}catch{this.worker===e&&this.useMainThread()}finally{i?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),As(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const Zi=300,ce=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function Ts(t,e,s){const i=e.x-t.x,r=e.y-t.y,a=(e.z??0)-(t.z??0),o=s.x-e.x,l=s.y-e.y,c=(s.z??0)-(e.z??0),h=Math.hypot(i,r,a)*Math.hypot(o,l,c);return h?(i*o+r*l+a*c)/h:-1}function Ji(t){if(!t||t.length!==21)return null;const e=t[0],s=ce(t[5],t[17]),i=ce(e,t[9]);if(i<.025)return null;const[r,a,o,l]=[5,9,13,17].map(h=>{const[d,p,f,u]=t.slice(h,h+4);return Ts(d,p,u)>.54&&Ts(p,f,u)>.36&&ce(e,u)>ce(e,p)+i*.12}),c=ce(t[8],t[12])>s*.29;return r&&a&&o&&l?"palm":r&&a&&!o&&!l&&c?"peace":r&&!a&&!o&&!l?"point":!r&&!a&&!o&&!l&&[8,12,16,20].every(h=>ce(t[h],t[9])<i*.9)?"fist":null}class Hs{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,s){this.previous!==null&&s-this.previous>200&&this.reset(),this.previous=s,e!==this.pose&&(this.pose=e,this.since=s,this.sent=!1),e&&!this.sent&&s-this.since>=Zi&&(this.sent=!0,this.trigger(e))}}const Ls=200,Ki=.035,eo=t=>Math.max(0,Math.min(1,t));function Cs(t){const e=[0,5,9,13,17];return{x:1-e.reduce((s,i)=>s+t[i].x,0)/e.length,y:e.reduce((s,i)=>s+t[i].y,0)/e.length}}class to{constructor({onPose:e,onOrbit:s,onScale:i,onLost:r}){this.hold=new Hs(e),this.onOrbit=s,this.onScale=i,this.onLost=r,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,s,i,r){this.lastSample!==null&&s-this.lastSample>Ls&&this.lose();const a=e.filter(p=>p.length===21),o=Math.min(a.length,2);if(this.lastSample=s,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=s,o||this.onLost()),!o||s-this.topologySince<65)return;const l=Cs(a[0]);if(o===2){const p=Math.max(.1,ce(l,Cs(a[1])));!r&&this.span&&Math.abs(Math.log(p/this.span))>.025&&(this.onScale(p/this.span),this.span=p),this.span??=p;return}const c=Ji(a[0]),h=i&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=l,this.center??=l,ce(l,this.anchor)>Ki){const p=s<this.movingUntil?this.center:this.anchor;!h&&!r&&this.onOrbit(l.x-p.x,l.y-p.y),this.anchor=l,this.movingUntil=s+110}else s<this.movingUntil&&ce(l,this.center)>.009&&(!h&&!r&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=s+110);this.center=l;const d=s>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(d?c:null,s),this.hold.sent&&(this.firedPose=c),h){const p=a[0][8],f=u=>eo((u-.12)/.76);this.pointTarget={x:f(1-p.x),y:f(p.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,s){if(this.lastSample!==null&&e-this.lastSample>Ls&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const i=1-Math.exp(-s*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}}function Vs(t,e=!1){const s=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),a={},o={},l=t[0].morphTargetsRelative,c=new ae;let h=0;for(let d=0;d<t.length;++d){const p=t[d];let f=0;if(s!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in p.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in p.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(p.morphAttributes[u])}if(e){let u;if(s)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,u,d),h+=u}}if(s){let d=0;const p=[];for(let f=0;f<t.length;++f){const u=t[f].index;for(let g=0;g<u.count;++g)p.push(u.getX(g)+d);d+=t[f].attributes.position.count}c.setIndex(p)}for(const d in a){const p=Ps(a[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,p)}for(const d in o){const p=o[d][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let f=0;f<p;++f){const u=[];for(let v=0;v<o[d].length;++v)u.push(o[d][v][f]);const g=Ps(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function Ps(t){let e,s,i,r=-1,a=0;for(let h=0;h<t.length;++h){const d=t[h];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=d.itemSize),s!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*s}const o=new e(a),l=new $(o,s,i);let c=0;for(let h=0;h<t.length;++h){const d=t[h];if(d.isInterleavedBufferAttribute){const p=c/s;for(let f=0,u=d.count;f<u;f++)for(let g=0;g<s;g++){const v=d.getComponent(f,g);l.setComponent(f+p,g,v)}}else o.set(d.array,c);c+=d.count*s}return r!==void 0&&(l.gpuType=r),l}function ht(t,e,s=new Float32Array(t.length)){const i=new ae;i.setAttribute("position",new $(s,3).setUsage(Ne)),i.setAttribute("style",new $(t,3)),i.setAttribute("hue",new $(e,3)),i.setAttribute("visibility",new $(new Float32Array(t.length/3).fill(1),1).setUsage(Ne));const r=new Z({transparent:!0,depthWrite:!1,depthTest:!0,blending:ue,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new B(1,1,1)},uFloor:{value:.18}},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor;
      varying float vLight;
      varying vec3 vHue;
      void main() {
        float c = cos(uSpin), s = sin(uSpin);
        vec3 p = position;
        p.xz = mat2(c, s, -s, c) * p.xz;
        vec4 eye = modelViewMatrix * vec4(p, 1.);
        float wave = .5 + .5 * sin(uTime * style.z + style.x);
        float pulse = pow(wave, 3.4);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = uDpr * style.y * (.58 + .44 * pulse) * clamp(15.5 / -eye.z, .57, 1.42);
        vLight = (uFloor + (1. - uFloor) * pulse) * visibility * uAlpha;
        vHue = hue;
      }`,fragmentShader:`
      varying float vLight;
      varying vec3 vHue;
      uniform vec3 uTint;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        // Thin four-point star: two long tapered beams, a hot core and a faint halo.
        float beam = exp(-abs(p.x) * 16. - abs(p.y) * 3.1) + exp(-abs(p.y) * 16. - abs(p.x) * 3.1);
        float diagonal = exp(-abs(p.x + p.y) * 22. - abs(p.x - p.y) * 7.) + exp(-abs(p.x - p.y) * 22. - abs(p.x + p.y) * 7.);
        float halo = exp(-r * r * 14.) * .22;
        float core = exp(-r * r * 70.);
        vec3 color = mix(vHue * uTint, vec3(1., .975, .92), min(1., core * 1.2));
        gl_FragColor = vec4(color * 1.25, (core + halo + beam * .85 + diagonal * .16) * vLight * (1. - smoothstep(.7, 1., r)));
      }`}),a=new Fe(i,r);return a.frustumCulled=!1,a.renderOrder=2,a}const dt=7;function Ws(t,e){const s=Math.min(.9999,t)*dt,i=Math.floor(s),r=s-i,a=2.88*(1-i/dt)**.88,o=.92+.1*Math.cos(e*7+i*1.47)+.055*Math.cos(e*13-i*.82),l=r*r*(3-2*r),c=Math.max(0,(t-.89)/.11);return(a*o*(1-l*.51)+.055)*(1-c*c*.87)}const so=`
  float firRadius(float h, float a) {
    float step = min(.9999, h) * ${dt}.;
    float tier = floor(step);
    float phase = fract(step);
    float shoulder = 2.88 * pow(1. - tier / ${dt}., .88);
    float lobes = .92 + .10 * cos(a * 7. + tier * 1.47) + .055 * cos(a * 13. - tier * .82);
    float tip = max(0., (h - .89) / .11);
    return (shoulder * lobes * (1. - smoothstep(0., 1., phase) * .51) + .055) * (1. - tip * tip * .87);
  }`,io="iceCrystal",zs={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function Ns(t,{phone:e=!1,core:s=null,rim:i="#cfe6ff"}={}){const r={...t.glass};e&&Object.assign(r,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:.34});const a=new Li({...r,flatShading:!0,depthWrite:!1}),o=new _e(i),l=new _e(t.spark.color).multiplyScalar(s?t.spark.intensity:0);return a.onBeforeCompile=c=>{c.uniforms.uRim={value:o},c.uniforms.uCore={value:l},c.uniforms.uCoreY={value:s??0},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uCoreY;
varying vec4 vCore;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCore = vec4((modelViewMatrix * instanceMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(instanceMatrix[0].xyz));
        #else
          vCore = vec4((modelViewMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(modelMatrix[0].xyz));
        #endif`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim, uCore;
varying vec4 vCore;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 eyeDir = normalize(vViewPosition);
        // Flat-shaded normals from derivatives can face away; orient them toward the eye.
        vec3 surface = dot(normal, eyeDir) < 0. ? -normal : normal;
        float facing = saturate(dot(surface, eyeDir));
        float fresnel = pow(1. - facing, 3.2);
        totalEmissiveRadiance += uRim * (fresnel * .85 + pow(1. - facing, 9.) * 1.6);
        // Bend the view ray into the glass and measure how close it passes the spark core.
        vec3 ray = refract(-eyeDir, surface, .62);
        vec3 toCore = vCore.xyz + vViewPosition;
        float along = max(0., dot(toCore, ray));
        float miss = length(toCore - ray * along) / max(.001, vCore.w);
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),c.fragmentShader=c.fragmentShader.replace("#include <transmission_fragment>",Si.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),e&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},a.customProgramCacheKey=()=>`crystal-${e}-${!!s}`,a}const ss=Math.PI*2,{lerp:Oe,smoothstep:Bt}=Zt,pt=.224,oo=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],Me=[8,7,7,6,5,4,3].flatMap((t,e)=>Array.from({length:t},(s,i)=>{const r=(e+(e===0?.33:.11)+.09*(i%3))/7,a=i*ss/t+e*2.39+.24,o=(.56+.07*((i+e*2)%4))*(1-e*.045);return{height:r,angle:a,size:o,radius:Ws(r,a)*.94+.019,y:-3.36+r*6.5,kind:(i+e)%4,color:(i+e*2)%3}}));function Es(t,e,s){for(let i=0;i<10;i++){const r=(i%2?.056:.113)*e,a=i*ss/10*(s?-1:1)+Math.PI/2;i===0?t.moveTo(Math.cos(a)*r,Math.sin(a)*r):t.lineTo(Math.cos(a)*r,Math.sin(a)*r)}return t.closePath(),t}function Xs(t=!1){const e=Es(new Pi,t?1.12:.92);return t&&e.holes.push(Es(new zi,.86,!0)),new Ei(e,{depth:t?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:t?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function ao(){const t=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Os(t.map(([e,s])=>new Le(e,s)),20)}function ro(t){const e=new Ht(.024,.028,.027,9).translate(0,.106,0),s=new Ht(.0038,.0038,pt-.113,5).translate(0,(pt+.113)/2,0),i=new Ms(.02,.0036,5,12).translate(0,.136,0),r=[e,s,i];t===2&&r.push(Xs(!0)),t===3&&r.push(new Ms(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new Xe(.023,10,7).translate(0,-.093,0));const a=r.map(l=>l.index?l.toNonIndexed():l),o=Vs(a);for(const l of new Set([...r,...a]))l.dispose();return o}class no extends Nt{constructor(e,s=!1){super(),this.pose=new Xt,this.anchors=new Float32Array(Me.length*3),this.flares=ht(Float32Array.from(Me.flatMap(({size:l},c)=>[c*1.873,62*l+18,.9+c%9*.17])),Float32Array.from(Me.flatMap(({color:l})=>oo[l])));const i=new jt({color:e.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),r=Ns({...e,glass:{...e.glass,thickness:.13,envMapIntensity:1.5}},{phone:s}),a=new jt({...e.ribbon,color:e.ornament.rim,side:Yt}),o=[new Ci(.106,1),new Xe(.098,18,14),Xs(),ao()];this.batches=o.map((l,c)=>{const h=Me.flatMap((f,u)=>f.kind===c?[u]:[]),d=new qt(l,c===1?i:r,h.length),p=new qt(ro(c),a,h.length);return d.frustumCulled=!1,p.frustumCulled=!1,d.instanceMatrix.setUsage(Ne),p.instanceMatrix.setUsage(Ne),c!==1&&h.forEach((f,u)=>d.setColorAt(u,new _e(e.ornament.crystal[Me[f].color]))),this.add(d,p),{indices:h,mesh:d,trim:p}}),this.flares.material.depthTest=!1,this.flares.material.uniforms.uFloor.value=.42,this.add(this.flares)}update(e,s,i,r,a){const o=Bt(r.z,.012,.988),l=Bt(r.x,.012,.988);if(this.visible=a>.11&&l>0||o>0,!this.visible)return;this.flares.material.uniforms.uTime.value=e,this.flares.material.uniforms.uAlpha.value=1;const c=this.flares.geometry.attributes.position,h=this.flares.geometry.attributes.visibility,{spin:d,sin:p,cos:f,radiusX:u,radiusZ:g}=i;for(const{indices:v,mesh:b,trim:y}of this.batches)v.forEach((M,T)=>{const{angle:E,radius:P,y:w,height:A,size:I}=Me[M],x=E+s,z=d+M*ss/Me.length+.75,C=M%2?.88:1.02,_=Math.sin(z)*u*C,F=Math.cos(z)*g*C,R=.36+Math.sin(M*2.4)*1.25+Math.sin(e*.76+M)*.12,V=Math.sin(e*(1.17+M%5*.11)+M*1.873)*Oe(.17,.38,o),W=Math.max(Bt(a,A+.075,A+.2)*l,o),O=I*W;this.pose.position.set(Oe(Math.cos(x)*P,_*f+F*p,o),Oe(w,R,o)+Math.sin(Math.PI*o)*.28,Oe(Math.sin(x)*P,F*f-_*p,o)),this.pose.position.toArray(this.anchors,M*3);const N=-x+.42+o*e*.24,be=Math.sin(V)*pt*O;this.pose.position.x+=Math.cos(N)*be,this.pose.position.y-=Math.cos(V)*pt*O,this.pose.position.z-=Math.sin(N)*be,this.pose.rotation.set(0,N,V,"YXZ"),this.pose.scale.setScalar(O),this.pose.updateMatrix(),b.setMatrixAt(T,this.pose.matrix),y.setMatrixAt(T,this.pose.matrix),c.setXYZ(M,this.pose.position.x+p*.125*O,this.pose.position.y+.013,this.pose.position.z+f*.125*O),h.setX(M,W*Oe(1,.59+.41*(1+Math.cos(z))/2,o))}),b.instanceMatrix.needsUpdate=y.instanceMatrix.needsUpdate=!0;c.needsUpdate=h.needsUpdate=!0}}const lo=1e6,ke=1e3,co=new Jt(2,2),_t=new Qi,uo=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Qs=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge;
  ${so}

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
  vec4 target(uint id, vec3 noise) {
    float kind = noise.x, h = noise.y, angle = noise.z * TAU;
    float lane = float(id % 5u);
    float needle = random(id + 53101u);
    bool branch = kind < .37;
    if (branch) h = (floor(h * 7.) + .08 + pow(fract(h * 7.), 1.5) * .48) / 7.;
    float y = -3.36 + 6.50 * h;
    float r = firRadius(h, angle);
    float contrast = .15 + .32 * needle * needle;
    if (kind > .978) {
      r = .3 + 3.4 * h;
      y = -3.46 + noise.z * .15;
      h *= .095;
      contrast = .24;
    } else if (branch) {
      r *= mix(.60, 1.03, pow(needle, .45));
      y += (random(id + 8443u) - .5) * .102 - pow(needle, 2.) * .18;
      contrast = mix(.50, 1.15, smoothstep(.30, 1., needle));
    } else {
      r *= mix(.13, .88, pow(needle, .49));
      y += (random(id + 8443u) - .5) * .20 - pow(needle, 2.) * .16;
    }
    vec3 tree = vec3(cos(angle + uTurn) * r, y, sin(angle + uTurn) * r);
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
    float orbit = (.8 + 7.2 * spread) * blast;
    float height = (random(id + 13221u) - .5) * 11. * (1.08 - .38 * spread * spread);
    vec3 cloud = vec3(cos(swirl) * orbit, height * (1. + (blast - 1.) * .6), sin(swirl) * orbit);
    cloud += vec3(sin(uTime*.56 + a*11.), cos(uTime*.72 + a*3.), sin(uTime*.62 + a*4.)) * .17;
    float tip = 1. - .40 * smoothstep(.84, 1., h);
    return vec4(tree * uWeights.x + heart * uWeights.y + cloud * uWeights.z,
      mix(1., appeared * contrast * tip, uWeights.x));
  }`;function Ft(t,e,s=!1){const i=new vt,r=new Z({glslVersion:js,uniforms:e,vertexShader:uo,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:s?ue:Fi,transparent:s}),a=new Ce(co,r);return a.frustumCulled=!1,i.add(a),i}function $t(t,e,s){return new _i(t,e,{depthBuffer:!1,...s})}class ho{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new B(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new B(.69,.11,.34)},uHigh:{value:new B(1,.73,.4)},uPositions:{value:null}};const s=e.getContext();this.gpu=!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>$t(ke,ke,{type:$i,minFilter:ks,magFilter:ks})),e.setRenderTarget(this.buffers[0]),this.gpu=s.checkFramebufferStatus(s.FRAMEBUFFER)===s.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(r=>r.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=Ft(`${Qs}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${ke} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new vt,this.glowScene.add(this.glow),this.glowBuffer=$t(1,1),this.blurBuffer=$t(1,1);const i=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Le}},this.spread=Ft(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Le}},this.composite=Ft(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength * 1.55 / (1. + .30 * strength))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(e){const s=new Bi;s.setAttribute("position",new $(new Float32Array(3),3)),s.instanceCount=0;const i={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},r=new Z({uniforms:i,glslVersion:js,transparent:!0,blending:ue,depthTest:!e,depthWrite:!1,vertexShader:`${Qs}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          bool sparse = (id & 7u) != 0u;
          if (sparse && uWeights.z > .995) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${ke}, index / ${ke}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          bool rim = noise.x < .37;
          bool jewel = noise.x > .945 && noise.x < .953;
          float sparkling = pow(.54 + .46 * sin(uTime * (1.8 + noise.z * 4.) + noise.x * 91.), 4.);
          float size = jewel ? (2.15 + 2.1 * sparkling) : (rim ? 1.52 : 1.02) + noise.z * .68;
          float opacity = (jewel ? 1. : rim ? 1. : .36) * (.68 + .55 * sparkling);
          if (uGlow) {
            size = (jewel ? 28. : rim ? 14. : 7.) * uGlowDpr;
            opacity = (jewel ? .36 : rim ? .21 : .036) * max(.19, density);
          } else {
            size *= uDpr * max(.61, density);
            opacity *= max(.38, density);
          }
          // Give the orbit room to read against a softer field of scattered light.
          float burst = uWeights.z;
          if (sparse) opacity *= 1. - burst;
          else {
            size *= 1. + burst * (uGlow ? .85 : 1.85);
            opacity *= 1. + burst * .65;
          }
          gl_PointSize = max(1., size * clamp(15. / -eye.z, .6, 1.8));
          vec3 color = mix(uLow, uHigh, clamp(noise.y * .38 + noise.z * .25 + (rim ? .38 : .04), 0., 1.));
          // Icy teal fir: deep inside, frosted aqua on the bough edges, near-white at the tips.
          float frost = .70 + .25 * noise.z;
          vec3 evergreen = vec3(.01, .30, .40) * (.80 + noise.z * .30);
          vec3 needles = mix(vec3(.02, .60, .78), vec3(.30, .94, 1.), pow(noise.z, 1.6));
          needles = mix(needles, vec3(1., .98, .92), smoothstep(.80, .99, noise.y) * .30);
          color = mix(color, rim ? needles : evergreen, uWeights.x * frost);
          color *= 1. + uWeights.x * (rim ? .9 : .10);
          if (jewel) color = mix(color, vec3(1., .93, .78), .64);
          else if (!uGlow) opacity *= 1. + uWeights.x * .13;
          light = vec4(color, opacity * p.w);
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),a=new Fe(s,r);return a.frustumCulled=!1,a}resize(e,s,i,r){this.uniforms.uDpr.value=i,this.glow.material.uniforms.uGlowDpr.value=r*i,this.glowBuffer.setSize(Math.ceil(e*i*r),Math.ceil(s*i*r)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,s,i,r,a){const o=this.renderer;if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,ke,Math.ceil(i/ke)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,a)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(l),o.render(this.simulation,_t),this.uniforms.uPositions.value=l.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(r),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,s),o.setRenderTarget(this.blurBuffer),o.render(this.spread,_t),o.setRenderTarget(null),o.render(e,s),o.autoClear=!1,o.render(this.composite,_t),o.autoClear=!0}}const je=new B;function X(t,e,s,i,r,a){const o=2*Math.PI*r/4,l=Math.max(a-2*r,0),c=Math.PI/4;je.copy(e),je[i]=0,je.normalize();const h=.5*o/(o+l),d=1-je.angleTo(t)/c;return Math.sign(je[s])===1?d*h:l/(o+l)+h+h*(1-d)}class is extends qe{constructor(e=1,s=1,i=1,r=2,a=.1){const o=r*2+1;if(a=Math.min(e/2,s/2,i/2,a),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:s,depth:i,segments:r,radius:a},o===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new B,h=new B,d=new B(e,s,i).divideScalar(2).subScalar(a),p=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=p.length/6,v=new B,b=.5/o;for(let y=0,M=0;y<p.length;y+=3,M+=2)switch(c.fromArray(p,y),h.copy(c),h.x-=Math.sign(h.x)*b,h.y-=Math.sign(h.y)*b,h.z-=Math.sign(h.z)*b,h.normalize(),p[y+0]=d.x*Math.sign(c.x)+h.x*a,p[y+1]=d.y*Math.sign(c.y)+h.y*a,p[y+2]=d.z*Math.sign(c.z)+h.z*a,f[y+0]=h.x,f[y+1]=h.y,f[y+2]=h.z,Math.floor(y/g)){case 0:v.set(1,0,0),u[M+0]=X(v,h,"z","y",a,i),u[M+1]=1-X(v,h,"y","z",a,s);break;case 1:v.set(-1,0,0),u[M+0]=1-X(v,h,"z","y",a,i),u[M+1]=1-X(v,h,"y","z",a,s);break;case 2:v.set(0,1,0),u[M+0]=1-X(v,h,"x","z",a,e),u[M+1]=X(v,h,"z","x",a,i);break;case 3:v.set(0,-1,0),u[M+0]=1-X(v,h,"x","z",a,e),u[M+1]=1-X(v,h,"z","x",a,i);break;case 4:v.set(0,0,1),u[M+0]=1-X(v,h,"x","y",a,e),u[M+1]=1-X(v,h,"y","x",a,s);break;case 5:v.set(0,0,-1),u[M+0]=X(v,h,"x","y",a,e),u[M+1]=1-X(v,h,"y","x",a,s);break}}static fromJSON(e){return new is(e.width,e.height,e.depth,e.segments,e.radius)}}const po=Math.PI*2,{lerp:Dt,smoothstep:Bs}=Zt,Vt=[[.82,.66,.78,!1],[.62,.92,.62,!1],[.84,.48,.84,!0]],ee=[{style:0,angle:.3,radius:2.05,scale:.66,turn:.53},{style:2,angle:1.36,radius:2.86,scale:.72,turn:1.04},{style:1,angle:2.46,radius:2.12,scale:.63,turn:-.31},{style:0,angle:3.48,radius:2.82,scale:.7,turn:.91},{style:1,angle:4.56,radius:2.08,scale:.69,turn:-.38},{style:2,angle:5.52,radius:2.78,scale:.65,turn:1.12}];function _s(t,e){return new Os([[0,0],[t-.039,0],[t-.013,.01],[t,.036],[t,e-.031],[t-.009,e-.011],[t-.027,e],[0,e]].map(([s,i])=>new Le(s,i)),28)}function Fs(t,e,s){const i=[],r=[],a=[];for(let l=0;l<=t;l++){const c=l/t,[h,d,p,f]=e(c);for(const u of[-1,1]){const g=s(c)*u;i.push(h,d+Math.sin(f)*g,p+Math.cos(f)*g),r.push(u*.5+.5,c)}if(l){const u=(l-1)*2;a.push(u,u+1,u+2,u+2,u+1,u+3)}}const o=new ae;return o.setAttribute("position",new $(new Float32Array(i),3)),o.setAttribute("uv",new $(new Float32Array(r),2)),o.setIndex(a),o.computeVertexNormals(),o}function Wt(t){const e=Vs(t.map(s=>s.index?s.toNonIndexed():s));for(const s of t)s.dispose();return e}function fo([t,e,s,i]){const a=Math.min(t,s)*.132,o=(h,d,p,f)=>new is(h,d,p,2,f),l=i?[_s(t/2,e-.083),_s(t/2+.025,.083).translate(0,e-.083,0)]:[o(t,e-.083,s,.064).translate(0,(e-.083)/2,0),o(t+.048,.083,s+.048,.028).translate(0,e-.083/2,0)],c=[new qe(t+.037,.009,a).translate(0,e+.01,0),new qe(a,.009,s+.037).translate(0,e+.014,0),o(a*1.03,.079,a*.84,.028).translate(0,e+.052,0)];for(const h of[-1,1]){c.push(new qe(.01,e-.024,a).translate(h*(t/2+.006),e*.5,0)),c.push(new qe(a,e-.028,.01).translate(0,e*.5,h*(s/2+.006)));const d=t*(h===1?.39:.34);c.push(Fs(26,p=>{const f=Math.sin(Math.PI*p),u=Math.sin(po*p);return[h*(.025+d*f),e+.038+f*(.125+.124*Math.cos(Math.PI*p)),u*(.058+a*.48)+h*.022*f,h*(.22+u*.91+(.54-p)*.89)]},p=>a*(.29+.61*Math.sin(Math.PI*p)))),c.push(Fs(16,p=>[h*p*d*.93,e+.045+.05*Math.sin(Math.PI*p)-p*p*.044,p*(h>0?s*.33:s*.25),h*(.37+p*.68)],p=>a*(p>.9?.27:.54)))}return[Wt(l),Wt(c)]}function mo({color:t,intensity:e,nebula:s}){const i=[],r=new _e(t),a=new Xt,o=new B(0,1,0),l=new B;function c(h,d){const p=h.attributes.position.count,f=new Float32Array(p*3);for(let u=0;u<p;u++)r.toArray(f,u*3);for(let u=0;u<f.length;u++)f[u]*=e*d;h.setAttribute("color",new $(f,3)),i.push(h)}c(new Xe(.021,8,6).translate(0,.24,0),1);for(let h=0;h<34;h++){const d=h/34,p=h*2.399963,f=.065+.138*(h*11%29)/27,u=s?Math.sin(p*.45)*.081:1-d*2,g=s?f*(.48+d*.52):f;l.set(Math.cos(p)*Math.sqrt(1-u*u),u,Math.sin(p)*Math.sqrt(1-u*u)),a.position.copy(l).multiplyScalar(g*.6),a.position.y+=.24,a.quaternion.setFromUnitVectors(o,l),a.updateMatrix();const v=.007+.007*(h*9%13)/12;!s&&h%3!==0&&c(new Ht(.0014,.0046,g*.79,4).applyMatrix4(a.matrix),.36+.34*(1-d)),c(new Xe(v,5,4).translate(l.x*g,.24+u*g*(s?1.3:.84),l.z*g),.42+d*.47)}return Wt(i)}function go(t,e){const s=[],i=[],r=[];for(let c=0;c<ee.length;c++){const{style:h,scale:d}=ee[c],[p,,f]=Vt[h];for(const[u,g]of[[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]])s.push(u*p*d*1.18,0,g*f*d*1.28),i.push(u,g),r.push(c)}const a=new ae;a.setAttribute("position",new $(new Float32Array(s),3)),a.setAttribute("corner",new $(new Float32Array(i),2)),a.setAttribute("box",new $(new Float32Array(r),1));const o=new Z({transparent:!0,depthWrite:!1,uniforms:{poses:{value:t},grounded:e},vertexShader:`
      attribute vec2 corner;
      attribute float box;
      uniform vec4 poses[${ee.length}];
      varying vec2 vCorner;
      varying float vBox;
      void main() {
        vec4 pose = poses[int(box + .5)];
        mat2 turn = mat2(cos(pose.w), -sin(pose.w), sin(pose.w), cos(pose.w));
        vec2 p = turn * position.xz + pose.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, -3.429, p.y, 1.);
        vCorner = corner;
        vBox = box;
      }`,fragmentShader:`
      uniform float grounded;
      varying vec2 vCorner;
      varying float vBox;
      void main() {
        vec2 p = vCorner;
        float shadow = exp(-5.2 * dot(p, p)) * .63;
        float shine = exp(-pow((abs(p.x) - .37) * 9., 2.) - pow((p.y + .16) * 2.6, 2.));
        float spill = exp(-pow((abs(p.y) - .38) * 5.1, 2.) - p.x * p.x * 4.4) * .26;
        float hue = mod(vBox, 3.);
        vec3 tint = hue < .5 ? vec3(.62, .72, .90) : hue < 1.5 ? vec3(.92, .64, .45) : vec3(.51, .63, .92);
        float reflection = (shine * .21 + spill) * (1. - smoothstep(.55, 1., length(p)));
        vec3 color = mix(vec3(.047, .029, .077), tint, reflection / max(.001, shadow + reflection));
        gl_FragColor = vec4(color, min(1., shadow + reflection) * grounded);
      }`}),l=new Ce(a,o);return l.frustumCulled=!1,l.renderOrder=1,l}class vo extends Nt{constructor(e,s=!1){super(),this.poses=ee.map(()=>new Di),this.grounded={value:0},this.reflections=go(this.poses,this.grounded),this.pose=new Xt,this.glass=Ns(e,{phone:s,core:.26}),this.gold=new jt({...e.ribbon,side:Yt}),this.batches=Vt.map((r,a)=>{const o=ee.flatMap((p,f)=>p.style===a?[f]:[]),[l,c]=fo(r),h=this.batch(l,this.glass,o.length),d=this.batch(c,this.gold,o.length);return{glass:h,gold:d,indices:o}}),this.beads=this.batch(mo(e.spark),new qs({vertexColors:!0,toneMapped:!1}),ee.length),this.sparks=ht(Float32Array.from(ee.flatMap((r,a)=>[a*1.7,24+3*(a%3),.96+.21*(a%5)])),Float32Array.from(ee.flatMap(()=>[1,.87,.68])));const i=new _e(e.spark.color);this.cores=ht(Float32Array.from(ee.flatMap((r,a)=>[a*2.3,78+14*(a%3),1.7+.3*(a%4)])),Float32Array.from(ee.flatMap(()=>i.toArray()))),this.cores.material.uniforms.uFloor.value=.62,this.add(this.sparks,this.cores)}batch(e,s,i){const r=new qt(e,s,i);return r.instanceMatrix.setUsage(Ne),r.frustumCulled=!1,this.add(r),r}update(e,s,i,r,a){const{x:o,y:l}=r,c=Bs(1-o,.012,.988),h=Math.max(a,c);if(this.visible=h>.015,this.grounded.value=a*Bs(o,.77,.99),this.reflections.visible=this.grounded.value>.01,!this.visible)return;const{spin:d,sin:p,cos:f,radiusX:u,radiusZ:g}=i,v=this.sparks.geometry.attributes.position,b=this.pose.rotation,y=this.pose.position,M=this.pose.scale;this.sparks.material.uniforms.uTime.value=e,this.sparks.material.uniforms.uAlpha.value=h*.67;const T=this.cores.geometry.attributes.position;this.cores.material.uniforms.uTime.value=e,this.cores.material.uniforms.uAlpha.value=h*.8;for(const{glass:E,gold:P,indices:w}of this.batches)w.forEach((A,I)=>{const{angle:x,radius:z,scale:C,turn:_,style:F}=ee[A],R=x+d*(1-l),V=Math.sin(R)*u*.88,W=Math.cos(R)*g*.84,O=_-s*o+c*(e*.24+A),N=C*h*Dt(1,.86,c);y.set(Dt(Math.sin(x-s)*z,V*f+W*p,c),-3.4+c*(1.96+Math.sin(A*1.7)*.87+Math.sin(e*.8+A)*.12),Dt(Math.cos(x-s)*z,W*f-V*p,c)),b.y=O,M.setScalar(N),this.pose.updateMatrix(),E.setMatrixAt(I,this.pose.matrix),P.setMatrixAt(I,this.pose.matrix),this.beads.setMatrixAt(A,this.pose.matrix),this.poses[A].set(y.x,y.y,y.z,O),T.setXYZ(A,y.x,y.y+.26*N,y.z);const[be,et,se]=Vt[F],Pe=be*N*.46,De=se*N*.46;v.setXYZ(A,y.x+Pe*Math.cos(O)+De*Math.sin(O),y.y+(et+.016)*N,y.z-Pe*Math.sin(O)+De*Math.cos(O))}),E.instanceMatrix.needsUpdate=P.instanceMatrix.needsUpdate=!0;this.beads.instanceMatrix.needsUpdate=v.needsUpdate=T.needsUpdate=!0}}function yo(t,e=!1){const s=new vt,i=new Ce(new Xe(20,32,16),new Z({side:Ii,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));s.add(i);const r=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[g,v,b]of r){const y=new Ce(new Jt(...v),new qs({color:new _e(...b),side:2}));y.position.fromArray(g),y.lookAt(0,0,0),s.add(y)}const a=e?140:260,o=new Float32Array(a*3),l=new Float32Array(a*3);let c=4127;const h=()=>(c=c*1664525+1013904223>>>0)/4294967296;for(let g=0;g<a;g++){const v=h()*1.4-.45,b=h()*Math.PI*2,y=Math.sqrt(1-v*v)*9;o.set([Math.cos(b)*y,v*9,Math.sin(b)*y],g*3);const M=h()<.7,T=3+h()*9;l.set(M?[T,T*.82,T*.55]:[T*.6,T*.82,T],g*3)}const d=new ae;d.setAttribute("position",new $(o,3)),d.setAttribute("color",new $(l,3));const p=new Fe(d,new Z({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));s.add(p);const f=new Ai(t),u=f.fromScene(s,0,.1,30,{size:e?128:256});return f.dispose(),s.traverse(g=>{g.geometry?.dispose(),g.material?.dispose()}),u}const wo=Math.PI*2;function Ys(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function bo(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const Ve=Array.from({length:257},(t,e)=>bo(e/256*wo)),Ae=[0];for(let t=1;t<Ve.length;t++){const[e,s]=Ve[t],[i,r]=Ve[t-1];Ae.push(Ae[t-1]+Math.hypot(e-i,s-r))}function xo(t){const e=t*Ae[256];let s=0,i=256;for(;i-s>1;){const a=s+i>>>1;Ae[a]<e?s=a:i=a}const r=(e-Ae[s])/(Ae[i]-Ae[s]);return Ve[s].map((a,o)=>a+(Ve[i][o]-a)*r)}function Mo(){const t=Ys(2736),e=520,s=new Float32Array(e*3),i=new Float32Array(e);for(let l=0;l<e;l++)s.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],l*3),i[l]=t()**4;const r=new ae;r.setAttribute("position",new $(s,3)),r.setAttribute("aSize",new $(i,1));const a=new Z({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:ue,vertexShader:`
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
    `}),o=new Fe(r,a);return o.frustumCulled=!1,o}const os=2*Math.PI,$s=Array.from({length:10},(t,e)=>{const s=e*os/10,i=e%2?.39:1;return[Math.sin(s)*i,Math.cos(s)*i]});function ko(t){const e=t()*10,s=$s[Math.floor(e)],i=$s[(Math.floor(e)+1)%10],r=e%1,a=t()<.55?.87+t()*.13:Math.sqrt(t());return[(s[0]+(i[0]-s[0])*r)*a,(s[1]+(i[1]-s[1])*r)*a]}function So(t){const e=t()*os,s=Math.sqrt(t());return[Math.sin(e)**3*s,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*s]}function Ao(t){const e=Math.floor(t()*6)*os/6;let s=0,i=t();if(t()<.65){const r=t()*.32;i=(t()<.52?.42:.65)+r*.65,s=r*(t()<.5?1:-1)}return s+=(t()-.5)*.06,[Math.sin(e)*i+Math.cos(e)*s,Math.cos(e)*i-Math.sin(e)*s]}function Zs(t,e,s=1450){const i=Ys(937153),r=new Float32Array((s+1)*3),a=new Float32Array(s+1),o=t==="heart"?So:t==="snowflake"?Ao:ko;a[0]=-1;for(let c=1;c<=s;c++){const[h,d]=t==="custom"&&e?.length?e[Math.floor(i()*e.length)]:o(i);r.set([h,d,(i()-.5)*.012],c*3),a[c]=i()}const l=new ae;return l.setAttribute("position",new $(r,3)),l.setAttribute("seed",new $(a,1)),l}function Ds(t,e){const s=new Z({transparent:!0,depthWrite:!1,depthTest:!1,blending:ue,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new B(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
      uniform float time, dpr, flare;
      varying float vSeed, vLight;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * eye;
        float s = .5 + .5 * sin(seed * 291. + time * (3. + seed * 4.));
        gl_PointSize = (seed < 0. ? 54. * flare : 1.05 + s * 1.55) * dpr;
        vSeed = seed;
        vLight = .13 + s * .30;
      }`,fragmentShader:`uniform float opacity, flare;
      uniform vec3 tint;
      varying float vSeed, vLight;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p,p);
        float a = vLight * exp(-d*2.) * (1.-smoothstep(.45,1.,d));
        if (vSeed < 0.) {
          float halo = exp(-d * 5.);
          float cross = exp(-min(abs(p.x), abs(p.y))*91. - sqrt(d)*5.);
          a = (halo * .25 + cross * .55) * flare * (1.-smoothstep(.45,1.,d));
        }
        gl_FragColor = vec4(tint, a * opacity);
      }`}),i=new Fe(Zs(t,null,e),s);return i.frustumCulled=!1,i}async function To(t){const e=await createImageBitmap(t),s=document.createElement("canvas");s.width=s.height=72;const i=s.getContext("2d",{willReadFrequently:!0}),r=68/Math.max(e.width,e.height),a=e.width*r,o=e.height*r;i.drawImage(e,(72-a)/2,(72-o)/2,a,o),e.close();const l=i.getImageData(0,0,72,72).data,c=[];for(let b=0;b<72;b++)for(let y=0;y<72;y++){const M=(b*72+y)*4;l[M+3]>128&&Math.min(l[M],l[M+1],l[M+2])<235&&c.push([y,b])}if(c.length<12){for(let b=0;b<5184;b++)l[b*4+3]>128&&c.push([b%72,Math.floor(b/72)]);if(c.length>a*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(c.length<12)throw new Error("The shape has too few visible pixels.");const h=c.map(([b])=>b),d=c.map(([,b])=>b),p=Math.min(...h),f=Math.min(...d),u=Math.max(...h),g=Math.max(...d),v=Math.max(u-p,g-f,1)/2;return c.map(([b,y])=>[Math.round((b-(p+u)/2)/v*1e3)/1e3,Math.round(((f+g)/2-y)/v*1e3)/1e3])}function he(t,e,s){let i=9241;const r=()=>(i=i*1664525+1013904223>>>0)/4294967296,a=new Float32Array(t*e);for(let l=0;l<t;l++)a.set(s(r,l),l*e);const o=new ae;return o.setAttribute("position",new $(new Float32Array(t*3),3)),o.setAttribute("seed",new $(a,e)),o}function de(t,e,s,i){const r=new Fe(t,new Z({uniforms:e,vertexShader:s,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:ue}));return r.frustumCulled=!1,r}const Js=5100;function Lo(){const t=de(he(Js,3,e=>[e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uBurst:{value:-1}},`
    attribute vec3 seed;
    uniform float uTime, uDpr, uAlpha, uBurst;
    varying vec3 tint;
    varying float light;
    void main() {
      float turn = floor(seed.x * 3.);
      float a = seed.y * 6.283185 + uTime * (.14 - turn * .072);
      float shock = uBurst < 0. ? 0. : (1. - exp(-5. * uBurst)) * exp(-.92 * uBurst);
      float w = sin(seed.z * 7. + a * 2.) * .24 + (seed.z - .5) * (.72 + turn * .20 + shock * .82);
      float r = 3.18 + turn * 1.33 + w + shock * (1.7 + turn * .16);
      vec3 p = vec3(cos(a) * r, -3.43 + seed.z * .057, sin(a) * r * (.96 - turn * .12));
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      gl_PointSize = uDpr * (1.05 + seed.z * 1.5) * clamp(15. / -eye.z, .55, 1.38);
      float arms = .47 + .53 * pow(.5 + .5 * cos(a * 3. + turn * 1.7 - uTime * .53), 3.);
      light = arms * (1. - smoothstep(.07, .68 + shock * .73, abs(w))) * (uAlpha * .78 + shock * .53);
      tint = turn < .5 ? vec3(1., .72, .36) : turn < 1.5 ? vec3(.96, .42, .65) : vec3(.35, .64, .96);
    }`,`
    varying vec3 tint;
    varying float light;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(tint, light * exp(-2.7 * d) * (1. - smoothstep(.51, 1., d)));
    }`);return t.material.depthTest=!0,t}function Co(){let e=71312;const s=()=>(e=e*1664525+1013904223>>>0)/4294967296,i=new Float32Array(260*3),r=new Float32Array(260*3),a=new Float32Array(260*3);for(let o=0;o<260;o++){const l=(o%7+.1+s()*.68)/7,c=s()*Math.PI*2,h=Ws(l,c)*(.78+.3*s());i.set([Math.cos(c)*h,-3.27+l*6.47,Math.sin(c)*h],o*3),r.set(o%3?[1,.9,.7]:[.7,.9,1],o*3),a.set([s()*32,13+s()**3*30,.5+s()*2.2],o*3)}return ht(a,r,i)}function Po(){return de(he(2048,3,(e,s)=>[s%4,Math.floor(s/4)/(2048/4),e()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function zo(){return de(he(100,4,t=>[t(),t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const Ks=1100;function Eo(){const t=he(Ks,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return de(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function Qo(){const t=he(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return de(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new B(1,.5,.6)},uHigh:{value:new B(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    void main() {
      float h = fract(seed.z + uTime * seed.y * .16);
      float angle = seed.x + uTime * .1 + h * 1.4;
      float radius = 2.9 * pow(max(0., 1. - h), .84) + .2 + seed.w * .35;
      vec3 p = vec3(cos(angle) * radius, -3.42 + 6.9 * h, sin(angle) * radius);
      vec4 view = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * view;
      gl_PointSize = uDpr * (9. + seed.w * 9.) * clamp(15. / -view.z, .6, 1.6);
      vMix = seed.w;
      vLight = uAlpha * sin(h * 3.1416) * (.35 + .45 * seed.w);
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vMix;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float core = exp(-abs(p.x) * 7. - max(0., p.y + .55) * 2.6 - max(0., -.55 - p.y) * 14.) * (1. - smoothstep(.9, 1., abs(p.x)));
      vec3 color = mix(mix(uLow, uHigh, vMix), vec3(1.), .55);
      gl_FragColor = vec4(color, vLight * core);
    }`)}function Bo(){const t=he(900,4,e=>{const s=e()*1.7-.7,i=e()*6.2832,r=Math.sqrt(1-s*s);return[Math.cos(i)*r,s,Math.sin(i)*r,e()]});return de(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new B(0,3.5,0)}},`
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
    }`)}const _o="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",ei=7e3;function Fo(){const t=he(ei,4,e=>[e(),e()*6.2832,6+e()*7,e()]);return de(t,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new B(1,.5,.6)},uHigh:{value:new B(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${_o}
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
    }`)}function $o(){const t=he(7200,3,(e,s)=>[Math.floor(s/2)/3600,s%2,e()]);return de(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1}},`
    attribute vec3 seed;
    uniform float uBuild, uDpr, uTime, uAlpha;
    varying float vLight, vSide;
    void main() {
      float h = .047 + seed.x * .925;
      float a = h * mix(26.9, 25.35, seed.y) + seed.y * 2.84 + uTime * mix(.28, -.20, seed.y);
      float r = 2.99 * pow(1. - h, .85) + .14 + (seed.z - .5) * .07;
      vec4 view = modelViewMatrix * vec4(cos(a) * r, -3.42 + 6.56 * h + (seed.z - .5) * .070, sin(a) * r, 1.);
      gl_Position = projectionMatrix * view;
      float pulse = pow(.5 + .5 * sin(h * 51. - uTime * mix(.78, 1.05, seed.y)), 3.);
      gl_PointSize = uDpr * (2.9 + pulse * 1.9 + seed.z * .7) * clamp(14.9 / -view.z, .61, 1.43);
      vSide = seed.y;
      vLight = uAlpha * smoothstep(.045, .23, uBuild - h) * (.50 + .50 * pulse)
        * smoothstep(.04, .13, h) * (1. - smoothstep(.88, .98, h));
    }`,`
    varying float vLight, vSide;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      vec3 c = vSide > .5 ? vec3(.38, .76, 1.) : vec3(1., .79, .39);
      float radius = dot(p, p);
      gl_FragColor = vec4(mix(c, vec3(1., .97, .89), exp(-radius * 8.) * .38),
        vLight * exp(-radius * 2.3) * (1. - smoothstep(.55, 1., radius)));
    }`)}function Do(){const t=he(56,4,e=>[3.1+e()*2.4,e()*6.2832,e()*6-3.2,e()]);return de(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function ti(t,e,s,i){const r=new ae;r.setAttribute("position",new $(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const a=new Ce(r,new Z({uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:ue,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${t.toFixed(2)}, position.y * ${e.toFixed(2)}, 0., 1.);
      }`,fragmentShader:i}));return a.frustumCulled=!1,a}function Io(){const t=ti(3.4,3.7,{uAlpha:{value:0},uLow:{value:new B},uHigh:{value:new B}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float h = vPos.y * .5 + .5;
      float width = max(.04, (1. - h) * .85);
      float d = abs(vPos.x) / width;
      float glow = exp(-d * d * 2.6) * smoothstep(0., .12, h) * (1. - smoothstep(.85, 1., h));
      gl_FragColor = vec4(mix(vec3(.035, .32, .24), uLow * .5, .15), glow * uAlpha * .11);
    }`);return t.position.y=-.1,t}function Ro(){return ti(3.6,3.6,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1}},`
    uniform float uAge, uTime, uAlpha;
    varying vec2 vPos;
    void main() {
      vec2 p = vPos * 3.6;
      float r = length(p);
      float ignite = uAge < 0. ? 0. : smoothstep(0., .1, uAge) * exp(-uAge * .9);
      float rest = .37 + .028 * sin(uTime * 1.25);
      float k = ignite * .94 + rest;
      float core = exp(-r * r * 3.3) * .78;
      float streak = exp(-abs(p.y) * 26.) * exp(-abs(p.x) * 1.28) * (.48 + ignite * 1.2);
      float rays = pow(abs(cos(atan(p.y, p.x) * 4. + uTime * .10)), 31.) * exp(-r * 1.85) * (ignite * 1.12 + .38);
      float ring = length(vec2((p.x + p.y * .34) * 1.16, p.y * 1.85));
      float halo = exp(-pow((ring - .82) * 7., 2.)) * (.23 + .082 * sin(atan(p.y,p.x) * 2. - uTime * .8));
      vec3 color = vec3(1., .9, .72) * (core + rays + halo) + vec3(.75, .85, 1.) * streak;
      // Alpha follows brightness so the quad never darkens the backdrop behind the canvas.
      float light = max(color.r, max(color.g, color.b));
      gl_FragColor = vec4(color / max(light, .001), clamp(light * k * uAlpha, 0., 1.) * (1. - smoothstep(2.6, 3.6, r)));
    }`)}function Uo(){const t=new ae;t.setAttribute("position",new $(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),3));const e=new Ce(t,new Z({uniforms:{uAge:{value:-1},uBurst:{value:-1},uAlpha:{value:0},uTime:{value:0},uTint:{value:new B(1,.7,.7)},uView:{value:new Le(1,1)}},transparent:!0,depthWrite:!1,depthTest:!1,blending:ue,side:Yt,vertexShader:`varying vec2 vPos;
      void main() { vPos = position.xz * 30.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 30., 1.); }`,fragmentShader:`
      uniform float uAge, uBurst, uAlpha, uTime;
      uniform vec3 uTint;
      uniform vec2 uView;
      varying vec2 vPos;
      float shock(float r, float age, float speed) {
        return age < 0. ? 0. : exp(-pow((r - age * speed) * 2.4, 2.)) * exp(-age * .45);
      }
      float disc(float radius, float flatten) {
        vec2 p = vec2(vPos.x, vPos.y / flatten);
        float edge = abs(length(p) - radius);
        return (1. - smoothstep(0., .49, edge)) * .18
          + (1. - smoothstep(0., .16, edge)) * .062;
      }
      void main() {
        // Rings are wide flat ellipses: they travel mostly sideways, with little depth.
        vec2 wide = vec2(vPos.x, vPos.y * 2.6);
        float angle = atan(wide.y, wide.x);
        float r0 = length(wide);
        // A faint water-surface wobble bends the whole floor glow.
        float r = r0 + sin(angle * 6. + uTime * 1.3) * .06 + sin(r0 * 2.6 - uTime * 2.2) * .07;
        float wave = shock(r, uAge, 4.2) + shock(r, uBurst, 5.) * .27;
        float pool = exp(-r * r * .2) * .09 * (1. + .18 * sin(r0 * 3.4 - uTime * 2.6)) * uAlpha;
        // A new ring leaves the base every 1.2 s, easing outward and thinning as it fades.
        float ripple = 0.;
        for (int k = 0; k < 8; k++) {
          float phase = (fract(uTime / 1.2) + float(k)) / 8.;
          float travel = 1. - pow(1. - phase, 2.2);
          float radius = 1.2 + travel * 19. + sin(angle * 5. + uTime + float(k)) * .12 * phase;
          float width = mix(1.1, 2.4, phase);
          ripple += exp(-pow((r - radius) * width, 2.)) * pow(1. - phase, 1.25) * smoothstep(0., .05, phase);
        }
        ripple *= .31 * uAlpha * (1. + wave * 2.5);
        vec3 orbitTint = vec3(1., .67, .28) * disc(3.18, .96)
          + vec3(.91, .35, .63) * disc(4.51, .84) + vec3(.31, .62, 1.) * disc(5.84, .72);
        float arm = .77 + .23 * cos(angle * 3. - uTime * .35);
        vec3 color = uTint * (pool + wave * .25 + ripple) + orbitTint * uAlpha * arm;
        float light = max(color.r, max(color.g, color.b));
        // Feather to zero long before the quad's edge and at the canvas edges, so no seam can show.
        vec2 screen = gl_FragCoord.xy / uView;
        float edge = smoothstep(0., .1, screen.x) * smoothstep(1., .9, screen.x) * smoothstep(1., .8, screen.y);
        gl_FragColor = vec4(color / max(light, .001), clamp(light, 0., 1.) * (1. - smoothstep(14., 24., length(vPos))) * (1. - smoothstep(16., 26., r0)) * edge);
      }`}));return e.position.y=-3.44,e.frustumCulled=!1,e}const ft=2300,si=3850,ct=ft+si+450,Go={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},Is=15.6,It=Math.tan(Math.PI*35/360),{clamp:K,damp:Se,lerp:le,smoothstep:q}=Zt;function Oo(){const t=new Ce(new Jt(8.25,8.25),new Z({transparent:!0,depthWrite:!1,blending:ue,uniforms:{alpha:{value:1},hue:{value:new B(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
      void main() { uvPlane = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 uvPlane;
      uniform float alpha, time;
      uniform vec3 hue;
      void main() {
        vec2 p = uvPlane - .5;
        float r = length(p);
        float a = atan(p.y, p.x);
        float ring = exp(-pow((r-.315)*220.,2.)) * (.45 + .42 * sin(a*2. + time*.55));
        ring += exp(-pow((r-.372)*155.,2.)) * (.58 + .22 * cos(a*3. - time*.38));
        float glow = exp(-r*r*23.) * .13 + ring * .28;
        gl_FragColor = vec4(hue, glow * alpha * (1.-smoothstep(.35,.5,r)));
      }`}));return t.rotation.x=-Math.PI/2,t.position.y=-3.42,t}class ii{constructor(e,s,i={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.phone=!!i.phone;const r=zs[i.materialPreset]??zs[io];if(this.renderer=new Ti({canvas:s,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.42:.67,this.renderer.setClearColor(0,0),this.world=new vt,this.environment=yo(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new Ri(35,1,.1,75),this.field=new ho(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new B(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new Nt,this.world.add(this.display),this.air=Mo(),this.world.add(this.air),this.ground=Oo(),this.wakes=Po(),this.stars=Array.from({length:5},()=>Ds("star",350)),this.topper=Ds("heart"),this.swirl=Eo(),this.streaks=Qo(),this.burst=Bo(),this.galaxy=Fo(),this.ribbons=$o(),this.ribbons.material.depthTest=!0,this.ornaments=new no(r,this.phone),this.boughs=Co(),this.rings=Lo(),this.firework=zo(),this.flies=Do(),this.glow=Io(),this.flare=Ro(),this.floor=Uo(),this.floor.material.depthTest=this.ground.material.depthTest=!0,this.gifts=new vo(r,this.phone),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.ornaments.flares,this.gifts.sparks,this.gifts.cores],this.display.add(this.floor,this.ground,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.field.points,this.ribbons,this.boughs,this.ornaments,this.gifts,this.gifts.reflections,this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.orbit=new Le,this.orbitGoal=new Le,this.cameraDistance=Is,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=i.fixedCount||(this.phone?24e3:56e3),this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new B,this.dock=e.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),i.still)return;new ResizeObserver(()=>this.resize()).observe(e),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(e,s){this.topper.geometry.dispose(),this.topper.geometry=Zs(e,s)}setColors(e,s=!1){for(const[i,r]of[this.low,this.high].entries()){const a=Number.parseInt(e[i].slice(1),16);r.set((a>>16)/255,(a>>8&255)/255,(a&255)/255)}s&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){e==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=e,this.targetWeights.fromArray(Go[e])}setBackground(e){this.snow=+(e==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(e,s){if(this.state==="cloud"){this.spinVelocity=K(this.spinVelocity+e*16,-7,7);return}this.orbitGoal.x-=e*7.8,this.orbitGoal.y=K(this.orbitGoal.y+s*4.6,-.23,.35)}scaleBy(e){this.scaleTarget=K(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=K(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(s=>({button:s,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,s){let i;for(const r of this.orbs)r.active&&Math.hypot(e-r.x,s-r.y)<=r.radius+11&&(!i||r.depth<i.depth)&&(i=r);return i?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const e=Math.min(devicePixelRatio,this.phone?1.3:1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.renderer.getDrawingBufferSize(this.floor.material.uniforms.uView.value),this.air.material.uniforms.uDpr.value=this.dpr;for(const s of[...this.stars,this.topper])s.material.uniforms.dpr.value=this.dpr;for(const s of this.fx)s.material.uniforms.uDpr.value=this.dpr}adapt(e,s){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||s-(this.lastQuality??this.started)<275))return;this.lastQuality=s,this.intervals.sort((l,c)=>l-c);const i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const r=this.dprScale,a=this.bloomScale,o=Math.min(this.field.gpu?lo:3e5,this.phone?14e4:1/0);i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=s+950):i<17.65&&s>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(r!==this.dprScale||a!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden&&!this.settings.still)return;const s=e-this.previous,i=K(s/1e3,0,.05);this.previous=e;const r=this.reduced?12:(e-this.started)/1e3,a=this.showStart===void 0?1/0:e-this.showStart,o=this.reduced?2:K((a-ft)/si*1.1,-.07,2);this.adapt(s,e);const l=this.burstAt===void 0?0:q(r-this.burstAt,0,4.2),c=this.showStart!==void 0,h=c?le(.95,1,l):1,d=c?le(le(-.32,.14,K(o,0,1)),0,l):0;this.orbit.x=Se(this.orbit.x,this.orbitGoal.x,9,i),this.orbit.y=Se(this.orbit.y,this.orbitGoal.y,9,i),this.sweep=Se(this.sweep??0,d,3,i),this.gestureScale=Se(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);const p=.1+this.orbit.y,f=this.phone?-.46:-.22,u=Math.sin(p),g=Math.cos(p),v=3.16*this.gestureScale,b=-3.4*this.gestureScale-f,y=K(2*((this.dockTop??this.height-65)-12)/this.height-1,.4,.9),M=v*g+b*u+(v*u-b*g)/(It*y),T=Is*h*this.zoom*Math.max(1,(this.phone?.65:.8)/this.camera.aspect);this.cameraDistance=Se(this.cameraDistance,T,c?2.2:7,i),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,M));const E=this.cameraDistance*g,P=this.orbit.x+this.sweep;this.camera.position.set(Math.sin(P)*E,f+u*this.cameraDistance,Math.cos(P)*E),this.camera.lookAt(0,f,0),this.camera.updateMatrixWorld();const w=this.reduced?1:1-Math.exp(-4.5*i);this.weights.lerp(this.targetWeights,w),this.turn=Se(this.turn,r*.068+this.pointer*.33,3.1,i);const A=this.field.uniforms;A.uBuild.value=o,A.uTime.value=r,A.uTurn.value=this.turn,A.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,r-this.waveAt),this.spinVelocity*=Math.exp(-i*1.1),this.spin+=(.2+this.spinVelocity)*i,this.carousel.spin=this.spin,this.carousel.sin=Math.sin(P),this.carousel.cos=Math.cos(P),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*It*this.camera.aspect*(this.phone?.74:.76)),A.uLow.value.lerp(this.low,w),A.uHigh.value.lerp(this.high,w),this.air.material.uniforms.uTime.value=r,this.air.material.uniforms.uSnow.value=Se(this.air.material.uniforms.uSnow.value,this.snow,2,i);const I=this.ground.material.uniforms;I.hue.value.copy(A.uLow.value).lerp(A.uHigh.value,.38),I.alpha.value=(.3+.7*this.weights.x)*q(o,-.045,.18),I.time.value=r,this.updateStars(r,o),this.updateEffects(r,o,a,i),this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(r),this.onFrame?.(e,i,a)}updateStars(e,s){const i=s>-.046&&s<1.15,r=q(s,-.045,.03)*(1-q(s,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.uBuild.value=s,this.wakes.material.uniforms.uTime.value=e,this.wakes.material.uniforms.uAlpha.value=r;for(const[l,c]of this.stars.entries()){const h=K(s-l*.034,0,1),d=s*Math.PI*6.5+l*Math.PI*.4+.6,p=(2.9*(1-h)**.84+.07)*(1-q(s,1.05,1.14)),f=q(s,-.045,.034);c.visible=i,c.position.set(le((l-2)*.32,Math.cos(d)*p,f),le(-.8,-3.42+6.56*h,f),Math.sin(d)*p*f),c.scale.setScalar(.25+(1-h)*.075),c.rotation.set(c.position.z*-.017,this.orbit.x,e*.6+l*2.1);const u=c.material.uniforms;u.opacity.value=r,u.time.value=e,u.flare.value=.83,u.tint.value.set(1,.85-l*.053,.49+l*.065)}const a=q(s,1.025,1.25);this.topper.visible=a*this.weights.x>.001,this.topper.position.set(0,3.51-(1-a)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*a)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.2;const o=this.topper.material.uniforms;o.time.value=e,o.opacity.value=1.65*this.weights.x*a,o.flare.value=.79}updateEffects(e,s,i,r){const a=this.weights.x,o=q(s,1,1.3)*a,l=K(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Ks*l));const c=this.swirl.material.uniforms;c.uTime.value=e,c.uAlpha.value=q(s,.15,.9),c.uFocus.value=this.cameraDistance;const h=this.streaks.material.uniforms;h.uTime.value=e,h.uAlpha.value=o,h.uLow.value.copy(this.field.uniforms.uLow.value),h.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&s>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const d=this.burst.material.uniforms,p=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=p>=0&&p<4.5,d.uTime.value=p,d.uClock.value=e,d.uOrigin.value.set(0,3.5,0);const f=this.field.uniforms.uLow.value,u=this.field.uniforms.uHigh.value,g=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&s>-.07&&s<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(ei*l)),g.uBuild.value=s,g.uTime.value=e;const v=this.ribbons.material.uniforms;v.uBuild.value=s,v.uTime.value=e,v.uAlpha.value=a,this.ornaments.update(e,this.turn,this.carousel,this.weights,s);const b=this.boughs.material.uniforms;b.uTime.value=e,b.uSpin.value=this.turn,b.uAlpha.value=o,this.boughs.visible=b.uAlpha.value>.01;const y=this.flies.material.uniforms;y.uTime.value=e,y.uAlpha.value=o,g.uLow.value.copy(f),g.uHigh.value.copy(u);const M=this.glow.material.uniforms;M.uAlpha.value=q(s,.2,1.1)*a,M.uLow.value.copy(f),M.uHigh.value.copy(u),this.glow.quaternion.copy(this.camera.quaternion);const T=this.flare.material.uniforms;this.flare.position.set(0,3.52,0),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,T.uAge.value=p,T.uTime.value=e,T.uAlpha.value=a;const E=this.floor.material.uniforms;E.uAge.value=p,E.uBurst.value=this.waveAt===void 0||this.reduced?-1:e-this.waveAt,E.uTime.value=e,E.uAlpha.value=q(s,.1,1)*a,E.uTint.value.copy(f).lerp(u,.4),this.gifts.update(e,this.turn,this.carousel,this.weights,o);const P=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(Js*(this.phone?.48:.72+.28*l))),P.uTime.value=e,P.uAlpha.value=q(s,-.06,.57)*(.15+.85*a),P.uBurst.value=E.uBurst.value;const w=(e+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&s>1.05&&a>.96&&w<1.85,this.firework.visible){const A=Math.floor((e+1.5)/11.7)%2?1:-1,{sin:I,cos:x}=this.carousel,z=A*(this.phone?2.75:5.2);this.firework.position.set(z*x-5.3*I,1.6+A*.55,-5.3*x-z*I),this.firework.material.uniforms.uTime.value=w,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(e){const s=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(const f of this.orbs)f.active=!1,f.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const r=this.weights.y/Math.max(i,.001),a=this.height/(2*It),{spin:o,sin:l,cos:c,radiusX:h,radiusZ:d}=this.carousel,p=Math.min(1,4/Math.sqrt(s));for(let f=0;f<s;f++){const u=this.orbs[f],g=f*2.39996,[v,b]=xo((f+.53)/s),y=o+f*Math.PI*2/s+.38,M=Math.sin(y),T=Math.cos(y),E=M*h,P=T*d,w=(f%3-1)*.5+Math.sin(e*.7+g)*.13,A=le(P*c-E*l,1.5+Math.cos(g+e*.42)*.33,r),I=le(E*c+P*l,v*.91,r),x=le(w,b*.9+.13,r);this.photoPosition.set(I*i,x*i,A).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const z=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const C=K(a*.48*this.gestureScale/z*p,13,this.phone?46:76);u.x=(this.photoPosition.x*.5+.5)*this.width,u.y=(-this.photoPosition.y*.5+.5)*this.height,u.radius=C,u.depth=this.photoPosition.z,u.active=i>.62&&this.state!=="tree";const _=C/45*(.28+i*.72),F=q(i,.14,.72)*le(.58+.42*q(T,-1,.78),1,r),R=M*-25*(1-r);u.button.style.transform=`translate3d(${u.x-45}px,${u.y-45}px,0) perspective(450px) rotateY(${R}deg) scale(${_})`,u.button.style.opacity=F.toFixed(3),u.button.style.zIndex=Math.round((1-u.depth)*1e4)}}}async function jo(t){const e=document.createElement("canvas"),s=new ii({clientWidth:720,clientHeight:760},e,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return s.setColors(t.colors,!0),s.setTopper(t.topper,t.shape),s.setBackground(t.background),s.frame(s.started+1e3),await new Promise(i=>e.toBlob(i,"image/png"))}finally{s.environment.dispose(),s.renderer.dispose(),s.renderer.forceContextLoss()}}const qo="http://www.w3.org/2000/svg",oi=/[，。！？；、：,.!?;:—…]/u,Ze=/\p{Script=Han}/u,Ho=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Vo=new Intl.Segmenter("zh",{granularity:"word"}),as=t=>Array.from(Ho.segment(t),({segment:e})=>e),mt=document.createElement("canvas").getContext("2d"),ai='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',ri=.3,Wo=/^[，。、！？；：…）》」』】,.!?;:]+$/u,No=/^[（《「『【]+$/u,Xo={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},Yo={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function fe(t,e={},s){const i=document.createElementNS(qo,t);for(const[r,a]of Object.entries(e))i.setAttribute(r,a);return s!==void 0&&(i.textContent=s),i}function Zo(t){const e=[];let s="";for(const{segment:i}of Vo.segment(t))No.test(i)?s+=i:Wo.test(i)&&e.length?e[e.length-1]+=i:(e.push(s+i),s="");return s&&e.push(s),e}const Jo=t=>t.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function Ko(t,e,s,i,r){mt.font=`${s}px ${ai}`;const a=l=>{const c=Array.from(l),h=r?c.slice(0,-1).filter(d=>Ze.test(d)).length*s*ri:0;return mt.measureText(l).width+i*c.length-h},o=[];for(const l of t.split(`
`)){let c="";const h=d=>{for(const p of d){c&&a(c+p)>e&&p.trim()&&(o.push(c.trimEnd()),c="");for(const f of a(p)>e?as(p):[p])c&&a(c+f)>e&&(o.push(c.trimEnd()),c=""),(c||f.trim())&&(c+=f)}};if(!r)h(l.match(/\s+|\S+/gu)??[]);else for(const d of Jo(l))a(c+d)<=e?c+=d:a(d)<=e?(o.push(c.trimEnd()),c=d):h(Zo(d));o.push(c.trimEnd())}return o}function ea(t,e){let s=!1;return as(t).flatMap(i=>{const r=s?-e*ri:0;return s=Ze.test(i),[r,...Array(i.length-1).fill(0)]}).join(" ")}function ta(t,e){const s=e?.[t];if(s)return s.map(a=>a.map(([o,l],c)=>`${c?"L":"M"}${(o/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const i=t.normalize("NFD")[0],r=Yo[i]||Xo[i?.toLowerCase()];return r?r.split(" M").map((a,o)=>o?`M${a}`:a):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const Rs=t=>oi.test(t)?255:Ze.test(t)?155:/^\s+$/u.test(t)?32:71;let sa=0;class ia{constructor(e){this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++sa,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,s){this.content=e,this.medians=s,this.accessible.textContent=e.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(e=!1){const s=this.viewport.clientWidth-3;if(!this.content||s<100)return;if(this.viewportHeight=this.viewport.clientHeight,!e&&s===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=s,this.lines=[],this.container.replaceChildren(),this.current=null;const i=fe("svg",{width:s,"aria-hidden":"true"}),r=fe("defs");i.append(r);const a=fe("g");i.append(a),this.container.append(i);const o=(d,p,f)=>{const u=p==="title",g=Ze.test(d),v=u?'"Cormorant", Georgia, serif':ai,b=.055;let y=Math.min(g?39:40,s*(g?.105:.14))+(p==="from"?2:0);if(u){mt.font=`57px ${v}`;const P=mt.measureText(d);y=57*Math.min(1,(s-22)/(Math.max(P.width,P.actualBoundingBoxRight)+57*b*d.length))}y*=f;const M=u?y*b:g?y*.02:0,T=Math.round(y*(u?1.24:g?1.32:1.25));return{title:u,family:v,size:y,height:T,spacing:M,chinese:g,lines:u?[d]:Ko(d,s-16,y,M,g)}};let l=1;for(;l>.5;l*=.94){let d=8;for(const{text:p,role:f}of this.content){if(!p)continue;const{title:u,height:g,lines:v}=o(p,f,l);f==="from"&&(d+=11*l);for(const b of v)d+=b?g:g*.65;u&&(d+=7*l),f==="to"&&(d+=6*l)}if(d<=this.viewportHeight)break}let c=0,h=0;for(const{text:d,role:p}of this.content){if(!d)continue;const{title:f,family:u,size:g,height:v,spacing:b,chinese:y,lines:M}=o(d,p,l);p==="from"&&(c+=11*l);for(const T of M){if(!T){c+=v*.65,h+=225;continue}const E=`ink-${this.id}-${this.lines.length}`,P=fe("mask",{id:E,x:0,y:c-5,width:s,height:v+15,maskUnits:"userSpaceOnUse"}),w=fe("rect",{x:0,y:c-5,width:0,height:v+15,fill:"white"}),A=fe("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});P.append(w,A),r.append(P);const I=c+g*.9,x=fe("text",{x:8,y:I,"font-family":u,"font-size":g,"letter-spacing":b,class:`ink-${p}`,mask:`url(#${E})`,"xml:space":"preserve"},T);y&&x.setAttribute("dx",ea(T,g)),a.append(x);const z=[];let C=0;for(const _ of as(T)){const F=x.getNumberOfChars(),R=x.getStartPositionOfChar(Math.min(C,F-1))?.x??8,V=x.getEndPositionOfChar(Math.min(C+_.length-1,F-1))?.x??R+g*.55;z.push({glyph:_,offset:C,start:R,end:V,from:h,duration:Rs(_)}),h+=Rs(_),C+=_.length}this.lines.push({label:x,completed:w,animated:A,letters:z,y:c,size:g,baseline:I,height:v,end:h,visible:-1}),c+=v,h+=140}f&&(c+=7*l),p==="to"&&(c+=6*l)}i.setAttribute("height",Math.max(18,c+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=h,this.setElapsed(this.elapsed)}prepareGlyph(e,s){if(e.animated.replaceChildren(),this.current=s,this.paths=[],this.length=0,!s.glyph.trim())return;const i=Ze.test(s.glyph),r=Math.max(3,s.end-s.start),a=s.start-(i?0:e.size*.1),o=r+(i?0:e.size*.24),l=e.baseline-e.size*(i?.88:.74),c=e.size*(i?1:.8);this.strokeBox={x:a,top:l,width:o,height:c};let h=ta(s.glyph,this.medians);oi.test(s.glyph)&&(h=["M.27 .71Q.68 .68 .64 .94"]);for(const d of h){const p=fe("path",{d,transform:`translate(${a} ${l}) scale(${o} ${c})`,"stroke-width":i?.22:.31,visibility:"hidden"});e.animated.append(p);const f=Math.max(.01,p.getTotalLength());p.setAttribute("stroke-dasharray",`${f} ${f+.02}`),this.paths.push({path:p,length:f}),this.length+=f}}setElapsed(e){this.elapsed=e;let s;for(const u of this.lines){if(e>=u.end){u.visible!==u.letters.length&&(u.completed.setAttribute("width",this.width),u.animated.replaceChildren(),u.visible=u.letters.length);continue}const g=u.letters.findIndex(y=>e<y.from+y.duration),v=u.letters[g];if(!v)continue;const b=e>=v.from?g:-1;b!==u.visible&&(u.completed.setAttribute("width",b>0?v.start+u.size*.035:0),u.animated.replaceChildren(),u.visible=b),b>=0&&!s&&(s={line:u,letter:v})}if(!s)return;const{line:i,letter:r}=s;this.current!==r&&this.prepareGlyph(i,r);let a=this.length*Math.min(1,(e-r.from)/r.duration*1.08),o;for(const{path:u,length:g}of this.paths)u.setAttribute("visibility",a>.001?"visible":"hidden"),u.setAttribute("stroke-dashoffset",Math.max(0,g-a)),a>0&&(o={path:u,distance:Math.min(g,a)}),a-=g;if(!o)return;const l=o.path.getPointAtLength(o.distance),{x:c,top:h,width:d,height:p}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:c+l.x*d,y:h+l.y*p};const f=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function oa(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function Pa(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(s=>Object.hasOwn(t,s)).map(s=>[s,t[s]]))}const aa={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function j(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${aa[t]}</svg>`}const Us=780,ni={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function Rt(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function Y(t,e,s=t){return`<button class="round-action" type="button" id="${t}" data-label="${s}">${j(e)}</button>`}function ra(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${j("sparkle")}<span>Everlight</span></div>
      <div class="gift-header-actions">
        ${t?'<button type="button" id="leave-preview" data-text="back" hidden></button>':""}
        <button type="button" id="skip-show" data-text="skip" hidden></button>
      </div>
    </header>
    <main class="gift-layout">
      ${t?'<aside id="studio-slot" class="studio-slot"></aside>':""}
      <section class="gift-stage" id="gift-stage" aria-label="Everlight">
        <canvas id="gift-world" aria-hidden="true"></canvas>
        <div id="gift-orbs" class="gift-orbs" inert></div>
        <div class="gesture-cursor" id="gesture-cursor" hidden aria-hidden="true"></div>
        <p id="stage-error" data-text="webgl" role="status" hidden></p>
        <div class="gesture-preview" id="gesture-preview" hidden>
          <video autoplay muted playsinline id="gesture-video" aria-hidden="true"></video>
          <span id="gesture-status" role="status"></span>
          ${Y("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${j("sparkle")}
              <select id="gift-palette" data-label="color">${Rt([...Object.keys(Ye),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${j("moon")}
              <select id="gift-background" data-label="background">${Rt([...Object.keys(ts),"custom"])}</select>
            </label>
            <label data-label="music">${j("volume")}
              <select id="gift-track" data-label="music">${Rt([...Object.keys(es),"custom"])}</select>
            </label>
            <label data-label="ink">${j("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Te).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${j("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(ni).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${Y("dock-toggle","sliders","settings")}
            ${Y("play-audio","play","play")}
            ${Y("gesture-toggle","hand","camera")}
            ${Y("meteor-toggle","meteor","meteor")}
            ${Y("shape-heart","heart","heart")}
            ${Y("shape-burst","burst","burst")}
            ${Y("view-reset","refresh","reset")}
            ${Y("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${j("sparkle")}</div>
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
      <div class="memory-controls">
        ${Y("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${Y("memory-next","right","next")}
        ${Y("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function na(t,e,s,i={}){const r=!!i.creator,a=!r&&matchMedia("(pointer: coarse) and (max-width: 900px)").matches;t.classList.add("everlight"),t.dataset.device=a?"phone":"desktop",a&&(t.dataset.card="hidden"),t.dataset.view=r?"studio":"gift",t.dataset.phase=r?"complete":"credit",t.innerHTML=ra(r);const o=n=>t.querySelector(`#${n}`),l=o("gift-stage"),c=t.querySelector(".gift-backdrop"),h=new ia(o("gift-letter")),d=o("memory-dialog"),p=o("gesture-dialog");s.offline&&location.protocol==="file:"&&(p.querySelector('[data-text="cameraFile"]').hidden=!1,p.querySelector('[data-text="cameraNote"]').hidden=!0,p.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(a||i.hosted)&&(o("gesture-toggle").hidden=!0);const f=o("gift-orbs"),u=o("gift-audio"),g=o("dock-settings"),v=o("swipe-hint"),b=matchMedia("(prefers-reduced-motion: reduce)").matches,y=o("meteor-toggle"),M=t.querySelector(".shooting-star");let T=!b,E,P,w=He(e),A={...i.custom},I=i.medians,x,z,C,_,F="tree",R=[],V=-1,W=null,O=0,N=0,be=0,et;const se=n=>n==="topper"?w.language==="zh"?"树顶装饰":"Tree topper":ut(w.language,n);function Pe(n,m){const k=se(m);n.dataset.label=m,n.setAttribute("aria-label",k),n.closest(".dock-actions")?n.dataset.tooltip=k:n.tagName!=="LABEL"&&(n.title=k)}function De(){clearTimeout(E),P?.cancel()}function Ie(){De(),y.setAttribute("aria-pressed",String(T)),!(!T||document.hidden)&&(E=setTimeout(()=>{Ie();const n=14+Math.random()*42,m=Math.random()<.5?n:180-n,k=22+Math.random()*20,L=Math.cos(m*Math.PI/180)*k,Q=Math.sin(m*Math.PI/180)*k,J=m+180;M.style.left=`${8+Math.random()*84}%`,M.style.top=`${4+Math.random()*42}%`,M.style.width=`${70+Math.random()*150}px`,P=M.animate([{transform:`translate3d(0, 0, 0) rotate(${J}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${L}vw, ${Q}vw, 0) rotate(${J}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}y.addEventListener("click",()=>{T=!T,Ie()}),document.addEventListener("visibilitychange",Ie),window.addEventListener("pagehide",De),window.addEventListener("pageshow",Ie),Ie();function ds(){document.documentElement.lang=w.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(m=>{m.textContent=se(m.dataset.text)}),t.querySelectorAll("[data-label]").forEach(m=>Pe(m,m.dataset.label));for(const m of f.children)m.setAttribute("aria-label",Pt(Number(m.dataset.index)));const n={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(const m of o("gift-ink").options)n[m.value]&&(m.textContent=se(n[m.value]));a&&(o("credit-open").textContent=se("tapGift"));for(const m of o("gift-topper").options)m.textContent=ni[m.value][w.language==="zh"?1:0];St(),r||(document.title=w.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let Re;function tt(){h.update(Ni(w),I),_==="awaiting-letter"?h.start():C===void 0&&h.finish()}async function xt(n){const m=++O,k=await(n==="custom"?A.background:s.url(ts[n]));m===O&&(t.dataset.background=n,k&&c.style.setProperty("--scenery",`url("${k}")`),x?.setBackground(n))}async function st(n,m=!1){const k=++be,L=await(n==="custom"?A.music:s.url(es[n]));if(!(k!==be||!L)){if(u.getAttribute("src")!==L&&(u.src=L),!m)return!1;try{return await u.play(),!0}catch(Q){return Q.name!=="NotAllowedError"&&ze("muteError"),!1}}}let Mt;async function ps(){cancelAnimationFrame(Mt),u.volume=0;const n=await st(w.track,!0),m=performance.now(),k=L=>{u.volume=Math.max(0,Math.min(1,(L-m)/2e3)),u.volume<1&&(Mt=requestAnimationFrame(k))};return n?Mt=requestAnimationFrame(k):u.volume=1,n}let kt=!1;async function fs(){if(await ps()||b){rt();return}rt(),kt=!0,t.dataset.gate="waiting",o("credit-open").hidden=!1;const n=m=>{m.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(m.key)||(window.removeEventListener("pointerdown",n,!0),window.removeEventListener("keydown",n,!0),kt=!1,delete t.dataset.gate,o("credit-open").hidden=!0,ps(),rt())};window.addEventListener("pointerdown",n,!0),window.addEventListener("keydown",n,!0)}function ze(n){const m=o("input-status");m.textContent=n?se(n):"",m.hidden=!n}function St(){const n=o("play-audio"),m=u.paused?"play":"pause";n.innerHTML=j(m),n.toggleAttribute("data-playing",!u.paused),Pe(n,m)}function gi(){t.style.setProperty("--ink",w.ink),o("gift-ink").value=Object.keys(Te).find(n=>Te[n]===w.ink)??"custom",o("gift-ink-color").value=w.ink}function At(){gi(),o("gift-palette").value=w.palette,o("gift-low").value=w.colors[0],o("gift-high").value=w.colors[1],o("gift-colors").hidden=w.palette!=="custom";for(const[n,m,k]of[["gift-background","background",w.background],["gift-track","music",w.track],["gift-topper","shape",w.topper]]){const L=o(n);L.querySelector('option[value="custom"]').hidden=m==="shape"?!w.shape.length&&!A.shape?.length:!A[m],L.value=k}}let ms=w.shape;const it=()=>A.shape?.length?A.shape:ms;function xe(n){w=He({...w,...n,shape:it()}),At(),i.onSettings?.(w)}function vi(){b||C!==void 0||_==="awaiting-letter"||(Re=void 0,h.start(),C=performance.now()-ct-Us,ie("writing"))}function ot(n){const m=F==="cloud"&&n==="tree";F=n,m&&vi(),t.dataset.shape=n,x?.setState(n),f.inert=n==="tree",o("shape-heart").setAttribute("aria-pressed",String(n==="heart")),o("shape-burst").setAttribute("aria-pressed",String(n==="cloud"));const k=n==="cloud"?"gather":"burst";Pe(o("shape-burst"),k),Ct(),at(null)}function at(n){W!==n&&(W?.classList.remove("targeted"),W=n,W?.classList.add("targeted"))}const Tt=new Hs(at),Lt=new to({onPose(n){if(!p.open){if(d.open){n==="fist"&&d.close();return}n==="palm"&&F==="cloud"&&W?nt(Number(W.dataset.index)):n==="palm"?pe("cloud"):n==="fist"?pe("tree"):n==="peace"&&pe("heart")}},onOrbit(n,m){x?.orbitBy(n,m)},onScale(n){x?.scaleBy(n)},onLost(){Tt.reset(),at(null)}});function yi(n){if(n==="ready"){t.dataset.camera="ready",o("gesture-status").textContent=se("ready");return}Ee(),ze(n)}function Ee(){z?.stop(),z=void 0,t.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,Lt.lose()}function wi(){Ee(),ze(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=se("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",z=new Yi(o("gesture-video"),async()=>{const[n,m,k,L]=await Promise.all([s.url(s.offline?lt.worker:Hi),s.url(lt.loader),s.url(lt.wasm),s.url(lt.model)]);return{worker:n,settings:{loader:m,wasm:k,model:L}}},yi,(n,m)=>Lt.receive(n,m,F==="cloud",d.open)),z.start()}function bi(n,m){if(!z||!x)return;const k=Lt.frame(n,m),L=o("gesture-cursor");if(L.hidden=!k||F!=="cloud"||d.open,L.hidden){Tt.reset();return}const Q=k.x*x.width,J=k.y*x.height;L.style.transform=`translate(${Q}px, ${J}px)`;const ne=x.findOrb(Q,J);Tt.update(ne??null,n)}function Ct(){v.hidden=!a||t.dataset.card!=="hidden"||F!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(_)}function gs(n){t.dataset.card=n?"shown":"hidden",n&&_==="awaiting-letter"&&(C=performance.now()-ct,ie("letter-in")),Ct()}function ie(n){_!==n&&(_=n,t.dataset.phase=n,o("show-credit").hidden=n!=="credit"&&n!=="dissolve",o("skip-show").hidden=n==="complete"||n==="awaiting-letter",Ct(),n==="complete"&&(Re=void 0,h.finish(),o("letter-scroll").scrollTop=0))}function rt(){if(ze(),ot("tree"),b){Ue();return}C=performance.now(),x?.replay(C),Re=void 0,h.start(),ie("credit")}function Ue(){C=void 0,x?.skip(),ie("complete")}function vs(n){const m=Math.min(.05,(n-(et??n))/1e3);if(et=n,kt&&C!==void 0&&(C=n,x&&(x.showStart=n)),C!==void 0&&!document.hidden){const k=n-C;if(k<ft-200)ie("credit");else if(k<ft+100)ie("dissolve");else if(k<ct)ie("climb");else if(a&&t.dataset.card==="hidden"&&!["letter-in","writing"].includes(_))C=void 0,ie("awaiting-letter");else if(k<ct+Us)ie("letter-in");else{ie("writing"),Re??=n;const L=n-Re;h.setElapsed(L),L>=(h.total??2e3)&&Ue()}}bi(n,m),requestAnimationFrame(vs)}function pe(n){(C!==void 0||_==="awaiting-letter")&&Ue(),ot(n)}const Pt=n=>`${se("photo")} ${n+1}`;function nt(n){if(!R[n])return;V=n;const m=o("memory-image");m.src=R[n],m.alt=Pt(n),o("memory-counter").value=`${n+1} / ${R.length}`,o("memory-previous").hidden=o("memory-next").hidden=R.length<2,d.open||d.showModal()}async function ys(n){const m=++N,k=(await Promise.all(n.map(Q=>typeof Q=="object"?Q.url:s.url(Q)))).filter(Boolean);if(m!==N)return;R=k;const L=R.map((Q,J)=>{const ne=document.createElement("button");ne.type="button",ne.className="memory-orb",ne.dataset.index=J,ne.setAttribute("aria-label",Pt(J));const zt=new Image;return zt.src=Q,zt.alt="",ne.append(zt),ne.addEventListener("click",()=>nt(J)),ne});f.replaceChildren(...L),x?.setOrbs(L)}function xi(n,m,k={}){const L=w,Q=A;A={...A,...k},w=He(n),w.shape.length&&(ms=w.shape),L.language!==w.language&&ds(),(L.topper!==w.topper||w.topper==="custom"&&Q.shape!==A.shape)&&x?.setTopper(w.topper,it()),x?.setColors(w.colors),At(),tt(),(L.background!==w.background||Q.background!==A.background)&&xt(w.background),(L.track!==w.track||Q.music!==A.music)&&u.hasAttribute("src")&&st(w.track,!u.paused),m&&ys(m)}o("gift-palette").addEventListener("change",n=>{const m=n.target.value,k=Ye[m]??w.colors;xe({palette:m,colors:k}),x?.setColors(k)});for(const n of["gift-low","gift-high"])o(n).addEventListener("input",()=>{const m=[o("gift-low").value,o("gift-high").value];xe({colors:m,palette:"custom"}),x?.setColors(m)});o("gift-ink").addEventListener("change",n=>{Te[n.target.value]?xe({ink:Te[n.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",n=>xe({ink:n.target.value})),o("gift-background").addEventListener("change",n=>{xe({background:n.target.value}),xt(w.background)}),o("gift-track").addEventListener("change",n=>{xe({track:n.target.value}),st(w.track,!u.paused)}),o("gift-topper").addEventListener("change",n=>{xe({topper:n.target.value}),x?.setTopper(w.topper,it())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{g.hidden=!g.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!g.hidden))}),o("play-audio").addEventListener("click",()=>{ze(),u.paused?st(w.track,!0):u.pause()}),u.addEventListener("play",St),u.addEventListener("pause",St),u.addEventListener("error",()=>ze("muteError")),o("skip-show").addEventListener("click",Ue),o("replay-show").addEventListener("click",rt),o("shape-heart").addEventListener("click",()=>pe(F==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>pe(F==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>x?.resetView()),o("gesture-toggle").addEventListener("click",()=>z?Ee():p.showModal()),o("start-camera").addEventListener("click",()=>{p.close(),wi()}),o("stop-camera").addEventListener("click",Ee),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>p.close()),o("memory-close").addEventListener("click",()=>d.close()),o("memory-previous").addEventListener("click",()=>nt((V+R.length-1)%R.length)),o("memory-next").addEventListener("click",()=>nt((V+1)%R.length)),d.addEventListener("click",n=>{n.target===d&&d.close()}),d.addEventListener("keydown",n=>{n.key==="ArrowLeft"&&o("memory-previous").click(),n.key==="ArrowRight"&&o("memory-next").click()}),d.addEventListener("close",()=>at(null));const Qe=o("gift-world"),re=new Map;let Ge,Be,ws=-1/0;const bs=()=>{const[n,m]=[...re.values()];return Math.hypot(n.x-m.x,n.y-m.y)};Qe.addEventListener("pointerdown",n=>{z||n.button!==0||(Qe.setPointerCapture(n.pointerId),re.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t0:n.timeStamp}),Ge=re.size===2?bs():void 0)}),Qe.addEventListener("pointermove",n=>{if(!x||z)return;const m=re.get(n.pointerId);if(!m){x.pointer=(n.offsetX/l.clientWidth-.5)*2;return}const[k,L]=[n.clientX-m.x,n.clientY-m.y];if(m.x=n.clientX,m.y=n.clientY,re.size===2&&Ge){const Q=bs();x.zoomBy(-Math.log(Q/Ge)/85e-5),Ge=Q}else re.size===1&&(a?Math.abs(m.x-m.x0)>Math.abs(m.y-m.y0)&&x.orbitBy(k/l.clientWidth,0):x.orbitBy(k/l.clientWidth,L/l.clientHeight))});const Mi=n=>{const m=re.get(n.pointerId);if(!m||(re.delete(n.pointerId),Ge=void 0,n.type!=="pointerup"||n.pointerType!=="touch"||re.size))return;const k=Math.hypot(n.clientX-m.x0,n.clientY-m.y0);n.timeStamp-m.t0<280&&k<14&&(Be&&n.timeStamp-Be.t<340&&Math.hypot(n.clientX-Be.x,n.clientY-Be.y)<40?(Be=void 0,ws=n.timeStamp,pe(F==="cloud"?"tree":"cloud")):Be={t:n.timeStamp,x:n.clientX,y:n.clientY})};for(const n of["pointerup","pointercancel","lostpointercapture"])Qe.addEventListener(n,Mi);if(a){let n;v.addEventListener("click",()=>gs(!0)),t.addEventListener("touchstart",m=>{n=m.touches.length===1?{x:m.touches[0].clientX,y:m.touches[0].clientY,t:m.timeStamp}:void 0},{passive:!0}),t.addEventListener("touchend",m=>{const k=m.changedTouches[0];if(!n||!k||m.touches.length)return;const L=k.clientX-n.x,Q=k.clientY-n.y,J=m.timeStamp-n.t>900;n=void 0,!(J||Math.abs(Q)<56||Math.abs(Q)<Math.abs(L)*1.6)&&(["credit","dissolve","climb"].includes(_)||d.open||gs(Q<0))},{passive:!0})}l.addEventListener("wheel",n=>{!x||n.ctrlKey||n.target.closest(".gift-dock")||(n.preventDefault(),x.zoomBy(n.deltaY*(n.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",n=>{n.timeStamp-ws<800||!z&&!n.target.closest("button, .gift-dock")&&pe(F==="cloud"?"tree":"cloud")}),Qe.addEventListener("contextmenu",n=>{z||(n.preventDefault(),pe(F==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Ee);function xs(n){t.dataset.view=n?"preview":"studio",o("leave-preview").hidden=!n,n?fs():(Ue(),Ee(),ot("tree"),u.pause())}o("leave-preview")?.addEventListener("click",()=>xs(!1)),ds(),At(),tt(),ot("tree"),xt(w.background),ys(w.photos),r||fs();const ki=Vi(s).then(()=>tt());return requestAnimationFrame(vs),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{const n=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0;x=new ii(l,Qe,{...i.performance,phone:a,materialPreset:n}),x.setTopper(w.topper,it()),x.setColors(w.colors,!0),x.setBackground(w.background),x.setState(F),x.setOrbs([...f.children]),C!==void 0&&x.replay(C),i.profile&&i.profile(x)}catch(n){console.warn(n),o("stage-error").hidden=!1}})),{preview:xs,setData:xi,setMedians(n){I=n,tt()},fontsReady:ki,get data(){return w}}}const la="everlight-card",li="photos",Je="media";let Ut;function ca(){return Ut??=new Promise((t,e)=>{const s=indexedDB.open(la,2);s.onupgradeneeded=i=>{i.oldVersion<1&&s.result.createObjectStore(li,{keyPath:"id"}),i.oldVersion<2&&s.result.createObjectStore(Je)},s.onsuccess=()=>t(s.result),s.onerror=()=>e(s.error)}).catch(t=>{throw Ut=null,t}),Ut}async function ye(t,e,s=li){const i=await ca();return new Promise((r,a)=>{const o=i.transaction(s,t),l=e(o.objectStore(s));o.oncomplete=()=>r(l?.result),o.onabort=()=>a(o.error)})}function ua(){return ye("readonly",t=>t.getAll())}function ha(t){return ye("readwrite",e=>t.forEach(s=>e.put(s)))}function da(t){return ye("readwrite",e=>e.delete(t))}function pa(){return ye("readwrite",t=>t.clear())}function fa(){return ye("readonly",t=>t.get("background"),Je)}function ma(t){return ye("readwrite",e=>e.put(t,"background"),Je)}function ga(){return ye("readonly",t=>t.get("music"),Je)}function va(t){return ye("readwrite",e=>e.put(t,"music"),Je)}async function ci(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const s=await createImageBitmap(t),i=Math.min(1,e/Math.max(s.width,s.height)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(s.width*i)),r.height=Math.max(1,Math.round(s.height*i)),r.getContext("2d").drawImage(s,0,0,r.width,r.height),s.close();const a=await new Promise(o=>r.toBlob(o,"image/webp",.87));if(!a)throw new Error("Photo encoding failed");return a}async function ya(t,e){const s=await ci(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),r=>r.toString(16)).join("-"),name:t.name,order:e,blob:s}}const wa=document.getElementById("app"),ui="everlight-letter",ba=new URL("/everlight/",document.baseURI),rs={url:t=>new URL(t,ba).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},xa={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function Ma(){try{return JSON.parse(localStorage.getItem(ui))??{}}catch{return{}}}let me=Ma(),te=me.language==="zh"?"zh":"en",D=He({...me,colors:me.colors??Ye.rose,background:me.background||"night"}),ge=[],U={shape:D.shape},ns=!1,H=!1,oe=!1,G="",hi,Gt;const We=t=>xa[t]?.[te==="zh"?1:0]??"",wt=na(wa,D,rs,{creator:!0,onSettings(t){D=t,cs(),di()},...ka()});function ka(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:s=>{window.__everlightScene=s}}}const Gs=(t,e,s)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${s}</label>`,Ot=(t,e,s=t)=>`<button class="studio-quiet" type="button" id="${t}">${j(e)}<span data-studio="${s}"></span></button>`,bt=document.getElementById("studio-slot");bt.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${Gs("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${Gs("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(Te).map(([t,e])=>`<button type="button" class="ink-swatch" data-ink="${e}" style="--swatch:${e}"><span data-studio="${t}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${j(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${Ot("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${Ot("add-background","moon","background")}
        ${Ot("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    </div>
    <div class="studio-footer">
      <div class="studio-actions">
        <button type="button" class="studio-quiet" id="studio-preview">${j("play")}<span data-studio="preview"></span></button>
        <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${j("arrow")}</button>
      </div>
      <p class="studio-status" id="studio-status" role="status" hidden></p>
      <p class="studio-privacy">${j("lock")}<span data-studio="privacy"></span></p>
    </div>
  </form>`;const S=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])S(t).value=typeof me[e]=="string"?me[e]:"";let Ke=yt.templates.find(({id:t,[te]:e})=>t===me.template&&e===S("message").value)?.id;function ls(){return He({...D,language:te,to:S("recipient").value,message:S("message").value,signature:S("signature").value,shape:U.shape})}function di(){try{const t=ls();localStorage.setItem(ui,JSON.stringify({language:te,to:S("recipient").value,message:S("message").value,signature:S("signature").value,template:Ke,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track,ink:t.ink}))}catch{}}function ve(){S("export-gift").disabled=!ns||H||oe,S("studio-preview").disabled=H||oe,S("studio-status").hidden=!G&&!oe,S("studio-status").textContent=We(oe?"working":G),S("add-background").classList.toggle("attached",!!U.backgroundBlob),S("add-music").classList.toggle("attached",!!U.musicBlob)}function Sa(){bt.querySelectorAll("[data-ink]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.ink===D.ink))),S("studio-ink").value=D.ink}function cs(){Sa(),bt.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===D.topper))})}function pi(){bt.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=We(e.dataset.studio)});const t=S("blessing-template");t.setAttribute("aria-label",We("template")),t.replaceChildren(new Option(We("template"),""),...yt.templates.map(e=>new Option(e.label[te],e.id))),t.value=Ke||"",S("studio-language").textContent=te==="zh"?"English":"中文",document.title=te==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",ve(),cs()}function we(t=!1){D=ls(),di(),wt.setData(D,t?ge:void 0,{background:U.background,music:U.music,shape:U.shape}),cs()}function Aa(){const t=S("studio-photos"),e=ge.map((s,i)=>{const r=document.createElement("div"),a=new Image;a.src=s.url,a.alt="";const o=document.createElement("button");return o.type="button",o.dataset.removePhoto=s.id,o.innerHTML=j("close"),o.setAttribute("aria-label",`${We("remove")} ${i+1}`),r.append(a,o),r});t.replaceChildren(...e),S("clear-photos").hidden=!ge.length}function us(){return Gt??=rs.blob(qi).then(oa).then(t=>(hi=t,wt.setMedians(t),t)).catch(t=>{throw Gt=void 0,t}),Gt}function gt(t,e){U[t]&&URL.revokeObjectURL(U[t]),U[t]=e?URL.createObjectURL(e):void 0,U[`${t}Blob`]=e}function $e(){we(!0),Aa(),ve()}const hs=Promise.allSettled([ua(),fa(),ga()]).then(([t,e,s])=>{if(t.status==="fulfilled"?ge=t.value.sort((i,r)=>i.order-r.order).map(i=>({...i,url:URL.createObjectURL(i.blob)})):G="storage",e.status==="fulfilled"&&e.value){if(gt("background",e.value),D.background==="night"&&!me.background)try{localStorage.getItem("everlight-background")==="custom"&&(D.background="custom")}catch{}}else D.background==="custom"&&(D.background="night");s.status==="fulfilled"&&s.value?.blob?(gt("music",s.value.blob),U.musicExtension=s.value.extension):D.track==="custom"&&(D.track="track1"),ns=!0,$e()});async function fi(t){if(!(!t.length||H||oe)){H=!0,G="",ve();try{await hs;const e=[];for(const[s,i]of Array.from(t).entries())try{e.push(await ya(i,Date.now()+s))}catch{G="badImage"}try{await ha(e)}catch{G="storage"}ge.push(...e.map(s=>({...s,url:URL.createObjectURL(s.blob)})))}finally{H=!1,$e()}}}async function mi(t){if(!(H||oe)){H=!0,ve();try{await hs,t?await da(t):await pa(),ge=ge.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{G="storage"}finally{H=!1,$e()}}}for(const t of["recipient","message","signature"])S(t).addEventListener("input",()=>{t==="message"&&(Ke=void 0,S("blessing-template").value=""),we()});S("studio-language").addEventListener("click",()=>{te=te==="en"?"zh":"en";const t=yt.templates.find(({id:e})=>e===Ke);t&&(S("message").value=t[te]),pi(),$e()});S("blessing-template").addEventListener("change",t=>{const e=yt.templates.find(({id:s})=>s===t.target.value);e&&(Ke=e.id,S("message").value=e[te],we())});S("studio-inks").addEventListener("click",t=>{const e=t.target.closest("[data-ink]")?.dataset.ink;e&&(D.ink=e,we())});S("studio-ink").addEventListener("input",t=>{D.ink=t.target.value,we()});S("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?S("shape-file").click():(D.topper=e,we()))});S("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){H=!0,ve();try{U.shape=await To(e),D.topper="custom",G=""}catch{G="badShape"}finally{H=!1,$e()}}});S("add-photos").addEventListener("click",()=>S("photo-input").click());S("photo-input").addEventListener("change",t=>{fi(Array.from(t.target.files)),t.target.value=""});S("add-photos").addEventListener("dragover",t=>t.preventDefault());S("add-photos").addEventListener("drop",t=>{t.preventDefault(),fi(t.dataTransfer.files)});S("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&mi(e.dataset.removePhoto)});S("clear-photos").addEventListener("click",()=>mi());for(const t of["background","music"])S(`add-${t}`).addEventListener("click",()=>S(`custom-${t}`).click()),S(`custom-${t}`).addEventListener("change",async e=>{const[s]=e.target.files;if(e.target.value="",!(!s||H||oe)){H=!0,ve(),G="";try{if(await hs,t==="background"){const i=await ci(s,1920);gt(t,i),D.background="custom",await ma(i).catch(()=>{G="storage"})}else{const{audioExtension:i}=await Kt(async()=>{const{audioExtension:a}=await import("./export-folder-BFBvcq1q.js");return{audioExtension:a}},__vite__mapDeps([0,1,2])),r=i(s);if(!r)throw new Error("Unsupported audio");gt(t,s),U.musicExtension=r,D.track="custom",await va({blob:s,extension:r}).catch(()=>{G="storage"})}}catch{G=t==="music"?"badAudio":"badImage"}finally{H=!1,$e()}}});S("studio-preview").addEventListener("click",()=>{we(),us().catch(()=>{}),wt.preview(!0)});S("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!(H||oe||!ns)){G="",oe=!0,ve();try{const e=ls(),s=[...ge],i={background:e.background==="custom"?U.backgroundBlob:void 0,music:e.track==="custom"?U.musicBlob:void 0,musicExtension:U.musicExtension},[{exportFolder:r},a,o]=await Promise.all([Kt(()=>import("./export-folder-BFBvcq1q.js"),__vite__mapDeps([0,1,2])),us(),jo(e).catch(l=>{console.warn("Could not capture poster artwork.",l)})]);await r(e,s,i,a,rs,o),G="done"}catch(e){console.error(e),G="exportError"}finally{oe=!1,ve()}}});pi();we();hi||us().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&wt.preview(!0);export{Ca as a,ts as b,Wi as c,ji as f,He as g,Ni as l,Pa as s,es as t,lt as v};
