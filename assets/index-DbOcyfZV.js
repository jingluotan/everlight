const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-CoLHzmdg.js","assets/three-renderer-CRCbX0cq.js","assets/three-core-BiyTx0_b.js"])))=>i.map(i=>d[i]);
import{W as Ri}from"./three-renderer-CRCbX0cq.js";import{aJ as ui,cg as Ii,V as A,ch as St,o as Ze,ci as Ui,av as B,au as J,bE as ee,c1 as hi,cj as qe,d as Gi,ay as Vi,m as tt,ah as Kt,H as Wi,i as pe,a as Ni,P as Xi,ck as Ki,cl as ze}from"./three-core-BiyTx0_b.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const Yi="modulepreload",Zi=function(t){return"/everlight/"+t},Yt={},Lt=function(e,i,o){let a=Promise.resolve();if(i&&i.length>0){let u=function(c){return Promise.all(c.map(m=>Promise.resolve(m).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),l=n?.nonce||n?.getAttribute("nonce");a=u(i.map(c=>{if(c=Zi(c),c in Yt)return;Yt[c]=!0;const m=c.endsWith(".css"),d=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const h=document.createElement("link");if(h.rel=m?"stylesheet":Yi,m||(h.as="script"),h.crossOrigin="",h.href=c,l&&h.setAttribute("nonce",l),document.head.appendChild(h),m)return new Promise((p,w)=>{h.addEventListener("load",p),h.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(n){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=n,window.dispatchEvent(l),!l.defaultPrevented)throw n}return a.then(n=>{for(const l of n||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})},Ji=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],it={templates:Ji},es={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},ts="fonts/hanzi-medians.bin",is="art/parchment.webp",Ne={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},ss="vision/hand-worker.mjs",Mo=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function os(t){return Promise.allSettled(Object.entries(es).map(async([e,i])=>{const o=await t.url(i);if(!o)return;const a=new FontFace(e,`url("${o}")`);document.fonts.add(await a.load())}))}const Tt={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},De={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},At={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},as={subtitle:["Gift studio","贺卡工作室"],title:["Merry Christmas","圣诞快乐"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],edition:["A Christmas letter","一封圣诞来信"],seal:["Everlight","冬日星光"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function $e(t,e){return as[e]?.[t==="zh"?1:0]??""}function di(t){const e=t.language;return[{role:"title",text:$e(e,"title")},{role:"to",text:t.to?e==="zh"?`亲爱的${t.to}：`:`Dear ${t.to},`:$e(e,"dedication")},{role:"message",text:t.message||$e(e,"blessing")},{role:"from",text:t.signature||$e(e,"signature")}]}const Pt=30,pi=t=>Array.from(new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(t),({segment:e})=>e),fi=t=>/[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(t),Ye=t=>fi(t)?1:/\s/u.test(t)?.2:/[\p{P}]/u.test(t)?.5:.4,mi=t=>pi(t).reduce((e,i)=>e+Ye(i),0);function rs(t,e){const i=[];let o=[],a=0,s=e;for(const n of pi(t)){if(a+Ye(n)>s+1e-6&&o.length){let l=o.length;if(!fi(n)&&!/\s/u.test(n)){for(let u=o.length-1;u>o.length*.6;u--)if(/\s/u.test(o[u])){l=u+1;break}}i.push(o.slice(0,l).join("").trim()),o=o.slice(l),a=o.reduce((u,c)=>u+Ye(c),0),s=Pt}o.push(n),a+=Ye(n)}return(o.join("").trim()||!i.length)&&i.push(o.join("").trim()),i}function gi(t){const[e,i,o,a]=di(t),s=rs(o.text,Math.max(6,Pt-mi(i.text)));return s.map((n,l)=>[...l?[]:[e,i],{role:"message",text:n},...l===s.length-1?[a]:[]])}const dt=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",pt=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),ns=["star","heart","snowflake","custom"];function _e(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(a=>Array.isArray(a)&&a.length===2&&a.every(s=>Number.isFinite(s)&&Math.abs(s)<=1)):[],i=ns.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"heart",o=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(a=>/^#[0-9a-f]{6}$/i.test(a))?[...t.colors]:De.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:dt(t.to,64),message:dt(t.message,600),signature:dt(t.signature,64),topper:i,shape:e,colors:o,palette:pt(De,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:pt(At,t.background)||t.background==="custom"?t.background:"night",track:pt(Tt,t.track)||t.track==="custom"?t.track:"track1",photos:Array.isArray(t.photos)?t.photos.filter(a=>/^photo-\d+$/u.test(a)):[]}}function Zt(t){t?.getTracks().forEach(e=>e.stop())}class ls{constructor(e,i,o,a){this.video=e,this.resolveSource=i,this.onState=o,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const o=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(o?"cameraDenied":"cameraUnavailable")}if(this.closed)return Zt(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:i})=>{this.worker!==e||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await Lt(async()=>{const{createHandDetector:o}=await import("./hand-model-BcvwF899.js");return{createHandDetector:o}},[]);if(this.closed)return;const i=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(e,i)}queueFrame(){const e=i=>{if(this.closed)return;const o=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=o&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:o}=this.detector.detectForVideo(this.video,e);this.deliver(o,e)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,e))}async sendFrame(e,i){let o;try{if(o=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:o,time:i},[o]),o=void 0}catch{this.worker===e&&this.useMainThread()}finally{o?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Zt(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const cs=300,Z=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function Jt(t,e,i){const o=e.x-t.x,a=e.y-t.y,s=(e.z??0)-(t.z??0),n=i.x-e.x,l=i.y-e.y,u=(i.z??0)-(e.z??0),c=Math.hypot(o,a,s)*Math.hypot(n,l,u);return c?(o*n+a*l+s*u)/c:-1}function us(t){if(!t||t.length!==21)return null;const e=t[0],i=Z(t[5],t[17]),o=Z(e,t[9]);if(o<.025)return null;const[a,s,n,l]=[5,9,13,17].map(c=>{const[m,d,h,p]=t.slice(c,c+4);return Jt(m,d,p)>.54&&Jt(d,h,p)>.36&&Z(e,p)>Z(e,d)+o*.12}),u=Z(t[8],t[12])>i*.29;return a&&s&&n&&l?"palm":a&&s&&!n&&!l&&u?"peace":a&&!s&&!n&&!l?"point":!a&&!s&&!n&&!l&&[8,12,16,20].every(c=>Z(t[c],t[9])<o*.9)?"fist":null}class vi{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=cs&&(this.sent=!0,this.trigger(e))}}const ei=200,hs=.035,ds=t=>Math.max(0,Math.min(1,t));function ti(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,o)=>i+t[o].x,0)/e.length,y:e.reduce((i,o)=>i+t[o].y,0)/e.length}}class ps{constructor({onPose:e,onOrbit:i,onScale:o,onLost:a}){this.hold=new vi(e),this.onOrbit=i,this.onScale=o,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,o,a){this.lastSample!==null&&i-this.lastSample>ei&&this.lose();const s=e.filter(d=>d.length===21),n=Math.min(s.length,2);if(this.lastSample=i,n!==this.topology&&(this.reanchor(),this.topology=n,this.topologySince=i,n||this.onLost()),!n||i-this.topologySince<65)return;const l=ti(s[0]);if(n===2){const d=Math.max(.1,Z(l,ti(s[1])));!a&&this.span&&Math.abs(Math.log(d/this.span))>.025&&(this.onScale(d/this.span),this.span=d),this.span??=d;return}const u=us(s[0]),c=o&&u==="point";if(u!==this.lastPose&&(this.firedPose=null),this.lastPose=u,this.anchor??=l,this.center??=l,Z(l,this.anchor)>hs){const d=i<this.movingUntil?this.center:this.anchor;!c&&!a&&this.onOrbit(l.x-d.x,l.y-d.y),this.anchor=l,this.movingUntil=i+110}else i<this.movingUntil&&Z(l,this.center)>.009&&(!c&&!a&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=i+110);this.center=l;const m=i>=this.movingUntil&&u!=="point"&&u!==this.firedPose;if(this.hold.update(m?u:null,i),this.hold.sent&&(this.firedPose=u),c){const d=s[0][8],h=p=>ds((p-.12)/.76);this.pointTarget={x:h(1-d.x),y:h(d.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>ei&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const o=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*o,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*o,this.cursor}}const fs=1e6,ue=1e3,ms=new ui(2,2),ft=new Ii,gs=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,ii=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn;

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
    float tier = fract(h * 8.);
    float r = 2.76 * pow(1. - h, .87) * (.73 + .27 * pow(1. - tier, 2.));
    if (kind < .11) {
      r = 2.77 * pow(1. - h, .88) + .11;
      angle = h * TAU * 4.65 + .27 + (noise.z - .5) * (.18 + h * .17);
    } else if (kind > .965) {
      r = .3 + 3.4 * h;
      y = -3.46 + noise.z * .15;
      h *= .095;
    } else {
      r *= (.60 + .44 * pow(random(id + 53101u), .44))
        * (1. + .10 * sin(angle * 10. + h * 51.) + .045 * cos(angle * 21.));
      y += (random(id + 8443u) - .5) * .12;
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
    float swirl = a + uTurn + noise.y * 2.2;
    float orbit = .65 + 3.34 * pow(noise.y, .73);
    vec3 cloud = vec3(cos(swirl) * orbit, (random(id + 13221u) - .5) * 5.9, sin(swirl) * orbit);
    cloud += vec3(sin(uTime*.56 + a*11.), cos(uTime*.72 + a*3.), sin(uTime*.62 + a*4.)) * .17;
    return vec4(tree * uWeights.x + heart * uWeights.y + cloud * uWeights.z,
      mix(1., appeared, uWeights.x));
  }`;function mt(t,e,i=!1){const o=new St,a=new J({glslVersion:hi,uniforms:e,vertexShader:gs,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?ee:Vi,transparent:i}),s=new tt(ms,a);return s.frustumCulled=!1,o.add(s),o}function gt(t,e,i){return new Gi(t,e,{depthBuffer:!1,...i})}class vs{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new A(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new A(.69,.11,.34)},uHigh:{value:new A(1,.73,.4)},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>gt(ue,ue,{type:Wi,minFilter:Kt,magFilter:Kt})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=mt(`${ii}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${ue} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new St,this.glowScene.add(this.glow),this.glowBuffer=gt(1,1),this.blurBuffer=gt(1,1);const o=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Ze}},this.spread=mt(o,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Ze}},this.composite=mt(o.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(e){const i=new Ui;i.setAttribute("position",new B(new Float32Array(3),3)),i.instanceCount=0;const o={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},a=new J({uniforms:o,glslVersion:hi,transparent:!0,blending:ee,depthTest:!1,depthWrite:!1,vertexShader:`${ii}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${ue}, index / ${ue}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          bool ribbon = noise.x < .11;
          bool jewel = noise.x > .945 && noise.x < .953;
          float sparkling = pow(.54 + .46 * sin(uTime * (1.8 + noise.z * 4.) + noise.x * 91.), 4.);
          float size = jewel ? (2.8 + 3.0 * sparkling) : (ribbon ? 1.67 : 1.15) + noise.z * .75;
          float opacity = (jewel ? .95 : ribbon ? .51 : .36) * (.69 + .55 * sparkling);
          if (uGlow) {
            size = (jewel ? 30. : ribbon ? 15. : 7.) * uGlowDpr;
            opacity = (jewel ? .25 : ribbon ? .108 : .028) * max(.19, density);
          } else {
            size *= uDpr * max(.61, density);
            opacity *= max(.38, density);
          }
          gl_PointSize = max(1., size * clamp(15. / -eye.z, .6, 1.8));
          vec3 color = mix(uLow, uHigh, clamp(noise.y * .37 + noise.z * .19 + (ribbon ? .50 : .03), 0., 1.));
          if (jewel) color = mix(color, vec3(1., .93, .78), .73);
          light = vec4(color, opacity * p.w);
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),s=new qe(i,a);return s.frustumCulled=!1,s}resize(e,i,o,a){this.uniforms.uDpr.value=o,this.glow.material.uniforms.uGlowDpr.value=a*o,this.glowBuffer.setSize(Math.ceil(e*o*a),Math.ceil(i*o*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,o,a,s){const n=this.renderer;if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,ue,Math.ceil(o/ue)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,s)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,n.setRenderTarget(l),n.render(this.simulation,ft),this.uniforms.uPositions.value=l.texture,this.previousCount=o,this.index=1-this.index}this.uniforms.uCount.value=o,this.points.geometry.instanceCount=o,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(o/13)),this.glow.scale.setScalar(a),n.setRenderTarget(this.glowBuffer),n.render(this.glowScene,i),n.setRenderTarget(this.blurBuffer),n.render(this.spread,ft),n.setRenderTarget(null),n.render(e,i),n.autoClear=!1,n.render(this.composite,ft),n.autoClear=!0}}const ws=Math.PI*2;function wi(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function ys(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const Fe=Array.from({length:257},(t,e)=>ys(e/256*ws)),de=[0];for(let t=1;t<Fe.length;t++){const[e,i]=Fe[t],[o,a]=Fe[t-1];de.push(de[t-1]+Math.hypot(e-o,i-a))}function bs(t){const e=t*de[256];let i=0,o=256;for(;o-i>1;){const s=i+o>>>1;de[s]<e?i=s:o=s}const a=(e-de[i])/(de[o]-de[i]);return Fe[i].map((s,n)=>s+(Fe[o][n]-s)*a)}function xs(){const t=wi(2736),e=520,i=new Float32Array(e*3),o=new Float32Array(e);for(let l=0;l<e;l++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],l*3),o[l]=t()**4;const a=new pe;a.setAttribute("position",new B(i,3)),a.setAttribute("aSize",new B(o,1));const s=new J({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:ee,vertexShader:`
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
    `}),n=new qe(a,s);return n.frustumCulled=!1,n}const Qt=2*Math.PI,si=Array.from({length:10},(t,e)=>{const i=e*Qt/10,o=e%2?.39:1;return[Math.sin(i)*o,Math.cos(i)*o]});function Ms(t){const e=t()*10,i=si[Math.floor(e)],o=si[(Math.floor(e)+1)%10],a=e%1,s=t()<.55?.87+t()*.13:Math.sqrt(t());return[(i[0]+(o[0]-i[0])*a)*s,(i[1]+(o[1]-i[1])*a)*s]}function ks(t){const e=t()*Qt,i=Math.sqrt(t());return[Math.sin(e)**3*i,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*i]}function Ss(t){const e=Math.floor(t()*6)*Qt/6;let i=0,o=t();if(t()<.65){const a=t()*.32;o=(t()<.52?.42:.65)+a*.65,i=a*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*o+Math.cos(e)*i,Math.cos(e)*o-Math.sin(e)*i]}function yi(t,e,i=1450){const o=wi(937153),a=new Float32Array((i+1)*3),s=new Float32Array(i+1),n=t==="heart"?ks:t==="snowflake"?Ss:Ms;s[0]=-1;for(let u=1;u<=i;u++){const[c,m]=t==="custom"&&e?.length?e[Math.floor(o()*e.length)]:n(o);a.set([c,m,(o()-.5)*.012],u*3),s[u]=o()}const l=new pe;return l.setAttribute("position",new B(a,3)),l.setAttribute("seed",new B(s,1)),l}function oi(t,e){const i=new J({transparent:!0,depthWrite:!1,depthTest:!1,blending:ee,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new A(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),o=new qe(yi(t,null,e),i);return o.frustumCulled=!1,o}async function Ls(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const o=i.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(e.width,e.height),s=e.width*a,n=e.height*a;o.drawImage(e,(72-s)/2,(72-n)/2,s,n),e.close();const l=o.getImageData(0,0,72,72).data,u=[];for(let v=0;v<72;v++)for(let k=0;k<72;k++){const T=(v*72+k)*4;l[T+3]>128&&Math.min(l[T],l[T+1],l[T+2])<235&&u.push([k,v])}if(u.length<12){for(let v=0;v<5184;v++)l[v*4+3]>128&&u.push([v%72,Math.floor(v/72)]);if(u.length>s*n*.86)throw new Error("Upload a shape with a visible silhouette.")}if(u.length<12)throw new Error("The shape has too few visible pixels.");const c=u.map(([v])=>v),m=u.map(([,v])=>v),d=Math.min(...c),h=Math.min(...m),p=Math.max(...c),w=Math.max(...m),y=Math.max(p-d,w-h,1)/2;return u.map(([v,k])=>[Math.round((v-(d+p)/2)/y*1e3)/1e3,Math.round(((h+w)/2-k)/y*1e3)/1e3])}function fe(t,e,i){let o=9241;const a=()=>(o=o*1664525+1013904223>>>0)/4294967296,s=new Float32Array(t*e);for(let l=0;l<t;l++)s.set(i(a),l*e);const n=new pe;return n.setAttribute("position",new B(new Float32Array(t*3),3)),n.setAttribute("seed",new B(s,e)),n}function re(t,e,i,o){const a=new qe(t,new J({uniforms:e,vertexShader:i,fragmentShader:o,transparent:!0,depthWrite:!1,depthTest:!1,blending:ee}));return a.frustumCulled=!1,a}const bi=1100;function Ts(){const t=fe(bi,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return re(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function As(){const t=fe(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return re(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new A(1,.5,.6)},uHigh:{value:new A(1,.85,.6)}},`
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
    }`)}function Ps(){const t=fe(900,4,e=>{const i=e()*1.7-.7,o=e()*6.2832,a=Math.sqrt(1-i*i);return[Math.cos(o)*a,i,Math.sin(o)*a,e()]});return re(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new A(0,3.5,0)}},`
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
    }`)}const Et="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",xi=7e3;function Qs(){const t=fe(xi,4,e=>[e(),e()*6.2832,6+e()*7,e()]);return re(t,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new A(1,.5,.6)},uHigh:{value:new A(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${Et}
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
    }`)}function Es(){const t=fe(3200,2,e=>[e(),e()<.5?0:1]);return re(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uLow:{value:new A(1,.5,.6)},uHigh:{value:new A(1,.85,.6)}},`
    attribute vec2 seed;
    uniform float uBuild, uDpr, uTime, uAlpha;
    varying float vLight, vSide;
    ${Et}
    void main() {
      float h = seed.x;
      float side = seed.y * 2. - 1.;
      float a = side * (h * 17.6 + uTime * .22) + seed.y * 3.1416;
      float r = coneRadius(h) + .16;
      vec4 view = modelViewMatrix * vec4(cos(a) * r, -3.42 + 6.56 * h, sin(a) * r, 1.);
      gl_Position = projectionMatrix * view;
      float depth = clamp((view.z + 17.) / 6., .25, 1.);
      gl_PointSize = uDpr * (1.6 + 1.2 * depth) * clamp(15. / -view.z, .6, 1.6);
      float pulse = .45 + .55 * pow(.5 + .5 * sin(h * 46. - uTime * 3.4 + side), 3.);
      vSide = seed.y;
      vLight = uAlpha * step(h, uBuild) * pulse * depth * .5 * smoothstep(.0, .04, h) * (1. - smoothstep(.94, 1., h));
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vSide;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      vec3 c = vSide > .5 ? mix(uHigh, vec3(1., .93, .8), .5) : mix(vec3(1., .86, .6), vec3(1.), .4);
      gl_FragColor = vec4(c, vLight * exp(-dot(p, p) * 3.));
    }`)}function Cs(){const t=fe(640,4,e=>[e()**.8,e()*6.2832,e(),e()]);return re(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vKind;
    ${Et}
    void main() {
      float h = seed.x * .96;
      float r = coneRadius(h) * (.86 + .12 * seed.w);
      vec4 view = modelViewMatrix * vec4(cos(seed.y) * r, -3.42 + 6.56 * h, sin(seed.y) * r, 1.);
      gl_Position = projectionMatrix * view;
      float wave = pow(.5 + .5 * sin(h * 9. - uTime * 2.1 + seed.w * 2.5), 5.);
      float front = clamp((view.z + 16.5) / 4., .2, 1.);
      gl_PointSize = uDpr * (3. + 9. * wave * front) * clamp(15. / -view.z, .6, 1.6);
      vKind = seed.z;
      vLight = uAlpha * (.18 + .82 * wave) * front;
    }`,`
    varying float vLight, vKind;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      float star = exp(-d * 6.) + (exp(-abs(p.x) * 18. - abs(p.y) * 3.) + exp(-abs(p.y) * 18. - abs(p.x) * 3.)) * .45;
      vec3 c = vKind < .45 ? vec3(1., .82, .45) : vKind < .75 ? vec3(1., .58, .72) : vec3(.66, .86, 1.);
      gl_FragColor = vec4(c, vLight * star);
    }`)}function zs(){const t=fe(56,4,e=>[3.1+e()*2.4,e()*6.2832,e()*6-3.2,e()]);return re(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Mi(t,e,i,o){const a=new pe;a.setAttribute("position",new B(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const s=new tt(a,new J({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:ee,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${t.toFixed(2)}, position.y * ${e.toFixed(2)}, 0., 1.);
      }`,fragmentShader:o}));return s.frustumCulled=!1,s}function $s(){const t=Mi(3.4,3.7,{uAlpha:{value:0},uLow:{value:new A},uHigh:{value:new A}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float h = vPos.y * .5 + .5;
      float width = max(.04, (1. - h) * .85);
      float d = abs(vPos.x) / width;
      float glow = exp(-d * d * 2.6) * smoothstep(0., .12, h) * (1. - smoothstep(.85, 1., h));
      gl_FragColor = vec4(mix(uLow, uHigh, h * .7) * .9 + .1, glow * uAlpha * .16);
    }`);return t.position.y=-.1,t}function _s(){return Mi(3.6,3.6,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1}},`
    uniform float uAge, uTime, uAlpha;
    varying vec2 vPos;
    void main() {
      vec2 p = vPos * 3.6;
      float r = length(p);
      float ignite = uAge < 0. ? 0. : smoothstep(0., .1, uAge) * exp(-uAge * .9);
      float rest = .1 + .04 * sin(uTime * 1.7);
      float k = ignite * 1.6 + rest;
      float core = exp(-r * r * 2.2) * .9;
      float streak = exp(-abs(p.y) * 22.) * exp(-abs(p.x) * 1.5) * (.5 + ignite * 1.4);
      float rays = pow(abs(cos(atan(p.y, p.x) * 6. + uTime * .25)), 24.) * exp(-r * 2.6) * (ignite * 1.4 + .12);
      vec3 color = vec3(1., .9, .72) * (core + rays) + vec3(.75, .85, 1.) * streak;
      // Alpha follows brightness so the quad never darkens the backdrop behind the canvas.
      float light = max(color.r, max(color.g, color.b));
      gl_FragColor = vec4(color / max(light, .001), clamp(light * k * uAlpha, 0., 1.) * (1. - smoothstep(2.6, 3.6, r)));
    }`)}function Fs(){const t=new pe;t.setAttribute("position",new B(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),3));const e=new tt(t,new J({uniforms:{uAge:{value:-1},uAlpha:{value:0},uTime:{value:0},uTint:{value:new A(1,.7,.7)}},transparent:!0,depthWrite:!1,depthTest:!1,blending:ee,vertexShader:`varying vec2 vPos;
      void main() { vPos = position.xz * 17.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 17., 1.); }`,fragmentShader:`
      uniform float uAge, uAlpha, uTime;
      uniform vec3 uTint;
      varying vec2 vPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main() {
        float r = length(vPos);
        float wave = uAge < 0. ? 0. : exp(-pow((r - uAge * 3.4) * 3.2, 2.)) * exp(-uAge * .75);
        vec2 cell = floor(vPos * 9.);
        float glitter = step(.93, hash(cell + floor(uTime * 6.))) * wave * 2.2;
        float pool = exp(-r * r * .16) * .22 * uAlpha;
        // Slow water-like ripples spreading from the base, softly wobbling.
        float ripple = 0.;
        float angle = atan(vPos.y, vPos.x);
        for (int k = 0; k < 3; k++) {
          float phase = fract(uTime * .11 + float(k) / 3.);
          float radius = 1.3 + phase * 14. + sin(angle * 5. + uTime + float(k)) * .08;
          ripple += exp(-pow((r - radius) * (5.5 - phase * 3.), 2.)) * pow(1. - phase, 1.4) * smoothstep(0., .08, phase);
        }
        ripple *= .16 * uAlpha * (1. + wave * 3.);
        vec3 color = uTint * (pool + wave * .55 + ripple) + vec3(1., .94, .82) * glitter;
        float light = max(color.r, max(color.g, color.b));
        gl_FragColor = vec4(color / max(light, .001), clamp(light, 0., 1.) * (1. - smoothstep(12., 17., r)));
      }`}));return e.position.y=-3.44,e.frustumCulled=!1,e}const Ee=[[-3.55,.6,.62,.4,-3.5,1.5,1.1],[3.45,.85,.5,-.5,3.3,-1.1,1.5],[-4.35,-.45,.42,.9,-1.4,-2.1,2.2],[4.25,-.25,.55,.15,2.1,2.1,.9],[3.05,-1.65,.46,-.9,.5,.7,2.7],[-3.1,-1.7,.5,1.2,-2.6,-.4,2.4]];function Bs(){let t=77;const e=()=>(t=t*1664525+1013904223>>>0)/4294967296,i=[],o=[],a=(u,c,m,d,h)=>{i.push(c,m,d),o.push(u,h)};Ee.forEach((u,c)=>{const m=[[0,0],[1,0],[0,1],[1,1]];for(let d=0;d<46;d++){const h=d/45;for(const[p,w]of m){const y=p-.5,v=w-.5;a(c,h-.5,p*.8,v,0),a(c,y,h*.8,v,0),a(c,y,w*.8,h-.5,0)}}for(let d=0;d<260;d++){const h=Math.floor(e()*5),p=e()-.5,w=e()-.5;h===0?a(c,p,.8,w,3):h===1?a(c,p,(w+.5)*.8,.5,1):h===2?a(c,p,(w+.5)*.8,-.5,1):h===3?a(c,.5,(w+.5)*.8,p,1):a(c,-.5,(w+.5)*.8,p,1)}for(let d=0;d<70;d++){const h=d/69-.5;a(c,h,.805,0,4),a(c,0,.805,h,4),a(c,0,(h+.5)*.8,.505,2),a(c,.505,(h+.5)*.8,0,2),a(c,0,(h+.5)*.8,-.505,2),a(c,-.505,(h+.5)*.8,0,2)}for(let d=0;d<90;d++){const h=d/90*Math.PI*2,p=d%2?1:-1;a(c,p*(.12+.12*Math.cos(h)),.82+.13*Math.abs(Math.sin(h)),.05*Math.sin(h),4)}});const s=new pe;s.setAttribute("position",new B(new Float32Array(i.length),3)),s.setAttribute("local",new B(new Float32Array(i),3)),s.setAttribute("meta",new B(new Float32Array(o),2));const n=Ee.map(([u,c,m,d])=>new Ni(u,c,m,d)),l=Ee.map(([,,,,u,c,m])=>new A(u,c,m));return re(s,{uDpr:{value:1},uTime:{value:0},uAlpha:{value:0},uOpen:{value:0},uBase:{value:n},uScatter:{value:l},uLow:{value:new A(1,.5,.6)},uHigh:{value:new A(1,.85,.6)}},`
    attribute vec3 local;
    attribute vec2 meta;
    uniform float uDpr, uTime, uAlpha, uOpen;
    uniform vec4 uBase[${Ee.length}];
    uniform vec3 uScatter[${Ee.length}];
    varying float vLight, vKind, vTwinkle;
    void main() {
      int box = int(meta.x + .5);
      vec4 b = uBase[box];
      float open = smoothstep(0., 1., clamp(uOpen * 1.3 - float(box) * .05, 0., 1.));
      float size = b.z * mix(1., .75, open);
      float turn = b.w + open * (uTime * .4 + float(box));
      vec3 p = local;
      // Alternate boxes lift their lids while floating among the photos.
      float lid = step(2.5, meta.y) * step(mod(float(box), 2.), .5) * open * (.35 + .1 * sin(uTime * 2. + float(box)));
      p.y += lid;
      p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
      vec3 rest = vec3(b.x, -3.42, b.y);
      vec3 flying = uScatter[box] + vec3(0., sin(uTime * .8 + float(box)) * .18, 0.);
      vec3 world = mix(rest, flying, open) + p * size;
      vec4 view = modelViewMatrix * vec4(world, 1.);
      gl_Position = projectionMatrix * view;
      float kind = meta.y;
      vTwinkle = pow(.5 + .5 * sin(uTime * 3. + local.x * 9. + local.y * 7. + float(box) * 2.), 8.);
      gl_PointSize = uDpr * (kind < .5 ? 1.7 : kind > 3.5 ? 2.1 : 1.3) * (1. + vTwinkle * 1.4) * clamp(15. / -view.z, .6, 1.7);
      vKind = kind;
      vLight = uAlpha * (kind < .5 ? .5 : kind > 1.5 ? .62 : .14) * (1. + lid * 2.);
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vKind, vTwinkle;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      vec3 c = vKind < .5 ? mix(uHigh, vec3(1.), .35) : vKind > 1.5 ? vec3(1., .86, .58) : mix(uLow, uHigh, .4);
      gl_FragColor = vec4(c + vTwinkle * .4, vLight * (1. + vTwinkle) * exp(-dot(p, p) * 3.));
    }`)}const Je=2300,ki=3850,vt=Je+ki+450,Ds={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},ai=14.9,{clamp:K,damp:he,lerp:Ce,smoothstep:U}=ze;function qs(){const e=new pe;e.setAttribute("position",new B(new Float32Array(2800*3),3)),e.setAttribute("seed",new B(Float32Array.from({length:2800},(a,s)=>s),1));const i=new J({transparent:!0,depthWrite:!1,depthTest:!1,blending:ee,uniforms:{build:{value:0},dpr:{value:1},alpha:{value:1}},vertexShader:`attribute float seed;
      uniform float build, dpr, alpha;
      varying float light;
      void main() {
        float lane = mod(seed, 5.);
        float t = floor(seed / 5.) / 560.;
        float rise = build - t * .27;
        float h = rise - lane * .034;
        float a = rise * 20.420352 + lane * 1.256637 + .6;
        float r = 2.9 * pow(max(0., 1. - h), .84) + .07;
        float n = fract(sin(seed * 19.154) * 45822.1) - .5;
        r += n * (.07 + t * .26);
        vec3 p = vec3(cos(a) * r, -3.42 + 6.56 * h + n * (.07 + t*.34), sin(a) * r);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        gl_PointSize = dpr * (1.1 + pow(1.-t, 3.) * 5.1);
        light = .56 * pow(1.-t, 1.85) * step(0., h) * (1.-smoothstep(.97, 1.065, h)) * alpha;
      }`,fragmentShader:`varying float light;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = dot(p, p);
        gl_FragColor = vec4(1., .63, .49, light * (1.-smoothstep(.12, 1., r)));
      }`}),o=new qe(e,i);return o.frustumCulled=!1,o}function Os(){const t=new tt(new ui(8.25,8.25),new J({transparent:!0,depthWrite:!1,blending:ee,uniforms:{alpha:{value:1},hue:{value:new A(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return t.rotation.x=-Math.PI/2,t.position.y=-3.42,t.scale.y=.68,t}class js{constructor(e,i,o={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=o,this.renderer=new Ri({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new St,this.camera=new Xi(35,1,.1,75),this.field=new vs(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new A(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new Ki,this.world.add(this.display),this.air=xs(),this.world.add(this.air),this.ground=Os(),this.wakes=qs(),this.stars=Array.from({length:5},()=>oi("star",350)),this.topper=oi("heart"),this.swirl=Ts(),this.streaks=As(),this.burst=Ps(),this.galaxy=Qs(),this.ribbons=Es(),this.ornaments=Cs(),this.flies=zs(),this.glow=$s(),this.flare=_s(),this.floor=Fs(),this.gifts=Bs(),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.ornaments,this.flies,this.gifts],this.display.add(this.floor,this.ground,this.glow,this.swirl,this.galaxy,this.field.points,this.ribbons,this.ornaments,this.gifts,this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.orbit=new Ze,this.orbitGoal=new Ze,this.cameraDistance=ai,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=o.fixedCount||56e3,this.dprScale=o.dprScale||1,this.bloomScale=o.bloomScale||.38,this.intervals=[],this.orbs=[],this.photoPosition=new A,this.started=this.previous=performance.now(),this.resize(),new ResizeObserver(()=>this.resize()).observe(e),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(a=>this.frame(a))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=yi(e,i)}setColors(e,i=!1){for(const[o,a]of[this.low,this.high].entries()){const s=Number.parseInt(e[o].slice(1),16);a.set((s>>16)/255,(s>>8&255)/255,(s&255)/255)}i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){this.state=e,this.targetWeights.fromArray(Ds[e])}setBackground(e){this.snow=+(e==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=this.orbitGoal.y=0}orbitBy(e,i){this.orbitGoal.x=K(this.orbitGoal.x-e*3.9,-2.1,2.1),this.orbitGoal.y=K(this.orbitGoal.y+i*2.3,-.23,.35)}scaleBy(e){this.scaleTarget=K(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=K(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let o;for(const a of this.orbs)a.active&&Math.hypot(e-a.x,i-a.y)<=a.radius+11&&(!o||a.depth<o.depth)&&(o=a);return o?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const e=Math.min(devicePixelRatio,1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.wakes.material.uniforms.dpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((l,u)=>l-u);const o=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,s=this.bloomScale,n=this.field.gpu?fs:3e5;o>20.7?(this.count=Math.max(15e3,Math.round(this.count*(o>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):o<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(n,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(a!==this.dprScale||s!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden)return;const i=e-this.previous,o=K(i/1e3,0,.05);this.previous=e;const a=this.reduced?12:(e-this.started)/1e3,s=this.showStart===void 0?1/0:e-this.showStart,n=this.reduced?2:K((s-Je)/ki*1.1,-.07,2);this.adapt(i,e);const l=this.burstAt===void 0?0:U(a-this.burstAt,0,4.2),u=this.showStart!==void 0,c=u?Ce(.95,1,l):1,m=u?Ce(Ce(-.32,.14,K(n,0,1)),0,l):0;this.cameraDistance=he(this.cameraDistance,ai*c*this.zoom*Math.max(1,.8/this.camera.aspect),u?2.2:7,o),this.orbit.x=he(this.orbit.x,this.orbitGoal.x,9,o),this.orbit.y=he(this.orbit.y,this.orbitGoal.y,9,o),this.sweep=he(this.sweep??0,m,3,o);const d=.1+this.orbit.y,h=this.cameraDistance*Math.cos(d),p=this.orbit.x+this.sweep;this.camera.position.set(Math.sin(p)*h,Math.sin(d)*this.cameraDistance,Math.cos(p)*h),this.camera.lookAt(0,.5,0),this.camera.updateMatrixWorld(),this.gestureScale=he(this.gestureScale,this.scaleTarget,7,o),this.display.scale.setScalar(this.gestureScale);const w=this.reduced?1:1-Math.exp(-4.5*o);this.weights.lerp(this.targetWeights,w),this.turn=he(this.turn,a*.068+this.pointer*.33,3.1,o);const y=this.field.uniforms;y.uBuild.value=n,y.uTime.value=a,y.uTurn.value=this.turn,y.uLow.value.lerp(this.low,w),y.uHigh.value.lerp(this.high,w),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=he(this.air.material.uniforms.uSnow.value,this.snow,2,o);const v=this.ground.material.uniforms;v.hue.value.copy(y.uLow.value).lerp(y.uHigh.value,.38),v.alpha.value=(.3+.7*this.weights.x)*U(n,-.045,.18),v.time.value=a,this.updateStars(a,n),this.updateEffects(a,n,s,o),this.field.render(this.world,this.camera,this.count,this.gestureScale,o),this.positionOrbs(a),this.onFrame?.(e,o,s)}updateStars(e,i){const o=i>-.046&&i<1.15,a=U(i,-.045,.03)*(1-U(i,1.045,1.15));this.wakes.visible=o,this.wakes.material.uniforms.build.value=i,this.wakes.material.uniforms.alpha.value=a;for(const[l,u]of this.stars.entries()){const c=K(i-l*.034,0,1),m=i*Math.PI*6.5+l*Math.PI*.4+.6,d=(2.9*(1-c)**.84+.07)*(1-U(i,1.05,1.14)),h=U(i,-.045,.034);u.visible=o,u.position.set(Ce((l-2)*.32,Math.cos(m)*d,h),Ce(-.8,-3.42+6.56*c,h),Math.sin(m)*d*h),u.scale.setScalar(.25+(1-c)*.075),u.rotation.set(u.position.z*-.017,this.orbit.x,e*.6+l*2.1);const p=u.material.uniforms;p.opacity.value=a,p.time.value=e,p.flare.value=.83,p.tint.value.set(1,.85-l*.053,.49+l*.065)}const s=U(i,1.025,1.25);this.topper.visible=s*this.weights.x>.001,this.topper.position.set(0,3.51-(1-s)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*s)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.2;const n=this.topper.material.uniforms;n.time.value=e,n.opacity.value=1.65*this.weights.x*s,n.flare.value=.79}updateEffects(e,i,o,a){const s=this.weights.x,n=U(i,1,1.3)*s,l=K(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(bi*l));const u=this.swirl.material.uniforms;u.uTime.value=e,u.uAlpha.value=U(i,.15,.9),u.uFocus.value=this.cameraDistance;const c=this.streaks.material.uniforms;c.uTime.value=e,c.uAlpha.value=n,c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const m=this.burst.material.uniforms,d=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=d>=0&&d<4.5,m.uTime.value=d,m.uClock.value=e,m.uOrigin.value.set(0,3.5,0);const h=this.field.uniforms.uLow.value,p=this.field.uniforms.uHigh.value,w=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&i>-.07&&i<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(xi*l)),w.uBuild.value=i,w.uTime.value=e;const y=this.ribbons.material.uniforms;y.uBuild.value=i,y.uTime.value=e,y.uAlpha.value=s;const v=this.ornaments.material.uniforms;v.uTime.value=e,v.uAlpha.value=n;const k=this.flies.material.uniforms;k.uTime.value=e,k.uAlpha.value=n;for(const q of[w,y])q.uLow.value.copy(h),q.uHigh.value.copy(p);const T=this.glow.material.uniforms;T.uAlpha.value=U(i,.2,1.1)*s,T.uLow.value.copy(h),T.uHigh.value.copy(p),this.glow.quaternion.copy(this.camera.quaternion);const _=this.flare.material.uniforms;this.flare.position.set(0,3.52,0),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,_.uAge.value=d,_.uTime.value=e,_.uAlpha.value=s;const g=this.floor.material.uniforms;g.uAge.value=d,g.uTime.value=e,g.uAlpha.value=U(i,.1,1)*s,g.uTint.value.copy(h).lerp(p,.4);const L=this.gifts.material.uniforms;L.uTime.value=e,L.uAlpha.value=Math.max(n,1-s),L.uOpen.value=1-s,L.uLow.value.copy(h),L.uHigh.value.copy(p)}positionOrbs(e){const i=this.orbs.length,o=1-this.weights.x;if(o<.012&&this.state==="tree"){if(this.orbsVisible)for(const u of this.orbs)u.active=!1,u.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(o,.001),s=Math.ceil(Math.sqrt(i*1.55)),n=Math.ceil(i/s),l=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let u=0;u<i;u++){const c=this.orbs[u],m=Math.floor(u/s),d=u%s,h=Math.min(s,i-m*s),p=u*2.39996,[w,y]=bs((u+.53)/i),v=(d-(h-1)/2)*Math.min(2.12,7.1/s)+(m%2?.44:-.29)+Math.sin(e*.45+p)*.26,k=((n-1)/2-m)*Math.min(1.58,4.9/n)+Math.sin(e*.74+p)*.27+Math.cos(u*2.12)*.27,T=1.5+Math.cos(p+e*.42)*(.98-a*.65),_=ze.lerp(v,w*.91,a),g=ze.lerp(k,y*.9+.13,a);this.photoPosition.set(_*(.2+o*.8),g*o,T).multiplyScalar(this.gestureScale).project(this.camera);const L=ze.clamp(l*(.32+T/18)*Math.min(1,3.4/Math.sqrt(i)),14,48);c.x=(this.photoPosition.x*.5+.5)*this.width,c.y=(-this.photoPosition.y*.5+.5)*this.height,c.radius=L,c.depth=this.photoPosition.z,c.active=o>.62&&this.state!=="tree";const q=L/45*(.28+o*.72),b=ze.smoothstep(o,.14,.72),Q=(u%2===0?-1:1)*(3+u%3*2)*(1-a);c.button.style.transform=`translate3d(${c.x-45}px,${c.y-45}px,0) rotate(${Q}deg) scale(${q})`,c.button.style.opacity=b.toFixed(3),c.button.style.zIndex=Math.round((1-c.depth)*1e4)}}}const Hs="http://www.w3.org/2000/svg",Si=/[，。！？；、：,.!?;:—…]/u,kt=/\p{Script=Han}/u,Rs=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Li=t=>Array.from(Rs.segment(t),({segment:e})=>e),Xe=document.createElement("canvas").getContext("2d"),Ti='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Is={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},Us={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function ie(t,e={},i){const o=document.createElementNS(Hs,t);for(const[a,s]of Object.entries(e))o.setAttribute(a,s);return i!==void 0&&(o.textContent=i),o}function ri(t,e,i){Xe.font=`${i}px ${Ti}`;const o=[];for(const a of t.split(`
