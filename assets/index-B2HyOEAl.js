const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-nODrOYtL.js","assets/three-renderer-CRCbX0cq.js","assets/three-core-BiyTx0_b.js"])))=>i.map(i=>d[i]);
import{W as Si}from"./three-renderer-CRCbX0cq.js";import{aJ as Ke,cg as Li,V as I,ch as pe,o as Ut,ci as Qi,av as N,au as rt,bE as nt,c1 as ti,cj as Qt,d as Ei,ay as Ti,m as ei,ah as Oe,H as Pi,i as Rt,P as Ci,ck as Ai,cl as bt}from"./three-core-BiyTx0_b.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function i(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=i(o);fetch(o.href,s)}})();const zi="modulepreload",$i=function(e){return"/everlight/"+e},Ue={},fe=function(t,i,a){let o=Promise.resolve();if(i&&i.length>0){let c=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),n=l?.nonce||l?.getAttribute("nonce");o=c(i.map(u=>{if(u=$i(u),u in Ue)return;Ue[u]=!0;const d=u.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":zi,d||(f.as="script"),f.crossOrigin="",f.href=u,n&&f.setAttribute("nonce",n),document.head.appendChild(f),d)return new Promise((p,x)=>{f.addEventListener("load",p),f.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(l){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=l,window.dispatchEvent(n),!n.defaultPrevented)throw l}return o.then(l=>{for(const n of l||[])n.status==="rejected"&&s(n.reason);return t().catch(s)})},Fi=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],Ht={templates:Fi},_i={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Bi="fonts/hanzi-medians.bin",qi="art/parchment.webp",Bt={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Di="vision/hand-worker.mjs",Vs=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Oi(e){return Promise.allSettled(Object.entries(_i).map(async([t,i])=>{const a=await e.url(i);if(!a)return;const o=new FontFace(t,`url("${a}")`);document.fonts.add(await o.load())}))}const me={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},Lt={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},ge={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Ui={subtitle:["Gift studio","贺卡工作室"],title:["Merry Christmas","圣诞快乐"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],edition:["A Christmas letter","一封圣诞来信"],seal:["Everlight","冬日星光"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function xt(e,t){return Ui[t]?.[e==="zh"?1:0]??""}function Ii(e){const t=e.language;return[{role:"title",text:xt(t,"title")},{role:"to",text:e.to?t==="zh"?`亲爱的${e.to}：`:`Dear ${e.to},`:xt(t,"dedication")},{role:"message",text:e.message||xt(t,"blessing")},{role:"from",text:e.signature||xt(t,"signature")}]}const ee=(e,t)=>typeof e=="string"?e.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"",ie=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t),ji=["star","heart","snowflake","custom"];function Mt(e={}){const t=Array.isArray(e.shape)?e.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(s=>Number.isFinite(s)&&Math.abs(s)<=1)):[],i=ji.includes(e.topper)&&(e.topper!=="custom"||t.length)?e.topper:"heart",a=Array.isArray(e.colors)&&e.colors.length===2&&e.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...e.colors]:Lt.rose;return{version:1,language:e.language==="zh"?"zh":"en",to:ee(e.to,64),message:ee(e.message,600),signature:ee(e.signature,64),topper:i,shape:t,colors:a,palette:ie(Lt,e.palette)?e.palette:e.palette==="custom"?"custom":"rose",background:ie(ge,e.background)||e.background==="custom"?e.background:"night",track:ie(me,e.track)||e.track==="custom"?e.track:"track1",photos:Array.isArray(e.photos)?e.photos.filter(o=>/^photo-\d+$/u.test(o)):[]}}function Ie(e){e?.getTracks().forEach(t=>t.stop())}class Ri{constructor(t,i,a,o){this.video=t,this.resolveSource=i,this.onState=a,this.onHands=o,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const a=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(a?"cameraDenied":"cameraUnavailable")}if(this.closed)return Ie(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",()=>this.useMainThread()),t.addEventListener("message",({data:i})=>{this.worker!==t||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),t.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:t}=await fe(async()=>{const{createHandDetector:a}=await import("./hand-model-BcvwF899.js");return{createHandDetector:a}},[]);if(this.closed)return;const i=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(t,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(t,i)}queueFrame(){const t=i=>{if(this.closed)return;const a=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=a&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{const{landmarks:a}=this.detector.detectForVideo(this.video,t);this.deliver(a,t)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,t))}async sendFrame(t,i){let a;try{if(a=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:a,time:i},[a]),a=void 0}catch{this.worker===t&&this.useMainThread()}finally{a?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Ie(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const Hi=300,V=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function je(e,t,i){const a=t.x-e.x,o=t.y-e.y,s=(t.z??0)-(e.z??0),l=i.x-t.x,n=i.y-t.y,c=(i.z??0)-(t.z??0),u=Math.hypot(a,o,s)*Math.hypot(l,n,c);return u?(a*l+o*n+s*c)/u:-1}function Gi(e){if(!e||e.length!==21)return null;const t=e[0],i=V(e[5],e[17]),a=V(t,e[9]);if(a<.025)return null;const[o,s,l,n]=[5,9,13,17].map(u=>{const[d,h,f,p]=e.slice(u,u+4);return je(d,h,p)>.54&&je(h,f,p)>.36&&V(t,p)>V(t,h)+a*.12}),c=V(e[8],e[12])>i*.29;return o&&s&&l&&n?"palm":o&&s&&!l&&!n&&c?"peace":o&&!s&&!l&&!n?"point":!o&&!s&&!l&&!n&&[8,12,16,20].every(u=>V(e[u],e[9])<a*.9)?"fist":null}class ii{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,t!==this.pose&&(this.pose=t,this.since=i,this.sent=!1),t&&!this.sent&&i-this.since>=Hi&&(this.sent=!0,this.trigger(t))}}const Re=200,Wi=.035,Vi=e=>Math.max(0,Math.min(1,e));function He(e){const t=[0,5,9,13,17];return{x:1-t.reduce((i,a)=>i+e[a].x,0)/t.length,y:t.reduce((i,a)=>i+e[a].y,0)/t.length}}class Ni{constructor({onPose:t,onOrbit:i,onScale:a,onLost:o}){this.hold=new ii(t),this.onOrbit=i,this.onScale=a,this.onLost=o,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,i,a,o){this.lastSample!==null&&i-this.lastSample>Re&&this.lose();const s=t.filter(h=>h.length===21),l=Math.min(s.length,2);if(this.lastSample=i,l!==this.topology&&(this.reanchor(),this.topology=l,this.topologySince=i,l||this.onLost()),!l||i-this.topologySince<65)return;const n=He(s[0]);if(l===2){const h=Math.max(.1,V(n,He(s[1])));!o&&this.span&&Math.abs(Math.log(h/this.span))>.025&&(this.onScale(h/this.span),this.span=h),this.span??=h;return}const c=Gi(s[0]),u=a&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=n,this.center??=n,V(n,this.anchor)>Wi){const h=i<this.movingUntil?this.center:this.anchor;!u&&!o&&this.onOrbit(n.x-h.x,n.y-h.y),this.anchor=n,this.movingUntil=i+110}else i<this.movingUntil&&V(n,this.center)>.009&&(!u&&!o&&this.onOrbit(n.x-this.center.x,n.y-this.center.y),this.anchor=n,this.movingUntil=i+110);this.center=n;const d=i>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(d?c:null,i),this.hold.sent&&(this.firedPose=c),u){const h=s[0][8],f=p=>Vi((p-.12)/.76);this.pointTarget={x:f(1-h.x),y:f(h.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,i){if(this.lastSample!==null&&t-this.lastSample>Re&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const a=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*a,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*a,this.cursor}}const Xi=1e6,st=1e3,Zi=new Ke(2,2),se=new Li,Yi=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Ge=`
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
  }`;function ae(e,t,i=!1){const a=new pe,o=new rt({glslVersion:ti,uniforms:t,vertexShader:Yi,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:i?nt:Ti,transparent:i}),s=new ei(Zi,o);return s.frustumCulled=!1,a.add(s),a}function oe(e,t,i){return new Ei(e,t,{depthBuffer:!1,...i})}class Ji{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new I(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new I(.69,.11,.34)},uHigh:{value:new I(1,.73,.4)},uPositions:{value:null}};const i=t.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>oe(st,st,{type:Pi,minFilter:Oe,magFilter:Oe})),t.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(o=>o.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=ae(`${Ge}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${st} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new pe,this.glowScene.add(this.glow),this.glowBuffer=oe(1,1),this.blurBuffer=oe(1,1);const a=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Ut}},this.spread=ae(a,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Ut}},this.composite=ae(a.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(t){const i=new Qi;i.setAttribute("position",new N(new Float32Array(3),3)),i.instanceCount=0;const a={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},o=new rt({uniforms:a,glslVersion:ti,transparent:!0,blending:nt,depthTest:!1,depthWrite:!1,vertexShader:`${Ge}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${st}, index / ${st}), 0) : target(id, noise);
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
        }`}),s=new Qt(i,o);return s.frustumCulled=!1,s}resize(t,i,a,o){this.uniforms.uDpr.value=a,this.glow.material.uniforms.uGlowDpr.value=o*a,this.glowBuffer.setSize(Math.ceil(t*a*o),Math.ceil(i*a*o)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,i,a,o,s){const l=this.renderer;if(this.gpu){const n=this.buffers[this.index];n.scissor.set(0,0,st,Math.ceil(a/st)),n.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,s)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,l.setRenderTarget(n),l.render(this.simulation,se),this.uniforms.uPositions.value=n.texture,this.previousCount=a,this.index=1-this.index}this.uniforms.uCount.value=a,this.points.geometry.instanceCount=a,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(a/13)),this.glow.scale.setScalar(o),l.setRenderTarget(this.glowBuffer),l.render(this.glowScene,i),l.setRenderTarget(this.blurBuffer),l.render(this.spread,se),l.setRenderTarget(null),l.render(t,i),l.autoClear=!1,l.render(this.composite,se),l.autoClear=!0}}const Ki=Math.PI*2;function si(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function ts(e){const t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}const kt=Array.from({length:257},(e,t)=>ts(t/256*Ki)),ot=[0];for(let e=1;e<kt.length;e++){const[t,i]=kt[e],[a,o]=kt[e-1];ot.push(ot[e-1]+Math.hypot(t-a,i-o))}function es(e){const t=e*ot[256];let i=0,a=256;for(;a-i>1;){const s=i+a>>>1;ot[s]<t?i=s:a=s}const o=(t-ot[i])/(ot[a]-ot[i]);return kt[i].map((s,l)=>s+(kt[a][l]-s)*o)}function is(){const e=si(2736),t=520,i=new Float32Array(t*3),a=new Float32Array(t);for(let n=0;n<t;n++)i.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],n*3),a[n]=e()**4;const o=new Rt;o.setAttribute("position",new N(i,3)),o.setAttribute("aSize",new N(a,1));const s=new rt({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:nt,vertexShader:`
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
    `}),l=new Qt(o,s);return l.frustumCulled=!1,l}const ve=2*Math.PI,We=Array.from({length:10},(e,t)=>{const i=t*ve/10,a=t%2?.39:1;return[Math.sin(i)*a,Math.cos(i)*a]});function ss(e){const t=e()*10,i=We[Math.floor(t)],a=We[(Math.floor(t)+1)%10],o=t%1,s=e()<.55?.87+e()*.13:Math.sqrt(e());return[(i[0]+(a[0]-i[0])*o)*s,(i[1]+(a[1]-i[1])*o)*s]}function as(e){const t=e()*ve,i=Math.sqrt(e());return[Math.sin(t)**3*i,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2)/16*i]}function os(e){const t=Math.floor(e()*6)*ve/6;let i=0,a=e();if(e()<.65){const o=e()*.32;a=(e()<.52?.42:.65)+o*.65,i=o*(e()<.5?1:-1)}return i+=(e()-.5)*.06,[Math.sin(t)*a+Math.cos(t)*i,Math.cos(t)*a-Math.sin(t)*i]}function ai(e,t,i=1450){const a=si(937153),o=new Float32Array((i+1)*3),s=new Float32Array(i+1),l=e==="heart"?as:e==="snowflake"?os:ss;s[0]=-1;for(let c=1;c<=i;c++){const[u,d]=e==="custom"&&t?.length?t[Math.floor(a()*t.length)]:l(a);o.set([u,d,(a()-.5)*.012],c*3),s[c]=a()}const n=new Rt;return n.setAttribute("position",new N(o,3)),n.setAttribute("seed",new N(s,1)),n}function Ve(e,t){const i=new rt({transparent:!0,depthWrite:!1,depthTest:!1,blending:nt,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new I(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),a=new Qt(ai(e,null,t),i);return a.frustumCulled=!1,a}async function rs(e){const t=await createImageBitmap(e),i=document.createElement("canvas");i.width=i.height=72;const a=i.getContext("2d",{willReadFrequently:!0}),o=68/Math.max(t.width,t.height),s=t.width*o,l=t.height*o;a.drawImage(t,(72-s)/2,(72-l)/2,s,l),t.close();const n=a.getImageData(0,0,72,72).data,c=[];for(let v=0;v<72;v++)for(let k=0;k<72;k++){const T=(v*72+k)*4;n[T+3]>128&&Math.min(n[T],n[T+1],n[T+2])<235&&c.push([k,v])}if(c.length<12){for(let v=0;v<5184;v++)n[v*4+3]>128&&c.push([v%72,Math.floor(v/72)]);if(c.length>s*l*.86)throw new Error("Upload a shape with a visible silhouette.")}if(c.length<12)throw new Error("The shape has too few visible pixels.");const u=c.map(([v])=>v),d=c.map(([,v])=>v),h=Math.min(...u),f=Math.min(...d),p=Math.max(...u),x=Math.max(...d),M=Math.max(p-h,x-f,1)/2;return c.map(([v,k])=>[Math.round((v-(h+p)/2)/M*1e3)/1e3,Math.round(((f+x)/2-k)/M*1e3)/1e3])}function we(e,t,i){let a=9241;const o=()=>(a=a*1664525+1013904223>>>0)/4294967296,s=new Float32Array(e*t);for(let n=0;n<e;n++)s.set(i(o),n*t);const l=new Rt;return l.setAttribute("position",new N(new Float32Array(e*3),3)),l.setAttribute("seed",new N(s,t)),l}function ye(e,t,i,a){const o=new Qt(e,new rt({uniforms:t,vertexShader:i,fragmentShader:a,transparent:!0,depthWrite:!1,depthTest:!1,blending:nt}));return o.frustumCulled=!1,o}const oi=1100;function ns(){const e=we(oi,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return ye(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function ls(){const e=we(64,4,t=>[t()*6.2832,.35+t()*.55,t(),t()]);return ye(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new I(1,.5,.6)},uHigh:{value:new I(1,.85,.6)}},`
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
    }`)}function cs(){const e=we(900,4,t=>{const i=t()*1.7-.7,a=t()*6.2832,o=Math.sqrt(1-i*i);return[Math.cos(a)*o,i,Math.sin(a)*o,t()]});return ye(e,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new I(0,3.5,0)}},`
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
    }`)}const It=1450,ri=3850,qt=It+ri+450,us={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},Ne=13.85,{clamp:X,damp:ft,lerp:Xe,smoothstep:Z}=bt;function hs(){const t=new Rt;t.setAttribute("position",new N(new Float32Array(2800*3),3)),t.setAttribute("seed",new N(Float32Array.from({length:2800},(o,s)=>s),1));const i=new rt({transparent:!0,depthWrite:!1,depthTest:!1,blending:nt,uniforms:{build:{value:0},dpr:{value:1},alpha:{value:1}},vertexShader:`attribute float seed;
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
      }`}),a=new Qt(t,i);return a.frustumCulled=!1,a}function ds(){const e=new ei(new Ke(8.25,8.25),new rt({transparent:!0,depthWrite:!1,blending:nt,uniforms:{alpha:{value:1},hue:{value:new I(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-3.42,e.scale.y=.68,e}class ps{constructor(t,i,a={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=a,this.renderer=new Si({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new pe,this.camera=new Ci(35,1,.1,75),this.field=new Ji(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new I(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new Ai,this.world.add(this.display),this.air=is(),this.world.add(this.air),this.ground=ds(),this.wakes=hs(),this.stars=Array.from({length:5},()=>Ve("star",350)),this.topper=Ve("heart"),this.swirl=ns(),this.streaks=ls(),this.burst=cs(),this.fx=[this.swirl,this.streaks,this.burst],this.display.add(this.ground,this.swirl,this.field.points,this.streaks,this.wakes,...this.stars,this.topper,this.burst),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.orbit=new Ut,this.orbitGoal=new Ut,this.cameraDistance=Ne,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=a.fixedCount||56e3,this.dprScale=a.dprScale||1,this.bloomScale=a.bloomScale||.38,this.intervals=[],this.orbs=[],this.photoPosition=new I,this.started=this.previous=performance.now(),this.resize(),new ResizeObserver(()=>this.resize()).observe(t),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(t,i){this.topper.geometry.dispose(),this.topper.geometry=ai(t,i)}setColors(t,i=!1){for(const[a,o]of[this.low,this.high].entries()){const s=Number.parseInt(t[a].slice(1),16);o.set((s>>16)/255,(s>>8&255)/255,(s&255)/255)}i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){this.state=t,this.targetWeights.fromArray(us[t])}setBackground(t){this.snow=+(t==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=this.orbitGoal.y=0}orbitBy(t,i){this.orbitGoal.x=X(this.orbitGoal.x-t*3.9,-2.1,2.1),this.orbitGoal.y=X(this.orbitGoal.y+i*2.3,-.23,.35)}scaleBy(t){this.scaleTarget=X(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=X(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,i){let a;for(const o of this.orbs)o.active&&Math.hypot(t-o.x,i-o.y)<=o.radius+11&&(!a||o.depth<a.depth)&&(a=o);return a?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const t=Math.min(devicePixelRatio,1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(t*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.wakes.material.uniforms.dpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(t,i){if(this.settings.fixedCount||t<=0||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((n,c)=>n-c);const a=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const o=this.dprScale,s=this.bloomScale,l=this.field.gpu?Xi:3e5;a>20.7?(this.count=Math.max(15e3,Math.round(this.count*(a>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):a<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(l,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(o!==this.dprScale||s!==this.bloomScale)&&this.resize()}frame(t){if(document.hidden)return;const i=t-this.previous,a=X(i/1e3,0,.05);this.previous=t;const o=this.reduced?12:(t-this.started)/1e3,s=this.showStart===void 0?1/0:t-this.showStart,l=this.reduced?2:X((s-It)/ri*1.1,-.07,2);this.adapt(i,t),this.cameraDistance=ft(this.cameraDistance,Ne*this.zoom*Math.max(1,.8/this.camera.aspect),7,a),this.orbit.x=ft(this.orbit.x,this.orbitGoal.x,9,a),this.orbit.y=ft(this.orbit.y,this.orbitGoal.y,9,a);const n=.1+this.orbit.y,c=this.cameraDistance*Math.cos(n);this.camera.position.set(Math.sin(this.orbit.x)*c,Math.sin(n)*this.cameraDistance,Math.cos(this.orbit.x)*c),this.camera.lookAt(0,.04,0),this.camera.updateMatrixWorld(),this.gestureScale=ft(this.gestureScale,this.scaleTarget,7,a),this.display.scale.setScalar(this.gestureScale);const u=this.reduced?1:1-Math.exp(-4.5*a);this.weights.lerp(this.targetWeights,u),this.turn=ft(this.turn,o*.068+this.pointer*.33,3.1,a);const d=this.field.uniforms;d.uBuild.value=l,d.uTime.value=o,d.uTurn.value=this.turn,d.uLow.value.lerp(this.low,u),d.uHigh.value.lerp(this.high,u),this.air.material.uniforms.uTime.value=o,this.air.material.uniforms.uSnow.value=ft(this.air.material.uniforms.uSnow.value,this.snow,2,a);const h=this.ground.material.uniforms;h.hue.value.copy(d.uLow.value).lerp(d.uHigh.value,.38),h.alpha.value=(.3+.7*this.weights.x)*Z(l,-.045,.18),h.time.value=o,this.updateStars(o,l),this.updateEffects(o,l,s,a),this.field.render(this.world,this.camera,this.count,this.gestureScale,a),this.positionOrbs(o),this.onFrame?.(t,a,s)}updateStars(t,i){const a=i>-.046&&i<1.15,o=Z(i,-.045,.03)*(1-Z(i,1.045,1.15));this.wakes.visible=a,this.wakes.material.uniforms.build.value=i,this.wakes.material.uniforms.alpha.value=o;for(const[n,c]of this.stars.entries()){const u=X(i-n*.034,0,1),d=i*Math.PI*6.5+n*Math.PI*.4+.6,h=(2.9*(1-u)**.84+.07)*(1-Z(i,1.05,1.14)),f=Z(i,-.045,.034);c.visible=a,c.position.set(Xe((n-2)*.32,Math.cos(d)*h,f),Xe(-.8,-3.42+6.56*u,f),Math.sin(d)*h*f),c.scale.setScalar(.25+(1-u)*.075),c.rotation.set(c.position.z*-.017,this.orbit.x,t*.6+n*2.1);const p=c.material.uniforms;p.opacity.value=o,p.time.value=t,p.flare.value=.83,p.tint.value.set(1,.85-n*.053,.49+n*.065)}const s=Z(i,1.025,1.25);this.topper.visible=s*this.weights.x>.001,this.topper.position.set(0,3.51-(1-s)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*s)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.2;const l=this.topper.material.uniforms;l.time.value=t,l.opacity.value=1.65*this.weights.x*s,l.flare.value=.79}updateEffects(t,i,a,o){const s=this.weights.x,l=Z(i,1,1.3)*s,n=X(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(oi*n));const c=this.swirl.material.uniforms;c.uTime.value=t,c.uAlpha.value=Z(i,.15,.9),c.uFocus.value=this.cameraDistance;const u=this.streaks.material.uniforms;u.uTime.value=t,u.uAlpha.value=l,u.uLow.value.copy(this.field.uniforms.uLow.value),u.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=t);const d=this.burst.material.uniforms,h=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=h>=0&&h<4.5,d.uTime.value=h,d.uClock.value=t,d.uOrigin.value.set(0,3.5,0)}positionOrbs(t){const i=this.orbs.length,a=1-this.weights.x;if(a<.012&&this.state==="tree"){if(this.orbsVisible)for(const c of this.orbs)c.active=!1,c.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const o=this.weights.y/Math.max(a,.001),s=Math.ceil(Math.sqrt(i*1.55)),l=Math.ceil(i/s),n=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let c=0;c<i;c++){const u=this.orbs[c],d=Math.floor(c/s),h=c%s,f=Math.min(s,i-d*s),p=c*2.39996,[x,M]=es((c+.53)/i),v=(h-(f-1)/2)*Math.min(2.12,7.1/s)+(d%2?.44:-.29)+Math.sin(t*.45+p)*.26,k=((l-1)/2-d)*Math.min(1.58,4.9/l)+Math.sin(t*.74+p)*.27+Math.cos(c*2.12)*.27,T=1.5+Math.cos(p+t*.42)*(.98-o*.65),O=bt.lerp(v,x*.91,o),m=bt.lerp(k,M*.9+.13,o);this.photoPosition.set(O*(.2+a*.8),m*a,T).multiplyScalar(this.gestureScale).project(this.camera);const L=bt.clamp(n*(.32+T/18)*Math.min(1,3.4/Math.sqrt(i)),14,48);u.x=(this.photoPosition.x*.5+.5)*this.width,u.y=(-this.photoPosition.y*.5+.5)*this.height,u.radius=L,u.depth=this.photoPosition.z,u.active=a>.62&&this.state!=="tree";const j=L/45*(.28+a*.72),w=bt.smoothstep(a,.14,.72),Q=(c%2===0?-1:1)*(3+c%3*2)*(1-o);u.button.style.transform=`translate3d(${u.x-45}px,${u.y-45}px,0) rotate(${Q}deg) scale(${j})`,u.button.style.opacity=w.toFixed(3),u.button.style.zIndex=Math.round((1-u.depth)*1e4)}}}const fs="http://www.w3.org/2000/svg",ni=/[，。！？；、：,.!?;:—…]/u,de=/\p{Script=Han}/u,ms=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),li=e=>Array.from(ms.segment(e),({segment:t})=>t),Dt=document.createElement("canvas").getContext("2d"),ci='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',gs={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},vs={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function at(e,t={},i){const a=document.createElementNS(fs,e);for(const[o,s]of Object.entries(t))a.setAttribute(o,s);return i!==void 0&&(a.textContent=i),a}function Ze(e,t,i){Dt.font=`${i}px ${ci}`;const a=[];for(const o of e.split(`
`)){let s="";const l=o.match(/\s+|[\p{Script=Han}]|[^\s\p{Script=Han}]+/gu)??[];for(const n of l){s&&Dt.measureText(s+n).width>t&&n.trim()&&(a.push(s.trimEnd()),s="");for(const c of Dt.measureText(n).width>t?li(n):[n])s&&Dt.measureText(s+c).width>t&&(a.push(s.trimEnd()),s=""),(s||c.trim())&&(s+=c)}a.push(s.trimEnd())}return a}function ws(e,t){const i=t?.[e];if(i)return i.map(s=>s.map(([l,n],c)=>`${c?"L":"M"}${(l/1024).toFixed(3)} ${((900-n)/1024).toFixed(3)}`).join(" "));const a=e.normalize("NFD")[0],o=vs[a]||gs[a?.toLowerCase()];return o?o.split(" M").map((s,l)=>l?`M${s}`:s):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const Ye=e=>ni.test(e)?255:de.test(e)?155:/^\s+$/u.test(e)?32:71;let ys=0;class bs{constructor(t){this.writing=t.querySelector(".letter-writing"),this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++ys,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,i){this.content=t,this.medians=i,this.accessible.textContent=t.map(({text:a})=>a).join(`
`),this.layout(!0)}layout(t=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;const a=getComputedStyle(this.writing);if(this.writingWidth=parseFloat(a.width),this.writingHeight=parseFloat(a.height),this.viewportHeight=this.viewport.clientHeight,!t&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const o=at("svg",{width:i,"aria-hidden":"true"}),s=at("defs");o.append(s),this.container.append(o);const l=(d,h,f)=>{const p=h==="title",x=de.test(d)?Math.min(35,(i-16)/4.8):Math.min(48,(i-16)/5.6),M=Math.min(22,i*.095),v=(p?x:h==="from"?M+2:M)*f;return{title:p,size:v,height:Math.round(v*(p?1.36:1.32))}};let n=1;for(;n>.5;n*=.94){let d=8;for(const{text:h,role:f}of this.content){if(!h)continue;const{title:p,size:x,height:M}=l(h,f,n);f==="from"&&(d+=11*n);for(const v of Ze(h,i-16,x))d+=v?M:M*.65;p&&(d+=7*n),f==="to"&&(d+=6*n)}if(d<=this.viewportHeight)break}let c=0,u=0;for(const{text:d,role:h}of this.content){if(!d)continue;const{title:f,size:p,height:x}=l(d,h,n);h==="from"&&(c+=11*n);for(const M of Ze(d,i-16,p)){if(!M){c+=x*.65,u+=225;continue}const v=`ink-${this.id}-${this.lines.length}`,k=at("mask",{id:v,x:0,y:c-5,width:i,height:x+15,maskUnits:"userSpaceOnUse"}),T=at("rect",{x:0,y:c-5,width:0,height:x+15,fill:"white"}),O=at("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});k.append(T,O),s.append(k);const m=c+p*.9,L=at("text",{x:8,y:m,"font-family":ci,"font-size":p,class:`ink-${h}`,mask:`url(#${v})`,"xml:space":"preserve"},M);o.append(L);const j=[];let w=0;for(const Q of li(M)){const z=L.getNumberOfChars(),lt=L.getStartPositionOfChar(Math.min(w,z-1))?.x??8,q=L.getEndPositionOfChar(Math.min(w+Q.length-1,z-1))?.x??lt+p*.55;j.push({glyph:Q,offset:w,start:lt,end:q,from:u,duration:Ye(Q)}),u+=Ye(Q),w+=Q.length}this.lines.push({label:L,completed:T,animated:O,letters:j,y:c,size:p,baseline:m,height:x,end:u,visible:-1}),c+=x,u+=140}f&&(c+=7*n),h==="to"&&(c+=6*n)}o.setAttribute("height",Math.max(18,c+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=u,this.setElapsed(this.elapsed)}prepareGlyph(t,i){if(t.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const a=de.test(i.glyph),o=Math.max(3,i.end-i.start),s=i.start-(a?0:t.size*.1),l=o+(a?0:t.size*.24),n=t.baseline-t.size*(a?.88:.74),c=t.size*(a?1:.8);this.strokeBox={x:s,top:n,width:l,height:c};let u=ws(i.glyph,this.medians);ni.test(i.glyph)&&(u=["M.27 .71Q.68 .68 .64 .94"]);for(const d of u){const h=at("path",{d,transform:`translate(${s} ${n}) scale(${l} ${c})`,"stroke-width":a?.22:.31,visibility:"hidden"});t.animated.append(h);const f=Math.max(.01,h.getTotalLength());h.setAttribute("stroke-dasharray",`${f} ${f+.02}`),this.paths.push({path:h,length:f}),this.length+=f}}setElapsed(t){this.elapsed=t;let i;for(const p of this.lines){if(t>=p.end){p.visible!==p.letters.length&&(p.completed.setAttribute("width",this.width),p.animated.replaceChildren(),p.visible=p.letters.length);continue}const x=p.letters.findIndex(k=>t<k.from+k.duration),M=p.letters[x];if(!M)continue;const v=t>=M.from?x:-1;v!==p.visible&&(p.completed.setAttribute("width",v>0?M.start+p.size*.035:0),p.animated.replaceChildren(),p.visible=v),v>=0&&!i&&(i={line:p,letter:M})}if(!i)return;const{line:a,letter:o}=i;this.current!==o&&this.prepareGlyph(a,o);let s=this.length*Math.min(1,(t-o.from)/o.duration*1.08),l;for(const{path:p,length:x}of this.paths)p.setAttribute("visibility",s>.001?"visible":"hidden"),p.setAttribute("stroke-dashoffset",Math.max(0,x-s)),s>0&&(l={path:p,distance:Math.min(x,s)}),s-=x;if(!l)return;const n=l.path.getPointAtLength(l.distance),{x:c,top:u,width:d,height:h}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:c+n.x*d,y:u+n.y*h};const f=Math.min(this.maxScroll,Math.ceil(a.y+a.height-this.viewportHeight+10));f>this.scrollTop&&(this.scrollTop=f,this.viewport.scrollTop=f),this.placeQuill()}placeQuill(){const t=this.tip.x-this.writingWidth,i=this.tip.y-this.scrollTop-this.writingHeight;this.quill.style.transform=`translate3d(calc(${t}px - var(--quill-offset)), calc(${i}px - var(--quill-drop)), 0)`}parkQuill(t=!1){const i=!!this.tip;this.tip=void 0,this.quill.classList.remove("is-writing"),this.quill.classList.toggle("is-leaving",t&&i),(!t||!i)&&this.quill.style.removeProperty("transform")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill(!0)}}async function xs(e){const{medians:t}=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json();return t}function Ns(e,t){return Object.fromEntries([...new Set(t.join(""))].filter(i=>Object.hasOwn(e,i)).map(i=>[i,e[i]]))}const Ms={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function $(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ms[e]}</svg>`}const Ot=(()=>{let e=20261219;return()=>(e=e*1664525+1013904223>>>0)/4294967296})(),W=e=>e.toFixed(2);function ks(e){const[t,i,a,o,s,l]=[5,-30,22,-96,74,-150],n=1-e;return{x:n*n*t+2*n*e*a+e*e*s,y:n*n*i+2*n*e*o+e*e*l,dx:2*n*(a-t)+2*e*(s-a),dy:2*n*(o-i)+2*e*(l-o)}}function Ss(){const e=[],t=[],i={[-1]:[],1:[]},a=["#f6f1e7","#ece4d6","#ddd2c1","#cbbda8","#b6a58c"];for(let s=0;s<=96;s++){const l=.1+s/96*.9,n=ks(l),c=Math.hypot(n.dx,n.dy),u=n.dx/c,d=n.dy/c,h=(l-.1)/.9,f=Math.sin(Math.PI*Math.min(1,h**.62*1.04))**.8*(1-h**6*.35);for(const p of[-1,1]){const x=-d*p,M=u*p,v=f*(p>0?15.5:10.5)*(.9+Ot()*.18),k=.62+h*.35,T=n.x+(x+u*k)*v,O=n.y+(M+d*k)*v,m=v*(.18+Ot()*.1),L=n.x+x*v*.55+u*(v*k*.3-m),j=n.y+M*v*.55+d*(v*k*.3-m);if(i[p].push([T,O]),(s===37||s===38||s===61)&&p>0)continue;const w=a[Math.min(4,Math.floor(Ot()*2.2+h*2.6))];(h<.14?t:e).push(`<path d="M${W(n.x)} ${W(n.y)}Q${W(L)} ${W(j)} ${W(T)} ${W(O)}" stroke="${w}" opacity="${W(.5+Ot()*.4)}"/>`)}}const o=[...i[1],...i[-1].reverse()].map(([s,l])=>`${W(s)} ${W(l)}`).join("L");return{barbs:e.join(""),fluff:t.join(""),outline:o}}const re=Ss(),Ls=`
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
    <path d="M${re.outline}Z" fill="url(#quill-vane)" opacity=".5"/>
    <g fill="none" stroke-width=".5" stroke-linecap="round">${re.barbs}</g>
    <g fill="none" stroke-width=".38" stroke-linecap="round" opacity=".75">${re.fluff}</g>
    <path d="M5-30Q22-96 74-150" fill="none" stroke="#f7f0e2" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M5.6-30Q22.6-96 74-150" fill="none" stroke="#8c7a62" stroke-width=".45" opacity=".7"/>
    <path d="M.3-.4 2.6-13Q3.4-23 4-31L7-30Q6.4-21 5-12.4Z" fill="url(#quill-barrel)" stroke="#5b4936" stroke-width=".35"/>
    <path d="M0 0 2.3-8.6Q3.6-10.2 4.9-9.2Z" fill="#241a14"/>
    <path d="m.6-1.6 2-5.4" stroke="#c9b48f" stroke-width=".3" opacity=".7"/>
  </svg>`,ne=1900,ui={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function le(e){return e.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function B(e,t,i=e){return`<button class="round-action" type="button" id="${e}" data-label="${i}">${$(t)}</button>`}function Qs(e){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${$("sparkle")}<span>Everlight</span></div>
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
          ${B("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${$("sparkle")}
              <select id="gift-palette" data-label="color">${le([...Object.keys(Lt),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${$("moon")}
              <select id="gift-background" data-label="background">${le([...Object.keys(ge),"custom"])}</select>
            </label>
            <label data-label="music">${$("volume")}
              <select id="gift-track" data-label="music">${le([...Object.keys(me),"custom"])}</select>
            </label>
            <label data-label="topper">${$("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(ui).map(t=>`<option value="${t}"></option>`).join("")}</select>
            </label>
          </div>
          <div class="dock-actions">
            ${B("dock-toggle","sliders","settings")}
            ${B("play-audio","play","play")}
            ${B("gesture-toggle","hand","camera")}
            ${B("meteor-toggle","meteor","meteor")}
            ${B("shape-heart","heart","heart")}
            ${B("shape-burst","burst","burst")}
            ${B("view-reset","refresh","reset")}
            ${B("replay-show","replay","replay")}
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
              <div class="ink-quill" aria-hidden="true">${Ls}</div>
            </div>
            <div class="letter-text sr-only"></div>
          </div>
        </article>
      </aside>
    </main>
    <div class="show-credit" id="show-credit" hidden aria-live="off">
      <div class="credit-ornament" aria-hidden="true">${$("sparkle")}</div>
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
        ${B("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${B("memory-next","right","next")}
        ${B("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function Es(e,t,i,a={}){const o=!!a.creator;e.classList.add("everlight"),e.dataset.view=o?"studio":"gift",e.dataset.phase=o?"complete":"credit",e.innerHTML=Qs(o);const s=r=>e.querySelector(`#${r}`),l=s("gift-stage"),n=e.querySelector(".gift-backdrop"),c=new bs(s("letter-paper"));Promise.resolve(i.url(qi)).then(r=>{r&&s("letter-paper").style.setProperty("--parchment",`url("${r}")`)});const u=s("memory-dialog"),d=s("gesture-dialog");i.offline&&location.protocol==="file:"&&(d.querySelector('[data-text="cameraFile"]').hidden=!1,d.querySelector('[data-text="cameraNote"]').hidden=!0,d.querySelector('[data-text="cameraPoses"]').hidden=!0,s("start-camera").hidden=!0);const h=s("gift-orbs"),f=s("gift-audio"),p=s("dock-settings"),x=matchMedia("(prefers-reduced-motion: reduce)").matches,M=s("meteor-toggle"),v=e.querySelector(".shooting-star");let k=!x,T,O,m=Mt(t),L={...a.custom},j=a.medians,w,Q,z,lt,q="tree",R=[],Wt=-1,ct=null,Ee=0,Te=0,Pe=0,Ce;const _=r=>r==="topper"?m.language==="zh"?"树顶装饰":"Tree topper":xt(m.language,r);function Ae(){clearTimeout(T),O?.cancel()}function vt(){Ae(),M.setAttribute("aria-pressed",String(k)),!(!k||document.hidden)&&(T=setTimeout(()=>{vt();const r=14+Math.random()*42,g=Math.random()<.5?r:180-r,b=22+Math.random()*20,S=Math.cos(g*Math.PI/180)*b,P=Math.sin(g*Math.PI/180)*b,H=g+180;v.style.left=`${8+Math.random()*84}%`,v.style.top=`${4+Math.random()*42}%`,v.style.width=`${70+Math.random()*150}px`,O=v.animate([{transform:`translate3d(0, 0, 0) rotate(${H}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${S}vw, ${P}vw, 0) rotate(${H}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}M.addEventListener("click",()=>{k=!k,vt()}),document.addEventListener("visibilitychange",vt),window.addEventListener("pagehide",Ae),window.addEventListener("pageshow",vt),vt();function ze(){document.documentElement.lang=m.language==="zh"?"zh-CN":"en",e.querySelectorAll("[data-text]").forEach(r=>{r.textContent=_(r.dataset.text)}),e.querySelectorAll("[data-label]").forEach(r=>{r.setAttribute("aria-label",_(r.dataset.label)),r.tagName!=="LABEL"&&(r.title=_(r.dataset.label))});for(const r of s("gift-topper").options)r.textContent=ui[r.value][m.language==="zh"?1:0];Zt(),o||(document.title=m.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}function Pt(){c.update(Ii(m),j),z===void 0?c.finish():lt!=="writing"&&c.start()}async function Vt(r){const g=++Ee,b=await(r==="custom"?L.background:i.url(ge[r]));g===Ee&&(e.dataset.background=r,b&&n.style.setProperty("--scenery",`url("${b}")`),w?.setBackground(r))}async function Ct(r,g=!1){const b=++Pe,S=await(r==="custom"?L.music:i.url(me[r]));if(!(b!==Pe||!S)){if(f.getAttribute("src")!==S&&(f.src=S),!g)return!1;try{return await f.play(),!0}catch(P){return P.name!=="NotAllowedError"&&ut("muteError"),!1}}}let Nt;async function $e(){cancelAnimationFrame(Nt),f.volume=0;const r=await Ct(m.track,!0),g=performance.now(),b=S=>{f.volume=Math.min(1,(S-g)/2e3),f.volume<1&&(Nt=requestAnimationFrame(b))};return r?Nt=requestAnimationFrame(b):f.volume=1,r}let Xt=!1;async function Fe(){if(await $e()||x){Ft();return}Ft(),Xt=!0,e.dataset.gate="waiting",s("credit-open").hidden=!1;const r=g=>{g.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(g.key)||(window.removeEventListener("pointerdown",r,!0),window.removeEventListener("keydown",r,!0),Xt=!1,delete e.dataset.gate,s("credit-open").hidden=!0,$e(),Ft())};window.addEventListener("pointerdown",r,!0),window.addEventListener("keydown",r,!0)}function ut(r){const g=s("input-status");g.textContent=r?_(r):"",g.hidden=!r}function Zt(){const r=s("play-audio"),g=f.paused?"play":"pause";r.innerHTML=$(g),r.dataset.label=g,r.setAttribute("aria-label",_(g)),r.title=_(g)}function Yt(){s("gift-palette").value=m.palette,s("gift-low").value=m.colors[0],s("gift-high").value=m.colors[1],s("gift-colors").hidden=m.palette!=="custom";for(const[r,g,b]of[["gift-background","background",m.background],["gift-track","music",m.track],["gift-topper","shape",m.topper]]){const S=s(r);S.querySelector('option[value="custom"]').hidden=g==="shape"?!m.shape.length&&!L.shape?.length:!L[g],S.value=b}}let _e=m.shape;const At=()=>L.shape?.length?L.shape:_e;function wt(r){m=Mt({...m,...r,shape:At()}),Yt(),a.onSettings?.(m)}function zt(r){q=r,e.dataset.shape=r,w?.setState(r),h.inert=r==="tree",s("shape-heart").setAttribute("aria-pressed",String(r==="heart")),s("shape-burst").setAttribute("aria-pressed",String(r==="cloud"));const g=r==="cloud"?"gather":"burst";s("shape-burst").dataset.label=g,s("shape-burst").setAttribute("aria-label",_(g)),s("shape-burst").title=_(g),$t(null)}function $t(r){ct!==r&&(ct?.classList.remove("targeted"),ct=r,ct?.classList.add("targeted"))}const Jt=new ii($t),Kt=new Ni({onPose(r){if(!d.open){if(u.open){r==="fist"&&u.close();return}r==="palm"&&q==="cloud"&&ct?_t(Number(ct.dataset.index)):r==="palm"?it("cloud"):r==="fist"?it("tree"):r==="peace"&&it("heart")}},onOrbit(r,g){w?.orbitBy(r,g)},onScale(r){w?.scaleBy(r)},onLost(){Jt.reset(),$t(null)}});function yi(r){if(r==="ready"){e.dataset.camera="ready",s("gesture-status").textContent=_("ready");return}ht(),ut(r)}function ht(){Q?.stop(),Q=void 0,e.dataset.camera="off",s("gesture-preview").hidden=!0,s("gesture-toggle").setAttribute("aria-pressed","false"),s("gesture-cursor").hidden=!0,Kt.lose()}function bi(){ht(),ut(),s("gesture-preview").hidden=!1,s("gesture-status").textContent=_("starting"),s("gesture-toggle").setAttribute("aria-pressed","true"),e.dataset.camera="starting",Q=new Ri(s("gesture-video"),async()=>{const[r,g,b,S]=await Promise.all([i.url(i.offline?Bt.worker:Di),i.url(Bt.loader),i.url(Bt.wasm),i.url(Bt.model)]);return{worker:r,settings:{loader:g,wasm:b,model:S}}},yi,(r,g)=>Kt.receive(r,g,q==="cloud",u.open)),Q.start()}function xi(r,g){if(!Q||!w)return;const b=Kt.frame(r,g),S=s("gesture-cursor");if(S.hidden=!b||q!=="cloud"||u.open,S.hidden){Jt.reset();return}const P=b.x*w.width,H=b.y*w.height;S.style.transform=`translate(${P}px, ${H}px)`;const G=w.findOrb(P,H);Jt.update(G??null,r)}function et(r){lt!==r&&(lt=r,e.dataset.phase=r,s("show-credit").hidden=r!=="credit"&&r!=="dissolve",s("skip-show").hidden=r==="complete",r==="complete"&&(c.finish(),s("letter-scroll").scrollTop=0))}function Ft(){if(ut(),zt("tree"),x){yt();return}z=performance.now(),w?.replay(z),c.start(),et("credit")}function yt(){z=void 0,w?.skip(),et("complete")}function Be(r){const g=Math.min(.05,(r-(Ce??r))/1e3);if(Ce=r,Xt&&z!==void 0&&(z=r,w&&(w.showStart=r)),z!==void 0&&!document.hidden){const b=r-z;b<It-200?et("credit"):b<It+100?et("dissolve"):b<qt?et("climb"):b<qt+ne?et("unfurl"):b<qt+ne+(c.total??2e3)?(et("writing"),c.setElapsed(b-qt-ne)):yt()}xi(r,g),requestAnimationFrame(Be)}function it(r){z!==void 0&&yt(),zt(r)}function _t(r){if(!R[r])return;Wt=r;const g=s("memory-image");g.src=R[r],g.alt=`${_("photo")} ${r+1}`,s("memory-counter").value=`${r+1} / ${R.length}`,s("memory-previous").hidden=s("memory-next").hidden=R.length<2,u.open||u.showModal()}async function qe(r){const g=++Te,b=(await Promise.all(r.map(P=>typeof P=="object"?P.url:i.url(P)))).filter(Boolean);if(g!==Te)return;R=b;const S=R.map((P,H)=>{const G=document.createElement("button");G.type="button",G.className="memory-orb",G.dataset.index=H,G.setAttribute("aria-label",`${_("photo")} ${H+1}`);const te=new Image;return te.src=P,te.alt="",G.append(te),G.addEventListener("click",()=>_t(H)),G});h.replaceChildren(...S),w?.setOrbs(S)}function Mi(r,g,b={}){const S=m,P=L;L={...L,...b},m=Mt(r),m.shape.length&&(_e=m.shape),S.language!==m.language&&ze(),(S.topper!==m.topper||m.topper==="custom"&&P.shape!==L.shape)&&w?.setTopper(m.topper,At()),w?.setColors(m.colors),Yt(),Pt(),(S.background!==m.background||P.background!==L.background)&&Vt(m.background),(S.track!==m.track||P.music!==L.music)&&f.hasAttribute("src")&&Ct(m.track,!f.paused),g&&qe(g)}s("gift-palette").addEventListener("change",r=>{const g=r.target.value,b=Lt[g]??m.colors;wt({palette:g,colors:b}),w?.setColors(b)});for(const r of["gift-low","gift-high"])s(r).addEventListener("input",()=>{const g=[s("gift-low").value,s("gift-high").value];wt({colors:g,palette:"custom"}),w?.setColors(g)});s("gift-background").addEventListener("change",r=>{wt({background:r.target.value}),Vt(m.background)}),s("gift-track").addEventListener("change",r=>{wt({track:r.target.value}),Ct(m.track,!f.paused)}),s("gift-topper").addEventListener("change",r=>{wt({topper:r.target.value}),w?.setTopper(m.topper,At())}),s("dock-toggle").setAttribute("aria-expanded","false"),s("dock-toggle").setAttribute("aria-controls","dock-settings"),s("dock-toggle").addEventListener("click",()=>{p.hidden=!p.hidden,s("dock-toggle").setAttribute("aria-expanded",String(!p.hidden))}),s("play-audio").addEventListener("click",()=>{ut(),f.paused?Ct(m.track,!0):f.pause()}),f.addEventListener("play",Zt),f.addEventListener("pause",Zt),f.addEventListener("error",()=>ut("muteError")),s("skip-show").addEventListener("click",yt),s("replay-show").addEventListener("click",Ft),s("shape-heart").addEventListener("click",()=>it(q==="heart"?"tree":"heart")),s("shape-burst").addEventListener("click",()=>it(q==="cloud"?"tree":"cloud")),s("view-reset").addEventListener("click",()=>w?.resetView()),s("gesture-toggle").addEventListener("click",()=>Q?ht():d.showModal()),s("start-camera").addEventListener("click",()=>{d.close(),bi()}),s("stop-camera").addEventListener("click",ht),e.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>d.close()),s("memory-close").addEventListener("click",()=>u.close()),s("memory-previous").addEventListener("click",()=>_t((Wt+R.length-1)%R.length)),s("memory-next").addEventListener("click",()=>_t((Wt+1)%R.length)),u.addEventListener("click",r=>{r.target===u&&u.close()}),u.addEventListener("keydown",r=>{r.key==="ArrowLeft"&&s("memory-previous").click(),r.key==="ArrowRight"&&s("memory-next").click()}),u.addEventListener("close",()=>$t(null));let dt;const pt=s("gift-world");pt.addEventListener("pointerdown",r=>{Q||r.button!==0||(pt.setPointerCapture(r.pointerId),dt=[r.clientX,r.clientY])}),pt.addEventListener("pointermove",r=>{!w||Q||(dt?(w.orbitBy((r.clientX-dt[0])/l.clientWidth,(r.clientY-dt[1])/l.clientHeight),dt=[r.clientX,r.clientY]):w.pointer=(r.offsetX/l.clientWidth-.5)*2)});for(const r of["pointerup","pointercancel","lostpointercapture"])pt.addEventListener(r,()=>{dt=void 0});l.addEventListener("wheel",r=>{!w||r.ctrlKey||r.target.closest(".gift-dock")||(r.preventDefault(),w.zoomBy(r.deltaY*(r.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",r=>{!Q&&!r.target.closest("button, .gift-dock")&&it(q==="cloud"?"tree":"cloud")}),pt.addEventListener("contextmenu",r=>{Q||(r.preventDefault(),it(q==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",ht);function De(r){e.dataset.view=r?"preview":"studio",s("leave-preview").hidden=!r,r?Fe():(yt(),ht(),zt("tree"),f.pause())}s("leave-preview")?.addEventListener("click",()=>De(!1)),ze(),Yt(),Pt(),zt("tree"),Vt(m.background),qe(m.photos),o||Fe();const ki=Oi(i).then(()=>Pt());return requestAnimationFrame(Be),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{w=new ps(l,pt,a.performance),w.setTopper(m.topper,At()),w.setColors(m.colors,!0),w.setBackground(m.background),w.setState(q),w.setOrbs([...h.children]),z!==void 0&&w.replay(z),a.profile&&a.profile(w)}catch(r){console.warn(r),s("stage-error").hidden=!1}})),{preview:De,setData:Mi,setMedians(r){j=r,Pt()},fontsReady:ki,get data(){return m}}}const Ts="everlight-card",hi="photos",Et="media";let ce;function Ps(){return ce??=new Promise((e,t)=>{const i=indexedDB.open(Ts,2);i.onupgradeneeded=a=>{a.oldVersion<1&&i.result.createObjectStore(hi,{keyPath:"id"}),a.oldVersion<2&&i.result.createObjectStore(Et)},i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)}).catch(e=>{throw ce=null,e}),ce}async function tt(e,t,i=hi){const a=await Ps();return new Promise((o,s)=>{const l=a.transaction(i,e),n=t(l.objectStore(i));l.oncomplete=()=>o(n?.result),l.onabort=()=>s(l.error)})}function Cs(){return tt("readonly",e=>e.getAll())}function As(e){return tt("readwrite",t=>e.forEach(i=>t.put(i)))}function zs(e){return tt("readwrite",t=>t.delete(e))}function $s(){return tt("readwrite",e=>e.clear())}function Fs(){return tt("readonly",e=>e.get("background"),Et)}function _s(e){return tt("readwrite",t=>t.put(e,"background"),Et)}function Bs(){return tt("readonly",e=>e.get("music"),Et)}function qs(e){return tt("readwrite",t=>t.put(e,"music"),Et)}async function di(e,t){if(e.type&&!e.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(e),a=Math.min(1,t/Math.max(i.width,i.height)),o=document.createElement("canvas");o.width=Math.max(1,Math.round(i.width*a)),o.height=Math.max(1,Math.round(i.height*a)),o.getContext("2d").drawImage(i,0,0,o.width,o.height),i.close();const s=await new Promise(l=>o.toBlob(l,"image/webp",.87));if(!s)throw new Error("Photo encoding failed");return s}async function Ds(e,t){const i=await di(e,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),o=>o.toString(16)).join("-"),name:e.name,order:t,blob:i}}const Os=document.getElementById("app"),pi="everlight-letter",Us=new URL("/everlight/",document.baseURI),be={url:e=>new URL(e,Us).href,async blob(e){const t=await fetch(this.url(e));if(!t.ok)throw new Error(`Could not load ${e}.`);return t.blob()}},Is={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function js(){try{return JSON.parse(localStorage.getItem(pi))??{}}catch{return{}}}let Y=js(),D=Y.language==="zh"?"zh":"en",E=Mt({...Y,colors:Y.colors??Lt.rose,background:Y.background||"night"}),J=[],C={shape:E.shape},xe=!1,F=!1,U=!1,A="",fi,ue;const St=e=>Is[e]?.[D==="zh"?1:0]??"",Gt=Es(Os,E,be,{creator:!0,onSettings(e){E=e,Se(),mi()},...Rs()});function Rs(){const e=new URLSearchParams(location.search);return e.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:e.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:e.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const Je=(e,t,i)=>`<label class="studio-field" for="${e}"><span data-studio="${t}"></span>${i}</label>`,he=(e,t,i=e)=>`<button class="studio-quiet" type="button" id="${e}">${$(t)}<span data-studio="${i}"></span></button>`,Me=document.getElementById("studio-slot");Me.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${Je("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${Je("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([e,t])=>`<button type="button" class="studio-quiet" data-topper="${e}">
            ${$(t)}<span data-studio="${e}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${he("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${he("add-background","moon","background")}
        ${he("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    <div class="studio-actions">
      <button type="button" class="studio-quiet" id="studio-preview">${$("play")}<span data-studio="preview"></span></button>
      <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${$("arrow")}</button>
    </div>
    <p class="studio-status" id="studio-status" role="status" hidden></p>
    <p class="studio-privacy">${$("lock")}<span data-studio="privacy"></span></p>
  </form>`;const y=e=>document.getElementById(e);for(const[e,t]of[["recipient","to"],["message","message"],["signature","signature"]])y(e).value=typeof Y[t]=="string"?Y[t]:"";let Tt=Ht.templates.find(({id:e,[D]:t})=>e===Y.template&&t===y("message").value)?.id;function ke(){return Mt({...E,language:D,to:y("recipient").value,message:y("message").value,signature:y("signature").value,shape:C.shape})}function mi(){try{const e=ke();localStorage.setItem(pi,JSON.stringify({language:D,to:y("recipient").value,message:y("message").value,signature:y("signature").value,template:Tt,topper:e.topper,shape:e.shape,colors:e.colors,palette:e.palette,background:e.background,track:e.track}))}catch{}}function K(){y("export-gift").disabled=!xe||F||U,y("studio-preview").disabled=F||U,y("studio-status").hidden=!A&&!U,y("studio-status").textContent=St(U?"working":A),y("add-background").classList.toggle("attached",!!C.backgroundBlob),y("add-music").classList.toggle("attached",!!C.musicBlob)}function Se(){Me.querySelectorAll("[data-topper]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.topper===E.topper))})}function gi(){Me.querySelectorAll("[data-studio]").forEach(t=>{t.textContent=St(t.dataset.studio)});const e=y("blessing-template");e.setAttribute("aria-label",St("template")),e.replaceChildren(new Option(St("template"),""),...Ht.templates.map(t=>new Option(t.label[D],t.id))),e.value=Tt||"",y("studio-language").textContent=D==="zh"?"English":"中文",document.title=D==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",K(),Se()}function mt(e=!1){E=ke(),mi(),Gt.setData(E,e?J:void 0,{background:C.background,music:C.music,shape:C.shape}),Se()}function Hs(){const e=y("studio-photos"),t=J.map((i,a)=>{const o=document.createElement("div"),s=new Image;s.src=i.url,s.alt="";const l=document.createElement("button");return l.type="button",l.dataset.removePhoto=i.id,l.innerHTML=$("close"),l.setAttribute("aria-label",`${St("remove")} ${a+1}`),o.append(s,l),o});e.replaceChildren(...t),y("clear-photos").hidden=!J.length}function Le(){return ue??=be.blob(Bi).then(xs).then(e=>(fi=e,Gt.setMedians(e),e)).catch(e=>{throw ue=void 0,e}),ue}function jt(e,t){C[e]&&URL.revokeObjectURL(C[e]),C[e]=t?URL.createObjectURL(t):void 0,C[`${e}Blob`]=t}function gt(){mt(!0),Hs(),K()}const Qe=Promise.allSettled([Cs(),Fs(),Bs()]).then(([e,t,i])=>{if(e.status==="fulfilled"?J=e.value.sort((a,o)=>a.order-o.order).map(a=>({...a,url:URL.createObjectURL(a.blob)})):A="storage",t.status==="fulfilled"&&t.value){if(jt("background",t.value),E.background==="night"&&!Y.background)try{localStorage.getItem("everlight-background")==="custom"&&(E.background="custom")}catch{}}else E.background==="custom"&&(E.background="night");i.status==="fulfilled"&&i.value?.blob?(jt("music",i.value.blob),C.musicExtension=i.value.extension):E.track==="custom"&&(E.track="track1"),xe=!0,gt()});async function vi(e){if(!(!e.length||F||U)){F=!0,A="",K();try{await Qe;const t=[];for(const[i,a]of Array.from(e).entries())try{t.push(await Ds(a,Date.now()+i))}catch{A="badImage"}try{await As(t)}catch{A="storage"}J.push(...t.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{F=!1,gt()}}}async function wi(e){if(!(F||U)){F=!0,K();try{await Qe,e?await zs(e):await $s(),J=J.filter(t=>e&&t.id!==e?!0:(URL.revokeObjectURL(t.url),!1))}catch{A="storage"}finally{F=!1,gt()}}}for(const e of["recipient","message","signature"])y(e).addEventListener("input",()=>{e==="message"&&(Tt=void 0,y("blessing-template").value=""),mt()});y("studio-language").addEventListener("click",()=>{D=D==="en"?"zh":"en";const e=Ht.templates.find(({id:t})=>t===Tt);e&&(y("message").value=e[D]),gi(),gt()});y("blessing-template").addEventListener("change",e=>{const t=Ht.templates.find(({id:i})=>i===e.target.value);t&&(Tt=t.id,y("message").value=t[D],mt())});y("studio-toppers").addEventListener("click",e=>{const t=e.target.closest("[data-topper]")?.dataset.topper;t&&(t==="custom"?y("shape-file").click():(E.topper=t,mt()))});y("shape-file").addEventListener("change",async e=>{const[t]=e.target.files;if(e.target.value="",!!t){F=!0,K();try{C.shape=await rs(t),E.topper="custom",A=""}catch{A="badShape"}finally{F=!1,gt()}}});y("add-photos").addEventListener("click",()=>y("photo-input").click());y("photo-input").addEventListener("change",e=>{vi(Array.from(e.target.files)),e.target.value=""});y("add-photos").addEventListener("dragover",e=>e.preventDefault());y("add-photos").addEventListener("drop",e=>{e.preventDefault(),vi(e.dataTransfer.files)});y("studio-photos").addEventListener("click",e=>{const t=e.target.closest("[data-remove-photo]");t&&wi(t.dataset.removePhoto)});y("clear-photos").addEventListener("click",()=>wi());for(const e of["background","music"])y(`add-${e}`).addEventListener("click",()=>y(`custom-${e}`).click()),y(`custom-${e}`).addEventListener("change",async t=>{const[i]=t.target.files;if(t.target.value="",!(!i||F||U)){F=!0,K(),A="";try{if(await Qe,e==="background"){const a=await di(i,1920);jt(e,a),E.background="custom",await _s(a).catch(()=>{A="storage"})}else{const{audioExtension:a}=await fe(async()=>{const{audioExtension:s}=await import("./export-folder-nODrOYtL.js");return{audioExtension:s}},__vite__mapDeps([0,1,2])),o=a(i);if(!o)throw new Error("Unsupported audio");jt(e,i),C.musicExtension=o,E.track="custom",await qs({blob:i,extension:o}).catch(()=>{A="storage"})}}catch{A=e==="music"?"badAudio":"badImage"}finally{F=!1,gt()}}});y("studio-preview").addEventListener("click",()=>{mt(),Le().catch(()=>{}),Gt.preview(!0)});y("studio-form").addEventListener("submit",async e=>{if(e.preventDefault(),!(F||U||!xe)){A="",U=!0,K();try{const t=ke(),i=[...J],a={background:t.background==="custom"?C.backgroundBlob:void 0,music:t.track==="custom"?C.musicBlob:void 0,musicExtension:C.musicExtension},[{exportFolder:o},s]=await Promise.all([fe(()=>import("./export-folder-nODrOYtL.js"),__vite__mapDeps([0,1,2])),Le()]);await o(t,i,a,s,be),A="done"}catch(t){console.error(t),A="exportError"}finally{U=!1,K()}}});gi();mt();fi||Le().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&Gt.preview(!0);export{Vs as a,ge as b,Ui as c,_i as f,Mt as g,Ii as l,qi as p,Ns as s,me as t,Bt as v};
