const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-BLRs2EWP.js","assets/three-renderer-9xbYMEIY.js","assets/three-core-DbLzILxh.js"])))=>i.map(i=>d[i]);
import{S as eo,P as to,W as io}from"./three-renderer-9xbYMEIY.js";import{i as ve,az as U,cg as Dt,ay as j,V as P,bJ as ae,ch as Ce,ci as gs,C as Ze,cj as pt,ck as so,cl as Oi,D as yi,cm as oo,cn as wi,co as ji,cp as ao,cq as ro,cr as no,cs as lo,o as ft,ct as Wi,cu as Ni,cv as bi,m as Y,aN as et,j as Kt,cw as co,cx as Rt,cy as qi,c4 as pi,d as uo,aC as ho,al as Vi,H as po,T as vs,X as ys,B as fo,P as mo}from"./three-core-DbLzILxh.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function i(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=i(a);fetch(a.href,r)}})();const go="modulepreload",vo=function(t){return"/everlight/"+t},Xi={},xi=function(e,i,s){let a=Promise.resolve();if(i&&i.length>0){let l=function(p){return Promise.all(p.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");a=l(i.map(p=>{if(p=vo(p),p in Xi)return;Xi[p]=!0;const f=p.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${h}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":go,f||(d.as="script"),d.crossOrigin="",d.href=p,c&&d.setAttribute("nonce",c),document.head.appendChild(d),f)return new Promise((u,g)=>{d.addEventListener("load",u),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${p}`)))})}))}function r(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return a.then(o=>{for(const c of o||[])c.status==="rejected"&&r(c.reason);return e().catch(r)})},yo=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],$t={templates:yo},wo={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},bo="fonts/hanzi-medians.bin",zt={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},xo="vision/hand-worker.mjs",br=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Mo(t){return Promise.allSettled(Object.entries(wo).map(async([e,i])=>{const s=await t.url(i);if(!s)return;const a=new FontFace(e,`url("${s}")`);document.fonts.add(await a.load())}))}const Mi={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},Je={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Ie={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},ki={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},ko={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function Ft(t,e){return ko[e]?.[t==="zh"?1:0]??""}function So(t){const e=t.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${t.to||Ft(e,"friend")},`},{role:"message",text:t.message||Ft(e,"blessing")},{role:"from",text:t.signature||Ft(e,"signature")}]}const Zt=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",Jt=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),To=["star","heart","snowflake","custom"];function ut(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(a=>Array.isArray(a)&&a.length===2&&a.every(r=>Number.isFinite(r)&&Math.abs(r)<=1)):[],i=To.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"star",s=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(a=>/^#[0-9a-f]{6}$/i.test(a))?[...t.colors]:Je.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:Zt(t.to,64),message:Zt(t.message,600),signature:Zt(t.signature,64),topper:i,shape:e,colors:s,palette:Jt(Je,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:Jt(ki,t.background)||t.background==="custom"?t.background:"night",track:Jt(Mi,t.track)||t.track==="custom"?t.track:"track1",ink:typeof t.ink=="string"&&/^#[0-9a-f]{6}$/i.test(t.ink)?t.ink.toLowerCase():Ie.gold,photos:Array.isArray(t.photos)?t.photos.filter(a=>/^photo-\d+$/u.test(a)):[]}}function Yi(t){t?.getTracks().forEach(e=>e.stop())}class Lo{constructor(e,i,s,a){this.video=e,this.resolveSource=i,this.onState=s,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const s=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return Yi(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:i})=>{this.worker!==e||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await xi(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const i=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(e,i)}queueFrame(){const e=i=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=s&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,e);this.deliver(s,e)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,e))}async sendFrame(e,i){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:s,time:i},[s]),s=void 0}catch{this.worker===e&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Yi(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const zo=300,Se=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function Ki(t,e,i){const s=e.x-t.x,a=e.y-t.y,r=(e.z??0)-(t.z??0),o=i.x-e.x,c=i.y-e.y,l=(i.z??0)-(e.z??0),p=Math.hypot(s,a,r)*Math.hypot(o,c,l);return p?(s*o+a*c+r*l)/p:-1}function Ao(t){if(!t||t.length!==21)return null;const e=t[0],i=Se(t[5],t[17]),s=Se(e,t[9]);if(s<.025)return null;const[a,r,o,c]=[5,9,13,17].map(p=>{const[f,h,d,u]=t.slice(p,p+4);return Ki(f,h,u)>.54&&Ki(h,d,u)>.36&&Se(e,u)>Se(e,h)+s*.12}),l=Se(t[8],t[12])>i*.29;return a&&r&&o&&c?"palm":a&&r&&!o&&!c&&l?"peace":a&&!r&&!o&&!c?"point":!a&&!r&&!o&&!c&&[8,12,16,20].every(p=>Se(t[p],t[9])<s*.9)?"fist":null}class ws{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=zo&&(this.sent=!0,this.trigger(e))}}const Zi=200,Co=.035,Po=t=>Math.max(0,Math.min(1,t));function Ji(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,s)=>i+t[s].x,0)/e.length,y:e.reduce((i,s)=>i+t[s].y,0)/e.length}}class Eo{constructor({onPose:e,onOrbit:i,onScale:s,onLost:a}){this.hold=new ws(e),this.onOrbit=i,this.onScale=s,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,s,a){this.lastSample!==null&&i-this.lastSample>Zi&&this.lose();const r=e.filter(h=>h.length===21),o=Math.min(r.length,2);if(this.lastSample=i,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=i,o||this.onLost()),!o||i-this.topologySince<65)return;const c=Ji(r[0]);if(o===2){const h=Math.max(.1,Se(c,Ji(r[1])));!a&&this.span&&Math.abs(Math.log(h/this.span))>.025&&(this.onScale(h/this.span),this.span=h),this.span??=h;return}const l=Ao(r[0]),p=s&&l==="point";if(l!==this.lastPose&&(this.firedPose=null),this.lastPose=l,this.anchor??=c,this.center??=c,Se(c,this.anchor)>Co){const h=i<this.movingUntil?this.center:this.anchor;!p&&!a&&this.onOrbit(c.x-h.x,c.y-h.y),this.anchor=c,this.movingUntil=i+110}else i<this.movingUntil&&Se(c,this.center)>.009&&(!p&&!a&&this.onOrbit(c.x-this.center.x,c.y-this.center.y),this.anchor=c,this.movingUntil=i+110);this.center=c;const f=i>=this.movingUntil&&l!=="point"&&l!==this.firedPose;if(this.hold.update(f?l:null,i),this.hold.sent&&(this.firedPose=l),p){const h=r[0][8],d=u=>Po((u-.12)/.76);this.pointTarget={x:d(1-h.x),y:d(h.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>Zi&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}function bs(t,e=!1){const i=t[0].index!==null,s=new Set(Object.keys(t[0].attributes)),a=new Set(Object.keys(t[0].morphAttributes)),r={},o={},c=t[0].morphTargetsRelative,l=new ve;let p=0;for(let f=0;f<t.length;++f){const h=t[f];let d=0;if(i!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!a.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(e){let u;if(i)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(p,u,f),p+=u}}if(i){let f=0;const h=[];for(let d=0;d<t.length;++d){const u=t[d].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+f);f+=t[d].attributes.position.count}l.setIndex(h)}for(const f in r){const h=es(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<h;++d){const u=[];for(let m=0;m<o[f].length;++m)u.push(o[f][m][d]);const g=es(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function es(t){let e,i,s,a=-1,r=0;for(let p=0;p<t.length;++p){const f=t[p];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=f.itemSize),i!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=f.normalized),s!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=f.gpuType),a!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*i}const o=new e(r),c=new U(o,i,s);let l=0;for(let p=0;p<t.length;++p){const f=t[p];if(f.isInterleavedBufferAttribute){const h=l/i;for(let d=0,u=f.count;d<u;d++)for(let g=0;g<i;g++){const m=f.getComponent(d,g);c.setComponent(d+h,g,m)}}else o.set(f.array,l);l+=f.count*i}return a!==void 0&&(c.gpuType=a),c}function xs(t,e,i=new Float32Array(t.length)){const s=new ve;s.setAttribute("position",new U(i,3).setUsage(Dt)),s.setAttribute("style",new U(t,3)),s.setAttribute("hue",new U(e,3)),s.setAttribute("visibility",new U(new Float32Array(t.length/3).fill(1),1).setUsage(Dt));const a=new j({transparent:!0,depthWrite:!1,depthTest:!0,blending:ae,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new P(1,1,1)},uFloor:{value:.18}},vertexShader:`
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
        // Crisp four-point diamond starburst: sharp slender beams, bright pinpoint core, subtle halo.
        float beam = exp(-abs(p.x) * 20. - abs(p.y) * 2.8) + exp(-abs(p.y) * 20. - abs(p.x) * 2.8);
        float diagonal = exp(-abs(p.x + p.y) * 26. - abs(p.x - p.y) * 8.) + exp(-abs(p.x - p.y) * 26. - abs(p.x + p.y) * 8.);
        float halo = exp(-r * r * 16.) * .26;
        float core = exp(-r * r * 62.) * 1.3;
        vec3 color = mix(vHue * uTint, vec3(1., .975, .95), min(1., core * 1.1));
        gl_FragColor = vec4(color * 1.48, (core + halo + beam * 1.05 + diagonal * .18) * vLight * (1. - smoothstep(.78, 1., r)));
      }`}),r=new Ce(s,a);return r.frustumCulled=!1,r.renderOrder=2,r}const mt=10,V=-3.43;function Fo(t){const e=Math.min(1,Math.max(0,t/(mt-1))),i=2.98*(1-e)**1.04+.09;return{attach:-2.02+5.1*e**.97+.13*(1-e)**4,reach:i,droop:.09+.165*i,branches:13-Math.floor(t*.7)}}function Ms(t,e,i){const{attach:s,reach:a,droop:r}=Fo(t),o=Math.max(0,(e-.68)/.32),c=a*e,l=s-r*(.08*e+.58*e**1.95+.34*o*o);return[Math.cos(i)*c,l,Math.sin(i)*c]}const ks=`
  const float TIERS = ${mt}.;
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
  }`,Do="iceCrystal",ts={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function fi(t,{phone:e=!1,phoneOpacity:i=.34,core:s=null,coreStrength:a=1,rim:r="#cfe6ff",rimStrength:o=1}={}){const c={...t.glass};e&&Object.assign(c,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:i});const l=new gs({...c,flatShading:!0,depthWrite:!1}),p=new Ze(r),f=new Ze(t.spark.color).multiplyScalar(s?t.spark.intensity*a:0);return l.userData.rimColor=p,l.userData.coreColor=f,l.onBeforeCompile=h=>{h.uniforms.uRim={value:p},h.uniforms.uCore={value:f},h.uniforms.uCoreY={value:s??0},h.uniforms.uRimStrength={value:o},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uCoreY;
varying vec4 vCore;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCore = vec4((modelViewMatrix * instanceMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(instanceMatrix[0].xyz));
        #else
          vCore = vec4((modelViewMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(modelMatrix[0].xyz));
        #endif`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),h.fragmentShader=h.fragmentShader.replace("#include <transmission_fragment>",eo.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),e&&(h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},l.customProgramCacheKey=()=>`crystal-${e}-${!!s}`,l}const Si=Math.PI*2,{lerp:lt,smoothstep:ei}=bi,Qt=.224,Qo=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],_e=[7,6,6,5,5,4,3,2,1].flatMap((t,e)=>Array.from({length:t},(i,s)=>{const a=(s+.5+.3*Math.sin(e*2.1+s))*Si/t+e*1.31+.4,[r,o,c]=Ms(e,.8+.08*(s%2),a),l=(.56+.07*((s+e*2)%4))*(1-e*.035);return{height:(o+3.4)/6.6,angle:a,size:l,radius:Math.hypot(r,c)+.02,y:o,kind:(s+e)%4,color:(s+e*2)%3}}));function is(t,e,i){for(let s=0;s<10;s++){const a=(s%2?.056:.113)*e,r=s*Si/10*(i?-1:1)+Math.PI/2;s===0?t.moveTo(Math.cos(r)*a,Math.sin(r)*a):t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}return t.closePath(),t}function Ss(t=!1){const e=is(new ao,t?1.12:.92);return t&&e.holes.push(is(new ro,.86,!0)),new no(e,{depth:t?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:t?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function _o(){const t=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new lo(t.map(([e,i])=>new ft(e,i)),20)}function Bo(t){const e=new Wi(.024,.028,.027,9).translate(0,.106,0),i=new Wi(.0038,.0038,Qt-.113,5).translate(0,(Qt+.113)/2,0),s=new Ni(.02,.0036,5,12).translate(0,.136,0),a=[e,i,s];t===2&&a.push(Ss(!0)),t===3&&a.push(new Ni(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new wi(.023,10,7).translate(0,-.093,0));const r=a.map(c=>c.index?c.toNonIndexed():c),o=bs(r);for(const c of new Set([...a,...r]))c.dispose();return o}class Ro extends pt{constructor(e,i=!1){super(),this.pose=new so,this.anchors=new Float32Array(_e.length*3),this.flares=xs(Float32Array.from(_e.flatMap(({size:c},l)=>[l*1.873,62*c+18,.9+l%9*.17])),Float32Array.from(_e.flatMap(({color:c})=>Qo[c])));const s=new Oi({color:e.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),a=fi({...e,glass:{...e.glass,thickness:.13,envMapIntensity:1.5}},{phone:i}),r=new Oi({...e.ribbon,color:e.ornament.rim,side:yi}),o=[new oo(.106,1),new wi(.098,18,14),Ss(),_o()];this.batches=o.map((c,l)=>{const p=_e.flatMap((d,u)=>d.kind===l?[u]:[]),f=new ji(c,l===1?s:a,p.length),h=new ji(Bo(l),r,p.length);return f.frustumCulled=!1,h.frustumCulled=!1,f.instanceMatrix.setUsage(Dt),h.instanceMatrix.setUsage(Dt),l!==1&&p.forEach((d,u)=>f.setColorAt(u,new Ze(e.ornament.crystal[_e[d].color]))),this.add(f,h),{indices:p,mesh:f,trim:h}}),this.flares.material.depthTest=!1,this.flares.material.uniforms.uFloor.value=.42,this.add(this.flares)}update(e,i,s,a,r){const o=ei(a.z,.012,.988),c=ei(a.x,.012,.988);if(this.visible=r>.11&&c>0||o>0,!this.visible)return;this.flares.material.uniforms.uTime.value=e,this.flares.material.uniforms.uAlpha.value=1;const l=this.flares.geometry.attributes.position,p=this.flares.geometry.attributes.visibility,{spin:f,sin:h,cos:d,radiusX:u,radiusZ:g}=s;for(const{indices:m,mesh:v,trim:b}of this.batches)m.forEach((y,k)=>{const{angle:A,radius:S,y:Q,height:T,size:x}=_e[y],z=A+i,E=f+y*Si/_e.length+.75,M=y%2?.88:1.02,C=Math.sin(E)*u*M,B=Math.cos(E)*g*M,R=.36+Math.sin(y*2.4)*1.25+Math.sin(e*.76+y)*.12,F=Math.sin(e*(1.17+y%5*.11)+y*1.873)*lt(.17,.38,o),G=Math.max(ei(r,T+.075,T+.2)*c,o),H=x*G;this.pose.position.set(lt(Math.cos(z)*S,C*d+B*h,o),lt(Q,R,o)+Math.sin(Math.PI*o)*.28,lt(Math.sin(z)*S,B*d-C*h,o)),this.pose.position.toArray(this.anchors,y*3);const $=-z+.42+o*e*.24,re=Math.sin(F)*Qt*H;this.pose.position.x+=Math.cos($)*re,this.pose.position.y-=Math.cos(F)*Qt*H,this.pose.position.z-=Math.sin($)*re,this.pose.rotation.set(0,$,F,"YXZ"),this.pose.scale.setScalar(H),this.pose.updateMatrix(),v.setMatrixAt(k,this.pose.matrix),b.setMatrixAt(k,this.pose.matrix),l.setXYZ(y,this.pose.position.x+h*.125*H,this.pose.position.y+.013,this.pose.position.z+d*.125*H),p.setX(y,G*lt(1,.59+.41*(1+Math.cos(E))/2,o))}),v.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=!0;l.needsUpdate=p.needsUpdate=!0}}const Xe=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],Ye=2*Math.PI,$o=new P(0,1,0),mi=[.04,.53,.16,.66,.36],ss=t=>(mi[t]??(t-mi.length)*.382+.13)*Ye/Xe[t][2];function At(t,e,i,s){const a=t.clone().lerp(e,s);return a.y+=i*Math.sin(Math.PI*s),a}function ti({positions:t,normals:e,styles:i}){const s=new ve;return s.setAttribute("position",new Kt(t,3)),e&&s.setAttribute("normal",new Kt(e,3)),s.setAttribute("style",new Kt(i,2)),s}function os(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Io(t){const e=os(27199),i=os(10871),s={positions:[],normals:[],styles:[]},a={positions:[],normals:[],styles:[]},r={positions:[],styles:[]};function o(h,d,u,g,m,v=0){const b=u.clone().sub(d).cross(g.clone().sub(d)).normalize();for(const y of[d,u,g])h.positions.push(y.x,y.y,y.z),h.normals.push(b.x,b.y,b.z),h.styles.push(m,v)}function c(h,d,u,g){const m=Array.from({length:g},(b,y)=>.98+.1*Math.cos(y*Ye*3/g+.19));let v;for(let b=0;b<=u;b++){const y=b/u,k=h(y),A=h(Math.min(1,y+.02)).sub(h(Math.max(0,y-.02))).normalize(),S=(Math.abs(A.y)>.9?new P(1,0,0):$o).clone().cross(A).normalize(),Q=A.clone().cross(S),T=m.map((x,z)=>{const E=z*Ye/g,M=d(y)*x*(1+.08*Math.sin(y*31+z*2.1));return k.clone().addScaledVector(S,Math.cos(E)*M).addScaledVector(Q,Math.sin(E)*M)});if(v)for(let x=0;x<g;x++){const z=(x+1)%g,E=.3+.48*m[x]+.16*i();o(s,v[x],T[x],T[z],E),o(s,v[x],T[z],v[z],E)}v=T}}function l(h,d,u,g,m,v){const b=h.clone().add(d),y=b.y-V;y<.083&&(b.y=V+Math.max(0,.093*Math.exp((y-.083)/.083)-.01));const k=h.clone().lerp(b,.28),A=u.clone().multiplyScalar(g),S=k.clone().sub(A),Q=k.clone().add(A);if(o(a,h,S,Q,m*.79,v*.59),o(a,S,b,Q,m,v),v>.18){const T=t?2:4;for(let x=0;x<T;x++){const z=.18+.8*i()**.65,E=h.clone().lerp(b,z).addScaledVector(A,(i()-.5)*Math.sin(z*Math.PI)*1.7);r.positions.push(E.x,E.y+.008+i()*.014,E.z),r.styles.push(.28+.72*v*(.43+.57*i())*(.57+.43*z),i())}}}function p(h,d,u,g,m,v,b=1,y=!1){const k=T=>At(h,d,u,T),A=d.clone().sub(h).normalize(),S=new P(-A.z,0,A.x).normalize(),Q=Math.min(g,h.distanceTo(d)*1.67);c(k,T=>Q*(.025*(1-T)**1.5+.003),t?2:3,5);for(let T=0;T<v;T++){const x=(T+.5)/v,z=k(x+Math.sin(T*2.39996)*.11/v),E=(.27-.17*x)*Q*(.62+.38*Math.sin(Math.PI*x)**.62);for(const M of[-1,1])for(let C=0;C<3;C++){const B=A.clone().multiplyScalar(E*(.62+.075*((T+C)%3))).addScaledVector(S,M*E*(.89-.16*C));B.y+=E*(.38-.37*C),y&&C===2&&(B.y-=.205*x**5),B.applyAxisAngle(A,Math.sin(T*2.39996+C*1.53+M*1.91)*.14);const R=new P(-B.z,.16*M*E,B.x).normalize(),F=m*(.73+.27*i()),G=F*(C===0?.98:C===1?.58:.19)*(.45+.55*x)*b;l(z,B,R,E*(.081-.011*C),F,G)}}}const f=h=>new P(.052*Math.sin(h*8)*h,V+h*6.54,.065*Math.sin(h*11)*h);c(f,h=>.092*(1-h)**.78+.008+.039*Math.exp(-h*38),42,15),Xe.forEach(([h,d,u],g)=>{const m=f((h-V)/6.54),v=g<mi.length,b=g<2,y=d*(b?.132:v?.179:.2),k=y*.19,A=ss(g),S=g+1;for(let Q=0;Q<u;Q++){const T=Q*Ye/u+A,x=new P(Math.cos(T),0,Math.sin(T)),z=new P(-x.z,0,x.x),E=m.clone().addScaledVector(x,d);E.y-=y;const M=S<Xe.length?.5-.5*Math.cos((T-ss(S))*Xe[S][2]):1,C=(v?.43:.57)+.17*(.5+.5*Math.cos(T+.65))+(v?.44:.34)*M+.08*i(),B=F=>At(m,E,k,F);c(B,F=>d*((v?.018:.033)*(1-F)**1.4+.003),8,7),p(B(v?.43:.54),E,d*.012,d*(v?.76:.92),C,v?t?9:12:t?11:15,1,g===0);const R=4;for(let F=0;F<R;F++)for(const G of[-1,1]){const H=F%2===1,$=F/(R-1),re=v?.044:.025,wt=.21+.61*$+G*re*(1-$),Oe=B(wt),ne=d*(.43-.23*$),de=Oe.clone().addScaledVector(x,ne*(.61+.12*$)).addScaledVector(z,G*ne*.76);de.y-=ne*(b?.202+.11*$:v?.31+.13*$:.44+.14*$),b&&(de.y=Math.max(de.y,V+.112+.09*(1-$)));const le=C*(.74+.26*i());p(Oe,de,ne*.046,d*((v?.74:.84)-.38*$),le*(H?1:v?.68:.8),v?t?5:7:t?7:10);const ie=At(Oe,de,ne*.046,.58),je=ie.clone().lerp(de,H?.71:.43).addScaledVector(z,-G*ne*(H?.28:.2));je.y-=ne*(b?H?.25:.15:H?.38:.22),b&&(je.y=Math.max(je.y,V+(H?.047:.13))),p(ie,je,ne*.025,d*((v?.49:.56)-.22*$),le*(H?1.07:.77),v?t?3:4:t?4:6,H?1.23:.89)}}});for(let h=0;h<Xe.length;h++){const[d,u]=Xe[h];for(let g=0;g<3;g++){const m=g*Ye/3+h*1.618,v=f((d-V)/6.54);v.y+=.1;const b=u*(.24+.16*e()),y=v.clone().add(new P(Math.cos(m)*b,-.21-b*.15,Math.sin(m)*b));p(v,y,.034,u*.6,.59+.26*e(),t?8:12,.86)}}for(let h=0;h<5;h++){const d=2.93+.12*e(),u=f((d-V)/6.54),g=h*2.39996,m=.16+.13*e(),v=u.clone().add(new P(Math.cos(g)*m,-.08-.13*e(),Math.sin(g)*m));p(u,v,.012,.34,.81+.15*e(),t?6:9)}for(const[h,d,u]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let g=0;g<7;g++){const m=u+g*Ye/7+(e()-.5)*.28,v=f((h-V)/6.54);v.y+=(e()-.5)*.16;const b=d*(.76+.34*e()),y=v.clone().add(new P(Math.cos(m)*b,-.14-b*.22,Math.sin(m)*b)),k=.62+.28*e();p(v,y,.026,d*1.09,k,t?8:12,.9);const A=At(v,y,.026,.54),S=A.clone().lerp(y,.68);S.x+=Math.sin(m)*b*.21,S.z-=Math.cos(m)*b*.21,S.y-=.063,p(A,S,.012,d*.58,k*.9,t?5:8,.9)}return[ti(s),ti(a),ti(r)]}const Ti=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function as(t,e,i){return new Y(t,new j({side:yi,uniforms:e,vertexShader:`
      attribute vec2 style;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        vPosition = position;
        vNormal = normal;
        vShade = style.x;
        vSnow = style.y;
        vNear = eye.z - modelViewMatrix[3].z;
        gl_Position = projectionMatrix * eye;
      }`,fragmentShader:`
      uniform float uCover, uBuild;
      uniform vec3 uLow, uHigh;
      varying vec3 vNormal, vPosition;
      varying float vShade, vSnow, vNear;
      ${Ti}
      void main() {
        float visibility = reveal(vPosition.y);
        if (visibility < 1. && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > visibility) discard;
        vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
        float key = max(0., dot(n, normalize(vec3(-.44, .81, .38))));
        float near = smoothstep(-.95, 1.17, vNear);
        ${i?`
          float rill = .84 + .16 * sin(atan(vPosition.z, vPosition.x) * 26. + vPosition.y * 6.);
          float grain = rill * (.92 + .08 * sin(vPosition.y * 62. + vPosition.x * 93.));
          float water = .56 + .44 * smoothstep(-3.43, -3.17, vPosition.y);
          vec3 color = mix(vec3(.126, .068, .092), vec3(.28, .139, .173), key * .52 + vShade * .26);
          color = mix(color, uLow * vec3(.69, .57, .63), .49 * smoothstep(.22, .62, length(vPosition.xz)));
          gl_FragColor = vec4(color * grain * water, 1.);
        `:`
          vec3 tone = mix(uLow * vec3(.49, .34, .44), uHigh, clamp(vSnow * .78 + key * .20, 0., 1.));
          tone += vec3(1., .85, .81) * (.34 * vSnow * vSnow + .13 * key * vSnow);
          float lower = 1. - smoothstep(.75, 1.65, vPosition.y);
          float exposed = smoothstep(.23, .80, .55 * vShade + .32 * key + .13 * near);
          // The same sprig carries frosted tips above its shaded base and underside.
          vec3 shadow = mix(vec3(.72, .47, .61), vec3(1.06, 1., 1.), exposed);
          float span = mix(2.20, .23, smoothstep(-2.25, 3.04, vPosition.y));
          float inside = 1. - smoothstep(span * .15, span * .61, length(vPosition.xz));
          vec3 occlusion = mix(vec3(1.), vec3(.86, .71, .81), inside * (1. - .58 * exposed));
          gl_FragColor = vec4(tone * mix(vec3(1.), shadow, lower) * occlusion * (.53 + .43 * near), 1.);
        `}
      }`}))}function Ho(t,e){return new Ce(t,new j({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow;
      ${Ti}
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        float near = smoothstep(-1.54, 1.1, eye.z - modelViewMatrix[3].z);
        vShade = style.x * (.54 + .46 * near);
        vShow = reveal(position.y);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = max(1., uDpr * (.88 + 1.57 * pow(style.y, 2.)) * clamp(14.5 / -eye.z, .63, 1.35));
      }`,fragmentShader:`
      uniform vec3 uLow, uHigh;
      varying float vShade, vShow;
      void main() {
        vec2 p = 2. * gl_PointCoord - 1.;
        float d = dot(p, p);
        vec3 tint = mix(uLow * .90, mix(uHigh, vec3(1., .88, .85), .64), clamp((vShade - .08) * 1.94, 0., 1.));
        tint = mix(tint, vec3(1., .90, .87), .29 * smoothstep(.52, .94, vShade));
        float alpha = vShow * (.18 + .82 * smoothstep(.15, .80, vShade)) * exp(-1.8 * d) * (1. - smoothstep(.54, 1., d));
        gl_FragColor = vec4(tint, alpha);
      }`}))}function Go(t){const e=new et(1.45,1.3).rotateX(-Math.PI/2).translate(0,V+.003,0);return new Y(e,new j({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      ${Ti}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}class Uo extends pt{constructor(e,i){super(),this.uniforms={uCover:{value:1},uBuild:i.uBuild,uDpr:i.uDpr,uLow:i.uLow,uHigh:i.uHigh};const[s,a,r]=Io(e);this.add(as(s,this.uniforms,!0),as(a,this.uniforms,!1),Ho(r,this.uniforms),Go(this.uniforms))}update(e){this.visible=e>.001,this.uniforms.uCover.value=e}}const Oo=1e6,Be=1e3,Ts=6,Ke=12,jo=new et(2,2),ii=new co,Wo=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,si=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${ks}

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
    return ${Ts}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${Ke-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${Ke-1}.;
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
  }`;function oi(t,e,i=!1){const s=new Rt,a=new j({glslVersion:pi,uniforms:e,vertexShader:Wo,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?ae:ho,transparent:i}),r=new Y(jo,a);return r.frustumCulled=!1,s.add(r),s}function ai(t,e,i){return new uo(t,e,{depthBuffer:!1,...i})}class No{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new P(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new P(.69,.11,.34)},uHigh:{value:new P(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>ai(Be,Be,{type:po,minFilter:Vi,magFilter:Vi})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=oi(`${si}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${Be} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Rt,this.glowScene.add(this.glow),this.glowBuffer=ai(1,1),this.blurBuffer=ai(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new ft}},this.spread=oi(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new ft}},this.composite=oi(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){const e=new qi,i=[],s=[],a=6,r=7;for(let l=0;l<=r;l++)for(let p=0;p<=a;p++){if(i.push(l/r,p/a*2*Math.PI,0),l===r||p===a)continue;const f=l*(a+1)+p,h=f+a+1;s.push(f,h,f+1,f+1,h,h+1)}e.setAttribute("position",new U(new Float32Array(i),3)),e.setIndex(s);const o=Ts*Ke;e.instanceCount=(mt-1)*o;const c=new Y(e,new j({uniforms:this.uniforms,glslVersion:pi,vertexShader:`${si}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${Ke}.);
          float sprig = mod(index, ${Ke}.);
          bool interior = sprig == ${Ke-1}.;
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
        }`}));return c.frustumCulled=!1,c}createPoints(e){const i=new qi;i.setAttribute("position",new U(new Float32Array(3),3)),i.instanceCount=0;const s={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},a=new j({uniforms:s,glslVersion:pi,transparent:!0,blending:ae,depthTest:!e,depthWrite:!1,vertexShader:`${si}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${Be}, index / ${Be}), 0) : target(id, noise);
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
        }`}),r=new Ce(i,a);return r.frustumCulled=!1,r}resize(e,i,s,a){this.uniforms.uDpr.value=s,this.uniforms.uScreen.value=Math.min(e,i)*s,this.glow.material.uniforms.uGlowDpr.value=a*s,this.glowBuffer.setSize(Math.ceil(e*s*a),Math.ceil(i*s*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,s,a,r){const o=this.renderer,c=this.uniforms.uCanopyBlend.value;if(this.points.visible=c<1,this.boughCores.visible=c<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,c>=1){this.previousCount=0,o.render(e,i);return}if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,Be,Math.ceil(s/Be)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(l),o.render(this.simulation,ii),this.uniforms.uPositions.value=l.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(a),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,i),o.setRenderTarget(this.blurBuffer),o.render(this.spread,ii),o.setRenderTarget(null),o.render(e,i),o.autoClear=!1,o.render(this.composite,ii),o.autoClear=!0}}const ct=new P;function se(t,e,i,s,a,r){const o=2*Math.PI*a/4,c=Math.max(r-2*a,0),l=Math.PI/4;ct.copy(e),ct[s]=0,ct.normalize();const p=.5*o/(o+c),f=1-ct.angleTo(t)/l;return Math.sign(ct[i])===1?f*p:c/(o+c)+p+p*(1-f)}class Li extends vs{constructor(e=1,i=1,s=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(e/2,i/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:s,segments:a,radius:r},o===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const l=new P,p=new P,f=new P(e,i,s).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,m=new P,v=.5/o;for(let b=0,y=0;b<h.length;b+=3,y+=2)switch(l.fromArray(h,b),p.copy(l),p.x-=Math.sign(p.x)*v,p.y-=Math.sign(p.y)*v,p.z-=Math.sign(p.z)*v,p.normalize(),h[b+0]=f.x*Math.sign(l.x)+p.x*r,h[b+1]=f.y*Math.sign(l.y)+p.y*r,h[b+2]=f.z*Math.sign(l.z)+p.z*r,d[b+0]=p.x,d[b+1]=p.y,d[b+2]=p.z,Math.floor(b/g)){case 0:m.set(1,0,0),u[y+0]=se(m,p,"z","y",r,s),u[y+1]=1-se(m,p,"y","z",r,i);break;case 1:m.set(-1,0,0),u[y+0]=1-se(m,p,"z","y",r,s),u[y+1]=1-se(m,p,"y","z",r,i);break;case 2:m.set(0,1,0),u[y+0]=1-se(m,p,"x","z",r,e),u[y+1]=se(m,p,"z","x",r,s);break;case 3:m.set(0,-1,0),u[y+0]=1-se(m,p,"x","z",r,e),u[y+1]=1-se(m,p,"z","x",r,s);break;case 4:m.set(0,0,1),u[y+0]=1-se(m,p,"x","y",r,e),u[y+1]=1-se(m,p,"y","x",r,i);break;case 5:m.set(0,0,-1),u[y+0]=se(m,p,"x","y",r,e),u[y+1]=1-se(m,p,"y","x",r,i);break}}static fromJSON(e){return new Li(e.width,e.height,e.depth,e.segments,e.radius)}}const ke=.642,K=.647,oe=.155,fe=.085,rs=Math.PI/4,{lerp:Ct,smoothstep:ns}=bi,Ge=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(t=>({...t,footprint:.346*Math.hypot(t.size[0],t.size[2])+.042}));function qo(t,e){return Ge.reduce((i,{x:s,z:a,footprint:r})=>Math.max(i,s*t+a*e+r),0)}const Vo=Math.max(...Ge.map(({x:t,z:e,footprint:i})=>Math.hypot(t,e)+i));function ls(t,e,i){const s=[],a=[],r=[],o=[];for(let p=0;p<=t;p++){const f=p/t,[h,d,u,g,m=[0,Math.sin(g),Math.cos(g)]]=e(f);for(let v=0;v<=4;v++){const b=2*v/4-1,y=i(f)*b,k=(1-b*b)*.014*Math.sin(Math.PI*f);s.push(h+m[0]*y,d+m[1]*y+Math.cos(g)*k,u+m[2]*y-Math.sin(g)*k),a.push(b*.5+.5,f);const A=.74+.43*b*b+.15*Math.sin(f*17+b*2.4);if(r.push(A,A*.99,A*.96),p===0||v===4)continue;const S=(p-1)*5+v,Q=S+4+1;o.push(S,S+1,Q,Q,S+1,Q+1)}}const l=new ve;return l.setAttribute("position",new U(new Float32Array(s),3)),l.setAttribute("uv",new U(new Float32Array(a),2)),l.setAttribute("color",new U(new Float32Array(r),3)),l.setIndex(o),l.computeVertexNormals(),l}function cs(t){const e=t.map(s=>s.index?s.toNonIndexed():s),i=bs(e);for(const s of e)s.dispose();for(const s of t)s.index&&s.dispose();return i}function Xo(){const t=(l,p,f,h,d,u,g)=>new Li(l,p,f,2,h).translate(d,u,g),e=ke+.045,i=t(ke,K-oe,ke,.022,0,(K-oe)/2,0),s=i.groups.find(({materialIndex:l})=>l===2),a=[];for(let l=0;l<i.attributes.position.count;l++)(l<s.start||l>=s.start+s.count)&&a.push(l);i.setIndex(a),i.clearGroups();const r=t(e,oe,e,.023,0,K-oe/2+.003,0),o=[t(e,.009,fe,.003,0,K+.005,0),t(fe,.009,e,.003,0,K+.008,0),t(fe,.052,fe*.78,.017,0,K+.03,0)],c=[];for(const l of[-1,1]){const p=l*(ke/2+.004),f=l*(e/2+.003),h=K-oe;o.push(t(.011,h,fe,.004,p,h/2,0),t(fe,h,.011,.004,0,h/2,p),t(.01,oe,fe,.004,f,K-oe/2,0),t(fe,oe,.01,.004,0,K-oe/2,f));for(const u of[.014,h,K-.012]){const g=u>=h?e:ke,m=l*(g/2-.004);c.push(t(g,.009,.009,.003,0,u,m),t(.009,.009,g,.003,m,u,0))}for(const u of[-1,1])c.push(t(.011,h-.018,.011,.003,l*(ke/2-.005),h/2,u*(ke/2-.005))),c.push(t(.008,oe-.027,.008,.003,l*(e/2-.009),K-oe/2,u*(e/2-.009)));const d=l>0?.298:.28;o.push(ls(42,u=>{const g=u*2*Math.PI,m=Math.cos(g),v=Math.sin(g),b=.36,y=Math.cos(b),k=Math.sin(b),A=d*.48,S=.056,Q=-A*m,T=S*v,x=new P(l*(-m*S*y-v*A*k),-m*S*k+v*A*y,.062+.024*Math.cos(g*2)).normalize().toArray();return[l*(.159+Q*y-T*k),K+.079+Q*k+T*y,.064*v+l*.023*(1-m),l*(.35+.71*v),x]},u=>fe*(.28+.14*Math.sin(Math.PI*u))).rotateY(-rs)),o.push(ls(18,u=>[l*u*(d+.014),K+.024+.03*Math.sin(Math.PI*u)-u*u*.019,u*(l>0?.146:.11),l*(.29+u*.53)],u=>fe*(u>.9?.22:.37)).rotateY(-rs))}for(const l of o)l.attributes.color||l.setAttribute("color",new U(new Float32Array(l.attributes.position.count*3).fill(1),3));return{shell:i,lid:r,bands:cs(o),frame:cs(c)}}function Yo(t,e){const i=Math.round(215*e**1.4),s=[],a=[],r=new Ze(t);for(let l=0;l<i;l++){const p=l%3-1,f=l>=i*.8,h=l%2?-1:1,d=l*47%223/223,u=l*61%223/223,g=f?h*(.177+d*.119):(d-.5)*.519+.033*p,m=f?h*(.18+u*.113):(u-.5)*.528+.012*p,v=l*97%223/223,b=f?.068+v*.369:.042+Math.pow(v,1.24)*.435;s.push(g,b,m);const y=l%14===0?10.8:4+l%13*.44;a.push(y*(1-.32*v),l*1.43,.53+.46*(l*11%17)/16,Number(f))}const o=new ve;o.setAttribute("position",new U(new Float32Array(s),3)),o.setAttribute("aStar",new U(new Float32Array(a),4));const c=new Ce(o,new j({transparent:!0,depthWrite:!1,blending:ae,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new P(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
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
      }`}));return c.renderOrder=3,c}function Ko(){const t=ke/2-.015,e=K-oe-.001,i=new vs(t*2,e,t*2).translate(0,e/2,0),s=new Y(i,new j({transparent:!0,depthWrite:!1,blending:ae,uniforms:{uAlpha:{value:0},uTint:{value:new P(1,.77,.69)},uEye:{value:new P}},vertexShader:`varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uTint, uEye;
      varying vec3 vLocal;
      void main() {
        const vec3 boxMin = vec3(-${t.toFixed(4)}, 0., -${t.toFixed(4)});
        const vec3 boxMax = vec3(${t.toFixed(4)}, ${e.toFixed(4)}, ${t.toFixed(4)});
        vec3 ray = normalize(vLocal - uEye);
        vec3 farSide = mix(boxMin, boxMax, step(vec3(0.), ray));
        vec3 distance = abs(farSide - vLocal) / max(vec3(.0001), abs(ray));
        float lengthInGlass = min(distance.x, min(distance.y, distance.z));
        float radiance = 0., coreLight = 0.;
        for (int i = 0; i < 6; i++) {
          vec3 p = vLocal + ray * (lengthInGlass * (float(i) + .5) / 6.);
          float lateral = 1. - smoothstep(.245, ${t.toFixed(4)}, max(abs(p.x), abs(p.z)));
          float headroom = 1. - smoothstep(.27, .50, p.y);
          float center = exp(-5.7 * dot(p.xz, p.xz));
          float fold = .82 + .18 * sin(25. * p.x + 11. * p.y) * sin(23. * p.z - 8. * p.y);
          radiance += center * lateral * headroom * fold;
          coreLight += exp(-19. * p.y) * center * lateral;
        }
        float volume = 1. - exp(-lengthInGlass * (.67 * radiance + .47 * coreLight) / 6.);
        float hot = min(.62, coreLight * lengthInGlass * .26);
        gl_FragColor = vec4(mix(uTint, vec3(1., .94, .84), hot), volume * uAlpha * 1.38);
      }`}));return s.renderOrder=2,s}function Zo(t){const e=new et(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),i=new Y(e,new j({transparent:!0,depthWrite:!1,blending:ae,uniforms:{uAlpha:t,uTint:{value:new P(.91,.66,.61)},uRibbon:{value:new P(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return i.renderOrder=1,i}function Jo(t){const i=new et(2.3,1.15).translate(0,-.575,.2),s=new Y(i,new j({transparent:!0,depthWrite:!1,blending:ae,uniforms:{uAlpha:t,uTint:{value:new P(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return s.renderOrder=1,s}const ea=Xo();class ta extends pt{constructor(e,i,s,a){super(),this.layout=s,this.restAngle=Math.atan2(s.x,s.z),this.restRadius=Math.hypot(s.x,s.z),this.phone=i,this.phase=a*2.4,this.satin=new Ze,this.grounded={value:0},this.contact=Zo(this.grounded),this.longLight=Jo(this.grounded),this.reflection=new pt,this.reflection.position.set(s.x,V,s.z),this.reflection.add(this.contact,this.longLight);const[r,o,c]=s.size,l=Math.sqrt(r*c);this.contact.scale.set(l,1,.66+.34*s.glow),this.longLight.scale.set(l,o,1),this.glass=fi({...e,glass:{...e.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:i,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=fi({...e,glass:{...e.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:i,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new gs({...e.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:yi,vertexColors:!0}),this.frame=new ys({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});const{shell:p,lid:f,bands:h,frame:d}=ea;this.shell=new Y(p,this.glass),this.lid=new Y(f,this.lidGlass),this.ribbon=new Y(h,this.gold),this.edges=new Y(d,this.frame),this.edges.renderOrder=1,this.sparks=Yo(e.spark.color,s.glow),this.lantern=Ko(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(e,i,s){this.gold.color.set(this.layout.ribbon[e?0:i?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(e?"#f4ded8":i?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(e?"#eed2cd":i?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(e?"#f4c3b4":i?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(s).lerp(new P(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(s,.22),this.longLight.material.uniforms.uTint.value.copy(s).lerp(new P(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(s).lerp(new P(1,.84,.72),.72)}update(e,i,s,a,r,o,c){const{x:l,z:p,yaw:f,lean:h,glow:d,rise:u,inner:g,size:[m,v,b]}=this.layout,y=ns(1-a,.012,.988),k=Math.max(r,y),A=this.restAngle+y*s,S=Math.sin(A),Q=Math.cos(A),{sin:T,cos:x,radiusX:z,radiusZ:E}=i,M=S*x-Q*T,C=Q*x+S*T,B=Ct(this.restRadius,z*(g?.73:.99),y),R=Ct(this.restRadius,E*(g?.62:.78),y),F=k*Ct(1,this.phone?.69:.84,y),G=g?y*Ct(1.29,1,y):y,H=h*(1-y),$=f+y*(2*Math.sin(s+this.phase)),re=Math.abs(Math.sin(H))*ke/2*(m*Math.abs(Math.sin($))+b*Math.abs(Math.cos($)))*F;this.position.set(M*B*x+C*R*T,V+re+G*(u+Math.sin(e*.81+this.phase)*.11),C*R*x-M*B*T),this.rotation.set(H,$,0),this.scale.set(m*F,v*F,b*F),this.visible=k>.015,this.grounded.value=d*r*ns(a,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=k*.82,this.lantern.material.uniforms.uAlpha.value=k*(.37+.63*d),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=e,this.contact.material.uniforms.uTime.value=e,this.longLight.material.uniforms.uTime.value=e,this.reflection.rotation.y=Math.atan2(o.x-l*c,o.z-p*c)}}function ia(t,e=!1){const i=new Rt,s=new Y(new wi(20,32,16),new j({side:fo,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));i.add(s);const a=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[g,m,v]of a){const b=new Y(new et(...m),new ys({color:new Ze(...v),side:2}));b.position.fromArray(g),b.lookAt(0,0,0),i.add(b)}const r=e?140:260,o=new Float32Array(r*3),c=new Float32Array(r*3);let l=4127;const p=()=>(l=l*1664525+1013904223>>>0)/4294967296;for(let g=0;g<r;g++){const m=p()*1.4-.45,v=p()*Math.PI*2,b=Math.sqrt(1-m*m)*9;o.set([Math.cos(v)*b,m*9,Math.sin(v)*b],g*3);const y=p()<.7,k=3+p()*9;c.set(y?[k,k*.82,k*.55]:[k*.6,k*.82,k],g*3)}const f=new ve;f.setAttribute("position",new U(o,3)),f.setAttribute("color",new U(c,3));const h=new Ce(f,new j({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));i.add(h);const d=new to(t),u=d.fromScene(i,0,.1,30,{size:e?128:256});return d.dispose(),i.traverse(g=>{g.geometry?.dispose(),g.material?.dispose()}),u}const sa=Math.PI*2;function Ls(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function oa(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const ht=Array.from({length:257},(t,e)=>oa(e/256*sa)),$e=[0];for(let t=1;t<ht.length;t++){const[e,i]=ht[t],[s,a]=ht[t-1];$e.push($e[t-1]+Math.hypot(e-s,i-a))}function aa(t){const e=t*$e[256];let i=0,s=256;for(;s-i>1;){const r=i+s>>>1;$e[r]<e?i=r:s=r}const a=(e-$e[i])/($e[s]-$e[i]);return ht[i].map((r,o)=>r+(ht[s][o]-r)*a)}function ra(){const t=Ls(2736),e=520,i=new Float32Array(e*3),s=new Float32Array(e);for(let c=0;c<e;c++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],c*3),s[c]=t()**4;const a=new ve;a.setAttribute("position",new U(i,3)),a.setAttribute("aSize",new U(s,1));const r=new j({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:ae,vertexShader:`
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
    `}),o=new Ce(a,r);return o.frustumCulled=!1,o}const He=2*Math.PI;Array.from({length:10},(t,e)=>{const i=e*He/10,s=e%2?.39:1;return[Math.sin(i)*s,Math.cos(i)*s]});function na(t){const e=t();if(e<.22){const d=t()*He,u=Math.pow(t(),1.3)*.24;return[Math.cos(d)*u,Math.sin(d)*u]}const i=Math.floor(t()*8),s=i%2===0,a=s?i===0||i===4?1.15:1.02:.78,r=s?.17:.125,o=i*He/8,c=Math.sin(o),l=Math.cos(o);if(e<.56){const d=t()<.5?-1:1,u=Math.pow(t(),.92),g=.12+u*(a-.12),m=(1-u)*r,v=(t()-.5)*.014;return[c*g+l*(d*m+v),l*g-c*(d*m+v)]}if(e<.76){const d=t()<.5?-1:1,u=Math.pow(t(),.95),g=.12+u*(a-.12),m=(1-u)*r*Math.pow(t(),.7);return[c*g+l*d*m,l*g-c*d*m]}if(e<.89){const d=(i+1)*He/8,u=t(),g=s?.36:.29,m=s?.29:.36,v=Math.sin(o)*g*(1-u)+Math.sin(d)*m*u,b=Math.cos(o)*g*(1-u)+Math.cos(d)*m*u;return[v+(t()-.5)*.012,b+(t()-.5)*.012]}const p=(i+.5)*He/8,h=.16+Math.pow(t(),.95)*.3;return[Math.sin(p)*h+(t()-.5)*.008,Math.cos(p)*h+(t()-.5)*.008]}function la(t){const e=t()*He,i=Math.sqrt(t());return[Math.sin(e)**3*i,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*i]}function ca(t){const e=Math.floor(t()*6)*He/6;let i=0,s=t();if(t()<.65){const a=t()*.32;s=(t()<.52?.42:.65)+a*.65,i=a*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*s+Math.cos(e)*i,Math.cos(e)*s-Math.sin(e)*i]}function zs(t,e,i=t==="star"?2400:1450){const s=Ls(937153),a=new Float32Array((i+1)*3),r=new Float32Array(i+1),o=t==="heart"?la:t==="snowflake"?ca:na;r[0]=-1;for(let l=1;l<=i;l++){const[p,f]=t==="custom"&&e?.length?e[Math.floor(s()*e.length)]:o(s);a.set([p,f,(s()-.5)*.012],l*3),r[l]=s()}const c=new ve;return c.setAttribute("position",new U(a,3)),c.setAttribute("seed",new U(r,1)),c}function us(t,e){const i=new j({transparent:!0,depthWrite:!1,depthTest:!1,blending:ae,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new P(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
      uniform float time, dpr, flare;
      varying float vSeed, vLight;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * eye;
        float s = .5 + .5 * sin(seed * 291. + time * (3. + seed * 4.));
        gl_PointSize = (seed < 0. ? 34. * flare : .9 + s * 1.15) * dpr;
        vSeed = seed;
        vLight = .32 + s * .42;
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
      }`}),s=new Ce(zs(t,null,e),i);return s.frustumCulled=!1,s}async function ua(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const s=i.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(e.width,e.height),r=e.width*a,o=e.height*a;s.drawImage(e,(72-r)/2,(72-o)/2,r,o),e.close();const c=s.getImageData(0,0,72,72).data,l=[];for(let v=0;v<72;v++)for(let b=0;b<72;b++){const y=(v*72+b)*4;c[y+3]>128&&Math.min(c[y],c[y+1],c[y+2])<235&&l.push([b,v])}if(l.length<12){for(let v=0;v<5184;v++)c[v*4+3]>128&&l.push([v%72,Math.floor(v/72)]);if(l.length>r*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(l.length<12)throw new Error("The shape has too few visible pixels.");const p=l.map(([v])=>v),f=l.map(([,v])=>v),h=Math.min(...p),d=Math.min(...f),u=Math.max(...p),g=Math.max(...f),m=Math.max(u-h,g-d,1)/2;return l.map(([v,b])=>[Math.round((v-(h+u)/2)/m*1e3)/1e3,Math.round(((d+g)/2-b)/m*1e3)/1e3])}function ye(t,e,i){let s=9241;const a=()=>(s=s*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*e);for(let c=0;c<t;c++)r.set(i(a,c),c*e);const o=new ve;return o.setAttribute("position",new U(new Float32Array(t*3),3)),o.setAttribute("seed",new U(r,e)),o}function we(t,e,i,s){const a=new Ce(t,new j({uniforms:e,vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:ae}));return a.frustumCulled=!1,a}const As=132e3,hs=6,ha=7.8,da=Ge.map(({x:t,z:e,size:i,footprint:s})=>`vec4(${t.toFixed(3)}, ${e.toFixed(3)}, ${(s-.08).toFixed(3)}, ${(.647*i[1]).toFixed(3)})`).join(", "),pa=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Ge.length}] = vec4[${Ge.length}](${da});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Ge.length}; i++) {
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
  }`;function fa(){const t=we(ye(As,4,(e,i)=>[i%hs,e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new P},uTint:{value:new P(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${pa}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${ha.toFixed(1)} + seed.x / ${hs.toFixed(1)});
      float radius = .24 + 6.46 * age;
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
      vLight = uAlpha * life * profile * shimmer * mix(.19, .58, age) * glassShade(p, uEye, uGift);
      vPearl = (1. - age * .57) * (1. - abs(edge));
    }`,`
    uniform vec3 uTint;
    varying float vLight, vPearl;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      vec3 tint = mix(uTint, vec3(1., .80, .74), vPearl * .25);
      gl_FragColor = vec4(tint, vLight * exp(-d * 2.) * (1. - smoothstep(.55, 1., d)));
    }`);return t.material.depthTest=!0,t}const Pt=6,ma=4200;function gi(){const t=ye(ma*Pt,4,(e,i)=>{i%Pt===0&&(gi.seed=[e(),e(),e(),e()]);const[s,a,r,o]=gi.seed;return[s,a,r,i%Pt+o*.5]});return we(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new P(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${ks}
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
      float trail = 1. - k / ${Pt}.;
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
    }`)}function ga(){let e=71312;const i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=new Float32Array(555),a=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(185);for(let l=0;l<185;l++){const p=Math.min(mt-1,Math.floor(mt*(1-i()**.58))),f=i()<.72,h=f?.86+.2*i():.48+.38*i(),d=Ms(p,h,i()*Math.PI*2);s.set(d,l*3),a.set(l%4?[1,.95,.96]:[1,.92,.82],l*3),r.set([i()*32,f?18.6+i()**1.9*20:12+i()**2.2*14,.45+i()*1.8],l*3),o[l]=f?1.07:.96}const c=xs(r,a,s);return c.geometry.attributes.visibility.array.set(o),c.material.depthTest=!1,c.material.uniforms.uFloor.value=.44,c}function va(){return we(ye(2048,3,(e,i)=>[i%4,Math.floor(i/4)/(2048/4),e()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function ya(){return we(ye(100,4,t=>[t(),t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const Cs=1100;function wa(){const t=ye(Cs,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return we(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function ba(){const t=ye(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return we(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new P(1,.5,.6)},uHigh:{value:new P(1,.85,.6)}},`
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
    }`)}function xa(){const t=ye(900,4,e=>{const i=e()*1.7-.7,s=e()*6.2832,a=Math.sqrt(1-i*i);return[Math.cos(s)*a,i,Math.sin(s)*a,e()]});return we(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new P(0,3.5,0)}},`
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
    }`)}const Ma="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Ps=7e3;function ka(){const t=ye(Ps,4,e=>[e(),e()*6.2832,6+e()*7,e()]);return we(t,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new P(1,.5,.6)},uHigh:{value:new P(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${Ma}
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
    }`)}function Sa(){const e=ye(2e4,4,(i,s)=>[s/2e4,i(),i(),i()]);return we(e,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime, uAlpha, uRadiusScale, uFine, uFrontDesign;
    varying float vLight, vCore, vHalo;
    void main() {
      bool isCore = seed.y < .52;
      bool isHalo = !isCore && seed.y < .78;
      // Continuous spiral progress from bottom (0) to crown (1), winding ~4.5 graceful smooth turns.
      float h = seed.x;
      float turns = 4.45;
      float angle = -h * 6.283185 * turns + 2.02 + uTime * .050;
      // Clear envelope outside the wide feathered noble-fir cone so the spiral reads uninterrupted.
      float baseR = 2.51 * pow(max(0., 1. - h * .95), 1.18) + .16;
      baseR -= .18 * smoothstep(.025, .12, h) * (1. - smoothstep(.30, .74, h));
      float breathe = 1. + .04 * sin(h * 12. + .6);
      float r = baseR * breathe * mix(uRadiusScale, 1., smoothstep(.03, .65, h));
      float y = -2.17 + pow(h, .84) * 5.25;
      // Keep the default ribbon registered to the artwork while light travels along it.
      if (uFrontDesign > .5) {
        angle = 4.22 - h * 6.283185 * 4.16;
        baseR = 2.13 * pow(1. - h * .95, .77) + .064;
        r = baseR + .27 * (1. - h);
        y = -2.23 + 5.30 * pow(h, 1.19) + .30 * sin(h * 3.141593);
      }
      // Core thread is razor-silky; aura halo wraps softly; comet-dust wake sparkles behind.
      float jitter = isCore ? .015 : isHalo ? (.05 + .14 * seed.z) : (.08 + .32 * pow(seed.z, 1.4));
      float wakeBack = isCore ? 0. : isHalo ? -seed.w * .03 : -seed.w * .10;
      float aWake = angle + wakeBack;
      float rWake = r + (seed.z - .5) * jitter * (isCore ? 1. : 1.3);
      float yWake = y + (seed.w - .5) * jitter * (isCore ? .8 : 1.1);
      vec3 pos = vec3(cos(aWake) * rWake, yWake, sin(aWake) * rWake * mix(1., .98, uFrontDesign));
      vec4 eye = modelViewMatrix * vec4(pos, 1.);
      vec4 center = modelViewMatrix * vec4(0., yWake, 0., 1.);
      gl_Position = projectionMatrix * eye;
      // Smooth 3D wrap-around occlusion: front arcs gleam, back arcs glide softly behind the tree.
      float relativeDepth = (eye.z - center.z) / baseR;
      float front = smoothstep(-.42, .28, relativeDepth);
      float depthShade = mix(.12, 1.06, front);
      // At the turning point many aligned particles share a pixel. Ease their light as the ribbon goes behind.
      depthShade *= mix(1., mix(.36, 1., smoothstep(.035, .47, abs(relativeDepth))), uFrontDesign);
      float flow = .84 + .16 * sin(h * 30. - uTime * 1.1);
      float twinkle = isCore ? 1. : isHalo ? .92 : (.45 + .55 * pow(.5 + .5 * sin(uTime * 3.4 + seed.z * 127.), 3.));
      float ends = smoothstep(0., .018, h) * (1. - smoothstep(.95, 1., h));
      vCore = isCore ? 1. : 0.;
      vHalo = isHalo ? 1. : 0.;
      bool silkyGlow = isCore && fract(seed.z * 37.3) < .30;
      float size = isCore ? (silkyGlow ? 5.6 : 1.85 + .41 * seed.z) : isHalo ? (4.8 + 3.2 * seed.w) : (1.0 + 1.45 * seed.w);
      size *= mix(1., .69, smoothstep(.31, 1., h));
      gl_PointSize = uDpr * size * uFine * clamp(15. / -eye.z, .68, 1.7);
      float alpha = isCore ? (silkyGlow ? .26 : .82) : isHalo ? .085 : .42 * (1. - seed.z * .50);
      alpha *= mix(1., isCore ? .46 : .86, uFrontDesign);
      alpha *= mix(1., .82, smoothstep(.40, 1., h));
      vLight = uAlpha * alpha * depthShade * flow * twinkle * ends * smoothstep(.04, .18, uBuild - h);
    }`,`
    varying float vLight, vCore, vHalo;
    uniform float uFrontDesign;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      // #FFE8BE silky champagne core + #EBC48A soft golden halo.
      vec3 c = mix(vec3(.92, .77, .54), vec3(1., .91, .75), vCore * .78 + exp(-d * 6.) * .22);
      c = mix(c, vec3(1., .80, .65), uFrontDesign * .56);
      float falloff = exp(-d * mix(2.2, 3.4, vCore)) * (1. - smoothstep(.55, 1., d));
      gl_FragColor = vec4(c, vLight * falloff);
    }`)}function Ta(){const t=ye(56,4,e=>[3.1+e()*2.4,e()*6.2832,e()*6-3.2,e()]);return we(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Es(t,e,i,s){const a=new ve;a.setAttribute("position",new U(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const r=new Y(a,new j({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:ae,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${t.toFixed(2)}, position.y * ${e.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return r.frustumCulled=!1,r}function La(){const t=new et(15,15).rotateX(-Math.PI/2).translate(0,V-.004,0);return new Y(t,new j({transparent:!0,depthWrite:!1,blending:ae,uniforms:{uAlpha:{value:0},uLow:{value:new P},uHigh:{value:new P}},vertexShader:`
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
      }`}))}function za(){const t=Es(3.4,3.7,{uAlpha:{value:0},uLow:{value:new P},uHigh:{value:new P}},`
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
    }`);return t.position.y=-.1,t}function Aa(){return Es(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new P(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}const ds=new P(1,1,1),Ca=new P(1,.82,.77),_t=2300,Fs=3850,Et=_t+Fs+450,Pa={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},ri=16.62,ni=Math.tan(Math.PI*35/360),{clamp:J,damp:Re,euclideanModulo:Ea,lerp:ee,smoothstep:W}=bi;class Ds{constructor(e,i,s={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.phone=!!s.phone;const a=ts[s.materialPreset]??ts[Do];if(this.renderer=new io({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.42:.67,this.renderer.setClearColor(0,0),this.world=new Rt,this.environment=ia(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new mo(35,1,.1,75),this.field=new No(this.renderer),this.fir=new Uo(this.phone,this.field.uniforms),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new P(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new pt,this.world.add(this.display),this.air=ra(),this.world.add(this.air),this.wakes=va(),this.stars=Array.from({length:5},()=>us("star",350)),this.topper=us("heart"),this.swirl=wa(),this.streaks=ba(),this.burst=xa(),this.galaxy=ka(),this.ribbons=Sa(),this.ribbons.material.depthTest=!0,this.ornaments=new Ro(a,this.phone),this.boughs=ga(),this.streams=gi(),this.rings=fa(),this.firework=ya(),this.flies=Ta(),this.glow=za(),this.mirror=La(),this.flare=Aa(),this.gifts=Ge.map((o,c)=>new ta(a,this.phone,o,c)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.streams,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new ft,this.orbitGoal=new ft,this.cameraDistance=ri,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||(this.phone?24e3:14e4),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new P,this.dock=e.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(e),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=zs(e,i),this.topperKind=e}setColors(e,i=!1){for(const[r,o]of[this.low,this.high].entries()){const c=Number.parseInt(e[r].slice(1),16);o.set((c>>16)/255,(c>>8&255)/255,(c&255)/255)}const s=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,a=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(const r of this.gifts)r.setPalette(s,a,this.high);i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){e==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=e,this.targetWeights.fromArray(Pa[e])}setBackground(e){this.snow=+(e==="snow")}setFrontDesign(e){if(!!this.frontDesign!==e){this.frontDesign=e;for(const i of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(s=>s.longLight.material.uniforms)])i.uFrontDesign.value=Number(e);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height,this.camera.zoom=this.frontDesign?Math.min(1,this.camera.aspect*1.9/(16/9)):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign?ri:ri*Math.max(1,(this.phone?.65:.8)/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(e,i){if(this.state==="cloud"){this.spinVelocity=J(this.spinVelocity+e*16,-7,7);return}this.orbitGoal.x-=e*7.8,this.orbitGoal.y=J(this.orbitGoal.y+i*4.6,-.23,.35)}scaleBy(e){this.scaleTarget=J(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=J(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let s;for(const a of this.orbs)a.active&&Math.hypot(e-a.x,i-a.y)<=a.radius+11&&(!s||a.depth<s.depth)&&(s=a);return s?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();const e=Math.min(devicePixelRatio,this.phone?1.3:1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((c,l)=>c-l);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?Oo:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):s<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(a!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden&&!this.settings.still)return;const i=e-this.previous,s=J(i/1e3,0,.05);this.previous=e;const a=this.reduced?12:(e-this.started)/1e3,r=this.showStart===void 0?1/0:e-this.showStart,o=this.reduced?2:J((r-_t)/Fs*1.1,-.07,2);this.adapt(i,e);const c=this.burstAt===void 0?0:W(a-this.burstAt,0,4.2),l=this.showStart!==void 0,p=l?ee(.95,1,c):1,f=l?ee(ee(-.32,.14,J(o,0,1)),0,c):0;this.orbit.x=Re(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=Re(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=Re(this.sweep??0,f,3,s),this.gestureScale=Re(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const h=this.phone&&!this.frontDesign?-.42:-.098,d=V*this.gestureScale-h,u=this.frameDistance*p*this.zoom;this.cameraDistance=Re(this.cameraDistance,u,l?2.2:7,s);const g=Math.asin(J((d+.46)/this.cameraDistance,-.95,.95)),m=Math.asin(J(d/this.cameraDistance+.1,-.95,.95)),v=Math.max(g,m+this.orbit.y),b=Math.sin(v),y=Math.cos(v),k=this.orbit.x+this.sweep,S=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?qo(Math.sin(k),Math.cos(k)):Vo)*this.gestureScale,Q=J(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),T=ni/this.camera.zoom;this.clearance=S*y+d*b+(S*b-d*y)/(T*Q),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,this.clearance));const x=this.cameraDistance*y;this.camera.position.set(Math.sin(k)*x,h+b*this.cameraDistance,Math.cos(k)*x),this.camera.lookAt(0,h,0),this.camera.updateMatrixWorld();const z=this.reduced?1:1-Math.exp(-4.5*s);this.weights.lerp(this.targetWeights,z),this.turn=Re(this.turn,a*.068+this.pointer*.33,3.1,s);const E=this.field.uniforms;E.uBuild.value=o,E.uTime.value=a,E.uTurn.value=this.turn,E.uWide.value=Math.max(1,this.camera.aspect/1.6),E.uRim.value=this.phone?.45:1,E.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1);const M=(.2+this.spinVelocity)*s;this.spin+=M,this.state!=="tree"?(this.giftTurn+=M,this.weights.x<.012&&(this.giftTurn=Ea(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(k),this.carousel.cos=Math.cos(k),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*T*this.camera.aspect*(this.phone?.74:.76)),E.uLow.value.lerp(this.low,z),E.uHigh.value.lerp(this.high,z),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=Re(this.air.material.uniforms.uSnow.value,this.snow,2,s),this.updateStars(a,o),this.updateEffects(a,o,r,s);const C=W(this.weights.x,.38,.96)*W(o,.12,1.19);this.fir.update(C),E.uCanopyBlend.value=C,this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(a),this.onFrame?.(e,s,r)}updateStars(e,i){const s=i>-.046&&i<1.15,a=W(i,-.045,.03)*(1-W(i,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=i,this.wakes.material.uniforms.uTime.value=e,this.wakes.material.uniforms.uAlpha.value=a;for(const[c,l]of this.stars.entries()){const p=J(i-c*.034,0,1),f=i*Math.PI*6.5+c*Math.PI*.4+.6,h=(2.9*(1-p)**.84+.07)*(1-W(i,1.05,1.14)),d=W(i,-.045,.034);l.visible=s,l.position.set(ee((c-2)*.32,Math.cos(f)*h,d),ee(-.8,-3.42+6.56*p,d),Math.sin(f)*h*d),l.scale.setScalar(.25+(1-p)*.075),l.rotation.set(l.position.z*-.017,this.orbit.x,e*.6+c*2.1);const u=l.material.uniforms;u.opacity.value=a,u.time.value=e,u.flare.value=.83,u.tint.value.set(1,.85-c*.053,.49+c*.065)}const r=W(i,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.12;const o=this.topper.material.uniforms;o.time.value=e,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*this.weights.x*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(ds,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(Ca,.78))}updateEffects(e,i,s,a){const r=this.weights.x,o=W(i,1,1.3)*r,c=J(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Cs*c*ee(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*ee(.33,1,this.snow)));const l=this.swirl.material.uniforms;l.uTime.value=e,l.uAlpha.value=W(i,.15,.9)*ee(.22,1,this.snow),l.uFocus.value=this.cameraDistance;const p=this.streaks.material.uniforms;p.uTime.value=e,p.uAlpha.value=o,p.uLow.value.copy(this.field.uniforms.uLow.value),p.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const f=this.burst.material.uniforms,h=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=h>=0&&h<4.5,f.uTime.value=h,f.uClock.value=e,f.uOrigin.value.set(0,3.5,0);const d=this.field.uniforms.uLow.value,u=this.field.uniforms.uHigh.value,g=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&i>-.07&&i<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Ps*c)),g.uBuild.value=i,g.uTime.value=e;const m=this.ribbons.material.uniforms;m.uBuild.value=i,m.uTime.value=e;const v=this.cameraDistance*ni*this.camera.aspect/(this.gestureScale*this.camera.zoom);m.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,v*.89/2.75):1,m.uFine.value=this.phone?.86:1;const b=this.phone?ee(.43,.57,W(this.count,24e3,105e3)):.74;m.uAlpha.value=W(i,.18,.92)*r*b,this.ribbons.visible=m.uAlpha.value>.01,this.weights.z>.02?this.ornaments.update(e,this.turn,this.carousel,this.weights,i):this.ornaments.visible=!1;const y=this.boughs.material.uniforms;y.uTime.value=e,y.uSpin.value=this.turn,y.uAlpha.value=o*.095,this.boughs.visible=y.uAlpha.value>.01,this.streams.visible=!1;const k=this.flies.material.uniforms;k.uTime.value=e,k.uAlpha.value=o*.34,g.uLow.value.copy(d),g.uHigh.value.copy(u);const A=this.glow.material.uniforms;A.uAlpha.value=W(i,.2,1.1)*r*(this.frontDesign?1.2:1),A.uLow.value.copy(d),A.uHigh.value.copy(u),this.glow.quaternion.copy(this.camera.quaternion);const S=this.mirror.material.uniforms;S.uAlpha.value=o*(this.frontDesign?1.2:1),S.uLow.value.copy(d),S.uHigh.value.copy(u),this.mirror.visible=o>.01;const Q=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,Q.uAge.value=h,Q.uTime.value=e,Q.uAlpha.value=r*(this.topperKind==="star"?.82:1),Q.uSoft.value=this.topperKind==="star"?1:0,Q.uTint.value.copy(u).lerp(ds,.3);for(const z of this.gifts)z.update(e,this.carousel,this.giftTurn,r,o,this.camera.position,this.gestureScale);const T=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(As*(this.phone?.48:.72+.28*c))),T.uTime.value=e,T.uAlpha.value=W(i,-.06,.57)*(.15+.85*r),T.uTint.value.copy(d).lerp(u,.84),T.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),T.uGift.value=this.gifts[0].grounded.value;const x=(e+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&i>1.05&&r>.96&&x<1.85,this.firework.visible){const z=Math.floor((e+1.5)/11.7)%2?1:-1,{sin:E,cos:M}=this.carousel,C=z*(this.phone?2.75:5.2);this.firework.position.set(C*M-5.3*E,1.6+z*.55,-5.3*M-C*E),this.firework.material.uniforms.uTime.value=x,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(e){const i=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const d of this.orbs)d.active=!1,d.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(s,.001),r=this.height*this.camera.zoom/(2*ni),{spin:o,sin:c,cos:l,radiusX:p,radiusZ:f}=this.carousel,h=Math.min(1,4/Math.sqrt(i));for(let d=0;d<i;d++){const u=this.orbs[d],g=d*2.39996,[m,v]=aa((d+.53)/i),b=o+d*Math.PI*2/i+.38,y=Math.sin(b),k=Math.cos(b),A=y*p,S=k*f,Q=(d%3-1)*.5+Math.sin(e*.7+g)*.13,T=ee(S*l-A*c,1.5+Math.cos(g+e*.42)*.33,a),x=ee(A*l+S*c,m*.91,a),z=ee(Q,v*.9+.13,a);this.photoPosition.set(x*s,z*s,T).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const E=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const M=J(r*.48*this.gestureScale/E*h,13,this.phone?46:76);u.x=(this.photoPosition.x*.5+.5)*this.width,u.y=(-this.photoPosition.y*.5+.5)*this.height,u.radius=M,u.depth=this.photoPosition.z,u.active=s>.62&&this.state!=="tree";const C=M/45*(.28+s*.72),B=W(s,.14,.72)*ee(.58+.42*W(k,-1,.78),1,a),R=y*-25*(1-a);u.button.style.transform=`translate3d(${u.x-45}px,${u.y-45}px,0) perspective(450px) rotateY(${R}deg) scale(${C})`,u.button.style.opacity=B.toFixed(3),u.button.style.zIndex=Math.round((1-u.depth)*1e4)}}}async function Fa(t){const e=document.createElement("canvas"),i=new Ds({clientWidth:720,clientHeight:760},e,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return i.setColors(t.colors,!0),i.setTopper(t.topper,t.shape),i.setBackground(t.background),i.frame(i.started+1e3),await new Promise(s=>e.toBlob(s,"image/png"))}finally{i.environment.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss()}}const Da="http://www.w3.org/2000/svg",Qs=/[，。！？；、：,.!?;:—…]/u,ue=/\p{Script=Han}/u,Qa=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),_a=new Intl.Segmenter("zh",{granularity:"word"}),Ue=t=>Array.from(Qa.segment(t),({segment:e})=>e),me=document.createElement("canvas").getContext("2d"),gt='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',zi=.3,vi=/^[，。、！？；：…）》」』】,.!?;:]+$/u,Ba=/^[（《「『【]+$/u,Ra={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},$a={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function Me(t,e={},i){const s=document.createElementNS(Da,t);for(const[a,r]of Object.entries(e))s.setAttribute(a,r);return i!==void 0&&(s.textContent=i),s}function Ia(t){const e=[];let i="";for(const{segment:s}of _a.segment(t))Ba.test(s)?i+=s:vi.test(s)&&e.length?e[e.length-1]+=s:(e.push(i+s),i="");return i&&e.push(i),e}const Ha=t=>t.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function li(t,e,i,s,a,r=!1){me.font=`${i}px ${gt}`;const o=l=>{const p=Array.from(l),f=a?p.slice(0,-1).filter(h=>ue.test(h)).length*i*zi:0;return me.measureText(l).width+s*p.length-f},c=[];for(const l of t.split(`
`)){let p="";const f=h=>{for(const d of h){p&&o(p+d)>e&&d.trim()&&(c.push(p.trimEnd()),p="");for(const u of o(d)>e?Ue(d):[d])p&&o(p+u)>e&&(c.push(p.trimEnd()),p=""),(p||u.trim())&&(p+=u)}};if(!a)f(l.match(/\s+|\S+/gu)??[]);else for(const h of Ha(l))if(o(p+h)<=e)p+=h;else if(o(h)<=e)c.push(p.trimEnd()),p=h;else if(r)f(Ia(h));else{p.trim()&&c.push(p.trimEnd());const d=_s(h,e,i,s,a,!0);c.push(...d.slice(0,-1)),p=d.at(-1)??""}c.push(p.trimEnd())}return c}function _s(t,e,i,s,a,r=!1){const o=li(t,e,i,s,a,r),c=o.at(-1)??"",l=Ue(c).length<=3||c.length<(o[0]?.length??0)*.4;if(o.length<2||!l)return o;let p=e*.45,f=e;for(let h=0;h<14;h++){const d=(p+f)/2;li(t,d,i,s,a,r).length>o.length?p=d:f=d}return li(t,f,i,s,a,r)}const Ga=(t,e,i,s,a)=>t.split(`
`).flatMap(r=>_s(r,e,i,s,a));function Ua(t,e){const i=Ue(t.trimStart())[0];return i?(me.font=`${e}px ${gt}`,me.measureText(i).actualBoundingBoxLeft):0}function Oa(t,e){let i=!1;return Ue(t).flatMap(s=>{const a=i?-e*zi:0;return i=ue.test(s),[a,...Array(s.length-1).fill(0)]}).join(" ")}function ja(t,e,i){me.font=`${e}px ${gt}`;const s=t.match(/\p{Script=Latin}+/u)?.[0]??"D",a=me.measureText(s).actualBoundingBoxDescent;me.font=`${i}px ${gt}`;const r=t.match(/\p{Script=Han}+/u)?.[0]??"",o=me.measureText(r).actualBoundingBoxDescent;return a-o+i*.03}function Wa(t,e,i,s,a){t.textContent="";let r=null,o=!1;for(const c of Ue(e)){const l=ue.test(c)||o&&vi.test(c);(!r||r.han!==l)&&(r={han:l,node:Me("tspan",l?{"font-size":s,"letter-spacing":0}:{"font-size":i}),dx:[],text:""},t.append(r.node));const p=o&&l?-s*(vi.test(c)?.24:zi):l&&!r.text?-s*.08:0;r.dx.push(p,...Array(c.length-1).fill(0)),r.text+=c,r.node.textContent=r.text,r.node.setAttribute("dx",r.dx.join(" ")),o=l}for(const c of t.querySelectorAll("tspan"))if(ue.test(c.textContent)){c.setAttribute("dy",a);const l=c.nextSibling;l&&l.setAttribute("dy",-a)}}function Na(t,e){const i=e?.[t];if(i)return i.map(r=>r.map(([o,c],l)=>`${l?"L":"M"}${(o/1024).toFixed(3)} ${((900-c)/1024).toFixed(3)}`).join(" "));const s=t.normalize("NFD")[0],a=$a[s]||Ra[s?.toLowerCase()];return a?a.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const ps=t=>Qs.test(t)?255:ue.test(t)?155:/^\s+$/u.test(t)?32:71;let qa=0;class Va{constructor(e){this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++qa,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;if(this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const s=Me("svg",{width:i,"aria-hidden":"true"}),a=Me("defs");s.append(a);const r=Me("g");s.append(r),this.container.append(s);const o=(f,h,d)=>{const u=h==="title",g=ue.test(f)&&/\p{Script=Latin}/u.test(f),m=ue.test(f)&&!g,v=gt,b=0;let y=Math.min(m?39:40,i*(m?.105:.14))+(h==="from"?2:0);if(u){me.font=`66px ${v}`;const T=me.measureText(f);y=66*Math.min(1,(i-22)/(Math.max(T.width,T.actualBoundingBoxRight)+66*b*f.length))}y*=d;const k=u?y*b:m?y*.02:0,A=Math.round(y*(u?1.24:m?1.32:1.25)),S=Math.min(39,i*.105)*d;return{title:u,family:v,size:y,height:A,spacing:k,chinese:m,mixed:g,hanSize:S,lines:u?[f]:Ga(f,i-16,y,k,m)}};let c=1;for(;c>.5;c*=.94){let f=8;for(const{text:h,role:d}of this.content){if(!h)continue;const{title:u,height:g,lines:m}=o(h,d,c);d==="from"&&(f+=11*c);for(const v of m)f+=v?g:g*.65;u&&(f+=7*c),d==="to"&&(f+=6*c)}if(f<=this.viewportHeight)break}let l=0,p=0;for(const{text:f,role:h}of this.content){if(!f)continue;const{title:d,family:u,size:g,height:m,spacing:v,chinese:b,mixed:y,hanSize:k,lines:A}=o(f,h,c);h==="from"&&(l+=11*c);for(const S of A){if(!S){l+=m*.65,p+=225;continue}const Q=`ink-${this.id}-${this.lines.length}`,T=Me("mask",{id:Q,x:0,y:l-5,width:i,height:m+15,maskUnits:"userSpaceOnUse"}),x=Me("rect",{x:0,y:l-5,width:0,height:m+15,fill:"white"}),z=Me("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});T.append(x,z),a.append(T);const E=l+g*.9,M=y?ja(S,g,k):0,C=Me("text",{x:8+Ua(S,y&&ue.test(Ue(S)[0])?k:g),y:E,"font-family":u,"font-size":g,"letter-spacing":v,class:`ink-${h}`,mask:`url(#${Q})`,"xml:space":"preserve"},S);b&&C.setAttribute("dx",Oa(S,g)),y&&Wa(C,S,g,k,M),r.append(C);const B=[];let R=0;for(const F of Ue(S)){const G=C.getNumberOfChars(),H=C.getStartPositionOfChar(Math.min(R,G-1))?.x??8,$=C.getEndPositionOfChar(Math.min(R+F.length-1,G-1))?.x??H+g*.55,re=y&&ue.test(F)?k:g;B.push({glyph:F,offset:R,start:H,end:$,size:re,shift:y&&ue.test(F)?M:0,from:p,duration:ps(F)}),p+=ps(F),R+=F.length}this.lines.push({label:C,completed:x,animated:z,letters:B,y:l,size:g,baseline:E,height:m,end:p,visible:-1}),l+=m,p+=140}d&&(l+=7*c),h==="to"&&(l+=6*c)}s.setAttribute("height",Math.max(18,l+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=p,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const s=ue.test(i.glyph),a=Math.max(3,i.end-i.start),r=i.size??e.size,o=i.start-(s?0:r*.1),c=a+(s?0:r*.24),l=e.baseline+(i.shift??0)-r*(s?.88:.74),p=r*(s?1:.8);this.strokeBox={x:o,top:l,width:c,height:p};let f=Na(i.glyph,this.medians);Qs.test(i.glyph)&&(f=["M.27 .71Q.68 .68 .64 .94"]);for(const h of f){const d=Me("path",{d:h,transform:`translate(${o} ${l}) scale(${c} ${p})`,"stroke-width":s?.22:.31,visibility:"hidden"});e.animated.append(d);const u=Math.max(.01,d.getTotalLength());d.setAttribute("stroke-dasharray",`${u} ${u+.02}`),this.paths.push({path:d,length:u}),this.length+=u}}setElapsed(e){this.elapsed=e;let i;for(const u of this.lines){if(e>=u.end){u.visible!==u.letters.length&&(u.completed.setAttribute("width",this.width),u.animated.replaceChildren(),u.visible=u.letters.length);continue}const g=u.letters.findIndex(b=>e<b.from+b.duration),m=u.letters[g];if(!m)continue;const v=e>=m.from?g:-1;v!==u.visible&&(u.completed.setAttribute("width",v>0?m.start+u.size*.035:0),u.animated.replaceChildren(),u.visible=v),v>=0&&!i&&(i={line:u,letter:m})}if(!i)return;const{line:s,letter:a}=i;this.current!==a&&this.prepareGlyph(s,a);let r=this.length*Math.min(1,(e-a.from)/a.duration*1.08),o;for(const{path:u,length:g}of this.paths)u.setAttribute("visibility",r>.001?"visible":"hidden"),u.setAttribute("stroke-dashoffset",Math.max(0,g-r)),r>0&&(o={path:u,distance:Math.min(g,r)}),r-=g;if(!o)return;const c=o.path.getPointAtLength(o.distance),{x:l,top:p,width:f,height:h}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:l+c.x*f,y:p+c.y*h};const d=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));d>this.scrollTop&&(this.scrollTop=d,this.viewport.scrollTop=d),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function Xa(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function xr(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const Ya={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function X(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ya[t]}</svg>`}const fs=780,Ka=2200,Bs={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function ci(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function te(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${X(e)}</button>`}function Za(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${X("sparkle")}<span>Everlight</span></div>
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
          ${te("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${X("sparkle")}
              <select id="gift-palette" data-label="color">${ci([...Object.keys(Je),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${X("moon")}
              <select id="gift-background" data-label="background">${ci([...Object.keys(ki),"custom"])}</select>
            </label>
            <label data-label="music">${X("volume")}
              <select id="gift-track" data-label="music">${ci([...Object.keys(Mi),"custom"])}</select>
            </label>
            <label data-label="ink">${X("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Ie).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${X("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(Bs).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${te("dock-toggle","sliders","settings")}
            ${te("play-audio","play","play")}
            ${te("gesture-toggle","hand","camera")}
            ${te("meteor-toggle","meteor","meteor")}
            ${te("letter-toggle","email","edition")}
            ${te("shape-heart","heart","heart")}
            ${te("shape-burst","burst","burst")}
            ${te("view-reset","refresh","reset")}
            ${te("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${X("sparkle")}</div>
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
        ${te("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${te("memory-next","right","next")}
        ${te("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function Ja(t,e,i,s={}){const a=!!s.creator,r=matchMedia("(pointer: coarse) and (max-width: 900px)").matches;t.classList.add("everlight"),t.dataset.device=r&&!a?"phone":"desktop",r&&(t.dataset.card="hidden"),t.dataset.view=a?"studio":"gift",t.dataset.phase=a?"complete":"credit",t.innerHTML=Za(a);const o=n=>t.querySelector(`#${n}`),c=o("gift-stage"),l=matchMedia("(hover: hover)"),p=t.querySelector(".gift-backdrop"),f=new Va(o("gift-letter")),h=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,d=o("memory-dialog"),u=o("gesture-dialog");i.offline&&location.protocol==="file:"&&(u.querySelector('[data-text="cameraFile"]').hidden=!1,u.querySelector('[data-text="cameraNote"]').hidden=!0,u.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(r&&!a||s.hosted)&&(o("gesture-toggle").hidden=!0);const g=o("gift-orbs"),m=o("gift-audio"),v=o("dock-settings"),b=o("swipe-hint"),y=matchMedia("(prefers-reduced-motion: reduce)").matches,k=o("meteor-toggle"),A=t.querySelector(".shooting-star");let S=!y,Q,T,x=ut(e),z={...s.custom},E=s.medians,M,C,B,R,F="tree",G=[],H=-1,$=null,re=0,wt=0,Oe=0,ne,de=0;const le=n=>n==="topper"?x.language==="zh"?"树顶装饰":"Tree topper":Ft(x.language,n),ie=()=>t.dataset.view!=="studio"&&!h&&x.palette==="rose"&&x.background==="night"&&x.topper==="star"&&x.colors.every((n,w)=>n.toLowerCase()===Je.rose[w]);function je(){de=performance.now()+Ka,t.dataset.chrome="shown"}function Ws(n){const w=ie();t.toggleAttribute("data-front-design",w),M&&M.setFrontDesign(w);const L=document.activeElement,I=!w||F!=="tree"||R!=="complete"||n<de||!v.hidden||d.open||u.open||t.dataset.card==="shown"||t.contains(L)&&L.matches(":focus-visible")||l.matches&&t.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";t.dataset.chrome!==I&&(t.dataset.chrome=I)}for(const n of["pointermove","pointerdown","keydown","focusin"])t.addEventListener(n,je,{capture:!0,passive:!0});function Gt(n,w){const L=le(w);n.dataset.label=w,n.setAttribute("aria-label",L),n.closest(".dock-actions")?n.dataset.tooltip=L:n.tagName!=="LABEL"&&(n.title=L)}function Qi(){clearTimeout(Q),T?.cancel()}function it(){Qi(),k.setAttribute("aria-pressed",String(S)),!(!S||document.hidden)&&(Q=setTimeout(()=>{it();const n=14+Math.random()*42,w=Math.random()<.5?n:180-n,L=22+Math.random()*20,_=Math.cos(w*Math.PI/180)*L,I=Math.sin(w*Math.PI/180)*L,ce=w+180;A.style.left=`${8+Math.random()*84}%`,A.style.top=`${4+Math.random()*42}%`,A.style.width=`${70+Math.random()*150}px`,T=A.animate([{transform:`translate3d(0, 0, 0) rotate(${ce}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${_}vw, ${I}vw, 0) rotate(${ce}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}k.addEventListener("click",()=>{S=!S,it()}),document.addEventListener("visibilitychange",it),window.addEventListener("pagehide",Qi),window.addEventListener("pageshow",it),it();function _i(){document.documentElement.lang=x.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(w=>{w.textContent=le(w.dataset.text)}),t.querySelectorAll("[data-label]").forEach(w=>Gt(w,w.dataset.label));for(const w of g.children)w.setAttribute("aria-label",Xt(Number(w.dataset.index)));const n={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(const w of o("gift-ink").options)n[w.value]&&(w.textContent=le(n[w.value]));r&&(o("credit-open").textContent=le("tapGift"));for(const w of o("gift-topper").options)w.textContent=Bs[w.value][x.language==="zh"?1:0];Wt(),a||(document.title=x.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let st;function bt(){f.update(So(x),E),R==="awaiting-letter"?f.start():B===void 0&&f.finish()}async function Ut(n){const w=++re,L=await(n==="custom"?z.background:i.url(ki[n]));w===re&&(t.dataset.background=n,L&&p.style.setProperty("--scenery",`url("${L}")`),M?.setBackground(n))}async function xt(n,w=!1){const L=++Oe,_=await(n==="custom"?z.music:i.url(Mi[n]));if(!(L!==Oe||!_)){if(m.getAttribute("src")!==_&&(m.src=_),!w)return!1;try{return await m.play(),!0}catch(I){return I.name!=="NotAllowedError"&&We("muteError"),!1}}}let Ot;async function Mt(){cancelAnimationFrame(Ot),m.volume=0;const n=await xt(x.track,!0),w=performance.now(),L=_=>{m.volume=Math.max(0,Math.min(1,(_-w)/2e3)),m.volume<1&&(Ot=requestAnimationFrame(L))};return n?Ot=requestAnimationFrame(L):m.volume=1,n}let jt=!1,ot;async function Bi(){if(ot?.(),ie()){at();const w=new AbortController;if(ot=()=>w.abort(),await Mt()||w.signal.aborted)return;const L=_=>{_.target.closest?.("#play-audio")||["Tab","Shift","Control","Alt","Meta"].includes(_.key)||(w.abort(),Mt())};for(const _ of["pointerdown","keydown"])window.addEventListener(_,L,{capture:!0,signal:w.signal});return}if(await Mt()||y){if(a&&t.dataset.view!=="preview")return;at();return}if(a&&t.dataset.view!=="preview")return;at(),jt=!0,t.dataset.gate="waiting",o("credit-open").hidden=!1;const n=w=>{w.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(w.key)||(ot(),Mt(),at())};ot=()=>{window.removeEventListener("pointerdown",n,!0),window.removeEventListener("keydown",n,!0),jt=!1,delete t.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",n,!0),window.addEventListener("keydown",n,!0)}function We(n){const w=o("input-status");w.textContent=n?le(n):"",w.hidden=!n}function Wt(){const n=o("play-audio"),w=m.paused?"play":"pause";n.innerHTML=X(w),n.toggleAttribute("data-playing",!m.paused),Gt(n,w)}function Ns(){t.style.setProperty("--ink",x.ink),o("gift-ink").value=Object.keys(Ie).find(n=>Ie[n]===x.ink)??"custom",o("gift-ink-color").value=x.ink}function Nt(){Ns(),o("gift-palette").value=x.palette,o("gift-low").value=x.colors[0],o("gift-high").value=x.colors[1],o("gift-colors").hidden=x.palette!=="custom";for(const[n,w,L]of[["gift-background","background",x.background],["gift-track","music",x.track],["gift-topper","shape",x.topper]]){const _=o(n);_.querySelector('option[value="custom"]').hidden=w==="shape"?!x.shape.length&&!z.shape?.length:!z[w],_.value=L}}let Ri=x.shape;const kt=()=>z.shape?.length?z.shape:Ri;function Fe(n){x=ut({...x,...n,shape:kt()}),Nt(),Qe(),s.onSettings?.(x)}function qs(){y||B!==void 0||R==="awaiting-letter"||(st=void 0,f.start(),B=performance.now()-Et-fs,pe("writing"))}function St(n){const w=F==="cloud"&&n==="tree";F=n,w&&qs(),t.dataset.shape=n,M?.setState(n),g.inert=n==="tree",o("shape-heart").setAttribute("aria-pressed",String(n==="heart")),o("shape-burst").setAttribute("aria-pressed",String(n==="cloud"));const L=n==="cloud"?"gather":"burst";Gt(o("shape-burst"),L),Qe(),Tt(null)}function Tt(n){$!==n&&($?.classList.remove("targeted"),$=n,$?.classList.add("targeted"))}const qt=new ws(Tt),Vt=new Eo({onPose(n){if(!u.open){if(d.open){n==="fist"&&d.close();return}n==="palm"&&F==="cloud"&&$?Lt(Number($.dataset.index)):n==="palm"?Te("cloud"):n==="fist"?Te("tree"):n==="peace"&&Te("heart")}},onOrbit(n,w){M?.orbitBy(n,w)},onScale(n){M?.scaleBy(n)},onLost(){qt.reset(),Tt(null)}});function Vs(n){if(n==="ready"){t.dataset.camera="ready",o("gesture-status").textContent=le("ready");return}De(),We(n)}function De(){C?.stop(),C=void 0,t.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,Vt.lose()}function Xs(){De(),We(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=le("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",C=new Lo(o("gesture-video"),async()=>{const[n,w,L,_]=await Promise.all([i.url(i.offline?zt.worker:xo),i.url(zt.loader),i.url(zt.wasm),i.url(zt.model)]);return{worker:n,settings:{loader:w,wasm:L,model:_}}},Vs,(n,w)=>Vt.receive(n,w,F==="cloud",d.open)),C.start()}function Ys(n,w){if(!C||!M)return;const L=Vt.frame(n,w),_=o("gesture-cursor");if(_.hidden=!L||F!=="cloud"||d.open,_.hidden){qt.reset();return}const I=L.x*M.width,ce=L.y*M.height;_.style.transform=`translate(${I}px, ${ce}px)`;const xe=M.findOrb(I,ce);qt.update(xe??null,n)}function Qe(){b.hidden=ie()||t.dataset.device!=="phone"||t.dataset.card!=="hidden"||F!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(R);const n=o("letter-toggle");n.hidden=!ie(),n.setAttribute("aria-controls","gift-letter"),n.setAttribute("aria-expanded",String(t.dataset.card==="shown"))}function Ne(n){t.dataset.card=n?"shown":"hidden",n&&R==="awaiting-letter"&&(B=performance.now()-Et,pe("letter-in")),Qe()}function pe(n){R!==n&&(R=n,t.dataset.phase=n,o("show-credit").hidden=n!=="credit"&&n!=="dissolve",o("skip-show").hidden=n==="complete"||n==="awaiting-letter",ie()&&["letter-in","writing","complete"].includes(n)&&Ne(n!=="complete"),Qe(),n==="complete"&&(st=void 0,f.finish(),o("letter-scroll").scrollTop=0))}function at(){if(We(),v.hidden||o("dock-toggle").click(),ie()&&Ne(!1),St("tree"),M?.resetView(),y){rt();return}B=performance.now(),M?.replay(B),st=void 0,f.start(),pe("credit")}function rt(){B=void 0,M?.skip(),pe("complete"),ie()&&(de=0)}function $i(n){const w=Math.min(.05,(n-(ne??n))/1e3);if(ne=n,jt&&B!==void 0&&(B=n,M&&(M.showStart=n)),B!==void 0&&!document.hidden){const L=n-B;if(L<_t-200)pe("credit");else if(L<_t+100)pe("dissolve");else if(L<Et)pe("climb");else if(r&&!ie()&&t.dataset.card==="hidden"&&!["letter-in","writing"].includes(R))B=void 0,pe("awaiting-letter");else if(L<Et+fs)pe("letter-in");else{pe("writing"),st??=n;const _=n-st;f.setElapsed(_),_>=(f.total??2e3)&&rt()}}Ws(n),Ys(n,w),requestAnimationFrame($i)}function Te(n){(B!==void 0||R==="awaiting-letter")&&rt(),St(n)}const Xt=n=>`${le("photo")} ${n+1}`;function Lt(n){if(!G[n])return;H=n;const w=o("memory-image");w.src=G[n],w.alt=Xt(n),o("memory-counter").value=`${n+1} / ${G.length}`,o("memory-previous").hidden=o("memory-next").hidden=G.length<2,d.open||d.showModal()}async function Ii(n){const w=++wt,L=(await Promise.all(n.map(I=>typeof I=="object"?I.url:i.url(I)))).filter(Boolean);if(w!==wt)return;G=L;const _=G.map((I,ce)=>{const xe=document.createElement("button");xe.type="button",xe.className="memory-orb",xe.dataset.index=ce,xe.setAttribute("aria-label",Xt(ce));const Yt=new Image;return Yt.src=I,Yt.alt="",xe.append(Yt),xe.addEventListener("click",()=>Lt(ce)),xe});g.replaceChildren(..._),M?.setOrbs(_)}function Ks(n,w,L={}){const _=x,I=z;z={...z,...L},x=ut(n),x.shape.length&&(Ri=x.shape),_.language!==x.language&&_i(),(_.topper!==x.topper||x.topper==="custom"&&I.shape!==z.shape)&&M?.setTopper(x.topper,kt()),M?.setColors(x.colors),Nt(),Qe(),bt(),(_.background!==x.background||I.background!==z.background)&&Ut(x.background),(_.track!==x.track||I.music!==z.music)&&m.hasAttribute("src")&&xt(x.track,!m.paused),w&&Ii(w)}o("gift-palette").addEventListener("change",n=>{const w=n.target.value,L=Je[w]??x.colors;Fe({palette:w,colors:L}),M?.setColors(L)});for(const n of["gift-low","gift-high"])o(n).addEventListener("input",()=>{const w=[o("gift-low").value,o("gift-high").value];Fe({colors:w,palette:"custom"}),M?.setColors(w)});o("gift-ink").addEventListener("change",n=>{Ie[n.target.value]?Fe({ink:Ie[n.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",n=>Fe({ink:n.target.value})),o("gift-background").addEventListener("change",n=>{Fe({background:n.target.value}),Ut(x.background)}),o("gift-track").addEventListener("change",n=>{Fe({track:n.target.value}),xt(x.track,!m.paused)}),o("gift-topper").addEventListener("change",n=>{Fe({topper:n.target.value}),M?.setTopper(x.topper,kt())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{v.hidden=!v.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!v.hidden))}),o("play-audio").addEventListener("click",()=>{We(),m.paused?xt(x.track,!0):m.pause()}),m.addEventListener("play",Wt),m.addEventListener("pause",Wt),m.addEventListener("error",()=>We("muteError")),o("skip-show").addEventListener("click",rt),o("letter-toggle").addEventListener("click",()=>Ne(t.dataset.card!=="shown")),t.addEventListener("keydown",n=>{n.key==="Escape"&&ie()&&!d.open&&!u.open&&t.dataset.card==="shown"&&(Ne(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",at),o("shape-heart").addEventListener("click",()=>Te(F==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>Te(F==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>M?.resetView()),o("gesture-toggle").addEventListener("click",()=>C?De():u.showModal()),o("start-camera").addEventListener("click",()=>{u.close(),Xs()}),o("stop-camera").addEventListener("click",De),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>u.close()),o("memory-close").addEventListener("click",()=>d.close()),o("memory-previous").addEventListener("click",()=>Lt((H+G.length-1)%G.length)),o("memory-next").addEventListener("click",()=>Lt((H+1)%G.length)),d.addEventListener("click",n=>{n.target===d&&d.close()}),d.addEventListener("keydown",n=>{n.key==="ArrowLeft"&&o("memory-previous").click(),n.key==="ArrowRight"&&o("memory-next").click()}),d.addEventListener("close",()=>Tt(null));const qe=o("gift-world"),be=new Map;let nt,Ve,Hi=-1/0;const Gi=()=>{const[n,w]=[...be.values()];return Math.hypot(n.x-w.x,n.y-w.y)};qe.addEventListener("pointerdown",n=>{C||n.button!==0||(qe.setPointerCapture(n.pointerId),be.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t0:n.timeStamp}),nt=be.size===2?Gi():void 0)}),qe.addEventListener("pointermove",n=>{if(!M||C)return;const w=be.get(n.pointerId);if(!w){M.pointer=(n.offsetX/c.clientWidth-.5)*2;return}const[L,_]=[n.clientX-w.x,n.clientY-w.y];if(w.x=n.clientX,w.y=n.clientY,be.size===2&&nt){const I=Gi();M.zoomBy(-Math.log(I/nt)/85e-5),nt=I}else be.size===1&&(r?Math.abs(w.x-w.x0)>Math.abs(w.y-w.y0)&&M.orbitBy(L/c.clientWidth,0):M.orbitBy(L/c.clientWidth,_/c.clientHeight))});const Zs=n=>{const w=be.get(n.pointerId);if(!w||(be.delete(n.pointerId),nt=void 0,n.type!=="pointerup"||n.pointerType!=="touch"||be.size))return;const L=Math.hypot(n.clientX-w.x0,n.clientY-w.y0);n.timeStamp-w.t0<280&&L<14&&(Ve&&n.timeStamp-Ve.t<340&&Math.hypot(n.clientX-Ve.x,n.clientY-Ve.y)<40?(Ve=void 0,Hi=n.timeStamp,Te(F==="cloud"?"tree":"cloud")):Ve={t:n.timeStamp,x:n.clientX,y:n.clientY})};for(const n of["pointerup","pointercancel","lostpointercapture"])qe.addEventListener(n,Zs);if(r){let n;b.addEventListener("click",()=>Ne(!0)),t.addEventListener("touchstart",w=>{n=w.touches.length===1?{x:w.touches[0].clientX,y:w.touches[0].clientY,t:w.timeStamp}:void 0},{passive:!0}),t.addEventListener("touchend",w=>{const L=w.changedTouches[0];if(!n||!L||w.touches.length)return;const _=L.clientX-n.x,I=L.clientY-n.y,ce=w.timeStamp-n.t>900;n=void 0,t.dataset.view!=="studio"&&(ce||Math.abs(I)<56||Math.abs(I)<Math.abs(_)*1.6||["credit","dissolve","climb"].includes(R)||d.open||Ne(I<0))},{passive:!0})}c.addEventListener("wheel",n=>{!M||n.ctrlKey||n.target.closest(".gift-dock")||(n.preventDefault(),M.zoomBy(n.deltaY*(n.deltaMode?18:1)))},{passive:!1}),c.addEventListener("dblclick",n=>{n.timeStamp-Hi<800||!C&&!n.target.closest("button, .gift-dock")&&Te(F==="cloud"?"tree":"cloud")}),qe.addEventListener("contextmenu",n=>{C||(n.preventDefault(),Te(F==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",De);function Ui(n){t.dataset.view=n?"preview":"studio",r&&(t.dataset.device=n?"phone":"desktop",n&&(t.dataset.card="hidden",C&&De()),o("gesture-toggle").hidden=n||!!s.hosted,Qe()),o("leave-preview").hidden=!n,Qe(),n?Bi():(ot?.(),rt(),De(),St("tree"),m.pause())}o("leave-preview")?.addEventListener("click",()=>Ui(!1)),_i(),Nt(),bt(),St("tree"),Ut(x.background),Ii(x.photos),a||Bi();const Js=Mo(i).then(()=>bt());return requestAnimationFrame($i),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{M=new Ds(c,qe,{...s.performance,phone:r,materialPreset:h}),M.setTopper(x.topper,kt()),M.setColors(x.colors,!0),M.setBackground(x.background),M.setState(F),M.setOrbs([...g.children]),B!==void 0&&M.replay(B),s.profile&&s.profile(M)}catch(n){console.warn(n),o("stage-error").hidden=!1}})),{preview:Ui,setData:Ks,setMedians(n){E=n,bt()},fontsReady:Js,get data(){return x}}}const er="everlight-card",Rs="photos",vt="media";let ui;function tr(){return ui??=new Promise((t,e)=>{const i=indexedDB.open(er,2);i.onupgradeneeded=s=>{s.oldVersion<1&&i.result.createObjectStore(Rs,{keyPath:"id"}),s.oldVersion<2&&i.result.createObjectStore(vt)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw ui=null,t}),ui}async function Pe(t,e,i=Rs){const s=await tr();return new Promise((a,r)=>{const o=s.transaction(i,t),c=e(o.objectStore(i));o.oncomplete=()=>a(c?.result),o.onabort=()=>r(o.error)})}function ir(){return Pe("readonly",t=>t.getAll())}function sr(t){return Pe("readwrite",e=>t.forEach(i=>e.put(i)))}function or(t){return Pe("readwrite",e=>e.delete(t))}function ar(){return Pe("readwrite",t=>t.clear())}function rr(){return Pe("readonly",t=>t.get("background"),vt)}function nr(t){return Pe("readwrite",e=>e.put(t,"background"),vt)}function lr(){return Pe("readonly",t=>t.get("music"),vt)}function cr(t){return Pe("readwrite",e=>e.put(t,"music"),vt)}async function $s(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),s=Math.min(1,e/Math.max(i.width,i.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i.width*s)),a.height=Math.max(1,Math.round(i.height*s)),a.getContext("2d").drawImage(i,0,0,a.width,a.height),i.close();const r=await new Promise(o=>a.toBlob(o,"image/webp",.87));if(!r)throw new Error("Photo encoding failed");return r}async function ur(t,e){const i=await $s(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),a=>a.toString(16)).join("-"),name:t.name,order:e,blob:i}}const hr=document.getElementById("app"),Is="everlight-letter",dr=new URL("/everlight/",document.baseURI),Ai={url:t=>new URL(t,dr).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},pr={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function fr(){try{return JSON.parse(localStorage.getItem(Is))??{}}catch{return{}}}let Le=fr(),he=Le.language==="zh"?"zh":"en",O=ut({...Le,colors:Le.colors??Je.rose,background:Le.background||"night"}),ze=[],N={shape:O.shape},Ci=!1,Z=!1,ge=!1,q="",Hs,hi;const dt=t=>pr[t]?.[he==="zh"?1:0]??"",It=Ja(hr,O,Ai,{creator:!0,onSettings(t){O=t,Ei(),Gs()},...mr()});function mr(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const ms=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,di=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${X(e)}<span data-studio="${i}"></span></button>`,Ht=document.getElementById("studio-slot");Ht.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${ms("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${ms("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(Ie).map(([t,e])=>`<button type="button" class="ink-swatch" data-ink="${e}" style="--swatch:${e}"><span data-studio="${t}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${X(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${di("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${di("add-background","moon","background")}
        ${di("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    </div>
    <div class="studio-footer">
      <div class="studio-actions">
        <button type="button" class="studio-quiet" id="studio-preview">${X("play")}<span data-studio="preview"></span></button>
        <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${X("arrow")}</button>
      </div>
      <p class="studio-status" id="studio-status" role="status" hidden></p>
      <p class="studio-privacy">${X("lock")}<span data-studio="privacy"></span></p>
    </div>
  </form>`;const D=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])D(t).value=typeof Le[e]=="string"?Le[e]:"";let yt=$t.templates.find(({id:t,[he]:e})=>t===Le.template&&e===D("message").value)?.id;function Pi(){return ut({...O,language:he,to:D("recipient").value,message:D("message").value,signature:D("signature").value,shape:N.shape})}function Gs(){try{const t=Pi();localStorage.setItem(Is,JSON.stringify({language:he,to:D("recipient").value,message:D("message").value,signature:D("signature").value,template:yt,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track,ink:t.ink}))}catch{}}function Ae(){D("export-gift").disabled=!Ci||Z||ge,D("studio-preview").disabled=Z||ge,D("studio-status").hidden=!q&&!ge,D("studio-status").textContent=dt(ge?"working":q),D("add-background").classList.toggle("attached",!!N.backgroundBlob),D("add-music").classList.toggle("attached",!!N.musicBlob)}function gr(){Ht.querySelectorAll("[data-ink]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.ink===O.ink))),D("studio-ink").value=O.ink}function Ei(){gr(),Ht.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===O.topper))})}function Us(){Ht.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=dt(e.dataset.studio)});const t=D("blessing-template");t.setAttribute("aria-label",dt("template")),t.replaceChildren(new Option(dt("template"),""),...$t.templates.map(e=>new Option(e.label[he],e.id))),t.value=yt||"",D("studio-language").textContent=he==="zh"?"English":"中文",document.title=he==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",Ae(),Ei()}function Ee(t=!1){O=Pi(),Gs(),It.setData(O,t?ze:void 0,{background:N.background,music:N.music,shape:N.shape}),Ei()}function vr(){const t=D("studio-photos"),e=ze.map((i,s)=>{const a=document.createElement("div"),r=new Image;r.src=i.url,r.alt="";const o=document.createElement("button");return o.type="button",o.dataset.removePhoto=i.id,o.innerHTML=X("close"),o.setAttribute("aria-label",`${dt("remove")} ${s+1}`),a.append(r,o),a});t.replaceChildren(...e),D("clear-photos").hidden=!ze.length}function Fi(){return hi??=Ai.blob(bo).then(Xa).then(t=>(Hs=t,It.setMedians(t),t)).catch(t=>{throw hi=void 0,t}),hi}function Bt(t,e){N[t]&&URL.revokeObjectURL(N[t]),N[t]=e?URL.createObjectURL(e):void 0,N[`${t}Blob`]=e}function tt(){Ee(!0),vr(),Ae()}const Di=Promise.allSettled([ir(),rr(),lr()]).then(([t,e,i])=>{if(t.status==="fulfilled"?ze=t.value.sort((s,a)=>s.order-a.order).map(s=>({...s,url:URL.createObjectURL(s.blob)})):q="storage",e.status==="fulfilled"&&e.value){if(Bt("background",e.value),O.background==="night"&&!Le.background)try{localStorage.getItem("everlight-background")==="custom"&&(O.background="custom")}catch{}}else O.background==="custom"&&(O.background="night");i.status==="fulfilled"&&i.value?.blob?(Bt("music",i.value.blob),N.musicExtension=i.value.extension):O.track==="custom"&&(O.track="track1"),Ci=!0,tt()});async function Os(t){if(!(!t.length||Z||ge)){Z=!0,q="",Ae();try{await Di;const e=[];for(const[i,s]of Array.from(t).entries())try{e.push(await ur(s,Date.now()+i))}catch{q="badImage"}try{await sr(e)}catch{q="storage"}ze.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{Z=!1,tt()}}}async function js(t){if(!(Z||ge)){Z=!0,Ae();try{await Di,t?await or(t):await ar(),ze=ze.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{q="storage"}finally{Z=!1,tt()}}}for(const t of["recipient","message","signature"])D(t).addEventListener("input",()=>{t==="message"&&(yt=void 0,D("blessing-template").value=""),Ee()});D("studio-language").addEventListener("click",()=>{he=he==="en"?"zh":"en";const t=$t.templates.find(({id:e})=>e===yt);t&&(D("message").value=t[he]),Us(),tt()});D("blessing-template").addEventListener("change",t=>{const e=$t.templates.find(({id:i})=>i===t.target.value);e&&(yt=e.id,D("message").value=e[he],Ee())});D("studio-inks").addEventListener("click",t=>{const e=t.target.closest("[data-ink]")?.dataset.ink;e&&(O.ink=e,Ee())});D("studio-ink").addEventListener("input",t=>{O.ink=t.target.value,Ee()});D("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?D("shape-file").click():(O.topper=e,Ee()))});D("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){Z=!0,Ae();try{N.shape=await ua(e),O.topper="custom",q=""}catch{q="badShape"}finally{Z=!1,tt()}}});D("add-photos").addEventListener("click",()=>D("photo-input").click());D("photo-input").addEventListener("change",t=>{Os(Array.from(t.target.files)),t.target.value=""});D("add-photos").addEventListener("dragover",t=>t.preventDefault());D("add-photos").addEventListener("drop",t=>{t.preventDefault(),Os(t.dataTransfer.files)});D("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&js(e.dataset.removePhoto)});D("clear-photos").addEventListener("click",()=>js());for(const t of["background","music"])D(`add-${t}`).addEventListener("click",()=>D(`custom-${t}`).click()),D(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||Z||ge)){Z=!0,Ae(),q="";try{if(await Di,t==="background"){const s=await $s(i,1920);Bt(t,s),O.background="custom",await nr(s).catch(()=>{q="storage"})}else{const{audioExtension:s}=await xi(async()=>{const{audioExtension:r}=await import("./export-folder-BLRs2EWP.js");return{audioExtension:r}},__vite__mapDeps([0,1,2])),a=s(i);if(!a)throw new Error("Unsupported audio");Bt(t,i),N.musicExtension=a,O.track="custom",await cr({blob:i,extension:a}).catch(()=>{q="storage"})}}catch{q=t==="music"?"badAudio":"badImage"}finally{Z=!1,tt()}}});D("studio-preview").addEventListener("click",()=>{Ee(),Fi().catch(()=>{}),It.preview(!0)});D("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!(Z||ge||!Ci)){q="",ge=!0,Ae();try{const e=Pi(),i=[...ze],s={background:e.background==="custom"?N.backgroundBlob:void 0,music:e.track==="custom"?N.musicBlob:void 0,musicExtension:N.musicExtension},[{exportFolder:a},r,o]=await Promise.all([xi(()=>import("./export-folder-BLRs2EWP.js"),__vite__mapDeps([0,1,2])),Fi(),Fa(e).catch(c=>{console.warn("Could not capture poster artwork.",c)})]);await a(e,i,s,r,Ai,o),q="done"}catch(e){console.error(e),q="exportError"}finally{ge=!1,Ae()}}});Us();Ee();Hs||Fi().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&It.preview(!0);export{br as a,ki as b,ko as c,wo as f,ut as g,So as l,xr as s,Mi as t,zt as v};