`)){let s="";const n=a.match(/\s+|[\p{Script=Han}]|[^\s\p{Script=Han}]+/gu)??[];for(const l of n){s&&Xe.measureText(s+l).width>e&&l.trim()&&(o.push(s.trimEnd()),s="");for(const u of Xe.measureText(l).width>e?Li(l):[l])s&&Xe.measureText(s+u).width>e&&(o.push(s.trimEnd()),s=""),(s||u.trim())&&(s+=u)}o.push(s.trimEnd())}return o}function Gs(t,e){const i=e?.[t];if(i)return i.map(s=>s.map(([n,l],u)=>`${u?"L":"M"}${(n/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const o=t.normalize("NFD")[0],a=Us[o]||Is[o?.toLowerCase()];return a?a.split(" M").map((s,n)=>n?`M${s}`:s):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const ni=t=>Si.test(t)?255:kt.test(t)?155:/^\s+$/u.test(t)?32:71;let Vs=0;class Ws{constructor(e){this.writing=e.querySelector(".letter-writing"),this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++Vs,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:o})=>o).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;const o=getComputedStyle(this.writing);if(this.writingWidth=parseFloat(o.width),this.writingHeight=parseFloat(o.height),this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const a=ie("svg",{width:i,"aria-hidden":"true"}),s=ie("defs");a.append(s);const n=`ink-wet-${this.id}`;s.insertAdjacentHTML("beforeend",`<filter id="${n}" x="-4%" y="-8%" width="108%" height="116%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.62" result="pressure"/>
      <feComposite in="SourceGraphic" in2="pressure" operator="in" result="inked"/>
      <feMorphology in="SourceAlpha" operator="dilate" radius=".55" result="spread"/>
      <feGaussianBlur in="spread" stdDeviation=".85" result="soft"/>
      <feFlood flood-color="#5b3b22" flood-opacity=".32"/>
      <feComposite in2="soft" operator="in" result="bleed"/>
      <feMerge><feMergeNode in="bleed"/><feMergeNode in="inked"/></feMerge>
    </filter>`);const l=ie("g",{filter:`url(#${n})`});a.append(l),this.container.append(a);const u=(h,p,w)=>{const y=p==="title",v=kt.test(h)?Math.min(44,(i-16)/4.6):Math.min(54,(i-16)/5.2),k=Math.min(46,i*.15),T=(y?v:p==="from"?k+2:k)*w;return{title:y,size:T,height:Math.round(T*(y?1.36:1.32))}};let c=1;for(;c>.5;c*=.94){let h=8;for(const{text:p,role:w}of this.content){if(!p)continue;const{title:y,size:v,height:k}=u(p,w,c);w==="from"&&(h+=11*c);for(const T of ri(p,i-16,v))h+=T?k:k*.65;y&&(h+=7*c),w==="to"&&(h+=6*c)}if(h<=this.viewportHeight)break}let m=0,d=0;for(const{text:h,role:p}of this.content){if(!h)continue;const{title:w,size:y,height:v}=u(h,p,c);p==="from"&&(m+=11*c);for(const k of ri(h,i-16,y)){if(!k){m+=v*.65,d+=225;continue}const T=`ink-${this.id}-${this.lines.length}`,_=ie("mask",{id:T,x:0,y:m-5,width:i,height:v+15,maskUnits:"userSpaceOnUse"}),g=ie("rect",{x:0,y:m-5,width:0,height:v+15,fill:"white"}),L=ie("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});_.append(g,L),s.append(_);const q=m+y*.9,b=ie("text",{x:8,y:q,"font-family":Ti,"font-size":y,class:`ink-${p}`,mask:`url(#${T})`,"xml:space":"preserve"},k);l.append(b);const Q=[];let E=0;for(const V of Li(k)){const O=b.getNumberOfChars(),j=b.getStartPositionOfChar(Math.min(E,O-1))?.x??8,ke=b.getEndPositionOfChar(Math.min(E+V.length-1,O-1))?.x??j+y*.55;Q.push({glyph:V,offset:E,start:j,end:ke,from:d,duration:ni(V)}),d+=ni(V),E+=V.length}this.lines.push({label:b,completed:g,animated:L,letters:Q,y:m,size:y,baseline:q,height:v,end:d,visible:-1}),m+=v,d+=140}w&&(m+=7*c),p==="to"&&(m+=6*c)}a.setAttribute("height",Math.max(18,m+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=d,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const o=kt.test(i.glyph),a=Math.max(3,i.end-i.start),s=i.start-(o?0:e.size*.1),n=a+(o?0:e.size*.24),l=e.baseline-e.size*(o?.88:.74),u=e.size*(o?1:.8);this.strokeBox={x:s,top:l,width:n,height:u};let c=Gs(i.glyph,this.medians);Si.test(i.glyph)&&(c=["M.27 .71Q.68 .68 .64 .94"]);for(const m of c){const d=ie("path",{d:m,transform:`translate(${s} ${l}) scale(${n} ${u})`,"stroke-width":o?.22:.31,visibility:"hidden"});e.animated.append(d);const h=Math.max(.01,d.getTotalLength());d.setAttribute("stroke-dasharray",`${h} ${h+.02}`),this.paths.push({path:d,length:h}),this.length+=h}}setElapsed(e){this.elapsed=e;let i;for(const p of this.lines){if(e>=p.end){p.visible!==p.letters.length&&(p.completed.setAttribute("width",this.width),p.animated.replaceChildren(),p.visible=p.letters.length);continue}const w=p.letters.findIndex(k=>e<k.from+k.duration),y=p.letters[w];if(!y)continue;const v=e>=y.from?w:-1;v!==p.visible&&(p.completed.setAttribute("width",v>0?y.start+p.size*.035:0),p.animated.replaceChildren(),p.visible=v),v>=0&&!i&&(i={line:p,letter:y})}if(!i)return;const{line:o,letter:a}=i;this.current!==a&&this.prepareGlyph(o,a);let s=this.length*Math.min(1,(e-a.from)/a.duration*1.08),n;for(const{path:p,length:w}of this.paths)p.setAttribute("visibility",s>.001?"visible":"hidden"),p.setAttribute("stroke-dashoffset",Math.max(0,w-s)),s>0&&(n={path:p,distance:Math.min(w,s)}),s-=w;if(!n)return;const l=n.path.getPointAtLength(n.distance),{x:u,top:c,width:m,height:d}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:u+l.x*m,y:c+l.y*d};const h=Math.min(this.maxScroll,Math.ceil(o.y+o.height-this.viewportHeight+10));h>this.scrollTop&&(this.scrollTop=h,this.viewport.scrollTop=h),this.placeQuill()}placeQuill(){const e=this.tip.x-this.writingWidth,i=this.tip.y-this.scrollTop-this.writingHeight;this.quill.style.transform=`translate3d(calc(${e}px - var(--quill-offset)), calc(${i}px - var(--quill-drop)), 0)`}parkQuill(e=!1){this.tip=void 0,this.quill.classList.remove("is-writing"),this.quill.classList.toggle("is-resting",e),this.quill.style.removeProperty("transform")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill(!0)}}async function Ns(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function ko(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const Xs={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function F(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Xs[t]}</svg>`}const Ke=(()=>{let t=20261219;return()=>(t=t*1664525+1013904223>>>0)/4294967296})(),Y=t=>t.toFixed(2);function Ks(t){const[e,i,o,a,s,n]=[5,-30,22,-96,74,-150],l=1-t;return{x:l*l*e+2*l*t*o+t*t*s,y:l*l*i+2*l*t*a+t*t*n,dx:2*l*(o-e)+2*t*(s-o),dy:2*l*(a-i)+2*t*(n-a)}}function Ys(){const t=[],e=[],i={[-1]:[],1:[]},o=["#f6f1e7","#ece4d6","#ddd2c1","#cbbda8","#b6a58c"];for(let s=0;s<=96;s++){const n=.1+s/96*.9,l=Ks(n),u=Math.hypot(l.dx,l.dy),c=l.dx/u,m=l.dy/u,d=(n-.1)/.9,h=Math.sin(Math.PI*Math.min(1,d**.62*1.04))**.8*(1-d**6*.35);for(const p of[-1,1]){const w=-m*p,y=c*p,v=h*(p>0?15.5:10.5)*(.9+Ke()*.18),k=.62+d*.35,T=l.x+(w+c*k)*v,_=l.y+(y+m*k)*v,g=v*(.18+Ke()*.1),L=l.x+w*v*.55+c*(v*k*.3-g),q=l.y+y*v*.55+m*(v*k*.3-g);if(i[p].push([T,_]),(s===37||s===38||s===61)&&p>0)continue;const b=o[Math.min(4,Math.floor(Ke()*2.2+d*2.6))];(d<.14?e:t).push(`<path d="M${Y(l.x)} ${Y(l.y)}Q${Y(L)} ${Y(q)} ${Y(T)} ${Y(_)}" stroke="${b}" opacity="${Y(.5+Ke()*.4)}"/>`)}}const a=[...i[1],...i[-1].reverse()].map(([s,n])=>`${Y(s)} ${Y(n)}`).join("L");return{barbs:t.join(""),fluff:e.join(""),outline:a}}const wt=Ys(),Zs=`
  <svg viewBox="-12 -156 98 162" aria-hidden="true">
    <defs>
      <linearGradient id="quill-vane" x1="0" y1="1" x2="1" y2="0">
        <stop stop-color="#d8cbb6"/><stop offset=".45" stop-color="#f3ece0"/><stop offset=".8" stop-color="#e4d8c5"/><stop offset="1" stop-color="#a99677"/>
      </linearGradient>
      <linearGradient id="quill-barrel" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#7d6a52" stop-opacity=".75"/><stop offset=".45" stop-color="#efe3c9" stop-opacity=".7"/><stop offset="1" stop-color="#8f7a5c" stop-opacity=".8"/>
      </linearGradient>
      <radialGradient id="quill-glow"><stop stop-color="#fff2cf" stop-opacity=".55"/><stop offset="1" stop-color="#ffd897" stop-opacity="0"/></radialGradient>
    </defs>
    <circle class="quill-glow" r="7" fill="url(#quill-glow)"/>
    <path d="M${wt.outline}Z" fill="url(#quill-vane)" opacity=".5"/>
    <g fill="none" stroke-width=".5" stroke-linecap="round">${wt.barbs}</g>
    <g fill="none" stroke-width=".38" stroke-linecap="round" opacity=".75">${wt.fluff}</g>
    <path d="M5-30Q22-96 74-150" fill="none" stroke="#f7f0e2" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M5.6-30Q22.6-96 74-150" fill="none" stroke="#8c7a62" stroke-width=".45" opacity=".7"/>
    <path d="M.3-.4 2.6-13Q3.4-23 4-31L7-30Q6.4-21 5-12.4Z" fill="url(#quill-barrel)" stroke="#5b4936" stroke-width=".35"/>
    <path d="M0 0 2.3-8.6Q3.6-10.2 4.9-9.2Z" fill="#241a14"/>
    <path d="m.6-1.6 2-5.4" stroke="#c9b48f" stroke-width=".3" opacity=".7"/>
  </svg>`,li=1900,Ai={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function yt(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function R(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${F(e)}</button>`}function Js(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${F("sparkle")}<span>Everlight</span></div>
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
          ${R("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${F("sparkle")}
              <select id="gift-palette" data-label="color">${yt([...Object.keys(De),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${F("moon")}
              <select id="gift-background" data-label="background">${yt([...Object.keys(At),"custom"])}</select>
            </label>
            <label data-label="music">${F("volume")}
              <select id="gift-track" data-label="music">${yt([...Object.keys(Tt),"custom"])}</select>
            </label>
            <label data-label="topper">${F("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(Ai).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>
          <div class="dock-actions">
            ${R("dock-toggle","sliders","settings")}
            ${R("play-audio","play","play")}
            ${R("gesture-toggle","hand","camera")}
            ${R("meteor-toggle","meteor","meteor")}
            ${R("shape-heart","heart","heart")}
            ${R("shape-burst","burst","burst")}
            ${R("view-reset","refresh","reset")}
            ${R("replay-show","replay","replay")}
          </div>
          <div class="mouse-instructions" data-text="hints"></div>
          <span id="input-status" role="status" hidden></span>
        </div>
      </section>
      <aside class="letter-slot">
        <article class="letter-paper" id="letter-paper" aria-labelledby="letter-heading">
          <div class="scroll-art" aria-hidden="true">
            <i class="sheet-body"></i><i class="sheet-shade"></i><i class="sheet-bottom"></i><i class="sheet-top"></i>
          </div>
          <div class="letter-content">
            <h2 class="sr-only" id="letter-heading" data-text="edition"></h2>
            <div class="letter-writing">
              <div class="letter-scroll" id="letter-scroll" tabindex="0" aria-label="Letter">
                <div class="ink" aria-hidden="true"></div>
              </div>
              <div class="ink-quill" aria-hidden="true">${Zs}</div>
            </div>
            <div class="letter-text sr-only"></div>
          </div>
        </article>
      </aside>
    </main>
    <div class="show-credit" id="show-credit" hidden aria-live="off">
      <div class="credit-ornament" aria-hidden="true">${F("sparkle")}</div>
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
        ${R("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${R("memory-next","right","next")}
        ${R("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function eo(t,e,i,o={}){const a=!!o.creator;t.classList.add("everlight"),t.dataset.view=a?"studio":"gift",t.dataset.phase=a?"complete":"credit",t.innerHTML=Js(a);const s=r=>t.querySelector(`#${r}`),n=s("gift-stage"),l=t.querySelector(".gift-backdrop"),u=new Ws(s("letter-paper"));Promise.resolve(i.url(is)).then(r=>{r&&s("letter-paper").style.setProperty("--parchment",`url("${r}")`)});const c=s("memory-dialog"),m=s("gesture-dialog");i.offline&&location.protocol==="file:"&&(m.querySelector('[data-text="cameraFile"]').hidden=!1,m.querySelector('[data-text="cameraNote"]').hidden=!0,m.querySelector('[data-text="cameraPoses"]').hidden=!0,s("start-camera").hidden=!0);const d=s("gift-orbs"),h=s("gift-audio"),p=s("dock-settings"),w=matchMedia("(prefers-reduced-motion: reduce)").matches,y=s("meteor-toggle"),v=t.querySelector(".shooting-star");let k=!w,T,_,g=_e(e),L={...o.custom},q=o.medians,b,Q,E,V,O="tree",j=[],ke=-1,me=null,qt=0,Ot=0,jt=0,Ht;const H=r=>r==="topper"?g.language==="zh"?"树顶装饰":"Tree topper":$e(g.language,r);function Rt(){clearTimeout(T),_?.cancel()}function Se(){Rt(),y.setAttribute("aria-pressed",String(k)),!(!k||document.hidden)&&(T=setTimeout(()=>{Se();const r=14+Math.random()*42,f=Math.random()<.5?r:180-r,M=22+Math.random()*20,S=Math.cos(f*Math.PI/180)*M,C=Math.sin(f*Math.PI/180)*M,N=f+180;v.style.left=`${8+Math.random()*84}%`,v.style.top=`${4+Math.random()*42}%`,v.style.width=`${70+Math.random()*150}px`,_=v.animate([{transform:`translate3d(0, 0, 0) rotate(${N}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${S}vw, ${C}vw, 0) rotate(${N}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}y.addEventListener("click",()=>{k=!k,Se()}),document.addEventListener("visibilitychange",Se),window.addEventListener("pagehide",Rt),window.addEventListener("pageshow",Se),Se();function It(){document.documentElement.lang=g.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(r=>{r.textContent=H(r.dataset.text)}),t.querySelectorAll("[data-label]").forEach(r=>{r.setAttribute("aria-label",H(r.dataset.label)),r.tagName!=="LABEL"&&(r.title=H(r.dataset.label))});for(const r of s("gift-topper").options)r.textContent=Ai[r.value][g.language==="zh"?1:0];nt(),a||(document.title=g.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let W=[[]],ge=0,te;const Le=s("letter-paper"),Te=r=>{const f=Math.min(1,Math.max(0,r));Le.style.setProperty("--open",(f*f*(3-2*f)).toFixed(4))};function Ae(r,f){ge=Math.min(r,W.length-1),u.update(W[ge],q),Le.querySelector(".letter-text").textContent=di(g).map(({text:M})=>M).join(`
`),f?u.finish():u.start()}function He(){W=gi(g),E===void 0?Ae(W.length-1,!0):V!=="writing"?Ae(0,!1):u.update(W[Math.min(ge,W.length-1)],q)}function Bi(r){te??={mode:"write",start:r};const f=r-te.start,M=S=>{te={mode:S,start:r},Le.dataset.sheet=S};if(te.mode==="write"){if(u.setElapsed(f),f<(u.total??2e3))return;ge>=W.length-1?Qe():(u.finish(),M("hold"))}else te.mode==="hold"?f>1600&&M("rollup"):te.mode==="rollup"?(Te(1-f/1100),f>=1100&&(Ae(ge+1,!1),M("unroll"))):(Te(f/1500),f>=1500&&M("write"))}async function ot(r){const f=++qt,M=await(r==="custom"?L.background:i.url(At[r]));f===qt&&(t.dataset.background=r,M&&l.style.setProperty("--scenery",`url("${M}")`),b?.setBackground(r))}async function Re(r,f=!1){const M=++jt,S=await(r==="custom"?L.music:i.url(Tt[r]));if(!(M!==jt||!S)){if(h.getAttribute("src")!==S&&(h.src=S),!f)return!1;try{return await h.play(),!0}catch(C){return C.name!=="NotAllowedError"&&ve("muteError"),!1}}}let at;async function Ut(){cancelAnimationFrame(at),h.volume=0;const r=await Re(g.track,!0),f=performance.now(),M=S=>{h.volume=Math.min(1,(S-f)/2e3),h.volume<1&&(at=requestAnimationFrame(M))};return r?at=requestAnimationFrame(M):h.volume=1,r}let rt=!1;async function Gt(){if(await Ut()||w){Ve();return}Ve(),rt=!0,t.dataset.gate="waiting",s("credit-open").hidden=!1;const r=f=>{f.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(f.key)||(window.removeEventListener("pointerdown",r,!0),window.removeEventListener("keydown",r,!0),rt=!1,delete t.dataset.gate,s("credit-open").hidden=!0,Ut(),Ve())};window.addEventListener("pointerdown",r,!0),window.addEventListener("keydown",r,!0)}function ve(r){const f=s("input-status");f.textContent=r?H(r):"",f.hidden=!r}function nt(){const r=s("play-audio"),f=h.paused?"play":"pause";r.innerHTML=F(f),r.dataset.label=f,r.setAttribute("aria-label",H(f)),r.title=H(f)}function lt(){s("gift-palette").value=g.palette,s("gift-low").value=g.colors[0],s("gift-high").value=g.colors[1],s("gift-colors").hidden=g.palette!=="custom";for(const[r,f,M]of[["gift-background","background",g.background],["gift-track","music",g.track],["gift-topper","shape",g.topper]]){const S=s(r);S.querySelector('option[value="custom"]').hidden=f==="shape"?!g.shape.length&&!L.shape?.length:!L[f],S.value=M}}let Vt=g.shape;const Ie=()=>L.shape?.length?L.shape:Vt;function Pe(r){g=_e({...g,...r,shape:Ie()}),lt(),o.onSettings?.(g)}function Ue(r){O=r,t.dataset.shape=r,b?.setState(r),d.inert=r==="tree",s("shape-heart").setAttribute("aria-pressed",String(r==="heart")),s("shape-burst").setAttribute("aria-pressed",String(r==="cloud"));const f=r==="cloud"?"gather":"burst";s("shape-burst").dataset.label=f,s("shape-burst").setAttribute("aria-label",H(f)),s("shape-burst").title=H(f),Ge(null)}function Ge(r){me!==r&&(me?.classList.remove("targeted"),me=r,me?.classList.add("targeted"))}const ct=new vi(Ge),ut=new ps({onPose(r){if(!m.open){if(c.open){r==="fist"&&c.close();return}r==="palm"&&O==="cloud"&&me?We(Number(me.dataset.index)):r==="palm"?ce("cloud"):r==="fist"?ce("tree"):r==="peace"&&ce("heart")}},onOrbit(r,f){b?.orbitBy(r,f)},onScale(r){b?.scaleBy(r)},onLost(){ct.reset(),Ge(null)}});function Di(r){if(r==="ready"){t.dataset.camera="ready",s("gesture-status").textContent=H("ready");return}we(),ve(r)}function we(){Q?.stop(),Q=void 0,t.dataset.camera="off",s("gesture-preview").hidden=!0,s("gesture-toggle").setAttribute("aria-pressed","false"),s("gesture-cursor").hidden=!0,ut.lose()}function qi(){we(),ve(),s("gesture-preview").hidden=!1,s("gesture-status").textContent=H("starting"),s("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",Q=new ls(s("gesture-video"),async()=>{const[r,f,M,S]=await Promise.all([i.url(i.offline?Ne.worker:ss),i.url(Ne.loader),i.url(Ne.wasm),i.url(Ne.model)]);return{worker:r,settings:{loader:f,wasm:M,model:S}}},Di,(r,f)=>ut.receive(r,f,O==="cloud",c.open)),Q.start()}function Oi(r,f){if(!Q||!b)return;const M=ut.frame(r,f),S=s("gesture-cursor");if(S.hidden=!M||O!=="cloud"||c.open,S.hidden){ct.reset();return}const C=M.x*b.width,N=M.y*b.height;S.style.transform=`translate(${C}px, ${N}px)`;const X=b.findOrb(C,N);ct.update(X??null,r)}function le(r){V!==r&&(V=r,t.dataset.phase=r,s("show-credit").hidden=r!=="credit"&&r!=="dissolve",s("skip-show").hidden=r==="complete",(r==="credit"||r==="dissolve"||r==="climb")&&Te(0),(r==="writing"||r==="complete")&&Te(1),r==="complete"&&(te=void 0,delete Le.dataset.sheet,ge!==W.length-1&&Ae(W.length-1,!0),u.finish(),s("letter-scroll").scrollTop=0))}function Ve(){if(ve(),Ue("tree"),w){Qe();return}E=performance.now(),b?.replay(E),te=void 0,delete Le.dataset.sheet,Ae(0,!1),le("credit")}function Qe(){E=void 0,b?.skip(),le("complete")}function Wt(r){const f=Math.min(.05,(r-(Ht??r))/1e3);if(Ht=r,rt&&E!==void 0&&(E=r,b&&(b.showStart=r)),E!==void 0&&!document.hidden){const M=r-E;M<Je-200?le("credit"):M<Je+100?le("dissolve"):M<vt?le("climb"):M<vt+li?(le("unfurl"),Te((M-vt-150)/(li-300))):(le("writing"),Bi(r))}Oi(r,f),requestAnimationFrame(Wt)}function ce(r){E!==void 0&&Qe(),Ue(r)}function We(r){if(!j[r])return;ke=r;const f=s("memory-image");f.src=j[r],f.alt=`${H("photo")} ${r+1}`,s("memory-counter").value=`${r+1} / ${j.length}`,s("memory-previous").hidden=s("memory-next").hidden=j.length<2,c.open||c.showModal()}async function Nt(r){const f=++Ot,M=(await Promise.all(r.map(C=>typeof C=="object"?C.url:i.url(C)))).filter(Boolean);if(f!==Ot)return;j=M;const S=j.map((C,N)=>{const X=document.createElement("button");X.type="button",X.className="memory-orb",X.dataset.index=N,X.setAttribute("aria-label",`${H("photo")} ${N+1}`);const ht=new Image;return ht.src=C,ht.alt="",X.append(ht),X.addEventListener("click",()=>We(N)),X});d.replaceChildren(...S),b?.setOrbs(S)}function ji(r,f,M={}){const S=g,C=L;L={...L,...M},g=_e(r),g.shape.length&&(Vt=g.shape),S.language!==g.language&&It(),(S.topper!==g.topper||g.topper==="custom"&&C.shape!==L.shape)&&b?.setTopper(g.topper,Ie()),b?.setColors(g.colors),lt(),He(),(S.background!==g.background||C.background!==L.background)&&ot(g.background),(S.track!==g.track||C.music!==L.music)&&h.hasAttribute("src")&&Re(g.track,!h.paused),f&&Nt(f)}s("gift-palette").addEventListener("change",r=>{const f=r.target.value,M=De[f]??g.colors;Pe({palette:f,colors:M}),b?.setColors(M)});for(const r of["gift-low","gift-high"])s(r).addEventListener("input",()=>{const f=[s("gift-low").value,s("gift-high").value];Pe({colors:f,palette:"custom"}),b?.setColors(f)});s("gift-background").addEventListener("change",r=>{Pe({background:r.target.value}),ot(g.background)}),s("gift-track").addEventListener("change",r=>{Pe({track:r.target.value}),Re(g.track,!h.paused)}),s("gift-topper").addEventListener("change",r=>{Pe({topper:r.target.value}),b?.setTopper(g.topper,Ie())}),s("dock-toggle").setAttribute("aria-expanded","false"),s("dock-toggle").setAttribute("aria-controls","dock-settings"),s("dock-toggle").addEventListener("click",()=>{p.hidden=!p.hidden,s("dock-toggle").setAttribute("aria-expanded",String(!p.hidden))}),s("play-audio").addEventListener("click",()=>{ve(),h.paused?Re(g.track,!0):h.pause()}),h.addEventListener("play",nt),h.addEventListener("pause",nt),h.addEventListener("error",()=>ve("muteError")),s("skip-show").addEventListener("click",Qe),s("replay-show").addEventListener("click",Ve),s("shape-heart").addEventListener("click",()=>ce(O==="heart"?"tree":"heart")),s("shape-burst").addEventListener("click",()=>ce(O==="cloud"?"tree":"cloud")),s("view-reset").addEventListener("click",()=>b?.resetView()),s("gesture-toggle").addEventListener("click",()=>Q?we():m.showModal()),s("start-camera").addEventListener("click",()=>{m.close(),qi()}),s("stop-camera").addEventListener("click",we),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>m.close()),s("memory-close").addEventListener("click",()=>c.close()),s("memory-previous").addEventListener("click",()=>We((ke+j.length-1)%j.length)),s("memory-next").addEventListener("click",()=>We((ke+1)%j.length)),c.addEventListener("click",r=>{r.target===c&&c.close()}),c.addEventListener("keydown",r=>{r.key==="ArrowLeft"&&s("memory-previous").click(),r.key==="ArrowRight"&&s("memory-next").click()}),c.addEventListener("close",()=>Ge(null));let ye;const be=s("gift-world");be.addEventListener("pointerdown",r=>{Q||r.button!==0||(be.setPointerCapture(r.pointerId),ye=[r.clientX,r.clientY])}),be.addEventListener("pointermove",r=>{!b||Q||(ye?(b.orbitBy((r.clientX-ye[0])/n.clientWidth,(r.clientY-ye[1])/n.clientHeight),ye=[r.clientX,r.clientY]):b.pointer=(r.offsetX/n.clientWidth-.5)*2)});for(const r of["pointerup","pointercancel","lostpointercapture"])be.addEventListener(r,()=>{ye=void 0});n.addEventListener("wheel",r=>{!b||r.ctrlKey||r.target.closest(".gift-dock")||(r.preventDefault(),b.zoomBy(r.deltaY*(r.deltaMode?18:1)))},{passive:!1}),n.addEventListener("dblclick",r=>{!Q&&!r.target.closest("button, .gift-dock")&&ce(O==="cloud"?"tree":"cloud")}),be.addEventListener("contextmenu",r=>{Q||(r.preventDefault(),ce(O==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",we);function Xt(r){t.dataset.view=r?"preview":"studio",s("leave-preview").hidden=!r,r?Gt():(Qe(),we(),Ue("tree"),h.pause())}s("leave-preview")?.addEventListener("click",()=>Xt(!1)),It(),lt(),He(),Ue("tree"),ot(g.background),Nt(g.photos),a||Gt();const Hi=os(i).then(()=>He());return requestAnimationFrame(Wt),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{b=new js(n,be,o.performance),b.setTopper(g.topper,Ie()),b.setColors(g.colors,!0),b.setBackground(g.background),b.setState(O),b.setOrbs([...d.children]),E!==void 0&&b.replay(E),o.profile&&o.profile(b)}catch(r){console.warn(r),s("stage-error").hidden=!1}})),{preview:Xt,setData:ji,setMedians(r){q=r,He()},fontsReady:Hi,get data(){return g}}}const to="everlight-card",Pi="photos",Oe="media";let bt;function io(){return bt??=new Promise((t,e)=>{const i=indexedDB.open(to,2);i.onupgradeneeded=o=>{o.oldVersion<1&&i.result.createObjectStore(Pi,{keyPath:"id"}),o.oldVersion<2&&i.result.createObjectStore(Oe)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw bt=null,t}),bt}async function ne(t,e,i=Pi){const o=await io();return new Promise((a,s)=>{const n=o.transaction(i,t),l=e(n.objectStore(i));n.oncomplete=()=>a(l?.result),n.onabort=()=>s(n.error)})}function so(){return ne("readonly",t=>t.getAll())}function oo(t){return ne("readwrite",e=>t.forEach(i=>e.put(i)))}function ao(t){return ne("readwrite",e=>e.delete(t))}function ro(){return ne("readwrite",t=>t.clear())}function no(){return ne("readonly",t=>t.get("background"),Oe)}function lo(t){return ne("readwrite",e=>e.put(t,"background"),Oe)}function co(){return ne("readonly",t=>t.get("music"),Oe)}function uo(t){return ne("readwrite",e=>e.put(t,"music"),Oe)}async function Qi(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),o=Math.min(1,e/Math.max(i.width,i.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i.width*o)),a.height=Math.max(1,Math.round(i.height*o)),a.getContext("2d").drawImage(i,0,0,a.width,a.height),i.close();const s=await new Promise(n=>a.toBlob(n,"image/webp",.87));if(!s)throw new Error("Photo encoding failed");return s}async function ho(t,e){const i=await Qi(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),a=>a.toString(16)).join("-"),name:t.name,order:e,blob:i}}const po=document.getElementById("app"),Ei="everlight-letter",fo=new URL("/everlight/",document.baseURI),Ct={url:t=>new URL(t,fo).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},mo={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function go(){try{return JSON.parse(localStorage.getItem(Ei))??{}}catch{return{}}}let se=go(),I=se.language==="zh"?"zh":"en",P=_e({...se,colors:se.colors??De.rose,background:se.background||"night"}),oe=[],z={shape:P.shape},zt=!1,D=!1,G=!1,$="",Ci,xt;const Be=t=>mo[t]?.[I==="zh"?1:0]??"",st=eo(po,P,Ct,{creator:!0,onSettings(t){P=t,Ft(),zi()},...vo()});function vo(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const ci=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,Mt=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${F(e)}<span data-studio="${i}"></span></button>`,$t=document.getElementById("studio-slot");$t.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${ci("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
      <div class="page-plan" id="page-plan" aria-live="polite"></div>
    </div>
    ${ci("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${F(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${Mt("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${Mt("add-background","moon","background")}
        ${Mt("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    <div class="studio-actions">
      <button type="button" class="studio-quiet" id="studio-preview">${F("play")}<span data-studio="preview"></span></button>
      <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${F("arrow")}</button>
    </div>
    <p class="studio-status" id="studio-status" role="status" hidden></p>
    <p class="studio-privacy">${F("lock")}<span data-studio="privacy"></span></p>
  </form>`;const x=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])x(t).value=typeof se[e]=="string"?se[e]:"";let je=it.templates.find(({id:t,[I]:e})=>t===se.template&&e===x("message").value)?.id;function _t(){return _e({...P,language:I,to:x("recipient").value,message:x("message").value,signature:x("signature").value,shape:z.shape})}function zi(){try{const t=_t();localStorage.setItem(Ei,JSON.stringify({language:I,to:x("recipient").value,message:x("message").value,signature:x("signature").value,template:je,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track}))}catch{}}function ae(){x("export-gift").disabled=!zt||D||G,x("studio-preview").disabled=D||G,x("studio-status").hidden=!$&&!G,x("studio-status").textContent=Be(G?"working":$),x("add-background").classList.toggle("attached",!!z.backgroundBlob),x("add-music").classList.toggle("attached",!!z.musicBlob)}function Ft(){$t.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===P.topper))})}function $i(){$t.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=Be(e.dataset.studio)});const t=x("blessing-template");t.setAttribute("aria-label",Be("template")),t.replaceChildren(new Option(Be("template"),""),...it.templates.map(e=>new Option(e.label[I],e.id))),t.value=je||"",x("studio-language").textContent=I==="zh"?"English":"中文",document.title=I==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",ae(),Ft()}function wo(){const t=gi(P);x("page-plan").replaceChildren(...t.map((i,o)=>{const a=i.filter(({role:u})=>u==="to"||u==="message").reduce((u,{text:c})=>u+mi(c),0),s=document.createElement("div");s.className="page-plan-item";const n=document.createElement("b");n.textContent=`${I==="zh"?"第"+(o+1)+"页":"Page "+(o+1)} · ${Math.round(a)}/${Pt}`;const l=document.createElement("span");return l.textContent=i.filter(({role:u})=>u!=="title").map(({text:u})=>u).join(" "),s.append(n,l),s}))}function xe(t=!1){P=_t(),wo(),zi(),st.setData(P,t?oe:void 0,{background:z.background,music:z.music,shape:z.shape}),Ft()}function yo(){const t=x("studio-photos"),e=oe.map((i,o)=>{const a=document.createElement("div"),s=new Image;s.src=i.url,s.alt="";const n=document.createElement("button");return n.type="button",n.dataset.removePhoto=i.id,n.innerHTML=F("close"),n.setAttribute("aria-label",`${Be("remove")} ${o+1}`),a.append(s,n),a});t.replaceChildren(...e),x("clear-photos").hidden=!oe.length}function Bt(){return xt??=Ct.blob(ts).then(Ns).then(t=>(Ci=t,st.setMedians(t),t)).catch(t=>{throw xt=void 0,t}),xt}function et(t,e){z[t]&&URL.revokeObjectURL(z[t]),z[t]=e?URL.createObjectURL(e):void 0,z[`${t}Blob`]=e}function Me(){xe(!0),yo(),ae()}const Dt=Promise.allSettled([so(),no(),co()]).then(([t,e,i])=>{if(t.status==="fulfilled"?oe=t.value.sort((o,a)=>o.order-a.order).map(o=>({...o,url:URL.createObjectURL(o.blob)})):$="storage",e.status==="fulfilled"&&e.value){if(et("background",e.value),P.background==="night"&&!se.background)try{localStorage.getItem("everlight-background")==="custom"&&(P.background="custom")}catch{}}else P.background==="custom"&&(P.background="night");i.status==="fulfilled"&&i.value?.blob?(et("music",i.value.blob),z.musicExtension=i.value.extension):P.track==="custom"&&(P.track="track1"),zt=!0,Me()});async function _i(t){if(!(!t.length||D||G)){D=!0,$="",ae();try{await Dt;const e=[];for(const[i,o]of Array.from(t).entries())try{e.push(await ho(o,Date.now()+i))}catch{$="badImage"}try{await oo(e)}catch{$="storage"}oe.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{D=!1,Me()}}}async function Fi(t){if(!(D||G)){D=!0,ae();try{await Dt,t?await ao(t):await ro(),oe=oe.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{$="storage"}finally{D=!1,Me()}}}for(const t of["recipient","message","signature"])x(t).addEventListener("input",()=>{t==="message"&&(je=void 0,x("blessing-template").value=""),xe()});x("studio-language").addEventListener("click",()=>{I=I==="en"?"zh":"en";const t=it.templates.find(({id:e})=>e===je);t&&(x("message").value=t[I]),$i(),Me()});x("blessing-template").addEventListener("change",t=>{const e=it.templates.find(({id:i})=>i===t.target.value);e&&(je=e.id,x("message").value=e[I],xe())});x("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?x("shape-file").click():(P.topper=e,xe()))});x("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){D=!0,ae();try{z.shape=await Ls(e),P.topper="custom",$=""}catch{$="badShape"}finally{D=!1,Me()}}});x("add-photos").addEventListener("click",()=>x("photo-input").click());x("photo-input").addEventListener("change",t=>{_i(Array.from(t.target.files)),t.target.value=""});x("add-photos").addEventListener("dragover",t=>t.preventDefault());x("add-photos").addEventListener("drop",t=>{t.preventDefault(),_i(t.dataTransfer.files)});x("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&Fi(e.dataset.removePhoto)});x("clear-photos").addEventListener("click",()=>Fi());for(const t of["background","music"])x(`add-${t}`).addEventListener("click",()=>x(`custom-${t}`).click()),x(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||D||G)){D=!0,ae(),$="";try{if(await Dt,t==="background"){const o=await Qi(i,1920);et(t,o),P.background="custom",await lo(o).catch(()=>{$="storage"})}else{const{audioExtension:o}=await Lt(async()=>{const{audioExtension:s}=await import("./export-folder-CoLHzmdg.js");return{audioExtension:s}},__vite__mapDeps([0,1,2])),a=o(i);if(!a)throw new Error("Unsupported audio");et(t,i),z.musicExtension=a,P.track="custom",await uo({blob:i,extension:a}).catch(()=>{$="storage"})}}catch{$=t==="music"?"badAudio":"badImage"}finally{D=!1,Me()}}});x("studio-preview").addEventListener("click",()=>{xe(),Bt().catch(()=>{}),st.preview(!0)});x("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!(D||G||!zt)){$="",G=!0,ae();try{const e=_t(),i=[...oe],o={background:e.background==="custom"?z.backgroundBlob:void 0,music:e.track==="custom"?z.musicBlob:void 0,musicExtension:z.musicExtension},[{exportFolder:a},s]=await Promise.all([Lt(()=>import("./export-folder-CoLHzmdg.js"),__vite__mapDeps([0,1,2])),Bt()]);await a(e,i,o,s,Ct),$="done"}catch(e){console.error(e),$="exportError"}finally{G=!1,ae()}}});$i();xe();Ci||Bt().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&st.preview(!0);export{Mo as a,At as b,as as c,es as f,_e as g,di as l,is as p,ko as s,Tt as t,Ne as v};
