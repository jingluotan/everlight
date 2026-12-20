const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-DJ9LlwD9.js","assets/three-renderer-VbrCwNW4.js","assets/three-core-DkZxr6U8.js"])))=>i.map(i=>d[i]);
import{S as Qs,P as _s,W as Bs}from"./three-renderer-VbrCwNW4.js";import{i as fe,az as R,cg as Xe,ay as ae,V as _,bJ as Ce,ch as $e,ci as Fs,C as Be,cj as ei,ck as ti,cl as Wt,D as Vi,cm as $s,cn as Ye,co as Vt,cp as Rs,cq as Ds,cr as Is,cs as Ni,o as Fe,ct as Nt,cu as Ai,cv as ii,aN as Xi,cw as Us,cx as wt,cy as Gs,c4 as Yi,d as Os,aC as Hs,m as Ze,al as Ti,H as js,T as je,a as qs,X as Zi,B as Ws,P as Vs}from"./three-core-DkZxr6U8.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function i(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=i(a);fetch(a.href,r)}})();const Ns="modulepreload",Xs=function(t){return"/everlight/"+t},Li={},si=function(e,i,s){let a=Promise.resolve();if(i&&i.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");a=c(i.map(h=>{if(h=Xs(h),h in Li)return;Li[h]=!0;const d=h.endsWith(".css"),p=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${p}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":Ns,d||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),d)return new Promise((u,g)=>{f.addEventListener("load",u),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return a.then(o=>{for(const l of o||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})},Ys=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],bt={templates:Ys},Zs={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Ks="fonts/hanzi-medians.bin",ht={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Js="vision/hand-worker.mjs",Fa=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function eo(t){return Promise.allSettled(Object.entries(Zs).map(async([e,i])=>{const s=await t.url(i);if(!s)return;const a=new FontFace(e,`url("${s}")`);document.fonts.add(await a.load())}))}const oi={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},Ke={rose:["#b86e7a","#f4c4cf"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Ee={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},ai={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},to={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function pt(t,e){return to[e]?.[t==="zh"?1:0]??""}function io(t){const e=t.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${t.to||pt(e,"friend")},`},{role:"message",text:t.message||pt(e,"blessing")},{role:"from",text:t.signature||pt(e,"signature")}]}const Bt=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",Ft=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),so=["star","heart","snowflake","custom"];function We(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(a=>Array.isArray(a)&&a.length===2&&a.every(r=>Number.isFinite(r)&&Math.abs(r)<=1)):[],i=so.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"star",s=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(a=>/^#[0-9a-f]{6}$/i.test(a))?[...t.colors]:Ke.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:Bt(t.to,64),message:Bt(t.message,600),signature:Bt(t.signature,64),topper:i,shape:e,colors:s,palette:Ft(Ke,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:Ft(ai,t.background)||t.background==="custom"?t.background:"night",track:Ft(oi,t.track)||t.track==="custom"?t.track:"track1",ink:typeof t.ink=="string"&&/^#[0-9a-f]{6}$/i.test(t.ink)?t.ink.toLowerCase():Ee.gold,photos:Array.isArray(t.photos)?t.photos.filter(a=>/^photo-\d+$/u.test(a)):[]}}function Ei(t){t?.getTracks().forEach(e=>e.stop())}class oo{constructor(e,i,s,a){this.video=e,this.resolveSource=i,this.onState=s,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const s=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return Ei(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:i})=>{this.worker!==e||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await si(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const i=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(e,i)}queueFrame(){const e=i=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=s&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,e);this.deliver(s,e)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,e))}async sendFrame(e,i){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:s,time:i},[s]),s=void 0}catch{this.worker===e&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Ei(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const ao=300,de=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function Ci(t,e,i){const s=e.x-t.x,a=e.y-t.y,r=(e.z??0)-(t.z??0),o=i.x-e.x,l=i.y-e.y,c=(i.z??0)-(e.z??0),h=Math.hypot(s,a,r)*Math.hypot(o,l,c);return h?(s*o+a*l+r*c)/h:-1}function ro(t){if(!t||t.length!==21)return null;const e=t[0],i=de(t[5],t[17]),s=de(e,t[9]);if(s<.025)return null;const[a,r,o,l]=[5,9,13,17].map(h=>{const[d,p,f,u]=t.slice(h,h+4);return Ci(d,p,u)>.54&&Ci(p,f,u)>.36&&de(e,u)>de(e,p)+s*.12}),c=de(t[8],t[12])>i*.29;return a&&r&&o&&l?"palm":a&&r&&!o&&!l&&c?"peace":a&&!r&&!o&&!l?"point":!a&&!r&&!o&&!l&&[8,12,16,20].every(h=>de(t[h],t[9])<s*.9)?"fist":null}class Ki{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=ao&&(this.sent=!0,this.trigger(e))}}const zi=200,no=.035,lo=t=>Math.max(0,Math.min(1,t));function Pi(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,s)=>i+t[s].x,0)/e.length,y:e.reduce((i,s)=>i+t[s].y,0)/e.length}}class co{constructor({onPose:e,onOrbit:i,onScale:s,onLost:a}){this.hold=new Ki(e),this.onOrbit=i,this.onScale=s,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,s,a){this.lastSample!==null&&i-this.lastSample>zi&&this.lose();const r=e.filter(p=>p.length===21),o=Math.min(r.length,2);if(this.lastSample=i,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=i,o||this.onLost()),!o||i-this.topologySince<65)return;const l=Pi(r[0]);if(o===2){const p=Math.max(.1,de(l,Pi(r[1])));!a&&this.span&&Math.abs(Math.log(p/this.span))>.025&&(this.onScale(p/this.span),this.span=p),this.span??=p;return}const c=ro(r[0]),h=s&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=l,this.center??=l,de(l,this.anchor)>no){const p=i<this.movingUntil?this.center:this.anchor;!h&&!a&&this.onOrbit(l.x-p.x,l.y-p.y),this.anchor=l,this.movingUntil=i+110}else i<this.movingUntil&&de(l,this.center)>.009&&(!h&&!a&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=i+110);this.center=l;const d=i>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(d?c:null,i),this.hold.sent&&(this.firedPose=c),h){const p=r[0][8],f=u=>lo((u-.12)/.76);this.pointTarget={x:f(1-p.x),y:f(p.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>zi&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}function Ji(t,e=!1){const i=t[0].index!==null,s=new Set(Object.keys(t[0].attributes)),a=new Set(Object.keys(t[0].morphAttributes)),r={},o={},l=t[0].morphTargetsRelative,c=new fe;let h=0;for(let d=0;d<t.length;++d){const p=t[d];let f=0;if(i!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in p.attributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in p.morphAttributes){if(!a.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(p.morphAttributes[u])}if(e){let u;if(i)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,u,d),h+=u}}if(i){let d=0;const p=[];for(let f=0;f<t.length;++f){const u=t[f].index;for(let g=0;g<u.count;++g)p.push(u.getX(g)+d);d+=t[f].attributes.position.count}c.setIndex(p)}for(const d in r){const p=Qi(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,p)}for(const d in o){const p=o[d][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let f=0;f<p;++f){const u=[];for(let v=0;v<o[d].length;++v)u.push(o[d][v][f]);const g=Qi(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function Qi(t){let e,i,s,a=-1,r=0;for(let h=0;h<t.length;++h){const d=t[h];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=d.itemSize),i!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=d.normalized),s!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=d.gpuType),a!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*i}const o=new e(r),l=new R(o,i,s);let c=0;for(let h=0;h<t.length;++h){const d=t[h];if(d.isInterleavedBufferAttribute){const p=c/i;for(let f=0,u=d.count;f<u;f++)for(let g=0;g<i;g++){const v=d.getComponent(f,g);l.setComponent(f+p,g,v)}}else o.set(d.array,c);c+=d.count*i}return a!==void 0&&(l.gpuType=a),l}function ft(t,e,i=new Float32Array(t.length)){const s=new fe;s.setAttribute("position",new R(i,3).setUsage(Xe)),s.setAttribute("style",new R(t,3)),s.setAttribute("hue",new R(e,3)),s.setAttribute("visibility",new R(new Float32Array(t.length/3).fill(1),1).setUsage(Xe));const a=new ae({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ce,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new _(1,1,1)},uFloor:{value:.18}},vertexShader:`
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
      }`}),r=new $e(s,a);return r.frustumCulled=!1,r.renderOrder=2,r}const Je=9;function uo(t){const e=t/(Je-1),i=2.56*(1-t/Je)**1.04+.12;return{attach:-2.12+5.16*e**.96,reach:i,droop:.34+.14*i,branches:15-t}}function es(t,e,i){const{attach:s,reach:a,droop:r}=uo(t),o=Math.max(0,(e-.78)/.22),l=a*e*(1+.05*o*o),c=s+a*.13*e-(r+a*.13)*e**2.4;return[Math.cos(i)*l,c,Math.sin(i)*l]}const ts=`
  const float TIERS = ${Je}.;
  vec3 tierShape(float i) {
    float t = i / (TIERS - 1.);
    float reach = 2.56 * pow(1. - i / TIERS, 1.04) + .12;
    return vec3(-2.12 + 5.16 * pow(t, .96), reach, .34 + .14 * reach);
  }
  // Returns radius and height of point u along a bough of tier i.
  vec2 bough(float i, float u) {
    vec3 s = tierShape(i);
    float curl = max(0., (u - .78) / .22);
    return vec2(s.y * u * (1. + .05 * curl * curl), s.x + s.y * .13 * u - (s.z + s.y * .13) * pow(u, 2.4));
  }`,ho="iceCrystal",_i={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function is(t,{phone:e=!1,core:i=null,rim:s="#cfe6ff"}={}){const a={...t.glass};e&&Object.assign(a,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:.34});const r=new Fs({...a,flatShading:!0,depthWrite:!1}),o=new Be(s),l=new Be(t.spark.color).multiplyScalar(i?t.spark.intensity:0);return r.onBeforeCompile=c=>{c.uniforms.uRim={value:o},c.uniforms.uCore={value:l},c.uniforms.uCoreY={value:i??0},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),c.fragmentShader=c.fragmentShader.replace("#include <transmission_fragment>",Qs.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),e&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},r.customProgramCacheKey=()=>`crystal-${e}-${!!i}`,r}const ri=Math.PI*2,{lerp:Oe,smoothstep:$t}=ii,mt=.224,po=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],Se=[7,6,6,5,5,4,3,2,1].flatMap((t,e)=>Array.from({length:t},(i,s)=>{const a=(s+.5+.3*Math.sin(e*2.1+s))*ri/t+e*1.31+.4,[r,o,l]=es(e,.8+.08*(s%2),a),c=(.56+.07*((s+e*2)%4))*(1-e*.035);return{height:(o+3.4)/6.6,angle:a,size:c,radius:Math.hypot(r,l)+.02,y:o,kind:(s+e)%4,color:(s+e*2)%3}}));function Bi(t,e,i){for(let s=0;s<10;s++){const a=(s%2?.056:.113)*e,r=s*ri/10*(i?-1:1)+Math.PI/2;s===0?t.moveTo(Math.cos(r)*a,Math.sin(r)*a):t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}return t.closePath(),t}function ss(t=!1){const e=Bi(new Rs,t?1.12:.92);return t&&e.holes.push(Bi(new Ds,.86,!0)),new Is(e,{depth:t?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:t?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function fo(){const t=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Ni(t.map(([e,i])=>new Fe(e,i)),20)}function mo(t){const e=new Nt(.024,.028,.027,9).translate(0,.106,0),i=new Nt(.0038,.0038,mt-.113,5).translate(0,(mt+.113)/2,0),s=new Ai(.02,.0036,5,12).translate(0,.136,0),a=[e,i,s];t===2&&a.push(ss(!0)),t===3&&a.push(new Ai(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new Ye(.023,10,7).translate(0,-.093,0));const r=a.map(l=>l.index?l.toNonIndexed():l),o=Ji(r);for(const l of new Set([...a,...r]))l.dispose();return o}class go extends ei{constructor(e,i=!1){super(),this.pose=new ti,this.anchors=new Float32Array(Se.length*3),this.flares=ft(Float32Array.from(Se.flatMap(({size:l},c)=>[c*1.873,62*l+18,.9+c%9*.17])),Float32Array.from(Se.flatMap(({color:l})=>po[l])));const s=new Wt({color:e.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),a=is({...e,glass:{...e.glass,thickness:.13,envMapIntensity:1.5}},{phone:i}),r=new Wt({...e.ribbon,color:e.ornament.rim,side:Vi}),o=[new $s(.106,1),new Ye(.098,18,14),ss(),fo()];this.batches=o.map((l,c)=>{const h=Se.flatMap((f,u)=>f.kind===c?[u]:[]),d=new Vt(l,c===1?s:a,h.length),p=new Vt(mo(c),r,h.length);return d.frustumCulled=!1,p.frustumCulled=!1,d.instanceMatrix.setUsage(Xe),p.instanceMatrix.setUsage(Xe),c!==1&&h.forEach((f,u)=>d.setColorAt(u,new Be(e.ornament.crystal[Se[f].color]))),this.add(d,p),{indices:h,mesh:d,trim:p}}),this.flares.material.depthTest=!1,this.flares.material.uniforms.uFloor.value=.42,this.add(this.flares)}update(e,i,s,a,r){const o=$t(a.z,.012,.988),l=$t(a.x,.012,.988);if(this.visible=r>.11&&l>0||o>0,!this.visible)return;this.flares.material.uniforms.uTime.value=e,this.flares.material.uniforms.uAlpha.value=1;const c=this.flares.geometry.attributes.position,h=this.flares.geometry.attributes.visibility,{spin:d,sin:p,cos:f,radiusX:u,radiusZ:g}=s;for(const{indices:v,mesh:b,trim:w}of this.batches)v.forEach((x,T)=>{const{angle:C,radius:z,y,height:S,size:O}=Se[x],M=C+i,E=d+x*ri/Se.length+.75,P=x%2?.88:1.02,F=Math.sin(E)*u*P,Q=Math.cos(E)*g*P,D=.36+Math.sin(x*2.4)*1.25+Math.sin(e*.76+x)*.12,W=Math.sin(e*(1.17+x%5*.11)+x*1.873)*Oe(.17,.38,o),j=Math.max($t(r,S+.075,S+.2)*l,o),I=O*j;this.pose.position.set(Oe(Math.cos(M)*z,F*f+Q*p,o),Oe(y,D,o)+Math.sin(Math.PI*o)*.28,Oe(Math.sin(M)*z,Q*f-F*p,o)),this.pose.position.toArray(this.anchors,x*3);const te=-M+.42+o*e*.24,V=Math.sin(W)*mt*I;this.pose.position.x+=Math.cos(te)*V,this.pose.position.y-=Math.cos(W)*mt*I,this.pose.position.z-=Math.sin(te)*V,this.pose.rotation.set(0,te,W,"YXZ"),this.pose.scale.setScalar(I),this.pose.updateMatrix(),b.setMatrixAt(T,this.pose.matrix),w.setMatrixAt(T,this.pose.matrix),c.setXYZ(x,this.pose.position.x+p*.125*I,this.pose.position.y+.013,this.pose.position.z+f*.125*I),h.setX(x,j*Oe(1,.59+.41*(1+Math.cos(E))/2,o))}),b.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=!0;c.needsUpdate=h.needsUpdate=!0}}const vo=1e6,Ae=1e3,yo=new Xi(2,2),Rt=new Us,wo=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Fi=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${ts}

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
  float firLevel(uint id) { return min(TIERS - 1., floor(TIERS * (1. - pow(random(id + 11u), .6)))); }
  uint firBranch(uint id) {
    float level = firLevel(id);
    return uint(level * 37. + floor(random(id + 23u) * (15. - level)));
  }
  // Every bough is a feathery frond: a curved spine with needle sprays on both sides that taper to the tip.
  // Each spray has its own place, length and angle, so no regular pattern repeats from bough to bough.
  // Returns (position along the bough, distance out along the spray, side, spray variation).
  vec4 firFrond(uint id) {
    float stem = pow(random(id + 53101u), .7);
    if (random(id + 61u) < .1) return vec4(stem, 0., 1., .5);
    float k = floor(stem * 18.);
    uint spray = firBranch(id) * 31u + uint(k);
    float variation = random(spray + 5u);
    stem = clamp((k + .5) / 18. + (random(spray + 9u) - .5) * .045 + (random(id + 73u) - .5) * .02, 0., 1.);
    float t = pow(random(id + 71u), .8);
    float side = random(id + 67u) < .5 ? -1. : 1.;
    // Sprays shorten towards the tip so every bough tapers.
    float sprayLength = (.1 + .2 * variation) * (1.15 - .55 * stem);
    return vec4(min(1.04, stem + t * sprayLength), t, side, variation);
  }
  // Brightness comes from the needle tips and the spine ends, with a soft random falloff into the interior.
  float firEdge(uint id, vec3 noise) {
    if (noise.x > .72) return 0.;
    vec4 f = firFrond(id);
    float tip = f.y * f.y * smoothstep(.2, .85, f.x);
    float end = smoothstep(.86, 1.04, f.x) * .8;
    return max(tip, end) * (.45 + .55 * random(id + 991u));
  }
  vec4 target(uint id, vec3 noise) {
    float kind = noise.x;
    float lane = float(id % 5u);
    float level = firLevel(id);
    float count = 15. - level;
    uint branch = firBranch(id);
    float limb = float(branch) - level * 37.;
    float jitter = random(branch + 400u) * .45;
    // Each bough has its own reach, droop and spread, so tier edges break into drooping tips.
    float reach = .80 + .32 * random(branch + 900u);
    float sag = .55 + .3 * random(branch + 1300u);
    float fan = .38 + .22 * random(branch + 1700u);
    float angle = (limb + jitter) / count * TAU + level * 1.31;
    float y, r, contrast;
    vec3 whorl = tierShape(level);
    if (kind <= .72) {
      vec4 f = firFrond(id);
      float u = f.x;
      vec2 p = bough(level, u);
      // The spine curves sideways a little; sprays fan out at their own angle.
      float curve = (random(branch + 2100u) - .5) * .5;
      angle += f.z * f.y * TAU / count * fan * (.6 + .8 * f.w) * pow(u, .6) + curve * u * u;
      r = p.x * reach * (1. + (random(id + 79u) - .5) * .04);
      y = whorl.x + (p.y - whorl.x) * sag - f.y * f.y * (.1 + .12 * f.w) * whorl.y + (random(id + 8443u) - .5) * .05;
      y = max(y, -3.36 + random(id + 8449u) * .06);
      contrast = .95 + 1.2 * pow(firEdge(id, noise), 1.3);
    } else {
      // A dense glittering body fills each tier under its boughs, so the fir reads as a full volume.
      float u = pow(random(id + 53101u), .7);
      vec2 p = bough(level, u);
      angle += (random(id + 67u) - .5) * TAU / count;
      r = p.x * reach * pow(random(id + 79u), .35) * .96;
      y = max(-3.34, p.y * .5 + (whorl.x - whorl.z * u * 1.1) * .5 - random(id + 8443u) * .22 * whorl.y);
      // Near the trunk the body rises towards the tier above, so the tiers overlap into one silhouette.
      y += (1. - u) * (1. - u) * random(id + 8461u) * .45;
      contrast = .55 + .3 * u;
    }
    float h = clamp((y + 3.4) / 6.6, 0., 1.);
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
    float orbit = (.8 + 7.2 * spread) * blast * mix(1., uWide, smoothstep(.3, 1., spread));
    float height = (random(id + 13221u) - .5) * 11. * (1.08 - .38 * spread * spread);
    vec3 cloud = vec3(cos(swirl) * orbit, height * (1. + (blast - 1.) * .6), sin(swirl) * orbit);
    cloud += vec3(sin(uTime*.56 + a*11.), cos(uTime*.72 + a*3.), sin(uTime*.62 + a*4.)) * .17;
    return vec4(tree * uWeights.x + heart * uWeights.y + cloud * uWeights.z,
      mix(1., appeared * contrast, uWeights.x));
  }`;function Dt(t,e,i=!1){const s=new wt,a=new ae({glslVersion:Yi,uniforms:e,vertexShader:wo,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?Ce:Hs,transparent:i}),r=new Ze(yo,a);return r.frustumCulled=!1,s.add(r),s}function It(t,e,i){return new Os(t,e,{depthBuffer:!1,...i})}class bo{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new _(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uLow:{value:new _(.69,.11,.34)},uHigh:{value:new _(1,.73,.4)},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>It(Ae,Ae,{type:js,minFilter:Ti,magFilter:Ti})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=Dt(`${Fi}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${Ae} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new wt,this.glowScene.add(this.glow),this.glowBuffer=It(1,1),this.blurBuffer=It(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Fe}},this.spread=Dt(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Fe}},this.composite=Dt(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength * 1.55 / (1. + .30 * strength))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(e){const i=new Gs;i.setAttribute("position",new R(new Float32Array(3),3)),i.instanceCount=0;const s={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},a=new ae({uniforms:s,glslVersion:Yi,transparent:!0,blending:Ce,depthTest:!e,depthWrite:!1,vertexShader:`${Fi}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr, uRim;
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${Ae}, index / ${Ae}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          float edge = firEdge(id, noise) * uWeights.x;
          // Phones (uRim < 1) and sparse fields draw fewer, larger points; damp the rims there so they never fuse into white blobs.
          float calm = uRim / max(1., density * density);
          bool rim = uWeights.x > .5 ? edge > .3 : noise.x < .37;
          bool jewel = random(id + 777u) < .012;
          float sparkling = pow(.54 + .46 * sin(uTime * (1.8 + noise.z * 4.) + noise.x * 91.), 4.);
          float size = jewel ? (2.2 + 2.6 * sparkling) : 1.25 + (.7 * edge + (rim ? .3 : 0.)) * calm + noise.z * .6;
          float opacity = (jewel ? 1. : .62 + .38 * edge) * (.68 + .55 * sparkling);
          if (uGlow) {
            size = (jewel ? 28. : 7. + 9. * edge * calm) * uGlowDpr;
            opacity = (jewel ? .4 : .1 + .26 * edge * calm) * max(.19, density);
          } else {
            size *= uDpr * max(.61, density);
            opacity *= max(.38 + .12 * uWeights.x, density);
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
          // Three stops: a deep core, the mid colour on the boughs and a near-white rim on every drooping tip,
          // with the rims about twice as bright as the core.
          vec3 rimColor = mix(uHigh, vec3(1.), .3);
          vec3 fir = mix(uLow, uHigh, clamp(.32 + 1.1 * edge + .35 * noise.z, 0., 1.));
          fir = mix(fir, rimColor, smoothstep(.6, 1., edge));
          fir *= 1.2 + 1.5 * edge * calm;
          // Additive stacking washes colour out, so lift saturation; the bloom carries the pure palette.
          fir = max(vec3(0.), mix(vec3(dot(fir, vec3(.3333))), fir, 1.7));
          // Warm palettes (rose, gold) lean towards rose-gold like the design; cool ones stay as set.
          float warm = clamp((uLow.r - uLow.b) * 3., 0., 1.);
          fir *= mix(vec3(1.), vec3(1.07, .95, .86), warm);
          if (uGlow) fir = mix(uLow, uHigh, .35 + .4 * edge) * 1.3 * mix(vec3(1.), vec3(1.1, .9, .8), warm);
          color = mix(color, fir, uWeights.x);
          if (jewel) color = mix(color, vec3(1., .93, .78), .64);
          else if (!uGlow) opacity *= 1. + uWeights.x * .13;
          light = vec4(color, opacity * p.w);
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),r=new $e(i,a);return r.frustumCulled=!1,r}resize(e,i,s,a){this.uniforms.uDpr.value=s,this.glow.material.uniforms.uGlowDpr.value=a*s,this.glowBuffer.setSize(Math.ceil(e*s*a),Math.ceil(i*s*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,s,a,r){const o=this.renderer;if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,Ae,Math.ceil(s/Ae)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(l),o.render(this.simulation,Rt),this.uniforms.uPositions.value=l.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(a),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,i),o.setRenderTarget(this.blurBuffer),o.render(this.spread,Rt),o.setRenderTarget(null),o.render(e,i),o.autoClear=!1,o.render(this.composite,Rt),o.autoClear=!0}}const He=new _;function N(t,e,i,s,a,r){const o=2*Math.PI*a/4,l=Math.max(r-2*a,0),c=Math.PI/4;He.copy(e),He[s]=0,He.normalize();const h=.5*o/(o+l),d=1-He.angleTo(t)/c;return Math.sign(He[i])===1?d*h:l/(o+l)+h+h*(1-d)}class ni extends je{constructor(e=1,i=1,s=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(e/2,i/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:s,segments:a,radius:r},o===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new _,h=new _,d=new _(e,i,s).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=p.length/6,v=new _,b=.5/o;for(let w=0,x=0;w<p.length;w+=3,x+=2)switch(c.fromArray(p,w),h.copy(c),h.x-=Math.sign(h.x)*b,h.y-=Math.sign(h.y)*b,h.z-=Math.sign(h.z)*b,h.normalize(),p[w+0]=d.x*Math.sign(c.x)+h.x*r,p[w+1]=d.y*Math.sign(c.y)+h.y*r,p[w+2]=d.z*Math.sign(c.z)+h.z*r,f[w+0]=h.x,f[w+1]=h.y,f[w+2]=h.z,Math.floor(w/g)){case 0:v.set(1,0,0),u[x+0]=N(v,h,"z","y",r,s),u[x+1]=1-N(v,h,"y","z",r,i);break;case 1:v.set(-1,0,0),u[x+0]=1-N(v,h,"z","y",r,s),u[x+1]=1-N(v,h,"y","z",r,i);break;case 2:v.set(0,1,0),u[x+0]=1-N(v,h,"x","z",r,e),u[x+1]=N(v,h,"z","x",r,s);break;case 3:v.set(0,-1,0),u[x+0]=1-N(v,h,"x","z",r,e),u[x+1]=1-N(v,h,"z","x",r,s);break;case 4:v.set(0,0,1),u[x+0]=1-N(v,h,"x","y",r,e),u[x+1]=1-N(v,h,"y","x",r,i);break;case 5:v.set(0,0,-1),u[x+0]=N(v,h,"x","y",r,e),u[x+1]=1-N(v,h,"y","x",r,i);break}}static fromJSON(e){return new ni(e.width,e.height,e.depth,e.segments,e.radius)}}const xo=Math.PI*2,{lerp:Ut,smoothstep:$i}=ii,Xt=[[.82,.66,.78,!1],[.62,.92,.62,!1],[.84,.48,.84,!0]],J=[{style:0,angle:.3,radius:3.08,scale:.66,turn:.53},{style:2,angle:1.36,radius:3.62,scale:.72,turn:1.04},{style:1,angle:2.46,radius:3.12,scale:.63,turn:-.31},{style:0,angle:3.48,radius:3.58,scale:.7,turn:.91},{style:1,angle:4.56,radius:3.1,scale:.69,turn:-.38},{style:2,angle:5.52,radius:3.56,scale:.65,turn:1.12}];function Ri(t,e){return new Ni([[0,0],[t-.039,0],[t-.013,.01],[t,.036],[t,e-.031],[t-.009,e-.011],[t-.027,e],[0,e]].map(([i,s])=>new Fe(i,s)),28)}function Di(t,e,i){const s=[],a=[],r=[];for(let l=0;l<=t;l++){const c=l/t,[h,d,p,f]=e(c);for(const u of[-1,1]){const g=i(c)*u;s.push(h,d+Math.sin(f)*g,p+Math.cos(f)*g),a.push(u*.5+.5,c)}if(l){const u=(l-1)*2;r.push(u,u+1,u+2,u+2,u+1,u+3)}}const o=new fe;return o.setAttribute("position",new R(new Float32Array(s),3)),o.setAttribute("uv",new R(new Float32Array(a),2)),o.setIndex(r),o.computeVertexNormals(),o}function Yt(t){const e=Ji(t.map(i=>i.index?i.toNonIndexed():i));for(const i of t)i.dispose();return e}function Mo([t,e,i,s]){const r=Math.min(t,i)*.132,o=(h,d,p,f)=>new ni(h,d,p,2,f),l=s?[Ri(t/2,e-.083),Ri(t/2+.025,.083).translate(0,e-.083,0)]:[o(t,e-.083,i,.064).translate(0,(e-.083)/2,0),o(t+.048,.083,i+.048,.028).translate(0,e-.083/2,0)],c=[new je(t+.037,.009,r).translate(0,e+.01,0),new je(r,.009,i+.037).translate(0,e+.014,0),o(r*1.03,.079,r*.84,.028).translate(0,e+.052,0)];for(const h of[-1,1]){c.push(new je(.01,e-.024,r).translate(h*(t/2+.006),e*.5,0)),c.push(new je(r,e-.028,.01).translate(0,e*.5,h*(i/2+.006)));const d=t*(h===1?.39:.34);c.push(Di(26,p=>{const f=Math.sin(Math.PI*p),u=Math.sin(xo*p);return[h*(.025+d*f),e+.038+f*(.125+.124*Math.cos(Math.PI*p)),u*(.058+r*.48)+h*.022*f,h*(.22+u*.91+(.54-p)*.89)]},p=>r*(.29+.61*Math.sin(Math.PI*p)))),c.push(Di(16,p=>[h*p*d*.93,e+.045+.05*Math.sin(Math.PI*p)-p*p*.044,p*(h>0?i*.33:i*.25),h*(.37+p*.68)],p=>r*(p>.9?.27:.54)))}return[Yt(l),Yt(c)]}function ko({color:t,intensity:e,nebula:i}){const s=[],a=new Be(t),r=new ti,o=new _(0,1,0),l=new _;function c(h,d){const p=h.attributes.position.count,f=new Float32Array(p*3);for(let u=0;u<p;u++)a.toArray(f,u*3);for(let u=0;u<f.length;u++)f[u]*=e*d;h.setAttribute("color",new R(f,3)),s.push(h)}c(new Ye(.021,8,6).translate(0,.24,0),1);for(let h=0;h<34;h++){const d=h/34,p=h*2.399963,f=.065+.138*(h*11%29)/27,u=i?Math.sin(p*.45)*.081:1-d*2,g=i?f*(.48+d*.52):f;l.set(Math.cos(p)*Math.sqrt(1-u*u),u,Math.sin(p)*Math.sqrt(1-u*u)),r.position.copy(l).multiplyScalar(g*.6),r.position.y+=.24,r.quaternion.setFromUnitVectors(o,l),r.updateMatrix();const v=.007+.007*(h*9%13)/12;!i&&h%3!==0&&c(new Nt(.0014,.0046,g*.79,4).applyMatrix4(r.matrix),.36+.34*(1-d)),c(new Ye(v,5,4).translate(l.x*g,.24+u*g*(i?1.3:.84),l.z*g),.42+d*.47)}return Yt(s)}function So(t,e){const i=[],s=[],a=[];for(let c=0;c<J.length;c++){const{style:h,scale:d}=J[c],[p,,f]=Xt[h];for(const[u,g]of[[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]])i.push(u*p*d*1.18,0,g*f*d*1.28),s.push(u,g),a.push(c)}const r=new fe;r.setAttribute("position",new R(new Float32Array(i),3)),r.setAttribute("corner",new R(new Float32Array(s),2)),r.setAttribute("box",new R(new Float32Array(a),1));const o=new ae({transparent:!0,depthWrite:!1,uniforms:{poses:{value:t},grounded:e},vertexShader:`
      attribute vec2 corner;
      attribute float box;
      uniform vec4 poses[${J.length}];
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
      }`}),l=new Ze(r,o);return l.frustumCulled=!1,l.renderOrder=1,l}class Ao extends ei{constructor(e,i=!1){super(),this.poses=J.map(()=>new qs),this.grounded={value:0},this.reflections=So(this.poses,this.grounded),this.pose=new ti,this.glass=is(e,{phone:i,core:.26}),this.gold=new Wt({...e.ribbon,side:Vi}),this.batches=Xt.map((a,r)=>{const o=J.flatMap((p,f)=>p.style===r?[f]:[]),[l,c]=Mo(a),h=this.batch(l,this.glass,o.length),d=this.batch(c,this.gold,o.length);return{glass:h,gold:d,indices:o}}),this.beads=this.batch(ko(e.spark),new Zi({vertexColors:!0,toneMapped:!1}),J.length),this.sparks=ft(Float32Array.from(J.flatMap((a,r)=>[r*1.7,24+3*(r%3),.96+.21*(r%5)])),Float32Array.from(J.flatMap(()=>[1,.87,.68])));const s=new Be(e.spark.color);this.cores=ft(Float32Array.from(J.flatMap((a,r)=>[r*2.3,78+14*(r%3),1.7+.3*(r%4)])),Float32Array.from(J.flatMap(()=>s.toArray()))),this.cores.material.uniforms.uFloor.value=.62,this.add(this.sparks,this.cores)}batch(e,i,s){const a=new Vt(e,i,s);return a.instanceMatrix.setUsage(Xe),a.frustumCulled=!1,this.add(a),a}update(e,i,s,a,r){const{x:o,y:l}=a,c=$i(1-o,.012,.988),h=Math.max(r,c);if(this.visible=h>.015,this.grounded.value=r*$i(o,.77,.99),this.reflections.visible=this.grounded.value>.01,!this.visible)return;const{spin:d,sin:p,cos:f,radiusX:u,radiusZ:g}=s,v=this.sparks.geometry.attributes.position,b=this.pose.rotation,w=this.pose.position,x=this.pose.scale;this.sparks.material.uniforms.uTime.value=e,this.sparks.material.uniforms.uAlpha.value=h*.67;const T=this.cores.geometry.attributes.position;this.cores.material.uniforms.uTime.value=e,this.cores.material.uniforms.uAlpha.value=h*.8;for(const{glass:C,gold:z,indices:y}of this.batches)y.forEach((S,O)=>{const{angle:M,radius:E,scale:P,turn:F,style:Q}=J[S],D=M+d*(1-l),W=Math.sin(D)*u*.88,j=Math.cos(D)*g*.84,I=(S===0?Math.atan2(p,f)+.38:F-i*o)+c*(e*.24+S),te=S===0,V=P*h*Ut(1,.86,c)*(te?1.18:c),it=te?p*2.95:Math.sin(M-i)*E,ie=te?f*2.95:Math.cos(M-i)*E;w.set(Ut(it,W*f+j*p,c),-3.4+c*(1.96+Math.sin(S*1.7)*.87+Math.sin(e*.8+S)*.12),Ut(ie,j*f-W*p,c)),V<.005&&(w.y=-60),b.y=I,x.setScalar(V),this.pose.updateMatrix(),C.setMatrixAt(O,this.pose.matrix),z.setMatrixAt(O,this.pose.matrix),this.beads.setMatrixAt(S,this.pose.matrix),this.poses[S].set(V<.005?999:w.x,w.y,w.z,I),T.setXYZ(S,w.x,w.y+.26*V,w.z);const[De,st,Me]=Xt[Q],Ie=De*V*.46,me=Me*V*.46;v.setXYZ(S,w.x+Ie*Math.cos(I)+me*Math.sin(I),w.y+(st+.016)*V,w.z-Ie*Math.sin(I)+me*Math.cos(I))}),C.instanceMatrix.needsUpdate=z.instanceMatrix.needsUpdate=!0;this.beads.instanceMatrix.needsUpdate=v.needsUpdate=T.needsUpdate=!0}}function To(t,e=!1){const i=new wt,s=new Ze(new Ye(20,32,16),new ae({side:Ws,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));i.add(s);const a=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[g,v,b]of a){const w=new Ze(new Xi(...v),new Zi({color:new Be(...b),side:2}));w.position.fromArray(g),w.lookAt(0,0,0),i.add(w)}const r=e?140:260,o=new Float32Array(r*3),l=new Float32Array(r*3);let c=4127;const h=()=>(c=c*1664525+1013904223>>>0)/4294967296;for(let g=0;g<r;g++){const v=h()*1.4-.45,b=h()*Math.PI*2,w=Math.sqrt(1-v*v)*9;o.set([Math.cos(b)*w,v*9,Math.sin(b)*w],g*3);const x=h()<.7,T=3+h()*9;l.set(x?[T,T*.82,T*.55]:[T*.6,T*.82,T],g*3)}const d=new fe;d.setAttribute("position",new R(o,3)),d.setAttribute("color",new R(l,3));const p=new $e(d,new ae({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));i.add(p);const f=new _s(t),u=f.fromScene(i,0,.1,30,{size:e?128:256});return f.dispose(),i.traverse(g=>{g.geometry?.dispose(),g.material?.dispose()}),u}const Lo=Math.PI*2;function os(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function Eo(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const Ve=Array.from({length:257},(t,e)=>Eo(e/256*Lo)),Le=[0];for(let t=1;t<Ve.length;t++){const[e,i]=Ve[t],[s,a]=Ve[t-1];Le.push(Le[t-1]+Math.hypot(e-s,i-a))}function Co(t){const e=t*Le[256];let i=0,s=256;for(;s-i>1;){const r=i+s>>>1;Le[r]<e?i=r:s=r}const a=(e-Le[i])/(Le[s]-Le[i]);return Ve[i].map((r,o)=>r+(Ve[s][o]-r)*a)}function zo(){const t=os(2736),e=520,i=new Float32Array(e*3),s=new Float32Array(e);for(let l=0;l<e;l++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],l*3),s[l]=t()**4;const a=new fe;a.setAttribute("position",new R(i,3)),a.setAttribute("aSize",new R(s,1));const r=new ae({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:Ce,vertexShader:`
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
    `}),o=new $e(a,r);return o.frustumCulled=!1,o}const li=2*Math.PI,Ii=Array.from({length:10},(t,e)=>{const i=e*li/10,s=e%2?.39:1;return[Math.sin(i)*s,Math.cos(i)*s]});function Po(t){const e=t()*10,i=Ii[Math.floor(e)],s=Ii[(Math.floor(e)+1)%10],a=e%1,r=t()<.55?.87+t()*.13:Math.sqrt(t());return[(i[0]+(s[0]-i[0])*a)*r,(i[1]+(s[1]-i[1])*a)*r]}function Qo(t){const e=t()*li,i=Math.sqrt(t());return[Math.sin(e)**3*i,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*i]}function _o(t){const e=Math.floor(t()*6)*li/6;let i=0,s=t();if(t()<.65){const a=t()*.32;s=(t()<.52?.42:.65)+a*.65,i=a*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*s+Math.cos(e)*i,Math.cos(e)*s-Math.sin(e)*i]}function as(t,e,i=1450){const s=os(937153),a=new Float32Array((i+1)*3),r=new Float32Array(i+1),o=t==="heart"?Qo:t==="snowflake"?_o:Po;r[0]=-1;for(let c=1;c<=i;c++){const[h,d]=t==="custom"&&e?.length?e[Math.floor(s()*e.length)]:o(s);a.set([h,d,(s()-.5)*.012],c*3),r[c]=s()}const l=new fe;return l.setAttribute("position",new R(a,3)),l.setAttribute("seed",new R(r,1)),l}function Ui(t,e){const i=new ae({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ce,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new _(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new $e(as(t,null,e),i);return s.frustumCulled=!1,s}async function Bo(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const s=i.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(e.width,e.height),r=e.width*a,o=e.height*a;s.drawImage(e,(72-r)/2,(72-o)/2,r,o),e.close();const l=s.getImageData(0,0,72,72).data,c=[];for(let b=0;b<72;b++)for(let w=0;w<72;w++){const x=(b*72+w)*4;l[x+3]>128&&Math.min(l[x],l[x+1],l[x+2])<235&&c.push([w,b])}if(c.length<12){for(let b=0;b<5184;b++)l[b*4+3]>128&&c.push([b%72,Math.floor(b/72)]);if(c.length>r*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(c.length<12)throw new Error("The shape has too few visible pixels.");const h=c.map(([b])=>b),d=c.map(([,b])=>b),p=Math.min(...h),f=Math.min(...d),u=Math.max(...h),g=Math.max(...d),v=Math.max(u-p,g-f,1)/2;return c.map(([b,w])=>[Math.round((b-(p+u)/2)/v*1e3)/1e3,Math.round(((f+g)/2-w)/v*1e3)/1e3])}function re(t,e,i){let s=9241;const a=()=>(s=s*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*e);for(let l=0;l<t;l++)r.set(i(a,l),l*e);const o=new fe;return o.setAttribute("position",new R(new Float32Array(t*3),3)),o.setAttribute("seed",new R(r,e)),o}function ne(t,e,i,s){const a=new $e(t,new ae({uniforms:e,vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ce}));return a.frustumCulled=!1,a}const rs=42e3,Gi=7;function Fo(){const t=ne(re(rs,3,(e,i)=>[i%Gi,e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uBurst:{value:-1},uReach:{value:22},uTint:{value:new _(1,.8,.85)}},`
    attribute vec3 seed;
    uniform float uTime, uDpr, uAlpha, uBurst, uReach;
    varying float vLight;
    varying float vWhite;
    void main() {
      float phase = fract(uTime * .055 + seed.x / ${Gi}.);
      float travel = pow(phase, 1.45);
      float a = seed.y * 6.283185 + uTime * .03 + seed.x * 1.7;
      // Rings start as a tight bright band and spread into a looser scatter further out.
      float r = 2.9 + travel * uReach + (seed.z - .5) * (.07 + travel * .42);
      vec3 p = vec3(cos(a) * r, -3.43, sin(a) * r);
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      float wave = uBurst < 0. ? 0. : exp(-pow((r - 2.9 - uBurst * 7.5) * .9, 2.)) * exp(-uBurst * .35);
      float shimmer = .55 + .45 * sin(uTime * 3.1 + seed.y * 211.);
      gl_PointSize = uDpr * (1.25 + seed.z * 1.2 + wave * 1.6) * clamp(15. / -eye.z, .5, 1.6);
      vLight = (smoothstep(0., .08, phase) * pow(1. - phase, .75) * shimmer * 1.7 + wave * 1.4) * uAlpha;
      vWhite = 1. - travel;
    }`,`
    uniform vec3 uTint;
    varying float vLight;
    varying float vWhite;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(mix(uTint, vec3(1., .97, .95), vWhite * .55), vLight * exp(-d * 2.6) * (1. - smoothstep(.6, 1., d)));
    }`);return t.material.depthTest=!0,t}const qe=6,ns=4200;function Zt(){const t=re(ns*qe,4,(e,i)=>{i%qe===0&&(Zt.seed=[e(),e(),e(),e()]);const[s,a,r,o]=Zt.seed;return[s,a,r,i%qe+o*.5]});return ne(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new _(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${ts}
    void main() {
      float level = min(TIERS - 1., floor(TIERS * (1. - pow(seed.x, .62))));
      float k = floor(seed.w);
      float run = fract(uTime * (.16 + .12 * seed.z) + seed.y * 7.);
      float u = .18 + run * .86 - k * .022;
      vec2 b = bough(level, clamp(u, 0., 1.02));
      float a = seed.y * 6.283185 + uSpin + (seed.z - .5) * .18 * u;
      vec3 p = vec3(cos(a) * b.x, b.y - (seed.z - .5) * .05, sin(a) * b.x);
      // A third of the beads drip: they leave a tier's drooping tip and fall in a fine thread towards the tier below.
      bool drip = seed.z < .34 && level > 0.;
      if (drip) {
        vec2 tip = bough(level, .98 + seed.y * .04);
        float fall = run * (bough(level, .5).y - bough(level - 1., .9).y + .25) * .9 - k * .035;
        p = vec3(cos(a) * tip.x * (1. + run * .05), tip.y - max(0., fall), sin(a) * tip.x * (1. + run * .05));
      }
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      float trail = 1. - k / ${qe}.;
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
    }`)}function $o(){let e=71312;const i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=new Float32Array(540*3),a=new Float32Array(540*3),r=new Float32Array(540*3);for(let o=0;o<540;o++){const l=Math.min(Je-1,Math.floor(Je*(1-i()**.7))),c=es(l,.62+.4*i()**.5,i()*Math.PI*2);s.set(c,o*3),a.set(o%3?[1,.93,.9]:[1,.86,.72],o*3),r.set([i()*32,13+i()**3*30,.5+i()*2.2],o*3)}return ft(r,a,s)}function Ro(){return ne(re(2048,3,(e,i)=>[i%4,Math.floor(i/4)/(2048/4),e()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function Do(){return ne(re(100,4,t=>[t(),t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const ls=1100;function Io(){const t=re(ls,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return ne(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function Uo(){const t=re(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return ne(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new _(1,.5,.6)},uHigh:{value:new _(1,.85,.6)}},`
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
    }`)}function Go(){const t=re(900,4,e=>{const i=e()*1.7-.7,s=e()*6.2832,a=Math.sqrt(1-i*i);return[Math.cos(s)*a,i,Math.sin(s)*a,e()]});return ne(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new _(0,3.5,0)}},`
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
    }`)}const Oo="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",cs=7e3;function Ho(){const t=re(cs,4,e=>[e(),e()*6.2832,6+e()*7,e()]);return ne(t,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new _(1,.5,.6)},uHigh:{value:new _(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${Oo}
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
    }`)}function jo(){const t=re(7200,3,(e,i)=>[Math.floor(i/2)/3600,i%2,e()]);return ne(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1}},`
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
    }`)}function qo(){const t=re(56,4,e=>[3.1+e()*2.4,e()*6.2832,e()*6-3.2,e()]);return ne(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function us(t,e,i,s){const a=new fe;a.setAttribute("position",new R(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const r=new Ze(a,new ae({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ce,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${t.toFixed(2)}, position.y * ${e.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return r.frustumCulled=!1,r}function Wo(){const t=us(3.4,3.7,{uAlpha:{value:0},uLow:{value:new _},uHigh:{value:new _}},`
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
      gl_FragColor = vec4(tint, glow * uAlpha * .26);
    }`);return t.position.y=-.1,t}function Vo(){return us(3.6,3.6,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uTint:{value:new _(1,.9,.82)}},`
    uniform float uAge, uTime, uAlpha;
    uniform vec3 uTint;
    varying vec2 vPos;
    void main() {
      vec2 p = vPos * 3.6;
      float r = length(p);
      float ignite = uAge < 0. ? 0. : smoothstep(0., .1, uAge) * exp(-uAge * .9);
      float rest = .62 + .05 * sin(uTime * 1.25);
      float k = ignite * .8 + rest;
      float core = exp(-r * r * 9.) * 1.6 + exp(-r * r * 2.2) * .45;
      // A four-point starburst: long thin vertical and horizontal rays, short soft diagonals.
      float breathe = .9 + .1 * sin(uTime * 1.7);
      float cross = exp(-abs(p.y) * 34.) * exp(-abs(p.x) * 1.15 / breathe) + exp(-abs(p.x) * 34.) * exp(-abs(p.y) * 1.0 / breathe);
      float diagonal = (exp(-abs(p.x - p.y) * 30.) + exp(-abs(p.x + p.y) * 30.)) * exp(-r * 2.6) * .55;
      float rays = pow(abs(cos(atan(p.y, p.x) * 8. + uTime * .10)), 40.) * exp(-r * 2.4) * (ignite * 1.12 + .3);
      vec3 color = mix(uTint, vec3(1.), .55) * (core + cross * 1.15 + diagonal + rays);
      // Alpha follows brightness so the quad never darkens the backdrop behind the canvas.
      float light = max(color.r, max(color.g, color.b));
      gl_FragColor = vec4(color / max(light, .001), clamp(light * k * uAlpha, 0., 1.) * (1. - smoothstep(2.6, 3.6, r)));
    }`)}const Oi=new _(1,1,1),gt=2300,hs=3850,dt=gt+hs+450,No={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},Hi=15.6,Gt=Math.tan(Math.PI*35/360),{clamp:K,damp:Te,lerp:ue,smoothstep:X}=ii;class ds{constructor(e,i,s={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.phone=!!s.phone;const a=_i[s.materialPreset]??_i[ho];if(this.renderer=new Bs({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.42:.67,this.renderer.setClearColor(0,0),this.world=new wt,this.environment=To(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new Vs(35,1,.1,75),this.field=new bo(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new _(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new ei,this.world.add(this.display),this.air=zo(),this.world.add(this.air),this.wakes=Ro(),this.stars=Array.from({length:5},()=>Ui("star",350)),this.topper=Ui("heart"),this.swirl=Io(),this.streaks=Uo(),this.burst=Go(),this.galaxy=Ho(),this.ribbons=jo(),this.ribbons.material.depthTest=!0,this.ornaments=new go(a,this.phone),this.boughs=$o(),this.streams=Zt(),this.rings=Fo(),this.firework=Do(),this.flies=qo(),this.glow=Wo(),this.flare=Vo(),this.gifts=new Ao(a,this.phone),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.streams,this.ornaments.flares,this.gifts.sparks,this.gifts.cores],this.display.add(this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.field.points,this.ribbons,this.streams,this.boughs,this.ornaments,this.gifts,this.gifts.reflections,this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.orbit=new Fe,this.orbitGoal=new Fe,this.cameraDistance=Hi,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||(this.phone?24e3:56e3),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new _,this.dock=e.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(e),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=as(e,i),this.topperKind=e}setColors(e,i=!1){for(const[s,a]of[this.low,this.high].entries()){const r=Number.parseInt(e[s].slice(1),16);a.set((r>>16)/255,(r>>8&255)/255,(r&255)/255)}i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){e==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=e,this.targetWeights.fromArray(No[e])}setBackground(e){this.snow=+(e==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(e,i){if(this.state==="cloud"){this.spinVelocity=K(this.spinVelocity+e*16,-7,7);return}this.orbitGoal.x-=e*7.8,this.orbitGoal.y=K(this.orbitGoal.y+i*4.6,-.23,.35)}scaleBy(e){this.scaleTarget=K(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=K(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let s;for(const a of this.orbs)a.active&&Math.hypot(e-a.x,i-a.y)<=a.radius+11&&(!s||a.depth<s.depth)&&(s=a);return s?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const e=Math.min(devicePixelRatio,this.phone?1.3:1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((l,c)=>l-c);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?vo:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):s<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(a!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden&&!this.settings.still)return;const i=e-this.previous,s=K(i/1e3,0,.05);this.previous=e;const a=this.reduced?12:(e-this.started)/1e3,r=this.showStart===void 0?1/0:e-this.showStart,o=this.reduced?2:K((r-gt)/hs*1.1,-.07,2);this.adapt(i,e);const l=this.burstAt===void 0?0:X(a-this.burstAt,0,4.2),c=this.showStart!==void 0,h=c?ue(.95,1,l):1,d=c?ue(ue(-.32,.14,K(o,0,1)),0,l):0;this.orbit.x=Te(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=Te(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=Te(this.sweep??0,d,3,s),this.gestureScale=Te(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const p=.1+this.orbit.y,f=this.phone?-.46:-.22,u=Math.sin(p),g=Math.cos(p),v=3.95*this.gestureScale,b=-3.4*this.gestureScale-f,w=K(2*((this.dockTop??this.height-65)-12)/this.height-1,.4,.9),x=v*g+b*u+(v*u-b*g)/(Gt*w),T=Hi*h*this.zoom*Math.max(1,(this.phone?.65:.8)/this.camera.aspect);this.cameraDistance=Te(this.cameraDistance,T,c?2.2:7,s),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,x));const C=this.cameraDistance*g,z=this.orbit.x+this.sweep;this.camera.position.set(Math.sin(z)*C,f+u*this.cameraDistance,Math.cos(z)*C),this.camera.lookAt(0,f,0),this.camera.updateMatrixWorld();const y=this.reduced?1:1-Math.exp(-4.5*s);this.weights.lerp(this.targetWeights,y),this.turn=Te(this.turn,a*.068+this.pointer*.33,3.1,s);const S=this.field.uniforms;S.uBuild.value=o,S.uTime.value=a,S.uTurn.value=this.turn,S.uWide.value=Math.max(1,this.camera.aspect/1.6),S.uRim.value=this.phone?.45:1,S.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1),this.spin+=(.2+this.spinVelocity)*s,this.carousel.spin=this.spin,this.carousel.sin=Math.sin(z),this.carousel.cos=Math.cos(z),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*Gt*this.camera.aspect*(this.phone?.74:.76)),S.uLow.value.lerp(this.low,y),S.uHigh.value.lerp(this.high,y),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=Te(this.air.material.uniforms.uSnow.value,this.snow,2,s),this.updateStars(a,o),this.updateEffects(a,o,r,s),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(a),this.onFrame?.(e,s,r)}updateStars(e,i){const s=i>-.046&&i<1.15,a=X(i,-.045,.03)*(1-X(i,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=i,this.wakes.material.uniforms.uTime.value=e,this.wakes.material.uniforms.uAlpha.value=a;for(const[l,c]of this.stars.entries()){const h=K(i-l*.034,0,1),d=i*Math.PI*6.5+l*Math.PI*.4+.6,p=(2.9*(1-h)**.84+.07)*(1-X(i,1.05,1.14)),f=X(i,-.045,.034);c.visible=s,c.position.set(ue((l-2)*.32,Math.cos(d)*p,f),ue(-.8,-3.42+6.56*h,f),Math.sin(d)*p*f),c.scale.setScalar(.25+(1-h)*.075),c.rotation.set(c.position.z*-.017,this.orbit.x,e*.6+l*2.1);const u=c.material.uniforms;u.opacity.value=a,u.time.value=e,u.flare.value=.83,u.tint.value.set(1,.85-l*.053,.49+l*.065)}const r=X(i,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.51-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.5:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.2;const o=this.topper.material.uniforms;o.time.value=e,o.opacity.value=1.65*this.weights.x*r,o.flare.value=.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(Oi,.45)}updateEffects(e,i,s,a){const r=this.weights.x,o=X(i,1,1.3)*r,l=K(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(ls*l));const c=this.swirl.material.uniforms;c.uTime.value=e,c.uAlpha.value=X(i,.15,.9),c.uFocus.value=this.cameraDistance;const h=this.streaks.material.uniforms;h.uTime.value=e,h.uAlpha.value=o,h.uLow.value.copy(this.field.uniforms.uLow.value),h.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const d=this.burst.material.uniforms,p=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=p>=0&&p<4.5,d.uTime.value=p,d.uClock.value=e,d.uOrigin.value.set(0,3.5,0);const f=this.field.uniforms.uLow.value,u=this.field.uniforms.uHigh.value,g=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&i>-.07&&i<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(cs*l)),g.uBuild.value=i,g.uTime.value=e;const v=this.ribbons.material.uniforms;v.uBuild.value=i,v.uTime.value=e,v.uAlpha.value=0,this.ribbons.visible=!1,this.ornaments.update(e,this.turn,this.carousel,this.weights,i);const b=this.boughs.material.uniforms;b.uTime.value=e,b.uSpin.value=this.turn,b.uAlpha.value=o,this.boughs.visible=b.uAlpha.value>.01;const w=this.streams.material.uniforms;w.uTime.value=e,w.uSpin.value=this.turn,w.uAlpha.value=o*.85,w.uTint.value.copy(u).lerp(f,.25),this.streams.visible=w.uAlpha.value>.01&&!this.reduced,this.streams.geometry.setDrawRange(0,Math.round(ns*(this.phone?.45:.6+.4*l))*qe);const x=this.flies.material.uniforms;x.uTime.value=e,x.uAlpha.value=o,g.uLow.value.copy(f),g.uHigh.value.copy(u);const T=this.glow.material.uniforms;T.uAlpha.value=X(i,.2,1.1)*r,T.uLow.value.copy(f),T.uHigh.value.copy(u),this.glow.quaternion.copy(this.camera.quaternion);const C=this.flare.material.uniforms;this.flare.position.set(0,3.52,0),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,C.uAge.value=p,C.uTime.value=e,C.uAlpha.value=r,C.uTint.value.copy(u).lerp(Oi,.3),this.gifts.update(e,this.turn,this.carousel,this.weights,o);const z=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(rs*(this.phone?.48:.72+.28*l))),z.uTime.value=e,z.uAlpha.value=X(i,-.06,.57)*(.15+.85*r),z.uBurst.value=this.waveAt===void 0||this.reduced?-1:e-this.waveAt,z.uTint.value.copy(f).lerp(u,.55),z.uReach.value=16+7*Math.max(1,this.camera.aspect);const y=(e+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&i>1.05&&r>.96&&y<1.85,this.firework.visible){const S=Math.floor((e+1.5)/11.7)%2?1:-1,{sin:O,cos:M}=this.carousel,E=S*(this.phone?2.75:5.2);this.firework.position.set(E*M-5.3*O,1.6+S*.55,-5.3*M-E*O),this.firework.material.uniforms.uTime.value=y,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(e){const i=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const f of this.orbs)f.active=!1,f.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(s,.001),r=this.height/(2*Gt),{spin:o,sin:l,cos:c,radiusX:h,radiusZ:d}=this.carousel,p=Math.min(1,4/Math.sqrt(i));for(let f=0;f<i;f++){const u=this.orbs[f],g=f*2.39996,[v,b]=Co((f+.53)/i),w=o+f*Math.PI*2/i+.38,x=Math.sin(w),T=Math.cos(w),C=x*h,z=T*d,y=(f%3-1)*.5+Math.sin(e*.7+g)*.13,S=ue(z*c-C*l,1.5+Math.cos(g+e*.42)*.33,a),O=ue(C*c+z*l,v*.91,a),M=ue(y,b*.9+.13,a);this.photoPosition.set(O*s,M*s,S).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const E=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const P=K(r*.48*this.gestureScale/E*p,13,this.phone?46:76);u.x=(this.photoPosition.x*.5+.5)*this.width,u.y=(-this.photoPosition.y*.5+.5)*this.height,u.radius=P,u.depth=this.photoPosition.z,u.active=s>.62&&this.state!=="tree";const F=P/45*(.28+s*.72),Q=X(s,.14,.72)*ue(.58+.42*X(T,-1,.78),1,a),D=x*-25*(1-a);u.button.style.transform=`translate3d(${u.x-45}px,${u.y-45}px,0) perspective(450px) rotateY(${D}deg) scale(${F})`,u.button.style.opacity=Q.toFixed(3),u.button.style.zIndex=Math.round((1-u.depth)*1e4)}}}async function Xo(t){const e=document.createElement("canvas"),i=new ds({clientWidth:720,clientHeight:760},e,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return i.setColors(t.colors,!0),i.setTopper(t.topper,t.shape),i.setBackground(t.background),i.frame(i.started+1e3),await new Promise(s=>e.toBlob(s,"image/png"))}finally{i.environment.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss()}}const Yo="http://www.w3.org/2000/svg",ps=/[，。！？；、：,.!?;:—…]/u,pe=/\p{Script=Han}/u,Zo=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Ko=new Intl.Segmenter("zh",{granularity:"word"}),xt=t=>Array.from(Zo.segment(t),({segment:e})=>e),vt=document.createElement("canvas").getContext("2d"),fs='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',ci=.3,Jo=/^[，。、！？；：…）》」』】,.!?;:]+$/u,ea=/^[（《「『【]+$/u,ta={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},ia={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function he(t,e={},i){const s=document.createElementNS(Yo,t);for(const[a,r]of Object.entries(e))s.setAttribute(a,r);return i!==void 0&&(s.textContent=i),s}function sa(t){const e=[];let i="";for(const{segment:s}of Ko.segment(t))ea.test(s)?i+=s:Jo.test(s)&&e.length?e[e.length-1]+=s:(e.push(i+s),i="");return i&&e.push(i),e}const oa=t=>t.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function aa(t,e,i,s,a){vt.font=`${i}px ${fs}`;const r=l=>{const c=Array.from(l),h=a?c.slice(0,-1).filter(d=>pe.test(d)).length*i*ci:0;return vt.measureText(l).width+s*c.length-h},o=[];for(const l of t.split(`
`)){let c="";const h=d=>{for(const p of d){c&&r(c+p)>e&&p.trim()&&(o.push(c.trimEnd()),c="");for(const f of r(p)>e?xt(p):[p])c&&r(c+f)>e&&(o.push(c.trimEnd()),c=""),(c||f.trim())&&(c+=f)}};if(!a)h(l.match(/\s+|\S+/gu)??[]);else for(const d of oa(l))r(c+d)<=e?c+=d:r(d)<=e?(o.push(c.trimEnd()),c=d):h(sa(d));o.push(c.trimEnd())}return o}function ra(t,e){let i=!1;return xt(t).flatMap(s=>{const a=i?-e*ci:0;return i=pe.test(s),[a,...Array(s.length-1).fill(0)]}).join(" ")}const Kt=1.08,Jt=.11;function na(t,e,i){t.textContent="";const s=xt(e);let a=null,r=!1;for(const o of s){const l=pe.test(o);if(!a||a.han!==l){const h=l?{"font-size":i*Kt,"letter-spacing":0}:{"font-size":i};a={han:l,node:he("tspan",h),dx:[],text:""},t.append(a.node)}const c=r?-i*Kt*(l?ci+.08:.26):l&&!a.text?-i*.12:0;a.dx.push(c,...Array(o.length-1).fill(0)),a.text+=o,a.node.textContent=a.text,a.node.setAttribute("dx",a.dx.join(" ")),r=l}for(const o of t.querySelectorAll("tspan"))if(pe.test(o.textContent)){o.setAttribute("dy",i*Jt);const l=o.nextSibling;l&&l.setAttribute("dy",-i*Jt)}}function la(t,e){const i=e?.[t];if(i)return i.map(r=>r.map(([o,l],c)=>`${c?"L":"M"}${(o/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=t.normalize("NFD")[0],a=ia[s]||ta[s?.toLowerCase()];return a?a.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const ji=t=>ps.test(t)?255:pe.test(t)?155:/^\s+$/u.test(t)?32:71;let ca=0;class ua{constructor(e){this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++ca,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;if(this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const s=he("svg",{width:i,"aria-hidden":"true"}),a=he("defs");s.append(a);const r=he("g");s.append(r),this.container.append(s);const o=(d,p,f)=>{const u=p==="title",g=pe.test(d)&&/\p{Script=Latin}/u.test(d),v=pe.test(d)&&!g,b=fs,w=0;let x=Math.min(v?39:40,i*(v?.105:.14))+(p==="from"?2:0);if(u){vt.font=`66px ${b}`;const y=vt.measureText(d);x=66*Math.min(1,(i-22)/(Math.max(y.width,y.actualBoundingBoxRight)+66*w*d.length))}x*=f;const T=u?x*w:v?x*.02:0,C=Math.round(x*(u?1.24:v?1.32:1.25));return{title:u,family:b,size:x,height:C,spacing:T,chinese:v,mixed:g,lines:u?[d]:aa(d,i-16,x,T,v)}};let l=1;for(;l>.5;l*=.94){let d=8;for(const{text:p,role:f}of this.content){if(!p)continue;const{title:u,height:g,lines:v}=o(p,f,l);f==="from"&&(d+=11*l);for(const b of v)d+=b?g:g*.65;u&&(d+=7*l),f==="to"&&(d+=6*l)}if(d<=this.viewportHeight)break}let c=0,h=0;for(const{text:d,role:p}of this.content){if(!d)continue;const{title:f,family:u,size:g,height:v,spacing:b,chinese:w,mixed:x,lines:T}=o(d,p,l);p==="from"&&(c+=11*l);for(const C of T){if(!C){c+=v*.65,h+=225;continue}const z=`ink-${this.id}-${this.lines.length}`,y=he("mask",{id:z,x:0,y:c-5,width:i,height:v+15,maskUnits:"userSpaceOnUse"}),S=he("rect",{x:0,y:c-5,width:0,height:v+15,fill:"white"}),O=he("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});y.append(S,O),a.append(y);const M=c+g*.9,E=he("text",{x:8,y:M,"font-family":u,"font-size":g,"letter-spacing":b,class:`ink-${p}`,mask:`url(#${z})`,"xml:space":"preserve"},C);w&&E.setAttribute("dx",ra(C,g)),x&&na(E,C,g),r.append(E);const P=[];let F=0;for(const Q of xt(C)){const D=E.getNumberOfChars(),W=E.getStartPositionOfChar(Math.min(F,D-1))?.x??8,j=E.getEndPositionOfChar(Math.min(F+Q.length-1,D-1))?.x??W+g*.55,I=x&&pe.test(Q)?g*Kt:g;P.push({glyph:Q,offset:F,start:W,end:j,size:I,shift:I===g?0:g*Jt,from:h,duration:ji(Q)}),h+=ji(Q),F+=Q.length}this.lines.push({label:E,completed:S,animated:O,letters:P,y:c,size:g,baseline:M,height:v,end:h,visible:-1}),c+=v,h+=140}f&&(c+=7*l),p==="to"&&(c+=6*l)}s.setAttribute("height",Math.max(18,c+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=h,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const s=pe.test(i.glyph),a=Math.max(3,i.end-i.start),r=i.size??e.size,o=i.start-(s?0:r*.1),l=a+(s?0:r*.24),c=e.baseline+(i.shift??0)-r*(s?.88:.74),h=r*(s?1:.8);this.strokeBox={x:o,top:c,width:l,height:h};let d=la(i.glyph,this.medians);ps.test(i.glyph)&&(d=["M.27 .71Q.68 .68 .64 .94"]);for(const p of d){const f=he("path",{d:p,transform:`translate(${o} ${c}) scale(${l} ${h})`,"stroke-width":s?.22:.31,visibility:"hidden"});e.animated.append(f);const u=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${u} ${u+.02}`),this.paths.push({path:f,length:u}),this.length+=u}}setElapsed(e){this.elapsed=e;let i;for(const u of this.lines){if(e>=u.end){u.visible!==u.letters.length&&(u.completed.setAttribute("width",this.width),u.animated.replaceChildren(),u.visible=u.letters.length);continue}const g=u.letters.findIndex(w=>e<w.from+w.duration),v=u.letters[g];if(!v)continue;const b=e>=v.from?g:-1;b!==u.visible&&(u.completed.setAttribute("width",b>0?v.start+u.size*.035:0),u.animated.replaceChildren(),u.visible=b),b>=0&&!i&&(i={line:u,letter:v})}if(!i)return;const{line:s,letter:a}=i;this.current!==a&&this.prepareGlyph(s,a);let r=this.length*Math.min(1,(e-a.from)/a.duration*1.08),o;for(const{path:u,length:g}of this.paths)u.setAttribute("visibility",r>.001?"visible":"hidden"),u.setAttribute("stroke-dashoffset",Math.max(0,g-r)),r>0&&(o={path:u,distance:Math.min(g,r)}),r-=g;if(!o)return;const l=o.path.getPointAtLength(o.distance),{x:c,top:h,width:d,height:p}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:c+l.x*d,y:h+l.y*p};const f=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function ha(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function $a(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const da={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function H(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${da[t]}</svg>`}const qi=780,ms={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function Ot(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function Y(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${H(e)}</button>`}function pa(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${H("sparkle")}<span>Everlight</span></div>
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
            <label data-label="color">${H("sparkle")}
              <select id="gift-palette" data-label="color">${Ot([...Object.keys(Ke),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${H("moon")}
              <select id="gift-background" data-label="background">${Ot([...Object.keys(ai),"custom"])}</select>
            </label>
            <label data-label="music">${H("volume")}
              <select id="gift-track" data-label="music">${Ot([...Object.keys(oi),"custom"])}</select>
            </label>
            <label data-label="ink">${H("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Ee).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${H("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(ms).map(e=>`<option value="${e}"></option>`).join("")}</select>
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
      <div class="credit-ornament" aria-hidden="true">${H("sparkle")}</div>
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
    <audio id="gift-audio" preload="none" loop></audio>`}function fa(t,e,i,s={}){const a=!!s.creator,r=!a&&matchMedia("(pointer: coarse) and (max-width: 900px)").matches;t.classList.add("everlight"),t.dataset.device=r?"phone":"desktop",r&&(t.dataset.card="hidden"),t.dataset.view=a?"studio":"gift",t.dataset.phase=a?"complete":"credit",t.innerHTML=pa(a);const o=n=>t.querySelector(`#${n}`),l=o("gift-stage"),c=t.querySelector(".gift-backdrop"),h=new ua(o("gift-letter")),d=o("memory-dialog"),p=o("gesture-dialog");i.offline&&location.protocol==="file:"&&(p.querySelector('[data-text="cameraFile"]').hidden=!1,p.querySelector('[data-text="cameraNote"]').hidden=!0,p.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(r||s.hosted)&&(o("gesture-toggle").hidden=!0);const f=o("gift-orbs"),u=o("gift-audio"),g=o("dock-settings"),v=o("swipe-hint"),b=matchMedia("(prefers-reduced-motion: reduce)").matches,w=o("meteor-toggle"),x=t.querySelector(".shooting-star");let T=!b,C,z,y=We(e),S={...s.custom},O=s.medians,M,E,P,F,Q="tree",D=[],W=-1,j=null,I=0,te=0,V=0,it;const ie=n=>n==="topper"?y.language==="zh"?"树顶装饰":"Tree topper":pt(y.language,n);function De(n,m){const k=ie(m);n.dataset.label=m,n.setAttribute("aria-label",k),n.closest(".dock-actions")?n.dataset.tooltip=k:n.tagName!=="LABEL"&&(n.title=k)}function st(){clearTimeout(C),z?.cancel()}function Me(){st(),w.setAttribute("aria-pressed",String(T)),!(!T||document.hidden)&&(C=setTimeout(()=>{Me();const n=14+Math.random()*42,m=Math.random()<.5?n:180-n,k=22+Math.random()*20,L=Math.cos(m*Math.PI/180)*k,B=Math.sin(m*Math.PI/180)*k,Z=m+180;x.style.left=`${8+Math.random()*84}%`,x.style.top=`${4+Math.random()*42}%`,x.style.width=`${70+Math.random()*150}px`,z=x.animate([{transform:`translate3d(0, 0, 0) rotate(${Z}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${L}vw, ${B}vw, 0) rotate(${Z}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}w.addEventListener("click",()=>{T=!T,Me()}),document.addEventListener("visibilitychange",Me),window.addEventListener("pagehide",st),window.addEventListener("pageshow",Me),Me();function Ie(){document.documentElement.lang=y.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(m=>{m.textContent=ie(m.dataset.text)}),t.querySelectorAll("[data-label]").forEach(m=>De(m,m.dataset.label));for(const m of f.children)m.setAttribute("aria-label",Qt(Number(m.dataset.index)));const n={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(const m of o("gift-ink").options)n[m.value]&&(m.textContent=ie(n[m.value]));r&&(o("credit-open").textContent=ie("tapGift"));for(const m of o("gift-topper").options)m.textContent=ms[m.value][y.language==="zh"?1:0];Lt(),a||(document.title=y.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let me;function ot(){h.update(io(y),O),F==="awaiting-letter"?h.start():P===void 0&&h.finish()}async function St(n){const m=++I,k=await(n==="custom"?S.background:i.url(ai[n]));m===I&&(t.dataset.background=n,k&&c.style.setProperty("--scenery",`url("${k}")`),M?.setBackground(n))}async function at(n,m=!1){const k=++V,L=await(n==="custom"?S.music:i.url(oi[n]));if(!(k!==V||!L)){if(u.getAttribute("src")!==L&&(u.src=L),!m)return!1;try{return await u.play(),!0}catch(B){return B.name!=="NotAllowedError"&&ze("muteError"),!1}}}let At;async function gi(){cancelAnimationFrame(At),u.volume=0;const n=await at(y.track,!0),m=performance.now(),k=L=>{u.volume=Math.max(0,Math.min(1,(L-m)/2e3)),u.volume<1&&(At=requestAnimationFrame(k))};return n?At=requestAnimationFrame(k):u.volume=1,n}let Tt=!1;async function vi(){if(await gi()||b){ct();return}ct(),Tt=!0,t.dataset.gate="waiting",o("credit-open").hidden=!1;const n=m=>{m.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(m.key)||(window.removeEventListener("pointerdown",n,!0),window.removeEventListener("keydown",n,!0),Tt=!1,delete t.dataset.gate,o("credit-open").hidden=!0,gi(),ct())};window.addEventListener("pointerdown",n,!0),window.addEventListener("keydown",n,!0)}function ze(n){const m=o("input-status");m.textContent=n?ie(n):"",m.hidden=!n}function Lt(){const n=o("play-audio"),m=u.paused?"play":"pause";n.innerHTML=H(m),n.toggleAttribute("data-playing",!u.paused),De(n,m)}function Ss(){t.style.setProperty("--ink",y.ink),o("gift-ink").value=Object.keys(Ee).find(n=>Ee[n]===y.ink)??"custom",o("gift-ink-color").value=y.ink}function Et(){Ss(),o("gift-palette").value=y.palette,o("gift-low").value=y.colors[0],o("gift-high").value=y.colors[1],o("gift-colors").hidden=y.palette!=="custom";for(const[n,m,k]of[["gift-background","background",y.background],["gift-track","music",y.track],["gift-topper","shape",y.topper]]){const L=o(n);L.querySelector('option[value="custom"]').hidden=m==="shape"?!y.shape.length&&!S.shape?.length:!S[m],L.value=k}}let yi=y.shape;const rt=()=>S.shape?.length?S.shape:yi;function ke(n){y=We({...y,...n,shape:rt()}),Et(),s.onSettings?.(y)}function As(){b||P!==void 0||F==="awaiting-letter"||(me=void 0,h.start(),P=performance.now()-dt-qi,se("writing"))}function nt(n){const m=Q==="cloud"&&n==="tree";Q=n,m&&As(),t.dataset.shape=n,M?.setState(n),f.inert=n==="tree",o("shape-heart").setAttribute("aria-pressed",String(n==="heart")),o("shape-burst").setAttribute("aria-pressed",String(n==="cloud"));const k=n==="cloud"?"gather":"burst";De(o("shape-burst"),k),Pt(),lt(null)}function lt(n){j!==n&&(j?.classList.remove("targeted"),j=n,j?.classList.add("targeted"))}const Ct=new Ki(lt),zt=new co({onPose(n){if(!p.open){if(d.open){n==="fist"&&d.close();return}n==="palm"&&Q==="cloud"&&j?ut(Number(j.dataset.index)):n==="palm"?ge("cloud"):n==="fist"?ge("tree"):n==="peace"&&ge("heart")}},onOrbit(n,m){M?.orbitBy(n,m)},onScale(n){M?.scaleBy(n)},onLost(){Ct.reset(),lt(null)}});function Ts(n){if(n==="ready"){t.dataset.camera="ready",o("gesture-status").textContent=ie("ready");return}Pe(),ze(n)}function Pe(){E?.stop(),E=void 0,t.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,zt.lose()}function Ls(){Pe(),ze(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=ie("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",E=new oo(o("gesture-video"),async()=>{const[n,m,k,L]=await Promise.all([i.url(i.offline?ht.worker:Js),i.url(ht.loader),i.url(ht.wasm),i.url(ht.model)]);return{worker:n,settings:{loader:m,wasm:k,model:L}}},Ts,(n,m)=>zt.receive(n,m,Q==="cloud",d.open)),E.start()}function Es(n,m){if(!E||!M)return;const k=zt.frame(n,m),L=o("gesture-cursor");if(L.hidden=!k||Q!=="cloud"||d.open,L.hidden){Ct.reset();return}const B=k.x*M.width,Z=k.y*M.height;L.style.transform=`translate(${B}px, ${Z}px)`;const ce=M.findOrb(B,Z);Ct.update(ce??null,n)}function Pt(){v.hidden=!r||t.dataset.card!=="hidden"||Q!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(F)}function wi(n){t.dataset.card=n?"shown":"hidden",n&&F==="awaiting-letter"&&(P=performance.now()-dt,se("letter-in")),Pt()}function se(n){F!==n&&(F=n,t.dataset.phase=n,o("show-credit").hidden=n!=="credit"&&n!=="dissolve",o("skip-show").hidden=n==="complete"||n==="awaiting-letter",Pt(),n==="complete"&&(me=void 0,h.finish(),o("letter-scroll").scrollTop=0))}function ct(){if(ze(),nt("tree"),b){Ue();return}P=performance.now(),M?.replay(P),me=void 0,h.start(),se("credit")}function Ue(){P=void 0,M?.skip(),se("complete")}function bi(n){const m=Math.min(.05,(n-(it??n))/1e3);if(it=n,Tt&&P!==void 0&&(P=n,M&&(M.showStart=n)),P!==void 0&&!document.hidden){const k=n-P;if(k<gt-200)se("credit");else if(k<gt+100)se("dissolve");else if(k<dt)se("climb");else if(r&&t.dataset.card==="hidden"&&!["letter-in","writing"].includes(F))P=void 0,se("awaiting-letter");else if(k<dt+qi)se("letter-in");else{se("writing"),me??=n;const L=n-me;h.setElapsed(L),L>=(h.total??2e3)&&Ue()}}Es(n,m),requestAnimationFrame(bi)}function ge(n){(P!==void 0||F==="awaiting-letter")&&Ue(),nt(n)}const Qt=n=>`${ie("photo")} ${n+1}`;function ut(n){if(!D[n])return;W=n;const m=o("memory-image");m.src=D[n],m.alt=Qt(n),o("memory-counter").value=`${n+1} / ${D.length}`,o("memory-previous").hidden=o("memory-next").hidden=D.length<2,d.open||d.showModal()}async function xi(n){const m=++te,k=(await Promise.all(n.map(B=>typeof B=="object"?B.url:i.url(B)))).filter(Boolean);if(m!==te)return;D=k;const L=D.map((B,Z)=>{const ce=document.createElement("button");ce.type="button",ce.className="memory-orb",ce.dataset.index=Z,ce.setAttribute("aria-label",Qt(Z));const _t=new Image;return _t.src=B,_t.alt="",ce.append(_t),ce.addEventListener("click",()=>ut(Z)),ce});f.replaceChildren(...L),M?.setOrbs(L)}function Cs(n,m,k={}){const L=y,B=S;S={...S,...k},y=We(n),y.shape.length&&(yi=y.shape),L.language!==y.language&&Ie(),(L.topper!==y.topper||y.topper==="custom"&&B.shape!==S.shape)&&M?.setTopper(y.topper,rt()),M?.setColors(y.colors),Et(),ot(),(L.background!==y.background||B.background!==S.background)&&St(y.background),(L.track!==y.track||B.music!==S.music)&&u.hasAttribute("src")&&at(y.track,!u.paused),m&&xi(m)}o("gift-palette").addEventListener("change",n=>{const m=n.target.value,k=Ke[m]??y.colors;ke({palette:m,colors:k}),M?.setColors(k)});for(const n of["gift-low","gift-high"])o(n).addEventListener("input",()=>{const m=[o("gift-low").value,o("gift-high").value];ke({colors:m,palette:"custom"}),M?.setColors(m)});o("gift-ink").addEventListener("change",n=>{Ee[n.target.value]?ke({ink:Ee[n.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",n=>ke({ink:n.target.value})),o("gift-background").addEventListener("change",n=>{ke({background:n.target.value}),St(y.background)}),o("gift-track").addEventListener("change",n=>{ke({track:n.target.value}),at(y.track,!u.paused)}),o("gift-topper").addEventListener("change",n=>{ke({topper:n.target.value}),M?.setTopper(y.topper,rt())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{g.hidden=!g.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!g.hidden))}),o("play-audio").addEventListener("click",()=>{ze(),u.paused?at(y.track,!0):u.pause()}),u.addEventListener("play",Lt),u.addEventListener("pause",Lt),u.addEventListener("error",()=>ze("muteError")),o("skip-show").addEventListener("click",Ue),o("replay-show").addEventListener("click",ct),o("shape-heart").addEventListener("click",()=>ge(Q==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>ge(Q==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>M?.resetView()),o("gesture-toggle").addEventListener("click",()=>E?Pe():p.showModal()),o("start-camera").addEventListener("click",()=>{p.close(),Ls()}),o("stop-camera").addEventListener("click",Pe),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>p.close()),o("memory-close").addEventListener("click",()=>d.close()),o("memory-previous").addEventListener("click",()=>ut((W+D.length-1)%D.length)),o("memory-next").addEventListener("click",()=>ut((W+1)%D.length)),d.addEventListener("click",n=>{n.target===d&&d.close()}),d.addEventListener("keydown",n=>{n.key==="ArrowLeft"&&o("memory-previous").click(),n.key==="ArrowRight"&&o("memory-next").click()}),d.addEventListener("close",()=>lt(null));const Qe=o("gift-world"),le=new Map;let Ge,_e,Mi=-1/0;const ki=()=>{const[n,m]=[...le.values()];return Math.hypot(n.x-m.x,n.y-m.y)};Qe.addEventListener("pointerdown",n=>{E||n.button!==0||(Qe.setPointerCapture(n.pointerId),le.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t0:n.timeStamp}),Ge=le.size===2?ki():void 0)}),Qe.addEventListener("pointermove",n=>{if(!M||E)return;const m=le.get(n.pointerId);if(!m){M.pointer=(n.offsetX/l.clientWidth-.5)*2;return}const[k,L]=[n.clientX-m.x,n.clientY-m.y];if(m.x=n.clientX,m.y=n.clientY,le.size===2&&Ge){const B=ki();M.zoomBy(-Math.log(B/Ge)/85e-5),Ge=B}else le.size===1&&(r?Math.abs(m.x-m.x0)>Math.abs(m.y-m.y0)&&M.orbitBy(k/l.clientWidth,0):M.orbitBy(k/l.clientWidth,L/l.clientHeight))});const zs=n=>{const m=le.get(n.pointerId);if(!m||(le.delete(n.pointerId),Ge=void 0,n.type!=="pointerup"||n.pointerType!=="touch"||le.size))return;const k=Math.hypot(n.clientX-m.x0,n.clientY-m.y0);n.timeStamp-m.t0<280&&k<14&&(_e&&n.timeStamp-_e.t<340&&Math.hypot(n.clientX-_e.x,n.clientY-_e.y)<40?(_e=void 0,Mi=n.timeStamp,ge(Q==="cloud"?"tree":"cloud")):_e={t:n.timeStamp,x:n.clientX,y:n.clientY})};for(const n of["pointerup","pointercancel","lostpointercapture"])Qe.addEventListener(n,zs);if(r){let n;v.addEventListener("click",()=>wi(!0)),t.addEventListener("touchstart",m=>{n=m.touches.length===1?{x:m.touches[0].clientX,y:m.touches[0].clientY,t:m.timeStamp}:void 0},{passive:!0}),t.addEventListener("touchend",m=>{const k=m.changedTouches[0];if(!n||!k||m.touches.length)return;const L=k.clientX-n.x,B=k.clientY-n.y,Z=m.timeStamp-n.t>900;n=void 0,!(Z||Math.abs(B)<56||Math.abs(B)<Math.abs(L)*1.6)&&(["credit","dissolve","climb"].includes(F)||d.open||wi(B<0))},{passive:!0})}l.addEventListener("wheel",n=>{!M||n.ctrlKey||n.target.closest(".gift-dock")||(n.preventDefault(),M.zoomBy(n.deltaY*(n.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",n=>{n.timeStamp-Mi<800||!E&&!n.target.closest("button, .gift-dock")&&ge(Q==="cloud"?"tree":"cloud")}),Qe.addEventListener("contextmenu",n=>{E||(n.preventDefault(),ge(Q==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Pe);function Si(n){t.dataset.view=n?"preview":"studio",o("leave-preview").hidden=!n,n?vi():(Ue(),Pe(),nt("tree"),u.pause())}o("leave-preview")?.addEventListener("click",()=>Si(!1)),Ie(),Et(),ot(),nt("tree"),St(y.background),xi(y.photos),a||vi();const Ps=eo(i).then(()=>ot());return requestAnimationFrame(bi),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{const n=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0;M=new ds(l,Qe,{...s.performance,phone:r,materialPreset:n}),M.setTopper(y.topper,rt()),M.setColors(y.colors,!0),M.setBackground(y.background),M.setState(Q),M.setOrbs([...f.children]),P!==void 0&&M.replay(P),s.profile&&s.profile(M)}catch(n){console.warn(n),o("stage-error").hidden=!1}})),{preview:Si,setData:Cs,setMedians(n){O=n,ot()},fontsReady:Ps,get data(){return y}}}const ma="everlight-card",gs="photos",et="media";let Ht;function ga(){return Ht??=new Promise((t,e)=>{const i=indexedDB.open(ma,2);i.onupgradeneeded=s=>{s.oldVersion<1&&i.result.createObjectStore(gs,{keyPath:"id"}),s.oldVersion<2&&i.result.createObjectStore(et)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw Ht=null,t}),Ht}async function be(t,e,i=gs){const s=await ga();return new Promise((a,r)=>{const o=s.transaction(i,t),l=e(o.objectStore(i));o.oncomplete=()=>a(l?.result),o.onabort=()=>r(o.error)})}function va(){return be("readonly",t=>t.getAll())}function ya(t){return be("readwrite",e=>t.forEach(i=>e.put(i)))}function wa(t){return be("readwrite",e=>e.delete(t))}function ba(){return be("readwrite",t=>t.clear())}function xa(){return be("readonly",t=>t.get("background"),et)}function Ma(t){return be("readwrite",e=>e.put(t,"background"),et)}function ka(){return be("readonly",t=>t.get("music"),et)}function Sa(t){return be("readwrite",e=>e.put(t,"music"),et)}async function vs(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),s=Math.min(1,e/Math.max(i.width,i.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i.width*s)),a.height=Math.max(1,Math.round(i.height*s)),a.getContext("2d").drawImage(i,0,0,a.width,a.height),i.close();const r=await new Promise(o=>a.toBlob(o,"image/webp",.87));if(!r)throw new Error("Photo encoding failed");return r}async function Aa(t,e){const i=await vs(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),a=>a.toString(16)).join("-"),name:t.name,order:e,blob:i}}const Ta=document.getElementById("app"),ys="everlight-letter",La=new URL("/everlight/",document.baseURI),ui={url:t=>new URL(t,La).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},Ea={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function Ca(){try{return JSON.parse(localStorage.getItem(ys))??{}}catch{return{}}}let ve=Ca(),ee=ve.language==="zh"?"zh":"en",$=We({...ve,colors:ve.colors??Ke.rose,background:ve.background||"night"}),ye=[],U={shape:$.shape},hi=!1,q=!1,oe=!1,G="",ws,jt;const Ne=t=>Ea[t]?.[ee==="zh"?1:0]??"",Mt=fa(Ta,$,ui,{creator:!0,onSettings(t){$=t,pi(),bs()},...za()});function za(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const Wi=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,qt=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${H(e)}<span data-studio="${i}"></span></button>`,kt=document.getElementById("studio-slot");kt.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${Wi("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${Wi("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(Ee).map(([t,e])=>`<button type="button" class="ink-swatch" data-ink="${e}" style="--swatch:${e}"><span data-studio="${t}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${H(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${qt("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${qt("add-background","moon","background")}
        ${qt("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    </div>
    <div class="studio-footer">
      <div class="studio-actions">
        <button type="button" class="studio-quiet" id="studio-preview">${H("play")}<span data-studio="preview"></span></button>
        <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${H("arrow")}</button>
      </div>
      <p class="studio-status" id="studio-status" role="status" hidden></p>
      <p class="studio-privacy">${H("lock")}<span data-studio="privacy"></span></p>
    </div>
  </form>`;const A=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])A(t).value=typeof ve[e]=="string"?ve[e]:"";let tt=bt.templates.find(({id:t,[ee]:e})=>t===ve.template&&e===A("message").value)?.id;function di(){return We({...$,language:ee,to:A("recipient").value,message:A("message").value,signature:A("signature").value,shape:U.shape})}function bs(){try{const t=di();localStorage.setItem(ys,JSON.stringify({language:ee,to:A("recipient").value,message:A("message").value,signature:A("signature").value,template:tt,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track,ink:t.ink}))}catch{}}function we(){A("export-gift").disabled=!hi||q||oe,A("studio-preview").disabled=q||oe,A("studio-status").hidden=!G&&!oe,A("studio-status").textContent=Ne(oe?"working":G),A("add-background").classList.toggle("attached",!!U.backgroundBlob),A("add-music").classList.toggle("attached",!!U.musicBlob)}function Pa(){kt.querySelectorAll("[data-ink]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.ink===$.ink))),A("studio-ink").value=$.ink}function pi(){Pa(),kt.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===$.topper))})}function xs(){kt.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=Ne(e.dataset.studio)});const t=A("blessing-template");t.setAttribute("aria-label",Ne("template")),t.replaceChildren(new Option(Ne("template"),""),...bt.templates.map(e=>new Option(e.label[ee],e.id))),t.value=tt||"",A("studio-language").textContent=ee==="zh"?"English":"中文",document.title=ee==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",we(),pi()}function xe(t=!1){$=di(),bs(),Mt.setData($,t?ye:void 0,{background:U.background,music:U.music,shape:U.shape}),pi()}function Qa(){const t=A("studio-photos"),e=ye.map((i,s)=>{const a=document.createElement("div"),r=new Image;r.src=i.url,r.alt="";const o=document.createElement("button");return o.type="button",o.dataset.removePhoto=i.id,o.innerHTML=H("close"),o.setAttribute("aria-label",`${Ne("remove")} ${s+1}`),a.append(r,o),a});t.replaceChildren(...e),A("clear-photos").hidden=!ye.length}function fi(){return jt??=ui.blob(Ks).then(ha).then(t=>(ws=t,Mt.setMedians(t),t)).catch(t=>{throw jt=void 0,t}),jt}function yt(t,e){U[t]&&URL.revokeObjectURL(U[t]),U[t]=e?URL.createObjectURL(e):void 0,U[`${t}Blob`]=e}function Re(){xe(!0),Qa(),we()}const mi=Promise.allSettled([va(),xa(),ka()]).then(([t,e,i])=>{if(t.status==="fulfilled"?ye=t.value.sort((s,a)=>s.order-a.order).map(s=>({...s,url:URL.createObjectURL(s.blob)})):G="storage",e.status==="fulfilled"&&e.value){if(yt("background",e.value),$.background==="night"&&!ve.background)try{localStorage.getItem("everlight-background")==="custom"&&($.background="custom")}catch{}}else $.background==="custom"&&($.background="night");i.status==="fulfilled"&&i.value?.blob?(yt("music",i.value.blob),U.musicExtension=i.value.extension):$.track==="custom"&&($.track="track1"),hi=!0,Re()});async function Ms(t){if(!(!t.length||q||oe)){q=!0,G="",we();try{await mi;const e=[];for(const[i,s]of Array.from(t).entries())try{e.push(await Aa(s,Date.now()+i))}catch{G="badImage"}try{await ya(e)}catch{G="storage"}ye.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{q=!1,Re()}}}async function ks(t){if(!(q||oe)){q=!0,we();try{await mi,t?await wa(t):await ba(),ye=ye.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{G="storage"}finally{q=!1,Re()}}}for(const t of["recipient","message","signature"])A(t).addEventListener("input",()=>{t==="message"&&(tt=void 0,A("blessing-template").value=""),xe()});A("studio-language").addEventListener("click",()=>{ee=ee==="en"?"zh":"en";const t=bt.templates.find(({id:e})=>e===tt);t&&(A("message").value=t[ee]),xs(),Re()});A("blessing-template").addEventListener("change",t=>{const e=bt.templates.find(({id:i})=>i===t.target.value);e&&(tt=e.id,A("message").value=e[ee],xe())});A("studio-inks").addEventListener("click",t=>{const e=t.target.closest("[data-ink]")?.dataset.ink;e&&($.ink=e,xe())});A("studio-ink").addEventListener("input",t=>{$.ink=t.target.value,xe()});A("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?A("shape-file").click():($.topper=e,xe()))});A("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){q=!0,we();try{U.shape=await Bo(e),$.topper="custom",G=""}catch{G="badShape"}finally{q=!1,Re()}}});A("add-photos").addEventListener("click",()=>A("photo-input").click());A("photo-input").addEventListener("change",t=>{Ms(Array.from(t.target.files)),t.target.value=""});A("add-photos").addEventListener("dragover",t=>t.preventDefault());A("add-photos").addEventListener("drop",t=>{t.preventDefault(),Ms(t.dataTransfer.files)});A("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&ks(e.dataset.removePhoto)});A("clear-photos").addEventListener("click",()=>ks());for(const t of["background","music"])A(`add-${t}`).addEventListener("click",()=>A(`custom-${t}`).click()),A(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||q||oe)){q=!0,we(),G="";try{if(await mi,t==="background"){const s=await vs(i,1920);yt(t,s),$.background="custom",await Ma(s).catch(()=>{G="storage"})}else{const{audioExtension:s}=await si(async()=>{const{audioExtension:r}=await import("./export-folder-DJ9LlwD9.js");return{audioExtension:r}},__vite__mapDeps([0,1,2])),a=s(i);if(!a)throw new Error("Unsupported audio");yt(t,i),U.musicExtension=a,$.track="custom",await Sa({blob:i,extension:a}).catch(()=>{G="storage"})}}catch{G=t==="music"?"badAudio":"badImage"}finally{q=!1,Re()}}});A("studio-preview").addEventListener("click",()=>{xe(),fi().catch(()=>{}),Mt.preview(!0)});A("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!(q||oe||!hi)){G="",oe=!0,we();try{const e=di(),i=[...ye],s={background:e.background==="custom"?U.backgroundBlob:void 0,music:e.track==="custom"?U.musicBlob:void 0,musicExtension:U.musicExtension},[{exportFolder:a},r,o]=await Promise.all([si(()=>import("./export-folder-DJ9LlwD9.js"),__vite__mapDeps([0,1,2])),fi(),Xo(e).catch(l=>{console.warn("Could not capture poster artwork.",l)})]);await a(e,i,s,r,ui,o),G="done"}catch(e){console.error(e),G="exportError"}finally{oe=!1,we()}}});xs();xe();ws||fi().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&Mt.preview(!0);export{Fa as a,ai as b,to as c,Zs as f,We as g,io as l,$a as s,oi as t,ht as v};
