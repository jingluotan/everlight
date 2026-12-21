const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-CvnjapC4.js","assets/three-renderer-5ijSeIwD.js","assets/three-core-DJcAKPJm.js"])))=>i.map(i=>d[i]);
import{S as Lo,P as zo,W as Co}from"./three-renderer-5ijSeIwD.js";import{i as ue,az as H,cg as bt,ay as W,V as F,bJ as ie,ch as ye,ci as xt,m as K,D as Ei,aN as at,j as li,cj as Ds,C as st,ck as Po,cl as is,cm as Eo,cn as Fi,co as ss,cp as Fo,cq as Do,cr as _o,cs as Ro,o as Mt,ct as os,cu as as,cv as Di,cw as $o,cx as Yt,cy as rs,c4 as Ai,d as Bo,aC as Qo,al as ns,H as Io,T as _s,X as Rs,B as Ho,cz as Go,P as Oo}from"./three-core-DJcAKPJm.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function i(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=i(a);fetch(a.href,r)}})();const Uo="modulepreload",jo=function(t){return"/everlight/"+t},ls={},_i=function(e,i,s){let a=Promise.resolve();if(i&&i.length>0){let u=function(d){return Promise.all(d.map(c=>Promise.resolve(c).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),n=o?.nonce||o?.getAttribute("nonce");a=u(i.map(d=>{if(d=jo(d),d in ls)return;ls[d]=!0;const c=d.endsWith(".css"),p=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":Uo,c||(f.as="script"),f.crossOrigin="",f.href=d,n&&f.setAttribute("nonce",n),document.head.appendChild(f),c)return new Promise((l,v)=>{f.addEventListener("load",l),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=o,window.dispatchEvent(n),!n.defaultPrevented)throw o}return a.then(o=>{for(const n of o||[])n.status==="rejected"&&r(n.reason);return e().catch(r)})},Wo=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],Kt={templates:Wo},No={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Vo="fonts/hanzi-medians.bin",Qt={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},qo="vision/hand-worker.mjs",Xr=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Xo(t){return Promise.allSettled(Object.entries(No).map(async([e,i])=>{const s=await t.url(i);if(!s)return;const a=new FontFace(e,`url("${s}")`);document.fonts.add(await a.load())}))}const Ri={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},ot={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Ue={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},$i={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Yo={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],friend:["friend","朋友"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function jt(t,e){return Yo[e]?.[t==="zh"?1:0]??""}function Ko(t){const e=t.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${t.to||jt(e,"friend")},`},{role:"message",text:t.message||jt(e,"blessing")},{role:"from",text:t.signature||jt(e,"signature")}]}const Wt=20,ci=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"";function Li(t){return typeof t!="string"?"":Array.from(t.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,Wt).join("")}const it=t=>Li(t).trim(),ui=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),Zo=["star","heart","snowflake","custom"];function yt(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(n=>Number.isFinite(n)&&Math.abs(n)<=1)):[],i=Zo.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"star",s=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...t.colors]:ot.rose,a=Array.isArray(t.photos)?t.photos.filter(o=>/^photo-\d+$/u.test(o)):[],r=Array.isArray(t.captions)?t.captions.slice(0,Math.max(a.length,t.captions.length)).map(o=>it(o)):[];return{version:1,language:t.language==="zh"?"zh":"en",to:ci(t.to,64),message:ci(t.message,600),signature:ci(t.signature,64),topper:i,shape:e,colors:s,palette:ui(ot,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:ui($i,t.background)||t.background==="custom"?t.background:"night",track:ui(Ri,t.track)||t.track==="custom"?t.track:"track1",ink:typeof t.ink=="string"&&/^#[0-9a-f]{6}$/i.test(t.ink)?t.ink.toLowerCase():Ue.gold,photos:a,captions:r}}function cs(t){t?.getTracks().forEach(e=>e.stop())}class Jo{constructor(e,i,s,a){this.video=e,this.resolveSource=i,this.onState=s,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const s=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return cs(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:i})=>{this.worker!==e||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await _i(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const i=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(e,i)}queueFrame(){const e=i=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=s&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,e);this.deliver(s,e)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,e))}async sendFrame(e,i){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:s,time:i},[s]),s=void 0}catch{this.worker===e&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),cs(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const ea=300,Se=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function us(t,e,i){const s=e.x-t.x,a=e.y-t.y,r=(e.z??0)-(t.z??0),o=i.x-e.x,n=i.y-e.y,u=(i.z??0)-(e.z??0),d=Math.hypot(s,a,r)*Math.hypot(o,n,u);return d?(s*o+a*n+r*u)/d:-1}function ta(t){if(!t||t.length!==21)return null;const e=t[0],i=Se(t[5],t[17]),s=Se(e,t[9]);if(s<.025)return null;const[a,r,o,n]=[5,9,13,17].map(d=>{const[c,p,f,l]=t.slice(d,d+4);return us(c,p,l)>.54&&us(p,f,l)>.36&&Se(e,l)>Se(e,p)+s*.12}),u=Se(t[8],t[12])>i*.29;return a&&r&&o&&n?"palm":a&&r&&!o&&!n&&u?"peace":a&&!r&&!o&&!n?"point":!a&&!r&&!o&&!n&&[8,12,16,20].every(d=>Se(t[d],t[9])<s*.9)?"fist":null}class $s{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=ea&&(this.sent=!0,this.trigger(e))}}const hs=200,ia=.035,sa=t=>Math.max(0,Math.min(1,t));function ds(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,s)=>i+t[s].x,0)/e.length,y:e.reduce((i,s)=>i+t[s].y,0)/e.length}}class oa{constructor({onPose:e,onOrbit:i,onScale:s,onLost:a}){this.hold=new $s(e),this.onOrbit=i,this.onScale=s,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,s,a){this.lastSample!==null&&i-this.lastSample>hs&&this.lose();const r=e.filter(p=>p.length===21),o=Math.min(r.length,2);if(this.lastSample=i,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=i,o||this.onLost()),!o||i-this.topologySince<65)return;const n=ds(r[0]);if(o===2){const p=Math.max(.1,Se(n,ds(r[1])));!a&&this.span&&Math.abs(Math.log(p/this.span))>.025&&(this.onScale(p/this.span),this.span=p),this.span??=p;return}const u=ta(r[0]),d=s&&u==="point";if(u!==this.lastPose&&(this.firedPose=null),this.lastPose=u,this.anchor??=n,this.center??=n,Se(n,this.anchor)>ia){const p=i<this.movingUntil?this.center:this.anchor;!d&&!a&&this.onOrbit(n.x-p.x,n.y-p.y),this.anchor=n,this.movingUntil=i+110}else i<this.movingUntil&&Se(n,this.center)>.009&&(!d&&!a&&this.onOrbit(n.x-this.center.x,n.y-this.center.y),this.anchor=n,this.movingUntil=i+110);this.center=n;const c=i>=this.movingUntil&&u!=="point"&&u!==this.firedPose;if(this.hold.update(c?u:null,i),this.hold.sent&&(this.firedPose=u),d){const p=r[0][8],f=l=>sa((l-.12)/.76);this.pointTarget={x:f(1-p.x),y:f(p.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>hs&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}function Bs(t,e=!1){const i=t[0].index!==null,s=new Set(Object.keys(t[0].attributes)),a=new Set(Object.keys(t[0].morphAttributes)),r={},o={},n=t[0].morphTargetsRelative,u=new ue;let d=0;for(let c=0;c<t.length;++c){const p=t[c];let f=0;if(i!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in p.attributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(p.attributes[l]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(n!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in p.morphAttributes){if(!a.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(p.morphAttributes[l])}if(e){let l;if(i)l=p.index.count;else if(p.attributes.position!==void 0)l=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;u.addGroup(d,l,c),d+=l}}if(i){let c=0;const p=[];for(let f=0;f<t.length;++f){const l=t[f].index;for(let v=0;v<l.count;++v)p.push(l.getX(v)+c);c+=t[f].attributes.position.count}u.setIndex(p)}for(const c in r){const p=ps(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;u.setAttribute(c,p)}for(const c in o){const p=o[c][0].length;if(p===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[c]=[];for(let f=0;f<p;++f){const l=[];for(let m=0;m<o[c].length;++m)l.push(o[c][m][f]);const v=ps(l);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;u.morphAttributes[c].push(v)}}return u}function ps(t){let e,i,s,a=-1,r=0;for(let d=0;d<t.length;++d){const c=t[d];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=c.normalized),s!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*i}const o=new e(r),n=new H(o,i,s);let u=0;for(let d=0;d<t.length;++d){const c=t[d];if(c.isInterleavedBufferAttribute){const p=u/i;for(let f=0,l=c.count;f<l;f++)for(let v=0;v<i;v++){const m=c.getComponent(f,v);n.setComponent(f+p,v,m)}}else o.set(c.array,u);u+=c.count*i}return a!==void 0&&(n.gpuType=a),n}function Qs(t,e,i=new Float32Array(t.length)){const s=new ue;s.setAttribute("position",new H(i,3).setUsage(bt)),s.setAttribute("style",new H(t,3)),s.setAttribute("hue",new H(e,3)),s.setAttribute("visibility",new H(new Float32Array(t.length/3).fill(1),1).setUsage(bt));const a=new W({transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new F(1,1,1)},uFloor:{value:.18},uSize:{value:1}},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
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
      }`}),r=new ye(s,a);return r.frustumCulled=!1,r.renderOrder=2,r}const kt=10,X=-3.43;function aa(t){const e=Math.min(1,Math.max(0,t/(kt-1))),i=2.98*(1-e)**1.04+.09;return{attach:-2.02+5.1*e**.97+.13*(1-e)**4,reach:i,droop:.09+.165*i,branches:13-Math.floor(t*.7)}}function ra(t,e,i){const{attach:s,reach:a,droop:r}=aa(t),o=Math.max(0,(e-.68)/.32),n=a*e,u=s-r*(.08*e+.58*e**1.95+.34*o*o);return[Math.cos(i)*n,u,Math.sin(i)*n]}const Is=`
  const float TIERS = ${kt}.;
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
  }`,Te=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],hi=Te,et=2*Math.PI,na=new F(0,1,0),Vt=[.04,.53,.16,.66,.36],Hs=t=>(Vt[t]??(t-Vt.length)*.382+.13)*et/Te[t][2];function gt(t){return new F(.052*Math.sin(t*8)*t,X+t*6.54,.065*Math.sin(t*11)*t)}function Gs(t,e){const[i,s,a]=Te[t],r=gt((i-X)/6.54),o=s*(t<2?.132:t<Vt.length?.179:.2),n=e*et/a+Hs(t),u=new F(Math.cos(n),0,Math.sin(n)),d=r.clone().addScaledVector(u,s);return d.y-=o,{angle:n,direction:u,at:c=>Nt(r,d,o*.19,c)}}function Os(t,e,i=1,s=.06){const{direction:a,at:r}=Gs(t,e),o=r(Math.min(1.06,i));return i>1&&o.addScaledVector(a,Te[t][1]*(i-1)),o.y+=s,o}function Nt(t,e,i,s){const a=t.clone().lerp(e,s);return a.y+=i*Math.sin(Math.PI*s),a}function di({positions:t,normals:e,styles:i}){const s=new ue;return s.setAttribute("position",new li(t,3)),e&&s.setAttribute("normal",new li(e,3)),s.setAttribute("style",new li(i,2)),s}function fs(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function la(t){const e=fs(27199),i=fs(10871),s={positions:[],normals:[],styles:[]},a={positions:[],normals:[],styles:[]},r={positions:[],styles:[]};function o(c,p,f,l,v,m=0){const y=f.clone().sub(p).cross(l.clone().sub(p)).normalize();for(const M of[p,f,l])c.positions.push(M.x,M.y,M.z),c.normals.push(y.x,y.y,y.z),c.styles.push(v,m)}function n(c,p,f,l){const v=Array.from({length:l},(y,M)=>.98+.1*Math.cos(M*et*3/l+.19));let m;for(let y=0;y<=f;y++){const M=y/f,g=c(M),w=c(Math.min(1,M+.02)).sub(c(Math.max(0,M-.02))).normalize(),T=(Math.abs(w.y)>.9?new F(1,0,0):na).clone().cross(w).normalize(),A=w.clone().cross(T),z=v.map((S,b)=>{const L=b*et/l,P=p(M)*S*(1+.08*Math.sin(M*31+b*2.1));return g.clone().addScaledVector(T,Math.cos(L)*P).addScaledVector(A,Math.sin(L)*P)});if(m)for(let S=0;S<l;S++){const b=(S+1)%l,L=.3+.48*v[S]+.16*i();o(s,m[S],z[S],z[b],L),o(s,m[S],z[b],m[b],L)}m=z}}function u(c,p,f,l,v,m){const y=c.clone().add(p),M=y.y-X;M<.083&&(y.y=X+Math.max(0,.093*Math.exp((M-.083)/.083)-.01));const g=c.clone().lerp(y,.28),w=f.clone().multiplyScalar(l),T=g.clone().sub(w),A=g.clone().add(w);if(o(a,c,T,A,v*.79,m*.59),o(a,T,y,A,v,m),m>.18){const z=t?2:4;for(let S=0;S<z;S++){const b=.18+.8*i()**.65,L=c.clone().lerp(y,b).addScaledVector(w,(i()-.5)*Math.sin(b*Math.PI)*1.7);r.positions.push(L.x,L.y+.008+i()*.014,L.z),r.styles.push(.28+.72*m*(.43+.57*i())*(.57+.43*b),i())}}}function d(c,p,f,l,v,m,y=1,M=!1){const g=z=>Nt(c,p,f,z),w=p.clone().sub(c).normalize(),T=new F(-w.z,0,w.x).normalize(),A=Math.min(l,c.distanceTo(p)*1.67);n(g,z=>A*(.025*(1-z)**1.5+.003),t?2:3,5);for(let z=0;z<m;z++){const S=(z+.5)/m,b=g(S+Math.sin(z*2.39996)*.11/m),L=(.27-.17*S)*A*(.62+.38*Math.sin(Math.PI*S)**.62);for(const P of[-1,1])for(let k=0;k<3;k++){const E=w.clone().multiplyScalar(L*(.62+.075*((z+k)%3))).addScaledVector(T,P*L*(.89-.16*k));E.y+=L*(.38-.37*k),M&&k===2&&(E.y-=.205*S**5),E.applyAxisAngle(w,Math.sin(z*2.39996+k*1.53+P*1.91)*.14);const $=new F(-E.z,.16*P*L,E.x).normalize(),B=v*(.73+.27*i()),D=B*(k===0?.98:k===1?.58:.19)*(.45+.55*S)*y;u(b,E,$,L*(.081-.011*k),B,D)}}}n(gt,c=>.092*(1-c)**.78+.008+.039*Math.exp(-c*38),42,15),Te.forEach(([,c,p],f)=>{const l=f<Vt.length,v=f<2,m=f+1;for(let y=0;y<p;y++){const{angle:M,direction:g,at:w}=Gs(f,y),T=new F(-g.z,0,g.x),A=m<Te.length?.5-.5*Math.cos((M-Hs(m))*Te[m][2]):1,z=(l?.43:.57)+.17*(.5+.5*Math.cos(M+.65))+(l?.44:.34)*A+.08*i();n(w,b=>c*((l?.018:.033)*(1-b)**1.4+.003),8,7),d(w(l?.43:.54),w(1),c*.012,c*(l?.76:.92),z,l?t?9:12:t?11:15,1,f===0);const S=4;for(let b=0;b<S;b++)for(const L of[-1,1]){const P=b%2===1,k=b/(S-1),E=l?.044:.025,$=.21+.61*k+L*E*(1-k),B=w($),D=c*(.43-.23*k),Q=B.clone().addScaledVector(g,D*(.61+.12*k)).addScaledVector(T,L*D*.76);Q.y-=D*(v?.202+.11*k:l?.31+.13*k:.44+.14*k),v&&(Q.y=Math.max(Q.y,X+.112+.09*(1-k)));const G=z*(.74+.26*i());d(B,Q,D*.046,c*((l?.74:.84)-.38*k),G*(P?1:l?.68:.8),l?t?5:7:t?7:10);const U=Nt(B,Q,D*.046,.58),re=U.clone().lerp(Q,P?.71:.43).addScaledVector(T,-L*D*(P?.28:.2));re.y-=D*(v?P?.25:.15:P?.38:.22),v&&(re.y=Math.max(re.y,X+(P?.047:.13))),d(U,re,D*.025,c*((l?.49:.56)-.22*k),G*(P?1.07:.77),l?t?3:4:t?4:6,P?1.23:.89)}}});for(let c=0;c<Te.length;c++){const[p,f]=Te[c];for(let l=0;l<3;l++){const v=l*et/3+c*1.618,m=gt((p-X)/6.54);m.y+=.1;const y=f*(.24+.16*e()),M=m.clone().add(new F(Math.cos(v)*y,-.21-y*.15,Math.sin(v)*y));d(m,M,.034,f*.6,.59+.26*e(),t?8:12,.86)}}for(let c=0;c<5;c++){const p=2.93+.12*e(),f=gt((p-X)/6.54),l=c*2.39996,v=.16+.13*e(),m=f.clone().add(new F(Math.cos(l)*v,-.08-.13*e(),Math.sin(l)*v));d(f,m,.012,.34,.81+.15*e(),t?6:9)}for(const[c,p,f]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let l=0;l<7;l++){const v=f+l*et/7+(e()-.5)*.28,m=gt((c-X)/6.54);m.y+=(e()-.5)*.16;const y=p*(.76+.34*e()),M=m.clone().add(new F(Math.cos(v)*y,-.14-y*.22,Math.sin(v)*y)),g=.62+.28*e();d(m,M,.026,p*1.09,g,t?8:12,.9);const w=Nt(m,M,.026,.54),T=w.clone().lerp(M,.68);T.x+=Math.sin(v)*y*.21,T.z-=Math.cos(v)*y*.21,T.y-=.063,d(w,T,.012,p*.58,g*.9,t?5:8,.9)}return[di(s),di(a),di(r)]}const Bi=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function ms(t,e,i){return new K(t,new W({side:Ei,uniforms:e,vertexShader:`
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
      ${Bi}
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
      }`}))}function ca(t,e){return new ye(t,new W({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow;
      ${Bi}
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
      }`}))}function ua(t){const e=new at(1.45,1.3).rotateX(-Math.PI/2).translate(0,X+.003,0);return new K(e,new W({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      ${Bi}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}class ha extends xt{constructor(e,i){super(),this.uniforms={uCover:{value:1},uBuild:i.uBuild,uDpr:i.uDpr,uLow:i.uLow,uHigh:i.uHigh};const[s,a,r]=la(e);this.add(ms(s,this.uniforms,!0),ms(a,this.uniforms,!1),ca(r,this.uniforms),ua(this.uniforms))}update(e){this.visible=e>.001,this.uniforms.uCover.value=e}}const da="iceCrystal",gs={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function zi(t,{phone:e=!1,phoneOpacity:i=.34,core:s=null,coreStrength:a=1,rim:r="#cfe6ff",rimStrength:o=1}={}){const n={...t.glass};e&&Object.assign(n,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:i});const u=new Ds({...n,flatShading:!0,depthWrite:!1}),d=new st(r),c=new st(t.spark.color).multiplyScalar(s?t.spark.intensity*a:0);return u.userData.rimColor=d,u.userData.coreColor=c,u.onBeforeCompile=p=>{p.uniforms.uRim={value:d},p.uniforms.uCore={value:c},p.uniforms.uCoreY={value:s??0},p.uniforms.uRimStrength={value:o},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),p.fragmentShader=p.fragmentShader.replace("#include <transmission_fragment>",Lo.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),e&&(p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},u.customProgramCacheKey=()=>`crystal-${e}-${!!s}`,u}const Us=Math.PI*2,{lerp:he,smoothstep:pi}=Di,Ci=.288,pa=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],vs=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],fa=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],Ie=[...vs,...fa].map(([t,e,i],s)=>{const a=Os(t,e,.985,0),r=s>=vs.length,o=(.96-t*.012+.045*(s%3))*(r?.72:1),n=.58+.055*(s%4);return{point:a,size:o,flightSize:n,kind:i,color:s%3,yaw:-Math.atan2(a.z,a.x)+.42}});function ys(t,e,i){for(let s=0;s<10;s++){const a=(s%2?.056:.113)*e,r=s*Us/10*(i?-1:1)+Math.PI/2;s===0?t.moveTo(Math.cos(r)*a,Math.sin(r)*a):t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}return t.closePath(),t}function js(t=!1){const e=ys(new Fo,t?1.12:.92);return t&&e.holes.push(ys(new Do,.86,!0)),new _o(e,{depth:t?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:t?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function ma(){const t=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Ro(t.map(([e,i])=>new Mt(e,i)),20)}function ga(t){const e=new os(.024,.028,.027,9).translate(0,.106,0),i=new os(.0038,.0038,Ci-.113,5).translate(0,(Ci+.113)/2,0),s=new as(.02,.0036,5,12).translate(0,.136,0),a=[e,i,s];t===2&&a.push(js(!0)),t===3&&a.push(new as(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new Fi(.023,10,7).translate(0,-.093,0));const r=a.map(n=>n.index?n.toNonIndexed():n),o=Bs(r);for(const n of new Set([...a,...r]))n.dispose();return o}class va extends xt{constructor(e,i=!1){super(),this.pose=new Po,this.anchors=new Float32Array(Ie.length*3),this.scatterGlintSize=i?2.85:2.65,this.flares=Qs(Float32Array.from(Ie.flatMap(({size:n},u)=>[u*1.873,18*n+6,.9+u%9*.17])),Float32Array.from(Ie.flatMap(({color:n})=>pa[n])));const s=new is({color:e.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),a=zi({...e,glass:{...e.glass,thickness:.13,envMapIntensity:1.5}},{phone:i}),r=new is({...e.ribbon,color:e.ornament.rim,side:Ei}),o=[new Eo(.106,1),new Fi(.098,18,14),js(),ma()];this.batches=o.map((n,u)=>{const d=Ie.flatMap((f,l)=>f.kind===u?[l]:[]),c=new ss(n,[a,s,a,r][u],d.length),p=new ss(ga(u),r,d.length);return c.frustumCulled=!1,p.frustumCulled=!1,c.instanceMatrix.setUsage(bt),p.instanceMatrix.setUsage(bt),c.material===a&&d.forEach((f,l)=>c.setColorAt(l,new st(e.ornament.crystal[Ie[f].color]))),this.add(c,p),{indices:d,mesh:c,trim:p}}),this.add(this.flares)}update(e,i,s,a,r){const o=pi(s.z,0,1),n=pi(s.x+s.z,0,1);if(this.visible=r+o>.001,!this.visible)return;const u=this.flares.material.uniforms;u.uTime.value=e,u.uAlpha.value=he(.24,.94,o),u.uFloor.value=he(.18,.42,o),u.uSize.value=he(1,this.scatterGlintSize,o);const d=this.flares.geometry.attributes.position,c=this.flares.geometry.attributes.visibility,{spin:p,sin:f,cos:l,radiusX:v,radiusZ:m}=i;for(const{indices:y,mesh:M,trim:g}of this.batches)y.forEach((w,T)=>{const{point:A,size:z,flightSize:S,yaw:b}=Ie[w],L=p+w*Us/Ie.length+.75,P=w%2?.88:1.02,k=Math.sin(L)*v*P,E=Math.cos(L)*m*P,$=.36+Math.sin(w*2.4)*1.25+Math.sin(e*.76+w)*.12,B=Math.sin(e*(1.17+w%5*.11)+w*1.873)*he(.095,.38,o),D=pi(a-(A.y+3.43)/6.64,-.05,.17),Q=he(D*n,1,o),G=he(z,S,o)*Q;this.pose.position.set(he(A.x,k*l+E*f,o),he(A.y,$,o)+Math.sin(Math.PI*o)*.28,he(A.z,E*l-k*f,o)),this.pose.position.toArray(this.anchors,w*3),this.pose.rotation.set(0,b+o*Math.sin(e*.62+w)*1.2,B,"YXZ"),this.pose.translateY(-Ci*G),this.pose.scale.setScalar(G),this.pose.updateMatrix(),M.setMatrixAt(T,this.pose.matrix),g.setMatrixAt(T,this.pose.matrix),d.setXYZ(w,this.pose.position.x+f*.125*G,this.pose.position.y+he(.013,.13*G,o),this.pose.position.z+l*.125*G),c.setX(w,Q*he(1,.59+.41*(1+Math.cos(L))/2,o))}),M.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0;d.needsUpdate=c.needsUpdate=!0}}const ya=1e6,He=1e3,Ws=6,tt=12,wa=new at(2,2),fi=new $o,ba=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,mi=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${Is}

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
    return ${Ws}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${tt-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${tt-1}.;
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
  }`;function gi(t,e,i=!1){const s=new Yt,a=new W({glslVersion:Ai,uniforms:e,vertexShader:ba,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?ie:Qo,transparent:i}),r=new K(wa,a);return r.frustumCulled=!1,s.add(r),s}function vi(t,e,i){return new Bo(t,e,{depthBuffer:!1,...i})}class xa{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new F(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new F(.69,.11,.34)},uHigh:{value:new F(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>vi(He,He,{type:Io,minFilter:ns,magFilter:ns})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=gi(`${mi}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${He} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Yt,this.glowScene.add(this.glow),this.glowBuffer=vi(1,1),this.blurBuffer=vi(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Mt}},this.spread=gi(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Mt}},this.composite=gi(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){const e=new rs,i=[],s=[],a=6,r=7;for(let u=0;u<=r;u++)for(let d=0;d<=a;d++){if(i.push(u/r,d/a*2*Math.PI,0),u===r||d===a)continue;const c=u*(a+1)+d,p=c+a+1;s.push(c,p,c+1,c+1,p,p+1)}e.setAttribute("position",new H(new Float32Array(i),3)),e.setIndex(s);const o=Ws*tt;e.instanceCount=(kt-1)*o;const n=new K(e,new W({uniforms:this.uniforms,glslVersion:Ai,vertexShader:`${mi}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${tt}.);
          float sprig = mod(index, ${tt}.);
          bool interior = sprig == ${tt-1}.;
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
        }`}));return n.frustumCulled=!1,n}createPoints(e){const i=new rs;i.setAttribute("position",new H(new Float32Array(3),3)),i.instanceCount=0;const s={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},a=new W({uniforms:s,glslVersion:Ai,transparent:!0,blending:ie,depthTest:!e,depthWrite:!1,vertexShader:`${mi}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${He}, index / ${He}), 0) : target(id, noise);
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
        }`}),r=new ye(i,a);return r.frustumCulled=!1,r}resize(e,i,s,a){this.uniforms.uDpr.value=s,this.uniforms.uScreen.value=Math.min(e,i)*s,this.glow.material.uniforms.uGlowDpr.value=a*s,this.glowBuffer.setSize(Math.ceil(e*s*a),Math.ceil(i*s*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,s,a,r){const o=this.renderer,n=this.uniforms.uCanopyBlend.value;if(this.points.visible=n<1,this.boughCores.visible=n<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,n>=1){this.previousCount=0,o.render(e,i);return}if(this.gpu){const u=this.buffers[this.index];u.scissor.set(0,0,He,Math.ceil(s/He)),u.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(u),o.render(this.simulation,fi),this.uniforms.uPositions.value=u.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(a),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,i),o.setRenderTarget(this.blurBuffer),o.render(this.spread,fi),o.setRenderTarget(null),o.render(e,i),o.autoClear=!1,o.render(this.composite,fi),o.autoClear=!0}}const mt=new F;function le(t,e,i,s,a,r){const o=2*Math.PI*a/4,n=Math.max(r-2*a,0),u=Math.PI/4;mt.copy(e),mt[s]=0,mt.normalize();const d=.5*o/(o+n),c=1-mt.angleTo(t)/u;return Math.sign(mt[i])===1?c*d:n/(o+n)+d+d*(1-c)}class Qi extends _s{constructor(e=1,i=1,s=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(e/2,i/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:s,segments:a,radius:r},o===1)return;const n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;const u=new F,d=new F,c=new F(e,i,s).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,l=this.attributes.uv.array,v=p.length/6,m=new F,y=.5/o;for(let M=0,g=0;M<p.length;M+=3,g+=2)switch(u.fromArray(p,M),d.copy(u),d.x-=Math.sign(d.x)*y,d.y-=Math.sign(d.y)*y,d.z-=Math.sign(d.z)*y,d.normalize(),p[M+0]=c.x*Math.sign(u.x)+d.x*r,p[M+1]=c.y*Math.sign(u.y)+d.y*r,p[M+2]=c.z*Math.sign(u.z)+d.z*r,f[M+0]=d.x,f[M+1]=d.y,f[M+2]=d.z,Math.floor(M/v)){case 0:m.set(1,0,0),l[g+0]=le(m,d,"z","y",r,s),l[g+1]=1-le(m,d,"y","z",r,i);break;case 1:m.set(-1,0,0),l[g+0]=1-le(m,d,"z","y",r,s),l[g+1]=1-le(m,d,"y","z",r,i);break;case 2:m.set(0,1,0),l[g+0]=1-le(m,d,"x","z",r,e),l[g+1]=le(m,d,"z","x",r,s);break;case 3:m.set(0,-1,0),l[g+0]=1-le(m,d,"x","z",r,e),l[g+1]=1-le(m,d,"z","x",r,s);break;case 4:m.set(0,0,1),l[g+0]=1-le(m,d,"x","y",r,e),l[g+1]=1-le(m,d,"y","x",r,i);break;case 5:m.set(0,0,-1),l[g+0]=le(m,d,"x","y",r,e),l[g+1]=1-le(m,d,"y","x",r,i);break}}static fromJSON(e){return new Qi(e.width,e.height,e.depth,e.segments,e.radius)}}const ke=.642,ee=.647,ce=.155,fe=.085,ws=Math.PI/4,{lerp:It,smoothstep:bs}=Di,Ne=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(t=>({...t,footprint:.346*Math.hypot(t.size[0],t.size[2])+.042}));function Ma(t,e){return Ne.reduce((i,{x:s,z:a,footprint:r})=>Math.max(i,s*t+a*e+r),0)}const ka=Math.max(...Ne.map(({x:t,z:e,footprint:i})=>Math.hypot(t,e)+i));function xs(t,e,i){const s=[],a=[],r=[],o=[];for(let d=0;d<=t;d++){const c=d/t,[p,f,l,v,m=[0,Math.sin(v),Math.cos(v)]]=e(c);for(let y=0;y<=4;y++){const M=2*y/4-1,g=i(c)*M,w=(1-M*M)*.014*Math.sin(Math.PI*c);s.push(p+m[0]*g,f+m[1]*g+Math.cos(v)*w,l+m[2]*g-Math.sin(v)*w),a.push(M*.5+.5,c);const T=.74+.43*M*M+.15*Math.sin(c*17+M*2.4);if(r.push(T,T*.99,T*.96),d===0||y===4)continue;const A=(d-1)*5+y,z=A+4+1;o.push(A,A+1,z,z,A+1,z+1)}}const u=new ue;return u.setAttribute("position",new H(new Float32Array(s),3)),u.setAttribute("uv",new H(new Float32Array(a),2)),u.setAttribute("color",new H(new Float32Array(r),3)),u.setIndex(o),u.computeVertexNormals(),u}function Ms(t){const e=t.map(s=>s.index?s.toNonIndexed():s),i=Bs(e);for(const s of e)s.dispose();for(const s of t)s.index&&s.dispose();return i}function Sa(){const t=(u,d,c,p,f,l,v)=>new Qi(u,d,c,2,p).translate(f,l,v),e=ke+.045,i=t(ke,ee-ce,ke,.022,0,(ee-ce)/2,0),s=i.groups.find(({materialIndex:u})=>u===2),a=[];for(let u=0;u<i.attributes.position.count;u++)(u<s.start||u>=s.start+s.count)&&a.push(u);i.setIndex(a),i.clearGroups();const r=t(e,ce,e,.023,0,ee-ce/2+.003,0),o=[t(e,.009,fe,.003,0,ee+.005,0),t(fe,.009,e,.003,0,ee+.008,0),t(fe,.052,fe*.78,.017,0,ee+.03,0)],n=[];for(const u of[-1,1]){const d=u*(ke/2+.004),c=u*(e/2+.003),p=ee-ce;o.push(t(.011,p,fe,.004,d,p/2,0),t(fe,p,.011,.004,0,p/2,d),t(.01,ce,fe,.004,c,ee-ce/2,0),t(fe,ce,.01,.004,0,ee-ce/2,c));for(const l of[.014,p,ee-.012]){const v=l>=p?e:ke,m=u*(v/2-.004);n.push(t(v,.009,.009,.003,0,l,m),t(.009,.009,v,.003,m,l,0))}for(const l of[-1,1])n.push(t(.011,p-.018,.011,.003,u*(ke/2-.005),p/2,l*(ke/2-.005))),n.push(t(.008,ce-.027,.008,.003,u*(e/2-.009),ee-ce/2,l*(e/2-.009)));const f=u>0?.298:.28;o.push(xs(42,l=>{const v=l*2*Math.PI,m=Math.cos(v),y=Math.sin(v),M=.36,g=Math.cos(M),w=Math.sin(M),T=f*.48,A=.056,z=-T*m,S=A*y,b=new F(u*(-m*A*g-y*T*w),-m*A*w+y*T*g,.062+.024*Math.cos(v*2)).normalize().toArray();return[u*(.159+z*g-S*w),ee+.079+z*w+S*g,.064*y+u*.023*(1-m),u*(.35+.71*y),b]},l=>fe*(.28+.14*Math.sin(Math.PI*l))).rotateY(-ws)),o.push(xs(18,l=>[u*l*(f+.014),ee+.024+.03*Math.sin(Math.PI*l)-l*l*.019,l*(u>0?.146:.11),u*(.29+l*.53)],l=>fe*(l>.9?.22:.37)).rotateY(-ws))}for(const u of o)u.attributes.color||u.setAttribute("color",new H(new Float32Array(u.attributes.position.count*3).fill(1),3));return{shell:i,lid:r,bands:Ms(o),frame:Ms(n)}}function Ta(t,e){const i=Math.round(215*e**1.4),s=[],a=[],r=new st(t);for(let u=0;u<i;u++){const d=u%3-1,c=u>=i*.8,p=u%2?-1:1,f=u*47%223/223,l=u*61%223/223,v=c?p*(.177+f*.119):(f-.5)*.519+.033*d,m=c?p*(.18+l*.113):(l-.5)*.528+.012*d,y=u*97%223/223,M=c?.068+y*.369:.042+Math.pow(y,1.24)*.435;s.push(v,M,m);const g=u%14===0?10.8:4+u%13*.44;a.push(g*(1-.32*y),u*1.43,.53+.46*(u*11%17)/16,Number(c))}const o=new ue;o.setAttribute("position",new H(new Float32Array(s),3)),o.setAttribute("aStar",new H(new Float32Array(a),4));const n=new ye(o,new W({transparent:!0,depthWrite:!1,blending:ie,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new F(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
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
      }`}));return n.renderOrder=3,n}function Aa(){const t=ke/2-.015,e=ee-ce-.001,i=new _s(t*2,e,t*2).translate(0,e/2,0),s=new K(i,new W({transparent:!0,depthWrite:!1,blending:ie,uniforms:{uAlpha:{value:0},uTint:{value:new F(1,.77,.69)},uEye:{value:new F}},vertexShader:`varying vec3 vLocal;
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
      }`}));return s.renderOrder=2,s}function La(t){const e=new at(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),i=new K(e,new W({transparent:!0,depthWrite:!1,blending:ie,uniforms:{uAlpha:t,uTint:{value:new F(.91,.66,.61)},uRibbon:{value:new F(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return i.renderOrder=1,i}function za(t){const i=new at(2.3,1.15).translate(0,-.575,.2),s=new K(i,new W({transparent:!0,depthWrite:!1,blending:ie,uniforms:{uAlpha:t,uTint:{value:new F(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return s.renderOrder=1,s}const Ca=Sa();class Pa extends xt{constructor(e,i,s,a){super(),this.layout=s,this.restAngle=Math.atan2(s.x,s.z),this.restRadius=Math.hypot(s.x,s.z),this.phone=i,this.phase=a*2.4,this.satin=new st,this.grounded={value:0},this.contact=La(this.grounded),this.longLight=za(this.grounded),this.reflection=new xt,this.reflection.position.set(s.x,X,s.z),this.reflection.add(this.contact,this.longLight);const[r,o,n]=s.size,u=Math.sqrt(r*n);this.contact.scale.set(u,1,.66+.34*s.glow),this.longLight.scale.set(u,o,1),this.glass=zi({...e,glass:{...e.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:i,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=zi({...e,glass:{...e.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:i,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new Ds({...e.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:Ei,vertexColors:!0}),this.frame=new Rs({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});const{shell:d,lid:c,bands:p,frame:f}=Ca;this.shell=new K(d,this.glass),this.lid=new K(c,this.lidGlass),this.ribbon=new K(p,this.gold),this.edges=new K(f,this.frame),this.edges.renderOrder=1,this.sparks=Ta(e.spark.color,s.glow),this.lantern=Aa(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(e,i,s){this.gold.color.set(this.layout.ribbon[e?0:i?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(e?"#f4ded8":i?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(e?"#eed2cd":i?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(e?"#f4c3b4":i?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(s).lerp(new F(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(s,.22),this.longLight.material.uniforms.uTint.value.copy(s).lerp(new F(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(s).lerp(new F(1,.84,.72),.72)}update(e,i,s,a,r,o,n){const{x:u,z:d,yaw:c,lean:p,glow:f,rise:l,inner:v,size:[m,y,M]}=this.layout,g=bs(1-a,.012,.988),w=Math.max(r,g),T=this.restAngle+g*s,A=Math.sin(T),z=Math.cos(T),{sin:S,cos:b,radiusX:L,radiusZ:P}=i,k=A*b-z*S,E=z*b+A*S,$=It(this.restRadius,L*(v?.73:.99),g),B=It(this.restRadius,P*(v?.62:.78),g),D=w*It(1,this.phone?.69:.84,g),Q=v?g*It(1.29,1,g):g,G=p*(1-g),U=c+g*(2*Math.sin(s+this.phase)),re=Math.abs(Math.sin(G))*ke/2*(m*Math.abs(Math.sin(U))+M*Math.abs(Math.cos(U)))*D;this.position.set(k*$*b+E*B*S,X+re+Q*(l+Math.sin(e*.81+this.phase)*.11),E*B*b-k*$*S),this.rotation.set(G,U,0),this.scale.set(m*D,y*D,M*D),this.visible=w>.015,this.grounded.value=f*r*bs(a,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=w*.82,this.lantern.material.uniforms.uAlpha.value=w*(.37+.63*f),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=e,this.contact.material.uniforms.uTime.value=e,this.longLight.material.uniforms.uTime.value=e,this.reflection.rotation.y=Math.atan2(o.x-u*n,o.z-d*n)}}function Ea(t,e=!1){const i=new Yt,s=new K(new Fi(20,32,16),new W({side:Ho,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));i.add(s);const a=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(const[v,m,y]of a){const M=new K(new at(...m),new Rs({color:new st(...y),side:2}));M.position.fromArray(v),M.lookAt(0,0,0),i.add(M)}const r=e?140:260,o=new Float32Array(r*3),n=new Float32Array(r*3);let u=4127;const d=()=>(u=u*1664525+1013904223>>>0)/4294967296;for(let v=0;v<r;v++){const m=d()*1.4-.45,y=d()*Math.PI*2,M=Math.sqrt(1-m*m)*9;o.set([Math.cos(y)*M,m*9,Math.sin(y)*M],v*3);const g=d()<.7,w=3+d()*9;n.set(g?[w,w*.82,w*.55]:[w*.6,w*.82,w],v*3)}const c=new ue;c.setAttribute("position",new H(o,3)),c.setAttribute("color",new H(n,3));const p=new ye(c,new W({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));i.add(p);const f=new zo(t),l=f.fromScene(i,0,.1,30,{size:e?128:256});return f.dispose(),i.traverse(v=>{v.geometry?.dispose(),v.material?.dispose()}),l}const Fa=Math.PI*2;function Ns(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function Da(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const wt=Array.from({length:257},(t,e)=>Da(e/256*Fa)),Oe=[0];for(let t=1;t<wt.length;t++){const[e,i]=wt[t],[s,a]=wt[t-1];Oe.push(Oe[t-1]+Math.hypot(e-s,i-a))}function _a(t){const e=t*Oe[256];let i=0,s=256;for(;s-i>1;){const r=i+s>>>1;Oe[r]<e?i=r:s=r}const a=(e-Oe[i])/(Oe[s]-Oe[i]);return wt[i].map((r,o)=>r+(wt[s][o]-r)*a)}function Ra(){const t=Ns(2736),e=520,i=new Float32Array(e*3),s=new Float32Array(e);for(let n=0;n<e;n++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],n*3),s[n]=t()**4;const a=new ue;a.setAttribute("position",new H(i,3)),a.setAttribute("aSize",new H(s,1));const r=new W({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:ie,vertexShader:`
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
    `}),o=new ye(a,r);return o.frustumCulled=!1,o}const je=2*Math.PI;Array.from({length:10},(t,e)=>{const i=e*je/10,s=e%2?.39:1;return[Math.sin(i)*s,Math.cos(i)*s]});function Vs(t){const e=t();if(e<.22){const f=t()*je,l=Math.pow(t(),1.3)*.24;return[Math.cos(f)*l,Math.sin(f)*l]}const i=Math.floor(t()*8),s=i%2===0,a=s?i===0||i===4?1.15:1.02:.78,r=s?.17:.125,o=i*je/8,n=Math.sin(o),u=Math.cos(o);if(e<.56){const f=t()<.5?-1:1,l=Math.pow(t(),.92),v=.12+l*(a-.12),m=(1-l)*r,y=(t()-.5)*.014;return[n*v+u*(f*m+y),u*v-n*(f*m+y)]}if(e<.76){const f=t()<.5?-1:1,l=Math.pow(t(),.95),v=.12+l*(a-.12),m=(1-l)*r*Math.pow(t(),.7);return[n*v+u*f*m,u*v-n*f*m]}if(e<.89){const f=(i+1)*je/8,l=t(),v=s?.36:.29,m=s?.29:.36,y=Math.sin(o)*v*(1-l)+Math.sin(f)*m*l,M=Math.cos(o)*v*(1-l)+Math.cos(f)*m*l;return[y+(t()-.5)*.012,M+(t()-.5)*.012]}const d=(i+.5)*je/8,p=.16+Math.pow(t(),.95)*.3;return[Math.sin(d)*p+(t()-.5)*.008,Math.cos(d)*p+(t()-.5)*.008]}function qs(t,e=!1){const i=t()*je,s=e?t()<.78?.84+.16*Math.sqrt(t()):.35+.49*Math.sqrt(t()):Math.sqrt(t());return[Math.sin(i)**3*s,(13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i)+2)/16*s]}function $a(t){const e=Math.floor(t()*6)*je/6;let i=0,s=t();if(t()<.65){const a=t()*.32;s=(t()<.52?.42:.65)+a*.65,i=a*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*s+Math.cos(e)*i,Math.cos(e)*s-Math.sin(e)*i]}function Xs(t,e,i=t==="star"?2400:1450){const s=Ns(937153),a=new Float32Array((i+1)*3),r=new Float32Array(i+1),o=t==="heart"?qs:t==="snowflake"?$a:Vs;r[0]=-1;for(let u=1;u<=i;u++){const[d,c]=t==="custom"&&e?.length?e[Math.floor(s()*e.length)]:o(s);a.set([d,c,(s()-.5)*.012],u*3),r[u]=s()}const n=new ue;return n.setAttribute("position",new H(a,3)),n.setAttribute("seed",new H(r,1)),n}function ks(t,e){const i=new W({transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new F(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new ye(Xs(t,null,e),i);return s.frustumCulled=!1,s}async function Ba(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const s=i.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(e.width,e.height),r=e.width*a,o=e.height*a;s.drawImage(e,(72-r)/2,(72-o)/2,r,o),e.close();const n=s.getImageData(0,0,72,72).data,u=[];for(let y=0;y<72;y++)for(let M=0;M<72;M++){const g=(y*72+M)*4;n[g+3]>128&&Math.min(n[g],n[g+1],n[g+2])<235&&u.push([M,y])}if(u.length<12){for(let y=0;y<5184;y++)n[y*4+3]>128&&u.push([y%72,Math.floor(y/72)]);if(u.length>r*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(u.length<12)throw new Error("The shape has too few visible pixels.");const d=u.map(([y])=>y),c=u.map(([,y])=>y),p=Math.min(...d),f=Math.min(...c),l=Math.max(...d),v=Math.max(...c),m=Math.max(l-p,v-f,1)/2;return u.map(([y,M])=>[Math.round((y-(p+l)/2)/m*1e3)/1e3,Math.round(((f+v)/2-M)/m*1e3)/1e3])}function we(t,e,i){let s=9241;const a=()=>(s=s*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*e);for(let n=0;n<t;n++)r.set(i(a,n),n*e);const o=new ue;return o.setAttribute("position",new H(new Float32Array(t*3),3)),o.setAttribute("seed",new H(r,e)),o}function be(t,e,i,s){const a=new ye(t,new W({uniforms:e,vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie}));return a.frustumCulled=!1,a}const Ys=132e3,Ss=6,Qa=7.8,Ia=Ne.map(({x:t,z:e,size:i,footprint:s})=>`vec4(${t.toFixed(3)}, ${e.toFixed(3)}, ${(s-.08).toFixed(3)}, ${(.647*i[1]).toFixed(3)})`).join(", "),Ha=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Ne.length}] = vec4[${Ne.length}](${Ia});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Ne.length}; i++) {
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
  }`;function Ga(){const t=be(we(Ys,4,(e,i)=>[i%Ss,e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new F},uReach:{value:0},uGain:{value:0},uTint:{value:new F(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${Ha}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${Qa.toFixed(1)} + seed.x / ${Ss.toFixed(1)});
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
    }`);return t.material.depthTest=!0,t}const Ht=6,Oa=4200;function Pi(){const t=we(Oa*Ht,4,(e,i)=>{i%Ht===0&&(Pi.seed=[e(),e(),e(),e()]);const[s,a,r,o]=Pi.seed;return[s,a,r,i%Ht+o*.5]});return be(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new F(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${Is}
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
      float trail = 1. - k / ${Ht}.;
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
    }`)}function Ua(){let e=71312;const i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=new Float32Array(555),a=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(185);for(let u=0;u<185;u++){const d=Math.min(kt-1,Math.floor(kt*(1-i()**.58))),c=i()<.72,p=c?.86+.2*i():.48+.38*i(),f=ra(d,p,i()*Math.PI*2);s.set(f,u*3),a.set(u%4?[1,.95,.96]:[1,.92,.82],u*3),r.set([i()*32,c?18.6+i()**1.9*20:12+i()**2.2*14,.45+i()*1.8],u*3),o[u]=c?1.07:.96}const n=Qs(r,a,s);return n.geometry.attributes.visibility.array.set(o),n.material.depthTest=!1,n.material.uniforms.uFloor.value=.44,n}function ja(){return be(we(2048,3,(e,i)=>[i%4,Math.floor(i/4)/(2048/4),e()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function Wa(){return be(we(100,4,t=>[t(),t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const Ks=1100;function Na(){const t=we(Ks,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return be(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function Va(){const t=we(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return be(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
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
    }`)}function qa(){const t=we(900,4,e=>{const i=e()*1.7-.7,s=e()*6.2832,a=Math.sqrt(1-i*i);return[Math.cos(s)*a,i,Math.sin(s)*a,e()]});return be(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new F(0,3.5,0)}},`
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
    }`)}const Xa="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Zs=7e3;function Ya(){const t=we(Zs,4,e=>[e(),e()*6.2832,6+e()*7,e()]);return be(t,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${Xa}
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
    }`)}const Gt=20,Ts=12,Ka=160,Za=140;function Ja(){let t=48271;const e=()=>(t=t*1664525+1013904223>>>0)/4294967296,i=[],s=Gt+Ts,a=[],r=[],o=2,n=hi.length-3,u=(g,w,T,A)=>{const z=Os(g,w,T,A),S=.78;for(const b of i)if(b.distanceTo(z)<S)return null;return z},d=(g,w,T=e)=>{i.push(g);const A=w?.145+.048*T():.125+.042*T(),z=T()*Math.PI*2,S=(T()-.5)*(w?.35:.28);a.push({anchor:g,isStar:w,size:A,phase:z,tilt:S,particles:w?Ka:Za})};for(let g=0;g<s;g++){const w=g<Gt,T=w?g/Gt:(g-Gt)/Ts,A=o+(w?T:(T+.14)%1)*(n-o);let z=null;for(let S=0;S<28&&!z;S++){const b=Math.max(o,Math.min(n,Math.round(A+(e()-.5)*1.6))),L=hi[b][2],P=Math.floor((g*1.618034*L+S*.618*L)%L),k=.9+.16*e(),E=.08+.08*e();z=u(b,P,k,E)}z?d(z,w):r.push({isStar:w,tierFloat:A})}for(const{isStar:g,tierFloat:w}of r){const T=Array.from({length:n-o+1},(z,S)=>o+S).sort((z,S)=>Math.abs(z-w)-Math.abs(S-w));let A;for(const z of T){for(let S=0;S<hi[z][2]&&!A;S++)A=u(z,S,1,.12);if(A)break}A&&d(A,g,()=>.5)}const c=a.reduce((g,w)=>g+w.particles,0),p=new Float32Array(c*3),f=new Float32Array(c*3),l=new Float32Array(c*4),v=new Float32Array(c);let m=0;for(const g of a)for(let w=0;w<g.particles;w++){const[T,A]=g.isStar?Vs(e):qs(e,!0);p[m*3]=g.anchor.x,p[m*3+1]=g.anchor.y,p[m*3+2]=g.anchor.z,f[m*3]=T,f[m*3+1]=A,f[m*3+2]=(e()-.5)*.015,l[m*4]=g.size,l[m*4+1]=g.phase,l[m*4+2]=g.tilt,l[m*4+3]=g.isStar?1:0,v[m]=e(),m++}const y=new ue;y.setAttribute("position",new H(p,3)),y.setAttribute("localPos",new H(f,3)),y.setAttribute("meta",new H(l,4)),y.setAttribute("seed",new H(v,1));const M=new ye(y,new W({transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new F(1,.86,.88)}},vertexShader:`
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
      }`}));return M.frustumCulled=!1,M.renderOrder=1,M}function er(){const e=we(2e4,4,(i,s)=>[s/2e4,i(),i(),i()]);return be(e,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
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
    }`)}const Ce=4801,Je=92,As=.048,Ls=10.6;class tr extends ye{constructor(e){const i=new Go(Array.from({length:145},(n,u)=>{const d=u/144,c=2.6-d*4.18*2*Math.PI,p=.16+2.84*(1-.95*d**1.15)**1.18;return new F(Math.cos(c)*p,-2.99+6.02*d,Math.sin(c)*p)}));i.arcLengthDivisions=1024;const s=Ce+Je+1,a=new Float32Array(s*3);i.getSpacedPoints(Ce-1).forEach((n,u)=>n.toArray(a,u*3));const r=new Float32Array(s*2);for(let n=0;n<Ce;n++)r[n*2+1]=n/(Ce-1);r[Ce*2]=2;for(let n=1;n<=Je;n++)r.set([1,n/Je],(Ce+n)*2);const o=new ue;o.setAttribute("position",new H(a,3).setUsage(bt)),o.setAttribute("style",new H(r,2)),super(o,new W({transparent:!0,depthWrite:!1,depthTest:!0,blending:ie,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:e?.89:1}},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        void main() {
          vec4 eye = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * eye;
          vHead = step(1.5, style.x);
          vTail = step(.5, style.x) - vHead;
          float depth = (eye.z - (modelViewMatrix * vec4(0., position.y, 0., 1.)).z)
            / max(.22, length(position.xz));
          float front = smoothstep(-.33, .55, depth);
          float rail = smoothstep(0., .018, style.y) * (1. - smoothstep(.985, 1., style.y))
            * mix(.11, .46, front);
          // At either end the entire moving highlight is dark before the wrap.
          float cycle = smoothstep(.004, .034, uTravel) * (1. - smoothstep(.947, .992, uTravel));
          float tail = (1. - style.y) * (1. - style.y)
            * smoothstep(0., .016, uTravel - style.y * ${As});
          float size = mix(2.15, mix(2.4, 6., 1. - style.y), vTail) + vHead * 13.5;
          gl_PointSize = max(1., uDpr * size * uFine * clamp(15. / -eye.z, .65, 1.5));
          vLight = uAlpha * (rail * (1. - vHead - vTail)
            + cycle * mix(.45, 1., front) * (vHead * 3.6 + vTail * tail * .77));
        }`,fragmentShader:`
        varying float vLight, vHead, vTail;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          float profile = exp(-d * mix(4.3, 12., vHead)) + vHead * .16 * exp(-d * 3.3);
          vec3 gold = mix(vec3(1., .86, .66), vec3(1., .76, .49), vTail * .33);
          vec3 color = mix(gold, vec3(1., .98, .88), vHead * exp(-d * 9.));
          gl_FragColor = vec4(color, vLight * profile * (1. - smoothstep(.48, 1., d)));
        }`})),this.frustumCulled=!1,this.curve=i,this.sample=new F}update(e,i){if(this.visible=i>.01,!this.visible)return;const s=e%Ls/Ls;this.material.uniforms.uTravel.value=s,this.material.uniforms.uAlpha.value=i;const a=this.geometry.attributes.position;for(let r=0;r<=Je;r++)this.curve.getPointAt(Math.max(0,s-r/Je*As),this.sample).toArray(a.array,(Ce+r)*3);a.clearUpdateRanges(),a.addUpdateRange(Ce*3,(Je+1)*3),a.needsUpdate=!0}}function ir(){const t=we(56,4,e=>[3.1+e()*2.4,e()*6.2832,e()*6-3.2,e()]);return be(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Js(t,e,i,s){const a=new ue;a.setAttribute("position",new H(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const r=new K(a,new W({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${t.toFixed(2)}, position.y * ${e.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return r.frustumCulled=!1,r}function sr(){const t=new at(15,15).rotateX(-Math.PI/2).translate(0,X-.004,0);return new K(t,new W({transparent:!0,depthWrite:!1,blending:ie,uniforms:{uAlpha:{value:0},uLow:{value:new F},uHigh:{value:new F}},vertexShader:`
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
      }`}))}function or(){const t=Js(3.4,3.7,{uAlpha:{value:0},uLow:{value:new F},uHigh:{value:new F}},`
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
    }`);return t.position.y=-.1,t}function ar(){return Js(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new F(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}const yi=new F(1,1,1),rr=new F(1,.82,.77),qt=2300,eo=3850,Ot=qt+eo+450,nr={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},wi=16.62,bi=Math.tan(Math.PI*35/360),{clamp:se,damp:Ge,euclideanModulo:lr,lerp:J,smoothstep:j}=Di;class to{constructor(e,i,s={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.phone=!!s.phone;const a=gs[s.materialPreset]??gs[da];if(this.renderer=new Co({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new Yt,this.environment=Ea(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new Oo(35,1,.1,75),this.field=new xa(this.renderer),this.fir=new ha(this.phone,this.field.uniforms),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new F(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new xt,this.world.add(this.display),this.air=Ra(),this.world.add(this.air),this.wakes=ja(),this.stars=Array.from({length:5},()=>ks("star",350)),this.topper=ks("heart"),this.swirl=Na(),this.streaks=Va(),this.burst=qa(),this.galaxy=Ya(),this.ribbons=er(),this.ribbons.material.depthTest=!0,this.track=new tr(this.phone),this.ornaments=new va(a,this.phone),this.boughs=Ua(),this.motifs=Ja(),this.streams=Pi(),this.rings=Ga(),this.firework=Wa(),this.flies=ir(),this.glow=or(),this.mirror=sr(),this.flare=ar(),this.gifts=Ne.map((o,n)=>new Pa(a,this.phone,o,n)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new Mt,this.orbitGoal=new Mt,this.cameraDistance=wi,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||(this.phone?24e3:14e4),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new F,this.dock=e.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(e),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=Xs(e,i),this.topperKind=e}setColors(e,i=!1){for(const[r,o]of[this.low,this.high].entries()){const n=Number.parseInt(e[r].slice(1),16);o.set((n>>16)/255,(n>>8&255)/255,(n&255)/255)}const s=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,a=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(const r of this.gifts)r.setPalette(s,a,this.high);i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){e==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=e,this.targetWeights.fromArray(nr[e])}setBackground(e){this.snow=+(e==="snow")}setFrontDesign(e){if(!!this.frontDesign!==e){this.frontDesign=e;for(const i of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(s=>s.longLight.material.uniforms)])i.uFrontDesign.value=Number(e);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height,this.camera.zoom=this.frontDesign?Math.min(1,this.camera.aspect*1.9/(16/9)):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign?wi:wi*Math.max(1,(this.phone?.65:.8)/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(e,i){if(this.state==="cloud"){this.spinVelocity=se(this.spinVelocity+e*16,-7,7);return}this.orbitGoal.x-=e*7.8,this.orbitGoal.y=se(this.orbitGoal.y+i*4.6,-.23,.35)}scaleBy(e){this.scaleTarget=se(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=se(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let s;for(const a of this.orbs)a.active&&Math.hypot(e-a.x,i-a.y)<=a.radius+11&&(!s||a.depth<s.depth)&&(s=a);return s?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();const e=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((n,u)=>n-u);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?ya:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):s<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(a!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden&&!this.settings.still)return;const i=e-this.previous,s=se(i/1e3,0,.05);this.previous=e;const a=this.reduced?12:(e-this.started)/1e3,r=this.showStart===void 0?1/0:e-this.showStart,o=this.reduced?2:se((r-qt)/eo*1.1,-.07,2);this.adapt(i,e);const n=this.burstAt===void 0?0:j(a-this.burstAt,0,4.2),u=this.showStart!==void 0,d=u?J(.95,1,n):1,c=u?J(J(-.32,.14,se(o,0,1)),0,n):0;this.orbit.x=Ge(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=Ge(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=Ge(this.sweep??0,c,3,s),this.gestureScale=Ge(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const p=this.phone&&!this.frontDesign?-.42:-.098,f=X*this.gestureScale-p,l=this.frameDistance*d*this.zoom;this.cameraDistance=Ge(this.cameraDistance,l,u?2.2:7,s);const v=Math.asin(se((f+.46)/this.cameraDistance,-.95,.95)),m=Math.asin(se(f/this.cameraDistance+.1,-.95,.95)),y=Math.max(v,m+this.orbit.y),M=Math.sin(y),g=Math.cos(y),w=this.orbit.x+this.sweep,A=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?Ma(Math.sin(w),Math.cos(w)):ka)*this.gestureScale,z=se(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),S=bi/this.camera.zoom;this.clearance=A*g+f*M+(A*M-f*g)/(S*z),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,this.clearance));const b=this.cameraDistance*g;this.camera.position.set(Math.sin(w)*b,p+M*this.cameraDistance,Math.cos(w)*b),this.camera.lookAt(0,p,0),this.camera.updateMatrixWorld();const L=this.reduced?1:1-Math.exp(-4.5*s);this.weights.lerp(this.targetWeights,L),this.turn=Ge(this.turn,a*.068+this.pointer*.33,3.1,s);const P=this.field.uniforms;P.uBuild.value=o,P.uTime.value=a,P.uTurn.value=this.turn,P.uWide.value=Math.max(1,this.camera.aspect/1.6),P.uRim.value=this.phone?.45:1,P.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1);const k=(.2+this.spinVelocity)*s;this.spin+=k,this.state!=="tree"?(this.giftTurn+=k,this.weights.x<.012&&(this.giftTurn=lr(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(w),this.carousel.cos=Math.cos(w),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*S*this.camera.aspect*(this.phone?.74:.76)),P.uLow.value.lerp(this.low,L),P.uHigh.value.lerp(this.high,L),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=Ge(this.air.material.uniforms.uSnow.value,this.snow,2,s);const E=j(this.weights.x,.38,.96)*j(o,.12,1.19);this.fir.update(E),P.uCanopyBlend.value=E,this.updateStars(a,o),this.updateEffects(a,o,E),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(a),this.onFrame?.(e,s,r)}updateStars(e,i){const s=i>-.046&&i<1.15,a=j(i,-.045,.03)*(1-j(i,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=i,this.wakes.material.uniforms.uTime.value=e,this.wakes.material.uniforms.uAlpha.value=a;for(const[n,u]of this.stars.entries()){const d=se(i-n*.034,0,1),c=i*Math.PI*6.5+n*Math.PI*.4+.6,p=(2.9*(1-d)**.84+.07)*(1-j(i,1.05,1.14)),f=j(i,-.045,.034);u.visible=s,u.position.set(J((n-2)*.32,Math.cos(c)*p,f),J(-.8,-3.42+6.56*d,f),Math.sin(c)*p*f),u.scale.setScalar(.25+(1-d)*.075),u.rotation.set(u.position.z*-.017,this.orbit.x,e*.6+n*2.1);const l=u.material.uniforms;l.opacity.value=a,l.time.value=e,l.flare.value=.83,l.tint.value.set(1,.85-n*.053,.49+n*.065)}const r=j(i,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.12;const o=this.topper.material.uniforms;o.time.value=e,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*this.weights.x*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(yi,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(rr,.78))}updateEffects(e,i,s){const a=this.weights.x,r=j(i,1,1.3)*a,o=se(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Ks*o*J(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*J(.33,1,this.snow)));const n=this.swirl.material.uniforms;n.uTime.value=e,n.uAlpha.value=j(i,.15,.9)*J(.22,1,this.snow),n.uFocus.value=this.cameraDistance;const u=this.streaks.material.uniforms;u.uTime.value=e,u.uAlpha.value=r,u.uLow.value.copy(this.field.uniforms.uLow.value),u.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const d=this.burst.material.uniforms,c=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=c>=0&&c<4.5,d.uTime.value=c,d.uClock.value=e,d.uOrigin.value.set(0,3.5,0);const p=this.field.uniforms.uLow.value,f=this.field.uniforms.uHigh.value,l=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&i>-.07&&i<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Zs*o)),l.uBuild.value=i,l.uTime.value=e;const v=this.ribbons.material.uniforms;v.uBuild.value=i,v.uTime.value=e;const m=this.cameraDistance*bi*this.camera.aspect/(this.gestureScale*this.camera.zoom);v.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,m*.89/2.75):1,v.uFine.value=this.phone?.86:1;const y=this.phone?J(.43,.57,j(this.count,24e3,105e3)):.74,M=j(i,1.1,1.19);M>0&&(this.trackStart??=e);const g=this.reduced||this.settings.still?2.2:e-(this.trackStart??e);v.uAlpha.value=j(i,.18,.92)*a*y*(1-M),this.ribbons.visible=v.uAlpha.value>.01,this.track.update(g,M*a*y),this.ornaments.update(e,this.carousel,this.weights,i,s);const w=this.boughs.material.uniforms;w.uTime.value=e,w.uSpin.value=this.turn,w.uAlpha.value=r*.15,this.boughs.visible=w.uAlpha.value>.01;const T=this.motifs.material.uniforms;T.uTime.value=e,T.uTint.value.copy(f).lerp(yi,.32),T.uAlpha.value=j(i,.38,1.18)*j(a,.38,.96)*(this.phone?.9:1),this.motifs.visible=T.uAlpha.value>.01,this.streams.visible=!1;const A=this.flies.material.uniforms;A.uTime.value=e,A.uAlpha.value=r*.34,l.uLow.value.copy(p),l.uHigh.value.copy(f);const z=this.glow.material.uniforms;z.uAlpha.value=j(i,.2,1.1)*a*(this.frontDesign?1.2:1),z.uLow.value.copy(p),z.uHigh.value.copy(f),this.glow.quaternion.copy(this.camera.quaternion);const S=this.mirror.material.uniforms;S.uAlpha.value=r*(this.frontDesign?1.2:1),S.uLow.value.copy(p),S.uHigh.value.copy(f),this.mirror.visible=r>.01;const b=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,b.uAge.value=c,b.uTime.value=e,b.uAlpha.value=a*(this.topperKind==="star"?.82:1),b.uSoft.value=this.topperKind==="star"?1:0,b.uTint.value.copy(f).lerp(yi,.3);for(const E of this.gifts)E.update(e,this.carousel,this.giftTurn,a,r,this.camera.position,this.gestureScale);const L=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(Ys*(this.phone?.48:.72+.28*o))),L.uTime.value=e,L.uAlpha.value=j(i,-.06,.57)*(.15+.85*a);const P=this.phone?0:j(this.camera.aspect,1.1,2.36);L.uReach.value=2.65*P,L.uGain.value=J(this.phone?.05:.14,.42,P),L.uTint.value.copy(p).lerp(f,this.phone?.81:.68),L.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),L.uGift.value=this.gifts[0].grounded.value;const k=(e+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&i>1.05&&a>.96&&k<1.85,this.firework.visible){const E=Math.floor((e+1.5)/11.7)%2?1:-1,{sin:$,cos:B}=this.carousel,D=E*(this.phone?2.75:5.2);this.firework.position.set(D*B-5.3*$,1.6+E*.55,-5.3*B-D*$),this.firework.material.uniforms.uTime.value=k,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(e){const i=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const f of this.orbs)f.active=!1,f.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(s,.001),r=this.height*this.camera.zoom/(2*bi),{spin:o,sin:n,cos:u,radiusX:d,radiusZ:c}=this.carousel,p=Math.min(1,4/Math.sqrt(i));for(let f=0;f<i;f++){const l=this.orbs[f],v=f*2.39996,[m,y]=_a((f+.53)/i),M=o+f*Math.PI*2/i+.38,g=Math.sin(M),w=Math.cos(M),T=g*d,A=w*c,z=(f%3-1)*.5+Math.sin(e*.7+v)*.13,S=J(A*u-T*n,1.5+Math.cos(v+e*.42)*.33,a),b=J(T*u+A*n,m*.91,a),L=J(z,y*.9+.13,a);this.photoPosition.set(b*s,L*s,S).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const P=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const k=se(r*.48*this.gestureScale/P*p,13,this.phone?46:76);l.x=(this.photoPosition.x*.5+.5)*this.width,l.y=(-this.photoPosition.y*.5+.5)*this.height,l.radius=k,l.depth=this.photoPosition.z,l.active=s>.62&&this.state!=="tree";const E=k/45*(.28+s*.72),$=j(s,.14,.72)*J(.58+.42*j(w,-1,.78),1,a),B=g*-25*(1-a);l.button.style.transform=`translate3d(${l.x-45}px,${l.y-45}px,0) perspective(450px) rotateY(${B}deg) scale(${E})`,l.button.style.opacity=$.toFixed(3),l.button.style.zIndex=Math.round((1-l.depth)*1e4)}}}async function cr(t){const e=document.createElement("canvas"),i=new to({clientWidth:720,clientHeight:760},e,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return i.setColors(t.colors,!0),i.setTopper(t.topper,t.shape),i.setBackground(t.background),i.frame(i.started+1e3),await new Promise(s=>e.toBlob(s,"image/png"))}finally{i.environment.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss()}}const ur="http://www.w3.org/2000/svg",io=/[，。！？；、：,.!?;:—…]/u,q=/\p{Script=Han}/u,hr=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),dr=new Intl.Segmenter("zh",{granularity:"word"}),Fe=t=>Array.from(hr.segment(t),({segment:e})=>e),me=document.createElement("canvas").getContext("2d"),rt='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Ii=.3,vt=/^[，。、！？；：…）》」』】,.!?;:]+$/u,pr=/^[（《「『【]+$/u,so=/\p{Script=Latin}/u,We=document.createElement("canvas");We.width=256;We.height=256;const Pe=We.getContext("2d",{willReadFrequently:!0}),Ut=new Map;let zs=-1;function Ee(t,e){if(!t||!t.trim()||!Pe||e<=0)return null;const i=document.fonts?[...document.fonts].filter(g=>g.status==="loaded").length:0;i!==zs&&(Ut.clear(),zs=i);const s=Math.round(e),a=`${t}@${s}`;if(Ut.has(a))return Ut.get(a);const r=Math.max(24,Math.ceil(s*.8)),o=Math.ceil(s*2.4+r*2),n=Math.ceil(s*2.8+r*2);We.width<o&&(We.width=o),We.height<n&&(We.height=n);const u=r,d=Math.ceil(r+s*1.55);Pe.clearRect(0,0,o,n),Pe.font=`${s}px ${rt}`,Pe.fillStyle="#fff",Pe.textBaseline="alphabetic",Pe.fillText(t,u,d);const c=Pe.measureText(t).width,p=Pe.getImageData(0,0,o,n).data;let f=o,l=-1,v=n,m=-1;for(let g=0;g<n;g++){const w=g*o*4;for(let T=0;T<o;T++)p[w+T*4+3]>20&&(T<f&&(f=T),T>l&&(l=T),g<v&&(v=g),g>m&&(m=g))}const y=e/s,M=l>=f?{width:c*y,left:(f-u)*y,right:(l-u)*y,top:(v-d)*y,bottom:(m-d)*y,center:((v+m)*.5-d)*y,height:(m-v)*y}:null;return Ut.set(a,M),M}const fr={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},mr={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function ae(t,e={},i){const s=document.createElementNS(ur,t);for(const[a,r]of Object.entries(e))s.setAttribute(a,r);return i!==void 0&&(s.textContent=i),s}function gr(t){const e=[];let i="";for(const{segment:s}of dr.segment(t))pr.test(s)?i+=s:vt.test(s)&&e.length?e[e.length-1]+=s:(e.push(i+s),i="");return i&&e.push(i),e}const vr=t=>t.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function xi(t,e,i,s,a,r=!1){me.font=`${i}px ${rt}`;const o=u=>{const d=Array.from(u),c=a?d.slice(0,-1).filter(p=>q.test(p)).length*i*Ii:0;return me.measureText(u).width+s*d.length-c},n=[];for(const u of t.split(`
`)){let d="";const c=p=>{for(const f of p){d&&o(d+f)>e&&f.trim()&&(n.push(d.trimEnd()),d="");for(const l of o(f)>e?Fe(f):[f])d&&o(d+l)>e&&(n.push(d.trimEnd()),d=""),(d||l.trim())&&(d+=l)}};if(!a)c(u.match(/\s+|\S+/gu)??[]);else for(const p of vr(u))if(o(d+p)<=e)d+=p;else if(o(p)<=e)n.push(d.trimEnd()),d=p;else if(r)c(gr(p));else{d.trim()&&n.push(d.trimEnd());const f=oo(p,e,i,s,a,!0);n.push(...f.slice(0,-1)),d=f.at(-1)??""}n.push(d.trimEnd())}return n}function oo(t,e,i,s,a,r=!1){const o=xi(t,e,i,s,a,r),n=o.at(-1)??"",u=Fe(n).length<=3||n.length<(o[0]?.length??0)*.4;if(o.length<2||!u)return o;let d=e*.45,c=e;for(let p=0;p<14;p++){const f=(d+c)/2;xi(t,f,i,s,a,r).length>o.length?d=f:c=f}return xi(t,c,i,s,a,r)}const yr=(t,e,i,s,a)=>t.split(`
`).flatMap(r=>oo(r,e,i,s,a));function wr(t,e){const i=Fe(t.trimStart())[0];return i?(me.font=`${e}px ${rt}`,me.measureText(i).actualBoundingBoxLeft):0}function br(t,e){let i=!1;return Fe(t).flatMap(s=>{const a=i?-e*Ii:0;return i=q.test(s),[a,...Array(s.length-1).fill(0)]}).join(" ")}function ao(t,e,i,s){t.textContent="";const a=Fe(e).map((g,w,T)=>{const A=w>0?T[w-1]:"";return g===","&&q.test(A)?"，":g}),r=a.some(g=>so.test(g)),o=r?Ee("ear",i)??Ee("ar",i)??Ee("a",i):null,n=Ee("柯",s),u=r&&o?o.bottom:n?.bottom??-s*.03,d=[];let c=0;const p=(g,w)=>q.test(g)?s:w>=0&&q.test(a[w])&&vt.test(g)?g==="，"?s*1.48:s*1.15:i,f=(g,w)=>{if(g<0||w>=a.length)return 0;const T=a[g],A=a[w];if(!T||!A||!T.trim()||!A.trim())return 0;const z=q.test(T),S=q.test(A),b=p(T,g-1),L=p(A,g),P=Ee(T,b),k=Ee(A,L);me.font=`${i}px ${rt}`;const E=me.measureText(" ").width,$=P?P.right-P.width:0,B=k?k.left:0,D=E-$+B,Q=!z&&!S?i*.23:i*.2;return Math.max(0,Q-D)};let l=null;const v=()=>{l=null};let m=-1,y=!1,M=i;for(let g=0;g<a.length;g++){const w=a[g],T=/^\s+$/u.test(w),A=q.test(w),z=y&&vt.test(w);if(T){v();let S=g+1;for(;S<a.length&&/^\s+$/u.test(a[S]);)S++;const b=f(m,S),L={"font-size":i};b>.2&&(L.dx=b.toFixed(2)),c!==0&&(L.dy=(-c).toFixed(2),c=0),t.append(ae("tspan",L,w)),d.push(0),y=!1,M=i;continue}if(A||z){v();const S=z&&w==="，"?s*1.48:z?s*1.15:s,b=Ee(w,S);let L=0;b&&(A&&b.height<s*.26?L=u-s*.3-b.center:L=u-b.bottom,L=Math.max(-s*.2,Math.min(s*.34,L)));let P=0;if(m>=0&&(y||vt.test(a[m]))){const $=Ee(a[m],M);if($&&b){const B=$.width-$.right,D=vt.test(a[m]);P=(z?s*.06:D?s*.24:s*.1)-B-b.left}else P=-s*(z?.24:Ii)}else m>=0&&!/^\s+$/u.test(a[g-1])&&(P=s*.06);const k=L-c;c=L;const E={"font-size":S.toFixed(2),"letter-spacing":0};Math.abs(P)>.15&&(E.dx=P.toFixed(2)),Math.abs(k)>.15&&(E.dy=k.toFixed(2)),t.append(ae("tspan",E,w)),d.push(L),m=g,y=A,M=S;continue}if(!l){const S={"font-size":i};c!==0&&(S.dy=(-c).toFixed(2),c=0),l=ae("tspan",S,""),t.append(l)}l.textContent+=w,d.push(0),m=g,y=!1,M=i}return{glyphs:a,shifts:d}}function xr(t,e,i){t.replaceChildren();const s=(e??"").trim();if(!s)return;const a=q.test(s)&&so.test(s),r=q.test(s)&&!a,o=r?28:30,n=ae("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),u=ae("text",{x:0,y:0,"font-family":rt,"font-size":o,class:"ink-caption-text","xml:space":"preserve"});n.append(u),t.append(n);const d=r?o:Math.round(o*.94);ao(u,s,o,d);const c=u.getBBox(),p=Math.max(4,Math.ceil(o*.16)),f=Math.max(4,Math.ceil(o*.14)),l=Math.max(10,c.width+p*2),v=Math.max(10,c.height+f*2);n.setAttribute("viewBox",`${(c.x-p).toFixed(1)} ${(c.y-f).toFixed(1)} ${l.toFixed(1)} ${v.toFixed(1)}`);const m=i?Math.min(1,i/l):1;n.setAttribute("width",(l*m).toFixed(1)),n.setAttribute("height",(v*m).toFixed(1))}function Mr(t,e){const i=e?.[t];if(i)return i.map(r=>r.map(([o,n],u)=>`${u?"L":"M"}${(o/1024).toFixed(3)} ${((900-n)/1024).toFixed(3)}`).join(" "));const s=t.normalize("NFD")[0],a=mr[s]||fr[s?.toLowerCase()];return a?a.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const Cs=t=>io.test(t)?255:q.test(t)?155:/^\s+$/u.test(t)?32:71;let kr=0;class Sr{constructor(e){this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++kr,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;if(this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const s=ae("svg",{width:i,"aria-hidden":"true"}),a=ae("defs");s.append(a);const r=ae("g");s.append(r),this.container.append(s);const o=(c,p,f)=>{const l=p==="title",v=q.test(c)&&/\p{Script=Latin}/u.test(c),m=q.test(c)&&!v,y=rt,M=0;let g=Math.min(m?39:40,i*(m?.105:.14))+(p==="from"?2:0);if(l){me.font=`66px ${y}`;const S=me.measureText(c);g=66*Math.min(1,(i-22)/(Math.max(S.width,S.actualBoundingBoxRight)+66*M*c.length))}g*=f;const w=l?g*M:m?g*.02:0,T=Math.round(g*(l?1.24:m?1.32:1.25));let A=Math.min(39,i*.105)*f;if(p==="to"&&v){me.font=`${g}px ${y}`;const z=me.measureText(c.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,S=Fe(c).filter(L=>q.test(L)).length,b=z+S*A*.92+g*.6;if(b>i-16){const L=Math.max(.68,(i-16)/b);g*=L,A*=L}}return{title:l,family:y,size:g,height:T,spacing:w,chinese:m,mixed:v,hanSize:A,lines:l||p==="to"&&v?[c]:yr(c,i-16,g,w,m)}};let n=1;for(;n>.5;n*=.94){let c=8;for(const{text:p,role:f}of this.content){if(!p)continue;const{title:l,height:v,lines:m}=o(p,f,n);f==="from"&&(c+=11*n);for(const y of m)c+=y?v:v*.65;l&&(c+=7*n),f==="to"&&(c+=6*n)}if(c<=this.viewportHeight)break}let u=0,d=0;for(const{text:c,role:p}of this.content){if(!c)continue;const{title:f,family:l,size:v,height:m,spacing:y,chinese:M,mixed:g,hanSize:w,lines:T}=o(c,p,n);p==="from"&&(u+=11*n);for(const A of T){if(!A){u+=m*.65,d+=225;continue}const z=`ink-${this.id}-${this.lines.length}`,S=ae("mask",{id:z,x:0,y:u-5,width:i,height:m+15,maskUnits:"userSpaceOnUse"}),b=ae("rect",{x:0,y:u-5,width:0,height:m+15,fill:"white"}),L=ae("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});S.append(b,L),a.append(S);const P=u+v*.9,k=p==="to"||g,E=ae("text",{x:8+wr(A,g&&q.test(Fe(A)[0])?w:v),y:P,"font-family":l,"font-size":v,"letter-spacing":y,class:`ink-${p}`,mask:`url(#${z})`,"xml:space":"preserve"},A);let $;k?{shifts:$}=ao(E,A,v,g?w:v):M&&E.setAttribute("dx",br(A,v)),r.append(E);const B=[];let D=0;const Q=Fe(A);for(let G=0;G<Q.length;G++){const U=Q[G],re=E.getNumberOfChars(),lt=E.getStartPositionOfChar(Math.min(D,re-1))?.x??8,Lt=E.getEndPositionOfChar(Math.min(D+U.length-1,re-1))?.x??lt+v*.55,zt=g&&q.test(U)?w:v;B.push({glyph:U,offset:D,start:lt,end:Lt,size:zt,shift:$?$[G]??0:0,from:d,duration:Cs(U)}),d+=Cs(U),D+=U.length}this.lines.push({label:E,completed:b,animated:L,letters:B,y:u,size:v,baseline:P,height:m,end:d,visible:-1}),u+=m,d+=140}f&&(u+=7*n),p==="to"&&(u+=6*n)}s.setAttribute("height",Math.max(18,u+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=d,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const s=q.test(i.glyph),a=Math.max(3,i.end-i.start),r=i.size??e.size,o=i.start-(s?0:r*.1),n=a+(s?0:r*.24),u=e.baseline+(i.shift??0)-r*(s?.88:.74),d=r*(s?1:.8);this.strokeBox={x:o,top:u,width:n,height:d};let c=Mr(i.glyph,this.medians);io.test(i.glyph)&&(c=["M.27 .71Q.68 .68 .64 .94"]);for(const p of c){const f=ae("path",{d:p,transform:`translate(${o} ${u}) scale(${n} ${d})`,"stroke-width":s?.22:.31,visibility:"hidden"});e.animated.append(f);const l=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${l} ${l+.02}`),this.paths.push({path:f,length:l}),this.length+=l}}setElapsed(e){this.elapsed=e;let i;for(const l of this.lines){if(e>=l.end){l.visible!==l.letters.length&&(l.completed.setAttribute("width",this.width),l.animated.replaceChildren(),l.visible=l.letters.length);continue}const v=l.letters.findIndex(M=>e<M.from+M.duration),m=l.letters[v];if(!m)continue;const y=e>=m.from?v:-1;y!==l.visible&&(l.completed.setAttribute("width",y>0?m.start+l.size*.035:0),l.animated.replaceChildren(),l.visible=y),y>=0&&!i&&(i={line:l,letter:m})}if(!i)return;const{line:s,letter:a}=i;this.current!==a&&this.prepareGlyph(s,a);let r=this.length*Math.min(1,(e-a.from)/a.duration*1.08),o;for(const{path:l,length:v}of this.paths)l.setAttribute("visibility",r>.001?"visible":"hidden"),l.setAttribute("stroke-dashoffset",Math.max(0,v-r)),r>0&&(o={path:l,distance:Math.min(v,r)}),r-=v;if(!o)return;const n=o.path.getPointAtLength(o.distance),{x:u,top:d,width:c,height:p}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:u+n.x*c,y:d+n.y*p};const f=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function Tr(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function Yr(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const Ar={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function Y(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ar[t]}</svg>`}const Ps=780,Lr=2200,ro={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function Mi(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function oe(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${Y(e)}</button>`}function zr(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${Y("sparkle")}<span>Everlight</span></div>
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
          ${oe("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Y("sparkle")}
              <select id="gift-palette" data-label="color">${Mi([...Object.keys(ot),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Y("moon")}
              <select id="gift-background" data-label="background">${Mi([...Object.keys($i),"custom"])}</select>
            </label>
            <label data-label="music">${Y("volume")}
              <select id="gift-track" data-label="music">${Mi([...Object.keys(Ri),"custom"])}</select>
            </label>
            <label data-label="ink">${Y("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Ue).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${Y("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(ro).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${oe("dock-toggle","sliders","settings")}
            ${oe("play-audio","play","play")}
            ${oe("gesture-toggle","hand","camera")}
            ${oe("meteor-toggle","meteor","meteor")}
            ${oe("letter-toggle","email","edition")}
            ${oe("shape-heart","heart","heart")}
            ${oe("shape-burst","burst","burst")}
            ${oe("view-reset","refresh","reset")}
            ${oe("replay-show","replay","replay")}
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
        ${oe("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${oe("memory-next","right","next")}
        ${oe("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function Cr(t,e,i,s={}){const a=!!s.creator,r=matchMedia("(pointer: coarse) and (max-width: 900px)").matches;t.classList.add("everlight"),t.dataset.device=r&&!a?"phone":"desktop",r&&(t.dataset.card="hidden"),t.dataset.view=a?"studio":"gift",t.dataset.phase=a?"complete":"credit",t.innerHTML=zr(a);const o=h=>t.querySelector(`#${h}`),n=o("gift-stage"),u=matchMedia("(hover: hover)"),d=t.querySelector(".gift-backdrop"),c=new Sr(o("gift-letter")),p=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,f=o("memory-dialog"),l=o("gesture-dialog");i.offline&&location.protocol==="file:"&&(l.querySelector('[data-text="cameraFile"]').hidden=!1,l.querySelector('[data-text="cameraNote"]').hidden=!0,l.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(r&&!a||s.hosted)&&(o("gesture-toggle").hidden=!0);const v=o("gift-orbs"),m=o("gift-audio"),y=o("dock-settings"),M=o("swipe-hint"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,w=o("meteor-toggle"),T=t.querySelector(".shooting-star");let A=!g,z,S,b=yt(e),L={...s.custom},P=s.medians,k,E,$,B,D="tree",Q=[],G=-1,U=null,re=0,lt=0,Lt=0,zt,Jt=0;const Le=h=>h==="topper"?b.language==="zh"?"树顶装饰":"Tree topper":jt(b.language,h),xe=()=>t.dataset.view!=="studio"&&!p&&b.palette==="rose"&&b.background==="night"&&b.topper==="star"&&b.colors.every((h,x)=>h.toLowerCase()===ot.rose[x]);function vo(){Jt=performance.now()+Lr,t.dataset.chrome="shown"}function yo(h){const x=xe();t.toggleAttribute("data-front-design",x),k&&k.setFrontDesign(x);const C=document.activeElement,I=!x||D!=="tree"||B!=="complete"||h<Jt||!y.hidden||f.open||l.open||t.dataset.card==="shown"||t.contains(C)&&C.matches(":focus-visible")||u.matches&&t.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";t.dataset.chrome!==I&&(t.dataset.chrome=I)}for(const h of["pointermove","pointerdown","keydown","focusin"])t.addEventListener(h,vo,{capture:!0,passive:!0});function ei(h,x){const C=Le(x);h.dataset.label=x,h.setAttribute("aria-label",C),h.closest(".dock-actions")?h.dataset.tooltip=C:h.tagName!=="LABEL"&&(h.title=C)}function Vi(){clearTimeout(z),S?.cancel()}function ct(){Vi(),w.setAttribute("aria-pressed",String(A)),!(!A||document.hidden)&&(z=setTimeout(()=>{ct();const h=14+Math.random()*42,x=Math.random()<.5?h:180-h,C=22+Math.random()*20,R=Math.cos(x*Math.PI/180)*C,I=Math.sin(x*Math.PI/180)*C,Z=x+180;T.style.left=`${8+Math.random()*84}%`,T.style.top=`${4+Math.random()*42}%`,T.style.width=`${70+Math.random()*150}px`,S=T.animate([{transform:`translate3d(0, 0, 0) rotate(${Z}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${R}vw, ${I}vw, 0) rotate(${Z}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}w.addEventListener("click",()=>{A=!A,ct()}),document.addEventListener("visibilitychange",ct),window.addEventListener("pagehide",Vi),window.addEventListener("pageshow",ct),ct();function qi(){document.documentElement.lang=b.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(x=>{x.textContent=Le(x.dataset.text)}),t.querySelectorAll("[data-label]").forEach(x=>ei(x,x.dataset.label));for(const x of v.children)x.setAttribute("aria-label",Rt(Number(x.dataset.index)));const h={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(const x of o("gift-ink").options)h[x.value]&&(x.textContent=Le(h[x.value]));r&&(o("credit-open").textContent=Le("tapGift"));for(const x of o("gift-topper").options)x.textContent=ro[x.value][b.language==="zh"?1:0];oi(),a||(document.title=b.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let ut;function Ct(){c.update(Ko(b),P),B==="awaiting-letter"?c.start():$===void 0&&c.finish()}async function ti(h){const x=++re,C=await(h==="custom"?L.background:i.url($i[h]));x===re&&(t.dataset.background=h,C&&d.style.setProperty("--scenery",`url("${C}")`),k?.setBackground(h))}async function Pt(h,x=!1){const C=++Lt,R=await(h==="custom"?L.music:i.url(Ri[h]));if(!(C!==Lt||!R)){if(m.getAttribute("src")!==R&&(m.src=R),!x)return!1;try{return await m.play(),!0}catch(I){return I.name!=="NotAllowedError"&&qe("muteError"),!1}}}let ii;async function Et(){cancelAnimationFrame(ii),m.volume=0;const h=await Pt(b.track,!0),x=performance.now(),C=R=>{m.volume=Math.max(0,Math.min(1,(R-x)/2e3)),m.volume<1&&(ii=requestAnimationFrame(C))};return h?ii=requestAnimationFrame(C):m.volume=1,h}let si=!1,ht;async function Xi(){if(ht?.(),xe()){dt();const x=new AbortController;if(ht=()=>x.abort(),await Et()||x.signal.aborted)return;const C=R=>{R.target.closest?.("#play-audio")||["Tab","Shift","Control","Alt","Meta"].includes(R.key)||(x.abort(),Et())};for(const R of["pointerdown","keydown"])window.addEventListener(R,C,{capture:!0,signal:x.signal});return}if(await Et()||g){if(a&&t.dataset.view!=="preview")return;dt();return}if(a&&t.dataset.view!=="preview")return;dt(),si=!0,t.dataset.gate="waiting",o("credit-open").hidden=!1;const h=x=>{x.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(x.key)||(ht(),Et(),dt())};ht=()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",h,!0),si=!1,delete t.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",h,!0),window.addEventListener("keydown",h,!0)}function qe(h){const x=o("input-status");x.textContent=h?Le(h):"",x.hidden=!h}function oi(){const h=o("play-audio"),x=m.paused?"play":"pause";h.innerHTML=Y(x),h.toggleAttribute("data-playing",!m.paused),ei(h,x)}function wo(){t.style.setProperty("--ink",b.ink),o("gift-ink").value=Object.keys(Ue).find(h=>Ue[h]===b.ink)??"custom",o("gift-ink-color").value=b.ink}function ai(){wo(),o("gift-palette").value=b.palette,o("gift-low").value=b.colors[0],o("gift-high").value=b.colors[1],o("gift-colors").hidden=b.palette!=="custom";for(const[h,x,C]of[["gift-background","background",b.background],["gift-track","music",b.track],["gift-topper","shape",b.topper]]){const R=o(h);R.querySelector('option[value="custom"]').hidden=x==="shape"?!b.shape.length&&!L.shape?.length:!L[x],R.value=C}}let Yi=b.shape;const Ft=()=>L.shape?.length?L.shape:Yi;function $e(h){b=yt({...b,...h,shape:Ft()}),ai(),Qe(),s.onSettings?.(b)}function bo(){g||$!==void 0||B==="awaiting-letter"||(ut=void 0,c.start(),$=performance.now()-Ot-Ps,pe("writing"))}function Dt(h){const x=D==="cloud"&&h==="tree";D=h,x&&bo(),t.dataset.shape=h,k?.setState(h),v.inert=h==="tree",o("shape-heart").setAttribute("aria-pressed",String(h==="heart")),o("shape-burst").setAttribute("aria-pressed",String(h==="cloud"));const C=h==="cloud"?"gather":"burst";ei(o("shape-burst"),C),Qe(),_t(null)}function _t(h){U!==h&&(U?.classList.remove("targeted"),U=h,U?.classList.add("targeted"))}const ri=new $s(_t),ni=new oa({onPose(h){if(!l.open){if(f.open){h==="fist"&&f.close();return}h==="palm"&&D==="cloud"&&U?Bt(Number(U.dataset.index)):h==="palm"?ze("cloud"):h==="fist"?ze("tree"):h==="peace"&&ze("heart")}},onOrbit(h,x){k?.orbitBy(h,x)},onScale(h){k?.scaleBy(h)},onLost(){ri.reset(),_t(null)}});function xo(h){if(h==="ready"){t.dataset.camera="ready",o("gesture-status").textContent=Le("ready");return}Be(),qe(h)}function Be(){E?.stop(),E=void 0,t.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,ni.lose()}function Mo(){Be(),qe(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=Le("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",E=new Jo(o("gesture-video"),async()=>{const[h,x,C,R]=await Promise.all([i.url(i.offline?Qt.worker:qo),i.url(Qt.loader),i.url(Qt.wasm),i.url(Qt.model)]);return{worker:h,settings:{loader:x,wasm:C,model:R}}},xo,(h,x)=>ni.receive(h,x,D==="cloud",f.open)),E.start()}function ko(h,x){if(!E||!k)return;const C=ni.frame(h,x),R=o("gesture-cursor");if(R.hidden=!C||D!=="cloud"||f.open,R.hidden){ri.reset();return}const I=C.x*k.width,Z=C.y*k.height;R.style.transform=`translate(${I}px, ${Z}px)`;const ne=k.findOrb(I,Z);ri.update(ne??null,h)}function Qe(){M.hidden=xe()||t.dataset.device!=="phone"||t.dataset.card!=="hidden"||D!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(B);const h=o("letter-toggle");h.hidden=!xe(),h.setAttribute("aria-controls","gift-letter"),h.setAttribute("aria-expanded",String(t.dataset.card==="shown"))}function Xe(h){t.dataset.card=h?"shown":"hidden",h&&B==="awaiting-letter"&&($=performance.now()-Ot,pe("letter-in")),Qe()}function pe(h){B!==h&&(B=h,t.dataset.phase=h,o("show-credit").hidden=h!=="credit"&&h!=="dissolve",o("skip-show").hidden=h==="complete"||h==="awaiting-letter",xe()&&["letter-in","writing","complete"].includes(h)&&Xe(h!=="complete"),Qe(),h==="complete"&&(ut=void 0,c.finish(),o("letter-scroll").scrollTop=0))}function dt(){if(qe(),y.hidden||o("dock-toggle").click(),xe()&&Xe(!1),Dt("tree"),k?.resetView(),g){pt();return}$=performance.now(),k?.replay($),ut=void 0,c.start(),pe("credit")}function pt(){$=void 0,k?.skip(),pe("complete"),xe()&&(Jt=0)}function Ki(h){const x=Math.min(.05,(h-(zt??h))/1e3);if(zt=h,si&&$!==void 0&&($=h,k&&(k.showStart=h)),$!==void 0&&!document.hidden){const C=h-$;if(C<qt-200)pe("credit");else if(C<qt+100)pe("dissolve");else if(C<Ot)pe("climb");else if(r&&!xe()&&t.dataset.card==="hidden"&&!["letter-in","writing"].includes(B))$=void 0,pe("awaiting-letter");else if(C<Ot+Ps)pe("letter-in");else{pe("writing"),ut??=h;const R=h-ut;c.setElapsed(R),R>=(c.total??2e3)&&pt()}}yo(h),ko(h,x),requestAnimationFrame(Ki)}function ze(h){($!==void 0||B==="awaiting-letter")&&pt(),Dt(h)}const Rt=h=>`${Le("photo")} ${h+1}`;function $t(h){const x=o("memory-caption"),C=it(h||"");if(!C){x.hidden=!0,x.replaceChildren(),x.removeAttribute("aria-label");return}x.hidden=!1,x.setAttribute("aria-label",C);const R=Math.max(180,Math.min(window.innerWidth*.72,760)-48);xr(x,C,R)}function Bt(h){if(!Q[h])return;G=h;const x=Q[h],C=o("memory-image");C.src=x.url,C.alt=x.caption||Rt(h),o("memory-counter").value=`${h+1} / ${Q.length}`,o("memory-previous").hidden=o("memory-next").hidden=Q.length<2,f.open||f.showModal(),$t(x.caption)}async function Zi(h){const x=++lt,C=(await Promise.all(h.map(async(I,Z)=>{if(typeof I=="object"&&I){const Ze=I.url;return Ze?{url:Ze,caption:it(I.caption||"")}:null}const ne=await i.url(I);return ne?{url:ne,caption:it(b.captions?.[Z]||"")}:null}))).filter(Boolean);if(x!==lt)return;Q=C;const R=Q.map((I,Z)=>{const ne=document.createElement("button");ne.type="button",ne.className="memory-orb",ne.dataset.index=Z,ne.setAttribute("aria-label",I.caption?`${Rt(Z)}: ${I.caption}`:Rt(Z));const Ze=new Image;return Ze.src=I.url,Ze.alt="",ne.append(Ze),ne.addEventListener("click",()=>Bt(Z)),ne});v.replaceChildren(...R),k?.setOrbs(R),f.open&&Q[G]&&$t(Q[G].caption)}function So(h,x,C={}){const R=b,I=L;L={...L,...C},b=yt(h),b.shape.length&&(Yi=b.shape),R.language!==b.language&&qi(),(R.topper!==b.topper||b.topper==="custom"&&I.shape!==L.shape)&&k?.setTopper(b.topper,Ft()),k?.setColors(b.colors),ai(),Qe(),Ct(),(R.background!==b.background||I.background!==L.background)&&ti(b.background),(R.track!==b.track||I.music!==L.music)&&m.hasAttribute("src")&&Pt(b.track,!m.paused),x&&Zi(x)}o("gift-palette").addEventListener("change",h=>{const x=h.target.value,C=ot[x]??b.colors;$e({palette:x,colors:C}),k?.setColors(C)});for(const h of["gift-low","gift-high"])o(h).addEventListener("input",()=>{const x=[o("gift-low").value,o("gift-high").value];$e({colors:x,palette:"custom"}),k?.setColors(x)});o("gift-ink").addEventListener("change",h=>{Ue[h.target.value]?$e({ink:Ue[h.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",h=>$e({ink:h.target.value})),o("gift-background").addEventListener("change",h=>{$e({background:h.target.value}),ti(b.background)}),o("gift-track").addEventListener("change",h=>{$e({track:h.target.value}),Pt(b.track,!m.paused)}),o("gift-topper").addEventListener("change",h=>{$e({topper:h.target.value}),k?.setTopper(b.topper,Ft())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{y.hidden=!y.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!y.hidden))}),o("play-audio").addEventListener("click",()=>{qe(),m.paused?Pt(b.track,!0):m.pause()}),m.addEventListener("play",oi),m.addEventListener("pause",oi),m.addEventListener("error",()=>qe("muteError")),o("skip-show").addEventListener("click",pt),o("letter-toggle").addEventListener("click",()=>Xe(t.dataset.card!=="shown")),t.addEventListener("keydown",h=>{h.key==="Escape"&&xe()&&!f.open&&!l.open&&t.dataset.card==="shown"&&(Xe(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",dt),o("shape-heart").addEventListener("click",()=>ze(D==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>ze(D==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>k?.resetView()),o("gesture-toggle").addEventListener("click",()=>E?Be():l.showModal()),o("start-camera").addEventListener("click",()=>{l.close(),Mo()}),o("stop-camera").addEventListener("click",Be),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>l.close()),o("memory-close").addEventListener("click",()=>f.close()),o("memory-previous").addEventListener("click",()=>Bt((G+Q.length-1)%Q.length)),o("memory-next").addEventListener("click",()=>Bt((G+1)%Q.length)),f.addEventListener("click",h=>{h.target===f&&f.close()}),f.addEventListener("keydown",h=>{h.key==="ArrowLeft"&&o("memory-previous").click(),h.key==="ArrowRight"&&o("memory-next").click()}),f.addEventListener("close",()=>_t(null)),window.addEventListener("resize",()=>{f.open&&Q[G]&&$t(Q[G].caption)});const Ye=o("gift-world"),Me=new Map;let ft,Ke,Ji=-1/0;const es=()=>{const[h,x]=[...Me.values()];return Math.hypot(h.x-x.x,h.y-x.y)};Ye.addEventListener("pointerdown",h=>{E||h.button!==0||(Ye.setPointerCapture(h.pointerId),Me.set(h.pointerId,{x:h.clientX,y:h.clientY,x0:h.clientX,y0:h.clientY,t0:h.timeStamp}),ft=Me.size===2?es():void 0)}),Ye.addEventListener("pointermove",h=>{if(!k||E)return;const x=Me.get(h.pointerId);if(!x){k.pointer=(h.offsetX/n.clientWidth-.5)*2;return}const[C,R]=[h.clientX-x.x,h.clientY-x.y];if(x.x=h.clientX,x.y=h.clientY,Me.size===2&&ft){const I=es();k.zoomBy(-Math.log(I/ft)/85e-5),ft=I}else Me.size===1&&(r?Math.abs(x.x-x.x0)>Math.abs(x.y-x.y0)&&k.orbitBy(C/n.clientWidth,0):k.orbitBy(C/n.clientWidth,R/n.clientHeight))});const To=h=>{const x=Me.get(h.pointerId);if(!x||(Me.delete(h.pointerId),ft=void 0,h.type!=="pointerup"||h.pointerType!=="touch"||Me.size))return;const C=Math.hypot(h.clientX-x.x0,h.clientY-x.y0);h.timeStamp-x.t0<280&&C<14&&(Ke&&h.timeStamp-Ke.t<340&&Math.hypot(h.clientX-Ke.x,h.clientY-Ke.y)<40?(Ke=void 0,Ji=h.timeStamp,ze(D==="cloud"?"tree":"cloud")):Ke={t:h.timeStamp,x:h.clientX,y:h.clientY})};for(const h of["pointerup","pointercancel","lostpointercapture"])Ye.addEventListener(h,To);if(r){let h;M.addEventListener("click",()=>Xe(!0)),t.addEventListener("touchstart",x=>{h=x.touches.length===1?{x:x.touches[0].clientX,y:x.touches[0].clientY,t:x.timeStamp}:void 0},{passive:!0}),t.addEventListener("touchend",x=>{const C=x.changedTouches[0];if(!h||!C||x.touches.length)return;const R=C.clientX-h.x,I=C.clientY-h.y,Z=x.timeStamp-h.t>900;h=void 0,t.dataset.view!=="studio"&&(Z||Math.abs(I)<56||Math.abs(I)<Math.abs(R)*1.6||["credit","dissolve","climb"].includes(B)||f.open||Xe(I<0))},{passive:!0})}n.addEventListener("wheel",h=>{!k||h.ctrlKey||h.target.closest(".gift-dock")||(h.preventDefault(),k.zoomBy(h.deltaY*(h.deltaMode?18:1)))},{passive:!1}),n.addEventListener("dblclick",h=>{h.timeStamp-Ji<800||!E&&!h.target.closest("button, .gift-dock")&&ze(D==="cloud"?"tree":"cloud")}),Ye.addEventListener("contextmenu",h=>{E||(h.preventDefault(),ze(D==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Be);function ts(h){t.dataset.view=h?"preview":"studio",r&&(t.dataset.device=h?"phone":"desktop",h&&(t.dataset.card="hidden",E&&Be()),o("gesture-toggle").hidden=h||!!s.hosted,Qe()),o("leave-preview").hidden=!h,Qe(),h?Xi():(ht?.(),pt(),Be(),Dt("tree"),m.pause())}o("leave-preview")?.addEventListener("click",()=>ts(!1)),qi(),ai(),Ct(),Dt("tree"),ti(b.background),Zi(b.photos),a||Xi();const Ao=Xo(i).then(()=>{Ct(),f.open&&Q[G]&&$t(Q[G].caption)});return requestAnimationFrame(Ki),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{k=new to(n,Ye,{...s.performance,phone:r,materialPreset:p}),k.setTopper(b.topper,Ft()),k.setColors(b.colors,!0),k.setBackground(b.background),k.setState(D),k.setOrbs([...v.children]),$!==void 0&&k.replay($),s.profile&&s.profile(k)}catch(h){console.warn(h),o("stage-error").hidden=!1}})),{preview:ts,setData:So,setMedians(h){P=h,Ct()},fontsReady:Ao,get data(){return b}}}const Pr="everlight-card",no="photos",St="media";let ki;function Er(){return ki??=new Promise((t,e)=>{const i=indexedDB.open(Pr,2);i.onupgradeneeded=s=>{s.oldVersion<1&&i.result.createObjectStore(no,{keyPath:"id"}),s.oldVersion<2&&i.result.createObjectStore(St)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw ki=null,t}),ki}async function _e(t,e,i=no){const s=await Er();return new Promise((a,r)=>{const o=s.transaction(i,t),n=e(o.objectStore(i));o.oncomplete=()=>a(n?.result),o.onabort=()=>r(o.error)})}function Fr(){return _e("readonly",t=>t.getAll())}function Hi(t){return _e("readwrite",e=>t.forEach(i=>e.put(i)))}function Dr(t){return _e("readwrite",e=>e.delete(t))}function _r(){return _e("readwrite",t=>t.clear())}function Rr(){return _e("readonly",t=>t.get("background"),St)}function $r(t){return _e("readwrite",e=>e.put(t,"background"),St)}function Br(){return _e("readonly",t=>t.get("music"),St)}function Qr(t){return _e("readwrite",e=>e.put(t,"music"),St)}async function lo(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),s=Math.min(1,e/Math.max(i.width,i.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i.width*s)),a.height=Math.max(1,Math.round(i.height*s)),a.getContext("2d").drawImage(i,0,0,a.width,a.height),i.close();const r=await new Promise(o=>a.toBlob(o,"image/webp",.87));if(!r)throw new Error("Photo encoding failed");return r}async function Ir(t,e){const i=await lo(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),a=>a.toString(16)).join("-"),name:t.name,order:e,blob:i,caption:""}}const Hr=document.getElementById("app"),co="everlight-letter",Gr=new URL("/everlight/",document.baseURI),Gi={url:t=>new URL(t,Gr).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},Or={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"],captionPlaceholder:["Add a note (optional)","写一句配文（可选）"],captionLabel:["Photo caption","照片配文"]};function Ur(){try{return JSON.parse(localStorage.getItem(co))??{}}catch{return{}}}let De=Ur(),de=De.language==="zh"?"zh":"en",O=yt({...De,colors:De.colors??ot.rose,background:De.background||"night"}),Ae=[],N={shape:O.shape},Oi=!1,te=!1,ge=!1,V="",uo,Si;const Ve=t=>Or[t]?.[de==="zh"?1:0]??"",Tt=Cr(Hr,O,Gi,{creator:!0,onSettings(t){O=t,ji(),ho()},...jr()});function jr(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const Es=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,Ti=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${Y(e)}<span data-studio="${i}"></span></button>`,Zt=document.getElementById("studio-slot");Zt.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${Es("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${Es("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(Ue).map(([t,e])=>`<button type="button" class="ink-swatch" data-ink="${e}" style="--swatch:${e}"><span data-studio="${t}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${Y(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${Ti("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${Ti("add-background","moon","background")}
        ${Ti("add-music","volume","music")}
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
  </form>`;const _=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])_(t).value=typeof De[e]=="string"?De[e]:"";let At=Kt.templates.find(({id:t,[de]:e})=>t===De.template&&e===_("message").value)?.id;function Ui(){return yt({...O,language:de,to:_("recipient").value,message:_("message").value,signature:_("signature").value,shape:N.shape})}function ho(){try{const t=Ui();localStorage.setItem(co,JSON.stringify({language:de,to:_("recipient").value,message:_("message").value,signature:_("signature").value,template:At,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track,ink:t.ink}))}catch{}}function ve(){_("export-gift").disabled=!Oi||te||ge,_("studio-preview").disabled=te||ge,_("studio-status").hidden=!V&&!ge,_("studio-status").textContent=Ve(ge?"working":V),_("add-background").classList.toggle("attached",!!N.backgroundBlob),_("add-music").classList.toggle("attached",!!N.musicBlob)}function Wr(){Zt.querySelectorAll("[data-ink]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.ink===O.ink))),_("studio-ink").value=O.ink}function ji(){Wr(),Zt.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===O.topper))})}function po(){Zt.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=Ve(e.dataset.studio)});const t=_("blessing-template");t.setAttribute("aria-label",Ve("template")),t.replaceChildren(new Option(Ve("template"),""),...Kt.templates.map(e=>new Option(e.label[de],e.id))),t.value=At||"",_("studio-language").textContent=de==="zh"?"English":"中文",document.title=de==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",fo(),ve(),ji()}function Re(t=!1){O=Ui(),ho(),Tt.setData(O,t?Ae:void 0,{background:N.background,music:N.music,shape:N.shape}),ji()}let Fs;function Nr(t){clearTimeout(Fs),Fs=setTimeout(()=>{const{url:e,...i}=t;Hi([i]).catch(()=>{V="storage",ve()})},220)}function fo(){const t=_("studio-photos"),e=Ae.map((i,s)=>{const a=document.createElement("div");a.className="studio-photo-row";const r=document.createElement("div");r.className="studio-photo-thumb";const o=new Image;o.src=i.url,o.alt="";const n=document.createElement("button");n.type="button",n.dataset.removePhoto=i.id,n.innerHTML=Y("close"),n.setAttribute("aria-label",`${Ve("remove")} ${s+1}`),r.append(o,n);const u=document.createElement("div");u.className="studio-caption-box";const d=document.createElement("input");d.type="text",d.className="studio-caption-input",d.maxLength=Wt,d.placeholder=Ve("captionPlaceholder"),d.setAttribute("aria-label",`${Ve("captionLabel")} ${s+1}`),d.value=Li(i.caption||"");const c=document.createElement("span");return c.className="studio-caption-count",c.textContent=`${Array.from(d.value).length}/${Wt}`,d.addEventListener("input",()=>{const p=Li(d.value);d.value!==p&&(d.value=p),i.caption=it(p),c.textContent=`${Array.from(p).length}/${Wt}`,Nr(i),Tt.setData(O,Ae,{background:N.background,music:N.music,shape:N.shape})}),d.addEventListener("blur",()=>{const{url:p,...f}=i;Hi([f]).catch(()=>{V="storage",ve()})}),u.append(d,c),a.append(r,u),a});t.replaceChildren(...e),_("clear-photos").hidden=!Ae.length}function Wi(){return Si??=Gi.blob(Vo).then(Tr).then(t=>(uo=t,Tt.setMedians(t),t)).catch(t=>{throw Si=void 0,t}),Si}function Xt(t,e){N[t]&&URL.revokeObjectURL(N[t]),N[t]=e?URL.createObjectURL(e):void 0,N[`${t}Blob`]=e}function nt(){Re(!0),fo(),ve()}const Ni=Promise.allSettled([Fr(),Rr(),Br()]).then(([t,e,i])=>{if(t.status==="fulfilled"?Ae=t.value.sort((s,a)=>s.order-a.order).map(s=>({...s,caption:it(s.caption||""),url:URL.createObjectURL(s.blob)})):V="storage",e.status==="fulfilled"&&e.value){if(Xt("background",e.value),O.background==="night"&&!De.background)try{localStorage.getItem("everlight-background")==="custom"&&(O.background="custom")}catch{}}else O.background==="custom"&&(O.background="night");i.status==="fulfilled"&&i.value?.blob?(Xt("music",i.value.blob),N.musicExtension=i.value.extension):O.track==="custom"&&(O.track="track1"),Oi=!0,nt()});async function mo(t){if(!(!t.length||te||ge)){te=!0,V="",ve();try{await Ni;const e=[];for(const[i,s]of Array.from(t).entries())try{e.push(await Ir(s,Date.now()+i))}catch{V="badImage"}try{await Hi(e)}catch{V="storage"}Ae.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{te=!1,nt()}}}async function go(t){if(!(te||ge)){te=!0,ve();try{await Ni,t?await Dr(t):await _r(),Ae=Ae.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{V="storage"}finally{te=!1,nt()}}}for(const t of["recipient","message","signature"])_(t).addEventListener("input",()=>{t==="message"&&(At=void 0,_("blessing-template").value=""),Re()});_("studio-language").addEventListener("click",()=>{de=de==="en"?"zh":"en";const t=Kt.templates.find(({id:e})=>e===At);t&&(_("message").value=t[de]),po(),nt()});_("blessing-template").addEventListener("change",t=>{const e=Kt.templates.find(({id:i})=>i===t.target.value);e&&(At=e.id,_("message").value=e[de],Re())});_("studio-inks").addEventListener("click",t=>{const e=t.target.closest("[data-ink]")?.dataset.ink;e&&(O.ink=e,Re())});_("studio-ink").addEventListener("input",t=>{O.ink=t.target.value,Re()});_("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?_("shape-file").click():(O.topper=e,Re()))});_("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){te=!0,ve();try{N.shape=await Ba(e),O.topper="custom",V=""}catch{V="badShape"}finally{te=!1,nt()}}});_("add-photos").addEventListener("click",()=>_("photo-input").click());_("photo-input").addEventListener("change",t=>{mo(Array.from(t.target.files)),t.target.value=""});_("add-photos").addEventListener("dragover",t=>t.preventDefault());_("add-photos").addEventListener("drop",t=>{t.preventDefault(),mo(t.dataTransfer.files)});_("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&go(e.dataset.removePhoto)});_("clear-photos").addEventListener("click",()=>go());for(const t of["background","music"])_(`add-${t}`).addEventListener("click",()=>_(`custom-${t}`).click()),_(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||te||ge)){te=!0,ve(),V="";try{if(await Ni,t==="background"){const s=await lo(i,1920);Xt(t,s),O.background="custom",await $r(s).catch(()=>{V="storage"})}else{const{audioExtension:s}=await _i(async()=>{const{audioExtension:r}=await import("./export-folder-CvnjapC4.js");return{audioExtension:r}},__vite__mapDeps([0,1,2])),a=s(i);if(!a)throw new Error("Unsupported audio");Xt(t,i),N.musicExtension=a,O.track="custom",await Qr({blob:i,extension:a}).catch(()=>{V="storage"})}}catch{V=t==="music"?"badAudio":"badImage"}finally{te=!1,nt()}}});_("studio-preview").addEventListener("click",()=>{Re(),Wi().catch(()=>{}),Tt.preview(!0)});_("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!(te||ge||!Oi)){V="",ge=!0,ve();try{const e=Ui(),i=[...Ae],s={background:e.background==="custom"?N.backgroundBlob:void 0,music:e.track==="custom"?N.musicBlob:void 0,musicExtension:N.musicExtension},[{exportFolder:a},r,o]=await Promise.all([_i(()=>import("./export-folder-CvnjapC4.js"),__vite__mapDeps([0,1,2])),Wi(),cr(e).catch(n=>{console.warn("Could not capture poster artwork.",n)})]);await a(e,i,s,r,Gi,o),V="done"}catch(e){console.error(e),V="exportError"}finally{ge=!1,ve()}}});po();Re();uo||Wi().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&Tt.preview(!0);export{Yo as a,Xr as b,it as c,$i as d,No as f,yt as g,Ko as l,Yr as s,Ri as t,Qt as v};
