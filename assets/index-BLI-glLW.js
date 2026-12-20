const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-Ds1KZgsh.js","assets/three-renderer-B2c-wEAf.js","assets/three-core-BqdREPAX.js"])))=>i.map(i=>d[i]);
import{W as as}from"./three-renderer-B2c-wEAf.js";import{cg as Ue,i as oe,av as F,ch as ri,au as Y,ci as Ct,aJ as Si,cj as rs,V as C,ck as Bt,o as Le,cl as ns,bE as pe,c1 as Ti,d as ls,ay as cs,m as Pe,ah as ni,H as us,bL as $e,a as hs,D as Ai,cm as ds,P as ps,cn as fs}from"./three-core-BqdREPAX.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function i(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(a){if(a.ep)return;a.ep=!0;const r=i(a);fetch(a.href,r)}})();const ms="modulepreload",gs=function(t){return"/everlight/"+t},li={},_t=function(e,i,s){let a=Promise.resolve();if(i&&i.length>0){let d=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");a=d(i.map(h=>{if(h=gs(h),h in li)return;li[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":ms,u||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((c,v)=>{p.addEventListener("load",c),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return a.then(o=>{for(const l of o||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})},vs=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],ot={templates:vs},ys={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},ws="fonts/hanzi-medians.bin",Ye={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},bs="vision/hand-worker.mjs",jo=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function xs(t){return Promise.allSettled(Object.entries(ys).map(async([e,i])=>{const s=await t.url(i);if(!s)return;const a=new FontFace(e,`url("${s}")`);document.fonts.add(await a.load())}))}const $t={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},qe={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},be={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},Ft={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Ms={subtitle:["Gift studio","贺卡工作室"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],edition:["A Christmas letter","一封圣诞来信"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function Ke(t,e){return Ms[e]?.[t==="zh"?1:0]??""}function ks(t){const e=t.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:t.to?e==="zh"?`亲爱的${t.to}：`:`Dear ${t.to},`:Ke(e,"dedication")},{role:"message",text:t.message||Ke(e,"blessing")},{role:"from",text:t.signature||Ke(e,"signature")}]}const wt=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",bt=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),Ss=["star","heart","snowflake","custom"];function Fe(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(a=>Array.isArray(a)&&a.length===2&&a.every(r=>Number.isFinite(r)&&Math.abs(r)<=1)):[],i=Ss.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"heart",s=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(a=>/^#[0-9a-f]{6}$/i.test(a))?[...t.colors]:qe.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:wt(t.to,64),message:wt(t.message,600),signature:wt(t.signature,64),topper:i,shape:e,colors:s,palette:bt(qe,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:bt(Ft,t.background)||t.background==="custom"?t.background:"night",track:bt($t,t.track)||t.track==="custom"?t.track:"track1",ink:typeof t.ink=="string"&&/^#[0-9a-f]{6}$/i.test(t.ink)?t.ink.toLowerCase():be.gold,photos:Array.isArray(t.photos)?t.photos.filter(a=>/^photo-\d+$/u.test(a)):[]}}function ci(t){t?.getTracks().forEach(e=>e.stop())}class Ts{constructor(e,i,s,a){this.video=e,this.resolveSource=i,this.onState=s,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const s=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return ci(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:i})=>{this.worker!==e||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await _t(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const i=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(e,i)}queueFrame(){const e=i=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=s&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,e);this.deliver(s,e)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,e))}async sendFrame(e,i){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:s,time:i},[s]),s=void 0}catch{this.worker===e&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),ci(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const As=300,se=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function ui(t,e,i){const s=e.x-t.x,a=e.y-t.y,r=(e.z??0)-(t.z??0),o=i.x-e.x,l=i.y-e.y,d=(i.z??0)-(e.z??0),h=Math.hypot(s,a,r)*Math.hypot(o,l,d);return h?(s*o+a*l+r*d)/h:-1}function Ls(t){if(!t||t.length!==21)return null;const e=t[0],i=se(t[5],t[17]),s=se(e,t[9]);if(s<.025)return null;const[a,r,o,l]=[5,9,13,17].map(h=>{const[u,f,p,c]=t.slice(h,h+4);return ui(u,f,c)>.54&&ui(f,p,c)>.36&&se(e,c)>se(e,f)+s*.12}),d=se(t[8],t[12])>i*.29;return a&&r&&o&&l?"palm":a&&r&&!o&&!l&&d?"peace":a&&!r&&!o&&!l?"point":!a&&!r&&!o&&!l&&[8,12,16,20].every(h=>se(t[h],t[9])<s*.9)?"fist":null}class Li{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=As&&(this.sent=!0,this.trigger(e))}}const hi=200,Ps=.035,zs=t=>Math.max(0,Math.min(1,t));function di(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,s)=>i+t[s].x,0)/e.length,y:e.reduce((i,s)=>i+t[s].y,0)/e.length}}class Es{constructor({onPose:e,onOrbit:i,onScale:s,onLost:a}){this.hold=new Li(e),this.onOrbit=i,this.onScale=s,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,s,a){this.lastSample!==null&&i-this.lastSample>hi&&this.lose();const r=e.filter(f=>f.length===21),o=Math.min(r.length,2);if(this.lastSample=i,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=i,o||this.onLost()),!o||i-this.topologySince<65)return;const l=di(r[0]);if(o===2){const f=Math.max(.1,se(l,di(r[1])));!a&&this.span&&Math.abs(Math.log(f/this.span))>.025&&(this.onScale(f/this.span),this.span=f),this.span??=f;return}const d=Ls(r[0]),h=s&&d==="point";if(d!==this.lastPose&&(this.firedPose=null),this.lastPose=d,this.anchor??=l,this.center??=l,se(l,this.anchor)>Ps){const f=i<this.movingUntil?this.center:this.anchor;!h&&!a&&this.onOrbit(l.x-f.x,l.y-f.y),this.anchor=l,this.movingUntil=i+110}else i<this.movingUntil&&se(l,this.center)>.009&&(!h&&!a&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=i+110);this.center=l;const u=i>=this.movingUntil&&d!=="point"&&d!==this.firedPose;if(this.hold.update(u?d:null,i),this.hold.sent&&(this.firedPose=d),h){const f=r[0][8],p=c=>zs((c-.12)/.76);this.pointTarget={x:p(1-f.x),y:p(f.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>hi&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}const et=7;function Qs(t,e){const i=Math.min(.9999,t)*et,s=Math.floor(i),a=i-s,r=2.88*(1-s/et)**.88,o=.92+.1*Math.cos(e*7+s*1.47)+.055*Math.cos(e*13-s*.82),l=a*a*(3-2*a),d=Math.max(0,(t-.89)/.11);return(r*o*(1-l*.51)+.055)*(1-d*d*.87)}const Pi=`
  float firRadius(float h, float a) {
    float step = min(.9999, h) * ${et}.;
    float tier = floor(step);
    float phase = fract(step);
    float shoulder = 2.88 * pow(1. - tier / ${et}., .88);
    float lobes = .92 + .10 * cos(a * 7. + tier * 1.47) + .055 * cos(a * 13. - tier * .82);
    float tip = max(0., (h - .89) / .11);
    return (shoulder * lobes * (1. - smoothstep(0., 1., phase) * .51) + .055) * (1. - tip * tip * .87);
  }`,zi=Math.PI*2,{lerp:xt,smoothstep:Mt}=Ct,Ae=[4,4,4,3,3,2,1].flatMap((t,e)=>Array.from({length:t},(i,s)=>{const a=(e+(e===0?.34:.12)+.1*(s%3))/7,r=s*zi/t+e*2.39+.24,o=(.79+.08*((s+e*2)%4))*(1-e*.047);return{height:a,angle:r,size:o,radius:Qs(a,r)*.95+.035,y:-3.36+a*6.5-.244*o}}));class Cs extends Ue{constructor(){const e=new oe,i=new Float32Array(Ae.length*3),s=new Float32Array(Ae.length*4);Ae.forEach(({size:a},r)=>s.set([(r*2+Math.floor(r/4))%3,(r+Math.floor(r/3))%3,r*1.873,a],r*4)),e.setAttribute("position",new F(i,3).setUsage(ri)),e.setAttribute("style",new F(s,4)),e.setAttribute("reveal",new F(new Float32Array(Ae.length),1).setUsage(ri)),super(e,new Y({transparent:!0,depthWrite:!1,uniforms:{focal:{value:1},time:{value:0},openness:{value:0}},vertexShader:`
        uniform float focal, time, openness;
        attribute vec4 style;
        attribute float reveal;
        varying vec4 vStyle;
        varying float vVisibility, vPulse, vSwing;
        void main() {
          vec4 eye = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * eye;
          float depth = max(1., -eye.z);
          float pulse = pow(.5 + .5 * sin(time * (1.1 + mod(style.z, 1.4)) + style.z), 3.);
          gl_PointSize = max(1., focal / depth * style.w * .91 * reveal);
          vVisibility = reveal * mix(1., clamp(1.41 - depth * .042, .47, 1.), openness);
          vPulse = pulse;
          vSwing = sin(time * (.98 + mod(style.z, .56)) + style.z) * (.085 + .045 * mod(style.z, 1.))
            * mix(1., 2.35, openness);
          vStyle = style;
        }`,fragmentShader:`
        varying vec4 vStyle;
        varying float vVisibility, vPulse, vSwing;
        float coverage(float distance) { return 1. - smoothstep(-.022, .018, distance); }
        void main() {
          if (vVisibility < .01) discard;
          vec2 pivot = vec2(0., .535);
          vec2 point = vec2(gl_PointCoord.x * 2. - 1., 1. - gl_PointCoord.y * 2.) - pivot;
          float c = cos(vSwing), s = sin(vSwing);
          vec2 p = mat2(c, -s, s, c) * point + pivot;
          vec2 q = p - vec2(0., -.07);
          float r = length(q);
          float a = atan(q.y, q.x);
          float kind = vStyle.x;
          float body = coverage(r - .30);
          float ring = coverage(abs(length(q - vec2(0., .339)) - .041) - .013);
          float trim = coverage(max(abs(q.x) - .097, abs(q.y - .28) - .034));
          float string = coverage(max(abs(q.x) - .012, max(.37 - q.y, q.y - .61)));
          if (kind > .5 && kind < 1.5) {
            float points = abs(fract((a - 1.5708) * .795775 + .5) - .5);
            body = coverage(r - mix(.34, .146, points * 2.));
            trim = 0.;
          } else if (kind > 1.5) {
            float bell = mix(.25, .137, smoothstep(-.22, .32, q.y));
            body = coverage(max(abs(q.x) - bell, max(q.y - .255, -.22 - q.y)));
            body = max(body, coverage(length((q + vec2(0., .253)) * vec2(1., 2.6)) - .267));
            trim = coverage(length(q + vec2(0., .316)) - .052);
          }
          vec3 gold = vec3(1., .73, .37);
          vec3 tint = vStyle.y < .5 ? gold : vStyle.y < 1.5 ? vec3(1., .49, .69) : vec3(.50, .80, 1.);
          float dome = sqrt(max(0., 1. - r * r * 10.));
          float rim = pow(1. - dome, 3.) * .32;
          float gleam = exp(-19. * length(q - vec2(-.109, .09)));
          float goldBounce = exp(-pow((q.y + .103 - q.x * .21) * 11., 2.)) * .19;
          float icyStrip = exp(-pow((q.x + q.y * .37 + .137) * 23., 2.)) * smoothstep(-.28, .27, q.y) * .40;
          float shading = .32 + .48 * (1. - smoothstep(-.26, .42, q.x - q.y * .42)) + gleam * .56;
          vec2 flare = p - vec2(-.095, .055);
          float cross = exp(-abs(flare.x) * 53. - abs(flare.y) * (4.6 - vPulse * 1.9));
          cross += exp(-abs(flare.y) * 53. - abs(flare.x) * (4.1 - vPulse * 1.8));
          float glow = exp(-dot(flare, flare) * 11.) * (.11 + vPulse * .18);
          float rays = (glow + cross * (.24 + .49 * vPulse)) * (1. - smoothstep(.63, .99, length(p)));
          float hardware = max(max(ring, trim), string * .71);
          vec3 enclosure = tint * shading + vec3(.64, .82, .95) * (icyStrip + rim) + gold * goldBounce + gleam * .21;
          vec3 solid = mix(enclosure, gold * (.74 + icyStrip * .62), hardware);
          float mask = max(body, hardware);
          vec3 color = mix(mix(tint, vec3(1., .94, .84), .51), solid, mask * (1. - rays * .66));
          gl_FragColor = vec4(color, max(mask * .95, rays) * vVisibility);
        }`})),this.frustumCulled=!1,this.renderOrder=1}update(e,i,s,a,r){const o=Mt(a.z,.012,.988),l=Mt(a.x,.012,.988);if(this.visible=r>.12&&l>0||o>0,!this.visible)return;const d=this.material.uniforms;d.time.value=e,d.openness.value=o;const h=this.geometry.attributes.position,u=this.geometry.attributes.reveal,{spin:f,sin:p,cos:c,radiusX:v,radiusZ:y}=s;Ae.forEach(({angle:b,radius:w,y:x,height:L},P)=>{const z=b+i,g=f+P*zi/Ae.length+.75,T=P%2?.9:1.02,_=Math.sin(g)*v*T,M=Math.cos(g)*y*T,$=.36+Math.sin(P*2.4)*1.25+Math.sin(e*.76+P)*.12;h.setXYZ(P,xt(Math.cos(z)*w,_*c+M*p,o),xt(x,$,o)+Math.sin(Math.PI*o)*.28,xt(Math.sin(z)*w,M*c-_*p,o)),u.setX(P,Math.max(Mt(r,L+.075,L+.2)*l,o))}),h.needsUpdate=u.needsUpdate=!0}}const Bs=1e6,ve=1e3,_s=new Si(2,2),kt=new rs,$s=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,pi=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge;
  ${Pi}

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
    float y = -3.36 + 6.50 * h;
    float r = firRadius(h, angle);
    if (kind > .978) {
      r = .3 + 3.4 * h;
      y = -3.46 + noise.z * .15;
      h *= .095;
    } else {
      float needle = random(id + 53101u);
      r *= mix(.19, 1.03, pow(needle, .35));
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
    return vec4(tree * uWeights.x + heart * uWeights.y + cloud * uWeights.z,
      mix(1., appeared, uWeights.x));
  }`;function St(t,e,i=!1){const s=new Bt,a=new Y({glslVersion:Ti,uniforms:e,vertexShader:$s,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?pe:cs,transparent:i}),r=new Pe(_s,a);return r.frustumCulled=!1,s.add(r),s}function Tt(t,e,i){return new ls(t,e,{depthBuffer:!1,...i})}class Fs{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new C(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new C(.69,.11,.34)},uHigh:{value:new C(1,.73,.4)},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>Tt(ve,ve,{type:us,minFilter:ni,magFilter:ni})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=St(`${pi}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${ve} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Bt,this.glowScene.add(this.glow),this.glowBuffer=Tt(1,1),this.blurBuffer=Tt(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Le}},this.spread=St(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Le}},this.composite=St(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength * 1.10)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(e){const i=new ns;i.setAttribute("position",new F(new Float32Array(3),3)),i.instanceCount=0;const s={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},a=new Y({uniforms:s,glslVersion:Ti,transparent:!0,blending:pe,depthTest:!e,depthWrite:!1,vertexShader:`${pi}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${ve}, index / ${ve}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          bool rim = noise.x < .18;
          bool jewel = noise.x > .945 && noise.x < .953;
          float sparkling = pow(.54 + .46 * sin(uTime * (1.8 + noise.z * 4.) + noise.x * 91.), 4.);
          float size = jewel ? (2.15 + 2.1 * sparkling) : (rim ? 1.52 : 1.02) + noise.z * .68;
          float opacity = (jewel ? .92 : rim ? .54 : .39) * (.68 + .55 * sparkling);
          if (uGlow) {
            size = (jewel ? 28. : rim ? 14. : 7.) * uGlowDpr;
            opacity = (jewel ? .25 : rim ? .106 : .034) * max(.19, density);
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
          float frost = (rim ? .47 : .30) + .21 * (1. - noise.y);
          color = mix(color, mix(vec3(.30, .65, .73), vec3(.72, .90, .91), noise.y), uWeights.x * frost);
          if (jewel) color = mix(color, vec3(1., .93, .78), .73);
          else if (!uGlow) opacity *= 1. + uWeights.x * .13;
          light = vec4(color, opacity * p.w);
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),r=new Ue(i,a);return r.frustumCulled=!1,r}resize(e,i,s,a){this.uniforms.uDpr.value=s,this.glow.material.uniforms.uGlowDpr.value=a*s,this.glowBuffer.setSize(Math.ceil(e*s*a),Math.ceil(i*s*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,s,a,r){const o=this.renderer;if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,ve,Math.ceil(s/ve)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(l),o.render(this.simulation,kt),this.uniforms.uPositions.value=l.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(a),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,i),o.setRenderTarget(this.blurBuffer),o.render(this.spread,kt),o.setRenderTarget(null),o.render(e,i),o.autoClear=!1,o.render(this.composite,kt),o.autoClear=!0}}const _e=new C;function j(t,e,i,s,a,r){const o=2*Math.PI*a/4,l=Math.max(r-2*a,0),d=Math.PI/4;_e.copy(e),_e[s]=0,_e.normalize();const h=.5*o/(o+l),u=1-_e.angleTo(t)/d;return Math.sign(_e[i])===1?u*h:l/(o+l)+h+h*(1-u)}class Dt extends $e{constructor(e=1,i=1,s=1,a=2,r=.1){const o=a*2+1;if(r=Math.min(e/2,i/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:i,depth:s,segments:a,radius:r},o===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const d=new C,h=new C,u=new C(e,i,s).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,c=this.attributes.uv.array,v=f.length/6,y=new C,b=.5/o;for(let w=0,x=0;w<f.length;w+=3,x+=2)switch(d.fromArray(f,w),h.copy(d),h.x-=Math.sign(h.x)*b,h.y-=Math.sign(h.y)*b,h.z-=Math.sign(h.z)*b,h.normalize(),f[w+0]=u.x*Math.sign(d.x)+h.x*r,f[w+1]=u.y*Math.sign(d.y)+h.y*r,f[w+2]=u.z*Math.sign(d.z)+h.z*r,p[w+0]=h.x,p[w+1]=h.y,p[w+2]=h.z,Math.floor(w/v)){case 0:y.set(1,0,0),c[x+0]=j(y,h,"z","y",r,s),c[x+1]=1-j(y,h,"y","z",r,i);break;case 1:y.set(-1,0,0),c[x+0]=1-j(y,h,"z","y",r,s),c[x+1]=1-j(y,h,"y","z",r,i);break;case 2:y.set(0,1,0),c[x+0]=1-j(y,h,"x","z",r,e),c[x+1]=j(y,h,"z","x",r,s);break;case 3:y.set(0,-1,0),c[x+0]=1-j(y,h,"x","z",r,e),c[x+1]=1-j(y,h,"z","x",r,s);break;case 4:y.set(0,0,1),c[x+0]=1-j(y,h,"x","y",r,e),c[x+1]=1-j(y,h,"y","x",r,i);break;case 5:y.set(0,0,-1),c[x+0]=j(y,h,"x","y",r,e),c[x+1]=1-j(y,h,"y","x",r,i);break}}static fromJSON(e){return new Dt(e.width,e.height,e.depth,e.segments,e.radius)}}function Ds(t,e=!1){const i=t[0].index!==null,s=new Set(Object.keys(t[0].attributes)),a=new Set(Object.keys(t[0].morphAttributes)),r={},o={},l=t[0].morphTargetsRelative,d=new oe;let h=0;for(let u=0;u<t.length;++u){const f=t[u];let p=0;if(i!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const c in f.attributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;r[c]===void 0&&(r[c]=[]),r[c].push(f.attributes[c]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const c in f.morphAttributes){if(!a.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[c]===void 0&&(o[c]=[]),o[c].push(f.morphAttributes[c])}if(e){let c;if(i)c=f.index.count;else if(f.attributes.position!==void 0)c=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;d.addGroup(h,c,u),h+=c}}if(i){let u=0;const f=[];for(let p=0;p<t.length;++p){const c=t[p].index;for(let v=0;v<c.count;++v)f.push(c.getX(v)+u);u+=t[p].attributes.position.count}d.setIndex(f)}for(const u in r){const f=fi(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;d.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[u]=[];for(let p=0;p<f;++p){const c=[];for(let y=0;y<o[u].length;++y)c.push(o[u][y][p]);const v=fi(c);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;d.morphAttributes[u].push(v)}}return d}function fi(t){let e,i,s,a=-1,r=0;for(let h=0;h<t.length;++h){const u=t[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=u.itemSize),i!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=u.normalized),s!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*i}const o=new e(r),l=new F(o,i,s);let d=0;for(let h=0;h<t.length;++h){const u=t[h];if(u.isInterleavedBufferAttribute){const f=d/i;for(let p=0,c=u.count;p<c;p++)for(let v=0;v<i;v++){const y=u.getComponent(p,v);l.setComponent(p+f,v,y)}}else o.set(u.array,d);d+=u.count*i}return a!==void 0&&(l.gpuType=a),l}const Ei=Math.PI*2,{lerp:At,smoothstep:mi}=Ct,J=[[.82,.65,.74],[.58,.91,.58],[1,.38,.7],[.68,.56,.68,!0],[.75,.6,.68],[.53,.77,.52],[.92,.47,.72],[.6,.53,.6,!0],[.77,.7,.68]],Rs=J.map((t,e)=>{const i=e*Ei/J.length+.35+Math.sin(e*2.3)*.12,s=2.16+e%3*.23;return{angle:i,radius:s,turn:i*1.7+e}});function gi(t,e){return new ds([[0,0],[t-.039,0],[t-.013,.01],[t,.036],[t,e-.031],[t-.009,e-.011],[t-.027,e],[0,e]].map(([i,s])=>new Le(i,s)),28)}function vi(t,e,i){const s=[],a=[],r=[];for(let l=0;l<=t;l++){const d=l/t,[h,u,f,p]=e(d);for(const c of[-1,1]){const v=i(d)*c;s.push(h,u+Math.sin(p)*v,f+Math.cos(p)*v),a.push(c*.5+.5,d)}if(l){const c=(l-1)*2;r.push(c,c+1,c+2,c+2,c+1,c+3)}}const o=new oe;return o.setAttribute("position",new F(new Float32Array(s),3)),o.setAttribute("uv",new F(new Float32Array(a),2)),o.setIndex(r),o.computeVertexNormals(),o}function qs(){const t=[];return J.forEach(([e,i,s,a],r)=>{const o=(u,f,p=0,c=0,v=0)=>{const y=u.index?u.toNonIndexed():u;y.translate(p,c,v);const b=y.attributes.position.count,w=new Float32Array(b*3),x=[r,f,i];for(let L=0;L<w.length;L+=3)w.set(x,L);y.setAttribute("part",new F(w,3)),t.push(y)},d=Math.min(e,s)*.18,h=(u,f,p,c)=>new Dt(u,f,p,2,c);o(a?gi(e/2,i-.095):h(e,i-.095,s,.06),0,0,a?0:(i-.095)/2),o(a?gi(e/2+.028,.095):h(e+.056,.095,s+.056,.03),.18,0,a?i-.095:i-.095/2),o(new $e(e+.035,.012,d),1,0,i+.005),a||o(new $e(d,.011,s+.038),1,0,i+.01);for(const u of[-1,1]){o(new $e(.013,i-.033,d),1,u*(e/2+.008),i/2),a||o(new $e(d,i-.033,.013),1,0,i/2,u*(s/2+.008));const f=e*(u===1?.41:.36);o(vi(26,p=>{const c=Math.sin(Math.PI*p),v=Math.sin(Ei*p);return[u*(.018+f*c),i+.043+c*(.151+.133*Math.cos(Math.PI*p)),v*(.053+d*.46)+u*.027*c,u*(.32+v*.84+(.5-p)*1.1)]},p=>d*(.3+.35*Math.sin(Math.PI*p))),2),o(vi(15,p=>[u*p*f*.86,i+.045+.051*Math.sin(Math.PI*p)-p*p*.039,p*(u>0?.22:.18),u*(.43+p*.75)],p=>d*(p>.94?.22:.47)),2)}o(h(d*1.02,.078,d*.76,.031),1,0,i+.051)}),Ds(t)}function Us(t,e){const i=[],s=[],a=[];for(let d=0;d<J.length;d++)for(const[h,u]of[[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]])i.push(h*J[d][0]*1.18,0,u*J[d][2]*1.28),s.push(h,u),a.push(d);const r=new oe;r.setAttribute("position",new F(new Float32Array(i),3)),r.setAttribute("corner",new F(new Float32Array(s),2)),r.setAttribute("box",new F(new Float32Array(a),1));const o=new Y({transparent:!0,depthWrite:!1,uniforms:{poses:{value:t},grounded:e},vertexShader:`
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
        vec3 tint = hue < .5 ? vec3(.73, .36, .47) : hue < 1.5 ? vec3(.40, .65, .77) : vec3(.48, .42, .75);
        float reflection = (shine * .21 + spill) * (1. - smoothstep(.55, 1., length(p)));
        vec3 color = mix(vec3(.047, .029, .077), tint, reflection / max(.001, shadow + reflection));
        gl_FragColor = vec4(color, min(1., shadow + reflection) * grounded);
      }`}),l=new Pe(r,o);return l.frustumCulled=!1,l.renderOrder=1,l}class Is extends Pe{constructor(){const e=J.map(()=>new hs);super(qs(),new Y({side:Ai,uniforms:{poses:{value:e},scales:{value:new Float32Array(e.length)},openness:{value:0},tint:{value:new C}},vertexShader:`
        attribute vec3 part;
        uniform vec4 poses[${J.length}];
        uniform float scales[${J.length}];
        varying vec3 vNormal, vView, vLocal, vPart;
        varying vec2 vUv;
        void main() {
          int index = int(part.x + .5);
          vec4 pose = poses[index];
          mat2 turn = mat2(cos(pose.w), -sin(pose.w), sin(pose.w), cos(pose.w));
          vec3 p = position * scales[index];
          p.xz = turn * p.xz;
          vec3 n = normal;
          n.xz = turn * n.xz;
          vec4 view = modelViewMatrix * vec4(p + pose.xyz, 1.);
          vNormal = normalMatrix * n;
          vView = -view.xyz;
          vLocal = position;
          vPart = part;
          vUv = uv;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform vec3 tint;
        uniform float openness;
        varying vec3 vNormal, vView, vLocal, vPart;
        varying vec2 vUv;
        float hash(vec3 p) { return fract(sin(dot(p, vec3(17.341, 67.429, 121.073))) * 43758.55); }
        void main() {
          vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
          vec3 eye = normalize(vView);
          vec3 key = normalize(vec3(-.58, .85, .64));
          float light = max(0., dot(n, key));
          float facing = clamp(dot(n, eye), 0., 1.);
          float fresnel = .053 + .69 * pow(1. - facing, 4.0);
          vec3 reflection = reflect(-eye, n);
          vec3 through = refract(-eye, n, .685);
          float softbox = pow(max(0., dot(reflection, key)), 8.);
          float sky = smoothstep(-.28, .70, reflection.y);
          float horizon = exp(-pow((reflection.y + .20) * 4.6, 2.));
          float strip = exp(-pow((reflection.x + reflection.y * .43 + .34) * 6.1, 2.))
            * smoothstep(-.28, .59, reflection.y);
          float height = clamp(vLocal.y / vPart.z, 0., 1.);
          vec3 rose = mix(vec3(.48, .21, .34), tint * .57, .28);
          vec3 celadon = vec3(.25, .44, .53);
          vec3 lilac = vec3(.36, .28, .55);
          float hue = mod(vPart.x, 3.);
          vec3 frost = hue < .5 ? rose : hue < 1.5 ? celadon : lilac;
          vec3 amber = vec3(1., .67, .39);
          vec3 blue = vec3(.42, .65, .91);
          vec3 roseLight = mix(vec3(.83, .37, .65), tint, .33);
          vec3 room = mix(roseLight * .52, blue * .91, sky) + roseLight * horizon * .28 + vec3(1., .91, .80) * strip * .36;
          vec2 exitRay = vLocal.xz + through.xz * (.30 + height * .27);
          float core = exp(-7.2 * dot(exitRay, exitRay) - 10. * pow(height - .25, 2.));
          float refractedBand = exp(-pow((height + through.y * .25 - .27 - length(exitRay) * .22) * 10.5, 2.));
          vec3 cell = vLocal * 103.;
          float sparkle = step(.975, hash(floor(cell))) * exp(-17. * dot(fract(cell) - .5, fract(cell) - .5));
          float grain = hash(floor(cell * .64)) * .028;
          vec3 glass = frost * (.34 + light * .42 + grain) + mix(frost, amber, .56) * core * .65;
          glass += mix(blue, amber, hue * .27) * refractedBand * (.12 + .09 * light);
          glass += room * (.11 + fresnel * .72 + vPart.y * .19) + vec3(.93, .87, .80) * softbox * (.19 + fresnel * .17);
          glass += sparkle * (.24 + light * .36 + fresnel * .6);
          float edge = smoothstep(.36, .50, abs(vUv.x - .5));
          float brush = .92 + .08 * sin(vUv.x * 291. + .52 * sin(vUv.y * 27.));
          float sheen = pow(max(0., dot(n, normalize(vec3(-.38, .55, .78) + eye))), 9.);
          vec3 satin = mix(vec3(.26, .126, .049), vec3(.90, .57, .251), clamp(.34 + light * .58 + sheen * .18, 0., 1.));
          satin += vec3(1., .82, .54) * brush * (.32 * sheen + .19 * strip + (.11 + step(1.5, vPart.y) * .13) * edge);
          float distanceShade = mix(1., clamp(1.32 - length(vView) * .035, .54, 1.), openness);
          gl_FragColor = vec4((vPart.y < .5 ? glass : satin) * distanceShade, 1.);
        }`})),this.poses=e,this.grounded={value:0},this.reflections=Us(e,this.grounded),this.frustumCulled=!1}update(e,i,s,a,r,o){const l=a.x,d=Math.max(r,1-l);if(this.visible=d>.01,this.grounded.value=r*mi(l,.77,.99),this.reflections.visible=this.grounded.value>.01,!this.visible)return;const h=mi(1-l,.012,.988),u=this.material.uniforms,f=u.scales.value;u.openness.value=h,u.tint.value.copy(o);const{spin:p,sin:c,cos:v,radiusX:y,radiusZ:b}=s;Rs.forEach(({angle:w,radius:x,turn:L},P)=>{const z=w+p*(1-a.y),g=Math.sin(z)*y*.88,T=Math.cos(z)*b*.84;this.poses[P].set(At(Math.sin(w-i)*x,g*v+T*c,h),-3.4+h*(2.1+Math.sin(P*1.7)*.88+Math.sin(e*.8+P)*.12),At(Math.cos(w-i)*x,T*v-g*c,h),L-i*l+h*(e*.24+P)),f[P]=d*At(1,.76,h)})}}const Os=Math.PI*2;function Qi(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function Gs(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const De=Array.from({length:257},(t,e)=>Gs(e/256*Os)),we=[0];for(let t=1;t<De.length;t++){const[e,i]=De[t],[s,a]=De[t-1];we.push(we[t-1]+Math.hypot(e-s,i-a))}function Hs(t){const e=t*we[256];let i=0,s=256;for(;s-i>1;){const r=i+s>>>1;we[r]<e?i=r:s=r}const a=(e-we[i])/(we[s]-we[i]);return De[i].map((r,o)=>r+(De[s][o]-r)*a)}function js(){const t=Qi(2736),e=520,i=new Float32Array(e*3),s=new Float32Array(e);for(let l=0;l<e;l++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],l*3),s[l]=t()**4;const a=new oe;a.setAttribute("position",new F(i,3)),a.setAttribute("aSize",new F(s,1));const r=new Y({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:pe,vertexShader:`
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
    `}),o=new Ue(a,r);return o.frustumCulled=!1,o}const Rt=2*Math.PI,yi=Array.from({length:10},(t,e)=>{const i=e*Rt/10,s=e%2?.39:1;return[Math.sin(i)*s,Math.cos(i)*s]});function Vs(t){const e=t()*10,i=yi[Math.floor(e)],s=yi[(Math.floor(e)+1)%10],a=e%1,r=t()<.55?.87+t()*.13:Math.sqrt(t());return[(i[0]+(s[0]-i[0])*a)*r,(i[1]+(s[1]-i[1])*a)*r]}function Ws(t){const e=t()*Rt,i=Math.sqrt(t());return[Math.sin(e)**3*i,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*i]}function Ns(t){const e=Math.floor(t()*6)*Rt/6;let i=0,s=t();if(t()<.65){const a=t()*.32;s=(t()<.52?.42:.65)+a*.65,i=a*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*s+Math.cos(e)*i,Math.cos(e)*s-Math.sin(e)*i]}function Ci(t,e,i=1450){const s=Qi(937153),a=new Float32Array((i+1)*3),r=new Float32Array(i+1),o=t==="heart"?Ws:t==="snowflake"?Ns:Vs;r[0]=-1;for(let d=1;d<=i;d++){const[h,u]=t==="custom"&&e?.length?e[Math.floor(s()*e.length)]:o(s);a.set([h,u,(s()-.5)*.012],d*3),r[d]=s()}const l=new oe;return l.setAttribute("position",new F(a,3)),l.setAttribute("seed",new F(r,1)),l}function wi(t,e){const i=new Y({transparent:!0,depthWrite:!1,depthTest:!1,blending:pe,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new C(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new Ue(Ci(t,null,e),i);return s.frustumCulled=!1,s}async function Xs(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const s=i.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(e.width,e.height),r=e.width*a,o=e.height*a;s.drawImage(e,(72-r)/2,(72-o)/2,r,o),e.close();const l=s.getImageData(0,0,72,72).data,d=[];for(let b=0;b<72;b++)for(let w=0;w<72;w++){const x=(b*72+w)*4;l[x+3]>128&&Math.min(l[x],l[x+1],l[x+2])<235&&d.push([w,b])}if(d.length<12){for(let b=0;b<5184;b++)l[b*4+3]>128&&d.push([b%72,Math.floor(b/72)]);if(d.length>r*o*.86)throw new Error("Upload a shape with a visible silhouette.")}if(d.length<12)throw new Error("The shape has too few visible pixels.");const h=d.map(([b])=>b),u=d.map(([,b])=>b),f=Math.min(...h),p=Math.min(...u),c=Math.max(...h),v=Math.max(...u),y=Math.max(c-f,v-p,1)/2;return d.map(([b,w])=>[Math.round((b-(f+c)/2)/y*1e3)/1e3,Math.round(((p+v)/2-w)/y*1e3)/1e3])}function ae(t,e,i){let s=9241;const a=()=>(s=s*1664525+1013904223>>>0)/4294967296,r=new Float32Array(t*e);for(let l=0;l<t;l++)r.set(i(a,l),l*e);const o=new oe;return o.setAttribute("position",new F(new Float32Array(t*3),3)),o.setAttribute("seed",new F(r,e)),o}function re(t,e,i,s){const a=new Ue(t,new Y({uniforms:e,vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:pe}));return a.frustumCulled=!1,a}const Bi=5100;function Ys(){const t=re(ae(Bi,3,e=>[e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
    attribute vec3 seed;
    uniform float uTime, uDpr, uAlpha;
    varying vec3 tint;
    varying float light;
    void main() {
      float turn = floor(seed.x * 3.);
      float a = seed.y * 6.283185 + uTime * (.14 - turn * .072);
      float w = sin(seed.z * 7. + a * 2.) * .24 + (seed.z - .5) * (.72 + turn * .20);
      float r = 3.18 + turn * 1.33 + w;
      vec3 p = vec3(cos(a) * r, -3.43 + seed.z * .057, sin(a) * r * (.96 - turn * .12));
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      gl_PointSize = uDpr * (1.05 + seed.z * 1.5) * clamp(15. / -eye.z, .55, 1.38);
      float arms = .47 + .53 * pow(.5 + .5 * cos(a * 3. + turn * 1.7 - uTime * .53), 3.);
      light = arms * (1. - smoothstep(.07, .68, abs(w))) * uAlpha * .78;
      tint = turn < .5 ? vec3(1., .72, .36) : turn < 1.5 ? vec3(.96, .42, .65) : vec3(.35, .64, .96);
    }`,`
    varying vec3 tint;
    varying float light;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(tint, light * exp(-2.7 * d) * (1. - smoothstep(.51, 1., d)));
    }`);return t.material.depthTest=!0,t}function Zs(){return re(ae(2048,3,(e,i)=>[i%4,Math.floor(i/4)/(2048/4),e()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function Js(){return re(ae(100,4,t=>[t(),t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}const _i=1100;function Ks(){const t=ae(_i,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return re(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function eo(){const t=ae(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return re(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new C(1,.5,.6)},uHigh:{value:new C(1,.85,.6)}},`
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
    }`)}function to(){const t=ae(900,4,e=>{const i=e()*1.7-.7,s=e()*6.2832,a=Math.sqrt(1-i*i);return[Math.cos(s)*a,i,Math.sin(s)*a,e()]});return re(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new C(0,3.5,0)}},`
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
    }`)}const io="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",$i=7e3;function so(){const t=ae($i,4,e=>[e(),e()*6.2832,6+e()*7,e()]);return re(t,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new C(1,.5,.6)},uHigh:{value:new C(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${io}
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
    }`)}function oo(){const t=ae(3200,2,e=>[e(),e()<.5?0:1]);return re(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uLow:{value:new C(1,.5,.6)},uHigh:{value:new C(1,.85,.6)}},`
    attribute vec2 seed;
    uniform float uBuild, uDpr, uTime, uAlpha;
    varying float vLight, vSide;
    ${Pi}
    void main() {
      float side = seed.y * 2. - 1.;
      float tier = floor(seed.x * 7.);
      float a = fract(seed.x * 7.) * 6.283185 + seed.y * 3.1416;
      float h = (tier + .16 + .06 * sin(a * 3. + tier)) / 7.;
      float r = firRadius(h, a) * .89;
      vec4 view = modelViewMatrix * vec4(cos(a) * r, -3.42 + 6.56 * h, sin(a) * r, 1.);
      gl_Position = projectionMatrix * view;
      float depth = clamp((view.z + 17.) / 6., .25, 1.);
      gl_PointSize = uDpr * (1.6 + 1.2 * depth) * clamp(15. / -view.z, .6, 1.6);
      float pulse = pow(.5 + .5 * sin(a * 2. - uTime * 1.3 + tier + side), 3.);
      vSide = seed.y;
      vLight = uAlpha * step(h + .12, uBuild) * pulse * depth * .37;
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vSide;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      vec3 c = vSide > .5 ? mix(uHigh, vec3(1., .93, .8), .5) : mix(vec3(1., .86, .6), vec3(1.), .4);
      gl_FragColor = vec4(c, vLight * exp(-dot(p, p) * 3.));
    }`)}function ao(){const t=ae(56,4,e=>[3.1+e()*2.4,e()*6.2832,e()*6-3.2,e()]);return re(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Fi(t,e,i,s){const a=new oe;a.setAttribute("position",new F(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const r=new Pe(a,new Y({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:pe,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${t.toFixed(2)}, position.y * ${e.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return r.frustumCulled=!1,r}function ro(){const t=Fi(3.4,3.7,{uAlpha:{value:0},uLow:{value:new C},uHigh:{value:new C}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float h = vPos.y * .5 + .5;
      float width = max(.04, (1. - h) * .85);
      float d = abs(vPos.x) / width;
      float glow = exp(-d * d * 2.6) * smoothstep(0., .12, h) * (1. - smoothstep(.85, 1., h));
      gl_FragColor = vec4(mix(uLow, uHigh, h * .7) * .9 + .1, glow * uAlpha * .16);
    }`);return t.position.y=-.1,t}function no(){return Fi(3.6,3.6,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1}},`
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
    }`)}function lo(){const t=new oe;t.setAttribute("position",new F(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),3));const e=new Pe(t,new Y({uniforms:{uAge:{value:-1},uBurst:{value:-1},uAlpha:{value:0},uTime:{value:0},uTint:{value:new C(1,.7,.7)},uView:{value:new Le(1,1)}},transparent:!0,depthWrite:!1,depthTest:!1,blending:pe,side:Ai,vertexShader:`varying vec2 vPos;
      void main() { vPos = position.xz * 30.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 30., 1.); }`,fragmentShader:`
      uniform float uAge, uBurst, uAlpha, uTime;
      uniform vec3 uTint;
      uniform vec2 uView;
      varying vec2 vPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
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
        float wave = shock(r, uAge, 4.2) + shock(r, uBurst, 5.) * .9;
        vec2 cell = floor(vPos * 9.);
        float glitter = step(.93, hash(cell + floor(uTime * 6.))) * wave * 2.2;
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
        vec3 color = uTint * (pool + wave * .6 + ripple) + vec3(1., .94, .82) * glitter + orbitTint * uAlpha * arm;
        float light = max(color.r, max(color.g, color.b));
        // Feather to zero long before the quad's edge and at the canvas edges, so no seam can show.
        vec2 screen = gl_FragCoord.xy / uView;
        float edge = smoothstep(0., .1, screen.x) * smoothstep(1., .9, screen.x) * smoothstep(1., .8, screen.y);
        gl_FragColor = vec4(color / max(light, .001), clamp(light, 0., 1.) * (1. - smoothstep(14., 24., length(vPos))) * (1. - smoothstep(16., 26., r0)) * edge);
      }`}));return e.position.y=-3.44,e.frustumCulled=!1,e}const tt=2300,Di=3850,Ze=tt+Di+450,co={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},bi=15.6,Je=Math.tan(Math.PI*35/360),{clamp:N,damp:ye,lerp:ie,smoothstep:O}=Ct;function uo(){const t=new Pe(new Si(8.25,8.25),new Y({transparent:!0,depthWrite:!1,blending:pe,uniforms:{alpha:{value:1},hue:{value:new C(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return t.rotation.x=-Math.PI/2,t.position.y=-3.42,t}class Ri{constructor(e,i,s={}){if(this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.renderer=new as({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new Bt,this.camera=new ps(35,1,.1,75),this.field=new Fs(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new C(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new fs,this.world.add(this.display),this.air=js(),this.world.add(this.air),this.ground=uo(),this.wakes=Zs(),this.stars=Array.from({length:5},()=>wi("star",350)),this.topper=wi("heart"),this.swirl=Ks(),this.streaks=eo(),this.burst=to(),this.galaxy=so(),this.ribbons=oo(),this.ribbons.material.depthTest=!0,this.ornaments=new Cs,this.rings=Ys(),this.firework=Js(),this.flies=ao(),this.glow=ro(),this.flare=no(),this.floor=lo(),this.floor.material.depthTest=this.ground.material.depthTest=!0,this.gifts=new Is,this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.flies,this.rings,this.wakes,this.firework],this.display.add(this.floor,this.ground,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.field.points,this.ribbons,this.ornaments,this.gifts,this.gifts.reflections,this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.orbit=new Le,this.orbitGoal=new Le,this.cameraDistance=bi,this.gestureScale=this.scaleTarget=this.zoom=1,this.phone=!!s.phone,this.count=s.fixedCount||(this.phone?24e3:56e3),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new C,this.dock=e.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),s.still)return;new ResizeObserver(()=>this.resize()).observe(e),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(r=>this.frame(r))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=Ci(e,i)}setColors(e,i=!1){for(const[s,a]of[this.low,this.high].entries()){const r=Number.parseInt(e[s].slice(1),16);a.set((r>>16)/255,(r>>8&255)/255,(r&255)/255)}i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){e==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=e,this.targetWeights.fromArray(co[e])}setBackground(e){this.snow=+(e==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(e,i){if(this.state==="cloud"){this.spinVelocity=N(this.spinVelocity+e*16,-7,7);return}this.orbitGoal.x-=e*7.8,this.orbitGoal.y=N(this.orbitGoal.y+i*4.6,-.23,.35)}scaleBy(e){this.scaleTarget=N(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=N(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let s;for(const a of this.orbs)a.active&&Math.hypot(e-a.x,i-a.y)<=a.radius+11&&(!s||a.depth<s.depth)&&(s=a);return s?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const e=Math.min(devicePixelRatio,this.phone?1.3:1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.renderer.getDrawingBufferSize(this.floor.material.uniforms.uView.value),this.air.material.uniforms.uDpr.value=this.dpr,this.ornaments.material.uniforms.focal.value=this.height*this.dpr/(2*Je);for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((l,d)=>l-d);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?Bs:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):s<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(a!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden&&!this.settings.still)return;const i=e-this.previous,s=N(i/1e3,0,.05);this.previous=e;const a=this.reduced?12:(e-this.started)/1e3,r=this.showStart===void 0?1/0:e-this.showStart,o=this.reduced?2:N((r-tt)/Di*1.1,-.07,2);this.adapt(i,e);const l=this.burstAt===void 0?0:O(a-this.burstAt,0,4.2),d=this.showStart!==void 0,h=d?ie(.95,1,l):1,u=d?ie(ie(-.32,.14,N(o,0,1)),0,l):0;this.orbit.x=ye(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=ye(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=ye(this.sweep??0,u,3,s),this.gestureScale=ye(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const f=.1+this.orbit.y,p=this.phone?-.46:-.22,c=Math.sin(f),v=Math.cos(f),y=3.16*this.gestureScale,b=-3.4*this.gestureScale-p,w=N(2*((this.dockTop??this.height-65)-12)/this.height-1,.4,.9),x=y*v+b*c+(y*c-b*v)/(Je*w),L=bi*h*this.zoom*Math.max(1,(this.phone?.65:.8)/this.camera.aspect);this.cameraDistance=ye(this.cameraDistance,L,d?2.2:7,s),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,x));const P=this.cameraDistance*v,z=this.orbit.x+this.sweep;this.camera.position.set(Math.sin(z)*P,p+c*this.cameraDistance,Math.cos(z)*P),this.camera.lookAt(0,p,0),this.camera.updateMatrixWorld();const g=this.reduced?1:1-Math.exp(-4.5*s);this.weights.lerp(this.targetWeights,g),this.turn=ye(this.turn,a*.068+this.pointer*.33,3.1,s);const T=this.field.uniforms;T.uBuild.value=o,T.uTime.value=a,T.uTurn.value=this.turn,T.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,a-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1),this.spin+=(.2+this.spinVelocity)*s,this.carousel.spin=this.spin,this.carousel.sin=Math.sin(z),this.carousel.cos=Math.cos(z),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*Je*this.camera.aspect*(this.phone?.74:.76)),T.uLow.value.lerp(this.low,g),T.uHigh.value.lerp(this.high,g),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=ye(this.air.material.uniforms.uSnow.value,this.snow,2,s);const _=this.ground.material.uniforms;_.hue.value.copy(T.uLow.value).lerp(T.uHigh.value,.38),_.alpha.value=(.3+.7*this.weights.x)*O(o,-.045,.18),_.time.value=a,this.updateStars(a,o),this.updateEffects(a,o,r,s),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(a),this.onFrame?.(e,s,r)}updateStars(e,i){const s=i>-.046&&i<1.15,a=O(i,-.045,.03)*(1-O(i,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.uBuild.value=i,this.wakes.material.uniforms.uTime.value=e,this.wakes.material.uniforms.uAlpha.value=a;for(const[l,d]of this.stars.entries()){const h=N(i-l*.034,0,1),u=i*Math.PI*6.5+l*Math.PI*.4+.6,f=(2.9*(1-h)**.84+.07)*(1-O(i,1.05,1.14)),p=O(i,-.045,.034);d.visible=s,d.position.set(ie((l-2)*.32,Math.cos(u)*f,p),ie(-.8,-3.42+6.56*h,p),Math.sin(u)*f*p),d.scale.setScalar(.25+(1-h)*.075),d.rotation.set(d.position.z*-.017,this.orbit.x,e*.6+l*2.1);const c=d.material.uniforms;c.opacity.value=a,c.time.value=e,c.flare.value=.83,c.tint.value.set(1,.85-l*.053,.49+l*.065)}const r=O(i,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.51-(1-r)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.2;const o=this.topper.material.uniforms;o.time.value=e,o.opacity.value=1.65*this.weights.x*r,o.flare.value=.79}updateEffects(e,i,s,a){const r=this.weights.x,o=O(i,1,1.3)*r,l=N(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(_i*l));const d=this.swirl.material.uniforms;d.uTime.value=e,d.uAlpha.value=O(i,.15,.9),d.uFocus.value=this.cameraDistance;const h=this.streaks.material.uniforms;h.uTime.value=e,h.uAlpha.value=o,h.uLow.value.copy(this.field.uniforms.uLow.value),h.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const u=this.burst.material.uniforms,f=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=f>=0&&f<4.5,u.uTime.value=f,u.uClock.value=e,u.uOrigin.value.set(0,3.5,0);const p=this.field.uniforms.uLow.value,c=this.field.uniforms.uHigh.value,v=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&i>-.07&&i<1.12,this.galaxy.geometry.setDrawRange(0,Math.round($i*l)),v.uBuild.value=i,v.uTime.value=e;const y=this.ribbons.material.uniforms;y.uBuild.value=i,y.uTime.value=e,y.uAlpha.value=r,this.ornaments.update(e,this.turn,this.carousel,this.weights,i);const b=this.flies.material.uniforms;b.uTime.value=e,b.uAlpha.value=o;for(const g of[v,y])g.uLow.value.copy(p),g.uHigh.value.copy(c);const w=this.glow.material.uniforms;w.uAlpha.value=O(i,.2,1.1)*r,w.uLow.value.copy(p),w.uHigh.value.copy(c),this.glow.quaternion.copy(this.camera.quaternion);const x=this.flare.material.uniforms;this.flare.position.set(0,3.52,0),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,x.uAge.value=f,x.uTime.value=e,x.uAlpha.value=r;const L=this.floor.material.uniforms;L.uAge.value=f,L.uBurst.value=this.waveAt===void 0||this.reduced?-1:e-this.waveAt,L.uTime.value=e,L.uAlpha.value=O(i,.1,1)*r,L.uTint.value.copy(p).lerp(c,.4),this.gifts.update(e,this.turn,this.carousel,this.weights,o,p);const P=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(Bi*(this.phone?.48:.72+.28*l))),P.uTime.value=e,P.uAlpha.value=O(i,-.06,.57)*(.15+.85*r);const z=(e+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&i>1.05&&r>.96&&z<1.85,this.firework.visible){const g=Math.floor((e+1.5)/11.7)%2?1:-1,{sin:T,cos:_}=this.carousel,M=g*(this.phone?2.75:5.2);this.firework.position.set(M*_-5.3*T,1.6+g*.55,-5.3*_-M*T),this.firework.material.uniforms.uTime.value=z,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(e){const i=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const p of this.orbs)p.active=!1,p.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(s,.001),r=this.height/(2*Je),{spin:o,sin:l,cos:d,radiusX:h,radiusZ:u}=this.carousel,f=Math.min(1,4/Math.sqrt(i));for(let p=0;p<i;p++){const c=this.orbs[p],v=p*2.39996,[y,b]=Hs((p+.53)/i),w=o+p*Math.PI*2/i+.38,x=Math.sin(w),L=Math.cos(w),P=x*h,z=L*u,g=(p%3-1)*.5+Math.sin(e*.7+v)*.13,T=ie(z*d-P*l,1.5+Math.cos(v+e*.42)*.33,a),_=ie(P*d+z*l,y*.91,a),M=ie(g,b*.9+.13,a);this.photoPosition.set(_*s,M*s,T).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);const $=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);const E=N(r*.48*this.gestureScale/$*f,13,this.phone?46:76);c.x=(this.photoPosition.x*.5+.5)*this.width,c.y=(-this.photoPosition.y*.5+.5)*this.height,c.radius=E,c.depth=this.photoPosition.z,c.active=s>.62&&this.state!=="tree";const I=E/45*(.28+s*.72),D=O(s,.14,.72)*ie(.58+.42*O(L,-1,.78),1,a),H=x*-25*(1-a);c.button.style.transform=`translate3d(${c.x-45}px,${c.y-45}px,0) perspective(450px) rotateY(${H}deg) scale(${I})`,c.button.style.opacity=D.toFixed(3),c.button.style.zIndex=Math.round((1-c.depth)*1e4)}}}async function ho(t){const e=document.createElement("canvas"),i=new Ri({clientWidth:720,clientHeight:760},e,{still:!0,fixedCount:156e3,dprScale:1/Math.min(devicePixelRatio,1.5)});try{return i.setColors(t.colors,!0),i.setTopper(t.topper,t.shape),i.setBackground(t.background),i.frame(i.started+1e3),await new Promise(s=>e.toBlob(s,"image/png"))}finally{i.renderer.dispose(),i.renderer.forceContextLoss()}}const po="http://www.w3.org/2000/svg",qi=/[，。！？；、：,.!?;:—…]/u,Qt=/\p{Script=Han}/u,fo=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Ui=t=>Array.from(fo.segment(t),({segment:e})=>e),it=document.createElement("canvas").getContext("2d"),Ii='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',mo={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},go={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function ce(t,e={},i){const s=document.createElementNS(po,t);for(const[a,r]of Object.entries(e))s.setAttribute(a,r);return i!==void 0&&(s.textContent=i),s}function vo(t,e,i,s){it.font=`${i}px ${Ii}`;const a=o=>it.measureText(o).width+(s?s*Array.from(o).length:0),r=[];for(const o of t.split(`
`)){let l="";const d=o.match(/\s+|[\p{Script=Han}][，。！？；、：…）》」』】,.!?;:]*|[^\s\p{Script=Han}]+/gu)??[];for(const h of d){l&&a(l+h)>e&&h.trim()&&(r.push(l.trimEnd()),l="");for(const u of a(h)>e?Ui(h):[h])l&&a(l+u)>e&&(r.push(l.trimEnd()),l=""),(l||u.trim())&&(l+=u)}r.push(l.trimEnd())}return r}function yo(t,e){const i=e?.[t];if(i)return i.map(r=>r.map(([o,l],d)=>`${d?"L":"M"}${(o/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=t.normalize("NFD")[0],a=go[s]||mo[s?.toLowerCase()];return a?a.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const xi=t=>qi.test(t)?255:Qt.test(t)?155:/^\s+$/u.test(t)?32:71;let wo=0;class bo{constructor(e){this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++wo,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;if(this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const s=ce("svg",{width:i,"aria-hidden":"true"}),a=ce("defs");s.append(a);const r=ce("g");s.append(r),this.container.append(s);const o=(u,f,p)=>{const c=f==="title",v=Qt.test(u),y=c?'"Cormorant", Georgia, serif':Ii,b=.055;let w=Math.min(v?39:40,i*.14)+(f==="from"?2:0);if(c){it.font=`57px ${y}`;const z=it.measureText(u);w=57*Math.min(1,(i-22)/(Math.max(z.width,z.actualBoundingBoxRight)+57*b*u.length))}w*=p;const x=c?w*b:v?w*-.085:0,L=Math.round(w*(c?1.24:v?1.32:1.25));return{title:c,family:y,size:w,height:L,spacing:x,lines:c?[u]:vo(u,i-16,w,x)}};let l=1;for(;l>.5;l*=.94){let u=8;for(const{text:f,role:p}of this.content){if(!f)continue;const{title:c,height:v,lines:y}=o(f,p,l);p==="from"&&(u+=11*l);for(const b of y)u+=b?v:v*.65;c&&(u+=7*l),p==="to"&&(u+=6*l)}if(u<=this.viewportHeight)break}let d=0,h=0;for(const{text:u,role:f}of this.content){if(!u)continue;const{title:p,family:c,size:v,height:y,spacing:b,lines:w}=o(u,f,l);f==="from"&&(d+=11*l);for(const x of w){if(!x){d+=y*.65,h+=225;continue}const L=`ink-${this.id}-${this.lines.length}`,P=ce("mask",{id:L,x:0,y:d-5,width:i,height:y+15,maskUnits:"userSpaceOnUse"}),z=ce("rect",{x:0,y:d-5,width:0,height:y+15,fill:"white"}),g=ce("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});P.append(z,g),a.append(P);const T=d+v*.9,_=ce("text",{x:8,y:T,"font-family":c,"font-size":v,"letter-spacing":b,class:`ink-${f}`,mask:`url(#${L})`,"xml:space":"preserve"},x);r.append(_);const M=[];let $=0;for(const E of Ui(x)){const I=_.getNumberOfChars(),D=_.getStartPositionOfChar(Math.min($,I-1))?.x??8,H=_.getEndPositionOfChar(Math.min($+E.length-1,I-1))?.x??D+v*.55;M.push({glyph:E,offset:$,start:D,end:H,from:h,duration:xi(E)}),h+=xi(E),$+=E.length}this.lines.push({label:_,completed:z,animated:g,letters:M,y:d,size:v,baseline:T,height:y,end:h,visible:-1}),d+=y,h+=140}p&&(d+=7*l),f==="to"&&(d+=6*l)}s.setAttribute("height",Math.max(18,d+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=h,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const s=Qt.test(i.glyph),a=Math.max(3,i.end-i.start),r=i.start-(s?0:e.size*.1),o=a+(s?0:e.size*.24),l=e.baseline-e.size*(s?.88:.74),d=e.size*(s?1:.8);this.strokeBox={x:r,top:l,width:o,height:d};let h=yo(i.glyph,this.medians);qi.test(i.glyph)&&(h=["M.27 .71Q.68 .68 .64 .94"]);for(const u of h){const f=ce("path",{d:u,transform:`translate(${r} ${l}) scale(${o} ${d})`,"stroke-width":s?.22:.31,visibility:"hidden"});e.animated.append(f);const p=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${p} ${p+.02}`),this.paths.push({path:f,length:p}),this.length+=p}}setElapsed(e){this.elapsed=e;let i;for(const c of this.lines){if(e>=c.end){c.visible!==c.letters.length&&(c.completed.setAttribute("width",this.width),c.animated.replaceChildren(),c.visible=c.letters.length);continue}const v=c.letters.findIndex(w=>e<w.from+w.duration),y=c.letters[v];if(!y)continue;const b=e>=y.from?v:-1;b!==c.visible&&(c.completed.setAttribute("width",b>0?y.start+c.size*.035:0),c.animated.replaceChildren(),c.visible=b),b>=0&&!i&&(i={line:c,letter:y})}if(!i)return;const{line:s,letter:a}=i;this.current!==a&&this.prepareGlyph(s,a);let r=this.length*Math.min(1,(e-a.from)/a.duration*1.08),o;for(const{path:c,length:v}of this.paths)c.setAttribute("visibility",r>.001?"visible":"hidden"),c.setAttribute("stroke-dashoffset",Math.max(0,v-r)),r>0&&(o={path:c,distance:Math.min(v,r)}),r-=v;if(!o)return;const l=o.path.getPointAtLength(o.distance),{x:d,top:h,width:u,height:f}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:d+l.x*u,y:h+l.y*f};const p=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));p>this.scrollTop&&(this.scrollTop=p,this.viewport.scrollTop=p),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function xo(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function Vo(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const Mo={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function U(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Mo[t]}</svg>`}const Mi=780,Oi={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function Lt(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function V(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${U(e)}</button>`}function ko(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${U("sparkle")}<span>Everlight</span></div>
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
          ${V("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${U("sparkle")}
              <select id="gift-palette" data-label="color">${Lt([...Object.keys(qe),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${U("moon")}
              <select id="gift-background" data-label="background">${Lt([...Object.keys(Ft),"custom"])}</select>
            </label>
            <label data-label="music">${U("volume")}
              <select id="gift-track" data-label="music">${Lt([...Object.keys($t),"custom"])}</select>
            </label>
            <label data-label="ink">${U("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(be).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${U("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(Oi).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${V("dock-toggle","sliders","settings")}
            ${V("play-audio","play","play")}
            ${V("gesture-toggle","hand","camera")}
            ${V("meteor-toggle","meteor","meteor")}
            ${V("shape-heart","heart","heart")}
            ${V("shape-burst","burst","burst")}
            ${V("view-reset","refresh","reset")}
            ${V("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${U("sparkle")}</div>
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
        ${V("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${V("memory-next","right","next")}
        ${V("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function So(t,e,i,s={}){const a=!!s.creator,r=!a&&matchMedia("(pointer: coarse) and (max-width: 900px)").matches;t.classList.add("everlight"),t.dataset.device=r?"phone":"desktop",r&&(t.dataset.card="hidden"),t.dataset.view=a?"studio":"gift",t.dataset.phase=a?"complete":"credit",t.innerHTML=ko(a);const o=n=>t.querySelector(`#${n}`),l=o("gift-stage"),d=t.querySelector(".gift-backdrop"),h=new bo(o("gift-letter")),u=o("memory-dialog"),f=o("gesture-dialog");i.offline&&location.protocol==="file:"&&(f.querySelector('[data-text="cameraFile"]').hidden=!1,f.querySelector('[data-text="cameraNote"]').hidden=!0,f.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(r||s.hosted)&&(o("gesture-toggle").hidden=!0);const p=o("gift-orbs"),c=o("gift-audio"),v=o("dock-settings"),y=o("swipe-hint"),b=matchMedia("(prefers-reduced-motion: reduce)").matches,w=o("meteor-toggle"),x=t.querySelector(".shooting-star");let L=!b,P,z,g=Fe(e),T={...s.custom},_=s.medians,M,$,E,I,D="tree",H=[],nt=-1,xe=null,jt=0,Vt=0,Wt=0,Nt;const ne=n=>n==="topper"?g.language==="zh"?"树顶装饰":"Tree topper":Ke(g.language,n);function lt(n,m){const k=ne(m);n.dataset.label=m,n.setAttribute("aria-label",k),n.closest(".dock-actions")?n.dataset.tooltip=k:n.tagName!=="LABEL"&&(n.title=k)}function Xt(){clearTimeout(P),z?.cancel()}function Ee(){Xt(),w.setAttribute("aria-pressed",String(L)),!(!L||document.hidden)&&(P=setTimeout(()=>{Ee();const n=14+Math.random()*42,m=Math.random()<.5?n:180-n,k=22+Math.random()*20,A=Math.cos(m*Math.PI/180)*k,Q=Math.sin(m*Math.PI/180)*k,W=m+180;x.style.left=`${8+Math.random()*84}%`,x.style.top=`${4+Math.random()*42}%`,x.style.width=`${70+Math.random()*150}px`,z=x.animate([{transform:`translate3d(0, 0, 0) rotate(${W}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${A}vw, ${Q}vw, 0) rotate(${W}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}w.addEventListener("click",()=>{L=!L,Ee()}),document.addEventListener("visibilitychange",Ee),window.addEventListener("pagehide",Xt),window.addEventListener("pageshow",Ee),Ee();function Yt(){document.documentElement.lang=g.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(m=>{m.textContent=ne(m.dataset.text)}),t.querySelectorAll("[data-label]").forEach(m=>lt(m,m.dataset.label));for(const m of p.children)m.setAttribute("aria-label",vt(Number(m.dataset.index)));const n={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(const m of o("gift-ink").options)n[m.value]&&(m.textContent=ne(n[m.value]));r&&(o("credit-open").textContent=ne("tapGift"));for(const m of o("gift-topper").options)m.textContent=Oi[m.value][g.language==="zh"?1:0];dt(),a||(document.title=g.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let Qe;function Ge(){h.update(ks(g),_),I==="awaiting-letter"?h.start():E===void 0&&h.finish()}async function ct(n){const m=++jt,k=await(n==="custom"?T.background:i.url(Ft[n]));m===jt&&(t.dataset.background=n,k&&d.style.setProperty("--scenery",`url("${k}")`),M?.setBackground(n))}async function He(n,m=!1){const k=++Wt,A=await(n==="custom"?T.music:i.url($t[n]));if(!(k!==Wt||!A)){if(c.getAttribute("src")!==A&&(c.src=A),!m)return!1;try{return await c.play(),!0}catch(Q){return Q.name!=="NotAllowedError"&&Me("muteError"),!1}}}let ut;async function Zt(){cancelAnimationFrame(ut),c.volume=0;const n=await He(g.track,!0),m=performance.now(),k=A=>{c.volume=Math.max(0,Math.min(1,(A-m)/2e3)),c.volume<1&&(ut=requestAnimationFrame(k))};return n?ut=requestAnimationFrame(k):c.volume=1,n}let ht=!1;async function Jt(){if(await Zt()||b){Ne();return}Ne(),ht=!0,t.dataset.gate="waiting",o("credit-open").hidden=!1;const n=m=>{m.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(m.key)||(window.removeEventListener("pointerdown",n,!0),window.removeEventListener("keydown",n,!0),ht=!1,delete t.dataset.gate,o("credit-open").hidden=!0,Zt(),Ne())};window.addEventListener("pointerdown",n,!0),window.addEventListener("keydown",n,!0)}function Me(n){const m=o("input-status");m.textContent=n?ne(n):"",m.hidden=!n}function dt(){const n=o("play-audio"),m=c.paused?"play":"pause";n.innerHTML=U(m),n.toggleAttribute("data-playing",!c.paused),lt(n,m)}function Zi(){t.style.setProperty("--ink",g.ink),o("gift-ink").value=Object.keys(be).find(n=>be[n]===g.ink)??"custom",o("gift-ink-color").value=g.ink}function pt(){Zi(),o("gift-palette").value=g.palette,o("gift-low").value=g.colors[0],o("gift-high").value=g.colors[1],o("gift-colors").hidden=g.palette!=="custom";for(const[n,m,k]of[["gift-background","background",g.background],["gift-track","music",g.track],["gift-topper","shape",g.topper]]){const A=o(n);A.querySelector('option[value="custom"]').hidden=m==="shape"?!g.shape.length&&!T.shape?.length:!T[m],A.value=k}}let Kt=g.shape;const je=()=>T.shape?.length?T.shape:Kt;function ge(n){g=Fe({...g,...n,shape:je()}),pt(),s.onSettings?.(g)}function Ji(){b||E!==void 0||I==="awaiting-letter"||(Qe=void 0,h.start(),E=performance.now()-Ze-Mi,Z("writing"))}function Ve(n){const m=D==="cloud"&&n==="tree";D=n,m&&Ji(),t.dataset.shape=n,M?.setState(n),p.inert=n==="tree",o("shape-heart").setAttribute("aria-pressed",String(n==="heart")),o("shape-burst").setAttribute("aria-pressed",String(n==="cloud"));const k=n==="cloud"?"gather":"burst";lt(o("shape-burst"),k),gt(),We(null)}function We(n){xe!==n&&(xe?.classList.remove("targeted"),xe=n,xe?.classList.add("targeted"))}const ft=new Li(We),mt=new Es({onPose(n){if(!f.open){if(u.open){n==="fist"&&u.close();return}n==="palm"&&D==="cloud"&&xe?Xe(Number(xe.dataset.index)):n==="palm"?le("cloud"):n==="fist"?le("tree"):n==="peace"&&le("heart")}},onOrbit(n,m){M?.orbitBy(n,m)},onScale(n){M?.scaleBy(n)},onLost(){ft.reset(),We(null)}});function Ki(n){if(n==="ready"){t.dataset.camera="ready",o("gesture-status").textContent=ne("ready");return}ke(),Me(n)}function ke(){$?.stop(),$=void 0,t.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,mt.lose()}function es(){ke(),Me(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=ne("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",$=new Ts(o("gesture-video"),async()=>{const[n,m,k,A]=await Promise.all([i.url(i.offline?Ye.worker:bs),i.url(Ye.loader),i.url(Ye.wasm),i.url(Ye.model)]);return{worker:n,settings:{loader:m,wasm:k,model:A}}},Ki,(n,m)=>mt.receive(n,m,D==="cloud",u.open)),$.start()}function ts(n,m){if(!$||!M)return;const k=mt.frame(n,m),A=o("gesture-cursor");if(A.hidden=!k||D!=="cloud"||u.open,A.hidden){ft.reset();return}const Q=k.x*M.width,W=k.y*M.height;A.style.transform=`translate(${Q}px, ${W}px)`;const te=M.findOrb(Q,W);ft.update(te??null,n)}function gt(){y.hidden=!r||t.dataset.card!=="hidden"||D!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(I)}function ei(n){t.dataset.card=n?"shown":"hidden",n&&I==="awaiting-letter"&&(E=performance.now()-Ze,Z("letter-in")),gt()}function Z(n){I!==n&&(I=n,t.dataset.phase=n,o("show-credit").hidden=n!=="credit"&&n!=="dissolve",o("skip-show").hidden=n==="complete"||n==="awaiting-letter",gt(),n==="complete"&&(Qe=void 0,h.finish(),o("letter-scroll").scrollTop=0))}function Ne(){if(Me(),Ve("tree"),b){Ce();return}E=performance.now(),M?.replay(E),Qe=void 0,h.start(),Z("credit")}function Ce(){E=void 0,M?.skip(),Z("complete")}function ti(n){const m=Math.min(.05,(n-(Nt??n))/1e3);if(Nt=n,ht&&E!==void 0&&(E=n,M&&(M.showStart=n)),E!==void 0&&!document.hidden){const k=n-E;if(k<tt-200)Z("credit");else if(k<tt+100)Z("dissolve");else if(k<Ze)Z("climb");else if(r&&t.dataset.card==="hidden"&&!["letter-in","writing"].includes(I))E=void 0,Z("awaiting-letter");else if(k<Ze+Mi)Z("letter-in");else{Z("writing"),Qe??=n;const A=n-Qe;h.setElapsed(A),A>=(h.total??2e3)&&Ce()}}ts(n,m),requestAnimationFrame(ti)}function le(n){(E!==void 0||I==="awaiting-letter")&&Ce(),Ve(n)}const vt=n=>`${ne("photo")} ${n+1}`;function Xe(n){if(!H[n])return;nt=n;const m=o("memory-image");m.src=H[n],m.alt=vt(n),o("memory-counter").value=`${n+1} / ${H.length}`,o("memory-previous").hidden=o("memory-next").hidden=H.length<2,u.open||u.showModal()}async function ii(n){const m=++Vt,k=(await Promise.all(n.map(Q=>typeof Q=="object"?Q.url:i.url(Q)))).filter(Boolean);if(m!==Vt)return;H=k;const A=H.map((Q,W)=>{const te=document.createElement("button");te.type="button",te.className="memory-orb",te.dataset.index=W,te.setAttribute("aria-label",vt(W));const yt=new Image;return yt.src=Q,yt.alt="",te.append(yt),te.addEventListener("click",()=>Xe(W)),te});p.replaceChildren(...A),M?.setOrbs(A)}function is(n,m,k={}){const A=g,Q=T;T={...T,...k},g=Fe(n),g.shape.length&&(Kt=g.shape),A.language!==g.language&&Yt(),(A.topper!==g.topper||g.topper==="custom"&&Q.shape!==T.shape)&&M?.setTopper(g.topper,je()),M?.setColors(g.colors),pt(),Ge(),(A.background!==g.background||Q.background!==T.background)&&ct(g.background),(A.track!==g.track||Q.music!==T.music)&&c.hasAttribute("src")&&He(g.track,!c.paused),m&&ii(m)}o("gift-palette").addEventListener("change",n=>{const m=n.target.value,k=qe[m]??g.colors;ge({palette:m,colors:k}),M?.setColors(k)});for(const n of["gift-low","gift-high"])o(n).addEventListener("input",()=>{const m=[o("gift-low").value,o("gift-high").value];ge({colors:m,palette:"custom"}),M?.setColors(m)});o("gift-ink").addEventListener("change",n=>{be[n.target.value]?ge({ink:be[n.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",n=>ge({ink:n.target.value})),o("gift-background").addEventListener("change",n=>{ge({background:n.target.value}),ct(g.background)}),o("gift-track").addEventListener("change",n=>{ge({track:n.target.value}),He(g.track,!c.paused)}),o("gift-topper").addEventListener("change",n=>{ge({topper:n.target.value}),M?.setTopper(g.topper,je())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{v.hidden=!v.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!v.hidden))}),o("play-audio").addEventListener("click",()=>{Me(),c.paused?He(g.track,!0):c.pause()}),c.addEventListener("play",dt),c.addEventListener("pause",dt),c.addEventListener("error",()=>Me("muteError")),o("skip-show").addEventListener("click",Ce),o("replay-show").addEventListener("click",Ne),o("shape-heart").addEventListener("click",()=>le(D==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>le(D==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>M?.resetView()),o("gesture-toggle").addEventListener("click",()=>$?ke():f.showModal()),o("start-camera").addEventListener("click",()=>{f.close(),es()}),o("stop-camera").addEventListener("click",ke),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>f.close()),o("memory-close").addEventListener("click",()=>u.close()),o("memory-previous").addEventListener("click",()=>Xe((nt+H.length-1)%H.length)),o("memory-next").addEventListener("click",()=>Xe((nt+1)%H.length)),u.addEventListener("click",n=>{n.target===u&&u.close()}),u.addEventListener("keydown",n=>{n.key==="ArrowLeft"&&o("memory-previous").click(),n.key==="ArrowRight"&&o("memory-next").click()}),u.addEventListener("close",()=>We(null));const Se=o("gift-world"),ee=new Map;let Be,Te,si=-1/0;const oi=()=>{const[n,m]=[...ee.values()];return Math.hypot(n.x-m.x,n.y-m.y)};Se.addEventListener("pointerdown",n=>{$||n.button!==0||(Se.setPointerCapture(n.pointerId),ee.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t0:n.timeStamp}),Be=ee.size===2?oi():void 0)}),Se.addEventListener("pointermove",n=>{if(!M||$)return;const m=ee.get(n.pointerId);if(!m){M.pointer=(n.offsetX/l.clientWidth-.5)*2;return}const[k,A]=[n.clientX-m.x,n.clientY-m.y];if(m.x=n.clientX,m.y=n.clientY,ee.size===2&&Be){const Q=oi();M.zoomBy(-Math.log(Q/Be)/85e-5),Be=Q}else ee.size===1&&(r?Math.abs(m.x-m.x0)>Math.abs(m.y-m.y0)&&M.orbitBy(k/l.clientWidth,0):M.orbitBy(k/l.clientWidth,A/l.clientHeight))});const ss=n=>{const m=ee.get(n.pointerId);if(!m||(ee.delete(n.pointerId),Be=void 0,n.type!=="pointerup"||n.pointerType!=="touch"||ee.size))return;const k=Math.hypot(n.clientX-m.x0,n.clientY-m.y0);n.timeStamp-m.t0<280&&k<14&&(Te&&n.timeStamp-Te.t<340&&Math.hypot(n.clientX-Te.x,n.clientY-Te.y)<40?(Te=void 0,si=n.timeStamp,le(D==="cloud"?"tree":"cloud")):Te={t:n.timeStamp,x:n.clientX,y:n.clientY})};for(const n of["pointerup","pointercancel","lostpointercapture"])Se.addEventListener(n,ss);if(r){let n;y.addEventListener("click",()=>ei(!0)),t.addEventListener("touchstart",m=>{n=m.touches.length===1?{x:m.touches[0].clientX,y:m.touches[0].clientY,t:m.timeStamp}:void 0},{passive:!0}),t.addEventListener("touchend",m=>{const k=m.changedTouches[0];if(!n||!k||m.touches.length)return;const A=k.clientX-n.x,Q=k.clientY-n.y,W=m.timeStamp-n.t>900;n=void 0,!(W||Math.abs(Q)<56||Math.abs(Q)<Math.abs(A)*1.6)&&(["credit","dissolve","climb"].includes(I)||u.open||ei(Q<0))},{passive:!0})}l.addEventListener("wheel",n=>{!M||n.ctrlKey||n.target.closest(".gift-dock")||(n.preventDefault(),M.zoomBy(n.deltaY*(n.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",n=>{n.timeStamp-si<800||!$&&!n.target.closest("button, .gift-dock")&&le(D==="cloud"?"tree":"cloud")}),Se.addEventListener("contextmenu",n=>{$||(n.preventDefault(),le(D==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",ke);function ai(n){t.dataset.view=n?"preview":"studio",o("leave-preview").hidden=!n,n?Jt():(Ce(),ke(),Ve("tree"),c.pause())}o("leave-preview")?.addEventListener("click",()=>ai(!1)),Yt(),pt(),Ge(),Ve("tree"),ct(g.background),ii(g.photos),a||Jt();const os=xs(i).then(()=>Ge());return requestAnimationFrame(ti),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{M=new Ri(l,Se,{...s.performance,phone:r}),M.setTopper(g.topper,je()),M.setColors(g.colors,!0),M.setBackground(g.background),M.setState(D),M.setOrbs([...p.children]),E!==void 0&&M.replay(E),s.profile&&s.profile(M)}catch(n){console.warn(n),o("stage-error").hidden=!1}})),{preview:ai,setData:is,setMedians(n){_=n,Ge()},fontsReady:os,get data(){return g}}}const To="everlight-card",Gi="photos",Ie="media";let Pt;function Ao(){return Pt??=new Promise((t,e)=>{const i=indexedDB.open(To,2);i.onupgradeneeded=s=>{s.oldVersion<1&&i.result.createObjectStore(Gi,{keyPath:"id"}),s.oldVersion<2&&i.result.createObjectStore(Ie)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw Pt=null,t}),Pt}async function fe(t,e,i=Gi){const s=await Ao();return new Promise((a,r)=>{const o=s.transaction(i,t),l=e(o.objectStore(i));o.oncomplete=()=>a(l?.result),o.onabort=()=>r(o.error)})}function Lo(){return fe("readonly",t=>t.getAll())}function Po(t){return fe("readwrite",e=>t.forEach(i=>e.put(i)))}function zo(t){return fe("readwrite",e=>e.delete(t))}function Eo(){return fe("readwrite",t=>t.clear())}function Qo(){return fe("readonly",t=>t.get("background"),Ie)}function Co(t){return fe("readwrite",e=>e.put(t,"background"),Ie)}function Bo(){return fe("readonly",t=>t.get("music"),Ie)}function _o(t){return fe("readwrite",e=>e.put(t,"music"),Ie)}async function Hi(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),s=Math.min(1,e/Math.max(i.width,i.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i.width*s)),a.height=Math.max(1,Math.round(i.height*s)),a.getContext("2d").drawImage(i,0,0,a.width,a.height),i.close();const r=await new Promise(o=>a.toBlob(o,"image/webp",.87));if(!r)throw new Error("Photo encoding failed");return r}async function $o(t,e){const i=await Hi(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),a=>a.toString(16)).join("-"),name:t.name,order:e,blob:i}}const Fo=document.getElementById("app"),ji="everlight-letter",Do=new URL("/everlight/",document.baseURI),qt={url:t=>new URL(t,Do).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},Ro={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function qo(){try{return JSON.parse(localStorage.getItem(ji))??{}}catch{return{}}}let ue=qo(),X=ue.language==="zh"?"zh":"en",B=Fe({...ue,colors:ue.colors??qe.rose,background:ue.background||"night"}),he=[],R={shape:B.shape},Ut=!1,G=!1,K=!1,q="",Vi,zt;const Re=t=>Ro[t]?.[X==="zh"?1:0]??"",at=So(Fo,B,qt,{creator:!0,onSettings(t){B=t,Ot(),Wi()},...Uo()});function Uo(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const ki=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,Et=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${U(e)}<span data-studio="${i}"></span></button>`,rt=document.getElementById("studio-slot");rt.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${ki("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${ki("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(be).map(([t,e])=>`<button type="button" class="ink-swatch" data-ink="${e}" style="--swatch:${e}"><span data-studio="${t}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${U(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${Et("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${Et("add-background","moon","background")}
        ${Et("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    </div>
    <div class="studio-footer">
      <div class="studio-actions">
        <button type="button" class="studio-quiet" id="studio-preview">${U("play")}<span data-studio="preview"></span></button>
        <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${U("arrow")}</button>
      </div>
      <p class="studio-status" id="studio-status" role="status" hidden></p>
      <p class="studio-privacy">${U("lock")}<span data-studio="privacy"></span></p>
    </div>
  </form>`;const S=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])S(t).value=typeof ue[e]=="string"?ue[e]:"";let Oe=ot.templates.find(({id:t,[X]:e})=>t===ue.template&&e===S("message").value)?.id;function It(){return Fe({...B,language:X,to:S("recipient").value,message:S("message").value,signature:S("signature").value,shape:R.shape})}function Wi(){try{const t=It();localStorage.setItem(ji,JSON.stringify({language:X,to:S("recipient").value,message:S("message").value,signature:S("signature").value,template:Oe,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track,ink:t.ink}))}catch{}}function de(){S("export-gift").disabled=!Ut||G||K,S("studio-preview").disabled=G||K,S("studio-status").hidden=!q&&!K,S("studio-status").textContent=Re(K?"working":q),S("add-background").classList.toggle("attached",!!R.backgroundBlob),S("add-music").classList.toggle("attached",!!R.musicBlob)}function Io(){rt.querySelectorAll("[data-ink]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.ink===B.ink))),S("studio-ink").value=B.ink}function Ot(){Io(),rt.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===B.topper))})}function Ni(){rt.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=Re(e.dataset.studio)});const t=S("blessing-template");t.setAttribute("aria-label",Re("template")),t.replaceChildren(new Option(Re("template"),""),...ot.templates.map(e=>new Option(e.label[X],e.id))),t.value=Oe||"",S("studio-language").textContent=X==="zh"?"English":"中文",document.title=X==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",de(),Ot()}function me(t=!1){B=It(),Wi(),at.setData(B,t?he:void 0,{background:R.background,music:R.music,shape:R.shape}),Ot()}function Oo(){const t=S("studio-photos"),e=he.map((i,s)=>{const a=document.createElement("div"),r=new Image;r.src=i.url,r.alt="";const o=document.createElement("button");return o.type="button",o.dataset.removePhoto=i.id,o.innerHTML=U("close"),o.setAttribute("aria-label",`${Re("remove")} ${s+1}`),a.append(r,o),a});t.replaceChildren(...e),S("clear-photos").hidden=!he.length}function Gt(){return zt??=qt.blob(ws).then(xo).then(t=>(Vi=t,at.setMedians(t),t)).catch(t=>{throw zt=void 0,t}),zt}function st(t,e){R[t]&&URL.revokeObjectURL(R[t]),R[t]=e?URL.createObjectURL(e):void 0,R[`${t}Blob`]=e}function ze(){me(!0),Oo(),de()}const Ht=Promise.allSettled([Lo(),Qo(),Bo()]).then(([t,e,i])=>{if(t.status==="fulfilled"?he=t.value.sort((s,a)=>s.order-a.order).map(s=>({...s,url:URL.createObjectURL(s.blob)})):q="storage",e.status==="fulfilled"&&e.value){if(st("background",e.value),B.background==="night"&&!ue.background)try{localStorage.getItem("everlight-background")==="custom"&&(B.background="custom")}catch{}}else B.background==="custom"&&(B.background="night");i.status==="fulfilled"&&i.value?.blob?(st("music",i.value.blob),R.musicExtension=i.value.extension):B.track==="custom"&&(B.track="track1"),Ut=!0,ze()});async function Xi(t){if(!(!t.length||G||K)){G=!0,q="",de();try{await Ht;const e=[];for(const[i,s]of Array.from(t).entries())try{e.push(await $o(s,Date.now()+i))}catch{q="badImage"}try{await Po(e)}catch{q="storage"}he.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{G=!1,ze()}}}async function Yi(t){if(!(G||K)){G=!0,de();try{await Ht,t?await zo(t):await Eo(),he=he.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{q="storage"}finally{G=!1,ze()}}}for(const t of["recipient","message","signature"])S(t).addEventListener("input",()=>{t==="message"&&(Oe=void 0,S("blessing-template").value=""),me()});S("studio-language").addEventListener("click",()=>{X=X==="en"?"zh":"en";const t=ot.templates.find(({id:e})=>e===Oe);t&&(S("message").value=t[X]),Ni(),ze()});S("blessing-template").addEventListener("change",t=>{const e=ot.templates.find(({id:i})=>i===t.target.value);e&&(Oe=e.id,S("message").value=e[X],me())});S("studio-inks").addEventListener("click",t=>{const e=t.target.closest("[data-ink]")?.dataset.ink;e&&(B.ink=e,me())});S("studio-ink").addEventListener("input",t=>{B.ink=t.target.value,me()});S("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?S("shape-file").click():(B.topper=e,me()))});S("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){G=!0,de();try{R.shape=await Xs(e),B.topper="custom",q=""}catch{q="badShape"}finally{G=!1,ze()}}});S("add-photos").addEventListener("click",()=>S("photo-input").click());S("photo-input").addEventListener("change",t=>{Xi(Array.from(t.target.files)),t.target.value=""});S("add-photos").addEventListener("dragover",t=>t.preventDefault());S("add-photos").addEventListener("drop",t=>{t.preventDefault(),Xi(t.dataTransfer.files)});S("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&Yi(e.dataset.removePhoto)});S("clear-photos").addEventListener("click",()=>Yi());for(const t of["background","music"])S(`add-${t}`).addEventListener("click",()=>S(`custom-${t}`).click()),S(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||G||K)){G=!0,de(),q="";try{if(await Ht,t==="background"){const s=await Hi(i,1920);st(t,s),B.background="custom",await Co(s).catch(()=>{q="storage"})}else{const{audioExtension:s}=await _t(async()=>{const{audioExtension:r}=await import("./export-folder-Ds1KZgsh.js");return{audioExtension:r}},__vite__mapDeps([0,1,2])),a=s(i);if(!a)throw new Error("Unsupported audio");st(t,i),R.musicExtension=a,B.track="custom",await _o({blob:i,extension:a}).catch(()=>{q="storage"})}}catch{q=t==="music"?"badAudio":"badImage"}finally{G=!1,ze()}}});S("studio-preview").addEventListener("click",()=>{me(),Gt().catch(()=>{}),at.preview(!0)});S("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!(G||K||!Ut)){q="",K=!0,de();try{const e=It(),i=[...he],s={background:e.background==="custom"?R.backgroundBlob:void 0,music:e.track==="custom"?R.musicBlob:void 0,musicExtension:R.musicExtension},[{exportFolder:a},r,o]=await Promise.all([_t(()=>import("./export-folder-Ds1KZgsh.js"),__vite__mapDeps([0,1,2])),Gt(),ho(e).catch(l=>{console.warn("Could not capture poster artwork.",l)})]);await a(e,i,s,r,qt,o),q="done"}catch(e){console.error(e),q="exportError"}finally{K=!1,de()}}});Ni();me();Vi||Gt().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&at.preview(!0);export{jo as a,Ft as b,Ms as c,ys as f,Fe as g,ks as l,Vo as s,$t as t,Ye as v};
