const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-DfLigSTd.js","assets/three-renderer-BU_giW-X.js","assets/three-core-D0Gg1rgs.js"])))=>i.map(i=>d[i]);
import{W as ai}from"./three-renderer-BU_giW-X.js";import{aJ as je,cg as Ci,V as I,ch as We,o as He,ci as Pi,av as X,au as te,bE as le,c1 as ri,cj as Ee,d as Ai,ay as zi,m as vt,ah as jt,H as $i,i as Ve,P as Fi,ck as _i,cl as Me,O as Bi,D as Oi,cm as Di,S as qi}from"./three-core-D0Gg1rgs.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function i(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(r){if(r.ep)return;r.ep=!0;const a=i(r);fetch(r.href,a)}})();const Ri="modulepreload",Ui=function(t){return"/everlight/"+t},Ht={},wt=function(e,i,s){let r=Promise.resolve();if(i&&i.length>0){let c=function(u){return Promise.all(u.map(p=>Promise.resolve(p).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),l=n?.nonce||n?.getAttribute("nonce");r=c(i.map(u=>{if(u=Ui(u),u in Ht)return;Ht[u]=!0;const p=u.endsWith(".css"),d=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${d}`))return;const v=document.createElement("link");if(v.rel=p?"stylesheet":Ri,p||(v.as="script"),v.crossOrigin="",v.href=u,l&&v.setAttribute("nonce",l),document.head.appendChild(v),p)return new Promise((h,x)=>{v.addEventListener("load",h),v.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(n){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=n,window.dispatchEvent(l),!l.defaultPrevented)throw n}return r.then(n=>{for(const l of n||[])l.status==="rejected"&&a(l.reason);return e().catch(a)})},Ii=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],Xe={templates:Ii},ji={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},Hi="fonts/hanzi-medians.bin",Gi="art/parchment.webp",De={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Ni="vision/hand-worker.mjs",aa=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function Wi(t){return Promise.allSettled(Object.entries(ji).map(async([e,i])=>{const s=await t.url(i);if(!s)return;const r=new FontFace(e,`url("${s}")`);document.fonts.add(await r.load())}))}const yt={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},Te={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},bt={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},Vi={subtitle:["Gift studio","贺卡工作室"],title:["Merry Christmas","圣诞快乐"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],edition:["A Christmas letter","一封圣诞来信"],seal:["Everlight","冬日星光"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function ke(t,e){return Vi[e]?.[t==="zh"?1:0]??""}function Xi(t){const e=t.language;return[{role:"title",text:ke(e,"title")},{role:"to",text:t.to?e==="zh"?`亲爱的${t.to}：`:`Dear ${t.to},`:ke(e,"dedication")},{role:"message",text:t.message||ke(e,"blessing")},{role:"from",text:t.signature||ke(e,"signature")}]}const ot=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",nt=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),Zi=["star","heart","snowflake","custom"];function Se(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(r=>Array.isArray(r)&&r.length===2&&r.every(a=>Number.isFinite(a)&&Math.abs(a)<=1)):[],i=Zi.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"heart",s=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(r=>/^#[0-9a-f]{6}$/i.test(r))?[...t.colors]:Te.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:ot(t.to,64),message:ot(t.message,600),signature:ot(t.signature,64),topper:i,shape:e,colors:s,palette:nt(Te,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:nt(bt,t.background)||t.background==="custom"?t.background:"night",track:nt(yt,t.track)||t.track==="custom"?t.track:"track1",photos:Array.isArray(t.photos)?t.photos.filter(r=>/^photo-\d+$/u.test(r)):[]}}function Gt(t){t?.getTracks().forEach(e=>e.stop())}class Yi{constructor(e,i,s,r){this.video=e,this.resolveSource=i,this.onState=s,this.onHands=r,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const s=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return Gt(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:i})=>{this.worker!==e||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await wt(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const i=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(e,i)}queueFrame(){const e=i=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=s&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,e);this.deliver(s,e)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,e))}async sendFrame(e,i){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:s,time:i},[s]),s=void 0}catch{this.worker===e&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Gt(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const Ki=300,V=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function Nt(t,e,i){const s=e.x-t.x,r=e.y-t.y,a=(e.z??0)-(t.z??0),n=i.x-e.x,l=i.y-e.y,c=(i.z??0)-(e.z??0),u=Math.hypot(s,r,a)*Math.hypot(n,l,c);return u?(s*n+r*l+a*c)/u:-1}function Ji(t){if(!t||t.length!==21)return null;const e=t[0],i=V(t[5],t[17]),s=V(e,t[9]);if(s<.025)return null;const[r,a,n,l]=[5,9,13,17].map(u=>{const[p,d,v,h]=t.slice(u,u+4);return Nt(p,d,h)>.54&&Nt(d,v,h)>.36&&V(e,h)>V(e,d)+s*.12}),c=V(t[8],t[12])>i*.29;return r&&a&&n&&l?"palm":r&&a&&!n&&!l&&c?"peace":r&&!a&&!n&&!l?"point":!r&&!a&&!n&&!l&&[8,12,16,20].every(u=>V(t[u],t[9])<s*.9)?"fist":null}class oi{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=Ki&&(this.sent=!0,this.trigger(e))}}const Wt=200,es=.035,ts=t=>Math.max(0,Math.min(1,t));function Vt(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,s)=>i+t[s].x,0)/e.length,y:e.reduce((i,s)=>i+t[s].y,0)/e.length}}class is{constructor({onPose:e,onOrbit:i,onScale:s,onLost:r}){this.hold=new oi(e),this.onOrbit=i,this.onScale=s,this.onLost=r,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,s,r){this.lastSample!==null&&i-this.lastSample>Wt&&this.lose();const a=e.filter(d=>d.length===21),n=Math.min(a.length,2);if(this.lastSample=i,n!==this.topology&&(this.reanchor(),this.topology=n,this.topologySince=i,n||this.onLost()),!n||i-this.topologySince<65)return;const l=Vt(a[0]);if(n===2){const d=Math.max(.1,V(l,Vt(a[1])));!r&&this.span&&Math.abs(Math.log(d/this.span))>.025&&(this.onScale(d/this.span),this.span=d),this.span??=d;return}const c=Ji(a[0]),u=s&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=l,this.center??=l,V(l,this.anchor)>es){const d=i<this.movingUntil?this.center:this.anchor;!u&&!r&&this.onOrbit(l.x-d.x,l.y-d.y),this.anchor=l,this.movingUntil=i+110}else i<this.movingUntil&&V(l,this.center)>.009&&(!u&&!r&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=i+110);this.center=l;const p=i>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(p?c:null,i),this.hold.sent&&(this.firedPose=c),u){const d=a[0][8],v=h=>ts((h-.12)/.76);this.pointTarget={x:v(1-d.x),y:v(d.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>Wt&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}const ss=1e6,re=1e3,as=new je(2,2),lt=new Ci,rs=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Xt=`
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
  }`;function ct(t,e,i=!1){const s=new We,r=new te({glslVersion:ri,uniforms:e,vertexShader:rs,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?le:zi,transparent:i}),a=new vt(as,r);return a.frustumCulled=!1,s.add(a),s}function ut(t,e,i){return new Ai(t,e,{depthBuffer:!1,...i})}class os{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new I(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new I(.69,.11,.34)},uHigh:{value:new I(1,.73,.4)},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>ut(re,re,{type:$i,minFilter:jt,magFilter:jt})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(r=>r.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=ct(`${Xt}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${re} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new We,this.glowScene.add(this.glow),this.glowBuffer=ut(1,1),this.blurBuffer=ut(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new He}},this.spread=ct(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new He}},this.composite=ct(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(e){const i=new Pi;i.setAttribute("position",new X(new Float32Array(3),3)),i.instanceCount=0;const s={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},r=new te({uniforms:s,glslVersion:ri,transparent:!0,blending:le,depthTest:!1,depthWrite:!1,vertexShader:`${Xt}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${re}, index / ${re}), 0) : target(id, noise);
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
        }`}),a=new Ee(i,r);return a.frustumCulled=!1,a}resize(e,i,s,r){this.uniforms.uDpr.value=s,this.glow.material.uniforms.uGlowDpr.value=r*s,this.glowBuffer.setSize(Math.ceil(e*s*r),Math.ceil(i*s*r)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,s,r,a){const n=this.renderer;if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,re,Math.ceil(s/re)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,a)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,n.setRenderTarget(l),n.render(this.simulation,lt),this.uniforms.uPositions.value=l.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(r),n.setRenderTarget(this.glowBuffer),n.render(this.glowScene,i),n.setRenderTarget(this.blurBuffer),n.render(this.spread,lt),n.setRenderTarget(null),n.render(e,i),n.autoClear=!1,n.render(this.composite,lt),n.autoClear=!0}}const ns=Math.PI*2;function ni(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function ls(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const Le=Array.from({length:257},(t,e)=>ls(e/256*ns)),ne=[0];for(let t=1;t<Le.length;t++){const[e,i]=Le[t],[s,r]=Le[t-1];ne.push(ne[t-1]+Math.hypot(e-s,i-r))}function cs(t){const e=t*ne[256];let i=0,s=256;for(;s-i>1;){const a=i+s>>>1;ne[a]<e?i=a:s=a}const r=(e-ne[i])/(ne[s]-ne[i]);return Le[i].map((a,n)=>a+(Le[s][n]-a)*r)}function us(){const t=ni(2736),e=520,i=new Float32Array(e*3),s=new Float32Array(e);for(let l=0;l<e;l++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],l*3),s[l]=t()**4;const r=new Ve;r.setAttribute("position",new X(i,3)),r.setAttribute("aSize",new X(s,1));const a=new te({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:le,vertexShader:`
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
    `}),n=new Ee(r,a);return n.frustumCulled=!1,n}const xt=2*Math.PI,Zt=Array.from({length:10},(t,e)=>{const i=e*xt/10,s=e%2?.39:1;return[Math.sin(i)*s,Math.cos(i)*s]});function hs(t){const e=t()*10,i=Zt[Math.floor(e)],s=Zt[(Math.floor(e)+1)%10],r=e%1,a=t()<.55?.87+t()*.13:Math.sqrt(t());return[(i[0]+(s[0]-i[0])*r)*a,(i[1]+(s[1]-i[1])*r)*a]}function ds(t){const e=t()*xt,i=Math.sqrt(t());return[Math.sin(e)**3*i,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*i]}function ps(t){const e=Math.floor(t()*6)*xt/6;let i=0,s=t();if(t()<.65){const r=t()*.32;s=(t()<.52?.42:.65)+r*.65,i=r*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*s+Math.cos(e)*i,Math.cos(e)*s-Math.sin(e)*i]}function li(t,e,i=1450){const s=ni(937153),r=new Float32Array((i+1)*3),a=new Float32Array(i+1),n=t==="heart"?ds:t==="snowflake"?ps:hs;a[0]=-1;for(let c=1;c<=i;c++){const[u,p]=t==="custom"&&e?.length?e[Math.floor(s()*e.length)]:n(s);r.set([u,p,(s()-.5)*.012],c*3),a[c]=s()}const l=new Ve;return l.setAttribute("position",new X(r,3)),l.setAttribute("seed",new X(a,1)),l}function Yt(t,e){const i=new te({transparent:!0,depthWrite:!1,depthTest:!1,blending:le,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new I(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new Ee(li(t,null,e),i);return s.frustumCulled=!1,s}async function fs(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const s=i.getContext("2d",{willReadFrequently:!0}),r=68/Math.max(e.width,e.height),a=e.width*r,n=e.height*r;s.drawImage(e,(72-a)/2,(72-n)/2,a,n),e.close();const l=s.getImageData(0,0,72,72).data,c=[];for(let y=0;y<72;y++)for(let M=0;M<72;M++){const Q=(y*72+M)*4;l[Q+3]>128&&Math.min(l[Q],l[Q+1],l[Q+2])<235&&c.push([M,y])}if(c.length<12){for(let y=0;y<5184;y++)l[y*4+3]>128&&c.push([y%72,Math.floor(y/72)]);if(c.length>a*n*.86)throw new Error("Upload a shape with a visible silhouette.")}if(c.length<12)throw new Error("The shape has too few visible pixels.");const u=c.map(([y])=>y),p=c.map(([,y])=>y),d=Math.min(...u),v=Math.min(...p),h=Math.max(...u),x=Math.max(...p),S=Math.max(h-d,x-v,1)/2;return c.map(([y,M])=>[Math.round((y-(d+h)/2)/S*1e3)/1e3,Math.round(((v+x)/2-M)/S*1e3)/1e3])}function Mt(t,e,i){let s=9241;const r=()=>(s=s*1664525+1013904223>>>0)/4294967296,a=new Float32Array(t*e);for(let l=0;l<t;l++)a.set(i(r),l*e);const n=new Ve;return n.setAttribute("position",new X(new Float32Array(t*3),3)),n.setAttribute("seed",new X(a,e)),n}function kt(t,e,i,s){const r=new Ee(t,new te({uniforms:e,vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:le}));return r.frustumCulled=!1,r}const ci=1100;function ms(){const t=Mt(ci,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return kt(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function gs(){const t=Mt(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return kt(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new I(1,.5,.6)},uHigh:{value:new I(1,.85,.6)}},`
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
    }`)}function vs(){const t=Mt(900,4,e=>{const i=e()*1.7-.7,s=e()*6.2832,r=Math.sqrt(1-i*i);return[Math.cos(s)*r,i,Math.sin(s)*r,e()]});return kt(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new I(0,3.5,0)}},`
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
    }`)}const Ge=1450,ui=3850,xe=Ge+ui+450,ws={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},Kt=13.85,{clamp:Z,damp:fe,lerp:Jt,smoothstep:Y}=Me;function ys(){const e=new Ve;e.setAttribute("position",new X(new Float32Array(2800*3),3)),e.setAttribute("seed",new X(Float32Array.from({length:2800},(r,a)=>a),1));const i=new te({transparent:!0,depthWrite:!1,depthTest:!1,blending:le,uniforms:{build:{value:0},dpr:{value:1},alpha:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new Ee(e,i);return s.frustumCulled=!1,s}function bs(){const t=new vt(new je(8.25,8.25),new te({transparent:!0,depthWrite:!1,blending:le,uniforms:{alpha:{value:1},hue:{value:new I(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return t.rotation.x=-Math.PI/2,t.position.y=-3.42,t.scale.y=.68,t}class xs{constructor(e,i,s={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.renderer=new ai({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new We,this.camera=new Fi(35,1,.1,75),this.field=new os(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new I(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new _i,this.world.add(this.display),this.air=us(),this.world.add(this.air),this.ground=bs(),this.wakes=ys(),this.stars=Array.from({length:5},()=>Yt("star",350)),this.topper=Yt("heart"),this.swirl=ms(),this.streaks=gs(),this.burst=vs(),this.fx=[this.swirl,this.streaks,this.burst],this.display.add(this.ground,this.swirl,this.field.points,this.streaks,this.wakes,...this.stars,this.topper,this.burst),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.orbit=new He,this.orbitGoal=new He,this.cameraDistance=Kt,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=s.fixedCount||56e3,this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.photoPosition=new I,this.started=this.previous=performance.now(),this.resize(),new ResizeObserver(()=>this.resize()).observe(e),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(r=>this.frame(r))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=li(e,i)}setColors(e,i=!1){for(const[s,r]of[this.low,this.high].entries()){const a=Number.parseInt(e[s].slice(1),16);r.set((a>>16)/255,(a>>8&255)/255,(a&255)/255)}i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){this.state=e,this.targetWeights.fromArray(ws[e])}setBackground(e){this.snow=+(e==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=this.orbitGoal.y=0}orbitBy(e,i){this.orbitGoal.x=Z(this.orbitGoal.x-e*3.9,-2.1,2.1),this.orbitGoal.y=Z(this.orbitGoal.y+i*2.3,-.23,.35)}scaleBy(e){this.scaleTarget=Z(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=Z(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let s;for(const r of this.orbs)r.active&&Math.hypot(e-r.x,i-r.y)<=r.radius+11&&(!s||r.depth<s.depth)&&(s=r);return s?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const e=Math.min(devicePixelRatio,1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.wakes.material.uniforms.dpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((l,c)=>l-c);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const r=this.dprScale,a=this.bloomScale,n=this.field.gpu?ss:3e5;s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):s<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(n,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(r!==this.dprScale||a!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden)return;const i=e-this.previous,s=Z(i/1e3,0,.05);this.previous=e;const r=this.reduced?12:(e-this.started)/1e3,a=this.showStart===void 0?1/0:e-this.showStart,n=this.reduced?2:Z((a-Ge)/ui*1.1,-.07,2);this.adapt(i,e),this.cameraDistance=fe(this.cameraDistance,Kt*this.zoom*Math.max(1,.8/this.camera.aspect),7,s),this.orbit.x=fe(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=fe(this.orbit.y,this.orbitGoal.y,9,s);const l=.1+this.orbit.y,c=this.cameraDistance*Math.cos(l);this.camera.position.set(Math.sin(this.orbit.x)*c,Math.sin(l)*this.cameraDistance,Math.cos(this.orbit.x)*c),this.camera.lookAt(0,.04,0),this.camera.updateMatrixWorld(),this.gestureScale=fe(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const u=this.reduced?1:1-Math.exp(-4.5*s);this.weights.lerp(this.targetWeights,u),this.turn=fe(this.turn,r*.068+this.pointer*.33,3.1,s);const p=this.field.uniforms;p.uBuild.value=n,p.uTime.value=r,p.uTurn.value=this.turn,p.uLow.value.lerp(this.low,u),p.uHigh.value.lerp(this.high,u),this.air.material.uniforms.uTime.value=r,this.air.material.uniforms.uSnow.value=fe(this.air.material.uniforms.uSnow.value,this.snow,2,s);const d=this.ground.material.uniforms;d.hue.value.copy(p.uLow.value).lerp(p.uHigh.value,.38),d.alpha.value=(.3+.7*this.weights.x)*Y(n,-.045,.18),d.time.value=r,this.updateStars(r,n),this.updateEffects(r,n,a,s),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(r),this.onFrame?.(e,s,a)}updateStars(e,i){const s=i>-.046&&i<1.15,r=Y(i,-.045,.03)*(1-Y(i,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.build.value=i,this.wakes.material.uniforms.alpha.value=r;for(const[l,c]of this.stars.entries()){const u=Z(i-l*.034,0,1),p=i*Math.PI*6.5+l*Math.PI*.4+.6,d=(2.9*(1-u)**.84+.07)*(1-Y(i,1.05,1.14)),v=Y(i,-.045,.034);c.visible=s,c.position.set(Jt((l-2)*.32,Math.cos(p)*d,v),Jt(-.8,-3.42+6.56*u,v),Math.sin(p)*d*v),c.scale.setScalar(.25+(1-u)*.075),c.rotation.set(c.position.z*-.017,this.orbit.x,e*.6+l*2.1);const h=c.material.uniforms;h.opacity.value=r,h.time.value=e,h.flare.value=.83,h.tint.value.set(1,.85-l*.053,.49+l*.065)}const a=Y(i,1.025,1.25);this.topper.visible=a*this.weights.x>.001,this.topper.position.set(0,3.51-(1-a)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*a)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.2;const n=this.topper.material.uniforms;n.time.value=e,n.opacity.value=1.65*this.weights.x*a,n.flare.value=.79}updateEffects(e,i,s,r){const a=this.weights.x,n=Y(i,1,1.3)*a,l=Z(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(ci*l));const c=this.swirl.material.uniforms;c.uTime.value=e,c.uAlpha.value=Y(i,.15,.9),c.uFocus.value=this.cameraDistance;const u=this.streaks.material.uniforms;u.uTime.value=e,u.uAlpha.value=n,u.uLow.value.copy(this.field.uniforms.uLow.value),u.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const p=this.burst.material.uniforms,d=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=d>=0&&d<4.5,p.uTime.value=d,p.uClock.value=e,p.uOrigin.value.set(0,3.5,0)}positionOrbs(e){const i=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const c of this.orbs)c.active=!1,c.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const r=this.weights.y/Math.max(s,.001),a=Math.ceil(Math.sqrt(i*1.55)),n=Math.ceil(i/a),l=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let c=0;c<i;c++){const u=this.orbs[c],p=Math.floor(c/a),d=c%a,v=Math.min(a,i-p*a),h=c*2.39996,[x,S]=cs((c+.53)/i),y=(d-(v-1)/2)*Math.min(2.12,7.1/a)+(p%2?.44:-.29)+Math.sin(e*.45+h)*.26,M=((n-1)/2-p)*Math.min(1.58,4.9/n)+Math.sin(e*.74+h)*.27+Math.cos(c*2.12)*.27,Q=1.5+Math.cos(h+e*.42)*(.98-r*.65),q=Me.lerp(y,x*.91,r),R=Me.lerp(M,S*.9+.13,r);this.photoPosition.set(q*(.2+s*.8),R*s,Q).multiplyScalar(this.gestureScale).project(this.camera);const f=Me.clamp(l*(.32+Q/18)*Math.min(1,3.4/Math.sqrt(i)),14,48);u.x=(this.photoPosition.x*.5+.5)*this.width,u.y=(-this.photoPosition.y*.5+.5)*this.height,u.radius=f,u.depth=this.photoPosition.z,u.active=s>.62&&this.state!=="tree";const L=f/45*(.28+s*.72),O=Me.smoothstep(s,.14,.72),g=(c%2===0?-1:1)*(3+c%3*2)*(1-r);u.button.style.transform=`translate3d(${u.x-45}px,${u.y-45}px,0) rotate(${g}deg) scale(${L})`,u.button.style.opacity=O.toFixed(3),u.button.style.zIndex=Math.round((1-u.depth)*1e4)}}}const Ms="http://www.w3.org/2000/svg",hi=/[，。！？；、：,.!?;:—…]/u,gt=/\p{Script=Han}/u,ks=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),di=t=>Array.from(ks.segment(t),({segment:e})=>e),qe=document.createElement("canvas").getContext("2d"),pi='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Ss={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},Ls={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function oe(t,e={},i){const s=document.createElementNS(Ms,t);for(const[r,a]of Object.entries(e))s.setAttribute(r,a);return i!==void 0&&(s.textContent=i),s}function Qs(t,e,i){qe.font=`${i}px ${pi}`;const s=[];for(const r of t.split(`
`)){let a="";const n=r.match(/\s+|[\p{Script=Han}]|[^\s\p{Script=Han}]+/gu)??[];for(const l of n){a&&qe.measureText(a+l).width>e&&l.trim()&&(s.push(a.trimEnd()),a="");for(const c of qe.measureText(l).width>e?di(l):[l])a&&qe.measureText(a+c).width>e&&(s.push(a.trimEnd()),a=""),(a||c.trim())&&(a+=c)}s.push(a.trimEnd())}return s}function Ts(t,e){const i=e?.[t];if(i)return i.map(a=>a.map(([n,l],c)=>`${c?"L":"M"}${(n/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=t.normalize("NFD")[0],r=Ls[s]||Ss[s?.toLowerCase()];return r?r.split(" M").map((a,n)=>n?`M${a}`:a):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const ei=t=>hi.test(t)?255:gt.test(t)?155:/^\s+$/u.test(t)?32:71;let Es=0;class Cs{constructor(e){this.writing=e.querySelector(".letter-writing"),this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++Es,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;const s=getComputedStyle(this.writing);if(this.writingWidth=parseFloat(s.width),this.writingHeight=parseFloat(s.height),this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const r=oe("svg",{width:i,"aria-hidden":"true"}),a=oe("defs");r.append(a),this.container.append(r);let n=0,l=0;for(const{text:c,role:u}of this.content){if(!c)continue;const p=u==="title",d=gt.test(c)?Math.min(35,(i-16)/4.8):Math.min(48,(i-16)/5.6),v=Math.max(19,Math.min(23,i*.108)),h=p?d:u==="from"?v+2:v,x=Math.round(h*(p?1.36:1.32));u==="from"&&(n+=11);for(const S of Qs(c,i-16,h)){if(!S){n+=x*.65,l+=225;continue}const y=`ink-${this.id}-${this.lines.length}`,M=oe("mask",{id:y,x:0,y:n-5,width:i,height:x+15,maskUnits:"userSpaceOnUse"}),Q=oe("rect",{x:0,y:n-5,width:0,height:x+15,fill:"white"}),q=oe("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});M.append(Q,q),a.append(M);const R=n+h*.9,f=oe("text",{x:8,y:R,"font-family":pi,"font-size":h,class:`ink-${u}`,mask:`url(#${y})`,"xml:space":"preserve"},S);r.append(f);const L=[];let O=0;for(const g of di(S)){const F=f.getNumberOfChars(),z=f.getStartPositionOfChar(Math.min(O,F-1))?.x??8,ve=f.getEndPositionOfChar(Math.min(O+g.length-1,F-1))?.x??z+h*.55;L.push({glyph:g,offset:O,start:z,end:ve,from:l,duration:ei(g)}),l+=ei(g),O+=g.length}this.lines.push({label:f,completed:Q,animated:q,letters:L,y:n,size:h,baseline:R,height:x,end:l,visible:-1}),n+=x,l+=140}p&&(n+=7),u==="to"&&(n+=6)}r.setAttribute("height",Math.max(18,n+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=l,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const s=gt.test(i.glyph),r=Math.max(3,i.end-i.start),a=i.start-(s?0:e.size*.1),n=r+(s?0:e.size*.24),l=e.baseline-e.size*(s?.88:.74),c=e.size*(s?1:.8);this.strokeBox={x:a,top:l,width:n,height:c};let u=Ts(i.glyph,this.medians);hi.test(i.glyph)&&(u=["M.27 .71Q.68 .68 .64 .94"]);for(const p of u){const d=oe("path",{d:p,transform:`translate(${a} ${l}) scale(${n} ${c})`,"stroke-width":s?.22:.31,visibility:"hidden"});e.animated.append(d);const v=Math.max(.01,d.getTotalLength());d.setAttribute("stroke-dasharray",`${v} ${v+.02}`),this.paths.push({path:d,length:v}),this.length+=v}}setElapsed(e){this.elapsed=e;let i;for(const h of this.lines){if(e>=h.end){h.visible!==h.letters.length&&(h.completed.setAttribute("width",this.width),h.animated.replaceChildren(),h.visible=h.letters.length);continue}const x=h.letters.findIndex(M=>e<M.from+M.duration),S=h.letters[x];if(!S)continue;const y=e>=S.from?x:-1;y!==h.visible&&(h.completed.setAttribute("width",y>0?S.start+h.size*.035:0),h.animated.replaceChildren(),h.visible=y),y>=0&&!i&&(i={line:h,letter:S})}if(!i)return;const{line:s,letter:r}=i;this.current!==r&&this.prepareGlyph(s,r);let a=this.length*Math.min(1,(e-r.from)/r.duration*1.08),n;for(const{path:h,length:x}of this.paths)h.setAttribute("visibility",a>.001?"visible":"hidden"),h.setAttribute("stroke-dashoffset",Math.max(0,x-a)),a>0&&(n={path:h,distance:Math.min(x,a)}),a-=x;if(!n)return;const l=n.path.getPointAtLength(n.distance),{x:c,top:u,width:p,height:d}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:c+l.x*p,y:u+l.y*d};const v=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));v>this.scrollTop&&(this.scrollTop=v,this.viewport.scrollTop=v),this.placeQuill()}placeQuill(){const e=this.tip.x-this.writingWidth,i=this.tip.y-this.scrollTop-this.writingHeight;this.quill.style.transform=`translate3d(calc(${e}px - var(--quill-offset)), calc(${i}px - var(--quill-drop)), 0)`}parkQuill(e=!1){const i=!!this.tip;this.tip=void 0,this.quill.classList.remove("is-writing"),this.quill.classList.toggle("is-leaving",e&&i),(!e||!i)&&this.quill.style.removeProperty("transform")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill(!0)}}async function Ps(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function ra(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const As={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function A(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${As[t]}</svg>`}const Re=(()=>{let t=20261219;return()=>(t=t*1664525+1013904223>>>0)/4294967296})(),W=t=>t.toFixed(2);function zs(t){const[e,i,s,r,a,n]=[5,-30,22,-96,74,-150],l=1-t;return{x:l*l*e+2*l*t*s+t*t*a,y:l*l*i+2*l*t*r+t*t*n,dx:2*l*(s-e)+2*t*(a-s),dy:2*l*(r-i)+2*t*(n-r)}}function $s(){const t=[],e=[],i={[-1]:[],1:[]},s=["#f6f1e7","#ece4d6","#ddd2c1","#cbbda8","#b6a58c"];for(let a=0;a<=96;a++){const n=.1+a/96*.9,l=zs(n),c=Math.hypot(l.dx,l.dy),u=l.dx/c,p=l.dy/c,d=(n-.1)/.9,v=Math.sin(Math.PI*Math.min(1,d**.62*1.04))**.8*(1-d**6*.35);for(const h of[-1,1]){const x=-p*h,S=u*h,y=v*(h>0?15.5:10.5)*(.9+Re()*.18),M=.62+d*.35,Q=l.x+(x+u*M)*y,q=l.y+(S+p*M)*y,R=y*(.18+Re()*.1),f=l.x+x*y*.55+u*(y*M*.3-R),L=l.y+S*y*.55+p*(y*M*.3-R);if(i[h].push([Q,q]),(a===37||a===38||a===61)&&h>0)continue;const O=s[Math.min(4,Math.floor(Re()*2.2+d*2.6))];(d<.14?e:t).push(`<path d="M${W(l.x)} ${W(l.y)}Q${W(f)} ${W(L)} ${W(Q)} ${W(q)}" stroke="${O}" opacity="${W(.5+Re()*.4)}"/>`)}}const r=[...i[1],...i[-1].reverse()].map(([a,n])=>`${W(a)} ${W(n)}`).join("L");return{barbs:t.join(""),fluff:e.join(""),outline:r}}const ht=$s(),Fs=`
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
    <path d="M${ht.outline}Z" fill="url(#quill-vane)" opacity=".5"/>
    <g fill="none" stroke-width=".5" stroke-linecap="round">${ht.barbs}</g>
    <g fill="none" stroke-width=".38" stroke-linecap="round" opacity=".75">${ht.fluff}</g>
    <path d="M5-30Q22-96 74-150" fill="none" stroke="#f7f0e2" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M5.6-30Q22.6-96 74-150" fill="none" stroke="#8c7a62" stroke-width=".45" opacity=".7"/>
    <path d="M.3-.4 2.6-13Q3.4-23 4-31L7-30Q6.4-21 5-12.4Z" fill="url(#quill-barrel)" stroke="#5b4936" stroke-width=".35"/>
    <path d="M0 0 2.3-8.6Q3.6-10.2 4.9-9.2Z" fill="#241a14"/>
    <path d="m.6-1.6 2-5.4" stroke="#c9b48f" stroke-width=".3" opacity=".7"/>
  </svg>`,fi=`
  <svg class="parchment" viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <radialGradient id="parchment-tone" cx=".46" cy=".42" r=".75">
        <stop stop-color="#efdcb4"/><stop offset=".5" stop-color="#e2c590"/><stop offset=".82" stop-color="#cba36b"/><stop offset="1" stop-color="#a9783f"/>
      </radialGradient>
      <filter id="parchment-age" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="5" seed="3" result="warp"/>
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="19" xChannelSelector="R" yChannelSelector="G" result="shape"/>
        <feMorphology in="shape" operator="erode" radius="6" result="core"/>
        <feGaussianBlur in="core" stdDeviation="5" result="soft"/>
        <feComposite in="shape" in2="soft" operator="out" result="rim"/>
        <feFlood flood-color="#3e1d0c" flood-opacity=".82"/>
        <feComposite in2="rim" operator="in" result="burn"/>
        <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="4" seed="11" result="blots"/>
        <feColorMatrix in="blots" type="matrix" values="0 0 0 0 .5  0 0 0 0 .32  0 0 0 0 .14  .75 0 0 0 -.42" result="stain"/>
        <feComposite in="stain" in2="shape" operator="in" result="stained"/>
        <feTurbulence type="fractalNoise" baseFrequency=".5 .018" numOctaves="2" seed="5" result="grain"/>
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 .42  0 0 0 0 .29  0 0 0 0 .16  .55 0 0 0 -.33" result="fibre"/>
        <feComposite in="fibre" in2="shape" operator="in" result="fibres"/>
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="8" result="speck"/>
        <feColorMatrix in="speck" type="matrix" values="0 0 0 0 .3  0 0 0 0 .18  0 0 0 0 .08  7 0 0 0 -5.3" result="dots"/>
        <feComposite in="dots" in2="shape" operator="in" result="specks"/>
        <feGaussianBlur in="shape" stdDeviation="1.6" result="edge"/>
        <feComponentTransfer in="edge" result="veil"><feFuncA type="linear" slope=".55"/></feComponentTransfer>
        <feMerge><feMergeNode in="veil"/><feMergeNode in="shape"/><feMergeNode in="stained"/><feMergeNode in="fibres"/><feMergeNode in="specks"/><feMergeNode in="burn"/></feMerge>
      </filter>
    </defs>
    <rect x="9" y="7" width="282" height="406" fill="url(#parchment-tone)" filter="url(#parchment-age)"/>
  </svg>`,ti=.0042,Ue=.016,_s=.11;class Bs{constructor(e,i,s){this.host=e,this.canvas=document.createElement("canvas"),this.canvas.className="parchment-roll",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new ai({canvas:this.canvas,alpha:!0,antialias:!0,premultipliedAlpha:!0}),this.renderer.setClearColor(0,0),this.scene=new We,this.camera=new Bi(-.5,.5,.5,-.5,-2,2),this.uniforms={uMap:{value:null},uHeight:{value:1.4},uRoll:{value:0},uOuter:{value:.05},uTop:{value:0},uReady:{value:0}},this.mesh=new vt(new je(1,1,1,220),new te({uniforms:this.uniforms,side:Oi,transparent:!0,vertexShader:`
        uniform float uHeight, uRoll, uOuter, uTop;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying float vShade;
        const float T = ${ti.toFixed(4)};
        void main() {
          vUv = uv;
          float y = (1. - uv.y) * uHeight;          // distance from the top edge
          vec3 p = vec3(position.x, 0., 0.);
          vec3 n = vec3(0., 0., 1.);
          float down = y;
          float z = 0.;
          vShade = 1.;
          if (y > uRoll) {
            // Archimedean spiral: radius shrinks as more paper is wound inside.
            float s = y - uRoll;
            float r = sqrt(max(${(Ue*Ue).toFixed(6)}, uOuter * uOuter - T * s / 3.14159));
            float a = 6.28318 / T * (uOuter - r);
            down = uRoll + r * sin(a);
            z = uOuter - r * cos(a);
            n = vec3(0., sin(a), cos(a));
          } else {
            float c = .075 * uTop;
            if (y < c) {
              // The finished sheet's top edge curls slightly toward the viewer.
              float rc = .045;
              float a = (c - y) / rc;
              down = c - rc * sin(a);
              z = rc * (1. - cos(a));
              n = vec3(0., -sin(a), cos(a));
            }
            // Contact shadow cast by the roll on the flat sheet above it.
            vShade = 1. - .38 * exp(-(uRoll - y) / max(.012, uOuter * 1.4)) * step(.001, uOuter);
          }
          p.y = uHeight * .5 - down;
          p.z = z;
          vNormal = n;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uReady;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying float vShade;
        void main() {
          vec4 paper = uReady > .5 ? texture2D(uMap, vUv) : vec4(.86, .74, .53, 1.);
          if (paper.a < .02) discard;
          vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
          vec3 light = normalize(vec3(-.35, .55, .76));
          float diffuse = max(0., dot(n, light));
          float rim = pow(1. - abs(n.z), 2.);
          vec3 color = paper.rgb;
          if (!gl_FrontFacing) color = color * vec3(.86, .8, .72);
          color *= (.42 + .7 * diffuse) * vShade;
          color += vec3(.12, .09, .05) * pow(max(0., dot(reflect(-light, n), vec3(0., 0., 1.))), 12.);
          color *= 1. - rim * .35;
          gl_FragColor = vec4(color, paper.a);
        }`})),this.scene.add(this.mesh),e.prepend(this.canvas),this.progress=0,this.loadTexture(i,s),new ResizeObserver(()=>this.resize()).observe(e),this.resize()}async loadTexture(e,i){for(const s of[e,i]){let r;try{r=s===i?URL.createObjectURL(new Blob([i.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" ')],{type:"image/svg+xml"})):await s;const a=new Image;a.src=r,await a.decode();const n=document.createElement("canvas");n.width=600,n.height=840;const l=n.getContext("2d");l.drawImage(a,0,0,600,840),l.getImageData(0,0,1,1);const c=new Di(n);c.colorSpace=qi,c.anisotropy=4,this.uniforms.uMap.value=c,this.uniforms.uReady.value=1,this.render();return}catch(a){s===i&&console.warn("Parchment texture unavailable.",a)}finally{s===i&&r&&URL.revokeObjectURL(r)}}}resize(){const e=this.host.clientWidth,i=this.host.clientHeight;if(!e||!i)return;this.aspect=i/e,this.uniforms.uHeight.value=this.aspect,this.mesh.geometry.dispose(),this.mesh.geometry=new je(1,this.aspect,1,220);const s=.04;this.camera.left=-.5-s,this.camera.right=.5+s,this.camera.top=this.aspect/2+s,this.camera.bottom=-this.aspect/2-s,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(2,devicePixelRatio)),this.renderer.setSize(e*(1+s*2),i+e*s*2,!1),this.render()}setProgress(e){const i=Math.min(1,Math.max(0,e));i===this.progress&&this.rendered||(this.progress=i,this.render())}render(){if(!this.aspect)return;const i=(1-(1-this.progress)**2.2)*(this.aspect-_s),s=this.aspect-i;this.uniforms.uRoll.value=i,this.uniforms.uOuter.value=Math.sqrt(Ue*Ue+ti*s/Math.PI),this.uniforms.uTop.value=Math.max(0,(this.progress-.7)/.3),this.renderer.render(this.scene,this.camera),this.rendered=!0}}const Ie=1900,mi={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function dt(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function B(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${A(e)}</button>`}function ii(t){return`<div class="scroll-roller scroll-roller-${t}" aria-hidden="true"></div>`}function Os(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${A("sparkle")}<span>Everlight</span></div>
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
          ${B("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${A("sparkle")}
              <select id="gift-palette" data-label="color">${dt([...Object.keys(Te),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${A("moon")}
              <select id="gift-background" data-label="background">${dt([...Object.keys(bt),"custom"])}</select>
            </label>
            <label data-label="music">${A("volume")}
              <select id="gift-track" data-label="music">${dt([...Object.keys(yt),"custom"])}</select>
            </label>
            <label data-label="topper">${A("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(mi).map(e=>`<option value="${e}"></option>`).join("")}</select>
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
          <div class="scroll-unroll" aria-hidden="true">
            <div class="scroll-reveal">
              <div class="scroll-sheet">${fi}</div>
            </div>
            ${ii("bottom")}
          </div>
          ${ii("top")}
          <div class="letter-content">
            <h2 class="sr-only" id="letter-heading" data-text="edition"></h2>
            <div class="letter-writing">
              <div class="letter-scroll" id="letter-scroll" tabindex="0" aria-label="Letter">
                <div class="ink" aria-hidden="true"></div>
              </div>
              <div class="ink-quill" aria-hidden="true">${Fs}</div>
            </div>
            <div class="letter-text sr-only"></div>
            <footer class="paper-footer" aria-hidden="true">
              <span class="wax-seal">${A("sparkle")}</span>
            </footer>
          </div>
        </article>
      </aside>
    </main>
    <div class="show-credit" id="show-credit" hidden aria-live="off">
      <div class="credit-ornament" aria-hidden="true">${A("sparkle")}</div>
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
    <audio id="gift-audio" preload="none" loop></audio>`}function Ds(t,e,i,s={}){const r=!!s.creator;t.classList.add("everlight"),t.dataset.view=r?"studio":"gift",t.dataset.phase=r?"complete":"credit",t.innerHTML=Os(r);const a=o=>t.querySelector(`#${o}`),n=a("gift-stage"),l=t.querySelector(".gift-backdrop"),c=new Cs(a("letter-paper"));let u;try{u=new Bs(a("letter-paper"),i.url(Gi),fi),a("letter-paper").classList.add("has-roll")}catch(o){console.warn("Using the flat parchment.",o)}const p=a("memory-dialog"),d=a("gesture-dialog");i.offline&&location.protocol==="file:"&&(d.querySelector('[data-text="cameraFile"]').hidden=!1,d.querySelector('[data-text="cameraNote"]').hidden=!0,d.querySelector('[data-text="cameraPoses"]').hidden=!0,a("start-camera").hidden=!0);const v=a("gift-orbs"),h=a("gift-audio"),x=a("dock-settings"),S=matchMedia("(prefers-reduced-motion: reduce)").matches,y=a("meteor-toggle"),M=t.querySelector(".shooting-star");let Q=!S,q,R,f=Se(e),L={...s.custom},O=s.medians,g,F,z,ve,j="tree",H=[],Ye=-1,ce=null,At=0,zt=0,$t=0,Ft;const _=o=>o==="topper"?f.language==="zh"?"树顶装饰":"Tree topper":ke(f.language,o);function _t(){clearTimeout(q),R?.cancel()}function we(){_t(),y.setAttribute("aria-pressed",String(Q)),!(!Q||document.hidden)&&(q=setTimeout(()=>{we();const o=14+Math.random()*42,m=Math.random()<.5?o:180-o,b=22+Math.random()*20,k=Math.cos(m*Math.PI/180)*b,E=Math.sin(m*Math.PI/180)*b,G=m+180;M.style.left=`${8+Math.random()*84}%`,M.style.top=`${4+Math.random()*42}%`,M.style.width=`${70+Math.random()*150}px`,R=M.animate([{transform:`translate3d(0, 0, 0) rotate(${G}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${k}vw, ${E}vw, 0) rotate(${G}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}y.addEventListener("click",()=>{Q=!Q,we()}),document.addEventListener("visibilitychange",we),window.addEventListener("pagehide",_t),window.addEventListener("pageshow",we),we();function Bt(){document.documentElement.lang=f.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(o=>{o.textContent=_(o.dataset.text)}),t.querySelectorAll("[data-label]").forEach(o=>{o.setAttribute("aria-label",_(o.dataset.label)),o.tagName!=="LABEL"&&(o.title=_(o.dataset.label))});for(const o of a("gift-topper").options)o.textContent=mi[o.value][f.language==="zh"?1:0];tt(),r||(document.title=f.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}function Ae(){c.update(Xi(f),O),z===void 0?c.finish():ve!=="writing"&&c.start()}async function Ke(o){const m=++At,b=await(o==="custom"?L.background:i.url(bt[o]));m===At&&(t.dataset.background=o,b&&l.style.setProperty("--scenery",`url("${b}")`),g?.setBackground(o))}async function ze(o,m=!1){const b=++$t,k=await(o==="custom"?L.music:i.url(yt[o]));if(!(b!==$t||!k)){if(h.getAttribute("src")!==k&&(h.src=k),!m)return!1;try{return await h.play(),!0}catch(E){return E.name!=="NotAllowedError"&&ue("muteError"),!1}}}let Je;async function Ot(){cancelAnimationFrame(Je),h.volume=0;const o=await ze(f.track,!0),m=performance.now(),b=k=>{h.volume=Math.min(1,(k-m)/2e3),h.volume<1&&(Je=requestAnimationFrame(b))};return o?Je=requestAnimationFrame(b):h.volume=1,o}let et=!1;async function Dt(){if(await Ot()||S){Be();return}Be(),et=!0,t.dataset.gate="waiting",a("credit-open").hidden=!1;const o=m=>{m.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(m.key)||(window.removeEventListener("pointerdown",o,!0),window.removeEventListener("keydown",o,!0),et=!1,delete t.dataset.gate,a("credit-open").hidden=!0,Ot(),Be())};window.addEventListener("pointerdown",o,!0),window.addEventListener("keydown",o,!0)}function ue(o){const m=a("input-status");m.textContent=o?_(o):"",m.hidden=!o}function tt(){const o=a("play-audio"),m=h.paused?"play":"pause";o.innerHTML=A(m),o.dataset.label=m,o.setAttribute("aria-label",_(m)),o.title=_(m)}function it(){a("gift-palette").value=f.palette,a("gift-low").value=f.colors[0],a("gift-high").value=f.colors[1],a("gift-colors").hidden=f.palette!=="custom";for(const[o,m,b]of[["gift-background","background",f.background],["gift-track","music",f.track],["gift-topper","shape",f.topper]]){const k=a(o);k.querySelector('option[value="custom"]').hidden=m==="shape"?!f.shape.length&&!L.shape?.length:!L[m],k.value=b}}let qt=f.shape;const $e=()=>L.shape?.length?L.shape:qt;function ye(o){f=Se({...f,...o,shape:$e()}),it(),s.onSettings?.(f)}function Fe(o){j=o,t.dataset.shape=o,g?.setState(o),v.inert=o==="tree",a("shape-heart").setAttribute("aria-pressed",String(o==="heart")),a("shape-burst").setAttribute("aria-pressed",String(o==="cloud"));const m=o==="cloud"?"gather":"burst";a("shape-burst").dataset.label=m,a("shape-burst").setAttribute("aria-label",_(m)),a("shape-burst").title=_(m),_e(null)}function _e(o){ce!==o&&(ce?.classList.remove("targeted"),ce=o,ce?.classList.add("targeted"))}const st=new oi(_e),at=new is({onPose(o){if(!d.open){if(p.open){o==="fist"&&p.close();return}o==="palm"&&j==="cloud"&&ce?Oe(Number(ce.dataset.index)):o==="palm"?ae("cloud"):o==="fist"?ae("tree"):o==="peace"&&ae("heart")}},onOrbit(o,m){g?.orbitBy(o,m)},onScale(o){g?.scaleBy(o)},onLost(){st.reset(),_e(null)}});function Si(o){if(o==="ready"){t.dataset.camera="ready",a("gesture-status").textContent=_("ready");return}he(),ue(o)}function he(){F?.stop(),F=void 0,t.dataset.camera="off",a("gesture-preview").hidden=!0,a("gesture-toggle").setAttribute("aria-pressed","false"),a("gesture-cursor").hidden=!0,at.lose()}function Li(){he(),ue(),a("gesture-preview").hidden=!1,a("gesture-status").textContent=_("starting"),a("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",F=new Yi(a("gesture-video"),async()=>{const[o,m,b,k]=await Promise.all([i.url(i.offline?De.worker:Ni),i.url(De.loader),i.url(De.wasm),i.url(De.model)]);return{worker:o,settings:{loader:m,wasm:b,model:k}}},Si,(o,m)=>at.receive(o,m,j==="cloud",p.open)),F.start()}function Qi(o,m){if(!F||!g)return;const b=at.frame(o,m),k=a("gesture-cursor");if(k.hidden=!b||j!=="cloud"||p.open,k.hidden){st.reset();return}const E=b.x*g.width,G=b.y*g.height;k.style.transform=`translate(${E}px, ${G}px)`;const N=g.findOrb(E,G);st.update(N??null,o)}function se(o){ve!==o&&(ve=o,t.dataset.phase=o,u?.setProgress(o==="credit"||o==="dissolve"||o==="climb"||o==="unfurl"?0:1),a("show-credit").hidden=o!=="credit"&&o!=="dissolve",a("skip-show").hidden=o==="complete",o==="complete"&&(c.finish(),a("letter-scroll").scrollTop=0))}function Be(){if(ue(),Fe("tree"),S){be();return}z=performance.now(),g?.replay(z),c.start(),se("credit")}function be(){z=void 0,g?.skip(),se("complete")}function Rt(o){const m=Math.min(.05,(o-(Ft??o))/1e3);if(Ft=o,et&&z!==void 0&&(z=o,g&&(g.showStart=o)),z!==void 0&&!document.hidden){const b=o-z;b<Ge-200?se("credit"):b<Ge+100?se("dissolve"):b<xe?se("climb"):b<xe+Ie?(se("unfurl"),u?.setProgress((b-xe-250)/(Ie-350))):b<xe+Ie+(c.total??2e3)?(se("writing"),c.setElapsed(b-xe-Ie)):be()}Qi(o,m),requestAnimationFrame(Rt)}function ae(o){z!==void 0&&be(),Fe(o)}function Oe(o){if(!H[o])return;Ye=o;const m=a("memory-image");m.src=H[o],m.alt=`${_("photo")} ${o+1}`,a("memory-counter").value=`${o+1} / ${H.length}`,a("memory-previous").hidden=a("memory-next").hidden=H.length<2,p.open||p.showModal()}async function Ut(o){const m=++zt,b=(await Promise.all(o.map(E=>typeof E=="object"?E.url:i.url(E)))).filter(Boolean);if(m!==zt)return;H=b;const k=H.map((E,G)=>{const N=document.createElement("button");N.type="button",N.className="memory-orb",N.dataset.index=G,N.setAttribute("aria-label",`${_("photo")} ${G+1}`);const rt=new Image;return rt.src=E,rt.alt="",N.append(rt),N.addEventListener("click",()=>Oe(G)),N});v.replaceChildren(...k),g?.setOrbs(k)}function Ti(o,m,b={}){const k=f,E=L;L={...L,...b},f=Se(o),f.shape.length&&(qt=f.shape),k.language!==f.language&&Bt(),(k.topper!==f.topper||f.topper==="custom"&&E.shape!==L.shape)&&g?.setTopper(f.topper,$e()),g?.setColors(f.colors),it(),Ae(),(k.background!==f.background||E.background!==L.background)&&Ke(f.background),(k.track!==f.track||E.music!==L.music)&&h.hasAttribute("src")&&ze(f.track,!h.paused),m&&Ut(m)}a("gift-palette").addEventListener("change",o=>{const m=o.target.value,b=Te[m]??f.colors;ye({palette:m,colors:b}),g?.setColors(b)});for(const o of["gift-low","gift-high"])a(o).addEventListener("input",()=>{const m=[a("gift-low").value,a("gift-high").value];ye({colors:m,palette:"custom"}),g?.setColors(m)});a("gift-background").addEventListener("change",o=>{ye({background:o.target.value}),Ke(f.background)}),a("gift-track").addEventListener("change",o=>{ye({track:o.target.value}),ze(f.track,!h.paused)}),a("gift-topper").addEventListener("change",o=>{ye({topper:o.target.value}),g?.setTopper(f.topper,$e())}),a("dock-toggle").setAttribute("aria-expanded","false"),a("dock-toggle").setAttribute("aria-controls","dock-settings"),a("dock-toggle").addEventListener("click",()=>{x.hidden=!x.hidden,a("dock-toggle").setAttribute("aria-expanded",String(!x.hidden))}),a("play-audio").addEventListener("click",()=>{ue(),h.paused?ze(f.track,!0):h.pause()}),h.addEventListener("play",tt),h.addEventListener("pause",tt),h.addEventListener("error",()=>ue("muteError")),a("skip-show").addEventListener("click",be),a("replay-show").addEventListener("click",Be),a("shape-heart").addEventListener("click",()=>ae(j==="heart"?"tree":"heart")),a("shape-burst").addEventListener("click",()=>ae(j==="cloud"?"tree":"cloud")),a("view-reset").addEventListener("click",()=>g?.resetView()),a("gesture-toggle").addEventListener("click",()=>F?he():d.showModal()),a("start-camera").addEventListener("click",()=>{d.close(),Li()}),a("stop-camera").addEventListener("click",he),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>d.close()),a("memory-close").addEventListener("click",()=>p.close()),a("memory-previous").addEventListener("click",()=>Oe((Ye+H.length-1)%H.length)),a("memory-next").addEventListener("click",()=>Oe((Ye+1)%H.length)),p.addEventListener("click",o=>{o.target===p&&p.close()}),p.addEventListener("keydown",o=>{o.key==="ArrowLeft"&&a("memory-previous").click(),o.key==="ArrowRight"&&a("memory-next").click()}),p.addEventListener("close",()=>_e(null));let de;const pe=a("gift-world");pe.addEventListener("pointerdown",o=>{F||o.button!==0||(pe.setPointerCapture(o.pointerId),de=[o.clientX,o.clientY])}),pe.addEventListener("pointermove",o=>{!g||F||(de?(g.orbitBy((o.clientX-de[0])/n.clientWidth,(o.clientY-de[1])/n.clientHeight),de=[o.clientX,o.clientY]):g.pointer=(o.offsetX/n.clientWidth-.5)*2)});for(const o of["pointerup","pointercancel","lostpointercapture"])pe.addEventListener(o,()=>{de=void 0});n.addEventListener("wheel",o=>{!g||o.ctrlKey||o.target.closest(".gift-dock")||(o.preventDefault(),g.zoomBy(o.deltaY*(o.deltaMode?18:1)))},{passive:!1}),n.addEventListener("dblclick",o=>{!F&&!o.target.closest("button, .gift-dock")&&ae(j==="cloud"?"tree":"cloud")}),pe.addEventListener("contextmenu",o=>{F||(o.preventDefault(),ae(j==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",he);function It(o){t.dataset.view=o?"preview":"studio",a("leave-preview").hidden=!o,o?Dt():(be(),he(),Fe("tree"),h.pause())}a("leave-preview")?.addEventListener("click",()=>It(!1)),Bt(),it(),Ae(),Fe("tree"),Ke(f.background),Ut(f.photos),r||Dt();const Ei=Wi(i).then(()=>Ae());return requestAnimationFrame(Rt),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{g=new xs(n,pe,s.performance),g.setTopper(f.topper,$e()),g.setColors(f.colors,!0),g.setBackground(f.background),g.setState(j),g.setOrbs([...v.children]),z!==void 0&&g.replay(z),s.profile&&s.profile(g)}catch(o){console.warn(o),a("stage-error").hidden=!1}})),{preview:It,setData:Ti,setMedians(o){O=o,Ae()},fontsReady:Ei,get data(){return f}}}const qs="everlight-card",gi="photos",Ce="media";let pt;function Rs(){return pt??=new Promise((t,e)=>{const i=indexedDB.open(qs,2);i.onupgradeneeded=s=>{s.oldVersion<1&&i.result.createObjectStore(gi,{keyPath:"id"}),s.oldVersion<2&&i.result.createObjectStore(Ce)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw pt=null,t}),pt}async function ie(t,e,i=gi){const s=await Rs();return new Promise((r,a)=>{const n=s.transaction(i,t),l=e(n.objectStore(i));n.oncomplete=()=>r(l?.result),n.onabort=()=>a(n.error)})}function Us(){return ie("readonly",t=>t.getAll())}function Is(t){return ie("readwrite",e=>t.forEach(i=>e.put(i)))}function js(t){return ie("readwrite",e=>e.delete(t))}function Hs(){return ie("readwrite",t=>t.clear())}function Gs(){return ie("readonly",t=>t.get("background"),Ce)}function Ns(t){return ie("readwrite",e=>e.put(t,"background"),Ce)}function Ws(){return ie("readonly",t=>t.get("music"),Ce)}function Vs(t){return ie("readwrite",e=>e.put(t,"music"),Ce)}async function vi(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),s=Math.min(1,e/Math.max(i.width,i.height)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(i.width*s)),r.height=Math.max(1,Math.round(i.height*s)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),i.close();const a=await new Promise(n=>r.toBlob(n,"image/webp",.87));if(!a)throw new Error("Photo encoding failed");return a}async function Xs(t,e){const i=await vi(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),r=>r.toString(16)).join("-"),name:t.name,order:e,blob:i}}const Zs=document.getElementById("app"),wi="everlight-letter",Ys=new URL("/everlight/",document.baseURI),St={url:t=>new URL(t,Ys).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},Ks={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function Js(){try{return JSON.parse(localStorage.getItem(wi))??{}}catch{return{}}}let K=Js(),D=K.language==="zh"?"zh":"en",T=Se({...K,colors:K.colors??Te.rose,background:K.background||"night"}),J=[],C={shape:T.shape},Lt=!1,$=!1,U=!1,P="",yi,ft;const Qe=t=>Ks[t]?.[D==="zh"?1:0]??"",Ze=Ds(Zs,T,St,{creator:!0,onSettings(t){T=t,Et(),bi()},...ea()});function ea(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const si=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,mt=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${A(e)}<span data-studio="${i}"></span></button>`,Qt=document.getElementById("studio-slot");Qt.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${si("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${si("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${A(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${mt("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${mt("add-background","moon","background")}
        ${mt("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    <div class="studio-actions">
      <button type="button" class="studio-quiet" id="studio-preview">${A("play")}<span data-studio="preview"></span></button>
      <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${A("arrow")}</button>
    </div>
    <p class="studio-status" id="studio-status" role="status" hidden></p>
    <p class="studio-privacy">${A("lock")}<span data-studio="privacy"></span></p>
  </form>`;const w=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])w(t).value=typeof K[e]=="string"?K[e]:"";let Pe=Xe.templates.find(({id:t,[D]:e})=>t===K.template&&e===w("message").value)?.id;function Tt(){return Se({...T,language:D,to:w("recipient").value,message:w("message").value,signature:w("signature").value,shape:C.shape})}function bi(){try{const t=Tt();localStorage.setItem(wi,JSON.stringify({language:D,to:w("recipient").value,message:w("message").value,signature:w("signature").value,template:Pe,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track}))}catch{}}function ee(){w("export-gift").disabled=!Lt||$||U,w("studio-preview").disabled=$||U,w("studio-status").hidden=!P&&!U,w("studio-status").textContent=Qe(U?"working":P),w("add-background").classList.toggle("attached",!!C.backgroundBlob),w("add-music").classList.toggle("attached",!!C.musicBlob)}function Et(){Qt.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===T.topper))})}function xi(){Qt.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=Qe(e.dataset.studio)});const t=w("blessing-template");t.setAttribute("aria-label",Qe("template")),t.replaceChildren(new Option(Qe("template"),""),...Xe.templates.map(e=>new Option(e.label[D],e.id))),t.value=Pe||"",w("studio-language").textContent=D==="zh"?"English":"中文",document.title=D==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",ee(),Et()}function me(t=!1){T=Tt(),bi(),Ze.setData(T,t?J:void 0,{background:C.background,music:C.music,shape:C.shape}),Et()}function ta(){const t=w("studio-photos"),e=J.map((i,s)=>{const r=document.createElement("div"),a=new Image;a.src=i.url,a.alt="";const n=document.createElement("button");return n.type="button",n.dataset.removePhoto=i.id,n.innerHTML=A("close"),n.setAttribute("aria-label",`${Qe("remove")} ${s+1}`),r.append(a,n),r});t.replaceChildren(...e),w("clear-photos").hidden=!J.length}function Ct(){return ft??=St.blob(Hi).then(Ps).then(t=>(yi=t,Ze.setMedians(t),t)).catch(t=>{throw ft=void 0,t}),ft}function Ne(t,e){C[t]&&URL.revokeObjectURL(C[t]),C[t]=e?URL.createObjectURL(e):void 0,C[`${t}Blob`]=e}function ge(){me(!0),ta(),ee()}const Pt=Promise.allSettled([Us(),Gs(),Ws()]).then(([t,e,i])=>{if(t.status==="fulfilled"?J=t.value.sort((s,r)=>s.order-r.order).map(s=>({...s,url:URL.createObjectURL(s.blob)})):P="storage",e.status==="fulfilled"&&e.value){if(Ne("background",e.value),T.background==="night"&&!K.background)try{localStorage.getItem("everlight-background")==="custom"&&(T.background="custom")}catch{}}else T.background==="custom"&&(T.background="night");i.status==="fulfilled"&&i.value?.blob?(Ne("music",i.value.blob),C.musicExtension=i.value.extension):T.track==="custom"&&(T.track="track1"),Lt=!0,ge()});async function Mi(t){if(!(!t.length||$||U)){$=!0,P="",ee();try{await Pt;const e=[];for(const[i,s]of Array.from(t).entries())try{e.push(await Xs(s,Date.now()+i))}catch{P="badImage"}try{await Is(e)}catch{P="storage"}J.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{$=!1,ge()}}}async function ki(t){if(!($||U)){$=!0,ee();try{await Pt,t?await js(t):await Hs(),J=J.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{P="storage"}finally{$=!1,ge()}}}for(const t of["recipient","message","signature"])w(t).addEventListener("input",()=>{t==="message"&&(Pe=void 0,w("blessing-template").value=""),me()});w("studio-language").addEventListener("click",()=>{D=D==="en"?"zh":"en";const t=Xe.templates.find(({id:e})=>e===Pe);t&&(w("message").value=t[D]),xi(),ge()});w("blessing-template").addEventListener("change",t=>{const e=Xe.templates.find(({id:i})=>i===t.target.value);e&&(Pe=e.id,w("message").value=e[D],me())});w("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?w("shape-file").click():(T.topper=e,me()))});w("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){$=!0,ee();try{C.shape=await fs(e),T.topper="custom",P=""}catch{P="badShape"}finally{$=!1,ge()}}});w("add-photos").addEventListener("click",()=>w("photo-input").click());w("photo-input").addEventListener("change",t=>{Mi(Array.from(t.target.files)),t.target.value=""});w("add-photos").addEventListener("dragover",t=>t.preventDefault());w("add-photos").addEventListener("drop",t=>{t.preventDefault(),Mi(t.dataTransfer.files)});w("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&ki(e.dataset.removePhoto)});w("clear-photos").addEventListener("click",()=>ki());for(const t of["background","music"])w(`add-${t}`).addEventListener("click",()=>w(`custom-${t}`).click()),w(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||$||U)){$=!0,ee(),P="";try{if(await Pt,t==="background"){const s=await vi(i,1920);Ne(t,s),T.background="custom",await Ns(s).catch(()=>{P="storage"})}else{const{audioExtension:s}=await wt(async()=>{const{audioExtension:a}=await import("./export-folder-DfLigSTd.js");return{audioExtension:a}},__vite__mapDeps([0,1,2])),r=s(i);if(!r)throw new Error("Unsupported audio");Ne(t,i),C.musicExtension=r,T.track="custom",await Vs({blob:i,extension:r}).catch(()=>{P="storage"})}}catch{P=t==="music"?"badAudio":"badImage"}finally{$=!1,ge()}}});w("studio-preview").addEventListener("click",()=>{me(),Ct().catch(()=>{}),Ze.preview(!0)});w("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!($||U||!Lt)){P="",U=!0,ee();try{const e=Tt(),i=[...J],s={background:e.background==="custom"?C.backgroundBlob:void 0,music:e.track==="custom"?C.musicBlob:void 0,musicExtension:C.musicExtension},[{exportFolder:r},a]=await Promise.all([wt(()=>import("./export-folder-DfLigSTd.js"),__vite__mapDeps([0,1,2])),Ct()]);await r(e,i,s,a,St),P="done"}catch(e){console.error(e),P="exportError"}finally{U=!1,ee()}}});xi();me();yi||Ct().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&Ze.preview(!0);export{aa as a,bt as b,Vi as c,ji as f,Se as g,Xi as l,Gi as p,ra as s,yt as t,De as v};
