const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-C-04_0wv.js","assets/three-renderer-9xbYMEIY.js","assets/three-core-DbLzILxh.js"])))=>i.map(i=>d[i]);
import{S as bo,P as xo,W as Mo}from"./three-renderer-9xbYMEIY.js";import{i as ft,az as O,cg as We,ay as W,V as F,bJ as rt,ch as Lt,ci as Ps,C as ae,cj as Me,ck as ko,cl as es,D as Ci,cm as So,cn as Pi,co as is,cp as To,cq as Ao,cr as Lo,cs as zo,o as ke,ct as ss,cu as os,cv as Ei,m as Z,aN as ne,j as ni,cw as Co,cx as Ye,cy as as,c4 as Si,d as Po,aC as Eo,al as rs,H as Fo,T as Es,X as Fs,B as Do,P as _o}from"./three-core-DbLzILxh.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function i(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=i(a);fetch(a.href,r)}})();const $o="modulepreload",Qo=function(e){return"/everlight/"+e},ns={},Fi=function(t,i,s){let a=Promise.resolve();if(i&&i.length>0){let c=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");a=c(i.map(d=>{if(d=Qo(d),d in ns)return;ns[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":$o,f||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((n,v)=>{p.addEventListener("load",n),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return a.then(o=>{for(const l of o||[])l.status==="rejected"&&r(l.reason);return t().catch(r)})},Bo=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],Ze={templates:Bo},Ro={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Io="fonts/hanzi-medians.bin",Be={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Ho="vision/hand-worker.mjs",Hr=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Go(e){return Promise.allSettled(Object.entries(Ro).map(async([t,i])=>{const s=await e.url(i);if(!s)return;const a=new FontFace(t,`url("${s}")`);document.fonts.add(await a.load())}))}const Di={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},re={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Nt={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},_i={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Oo={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function Ue(e,t){return Oo[t]?.[e==="zh"?1:0]??""}function Uo(e){const t=e.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${e.to||Ue(t,"friend")},`},{role:"message",text:e.message||Ue(t,"blessing")},{role:"from",text:e.signature||Ue(t,"signature")}]}const je=20,li=(e,t)=>typeof e=="string"?e.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function Ti(e){return typeof e!="string"?"":Array.from(e.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,je).join("")}const oe=e=>Ti(e).trim(),ci=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t),jo=["star","heart","snowflake","custom"];function be(e={}){const t=Array.isArray(e.shape)?e.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(l=>Number.isFinite(l)&&Math.abs(l)<=1)):[],i=jo.includes(e.topper)&&(e.topper!=="custom"||t.length)?e.topper:"star",s=Array.isArray(e.colors)&&e.colors.length===2&&e.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...e.colors]:re.rose,a=Array.isArray(e.photos)?e.photos.filter(o=>/^photo-\d+$/u.test(o)):[],r=Array.isArray(e.captions)?e.captions.slice(0,Math.max(a.length,e.captions.length)).map(o=>oe(o)):[];return{version:1,language:e.language==="zh"?"zh":"en",to:li(e.to,64),message:li(e.message,600),signature:li(e.signature,64),topper:i,shape:t,colors:s,palette:ci(re,e.palette)?e.palette:e.palette==="custom"?"custom":"rose",background:ci(_i,e.background)||e.background==="custom"?e.background:"night",track:ci(Di,e.track)||e.track==="custom"?e.track:"track1",ink:typeof e.ink=="string"&&/^#[0-9a-f]{6}$/i.test(e.ink)?e.ink.toLowerCase():Nt.gold,photos:a,captions:r}}function ls(e){e?.getTracks().forEach(t=>t.stop())}class Wo{constructor(t,i,s,a){this.video=t,this.resolveSource=i,this.onState=s,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const s=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return ls(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",()=>this.useMainThread()),t.addEventListener("message",({data:i})=>{this.worker!==t||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),t.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:t}=await Fi(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const i=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(t,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(t,i)}queueFrame(){const t=i=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=s&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,t);this.deliver(s,t)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,t))}async sendFrame(t,i){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:s,time:i},[s]),s=void 0}catch{this.worker===t&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),ls(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const No=300,Tt=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function cs(e,t,i){const s=t.x-e.x,a=t.y-e.y,r=(t.z??0)-(e.z??0),o=i.x-t.x,l=i.y-t.y,c=(i.z??0)-(t.z??0),d=Math.hypot(s,a,r)*Math.hypot(o,l,c);return d?(s*o+a*l+r*c)/d:-1}function qo(e){if(!e||e.length!==21)return null;const t=e[0],i=Tt(e[5],e[17]),s=Tt(t,e[9]);if(s<.025)return null;const[a,r,o,l]=[5,9,13,17].map(d=>{const[f,u,p,n]=e.slice(d,d+4);return cs(f,u,n)>.54&&cs(u,p,n)>.36&&Tt(t,n)>Tt(t,u)+s*.12}),c=Tt(e[8],e[12])>i*.29;return a&&r&&o&&l?"palm":a&&r&&!o&&!l&&c?"peace":a&&!r&&!o&&!l?"point":!a&&!r&&!o&&!l&&[8,12,16,20].every(d=>Tt(e[d],e[9])<s*.9)?"fist":null}class Ds{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,t!==this.pose&&(this.pose=t,this.since=i,this.sent=!1),t&&!this.sent&&i-this.since>=No&&(this.sent=!0,this.trigger(t))}}const us=200,Vo=.035,Xo=e=>Math.max(0,Math.min(1,e));function hs(e){const t=[0,5,9,13,17];return{x:1-t.reduce((i,s)=>i+e[s].x,0)/t.length,y:t.reduce((i,s)=>i+e[s].y,0)/t.length}}class Yo{constructor({onPose:t,onOrbit:i,onScale:s,onLost:a}){this.hold=new Ds(t),this.onOrbit=i,this.onScale=s,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,i,s,a){this.lastSample!==null&&i-this.lastSample>us&&this.lose();const r=t.filter(u=>u.length===21),o=Math.min(r.length,2);if(this.lastSample=i,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=i,o||this.onLost()),!o||i-this.topologySince<65)return;const l=hs(r[0]);if(o===2){const u=Math.max(.1,Tt(l,hs(r[1])));!a&&this.span&&Math.abs(Math.log(u/this.span))>.025&&(this.onScale(u/this.span),this.span=u),this.span??=u;return}const c=qo(r[0]),d=s&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=l,this.center??=l,Tt(l,this.anchor)>Vo){const u=i<this.movingUntil?this.center:this.anchor;!d&&!a&&this.onOrbit(l.x-u.x,l.y-u.y),this.anchor=l,this.movingUntil=i+110}else i<this.movingUntil&&Tt(l,this.center)>.009&&(!d&&!a&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=i+110);this.center=l;const f=i>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(f?c:null,i),this.hold.sent&&(this.firedPose=c),d){const u=r[0][8],p=n=>Xo((n-.12)/.76);this.pointTarget={x:p(1-u.x),y:p(u.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,i){if(this.lastSample!==null&&t-this.lastSample>us&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}function _s(e,t=!1){const i=e[0].index!==null,s=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},o={},l=e[0].morphTargetsRelative,c=new ft;let d=0;for(let f=0;f<e.length;++f){const u=e[f];let p=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const n in u.attributes){if(!s.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+n+'" attribute exists among all geometries, or in none of them.'),null;r[n]===void 0&&(r[n]=[]),r[n].push(u.attributes[n]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const n in u.morphAttributes){if(!a.has(n))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[n]===void 0&&(o[n]=[]),o[n].push(u.morphAttributes[n])}if(t){let n;if(i)n=u.index.count;else if(u.attributes.position!==void 0)n=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,n,f),d+=n}}if(i){let f=0;const u=[];for(let p=0;p<e.length;++p){const n=e[p].index;for(let v=0;v<n.count;++v)u.push(n.getX(v)+f);f+=e[p].attributes.position.count}c.setIndex(u)}for(const f in r){const u=ds(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let p=0;p<u;++p){const n=[];for(let m=0;m<o[f].length;++m)n.push(o[f][m][p]);const v=ds(n);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(v)}}return c}function ds(e){let t,i,s,a=-1,r=0;for(let d=0;d<e.length;++d){const f=e[d];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=f.itemSize),i!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=f.normalized),s!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=f.gpuType),a!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*i}const o=new t(r),l=new O(o,i,s);let c=0;for(let d=0;d<e.length;++d){const f=e[d];if(f.isInterleavedBufferAttribute){const u=c/i;for(let p=0,n=f.count;p<n;p++)for(let v=0;v<i;v++){const m=f.getComponent(p,v);l.setComponent(p+u,v,m)}}else o.set(f.array,c);c+=f.count*i}return a!==void 0&&(l.gpuType=a),l}function $s(e,t,i=new Float32Array(e.length)){const s=new ft;s.setAttribute("position",new O(i,3).setUsage(We)),s.setAttribute("style",new O(e,3)),s.setAttribute("hue",new O(t,3)),s.setAttribute("visibility",new O(new Float32Array(e.length/3).fill(1),1).setUsage(We));const a=new W({transparent:!0,depthWrite:!1,depthTest:!0,blending:rt,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new F(1,1,1)},uFloor:{value:.18}},vertexShader:`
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
        float beam = exp(-abs(p.x) * 26. - abs(p.y) * 3.1) + exp(-abs(p.y) * 26. - abs(p.x) * 3.1);
        float diagonal = exp(-abs(p.x + p.y) * 32. - abs(p.x - p.y) * 9.5) + exp(-abs(p.x - p.y) * 32. - abs(p.x + p.y) * 9.5);
        float halo = exp(-r * r * 24.) * .16;
        float core = exp(-r * r * 74.) * 1.38;
        vec3 color = mix(vHue * uTint, vec3(1., .98, .96), min(1., core * 1.12));
        gl_FragColor = vec4(color * 1.52, (core + halo + beam * 1.12 + diagonal * .22) * vLight * (1. - smoothstep(.76, 1., r)));
      }`}),r=new Lt(s,a);return r.frustumCulled=!1,r.renderOrder=2,r}const Se=10,V=-3.43;function Zo(e){const t=Math.min(1,Math.max(0,e/(Se-1))),i=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:i,droop:.09+.165*i,branches:13-Math.floor(e*.7)}}function Qs(e,t,i){const{attach:s,reach:a,droop:r}=Zo(e),o=Math.max(0,(t-.68)/.32),l=a*t,c=s-r*(.08*t+.58*t**1.95+.34*o*o);return[Math.cos(i)*l,c,Math.sin(i)*l]}const Bs=`
  const float TIERS = ${Se}.;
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
  }`,Ko="iceCrystal",ps={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function Ai(e,{phone:t=!1,phoneOpacity:i=.34,core:s=null,coreStrength:a=1,rim:r="#cfe6ff",rimStrength:o=1}={}){const l={...e.glass};t&&Object.assign(l,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:i});const c=new Ps({...l,flatShading:!0,depthWrite:!1}),d=new ae(r),f=new ae(e.spark.color).multiplyScalar(s?e.spark.intensity*a:0);return c.userData.rimColor=d,c.userData.coreColor=f,c.onBeforeCompile=u=>{u.uniforms.uRim={value:d},u.uniforms.uCore={value:f},u.uniforms.uCoreY={value:s??0},u.uniforms.uRimStrength={value:o},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uCoreY;
varying vec4 vCore;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCore = vec4((modelViewMatrix * instanceMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(instanceMatrix[0].xyz));
        #else
          vCore = vec4((modelViewMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(modelMatrix[0].xyz));
        #endif`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),u.fragmentShader=u.fragmentShader.replace("#include <transmission_fragment>",bo.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},c.customProgramCacheKey=()=>`crystal-${t}-${!!s}`,c}const $i=Math.PI*2,{lerp:ge,smoothstep:ui}=Ei,Ne=.224,Jo=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],Gt=[7,6,6,5,5,4,3,2,1].flatMap((e,t)=>Array.from({length:e},(i,s)=>{const a=(s+.5+.3*Math.sin(t*2.1+s))*$i/e+t*1.31+.4,[r,o,l]=Qs(t,.8+.08*(s%2),a),c=(.56+.07*((s+t*2)%4))*(1-t*.035);return{height:(o+3.4)/6.6,angle:a,size:c,radius:Math.hypot(r,l)+.02,y:o,kind:(s+t)%4,color:(s+t*2)%3}}));function fs(e,t,i){for(let s=0;s<10;s++){const a=(s%2?.056:.113)*t,r=s*$i/10*(i?-1:1)+Math.PI/2;s===0?e.moveTo(Math.cos(r)*a,Math.sin(r)*a):e.lineTo(Math.cos(r)*a,Math.sin(r)*a)}return e.closePath(),e}function Rs(e=!1){const t=fs(new To,e?1.12:.92);return e&&t.holes.push(fs(new Ao,.86,!0)),new Lo(t,{depth:e?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:e?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function ta(){const e=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new zo(e.map(([t,i])=>new ke(t,i)),20)}function ea(e){const t=new ss(.024,.028,.027,9).translate(0,.106,0),i=new ss(.0038,.0038,Ne-.113,5).translate(0,(Ne+.113)/2,0),s=new os(.02,.0036,5,12).translate(0,.136,0),a=[t,i,s];e===2&&a.push(Rs(!0)),e===3&&a.push(new os(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new Pi(.023,10,7).translate(0,-.093,0));const r=a.map(l=>l.index?l.toNonIndexed():l),o=_s(r);for(const l of new Set([...a,...r]))l.dispose();return o}class ia extends Me{constructor(t,i=!1){super(),this.pose=new ko,this.anchors=new Float32Array(Gt.length*3),this.flares=$s(Float32Array.from(Gt.flatMap(({size:l},c)=>[c*1.873,62*l+18,.9+c%9*.17])),Float32Array.from(Gt.flatMap(({color:l})=>Jo[l])));const s=new es({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),a=Ai({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:i}),r=new es({...t.ribbon,color:t.ornament.rim,side:Ci}),o=[new So(.106,1),new Pi(.098,18,14),Rs(),ta()];this.batches=o.map((l,c)=>{const d=Gt.flatMap((p,n)=>p.kind===c?[n]:[]),f=new is(l,c===1?s:a,d.length),u=new is(ea(c),r,d.length);return f.frustumCulled=!1,u.frustumCulled=!1,f.instanceMatrix.setUsage(We),u.instanceMatrix.setUsage(We),c!==1&&d.forEach((p,n)=>f.setColorAt(n,new ae(t.ornament.crystal[Gt[p].color]))),this.add(f,u),{indices:d,mesh:f,trim:u}}),this.flares.material.depthTest=!1,this.flares.material.uniforms.uFloor.value=.42,this.add(this.flares)}update(t,i,s,a,r){const o=ui(a.z,.012,.988),l=ui(a.x,.012,.988);if(this.visible=r>.11&&l>0||o>0,!this.visible)return;this.flares.material.uniforms.uTime.value=t,this.flares.material.uniforms.uAlpha.value=1;const c=this.flares.geometry.attributes.position,d=this.flares.geometry.attributes.visibility,{spin:f,sin:u,cos:p,radiusX:n,radiusZ:v}=s;for(const{indices:m,mesh:g,trim:w}of this.batches)m.forEach((y,M)=>{const{angle:A,radius:k,y:E,height:S,size:b}=Gt[y],L=A+i,z=f+y*$i/Gt.length+.75,T=y%2?.88:1.02,P=Math.sin(z)*n*T,D=Math.cos(z)*v*T,H=.36+Math.sin(y*2.4)*1.25+Math.sin(t*.76+y)*.12,_=Math.sin(t*(1.17+y%5*.11)+y*1.873)*ge(.17,.38,o),B=Math.max(ui(r,S+.075,S+.2)*l,o),R=b*B;this.pose.position.set(ge(Math.cos(L)*k,P*p+D*u,o),ge(E,H,o)+Math.sin(Math.PI*o)*.28,ge(Math.sin(L)*k,D*p-P*u,o)),this.pose.position.toArray(this.anchors,y*3);const I=-L+.42+o*t*.24,nt=Math.sin(_)*Ne*R;this.pose.position.x+=Math.cos(I)*nt,this.pose.position.y-=Math.cos(_)*Ne*R,this.pose.position.z-=Math.sin(I)*nt,this.pose.rotation.set(0,I,_,"YXZ"),this.pose.scale.setScalar(R),this.pose.updateMatrix(),g.setMatrixAt(M,this.pose.matrix),w.setMatrixAt(M,this.pose.matrix),c.setXYZ(y,this.pose.position.x+u*.125*R,this.pose.position.y+.013,this.pose.position.z+p*.125*R),d.setX(y,B*ge(1,.59+.41*(1+Math.cos(z))/2,o))}),g.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=!0;c.needsUpdate=d.needsUpdate=!0}}const Ft=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],ms=Ft,jt=2*Math.PI,sa=new F(0,1,0),qe=[.04,.53,.16,.66,.36],oa=e=>(qe[e]??(e-qe.length)*.382+.13)*jt/Ft[e][2],Li=oa;function aa(e,t,i=1,s=.06){const[a,r,o]=Ft[e],l=(a-V)/6.54,c=new F(.052*Math.sin(l*8)*l,V+l*6.54,.065*Math.sin(l*11)*l),d=e<qe.length,f=e<2,u=r*(f?.132:d?.179:.2),p=u*.19,n=t*jt/o+Li(e),v=new F(Math.cos(n),0,Math.sin(n)),m=c.clone().addScaledVector(v,r);m.y-=u;const g=ye(c,m,p,Math.min(1.06,i));return i>1&&g.addScaledVector(v,r*(i-1)),g.y+=s,g}function ye(e,t,i,s){const a=e.clone().lerp(t,s);return a.y+=i*Math.sin(Math.PI*s),a}function hi({positions:e,normals:t,styles:i}){const s=new ft;return s.setAttribute("position",new ni(e,3)),t&&s.setAttribute("normal",new ni(t,3)),s.setAttribute("style",new ni(i,2)),s}function gs(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function ra(e){const t=gs(27199),i=gs(10871),s={positions:[],normals:[],styles:[]},a={positions:[],normals:[],styles:[]},r={positions:[],styles:[]};function o(u,p,n,v,m,g=0){const w=n.clone().sub(p).cross(v.clone().sub(p)).normalize();for(const y of[p,n,v])u.positions.push(y.x,y.y,y.z),u.normals.push(w.x,w.y,w.z),u.styles.push(m,g)}function l(u,p,n,v){const m=Array.from({length:v},(w,y)=>.98+.1*Math.cos(y*jt*3/v+.19));let g;for(let w=0;w<=n;w++){const y=w/n,M=u(y),A=u(Math.min(1,y+.02)).sub(u(Math.max(0,y-.02))).normalize(),k=(Math.abs(A.y)>.9?new F(1,0,0):sa).clone().cross(A).normalize(),E=A.clone().cross(k),S=m.map((b,L)=>{const z=L*jt/v,T=p(y)*b*(1+.08*Math.sin(y*31+L*2.1));return M.clone().addScaledVector(k,Math.cos(z)*T).addScaledVector(E,Math.sin(z)*T)});if(g)for(let b=0;b<v;b++){const L=(b+1)%v,z=.3+.48*m[b]+.16*i();o(s,g[b],S[b],S[L],z),o(s,g[b],S[L],g[L],z)}g=S}}function c(u,p,n,v,m,g){const w=u.clone().add(p),y=w.y-V;y<.083&&(w.y=V+Math.max(0,.093*Math.exp((y-.083)/.083)-.01));const M=u.clone().lerp(w,.28),A=n.clone().multiplyScalar(v),k=M.clone().sub(A),E=M.clone().add(A);if(o(a,u,k,E,m*.79,g*.59),o(a,k,w,E,m,g),g>.18){const S=e?2:4;for(let b=0;b<S;b++){const L=.18+.8*i()**.65,z=u.clone().lerp(w,L).addScaledVector(A,(i()-.5)*Math.sin(L*Math.PI)*1.7);r.positions.push(z.x,z.y+.008+i()*.014,z.z),r.styles.push(.28+.72*g*(.43+.57*i())*(.57+.43*L),i())}}}function d(u,p,n,v,m,g,w=1,y=!1){const M=S=>ye(u,p,n,S),A=p.clone().sub(u).normalize(),k=new F(-A.z,0,A.x).normalize(),E=Math.min(v,u.distanceTo(p)*1.67);l(M,S=>E*(.025*(1-S)**1.5+.003),e?2:3,5);for(let S=0;S<g;S++){const b=(S+.5)/g,L=M(b+Math.sin(S*2.39996)*.11/g),z=(.27-.17*b)*E*(.62+.38*Math.sin(Math.PI*b)**.62);for(const T of[-1,1])for(let P=0;P<3;P++){const D=A.clone().multiplyScalar(z*(.62+.075*((S+P)%3))).addScaledVector(k,T*z*(.89-.16*P));D.y+=z*(.38-.37*P),y&&P===2&&(D.y-=.205*b**5),D.applyAxisAngle(A,Math.sin(S*2.39996+P*1.53+T*1.91)*.14);const H=new F(-D.z,.16*T*z,D.x).normalize(),_=m*(.73+.27*i()),B=_*(P===0?.98:P===1?.58:.19)*(.45+.55*b)*w;c(L,D,H,z*(.081-.011*P),_,B)}}}const f=u=>new F(.052*Math.sin(u*8)*u,V+u*6.54,.065*Math.sin(u*11)*u);l(f,u=>.092*(1-u)**.78+.008+.039*Math.exp(-u*38),42,15),Ft.forEach(([u,p,n],v)=>{const m=f((u-V)/6.54),g=v<qe.length,w=v<2,y=p*(w?.132:g?.179:.2),M=y*.19,A=Li(v),k=v+1;for(let E=0;E<n;E++){const S=E*jt/n+A,b=new F(Math.cos(S),0,Math.sin(S)),L=new F(-b.z,0,b.x),z=m.clone().addScaledVector(b,p);z.y-=y;const T=k<Ft.length?.5-.5*Math.cos((S-Li(k))*Ft[k][2]):1,P=(g?.43:.57)+.17*(.5+.5*Math.cos(S+.65))+(g?.44:.34)*T+.08*i(),D=_=>ye(m,z,M,_);l(D,_=>p*((g?.018:.033)*(1-_)**1.4+.003),8,7),d(D(g?.43:.54),z,p*.012,p*(g?.76:.92),P,g?e?9:12:e?11:15,1,v===0);const H=4;for(let _=0;_<H;_++)for(const B of[-1,1]){const R=_%2===1,I=_/(H-1),nt=g?.044:.025,Bt=.21+.61*I+B*nt*(1-I),zt=D(Bt),et=p*(.43-.23*I),mt=zt.clone().addScaledVector(b,et*(.61+.12*I)).addScaledVector(L,B*et*.76);mt.y-=et*(w?.202+.11*I:g?.31+.13*I:.44+.14*I),w&&(mt.y=Math.max(mt.y,V+.112+.09*(1-I)));const dt=P*(.74+.26*i());d(zt,mt,et*.046,p*((g?.74:.84)-.38*I),dt*(R?1:g?.68:.8),g?e?5:7:e?7:10);const lt=ye(zt,mt,et*.046,.58),Zt=lt.clone().lerp(mt,R?.71:.43).addScaledVector(L,-B*et*(R?.28:.2));Zt.y-=et*(w?R?.25:.15:R?.38:.22),w&&(Zt.y=Math.max(Zt.y,V+(R?.047:.13))),d(lt,Zt,et*.025,p*((g?.49:.56)-.22*I),dt*(R?1.07:.77),g?e?3:4:e?4:6,R?1.23:.89)}}});for(let u=0;u<Ft.length;u++){const[p,n]=Ft[u];for(let v=0;v<3;v++){const m=v*jt/3+u*1.618,g=f((p-V)/6.54);g.y+=.1;const w=n*(.24+.16*t()),y=g.clone().add(new F(Math.cos(m)*w,-.21-w*.15,Math.sin(m)*w));d(g,y,.034,n*.6,.59+.26*t(),e?8:12,.86)}}for(let u=0;u<5;u++){const p=2.93+.12*t(),n=f((p-V)/6.54),v=u*2.39996,m=.16+.13*t(),g=n.clone().add(new F(Math.cos(v)*m,-.08-.13*t(),Math.sin(v)*m));d(n,g,.012,.34,.81+.15*t(),e?6:9)}for(const[u,p,n]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let v=0;v<7;v++){const m=n+v*jt/7+(t()-.5)*.28,g=f((u-V)/6.54);g.y+=(t()-.5)*.16;const w=p*(.76+.34*t()),y=g.clone().add(new F(Math.cos(m)*w,-.14-w*.22,Math.sin(m)*w)),M=.62+.28*t();d(g,y,.026,p*1.09,M,e?8:12,.9);const A=ye(g,y,.026,.54),k=A.clone().lerp(y,.68);k.x+=Math.sin(m)*w*.21,k.z-=Math.cos(m)*w*.21,k.y-=.063,d(A,k,.012,p*.58,M*.9,e?5:8,.9)}return[hi(s),hi(a),hi(r)]}const Qi=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function vs(e,t,i){return new Z(e,new W({side:Ci,uniforms:t,vertexShader:`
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
      ${Qi}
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
      }`}))}function na(e,t){return new Lt(e,new W({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow;
      ${Qi}
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        float near = smoothstep(-1.54, 1.1, eye.z - modelViewMatrix[3].z);
        vShade = style.x * (.54 + .46 * near);
        vShow = reveal(position.y);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = max(1., uDpr * (.68 + 1.05 * pow(style.y, 2.2)) * clamp(14.5 / -eye.z, .58, 1.22));
      }`,fragmentShader:`
      uniform vec3 uLow, uHigh;
      varying float vShade, vShow;
      void main() {
        vec2 p = 2. * gl_PointCoord - 1.;
        float d = dot(p, p);
        vec3 tint = mix(uLow * .90, mix(uHigh, vec3(1., .91, .89), .68), clamp((vShade - .08) * 1.94, 0., 1.));
        tint = mix(tint, vec3(1., .93, .90), .34 * smoothstep(.50, .92, vShade));
        float alpha = vShow * (.22 + .78 * smoothstep(.12, .75, vShade)) * exp(-3.4 * d) * (1. - smoothstep(.38, .90, d));
        gl_FragColor = vec4(tint, alpha);
      }`}))}function la(e){const t=new ne(1.45,1.3).rotateX(-Math.PI/2).translate(0,V+.003,0);return new Z(t,new W({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      ${Qi}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}class ca extends Me{constructor(t,i){super(),this.uniforms={uCover:{value:1},uBuild:i.uBuild,uDpr:i.uDpr,uLow:i.uLow,uHigh:i.uHigh};const[s,a,r]=ra(t);this.add(vs(s,this.uniforms,!0),vs(a,this.uniforms,!1),na(r,this.uniforms),la(this.uniforms))}update(t){this.visible=t>.001,this.uniforms.uCover.value=t}}const ua=1e6,Ot=1e3,Is=6,se=12,ha=new ne(2,2),di=new Co,da=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,pi=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${Bs}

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
    return ${Is}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${se-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${se-1}.;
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
  }`;function fi(e,t,i=!1){const s=new Ye,a=new W({glslVersion:Si,uniforms:t,vertexShader:da,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:i?rt:Eo,transparent:i}),r=new Z(ha,a);return r.frustumCulled=!1,s.add(r),s}function mi(e,t,i){return new Po(e,t,{depthBuffer:!1,...i})}class pa{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new F(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new F(.69,.11,.34)},uHigh:{value:new F(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};const i=t.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>mi(Ot,Ot,{type:Fo,minFilter:rs,magFilter:rs})),t.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=fi(`${pi}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${Ot} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Ye,this.glowScene.add(this.glow),this.glowBuffer=mi(1,1),this.blurBuffer=mi(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new ke}},this.spread=fi(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new ke}},this.composite=fi(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){const t=new as,i=[],s=[],a=6,r=7;for(let c=0;c<=r;c++)for(let d=0;d<=a;d++){if(i.push(c/r,d/a*2*Math.PI,0),c===r||d===a)continue;const f=c*(a+1)+d,u=f+a+1;s.push(f,u,f+1,f+1,u,u+1)}t.setAttribute("position",new O(new Float32Array(i),3)),t.setIndex(s);const o=Is*se;t.instanceCount=(Se-1)*o;const l=new Z(t,new W({uniforms:this.uniforms,glslVersion:Si,vertexShader:`${pi}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${se}.);
          float sprig = mod(index, ${se}.);
          bool interior = sprig == ${se-1}.;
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
        }`}));return l.frustumCulled=!1,l}createPoints(t){const i=new as;i.setAttribute("position",new O(new Float32Array(3),3)),i.instanceCount=0;const s={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},a=new W({uniforms:s,glslVersion:Si,transparent:!0,blending:rt,depthTest:!t,depthWrite:!1,vertexShader:`${pi}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${Ot}, index / ${Ot}), 0) : target(id, noise);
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
        }`}),r=new Lt(i,a);return r.frustumCulled=!1,r}resize(t,i,s,a){this.uniforms.uDpr.value=s,this.uniforms.uScreen.value=Math.min(t,i)*s,this.glow.material.uniforms.uGlowDpr.value=a*s,this.glowBuffer.setSize(Math.ceil(t*s*a),Math.ceil(i*s*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,i,s,a,r){const o=this.renderer,l=this.uniforms.uCanopyBlend.value;if(this.points.visible=l<1,this.boughCores.visible=l<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,l>=1){this.previousCount=0,o.render(t,i);return}if(this.gpu){const c=this.buffers[this.index];c.scissor.set(0,0,Ot,Math.ceil(s/Ot)),c.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(c),o.render(this.simulation,di),this.uniforms.uPositions.value=c.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(a),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,i),o.setRenderTarget(this.blurBuffer),o.render(this.spread,di),o.setRenderTarget(null),o.render(t,i),o.autoClear=!1,o.render(this.composite,di),o.autoClear=!0}}const ve=new F;function ut(e,t,i,s,a,r){const o=2*Math.PI*a/4,l=Math.max(r-2*a,0),c=Math.PI/4;ve.copy(t),ve[s]=0,ve.normalize();const d=.5*o/(o+l),f=1-ve.angleTo(e)/c;return Math.sign(ve[i])===1?f*d:l/(o+l)+d+d*(1-f)}class Bi extends Es{constructor(t=1,i=1,s=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(t/2,i/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:s,segments:a,radius:r},o===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new F,d=new F,f=new F(t,i,s).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,n=this.attributes.uv.array,v=u.length/6,m=new F,g=.5/o;for(let w=0,y=0;w<u.length;w+=3,y+=2)switch(c.fromArray(u,w),d.copy(c),d.x-=Math.sign(d.x)*g,d.y-=Math.sign(d.y)*g,d.z-=Math.sign(d.z)*g,d.normalize(),u[w+0]=f.x*Math.sign(c.x)+d.x*r,u[w+1]=f.y*Math.sign(c.y)+d.y*r,u[w+2]=f.z*Math.sign(c.z)+d.z*r,p[w+0]=d.x,p[w+1]=d.y,p[w+2]=d.z,Math.floor(w/v)){case 0:m.set(1,0,0),n[y+0]=ut(m,d,"z","y",r,s),n[y+1]=1-ut(m,d,"y","z",r,i);break;case 1:m.set(-1,0,0),n[y+0]=1-ut(m,d,"z","y",r,s),n[y+1]=1-ut(m,d,"y","z",r,i);break;case 2:m.set(0,1,0),n[y+0]=1-ut(m,d,"x","z",r,t),n[y+1]=ut(m,d,"z","x",r,s);break;case 3:m.set(0,-1,0),n[y+0]=1-ut(m,d,"x","z",r,t),n[y+1]=1-ut(m,d,"z","x",r,s);break;case 4:m.set(0,0,1),n[y+0]=1-ut(m,d,"x","y",r,t),n[y+1]=1-ut(m,d,"y","x",r,i);break;case 5:m.set(0,0,-1),n[y+0]=ut(m,d,"x","y",r,t),n[y+1]=1-ut(m,d,"y","x",r,i);break}}static fromJSON(t){return new Bi(t.width,t.height,t.depth,t.segments,t.radius)}}const St=.642,J=.647,ht=.155,vt=.085,ys=Math.PI/4,{lerp:Re,smoothstep:ws}=Ei,Xt=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(e=>({...e,footprint:.346*Math.hypot(e.size[0],e.size[2])+.042}));function fa(e,t){return Xt.reduce((i,{x:s,z:a,footprint:r})=>Math.max(i,s*e+a*t+r),0)}const ma=Math.max(...Xt.map(({x:e,z:t,footprint:i})=>Math.hypot(e,t)+i));function bs(e,t,i){const s=[],a=[],r=[],o=[];for(let d=0;d<=e;d++){const f=d/e,[u,p,n,v,m=[0,Math.sin(v),Math.cos(v)]]=t(f);for(let g=0;g<=4;g++){const w=2*g/4-1,y=i(f)*w,M=(1-w*w)*.014*Math.sin(Math.PI*f);s.push(u+m[0]*y,p+m[1]*y+Math.cos(v)*M,n+m[2]*y-Math.sin(v)*M),a.push(w*.5+.5,f);const A=.74+.43*w*w+.15*Math.sin(f*17+w*2.4);if(r.push(A,A*.99,A*.96),d===0||g===4)continue;const k=(d-1)*5+g,E=k+4+1;o.push(k,k+1,E,E,k+1,E+1)}}const c=new ft;return c.setAttribute("position",new O(new Float32Array(s),3)),c.setAttribute("uv",new O(new Float32Array(a),2)),c.setAttribute("color",new O(new Float32Array(r),3)),c.setIndex(o),c.computeVertexNormals(),c}function xs(e){const t=e.map(s=>s.index?s.toNonIndexed():s),i=_s(t);for(const s of t)s.dispose();for(const s of e)s.index&&s.dispose();return i}function ga(){const e=(c,d,f,u,p,n,v)=>new Bi(c,d,f,2,u).translate(p,n,v),t=St+.045,i=e(St,J-ht,St,.022,0,(J-ht)/2,0),s=i.groups.find(({materialIndex:c})=>c===2),a=[];for(let c=0;c<i.attributes.position.count;c++)(c<s.start||c>=s.start+s.count)&&a.push(c);i.setIndex(a),i.clearGroups();const r=e(t,ht,t,.023,0,J-ht/2+.003,0),o=[e(t,.009,vt,.003,0,J+.005,0),e(vt,.009,t,.003,0,J+.008,0),e(vt,.052,vt*.78,.017,0,J+.03,0)],l=[];for(const c of[-1,1]){const d=c*(St/2+.004),f=c*(t/2+.003),u=J-ht;o.push(e(.011,u,vt,.004,d,u/2,0),e(vt,u,.011,.004,0,u/2,d),e(.01,ht,vt,.004,f,J-ht/2,0),e(vt,ht,.01,.004,0,J-ht/2,f));for(const n of[.014,u,J-.012]){const v=n>=u?t:St,m=c*(v/2-.004);l.push(e(v,.009,.009,.003,0,n,m),e(.009,.009,v,.003,m,n,0))}for(const n of[-1,1])l.push(e(.011,u-.018,.011,.003,c*(St/2-.005),u/2,n*(St/2-.005))),l.push(e(.008,ht-.027,.008,.003,c*(t/2-.009),J-ht/2,n*(t/2-.009)));const p=c>0?.298:.28;o.push(bs(42,n=>{const v=n*2*Math.PI,m=Math.cos(v),g=Math.sin(v),w=.36,y=Math.cos(w),M=Math.sin(w),A=p*.48,k=.056,E=-A*m,S=k*g,b=new F(c*(-m*k*y-g*A*M),-m*k*M+g*A*y,.062+.024*Math.cos(v*2)).normalize().toArray();return[c*(.159+E*y-S*M),J+.079+E*M+S*y,.064*g+c*.023*(1-m),c*(.35+.71*g),b]},n=>vt*(.28+.14*Math.sin(Math.PI*n))).rotateY(-ys)),o.push(bs(18,n=>[c*n*(p+.014),J+.024+.03*Math.sin(Math.PI*n)-n*n*.019,n*(c>0?.146:.11),c*(.29+n*.53)],n=>vt*(n>.9?.22:.37)).rotateY(-ys))}for(const c of o)c.attributes.color||c.setAttribute("color",new O(new Float32Array(c.attributes.position.count*3).fill(1),3));return{shell:i,lid:r,bands:xs(o),frame:xs(l)}}function va(e,t){const i=Math.round(215*t**1.4),s=[],a=[],r=new ae(e);for(let c=0;c<i;c++){const d=c%3-1,f=c>=i*.8,u=c%2?-1:1,p=c*47%223/223,n=c*61%223/223,v=f?u*(.177+p*.119):(p-.5)*.519+.033*d,m=f?u*(.18+n*.113):(n-.5)*.528+.012*d,g=c*97%223/223,w=f?.068+g*.369:.042+Math.pow(g,1.24)*.435;s.push(v,w,m);const y=c%14===0?10.8:4+c%13*.44;a.push(y*(1-.32*g),c*1.43,.53+.46*(c*11%17)/16,Number(f))}const o=new ft;o.setAttribute("position",new O(new Float32Array(s),3)),o.setAttribute("aStar",new O(new Float32Array(a),4));const l=new Lt(o,new W({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new F(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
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
      }`}));return l.renderOrder=3,l}function ya(){const e=St/2-.015,t=J-ht-.001,i=new Es(e*2,t,e*2).translate(0,t/2,0),s=new Z(i,new W({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uAlpha:{value:0},uTint:{value:new F(1,.77,.69)},uEye:{value:new F}},vertexShader:`varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uTint, uEye;
      varying vec3 vLocal;
      void main() {
        const vec3 boxMin = vec3(-${e.toFixed(4)}, 0., -${e.toFixed(4)});
        const vec3 boxMax = vec3(${e.toFixed(4)}, ${t.toFixed(4)}, ${e.toFixed(4)});
        vec3 ray = normalize(vLocal - uEye);
        vec3 farSide = mix(boxMin, boxMax, step(vec3(0.), ray));
        vec3 distance = abs(farSide - vLocal) / max(vec3(.0001), abs(ray));
        float lengthInGlass = min(distance.x, min(distance.y, distance.z));
        float radiance = 0., coreLight = 0.;
        for (int i = 0; i < 6; i++) {
          vec3 p = vLocal + ray * (lengthInGlass * (float(i) + .5) / 6.);
          float lateral = 1. - smoothstep(.245, ${e.toFixed(4)}, max(abs(p.x), abs(p.z)));
          float headroom = 1. - smoothstep(.27, .50, p.y);
          float center = exp(-5.7 * dot(p.xz, p.xz));
          float fold = .82 + .18 * sin(25. * p.x + 11. * p.y) * sin(23. * p.z - 8. * p.y);
          radiance += center * lateral * headroom * fold;
          coreLight += exp(-19. * p.y) * center * lateral;
        }
        float volume = 1. - exp(-lengthInGlass * (.67 * radiance + .47 * coreLight) / 6.);
        float hot = min(.62, coreLight * lengthInGlass * .26);
        gl_FragColor = vec4(mix(uTint, vec3(1., .94, .84), hot), volume * uAlpha * 1.38);
      }`}));return s.renderOrder=2,s}function wa(e){const t=new ne(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),i=new Z(t,new W({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uAlpha:e,uTint:{value:new F(.91,.66,.61)},uRibbon:{value:new F(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return i.renderOrder=1,i}function ba(e){const i=new ne(2.3,1.15).translate(0,-.575,.2),s=new Z(i,new W({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uAlpha:e,uTint:{value:new F(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return s.renderOrder=1,s}const xa=ga();class Ma extends Me{constructor(t,i,s,a){super(),this.layout=s,this.restAngle=Math.atan2(s.x,s.z),this.restRadius=Math.hypot(s.x,s.z),this.phone=i,this.phase=a*2.4,this.satin=new ae,this.grounded={value:0},this.contact=wa(this.grounded),this.longLight=ba(this.grounded),this.reflection=new Me,this.reflection.position.set(s.x,V,s.z),this.reflection.add(this.contact,this.longLight);const[r,o,l]=s.size,c=Math.sqrt(r*l);this.contact.scale.set(c,1,.66+.34*s.glow),this.longLight.scale.set(c,o,1),this.glass=Ai({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:i,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=Ai({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:i,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new Ps({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:Ci,vertexColors:!0}),this.frame=new Fs({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});const{shell:d,lid:f,bands:u,frame:p}=xa;this.shell=new Z(d,this.glass),this.lid=new Z(f,this.lidGlass),this.ribbon=new Z(u,this.gold),this.edges=new Z(p,this.frame),this.edges.renderOrder=1,this.sparks=va(t.spark.color,s.glow),this.lantern=ya(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,i,s){this.gold.color.set(this.layout.ribbon[t?0:i?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":i?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":i?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":i?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(s).lerp(new F(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(s,.22),this.longLight.material.uniforms.uTint.value.copy(s).lerp(new F(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(s).lerp(new F(1,.84,.72),.72)}update(t,i,s,a,r,o,l){const{x:c,z:d,yaw:f,lean:u,glow:p,rise:n,inner:v,size:[m,g,w]}=this.layout,y=ws(1-a,.012,.988),M=Math.max(r,y),A=this.restAngle+y*s,k=Math.sin(A),E=Math.cos(A),{sin:S,cos:b,radiusX:L,radiusZ:z}=i,T=k*b-E*S,P=E*b+k*S,D=Re(this.restRadius,L*(v?.73:.99),y),H=Re(this.restRadius,z*(v?.62:.78),y),_=M*Re(1,this.phone?.69:.84,y),B=v?y*Re(1.29,1,y):y,R=u*(1-y),I=f+y*(2*Math.sin(s+this.phase)),nt=Math.abs(Math.sin(R))*St/2*(m*Math.abs(Math.sin(I))+w*Math.abs(Math.cos(I)))*_;this.position.set(T*D*b+P*H*S,V+nt+B*(n+Math.sin(t*.81+this.phase)*.11),P*H*b-T*D*S),this.rotation.set(R,I,0),this.scale.set(m*_,g*_,w*_),this.visible=M>.015,this.grounded.value=p*r*ws(a,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=M*.82,this.lantern.material.uniforms.uAlpha.value=M*(.37+.63*p),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(o.x-c*l,o.z-d*l)}}function ka(e,t=!1){const i=new Ye,s=new Z(new Pi(20,32,16),new W({side:Do,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));i.add(s);const a=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[v,m,g]of a){const w=new Z(new ne(...m),new Fs({color:new ae(...g),side:2}));w.position.fromArray(v),w.lookAt(0,0,0),i.add(w)}const r=t?140:260,o=new Float32Array(r*3),l=new Float32Array(r*3);let c=4127;const d=()=>(c=c*1664525+1013904223>>>0)/4294967296;for(let v=0;v<r;v++){const m=d()*1.4-.45,g=d()*Math.PI*2,w=Math.sqrt(1-m*m)*9;o.set([Math.cos(g)*w,m*9,Math.sin(g)*w],v*3);const y=d()<.7,M=3+d()*9;l.set(y?[M,M*.82,M*.55]:[M*.6,M*.82,M],v*3)}const f=new ft;f.setAttribute("position",new O(o,3)),f.setAttribute("color",new O(l,3));const u=new Lt(f,new W({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));i.add(u);const p=new xo(e),n=p.fromScene(i,0,.1,30,{size:t?128:256});return p.dispose(),i.traverse(v=>{v.geometry?.dispose(),v.material?.dispose()}),n}const Sa=Math.PI*2;function Hs(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function Ta(e){const t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}const xe=Array.from({length:257},(e,t)=>Ta(t/256*Sa)),Wt=[0];for(let e=1;e<xe.length;e++){const[t,i]=xe[e],[s,a]=xe[e-1];Wt.push(Wt[e-1]+Math.hypot(t-s,i-a))}function Aa(e){const t=e*Wt[256];let i=0,s=256;for(;s-i>1;){const r=i+s>>>1;Wt[r]<t?i=r:s=r}const a=(t-Wt[i])/(Wt[s]-Wt[i]);return xe[i].map((r,o)=>r+(xe[s][o]-r)*a)}function La(){const e=Hs(2736),t=520,i=new Float32Array(t*3),s=new Float32Array(t);for(let l=0;l<t;l++)i.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],l*3),s[l]=e()**4;const a=new ft;a.setAttribute("position",new O(i,3)),a.setAttribute("aSize",new O(s,1));const r=new W({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:rt,vertexShader:`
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
    `}),o=new Lt(a,r);return o.frustumCulled=!1,o}const qt=2*Math.PI;Array.from({length:10},(e,t)=>{const i=t*qt/10,s=t%2?.39:1;return[Math.sin(i)*s,Math.cos(i)*s]});function Gs(e){const t=e();if(t<.22){const p=e()*qt,n=Math.pow(e(),1.3)*.24;return[Math.cos(p)*n,Math.sin(p)*n]}const i=Math.floor(e()*8),s=i%2===0,a=s?i===0||i===4?1.15:1.02:.78,r=s?.17:.125,o=i*qt/8,l=Math.sin(o),c=Math.cos(o);if(t<.56){const p=e()<.5?-1:1,n=Math.pow(e(),.92),v=.12+n*(a-.12),m=(1-n)*r,g=(e()-.5)*.014;return[l*v+c*(p*m+g),c*v-l*(p*m+g)]}if(t<.76){const p=e()<.5?-1:1,n=Math.pow(e(),.95),v=.12+n*(a-.12),m=(1-n)*r*Math.pow(e(),.7);return[l*v+c*p*m,c*v-l*p*m]}if(t<.89){const p=(i+1)*qt/8,n=e(),v=s?.36:.29,m=s?.29:.36,g=Math.sin(o)*v*(1-n)+Math.sin(p)*m*n,w=Math.cos(o)*v*(1-n)+Math.cos(p)*m*n;return[g+(e()-.5)*.012,w+(e()-.5)*.012]}const d=(i+.5)*qt/8,u=.16+Math.pow(e(),.95)*.3;return[Math.sin(d)*u+(e()-.5)*.008,Math.cos(d)*u+(e()-.5)*.008]}function Os(e,t=!1){const i=e()*qt,s=t?e()<.78?.84+.16*Math.sqrt(e()):.35+.49*Math.sqrt(e()):Math.sqrt(e());return[Math.sin(i)**3*s,(13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i)+2)/16*s]}function za(e){const t=Math.floor(e()*6)*qt/6;let i=0,s=e();if(e()<.65){const a=e()*.32;s=(e()<.52?.42:.65)+a*.65,i=a*(e()<.5?1:-1)}return i+=(e()-.5)*.06,[Math.sin(t)*s+Math.cos(t)*i,Math.cos(t)*s-Math.sin(t)*i]}function Us(e,t,i=e==="star"?2400:1450){const s=Hs(937153),a=new Float32Array((i+1)*3),r=new Float32Array(i+1),o=e==="heart"?Os:e==="snowflake"?za:Gs;r[0]=-1;for(let c=1;c<=i;c++){const[d,f]=e==="custom"&&t?.length?t[Math.floor(s()*t.length)]:o(s);a.set([d,f,(s()-.5)*.012],c*3),r[c]=s()}const l=new ft;return l.setAttribute("position",new O(a,3)),l.setAttribute("seed",new O(r,1)),l}function Ms(e,t){const i=new W({transparent:!0,depthWrite:!1,depthTest:!1,blending:rt,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new F(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new Lt(Us(e,null,t),i);return s.frustumCulled=!1,s}async function Ca(e){const t=await createImageBitmap(e),i=document.createElement("canvas");i.width=i.height=72;const s=i.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(t.width,t.height),r=t.width*a,o=t.height*a;s.drawImage(t,(72-r)/2,(72-o)/2,r,o),t.close();const l=s.getImageData(0,0,72,72).data,c=[];for(let g=0;g<72;g++)for(let w=0;w<72;w++){const y=(g*72+w)*4;l[y+3]>128&&Math.min(l[y],l[y+1],l[y+2])<235&&c.push([w,g])}if(c.length<12){for(let g=0;g<5184;g++)l[g*4+3]>128&&c.push([g%72,Math.floor(g/72)]);if(c.length>r*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(c.length<12)throw new Error("The shape has too few visible pixels.");const d=c.map(([g])=>g),f=c.map(([,g])=>g),u=Math.min(...d),p=Math.min(...f),n=Math.max(...d),v=Math.max(...f),m=Math.max(n-u,v-p,1)/2;return c.map(([g,w])=>[Math.round((g-(u+n)/2)/m*1e3)/1e3,Math.round(((p+v)/2-w)/m*1e3)/1e3])}function xt(e,t,i){let s=9241;const a=()=>(s=s*1664525+1013904223>>>0)/4294967296,r=new Float32Array(e*t);for(let l=0;l<e;l++)r.set(i(a,l),l*t);const o=new ft;return o.setAttribute("position",new O(new Float32Array(e*3),3)),o.setAttribute("seed",new O(r,t)),o}function Mt(e,t,i,s){const a=new Lt(e,new W({uniforms:t,vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:rt}));return a.frustumCulled=!1,a}const js=132e3,ks=6,Pa=7.8,Ea=Xt.map(({x:e,z:t,size:i,footprint:s})=>`vec4(${e.toFixed(3)}, ${t.toFixed(3)}, ${(s-.08).toFixed(3)}, ${(.647*i[1]).toFixed(3)})`).join(", "),Fa=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Xt.length}] = vec4[${Xt.length}](${Ea});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Xt.length}; i++) {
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
  }`;function Da(){const e=Mt(xt(js,4,(t,i)=>[i%ks,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new F},uTint:{value:new F(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${Fa}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${Pa.toFixed(1)} + seed.x / ${ks.toFixed(1)});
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
    }`);return e.material.depthTest=!0,e}const Ie=6,_a=4200;function zi(){const e=xt(_a*Ie,4,(t,i)=>{i%Ie===0&&(zi.seed=[t(),t(),t(),t()]);const[s,a,r,o]=zi.seed;return[s,a,r,i%Ie+o*.5]});return Mt(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new F(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${Bs}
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
      float trail = 1. - k / ${Ie}.;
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
    }`)}function $a(){let t=71312;const i=()=>(t=t*1664525+1013904223>>>0)/4294967296,s=new Float32Array(555),a=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(185);for(let c=0;c<185;c++){const d=Math.min(Se-1,Math.floor(Se*(1-i()**.58))),f=i()<.72,u=f?.86+.2*i():.48+.38*i(),p=Qs(d,u,i()*Math.PI*2);s.set(p,c*3),a.set(c%4?[1,.95,.96]:[1,.92,.82],c*3),r.set([i()*32,f?18.6+i()**1.9*20:12+i()**2.2*14,.45+i()*1.8],c*3),o[c]=f?1.07:.96}const l=$s(r,a,s);return l.geometry.attributes.visibility.array.set(o),l.material.depthTest=!1,l.material.uniforms.uFloor.value=.44,l}function Qa(){return Mt(xt(2048,3,(t,i)=>[i%4,Math.floor(i/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function Ba(){return Mt(xt(100,4,e=>[e(),e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const Ws=1100;function Ra(){const e=xt(Ws,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return Mt(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function Ia(){const e=xt(64,4,t=>[t()*6.2832,.35+t()*.55,t(),t()]);return Mt(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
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
    }`)}function Ha(){const e=xt(900,4,t=>{const i=t()*1.7-.7,s=t()*6.2832,a=Math.sqrt(1-i*i);return[Math.cos(s)*a,i,Math.sin(s)*a,t()]});return Mt(e,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new F(0,3.5,0)}},`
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
    }`)}const Ga="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Ns=7e3;function Oa(){const e=xt(Ns,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return Mt(e,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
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
    }`)}const He=20,Ss=12,Ua=160,ja=140;function Wa(){let e=48271;const t=()=>(e=e*1664525+1013904223>>>0)/4294967296,i=[],s=He+Ss,a=[],r=2,o=ms.length-3,l=(g,w,y,M)=>{const A=aa(g,w,y,M),k=.78;for(const E of i)if(E.distanceTo(A)<k)return null;return A};for(let g=0;g<s;g++){const w=g<He,y=w?g/He:(g-He)/Ss;let M=null;for(let S=0;S<28&&!M;S++){const b=o-r,L=r+(w?y:(y+.14)%1)*b,z=Math.max(r,Math.min(o,Math.round(L+(t()-.5)*1.6))),T=ms[z][2],P=Math.floor((g*1.618034*T+S*.618*T)%T),D=.9+.16*t(),H=.08+.08*t();M=l(z,P,D,H)}if(!M)continue;i.push(M);const A=w?.145+.048*t():.125+.042*t(),k=t()*Math.PI*2,E=(t()-.5)*(w?.35:.28);a.push({anchor:M,isStar:w,size:A,phase:k,tilt:E,particles:w?Ua:ja})}const c=a.reduce((g,w)=>g+w.particles,0),d=new Float32Array(c*3),f=new Float32Array(c*3),u=new Float32Array(c*4),p=new Float32Array(c);let n=0;for(const g of a)for(let w=0;w<g.particles;w++){const[y,M]=g.isStar?Gs(t):Os(t,!0);d[n*3]=g.anchor.x,d[n*3+1]=g.anchor.y,d[n*3+2]=g.anchor.z,f[n*3]=y,f[n*3+1]=M,f[n*3+2]=(t()-.5)*.015,u[n*4]=g.size,u[n*4+1]=g.phase,u[n*4+2]=g.tilt,u[n*4+3]=g.isStar?1:0,p[n]=t(),n++}const v=new ft;v.setAttribute("position",new O(d,3)),v.setAttribute("localPos",new O(f,3)),v.setAttribute("meta",new O(u,4)),v.setAttribute("seed",new O(p,1));const m=new Lt(v,new W({transparent:!0,depthWrite:!1,depthTest:!0,blending:rt,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new F(1,.86,.88)}},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      void main() {
        float scale = meta.x;
        float phase = meta.y;
        float breathe = 0.94 + 0.08 * sin(uTime * 1.15 + phase);
        float ang = meta.z + sin(uTime * 0.55 + phase) * 0.06;
        float ca = cos(ang), sa = sin(ang);
        vec2 rotated = mat2(ca, -sa, sa, ca) * (localPos.xy * scale * breathe);
        // Billboard cleanly in view space so every mini star & heart is crisp from any angle.
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        eye.xy += rotated;
        gl_Position = projectionMatrix * eye;
        float twinkle = 0.58 + 0.42 * pow(0.5 + 0.5 * sin(uTime * (2.2 + seed * 2.8) + seed * 91. + phase), 2.5);
        gl_PointSize = max(1., uDpr * (0.95 + 0.92 * twinkle) * clamp(15. / -eye.z, 0.72, 1.55));
        vStar = meta.w;
        vLight = uAlpha * (0.68 + 0.32 * twinkle) * (0.78 + 0.22 * sin(uTime * 0.9 + phase));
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
      }`}));return m.frustumCulled=!1,m.renderOrder=1,m}function Na(){const t=xt(2e4,4,(i,s)=>[s/2e4,i(),i(),i()]);return Mt(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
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
    }`)}function qa(){const e=xt(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return Mt(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function qs(e,t,i,s){const a=new ft;a.setAttribute("position",new O(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const r=new Z(a,new W({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:rt,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${e.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return r.frustumCulled=!1,r}function Va(){const e=new ne(15,15).rotateX(-Math.PI/2).translate(0,V-.004,0);return new Z(e,new W({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uAlpha:{value:0},uLow:{value:new F},uHigh:{value:new F}},vertexShader:`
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
      }`}))}function Xa(){const e=qs(3.4,3.7,{uAlpha:{value:0},uLow:{value:new F},uHigh:{value:new F}},`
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
    }`);return e.position.y=-.1,e}function Ya(){return qs(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new F(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}const gi=new F(1,1,1),Za=new F(1,.82,.77),Ve=2300,Vs=3850,Ge=Ve+Vs+450,Ka={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},vi=16.62,yi=Math.tan(Math.PI*35/360),{clamp:it,damp:Ut,euclideanModulo:Ja,lerp:st,smoothstep:N}=Ei;class Xs{constructor(t,i,s={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.phone=!!s.phone;const a=ps[s.materialPreset]??ps[Ko];if(this.renderer=new Mo({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new Ye,this.environment=ka(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new _o(35,1,.1,75),this.field=new pa(this.renderer),this.fir=new ca(this.phone,this.field.uniforms),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new F(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new Me,this.world.add(this.display),this.air=La(),this.world.add(this.air),this.wakes=Qa(),this.stars=Array.from({length:5},()=>Ms("star",350)),this.topper=Ms("heart"),this.swirl=Ra(),this.streaks=Ia(),this.burst=Ha(),this.galaxy=Oa(),this.ribbons=Na(),this.ribbons.material.depthTest=!0,this.ornaments=new ia(a,this.phone),this.boughs=$a(),this.motifs=Wa(),this.streams=zi(),this.rings=Da(),this.firework=Ba(),this.flies=qa(),this.glow=Xa(),this.mirror=Va(),this.flare=Ya(),this.gifts=Xt.map((o,l)=>new Ma(a,this.phone,o,l)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new ke,this.orbitGoal=new ke,this.cameraDistance=vi,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||(this.phone?24e3:14e4),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new F,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(t,i){this.topper.geometry.dispose(),this.topper.geometry=Us(t,i),this.topperKind=t}setColors(t,i=!1){for(const[r,o]of[this.low,this.high].entries()){const l=Number.parseInt(t[r].slice(1),16);o.set((l>>16)/255,(l>>8&255)/255,(l&255)/255)}const s=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,a=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(const r of this.gifts)r.setPalette(s,a,this.high);i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(Ka[t])}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(const i of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(s=>s.longLight.material.uniforms)])i.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height,this.camera.zoom=this.frontDesign?Math.min(1,this.camera.aspect*1.9/(16/9)):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign?vi:vi*Math.max(1,(this.phone?.65:.8)/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,i){if(this.state==="cloud"){this.spinVelocity=it(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=it(this.orbitGoal.y+i*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=it(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=it(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,i){let s;for(const a of this.orbs)a.active&&Math.hypot(t-a.x,i-a.y)<=a.radius+11&&(!s||a.depth<s.depth)&&(s=a);return s?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();const t=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(t*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(t,i){if(this.settings.fixedCount||t<=0||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((l,c)=>l-c);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?ua:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):s<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(a!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(t){if(document.hidden&&!this.settings.still)return;const i=t-this.previous,s=it(i/1e3,0,.05);this.previous=t;const a=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,o=this.reduced?2:it((r-Ve)/Vs*1.1,-.07,2);this.adapt(i,t);const l=this.burstAt===void 0?0:N(a-this.burstAt,0,4.2),c=this.showStart!==void 0,d=c?st(.95,1,l):1,f=c?st(st(-.32,.14,it(o,0,1)),0,l):0;this.orbit.x=Ut(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=Ut(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=Ut(this.sweep??0,f,3,s),this.gestureScale=Ut(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const u=this.phone&&!this.frontDesign?-.42:-.098,p=V*this.gestureScale-u,n=this.frameDistance*d*this.zoom;this.cameraDistance=Ut(this.cameraDistance,n,c?2.2:7,s);const v=Math.asin(it((p+.46)/this.cameraDistance,-.95,.95)),m=Math.asin(it(p/this.cameraDistance+.1,-.95,.95)),g=Math.max(v,m+this.orbit.y),w=Math.sin(g),y=Math.cos(g),M=this.orbit.x+this.sweep,k=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?fa(Math.sin(M),Math.cos(M)):ma)*this.gestureScale,E=it(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),S=yi/this.camera.zoom;this.clearance=k*y+p*w+(k*w-p*y)/(S*E),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,this.clearance));const b=this.cameraDistance*y;this.camera.position.set(Math.sin(M)*b,u+w*this.cameraDistance,Math.cos(M)*b),this.camera.lookAt(0,u,0),this.camera.updateMatrixWorld();const L=this.reduced?1:1-Math.exp(-4.5*s);this.weights.lerp(this.targetWeights,L),this.turn=Ut(this.turn,a*.068+this.pointer*.33,3.1,s);const z=this.field.uniforms;z.uBuild.value=o,z.uTime.value=a,z.uTurn.value=this.turn,z.uWide.value=Math.max(1,this.camera.aspect/1.6),z.uRim.value=this.phone?.45:1,z.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1);const T=(.2+this.spinVelocity)*s;this.spin+=T,this.state!=="tree"?(this.giftTurn+=T,this.weights.x<.012&&(this.giftTurn=Ja(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(M),this.carousel.cos=Math.cos(M),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*S*this.camera.aspect*(this.phone?.74:.76)),z.uLow.value.lerp(this.low,L),z.uHigh.value.lerp(this.high,L),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=Ut(this.air.material.uniforms.uSnow.value,this.snow,2,s),this.updateStars(a,o),this.updateEffects(a,o,r,s);const P=N(this.weights.x,.38,.96)*N(o,.12,1.19);this.fir.update(P),z.uCanopyBlend.value=P,this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(a),this.onFrame?.(t,s,r)}updateStars(t,i){const s=i>-.046&&i<1.15,a=N(i,-.045,.03)*(1-N(i,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=i,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=a;for(const[l,c]of this.stars.entries()){const d=it(i-l*.034,0,1),f=i*Math.PI*6.5+l*Math.PI*.4+.6,u=(2.9*(1-d)**.84+.07)*(1-N(i,1.05,1.14)),p=N(i,-.045,.034);c.visible=s,c.position.set(st((l-2)*.32,Math.cos(f)*u,p),st(-.8,-3.42+6.56*d,p),Math.sin(f)*u*p),c.scale.setScalar(.25+(1-d)*.075),c.rotation.set(c.position.z*-.017,this.orbit.x,t*.6+l*2.1);const n=c.material.uniforms;n.opacity.value=a,n.time.value=t,n.flare.value=.83,n.tint.value.set(1,.85-l*.053,.49+l*.065)}const r=N(i,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;const o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*this.weights.x*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(gi,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(Za,.78))}updateEffects(t,i,s,a){const r=this.weights.x,o=N(i,1,1.3)*r,l=it(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Ws*l*st(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*st(.33,1,this.snow)));const c=this.swirl.material.uniforms;c.uTime.value=t,c.uAlpha.value=N(i,.15,.9)*st(.22,1,this.snow),c.uFocus.value=this.cameraDistance;const d=this.streaks.material.uniforms;d.uTime.value=t,d.uAlpha.value=o,d.uLow.value.copy(this.field.uniforms.uLow.value),d.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=t);const f=this.burst.material.uniforms,u=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=u>=0&&u<4.5,f.uTime.value=u,f.uClock.value=t,f.uOrigin.value.set(0,3.5,0);const p=this.field.uniforms.uLow.value,n=this.field.uniforms.uHigh.value,v=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&i>-.07&&i<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Ns*l)),v.uBuild.value=i,v.uTime.value=t;const m=this.ribbons.material.uniforms;m.uBuild.value=i,m.uTime.value=t;const g=this.cameraDistance*yi*this.camera.aspect/(this.gestureScale*this.camera.zoom);m.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,g*.89/2.75):1,m.uFine.value=this.phone?.86:1;const w=this.phone?st(.43,.57,N(this.count,24e3,105e3)):.74;m.uAlpha.value=N(i,.18,.92)*r*w,this.ribbons.visible=m.uAlpha.value>.01,this.weights.z>.02?this.ornaments.update(t,this.turn,this.carousel,this.weights,i):this.ornaments.visible=!1;const y=this.boughs.material.uniforms;y.uTime.value=t,y.uSpin.value=this.turn,y.uAlpha.value=o*.15,this.boughs.visible=y.uAlpha.value>.01;const M=this.motifs.material.uniforms;M.uTime.value=t,M.uTint.value.copy(n).lerp(gi,.32),M.uAlpha.value=N(i,.38,1.18)*N(r,.38,.96)*(this.phone?.9:1),this.motifs.visible=M.uAlpha.value>.01,this.streams.visible=!1;const A=this.flies.material.uniforms;A.uTime.value=t,A.uAlpha.value=o*.34,v.uLow.value.copy(p),v.uHigh.value.copy(n);const k=this.glow.material.uniforms;k.uAlpha.value=N(i,.2,1.1)*r*(this.frontDesign?1.2:1),k.uLow.value.copy(p),k.uHigh.value.copy(n),this.glow.quaternion.copy(this.camera.quaternion);const E=this.mirror.material.uniforms;E.uAlpha.value=o*(this.frontDesign?1.2:1),E.uLow.value.copy(p),E.uHigh.value.copy(n),this.mirror.visible=o>.01;const S=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,S.uAge.value=u,S.uTime.value=t,S.uAlpha.value=r*(this.topperKind==="star"?.82:1),S.uSoft.value=this.topperKind==="star"?1:0,S.uTint.value.copy(n).lerp(gi,.3);for(const z of this.gifts)z.update(t,this.carousel,this.giftTurn,r,o,this.camera.position,this.gestureScale);const b=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(js*(this.phone?.48:.72+.28*l))),b.uTime.value=t,b.uAlpha.value=N(i,-.06,.57)*(.15+.85*r),b.uTint.value.copy(p).lerp(n,.84),b.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),b.uGift.value=this.gifts[0].grounded.value;const L=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&i>1.05&&r>.96&&L<1.85,this.firework.visible){const z=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:T,cos:P}=this.carousel,D=z*(this.phone?2.75:5.2);this.firework.position.set(D*P-5.3*T,1.6+z*.55,-5.3*P-D*T),this.firework.material.uniforms.uTime.value=L,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){const i=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const p of this.orbs)p.active=!1,p.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(s,.001),r=this.height*this.camera.zoom/(2*yi),{spin:o,sin:l,cos:c,radiusX:d,radiusZ:f}=this.carousel,u=Math.min(1,4/Math.sqrt(i));for(let p=0;p<i;p++){const n=this.orbs[p],v=p*2.39996,[m,g]=Aa((p+.53)/i),w=o+p*Math.PI*2/i+.38,y=Math.sin(w),M=Math.cos(w),A=y*d,k=M*f,E=(p%3-1)*.5+Math.sin(t*.7+v)*.13,S=st(k*c-A*l,1.5+Math.cos(v+t*.42)*.33,a),b=st(A*c+k*l,m*.91,a),L=st(E,g*.9+.13,a);this.photoPosition.set(b*s,L*s,S).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const z=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const T=it(r*.48*this.gestureScale/z*u,13,this.phone?46:76);n.x=(this.photoPosition.x*.5+.5)*this.width,n.y=(-this.photoPosition.y*.5+.5)*this.height,n.radius=T,n.depth=this.photoPosition.z,n.active=s>.62&&this.state!=="tree";const P=T/45*(.28+s*.72),D=N(s,.14,.72)*st(.58+.42*N(M,-1,.78),1,a),H=y*-25*(1-a);n.button.style.transform=`translate3d(${n.x-45}px,${n.y-45}px,0) perspective(450px) rotateY(${H}deg) scale(${P})`,n.button.style.opacity=D.toFixed(3),n.button.style.zIndex=Math.round((1-n.depth)*1e4)}}}async function tr(e){const t=document.createElement("canvas"),i=new Xs({clientWidth:720,clientHeight:760},t,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return i.setColors(e.colors,!0),i.setTopper(e.topper,e.shape),i.setBackground(e.background),i.frame(i.started+1e3),await new Promise(s=>t.toBlob(s,"image/png"))}finally{i.environment.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss()}}const er="http://www.w3.org/2000/svg",Ys=/[，。！？；、：,.!?;:—…]/u,X=/\p{Script=Han}/u,ir=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),sr=new Intl.Segmenter("zh",{granularity:"word"}),Dt=e=>Array.from(ir.segment(e),({segment:t})=>t),yt=document.createElement("canvas").getContext("2d"),le='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Ri=.3,we=/^[，。、！？；：…）》」』】,.!?;:]+$/u,or=/^[（《「『【]+$/u,Zs=/\p{Script=Latin}/u,Vt=document.createElement("canvas");Vt.width=256;Vt.height=256;const Pt=Vt.getContext("2d",{willReadFrequently:!0}),Oe=new Map;let Ts=-1;function Et(e,t){if(!e||!e.trim()||!Pt||t<=0)return null;const i=document.fonts?[...document.fonts].filter(y=>y.status==="loaded").length:0;i!==Ts&&(Oe.clear(),Ts=i);const s=Math.round(t),a=`${e}@${s}`;if(Oe.has(a))return Oe.get(a);const r=Math.max(24,Math.ceil(s*.8)),o=Math.ceil(s*2.4+r*2),l=Math.ceil(s*2.8+r*2);Vt.width<o&&(Vt.width=o),Vt.height<l&&(Vt.height=l);const c=r,d=Math.ceil(r+s*1.55);Pt.clearRect(0,0,o,l),Pt.font=`${s}px ${le}`,Pt.fillStyle="#fff",Pt.textBaseline="alphabetic",Pt.fillText(e,c,d);const f=Pt.measureText(e).width,u=Pt.getImageData(0,0,o,l).data;let p=o,n=-1,v=l,m=-1;for(let y=0;y<l;y++){const M=y*o*4;for(let A=0;A<o;A++)u[M+A*4+3]>20&&(A<p&&(p=A),A>n&&(n=A),y<v&&(v=y),y>m&&(m=y))}const g=t/s,w=n>=p?{width:f*g,left:(p-c)*g,right:(n-c)*g,top:(v-d)*g,bottom:(m-d)*g,center:((v+m)*.5-d)*g,height:(m-v)*g}:null;return Oe.set(a,w),w}const ar={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},rr={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function at(e,t={},i){const s=document.createElementNS(er,e);for(const[a,r]of Object.entries(t))s.setAttribute(a,r);return i!==void 0&&(s.textContent=i),s}function nr(e){const t=[];let i="";for(const{segment:s}of sr.segment(e))or.test(s)?i+=s:we.test(s)&&t.length?t[t.length-1]+=s:(t.push(i+s),i="");return i&&t.push(i),t}const lr=e=>e.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function wi(e,t,i,s,a,r=!1){yt.font=`${i}px ${le}`;const o=c=>{const d=Array.from(c),f=a?d.slice(0,-1).filter(u=>X.test(u)).length*i*Ri:0;return yt.measureText(c).width+s*d.length-f},l=[];for(const c of e.split(`
`)){let d="";const f=u=>{for(const p of u){d&&o(d+p)>t&&p.trim()&&(l.push(d.trimEnd()),d="");for(const n of o(p)>t?Dt(p):[p])d&&o(d+n)>t&&(l.push(d.trimEnd()),d=""),(d||n.trim())&&(d+=n)}};if(!a)f(c.match(/\s+|\S+/gu)??[]);else for(const u of lr(c))if(o(d+u)<=t)d+=u;else if(o(u)<=t)l.push(d.trimEnd()),d=u;else if(r)f(nr(u));else{d.trim()&&l.push(d.trimEnd());const p=Ks(u,t,i,s,a,!0);l.push(...p.slice(0,-1)),d=p.at(-1)??""}l.push(d.trimEnd())}return l}function Ks(e,t,i,s,a,r=!1){const o=wi(e,t,i,s,a,r),l=o.at(-1)??"",c=Dt(l).length<=3||l.length<(o[0]?.length??0)*.4;if(o.length<2||!c)return o;let d=t*.45,f=t;for(let u=0;u<14;u++){const p=(d+f)/2;wi(e,p,i,s,a,r).length>o.length?d=p:f=p}return wi(e,f,i,s,a,r)}const cr=(e,t,i,s,a)=>e.split(`
`).flatMap(r=>Ks(r,t,i,s,a));function ur(e,t){const i=Dt(e.trimStart())[0];return i?(yt.font=`${t}px ${le}`,yt.measureText(i).actualBoundingBoxLeft):0}function hr(e,t){let i=!1;return Dt(e).flatMap(s=>{const a=i?-t*Ri:0;return i=X.test(s),[a,...Array(s.length-1).fill(0)]}).join(" ")}function Js(e,t,i,s){e.textContent="";const a=Dt(t).map((y,M,A)=>{const k=M>0?A[M-1]:"";return y===","&&X.test(k)?"，":y}),r=a.some(y=>Zs.test(y)),o=r?Et("ear",i)??Et("ar",i)??Et("a",i):null,l=Et("柯",s),c=r&&o?o.bottom:l?.bottom??-s*.03,d=[];let f=0;const u=(y,M)=>X.test(y)?s:M>=0&&X.test(a[M])&&we.test(y)?y==="，"?s*1.48:s*1.15:i,p=(y,M)=>{if(y<0||M>=a.length)return 0;const A=a[y],k=a[M];if(!A||!k||!A.trim()||!k.trim())return 0;const E=X.test(A),S=X.test(k),b=u(A,y-1),L=u(k,y),z=Et(A,b),T=Et(k,L);yt.font=`${i}px ${le}`;const P=yt.measureText(" ").width,D=z?z.right-z.width:0,H=T?T.left:0,_=P-D+H,B=!E&&!S?i*.23:i*.2;return Math.max(0,B-_)};let n=null;const v=()=>{n=null};let m=-1,g=!1,w=i;for(let y=0;y<a.length;y++){const M=a[y],A=/^\s+$/u.test(M),k=X.test(M),E=g&&we.test(M);if(A){v();let S=y+1;for(;S<a.length&&/^\s+$/u.test(a[S]);)S++;const b=p(m,S),L={"font-size":i};b>.2&&(L.dx=b.toFixed(2)),f!==0&&(L.dy=(-f).toFixed(2),f=0),e.append(at("tspan",L,M)),d.push(0),g=!1,w=i;continue}if(k||E){v();const S=E&&M==="，"?s*1.48:E?s*1.15:s,b=Et(M,S);let L=0;b&&(k&&b.height<s*.26?L=c-s*.3-b.center:L=c-b.bottom,L=Math.max(-s*.2,Math.min(s*.34,L)));let z=0;if(m>=0&&(g||we.test(a[m]))){const D=Et(a[m],w);if(D&&b){const H=D.width-D.right,_=we.test(a[m]);z=(E?s*.06:_?s*.24:s*.1)-H-b.left}else z=-s*(E?.24:Ri)}else m>=0&&!/^\s+$/u.test(a[y-1])&&(z=s*.06);const T=L-f;f=L;const P={"font-size":S.toFixed(2),"letter-spacing":0};Math.abs(z)>.15&&(P.dx=z.toFixed(2)),Math.abs(T)>.15&&(P.dy=T.toFixed(2)),e.append(at("tspan",P,M)),d.push(L),m=y,g=k,w=S;continue}if(!n){const S={"font-size":i};f!==0&&(S.dy=(-f).toFixed(2),f=0),n=at("tspan",S,""),e.append(n)}n.textContent+=M,d.push(0),m=y,g=!1,w=i}return{glyphs:a,shifts:d}}function dr(e,t,i){e.replaceChildren();const s=(t??"").trim();if(!s)return;const a=X.test(s)&&Zs.test(s),r=X.test(s)&&!a,o=r?28:30,l=at("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),c=at("text",{x:0,y:0,"font-family":le,"font-size":o,class:"ink-caption-text","xml:space":"preserve"});l.append(c),e.append(l);const d=r?o:Math.round(o*.94);Js(c,s,o,d);const f=c.getBBox(),u=Math.max(4,Math.ceil(o*.16)),p=Math.max(4,Math.ceil(o*.14)),n=Math.max(10,f.width+u*2),v=Math.max(10,f.height+p*2);l.setAttribute("viewBox",`${(f.x-u).toFixed(1)} ${(f.y-p).toFixed(1)} ${n.toFixed(1)} ${v.toFixed(1)}`);const m=i?Math.min(1,i/n):1;l.setAttribute("width",(n*m).toFixed(1)),l.setAttribute("height",(v*m).toFixed(1))}function pr(e,t){const i=t?.[e];if(i)return i.map(r=>r.map(([o,l],c)=>`${c?"L":"M"}${(o/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=e.normalize("NFD")[0],a=rr[s]||ar[s?.toLowerCase()];return a?a.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const As=e=>Ys.test(e)?255:X.test(e)?155:/^\s+$/u.test(e)?32:71;let fr=0;class mr{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++fr,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,i){this.content=t,this.medians=i,this.accessible.textContent=t.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(t=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const s=at("svg",{width:i,"aria-hidden":"true"}),a=at("defs");s.append(a);const r=at("g");s.append(r),this.container.append(s);const o=(f,u,p)=>{const n=u==="title",v=X.test(f)&&/\p{Script=Latin}/u.test(f),m=X.test(f)&&!v,g=le,w=0;let y=Math.min(m?39:40,i*(m?.105:.14))+(u==="from"?2:0);if(n){yt.font=`66px ${g}`;const S=yt.measureText(f);y=66*Math.min(1,(i-22)/(Math.max(S.width,S.actualBoundingBoxRight)+66*w*f.length))}y*=p;const M=n?y*w:m?y*.02:0,A=Math.round(y*(n?1.24:m?1.32:1.25));let k=Math.min(39,i*.105)*p;if(u==="to"&&v){yt.font=`${y}px ${g}`;const E=yt.measureText(f.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,S=Dt(f).filter(L=>X.test(L)).length,b=E+S*k*.92+y*.6;if(b>i-16){const L=Math.max(.68,(i-16)/b);y*=L,k*=L}}return{title:n,family:g,size:y,height:A,spacing:M,chinese:m,mixed:v,hanSize:k,lines:n||u==="to"&&v?[f]:cr(f,i-16,y,M,m)}};let l=1;for(;l>.5;l*=.94){let f=8;for(const{text:u,role:p}of this.content){if(!u)continue;const{title:n,height:v,lines:m}=o(u,p,l);p==="from"&&(f+=11*l);for(const g of m)f+=g?v:v*.65;n&&(f+=7*l),p==="to"&&(f+=6*l)}if(f<=this.viewportHeight)break}let c=0,d=0;for(const{text:f,role:u}of this.content){if(!f)continue;const{title:p,family:n,size:v,height:m,spacing:g,chinese:w,mixed:y,hanSize:M,lines:A}=o(f,u,l);u==="from"&&(c+=11*l);for(const k of A){if(!k){c+=m*.65,d+=225;continue}const E=`ink-${this.id}-${this.lines.length}`,S=at("mask",{id:E,x:0,y:c-5,width:i,height:m+15,maskUnits:"userSpaceOnUse"}),b=at("rect",{x:0,y:c-5,width:0,height:m+15,fill:"white"}),L=at("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});S.append(b,L),a.append(S);const z=c+v*.9,T=u==="to"||y,P=at("text",{x:8+ur(k,y&&X.test(Dt(k)[0])?M:v),y:z,"font-family":n,"font-size":v,"letter-spacing":g,class:`ink-${u}`,mask:`url(#${E})`,"xml:space":"preserve"},k);let D;T?{shifts:D}=Js(P,k,v,y?M:v):w&&P.setAttribute("dx",hr(k,v)),r.append(P);const H=[];let _=0;const B=Dt(k);for(let R=0;R<B.length;R++){const I=B[R],nt=P.getNumberOfChars(),Bt=P.getStartPositionOfChar(Math.min(_,nt-1))?.x??8,zt=P.getEndPositionOfChar(Math.min(_+I.length-1,nt-1))?.x??Bt+v*.55,et=y&&X.test(I)?M:v;H.push({glyph:I,offset:_,start:Bt,end:zt,size:et,shift:D?D[R]??0:0,from:d,duration:As(I)}),d+=As(I),_+=I.length}this.lines.push({label:P,completed:b,animated:L,letters:H,y:c,size:v,baseline:z,height:m,end:d,visible:-1}),c+=m,d+=140}p&&(c+=7*l),u==="to"&&(c+=6*l)}s.setAttribute("height",Math.max(18,c+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=d,this.setElapsed(this.elapsed)}prepareGlyph(t,i){if(t.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const s=X.test(i.glyph),a=Math.max(3,i.end-i.start),r=i.size??t.size,o=i.start-(s?0:r*.1),l=a+(s?0:r*.24),c=t.baseline+(i.shift??0)-r*(s?.88:.74),d=r*(s?1:.8);this.strokeBox={x:o,top:c,width:l,height:d};let f=pr(i.glyph,this.medians);Ys.test(i.glyph)&&(f=["M.27 .71Q.68 .68 .64 .94"]);for(const u of f){const p=at("path",{d:u,transform:`translate(${o} ${c}) scale(${l} ${d})`,"stroke-width":s?.22:.31,visibility:"hidden"});t.animated.append(p);const n=Math.max(.01,p.getTotalLength());p.setAttribute("stroke-dasharray",`${n} ${n+.02}`),this.paths.push({path:p,length:n}),this.length+=n}}setElapsed(t){this.elapsed=t;let i;for(const n of this.lines){if(t>=n.end){n.visible!==n.letters.length&&(n.completed.setAttribute("width",this.width),n.animated.replaceChildren(),n.visible=n.letters.length);continue}const v=n.letters.findIndex(w=>t<w.from+w.duration),m=n.letters[v];if(!m)continue;const g=t>=m.from?v:-1;g!==n.visible&&(n.completed.setAttribute("width",g>0?m.start+n.size*.035:0),n.animated.replaceChildren(),n.visible=g),g>=0&&!i&&(i={line:n,letter:m})}if(!i)return;const{line:s,letter:a}=i;this.current!==a&&this.prepareGlyph(s,a);let r=this.length*Math.min(1,(t-a.from)/a.duration*1.08),o;for(const{path:n,length:v}of this.paths)n.setAttribute("visibility",r>.001?"visible":"hidden"),n.setAttribute("stroke-dashoffset",Math.max(0,v-r)),r>0&&(o={path:n,distance:Math.min(v,r)}),r-=v;if(!o)return;const l=o.path.getPointAtLength(o.distance),{x:c,top:d,width:f,height:u}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:c+l.x*f,y:d+l.y*u};const p=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));p>this.scrollTop&&(this.scrollTop=p,this.viewport.scrollTop=p),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function gr(e){const{medians:t}=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json();return t}function Gr(e,t){return Object.fromEntries([...new Set(t.join(""))].filter(i=>Object.hasOwn(e,i)).map(i=>[i,e[i]]))}const vr={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function Y(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vr[e]}</svg>`}const Ls=780,yr=2200,to={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function bi(e){return e.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function ot(e,t,i=e){return`<button class="round-action" type="button" id="${e}" data-label="${i}">${Y(t)}</button>`}function wr(e){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${Y("sparkle")}<span>Everlight</span></div>
      <div class="gift-header-actions">
        ${e?'<button type="button" id="leave-preview" data-text="back" hidden></button>':""}
        <button type="button" id="skip-show" data-text="skip" hidden></button>
      </div>
    </header>
    <main class="gift-layout">
      ${e?'<aside id="studio-slot" class="studio-slot"></aside>':""}
      <section class="gift-stage" id="gift-stage" aria-label="Everlight">
        <canvas id="gift-world" aria-hidden="true"></canvas>
        <div id="gift-orbs" class="gift-orbs" inert></div>
        <div class="gesture-cursor" id="gesture-cursor" hidden aria-hidden="true"></div>
        <p id="stage-error" data-text="webgl" role="status" hidden></p>
        <div class="gesture-preview" id="gesture-preview" hidden>
          <video autoplay muted playsinline id="gesture-video" aria-hidden="true"></video>
          <span id="gesture-status" role="status"></span>
          ${ot("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Y("sparkle")}
              <select id="gift-palette" data-label="color">${bi([...Object.keys(re),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Y("moon")}
              <select id="gift-background" data-label="background">${bi([...Object.keys(_i),"custom"])}</select>
            </label>
            <label data-label="music">${Y("volume")}
              <select id="gift-track" data-label="music">${bi([...Object.keys(Di),"custom"])}</select>
            </label>
            <label data-label="ink">${Y("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Nt).map(t=>`<option value="${t}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${Y("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(to).map(t=>`<option value="${t}"></option>`).join("")}</select>
            </label>
          </div>
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${ot("dock-toggle","sliders","settings")}
            ${ot("play-audio","play","play")}
            ${ot("gesture-toggle","hand","camera")}
            ${ot("meteor-toggle","meteor","meteor")}
            ${ot("letter-toggle","email","edition")}
            ${ot("shape-heart","heart","heart")}
            ${ot("shape-burst","burst","burst")}
            ${ot("view-reset","refresh","reset")}
            ${ot("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${Y("sparkle")}</div>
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
        ${ot("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${ot("memory-next","right","next")}
        ${ot("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function br(e,t,i,s={}){const a=!!s.creator,r=matchMedia("(pointer: coarse) and (max-width: 900px)").matches;e.classList.add("everlight"),e.dataset.device=r&&!a?"phone":"desktop",r&&(e.dataset.card="hidden"),e.dataset.view=a?"studio":"gift",e.dataset.phase=a?"complete":"credit",e.innerHTML=wr(a);const o=h=>e.querySelector(`#${h}`),l=o("gift-stage"),c=matchMedia("(hover: hover)"),d=e.querySelector(".gift-backdrop"),f=new mr(o("gift-letter")),u=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,p=o("memory-dialog"),n=o("gesture-dialog");i.offline&&location.protocol==="file:"&&(n.querySelector('[data-text="cameraFile"]').hidden=!1,n.querySelector('[data-text="cameraNote"]').hidden=!0,n.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(r&&!a||s.hosted)&&(o("gesture-toggle").hidden=!0);const v=o("gift-orbs"),m=o("gift-audio"),g=o("dock-settings"),w=o("swipe-hint"),y=matchMedia("(prefers-reduced-motion: reduce)").matches,M=o("meteor-toggle"),A=e.querySelector(".shooting-star");let k=!y,E,S,b=be(t),L={...s.custom},z=s.medians,T,P,D,H,_="tree",B=[],R=-1,I=null,nt=0,Bt=0,zt=0,et,mt=0;const dt=h=>h==="topper"?b.language==="zh"?"树顶装饰":"Tree topper":Ue(b.language,h),lt=()=>e.dataset.view!=="studio"&&!u&&b.palette==="rose"&&b.background==="night"&&b.topper==="star"&&b.colors.every((h,x)=>h.toLowerCase()===re.rose[x]);function Zt(){mt=performance.now()+yr,e.dataset.chrome="shown"}function uo(h){const x=lt();e.toggleAttribute("data-front-design",x),T&&T.setFrontDesign(x);const C=document.activeElement,G=!x||_!=="tree"||H!=="complete"||h<mt||!g.hidden||p.open||n.open||e.dataset.card==="shown"||e.contains(C)&&C.matches(":focus-visible")||c.matches&&e.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";e.dataset.chrome!==G&&(e.dataset.chrome=G)}for(const h of["pointermove","pointerdown","keydown","focusin"])e.addEventListener(h,Zt,{capture:!0,passive:!0});function Je(h,x){const C=dt(x);h.dataset.label=x,h.setAttribute("aria-label",C),h.closest(".dock-actions")?h.dataset.tooltip=C:h.tagName!=="LABEL"&&(h.title=C)}function Ni(){clearTimeout(E),S?.cancel()}function ue(){Ni(),M.setAttribute("aria-pressed",String(k)),!(!k||document.hidden)&&(E=setTimeout(()=>{ue();const h=14+Math.random()*42,x=Math.random()<.5?h:180-h,C=22+Math.random()*20,Q=Math.cos(x*Math.PI/180)*C,G=Math.sin(x*Math.PI/180)*C,K=x+180;A.style.left=`${8+Math.random()*84}%`,A.style.top=`${4+Math.random()*42}%`,A.style.width=`${70+Math.random()*150}px`,S=A.animate([{transform:`translate3d(0, 0, 0) rotate(${K}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${Q}vw, ${G}vw, 0) rotate(${K}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}M.addEventListener("click",()=>{k=!k,ue()}),document.addEventListener("visibilitychange",ue),window.addEventListener("pagehide",Ni),window.addEventListener("pageshow",ue),ue();function qi(){document.documentElement.lang=b.language==="zh"?"zh-CN":"en",e.querySelectorAll("[data-text]").forEach(x=>{x.textContent=dt(x.dataset.text)}),e.querySelectorAll("[data-label]").forEach(x=>Je(x,x.dataset.label));for(const x of v.children)x.setAttribute("aria-label",_e(Number(x.dataset.index)));const h={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(const x of o("gift-ink").options)h[x.value]&&(x.textContent=dt(h[x.value]));r&&(o("credit-open").textContent=dt("tapGift"));for(const x of o("gift-topper").options)x.textContent=to[x.value][b.language==="zh"?1:0];si(),a||(document.title=b.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let he;function ze(){f.update(Uo(b),z),H==="awaiting-letter"?f.start():D===void 0&&f.finish()}async function ti(h){const x=++nt,C=await(h==="custom"?L.background:i.url(_i[h]));x===nt&&(e.dataset.background=h,C&&d.style.setProperty("--scenery",`url("${C}")`),T?.setBackground(h))}async function Ce(h,x=!1){const C=++zt,Q=await(h==="custom"?L.music:i.url(Di[h]));if(!(C!==zt||!Q)){if(m.getAttribute("src")!==Q&&(m.src=Q),!x)return!1;try{return await m.play(),!0}catch(G){return G.name!=="NotAllowedError"&&Kt("muteError"),!1}}}let ei;async function Pe(){cancelAnimationFrame(ei),m.volume=0;const h=await Ce(b.track,!0),x=performance.now(),C=Q=>{m.volume=Math.max(0,Math.min(1,(Q-x)/2e3)),m.volume<1&&(ei=requestAnimationFrame(C))};return h?ei=requestAnimationFrame(C):m.volume=1,h}let ii=!1,de;async function Vi(){if(de?.(),lt()){pe();const x=new AbortController;if(de=()=>x.abort(),await Pe()||x.signal.aborted)return;const C=Q=>{Q.target.closest?.("#play-audio")||["Tab","Shift","Control","Alt","Meta"].includes(Q.key)||(x.abort(),Pe())};for(const Q of["pointerdown","keydown"])window.addEventListener(Q,C,{capture:!0,signal:x.signal});return}if(await Pe()||y){if(a&&e.dataset.view!=="preview")return;pe();return}if(a&&e.dataset.view!=="preview")return;pe(),ii=!0,e.dataset.gate="waiting",o("credit-open").hidden=!1;const h=x=>{x.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(x.key)||(de(),Pe(),pe())};de=()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",h,!0),ii=!1,delete e.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",h,!0),window.addEventListener("keydown",h,!0)}function Kt(h){const x=o("input-status");x.textContent=h?dt(h):"",x.hidden=!h}function si(){const h=o("play-audio"),x=m.paused?"play":"pause";h.innerHTML=Y(x),h.toggleAttribute("data-playing",!m.paused),Je(h,x)}function ho(){e.style.setProperty("--ink",b.ink),o("gift-ink").value=Object.keys(Nt).find(h=>Nt[h]===b.ink)??"custom",o("gift-ink-color").value=b.ink}function oi(){ho(),o("gift-palette").value=b.palette,o("gift-low").value=b.colors[0],o("gift-high").value=b.colors[1],o("gift-colors").hidden=b.palette!=="custom";for(const[h,x,C]of[["gift-background","background",b.background],["gift-track","music",b.track],["gift-topper","shape",b.topper]]){const Q=o(h);Q.querySelector('option[value="custom"]').hidden=x==="shape"?!b.shape.length&&!L.shape?.length:!L[x],Q.value=C}}let Xi=b.shape;const Ee=()=>L.shape?.length?L.shape:Xi;function Rt(h){b=be({...b,...h,shape:Ee()}),oi(),Ht(),s.onSettings?.(b)}function po(){y||D!==void 0||H==="awaiting-letter"||(he=void 0,f.start(),D=performance.now()-Ge-Ls,gt("writing"))}function Fe(h){const x=_==="cloud"&&h==="tree";_=h,x&&po(),e.dataset.shape=h,T?.setState(h),v.inert=h==="tree",o("shape-heart").setAttribute("aria-pressed",String(h==="heart")),o("shape-burst").setAttribute("aria-pressed",String(h==="cloud"));const C=h==="cloud"?"gather":"burst";Je(o("shape-burst"),C),Ht(),De(null)}function De(h){I!==h&&(I?.classList.remove("targeted"),I=h,I?.classList.add("targeted"))}const ai=new Ds(De),ri=new Yo({onPose(h){if(!n.open){if(p.open){h==="fist"&&p.close();return}h==="palm"&&_==="cloud"&&I?Qe(Number(I.dataset.index)):h==="palm"?Ct("cloud"):h==="fist"?Ct("tree"):h==="peace"&&Ct("heart")}},onOrbit(h,x){T?.orbitBy(h,x)},onScale(h){T?.scaleBy(h)},onLost(){ai.reset(),De(null)}});function fo(h){if(h==="ready"){e.dataset.camera="ready",o("gesture-status").textContent=dt("ready");return}It(),Kt(h)}function It(){P?.stop(),P=void 0,e.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,ri.lose()}function mo(){It(),Kt(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=dt("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),e.dataset.camera="starting",P=new Wo(o("gesture-video"),async()=>{const[h,x,C,Q]=await Promise.all([i.url(i.offline?Be.worker:Ho),i.url(Be.loader),i.url(Be.wasm),i.url(Be.model)]);return{worker:h,settings:{loader:x,wasm:C,model:Q}}},fo,(h,x)=>ri.receive(h,x,_==="cloud",p.open)),P.start()}function go(h,x){if(!P||!T)return;const C=ri.frame(h,x),Q=o("gesture-cursor");if(Q.hidden=!C||_!=="cloud"||p.open,Q.hidden){ai.reset();return}const G=C.x*T.width,K=C.y*T.height;Q.style.transform=`translate(${G}px, ${K}px)`;const ct=T.findOrb(G,K);ai.update(ct??null,h)}function Ht(){w.hidden=lt()||e.dataset.device!=="phone"||e.dataset.card!=="hidden"||_!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(H);const h=o("letter-toggle");h.hidden=!lt(),h.setAttribute("aria-controls","gift-letter"),h.setAttribute("aria-expanded",String(e.dataset.card==="shown"))}function Jt(h){e.dataset.card=h?"shown":"hidden",h&&H==="awaiting-letter"&&(D=performance.now()-Ge,gt("letter-in")),Ht()}function gt(h){H!==h&&(H=h,e.dataset.phase=h,o("show-credit").hidden=h!=="credit"&&h!=="dissolve",o("skip-show").hidden=h==="complete"||h==="awaiting-letter",lt()&&["letter-in","writing","complete"].includes(h)&&Jt(h!=="complete"),Ht(),h==="complete"&&(he=void 0,f.finish(),o("letter-scroll").scrollTop=0))}function pe(){if(Kt(),g.hidden||o("dock-toggle").click(),lt()&&Jt(!1),Fe("tree"),T?.resetView(),y){fe();return}D=performance.now(),T?.replay(D),he=void 0,f.start(),gt("credit")}function fe(){D=void 0,T?.skip(),gt("complete"),lt()&&(mt=0)}function Yi(h){const x=Math.min(.05,(h-(et??h))/1e3);if(et=h,ii&&D!==void 0&&(D=h,T&&(T.showStart=h)),D!==void 0&&!document.hidden){const C=h-D;if(C<Ve-200)gt("credit");else if(C<Ve+100)gt("dissolve");else if(C<Ge)gt("climb");else if(r&&!lt()&&e.dataset.card==="hidden"&&!["letter-in","writing"].includes(H))D=void 0,gt("awaiting-letter");else if(C<Ge+Ls)gt("letter-in");else{gt("writing"),he??=h;const Q=h-he;f.setElapsed(Q),Q>=(f.total??2e3)&&fe()}}uo(h),go(h,x),requestAnimationFrame(Yi)}function Ct(h){(D!==void 0||H==="awaiting-letter")&&fe(),Fe(h)}const _e=h=>`${dt("photo")} ${h+1}`;function $e(h){const x=o("memory-caption"),C=oe(h||"");if(!C){x.hidden=!0,x.replaceChildren(),x.removeAttribute("aria-label");return}x.hidden=!1,x.setAttribute("aria-label",C);const Q=Math.max(180,Math.min(window.innerWidth*.72,760)-48);dr(x,C,Q)}function Qe(h){if(!B[h])return;R=h;const x=B[h],C=o("memory-image");C.src=x.url,C.alt=x.caption||_e(h),o("memory-counter").value=`${h+1} / ${B.length}`,o("memory-previous").hidden=o("memory-next").hidden=B.length<2,p.open||p.showModal(),$e(x.caption)}async function Zi(h){const x=++Bt,C=(await Promise.all(h.map(async(G,K)=>{if(typeof G=="object"&&G){const ie=G.url;return ie?{url:ie,caption:oe(G.caption||"")}:null}const ct=await i.url(G);return ct?{url:ct,caption:oe(b.captions?.[K]||"")}:null}))).filter(Boolean);if(x!==Bt)return;B=C;const Q=B.map((G,K)=>{const ct=document.createElement("button");ct.type="button",ct.className="memory-orb",ct.dataset.index=K,ct.setAttribute("aria-label",G.caption?`${_e(K)}: ${G.caption}`:_e(K));const ie=new Image;return ie.src=G.url,ie.alt="",ct.append(ie),ct.addEventListener("click",()=>Qe(K)),ct});v.replaceChildren(...Q),T?.setOrbs(Q),p.open&&B[R]&&$e(B[R].caption)}function vo(h,x,C={}){const Q=b,G=L;L={...L,...C},b=be(h),b.shape.length&&(Xi=b.shape),Q.language!==b.language&&qi(),(Q.topper!==b.topper||b.topper==="custom"&&G.shape!==L.shape)&&T?.setTopper(b.topper,Ee()),T?.setColors(b.colors),oi(),Ht(),ze(),(Q.background!==b.background||G.background!==L.background)&&ti(b.background),(Q.track!==b.track||G.music!==L.music)&&m.hasAttribute("src")&&Ce(b.track,!m.paused),x&&Zi(x)}o("gift-palette").addEventListener("change",h=>{const x=h.target.value,C=re[x]??b.colors;Rt({palette:x,colors:C}),T?.setColors(C)});for(const h of["gift-low","gift-high"])o(h).addEventListener("input",()=>{const x=[o("gift-low").value,o("gift-high").value];Rt({colors:x,palette:"custom"}),T?.setColors(x)});o("gift-ink").addEventListener("change",h=>{Nt[h.target.value]?Rt({ink:Nt[h.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",h=>Rt({ink:h.target.value})),o("gift-background").addEventListener("change",h=>{Rt({background:h.target.value}),ti(b.background)}),o("gift-track").addEventListener("change",h=>{Rt({track:h.target.value}),Ce(b.track,!m.paused)}),o("gift-topper").addEventListener("change",h=>{Rt({topper:h.target.value}),T?.setTopper(b.topper,Ee())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{g.hidden=!g.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!g.hidden))}),o("play-audio").addEventListener("click",()=>{Kt(),m.paused?Ce(b.track,!0):m.pause()}),m.addEventListener("play",si),m.addEventListener("pause",si),m.addEventListener("error",()=>Kt("muteError")),o("skip-show").addEventListener("click",fe),o("letter-toggle").addEventListener("click",()=>Jt(e.dataset.card!=="shown")),e.addEventListener("keydown",h=>{h.key==="Escape"&&lt()&&!p.open&&!n.open&&e.dataset.card==="shown"&&(Jt(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",pe),o("shape-heart").addEventListener("click",()=>Ct(_==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>Ct(_==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>T?.resetView()),o("gesture-toggle").addEventListener("click",()=>P?It():n.showModal()),o("start-camera").addEventListener("click",()=>{n.close(),mo()}),o("stop-camera").addEventListener("click",It),e.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>n.close()),o("memory-close").addEventListener("click",()=>p.close()),o("memory-previous").addEventListener("click",()=>Qe((R+B.length-1)%B.length)),o("memory-next").addEventListener("click",()=>Qe((R+1)%B.length)),p.addEventListener("click",h=>{h.target===p&&p.close()}),p.addEventListener("keydown",h=>{h.key==="ArrowLeft"&&o("memory-previous").click(),h.key==="ArrowRight"&&o("memory-next").click()}),p.addEventListener("close",()=>De(null)),window.addEventListener("resize",()=>{p.open&&B[R]&&$e(B[R].caption)});const te=o("gift-world"),kt=new Map;let me,ee,Ki=-1/0;const Ji=()=>{const[h,x]=[...kt.values()];return Math.hypot(h.x-x.x,h.y-x.y)};te.addEventListener("pointerdown",h=>{P||h.button!==0||(te.setPointerCapture(h.pointerId),kt.set(h.pointerId,{x:h.clientX,y:h.clientY,x0:h.clientX,y0:h.clientY,t0:h.timeStamp}),me=kt.size===2?Ji():void 0)}),te.addEventListener("pointermove",h=>{if(!T||P)return;const x=kt.get(h.pointerId);if(!x){T.pointer=(h.offsetX/l.clientWidth-.5)*2;return}const[C,Q]=[h.clientX-x.x,h.clientY-x.y];if(x.x=h.clientX,x.y=h.clientY,kt.size===2&&me){const G=Ji();T.zoomBy(-Math.log(G/me)/85e-5),me=G}else kt.size===1&&(r?Math.abs(x.x-x.x0)>Math.abs(x.y-x.y0)&&T.orbitBy(C/l.clientWidth,0):T.orbitBy(C/l.clientWidth,Q/l.clientHeight))});const yo=h=>{const x=kt.get(h.pointerId);if(!x||(kt.delete(h.pointerId),me=void 0,h.type!=="pointerup"||h.pointerType!=="touch"||kt.size))return;const C=Math.hypot(h.clientX-x.x0,h.clientY-x.y0);h.timeStamp-x.t0<280&&C<14&&(ee&&h.timeStamp-ee.t<340&&Math.hypot(h.clientX-ee.x,h.clientY-ee.y)<40?(ee=void 0,Ki=h.timeStamp,Ct(_==="cloud"?"tree":"cloud")):ee={t:h.timeStamp,x:h.clientX,y:h.clientY})};for(const h of["pointerup","pointercancel","lostpointercapture"])te.addEventListener(h,yo);if(r){let h;w.addEventListener("click",()=>Jt(!0)),e.addEventListener("touchstart",x=>{h=x.touches.length===1?{x:x.touches[0].clientX,y:x.touches[0].clientY,t:x.timeStamp}:void 0},{passive:!0}),e.addEventListener("touchend",x=>{const C=x.changedTouches[0];if(!h||!C||x.touches.length)return;const Q=C.clientX-h.x,G=C.clientY-h.y,K=x.timeStamp-h.t>900;h=void 0,e.dataset.view!=="studio"&&(K||Math.abs(G)<56||Math.abs(G)<Math.abs(Q)*1.6||["credit","dissolve","climb"].includes(H)||p.open||Jt(G<0))},{passive:!0})}l.addEventListener("wheel",h=>{!T||h.ctrlKey||h.target.closest(".gift-dock")||(h.preventDefault(),T.zoomBy(h.deltaY*(h.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",h=>{h.timeStamp-Ki<800||!P&&!h.target.closest("button, .gift-dock")&&Ct(_==="cloud"?"tree":"cloud")}),te.addEventListener("contextmenu",h=>{P||(h.preventDefault(),Ct(_==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",It);function ts(h){e.dataset.view=h?"preview":"studio",r&&(e.dataset.device=h?"phone":"desktop",h&&(e.dataset.card="hidden",P&&It()),o("gesture-toggle").hidden=h||!!s.hosted,Ht()),o("leave-preview").hidden=!h,Ht(),h?Vi():(de?.(),fe(),It(),Fe("tree"),m.pause())}o("leave-preview")?.addEventListener("click",()=>ts(!1)),qi(),oi(),ze(),Fe("tree"),ti(b.background),Zi(b.photos),a||Vi();const wo=Go(i).then(()=>{ze(),p.open&&B[R]&&$e(B[R].caption)});return requestAnimationFrame(Yi),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{T=new Xs(l,te,{...s.performance,phone:r,materialPreset:u}),T.setTopper(b.topper,Ee()),T.setColors(b.colors,!0),T.setBackground(b.background),T.setState(_),T.setOrbs([...v.children]),D!==void 0&&T.replay(D),s.profile&&s.profile(T)}catch(h){console.warn(h),o("stage-error").hidden=!1}})),{preview:ts,setData:vo,setMedians(h){z=h,ze()},fontsReady:wo,get data(){return b}}}const xr="everlight-card",eo="photos",Te="media";let xi;function Mr(){return xi??=new Promise((e,t)=>{const i=indexedDB.open(xr,2);i.onupgradeneeded=s=>{s.oldVersion<1&&i.result.createObjectStore(eo,{keyPath:"id"}),s.oldVersion<2&&i.result.createObjectStore(Te)},i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)}).catch(e=>{throw xi=null,e}),xi}async function $t(e,t,i=eo){const s=await Mr();return new Promise((a,r)=>{const o=s.transaction(i,e),l=t(o.objectStore(i));o.oncomplete=()=>a(l?.result),o.onabort=()=>r(o.error)})}function kr(){return $t("readonly",e=>e.getAll())}function Ii(e){return $t("readwrite",t=>e.forEach(i=>t.put(i)))}function Sr(e){return $t("readwrite",t=>t.delete(e))}function Tr(){return $t("readwrite",e=>e.clear())}function Ar(){return $t("readonly",e=>e.get("background"),Te)}function Lr(e){return $t("readwrite",t=>t.put(e,"background"),Te)}function zr(){return $t("readonly",e=>e.get("music"),Te)}function Cr(e){return $t("readwrite",t=>t.put(e,"music"),Te)}async function io(e,t){if(e.type&&!e.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(e),s=Math.min(1,t/Math.max(i.width,i.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i.width*s)),a.height=Math.max(1,Math.round(i.height*s)),a.getContext("2d").drawImage(i,0,0,a.width,a.height),i.close();const r=await new Promise(o=>a.toBlob(o,"image/webp",.87));if(!r)throw new Error("Photo encoding failed");return r}async function Pr(e,t){const i=await io(e,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),a=>a.toString(16)).join("-"),name:e.name,order:t,blob:i,caption:""}}const Er=document.getElementById("app"),so="everlight-letter",Fr=new URL("/everlight/",document.baseURI),Hi={url:e=>new URL(e,Fr).href,async blob(e){const t=await fetch(this.url(e));if(!t.ok)throw new Error(`Could not load ${e}.`);return t.blob()}},Dr={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"],captionPlaceholder:["Add a note (optional)","写一句配文（可选）"],captionLabel:["Photo caption","照片配文"]};function _r(){try{return JSON.parse(localStorage.getItem(so))??{}}catch{return{}}}let _t=_r(),pt=_t.language==="zh"?"zh":"en",U=be({..._t,colors:_t.colors??re.rose,background:_t.background||"night"}),At=[],j={shape:U.shape},Gi=!1,tt=!1,wt=!1,q="",oo,Mi;const Yt=e=>Dr[e]?.[pt==="zh"?1:0]??"",Ae=br(Er,U,Hi,{creator:!0,onSettings(e){U=e,Ui(),ao()},...$r()});function $r(){const e=new URLSearchParams(location.search);return e.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:e.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:e.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const zs=(e,t,i)=>`<label class="studio-field" for="${e}"><span data-studio="${t}"></span>${i}</label>`,ki=(e,t,i=e)=>`<button class="studio-quiet" type="button" id="${e}">${Y(t)}<span data-studio="${i}"></span></button>`,Ke=document.getElementById("studio-slot");Ke.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${zs("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${zs("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(Nt).map(([e,t])=>`<button type="button" class="ink-swatch" data-ink="${t}" style="--swatch:${t}"><span data-studio="${e}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([e,t])=>`<button type="button" class="studio-quiet" data-topper="${e}">
            ${Y(t)}<span data-studio="${e}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${ki("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${ki("add-background","moon","background")}
        ${ki("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    </div>
    <div class="studio-footer">
      <div class="studio-actions">
        <button type="button" class="studio-quiet" id="studio-preview">${Y("play")}<span data-studio="preview"></span></button>
        <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${Y("arrow")}</button>
      </div>
      <p class="studio-status" id="studio-status" role="status" hidden></p>
      <p class="studio-privacy">${Y("lock")}<span data-studio="privacy"></span></p>
    </div>
  </form>`;const $=e=>document.getElementById(e);for(const[e,t]of[["recipient","to"],["message","message"],["signature","signature"]])$(e).value=typeof _t[t]=="string"?_t[t]:"";let Le=Ze.templates.find(({id:e,[pt]:t})=>e===_t.template&&t===$("message").value)?.id;function Oi(){return be({...U,language:pt,to:$("recipient").value,message:$("message").value,signature:$("signature").value,shape:j.shape})}function ao(){try{const e=Oi();localStorage.setItem(so,JSON.stringify({language:pt,to:$("recipient").value,message:$("message").value,signature:$("signature").value,template:Le,topper:e.topper,shape:e.shape,colors:e.colors,palette:e.palette,background:e.background,track:e.track,ink:e.ink}))}catch{}}function bt(){$("export-gift").disabled=!Gi||tt||wt,$("studio-preview").disabled=tt||wt,$("studio-status").hidden=!q&&!wt,$("studio-status").textContent=Yt(wt?"working":q),$("add-background").classList.toggle("attached",!!j.backgroundBlob),$("add-music").classList.toggle("attached",!!j.musicBlob)}function Qr(){Ke.querySelectorAll("[data-ink]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.ink===U.ink))),$("studio-ink").value=U.ink}function Ui(){Qr(),Ke.querySelectorAll("[data-topper]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.topper===U.topper))})}function ro(){Ke.querySelectorAll("[data-studio]").forEach(t=>{t.textContent=Yt(t.dataset.studio)});const e=$("blessing-template");e.setAttribute("aria-label",Yt("template")),e.replaceChildren(new Option(Yt("template"),""),...Ze.templates.map(t=>new Option(t.label[pt],t.id))),e.value=Le||"",$("studio-language").textContent=pt==="zh"?"English":"中文",document.title=pt==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",no(),bt(),Ui()}function Qt(e=!1){U=Oi(),ao(),Ae.setData(U,e?At:void 0,{background:j.background,music:j.music,shape:j.shape}),Ui()}let Cs;function Br(e){clearTimeout(Cs),Cs=setTimeout(()=>{const{url:t,...i}=e;Ii([i]).catch(()=>{q="storage",bt()})},220)}function no(){const e=$("studio-photos"),t=At.map((i,s)=>{const a=document.createElement("div");a.className="studio-photo-row";const r=document.createElement("div");r.className="studio-photo-thumb";const o=new Image;o.src=i.url,o.alt="";const l=document.createElement("button");l.type="button",l.dataset.removePhoto=i.id,l.innerHTML=Y("close"),l.setAttribute("aria-label",`${Yt("remove")} ${s+1}`),r.append(o,l);const c=document.createElement("div");c.className="studio-caption-box";const d=document.createElement("input");d.type="text",d.className="studio-caption-input",d.maxLength=je,d.placeholder=Yt("captionPlaceholder"),d.setAttribute("aria-label",`${Yt("captionLabel")} ${s+1}`),d.value=Ti(i.caption||"");const f=document.createElement("span");return f.className="studio-caption-count",f.textContent=`${Array.from(d.value).length}/${je}`,d.addEventListener("input",()=>{const u=Ti(d.value);d.value!==u&&(d.value=u),i.caption=oe(u),f.textContent=`${Array.from(u).length}/${je}`,Br(i),Ae.setData(U,At,{background:j.background,music:j.music,shape:j.shape})}),d.addEventListener("blur",()=>{const{url:u,...p}=i;Ii([p]).catch(()=>{q="storage",bt()})}),c.append(d,f),a.append(r,c),a});e.replaceChildren(...t),$("clear-photos").hidden=!At.length}function ji(){return Mi??=Hi.blob(Io).then(gr).then(e=>(oo=e,Ae.setMedians(e),e)).catch(e=>{throw Mi=void 0,e}),Mi}function Xe(e,t){j[e]&&URL.revokeObjectURL(j[e]),j[e]=t?URL.createObjectURL(t):void 0,j[`${e}Blob`]=t}function ce(){Qt(!0),no(),bt()}const Wi=Promise.allSettled([kr(),Ar(),zr()]).then(([e,t,i])=>{if(e.status==="fulfilled"?At=e.value.sort((s,a)=>s.order-a.order).map(s=>({...s,caption:oe(s.caption||""),url:URL.createObjectURL(s.blob)})):q="storage",t.status==="fulfilled"&&t.value){if(Xe("background",t.value),U.background==="night"&&!_t.background)try{localStorage.getItem("everlight-background")==="custom"&&(U.background="custom")}catch{}}else U.background==="custom"&&(U.background="night");i.status==="fulfilled"&&i.value?.blob?(Xe("music",i.value.blob),j.musicExtension=i.value.extension):U.track==="custom"&&(U.track="track1"),Gi=!0,ce()});async function lo(e){if(!(!e.length||tt||wt)){tt=!0,q="",bt();try{await Wi;const t=[];for(const[i,s]of Array.from(e).entries())try{t.push(await Pr(s,Date.now()+i))}catch{q="badImage"}try{await Ii(t)}catch{q="storage"}At.push(...t.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{tt=!1,ce()}}}async function co(e){if(!(tt||wt)){tt=!0,bt();try{await Wi,e?await Sr(e):await Tr(),At=At.filter(t=>e&&t.id!==e?!0:(URL.revokeObjectURL(t.url),!1))}catch{q="storage"}finally{tt=!1,ce()}}}for(const e of["recipient","message","signature"])$(e).addEventListener("input",()=>{e==="message"&&(Le=void 0,$("blessing-template").value=""),Qt()});$("studio-language").addEventListener("click",()=>{pt=pt==="en"?"zh":"en";const e=Ze.templates.find(({id:t})=>t===Le);e&&($("message").value=e[pt]),ro(),ce()});$("blessing-template").addEventListener("change",e=>{const t=Ze.templates.find(({id:i})=>i===e.target.value);t&&(Le=t.id,$("message").value=t[pt],Qt())});$("studio-inks").addEventListener("click",e=>{const t=e.target.closest("[data-ink]")?.dataset.ink;t&&(U.ink=t,Qt())});$("studio-ink").addEventListener("input",e=>{U.ink=e.target.value,Qt()});$("studio-toppers").addEventListener("click",e=>{const t=e.target.closest("[data-topper]")?.dataset.topper;t&&(t==="custom"?$("shape-file").click():(U.topper=t,Qt()))});$("shape-file").addEventListener("change",async e=>{const[t]=e.target.files;if(e.target.value="",!!t){tt=!0,bt();try{j.shape=await Ca(t),U.topper="custom",q=""}catch{q="badShape"}finally{tt=!1,ce()}}});$("add-photos").addEventListener("click",()=>$("photo-input").click());$("photo-input").addEventListener("change",e=>{lo(Array.from(e.target.files)),e.target.value=""});$("add-photos").addEventListener("dragover",e=>e.preventDefault());$("add-photos").addEventListener("drop",e=>{e.preventDefault(),lo(e.dataTransfer.files)});$("studio-photos").addEventListener("click",e=>{const t=e.target.closest("[data-remove-photo]");t&&co(t.dataset.removePhoto)});$("clear-photos").addEventListener("click",()=>co());for(const e of["background","music"])$(`add-${e}`).addEventListener("click",()=>$(`custom-${e}`).click()),$(`custom-${e}`).addEventListener("change",async t=>{const[i]=t.target.files;if(t.target.value="",!(!i||tt||wt)){tt=!0,bt(),q="";try{if(await Wi,e==="background"){const s=await io(i,1920);Xe(e,s),U.background="custom",await Lr(s).catch(()=>{q="storage"})}else{const{audioExtension:s}=await Fi(async()=>{const{audioExtension:r}=await import("./export-folder-C-04_0wv.js");return{audioExtension:r}},__vite__mapDeps([0,1,2])),a=s(i);if(!a)throw new Error("Unsupported audio");Xe(e,i),j.musicExtension=a,U.track="custom",await Cr({blob:i,extension:a}).catch(()=>{q="storage"})}}catch{q=e==="music"?"badAudio":"badImage"}finally{tt=!1,ce()}}});$("studio-preview").addEventListener("click",()=>{Qt(),ji().catch(()=>{}),Ae.preview(!0)});$("studio-form").addEventListener("submit",async e=>{if(e.preventDefault(),!(tt||wt||!Gi)){q="",wt=!0,bt();try{const t=Oi(),i=[...At],s={background:t.background==="custom"?j.backgroundBlob:void 0,music:t.track==="custom"?j.musicBlob:void 0,musicExtension:j.musicExtension},[{exportFolder:a},r,o]=await Promise.all([Fi(()=>import("./export-folder-C-04_0wv.js"),__vite__mapDeps([0,1,2])),ji(),tr(t).catch(l=>{console.warn("Could not capture poster artwork.",l)})]);await a(t,i,s,r,Hi,o),q="done"}catch(t){console.error(t),q="exportError"}finally{wt=!1,bt()}}});ro();Qt();oo||ji().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&Ae.preview(!0);export{Oo as a,Hr as b,oe as c,_i as d,Ro as f,be as g,Uo as l,Gr as s,Di as t,Be as v};
