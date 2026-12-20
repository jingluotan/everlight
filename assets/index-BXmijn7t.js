const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-B2ltCHIA.js","assets/three-renderer-CRCbX0cq.js","assets/three-core-BiyTx0_b.js"])))=>i.map(i=>d[i]);
import{W as Zi}from"./three-renderer-CRCbX0cq.js";import{aJ as wi,cg as Ji,V as $,ch as Ct,o as Re,ci as es,av as O,au as te,bE as ie,c1 as yi,cj as He,d as ts,ay as is,m as ot,ah as oi,H as ss,i as we,D as as,a as os,P as rs,ck as ns,cl as Pe}from"./three-core-BiyTx0_b.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function i(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(o){if(o.ep)return;o.ep=!0;const n=i(o);fetch(o.href,n)}})();const ls="modulepreload",cs=function(t){return"/everlight/"+t},ri={},zt=function(e,i,s){let o=Promise.resolve();if(i&&i.length>0){let f=function(v){return Promise.all(v.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");o=f(i.map(v=>{if(v=cs(v),v in ri)return;ri[v]=!0;const d=v.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${v}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":ls,d||(p.as="script"),p.crossOrigin="",p.href=v,l&&p.setAttribute("nonce",l),document.head.appendChild(p),d)return new Promise((c,w)=>{p.addEventListener("load",c),p.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${v}`)))})}))}function n(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return o.then(a=>{for(const l of a||[])l.status==="rejected"&&n(l.reason);return e().catch(n)})},us=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],rt={templates:us},hs={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"},ds="fonts/hanzi-medians.bin",ps="art/parchment.webp",Je={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},fs="vision/hand-worker.mjs",_a=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/slidefont-ofl.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt","licenses/go.txt"];async function ms(t){return Promise.allSettled(Object.entries(hs).map(async([e,i])=>{const s=await t.url(i);if(!s)return;const o=new FontFace(e,`url("${s}")`);document.fonts.add(await o.load())}))}const $t={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"},je={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},ve={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},_t={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},gs={subtitle:["Gift studio","贺卡工作室"],title:["Merry Christmas","圣诞快乐"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],edition:["A Christmas letter","一封圣诞来信"],seal:["Everlight","冬日星光"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Jingle Bells","铃儿响叮当"],track2:["Silent Night","平安夜"],track3:["Away in a Manger","马槽圣婴"],track4:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],meteor:["Shooting stars","流星"],openGift:["Click to open your gift","点击开启礼物"],tapGift:["Tap to open your gift","点击开启礼物"],ink:["Text colour","文字颜色"],champagne:["Champagne","香槟"],inkGold:["Warm gold","暖金"],inkRose:["Rose","玫瑰"],inkIce:["Ice white","冰白"],swipeUp:["Swipe up for your letter","上滑查看祝福"],touchHints:["Drag to turn · Pinch to zoom · Double-tap to scatter","拖动旋转 · 双指缩放 · 双击散开"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","要使用手势，请打开解压文件夹中的圣诞树启动器（Everlight.exe 或 Everlight.app）。当前页面可使用鼠标。"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","摄像头权限被拒绝。请在浏览器和系统设置中允许摄像头，或继续使用鼠标。"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","无法打开摄像头。请检查是否已连接或被占用，也可以继续使用鼠标。"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","当前浏览器无法在此申请摄像头权限。请使用解压后的圣诞树启动器，或继续使用鼠标。"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","无法启动手势识别。请确认已完整解压礼物。你仍可使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function De(t,e){return gs[e]?.[t==="zh"?1:0]??""}function Qt(t){const e=t.language;return[{role:"title",text:t.paper?De(e,"title"):"Merry Christmas"},{role:"to",text:t.to?e==="zh"?`亲爱的${t.to}：`:`Dear ${t.to},`:De(e,"dedication")},{role:"message",text:t.message||De(e,"blessing")},{role:"from",text:t.signature||De(e,"signature")}]}const Ft=30,bi=t=>Array.from(new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(t),({segment:e})=>e),xi=t=>/[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(t),it=t=>xi(t)?1:/\s/u.test(t)?.2:/[\p{P}]/u.test(t)?.5:.4,Mi=t=>bi(t).reduce((e,i)=>e+it(i),0);function vs(t,e){const i=[];let s=[],o=0,n=e;for(const a of bi(t)){if(o+it(a)>n+1e-6&&s.length){let l=s.length;if(!xi(a)&&!/\s/u.test(a)){for(let f=s.length-1;f>s.length*.6;f--)if(/\s/u.test(s[f])){l=f+1;break}}i.push(s.slice(0,l).join("").trim()),s=s.slice(l),o=s.reduce((f,v)=>f+it(v),0),n=Ft}s.push(a),o+=it(a)}return(s.join("").trim()||!i.length)&&i.push(s.join("").trim()),i}function ki(t){if(!t.paper)return[Qt(t)];const[e,i,s,o]=Qt(t),n=vs(s.text,Math.max(6,Ft-Mi(i.text)));return n.map((a,l)=>[...l?[]:[e,i],{role:"message",text:a},...l===n.length-1?[o]:[]])}const wt=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",yt=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),ws=["star","heart","snowflake","custom"];function qe(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(n=>Number.isFinite(n)&&Math.abs(n)<=1)):[],i=ws.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"heart",s=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...t.colors]:je.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:wt(t.to,64),message:wt(t.message,600),signature:wt(t.signature,64),topper:i,shape:e,colors:s,palette:yt(je,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:yt(_t,t.background)||t.background==="custom"?t.background:"night",track:yt($t,t.track)||t.track==="custom"?t.track:"track1",ink:typeof t.ink=="string"&&/^#[0-9a-f]{6}$/i.test(t.ink)?t.ink.toLowerCase():ve.gold,paper:t.paper===!0,photos:Array.isArray(t.photos)?t.photos.filter(o=>/^photo-\d+$/u.test(o)):[]}}function ni(t){t?.getTracks().forEach(e=>e.stop())}class ys{constructor(e,i,s,o){this.video=e,this.resolveSource=i,this.onState=s,this.onHands=o,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(i){const s=i.name==="NotAllowedError"||i.name==="SecurityError";return this.fail(s?"cameraDenied":"cameraUnavailable")}if(this.closed)return ni(e);this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{const e=new Worker(this.source.worker);this.worker=e,this.timer=setTimeout(()=>this.useMainThread(),12e3),e.addEventListener("error",()=>this.useMainThread()),e.addEventListener("message",({data:i})=>{this.worker!==e||this.closed||(i.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):i.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(i.hands,i.time)):i.type==="error"&&this.useMainThread())}),e.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{const{createHandDetector:e}=await zt(async()=>{const{createHandDetector:s}=await import("./hand-model-BcvwF899.js");return{createHandDetector:s}},[]);if(this.closed)return;const i=await e(this.source.settings,document.createElement("canvas"));if(this.closed)return i.close();this.detector=i,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(e,i){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-i<220&&this.onHands(e,i)}queueFrame(){const e=i=>{if(this.closed)return;const s=this.detector?80:32;!this.pending&&this.video.readyState>=2&&i-this.lastFrame>=s&&!document.hidden&&this.processFrame(i),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(e){if(this.lastFrame=e,this.detector){try{const{landmarks:s}=this.detector.detectForVideo(this.video,e);this.deliver(s,e)}catch{this.fail("cameraModelError")}return}const i=this.worker;i&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(i,e))}async sendFrame(e,i){let s;try{if(s=await createImageBitmap(this.video),this.closed||this.worker!==e)return;e.postMessage({type:"frame",bitmap:s,time:i},[s]),s=void 0}catch{this.worker===e&&this.useMainThread()}finally{s?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),ni(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}}const bs=300,ee=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function li(t,e,i){const s=e.x-t.x,o=e.y-t.y,n=(e.z??0)-(t.z??0),a=i.x-e.x,l=i.y-e.y,f=(i.z??0)-(e.z??0),v=Math.hypot(s,o,n)*Math.hypot(a,l,f);return v?(s*a+o*l+n*f)/v:-1}function xs(t){if(!t||t.length!==21)return null;const e=t[0],i=ee(t[5],t[17]),s=ee(e,t[9]);if(s<.025)return null;const[o,n,a,l]=[5,9,13,17].map(v=>{const[d,u,p,c]=t.slice(v,v+4);return li(d,u,c)>.54&&li(u,p,c)>.36&&ee(e,c)>ee(e,u)+s*.12}),f=ee(t[8],t[12])>i*.29;return o&&n&&a&&l?"palm":o&&n&&!a&&!l&&f?"peace":o&&!n&&!a&&!l?"point":!o&&!n&&!a&&!l&&[8,12,16,20].every(v=>ee(t[v],t[9])<s*.9)?"fist":null}class Si{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=bs&&(this.sent=!0,this.trigger(e))}}const ci=200,Ms=.035,ks=t=>Math.max(0,Math.min(1,t));function ui(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,s)=>i+t[s].x,0)/e.length,y:e.reduce((i,s)=>i+t[s].y,0)/e.length}}class Ss{constructor({onPose:e,onOrbit:i,onScale:s,onLost:o}){this.hold=new Si(e),this.onOrbit=i,this.onScale=s,this.onLost=o,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,s,o){this.lastSample!==null&&i-this.lastSample>ci&&this.lose();const n=e.filter(u=>u.length===21),a=Math.min(n.length,2);if(this.lastSample=i,a!==this.topology&&(this.reanchor(),this.topology=a,this.topologySince=i,a||this.onLost()),!a||i-this.topologySince<65)return;const l=ui(n[0]);if(a===2){const u=Math.max(.1,ee(l,ui(n[1])));!o&&this.span&&Math.abs(Math.log(u/this.span))>.025&&(this.onScale(u/this.span),this.span=u),this.span??=u;return}const f=xs(n[0]),v=s&&f==="point";if(f!==this.lastPose&&(this.firedPose=null),this.lastPose=f,this.anchor??=l,this.center??=l,ee(l,this.anchor)>Ms){const u=i<this.movingUntil?this.center:this.anchor;!v&&!o&&this.onOrbit(l.x-u.x,l.y-u.y),this.anchor=l,this.movingUntil=i+110}else i<this.movingUntil&&ee(l,this.center)>.009&&(!v&&!o&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=i+110);this.center=l;const d=i>=this.movingUntil&&f!=="point"&&f!==this.firedPose;if(this.hold.update(d?f:null,i),this.hold.sent&&(this.firedPose=f),v){const u=n[0][8],p=c=>ks((c-.12)/.76);this.pointTarget={x:p(1-u.x),y:p(u.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>ci&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const s=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*s,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*s,this.cursor}}const Ls=1e6,fe=1e3,Ts=new wi(2,2),bt=new Ji,As=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,hi=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge;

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
  }`;function xt(t,e,i=!1){const s=new Ct,o=new te({glslVersion:yi,uniforms:e,vertexShader:As,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?ie:is,transparent:i}),n=new ot(Ts,o);return n.frustumCulled=!1,s.add(n),s}function Mt(t,e,i){return new ts(t,e,{depthBuffer:!1,...i})}class Ps{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new $(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new $(.69,.11,.34)},uHigh:{value:new $(1,.73,.4)},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>Mt(fe,fe,{type:ss,minFilter:oi,magFilter:oi})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(o=>o.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=xt(`${hi}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${fe} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Ct,this.glowScene.add(this.glow),this.glowBuffer=Mt(1,1),this.blurBuffer=Mt(1,1);const s=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Re}},this.spread=xt(s,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Re}},this.composite=xt(s.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(e){const i=new es;i.setAttribute("position",new O(new Float32Array(3),3)),i.instanceCount=0;const s={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},o=new te({uniforms:s,glslVersion:yi,transparent:!0,blending:ie,depthTest:!1,depthWrite:!1,vertexShader:`${hi}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${fe}, index / ${fe}), 0) : target(id, noise);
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
          // In the burst half the points step aside and the rest grow larger and brighter.
          float burst = uWeights.z;
          // Only one point in four stays for the burst, each much larger and brighter.
          if ((id & 3u) != 0u) opacity *= 1. - burst;
          else {
            size *= 1. + burst * (uGlow ? 1. : 2.6);
            opacity *= 1. + burst * 1.5;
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
        }`}),n=new He(i,o);return n.frustumCulled=!1,n}resize(e,i,s,o){this.uniforms.uDpr.value=s,this.glow.material.uniforms.uGlowDpr.value=o*s,this.glowBuffer.setSize(Math.ceil(e*s*o),Math.ceil(i*s*o)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,s,o,n){const a=this.renderer;if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,fe,Math.ceil(s/fe)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,n)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,a.setRenderTarget(l),a.render(this.simulation,bt),this.uniforms.uPositions.value=l.texture,this.previousCount=s,this.index=1-this.index}this.uniforms.uCount.value=s,this.points.geometry.instanceCount=s,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(s/13)),this.glow.scale.setScalar(o),a.setRenderTarget(this.glowBuffer),a.render(this.glowScene,i),a.setRenderTarget(this.blurBuffer),a.render(this.spread,bt),a.setRenderTarget(null),a.render(e,i),a.autoClear=!1,a.render(this.composite,bt),a.autoClear=!0}}const Qs=Math.PI*2;function Li(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function Es(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const Ie=Array.from({length:257},(t,e)=>Es(e/256*Qs)),ge=[0];for(let t=1;t<Ie.length;t++){const[e,i]=Ie[t],[s,o]=Ie[t-1];ge.push(ge[t-1]+Math.hypot(e-s,i-o))}function Cs(t){const e=t*ge[256];let i=0,s=256;for(;s-i>1;){const n=i+s>>>1;ge[n]<e?i=n:s=n}const o=(e-ge[i])/(ge[s]-ge[i]);return Ie[i].map((n,a)=>n+(Ie[s][a]-n)*o)}function zs(){const t=Li(2736),e=520,i=new Float32Array(e*3),s=new Float32Array(e);for(let l=0;l<e;l++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],l*3),s[l]=t()**4;const o=new we;o.setAttribute("position",new O(i,3)),o.setAttribute("aSize",new O(s,1));const n=new te({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:ie,vertexShader:`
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
    `}),a=new He(o,n);return a.frustumCulled=!1,a}const Bt=2*Math.PI,di=Array.from({length:10},(t,e)=>{const i=e*Bt/10,s=e%2?.39:1;return[Math.sin(i)*s,Math.cos(i)*s]});function $s(t){const e=t()*10,i=di[Math.floor(e)],s=di[(Math.floor(e)+1)%10],o=e%1,n=t()<.55?.87+t()*.13:Math.sqrt(t());return[(i[0]+(s[0]-i[0])*o)*n,(i[1]+(s[1]-i[1])*o)*n]}function _s(t){const e=t()*Bt,i=Math.sqrt(t());return[Math.sin(e)**3*i,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*i]}function Fs(t){const e=Math.floor(t()*6)*Bt/6;let i=0,s=t();if(t()<.65){const o=t()*.32;s=(t()<.52?.42:.65)+o*.65,i=o*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*s+Math.cos(e)*i,Math.cos(e)*s-Math.sin(e)*i]}function Ti(t,e,i=1450){const s=Li(937153),o=new Float32Array((i+1)*3),n=new Float32Array(i+1),a=t==="heart"?_s:t==="snowflake"?Fs:$s;n[0]=-1;for(let f=1;f<=i;f++){const[v,d]=t==="custom"&&e?.length?e[Math.floor(s()*e.length)]:a(s);o.set([v,d,(s()-.5)*.012],f*3),n[f]=s()}const l=new we;return l.setAttribute("position",new O(o,3)),l.setAttribute("seed",new O(n,1)),l}function pi(t,e){const i=new te({transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new $(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new He(Ti(t,null,e),i);return s.frustumCulled=!1,s}async function Bs(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const s=i.getContext("2d",{willReadFrequently:!0}),o=68/Math.max(e.width,e.height),n=e.width*o,a=e.height*o;s.drawImage(e,(72-n)/2,(72-a)/2,n,a),e.close();const l=s.getImageData(0,0,72,72).data,f=[];for(let y=0;y<72;y++)for(let M=0;M<72;M++){const T=(y*72+M)*4;l[T+3]>128&&Math.min(l[T],l[T+1],l[T+2])<235&&f.push([M,y])}if(f.length<12){for(let y=0;y<5184;y++)l[y*4+3]>128&&f.push([y%72,Math.floor(y/72)]);if(f.length>n*a*.86)throw new Error("Upload a shape with a visible silhouette.")}if(f.length<12)throw new Error("The shape has too few visible pixels.");const v=f.map(([y])=>y),d=f.map(([,y])=>y),u=Math.min(...v),p=Math.min(...d),c=Math.max(...v),w=Math.max(...d),g=Math.max(c-u,w-p,1)/2;return f.map(([y,M])=>[Math.round((y-(u+c)/2)/g*1e3)/1e3,Math.round(((p+w)/2-M)/g*1e3)/1e3])}function ye(t,e,i){let s=9241;const o=()=>(s=s*1664525+1013904223>>>0)/4294967296,n=new Float32Array(t*e);for(let l=0;l<t;l++)n.set(i(o),l*e);const a=new we;return a.setAttribute("position",new O(new Float32Array(t*3),3)),a.setAttribute("seed",new O(n,e)),a}function he(t,e,i,s){const o=new He(t,new te({uniforms:e,vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie}));return o.frustumCulled=!1,o}const Ai=1100;function Ds(){const t=ye(Ai,4,e=>[2.3+e()*4.4,e()*6.2832,e(),e()**2.5]);return he(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function qs(){const t=ye(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return he(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new $(1,.5,.6)},uHigh:{value:new $(1,.85,.6)}},`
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
    }`)}function Is(){const t=ye(900,4,e=>{const i=e()*1.7-.7,s=e()*6.2832,o=Math.sqrt(1-i*i);return[Math.cos(s)*o,i,Math.sin(s)*o,e()]});return he(t,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new $(0,3.5,0)}},`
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
    }`)}const Dt="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Pi=7e3;function Os(){const t=ye(Pi,4,e=>[e(),e()*6.2832,6+e()*7,e()]);return he(t,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new $(1,.5,.6)},uHigh:{value:new $(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${Dt}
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
    }`)}function Rs(){const t=ye(3200,2,e=>[e(),e()<.5?0:1]);return he(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uLow:{value:new $(1,.5,.6)},uHigh:{value:new $(1,.85,.6)}},`
    attribute vec2 seed;
    uniform float uBuild, uDpr, uTime, uAlpha;
    varying float vLight, vSide;
    ${Dt}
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
    }`)}function js(){const t=ye(640,4,e=>[e()**.8,e()*6.2832,e(),e()]);return he(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vKind;
    ${Dt}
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
    }`)}function Hs(){const t=ye(56,4,e=>[3.1+e()*2.4,e()*6.2832,e()*6-3.2,e()]);return he(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Qi(t,e,i,s){const o=new we;o.setAttribute("position",new O(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));const n=new ot(o,new te({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${t.toFixed(2)}, position.y * ${e.toFixed(2)}, 0., 1.);
      }`,fragmentShader:s}));return n.frustumCulled=!1,n}function Us(){const t=Qi(3.4,3.7,{uAlpha:{value:0},uLow:{value:new $},uHigh:{value:new $}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float h = vPos.y * .5 + .5;
      float width = max(.04, (1. - h) * .85);
      float d = abs(vPos.x) / width;
      float glow = exp(-d * d * 2.6) * smoothstep(0., .12, h) * (1. - smoothstep(.85, 1., h));
      gl_FragColor = vec4(mix(uLow, uHigh, h * .7) * .9 + .1, glow * uAlpha * .16);
    }`);return t.position.y=-.1,t}function Gs(){return Qi(3.6,3.6,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1}},`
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
    }`)}function Vs(){const t=new we;t.setAttribute("position",new O(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),3));const e=new ot(t,new te({uniforms:{uAge:{value:-1},uBurst:{value:-1},uAlpha:{value:0},uTime:{value:0},uTint:{value:new $(1,.7,.7)},uView:{value:new Re(1,1)}},transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,side:as,vertexShader:`varying vec2 vPos;
      void main() { vPos = position.xz * 30.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 30., 1.); }`,fragmentShader:`
      uniform float uAge, uBurst, uAlpha, uTime;
      uniform vec3 uTint;
      uniform vec2 uView;
      varying vec2 vPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float shock(float r, float age, float speed) {
        return age < 0. ? 0. : exp(-pow((r - age * speed) * 2.4, 2.)) * exp(-age * .45);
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
        ripple *= .45 * uAlpha * (1. + wave * 2.5);
        vec3 color = uTint * (pool + wave * .6 + ripple) + vec3(1., .94, .82) * glitter;
        float light = max(color.r, max(color.g, color.b));
        // Feather to zero long before the quad's edge and at the canvas edges, so no seam can show.
        vec2 screen = gl_FragCoord.xy / uView;
        float edge = smoothstep(0., .1, screen.x) * smoothstep(1., .9, screen.x) * smoothstep(1., .8, screen.y);
        gl_FragColor = vec4(color / max(light, .001), clamp(light, 0., 1.) * (1. - smoothstep(14., 24., length(vPos))) * (1. - smoothstep(16., 26., r0)) * edge);
      }`}));return e.position.y=-3.44,e.frustumCulled=!1,e}const _e=Array.from({length:9},(t,e)=>{const i=e/9*Math.PI*2+.35+Math.sin(e*2.3)*.12,s=2.45+e%3*.22,o=[.82,.72,.86,.7,.78,.66,.8,.74,.7][e];return[Math.sin(i)*s,Math.cos(i)*s,o,i*1.7+e,Math.sin(i)*4.4,Math.sin(e*1.7)*1.8,Math.cos(i)*4.4,e%5,e*2%5]}),Ws=[[1,.8,1],[.72,1.35,.72],[1.45,.45,1.05],[.9,.62,.9],[1,.62,1]];function Ns(){let t=77;const e=()=>(t=t*1664525+1013904223>>>0)/4294967296,i=[],s=[],o=(d,u,p,c,w,g)=>{i.push(u,p,c),s.push(d,w,g)},n=(d,u,p,c,w,g=0,y=1)=>{const M=[-p/2,p/2],T=[-w/2,w/2],z=g+c;for(let A=0;A<46;A++){const m=A/45;for(const L of M)for(const Q of T)o(d,L,g+m*c,Q,0,u);for(const L of[g,z])for(const Q of T)o(d,(m-.5)*p,L,Q,0,u);for(const L of[g,z])for(const Q of M)o(d,Q,L,(m-.5)*w,0,u)}for(let A=0;A<220;A++){const m=Math.floor(e()*5),L=e()-.5,Q=e();m===0?o(d,L*p,z,(e()-.5)*w,3,u):m<3?o(d,L*p,g+Q*c,(m===1?.5:-.5)*w,1,u):o(d,(m===3?.5:-.5)*p,g+Q*c,L*w,1,u)}for(let A=0;A<60;A++){const m=A/59-.5;o(d,m*p,z+.005,0,4,u),o(d,0,z+.005,m*w,4,u);for(const L of[-.505,.505])o(d,0,g+(m+.5)*c,L*w,2,u);for(const L of[-.505,.505])o(d,L*p,g+(m+.5)*c,0,2,u)}for(let A=0;A<90*y;A++){const m=A/90*Math.PI*2,L=A%2?1:-1;o(d,L*(.12+.12*Math.cos(m))*y,z+.02+.13*Math.abs(Math.sin(m))*y,.05*Math.sin(m),4,u)}},a=(d,u,p,c)=>{for(let w=0;w<160;w++){const g=w/160*Math.PI*2,[y,M]=[Math.cos(g)*p,Math.sin(g)*p];if(o(d,y,0,M,0,u),o(d,y,c,M,0,u),o(d,y*1.04,c-.12,M*1.04,2,u),o(d,y*1.04,c-.02,M*1.04,0,u),w%8===0)for(let T=0;T<14;T++)o(d,y,T/13*c,M,0,u)}for(let w=0;w<200;w++){const g=e()*Math.PI*2,y=Math.sqrt(e());o(d,Math.cos(g)*p*y,c,Math.sin(g)*p*y,3,u),o(d,Math.cos(g)*p,e()*c,Math.sin(g)*p,1,u)}for(let w=0;w<60;w++){const g=w/59-.5;o(d,g*2*p,c+.005,0,4,u),o(d,-p,(g+.5)*c,0,2,u),o(d,p,(g+.5)*c,0,2,u)}for(let w=0;w<120;w++){const g=w/120*Math.PI*2,y=.16*Math.abs(Math.sin(g*2));o(d,Math.cos(g)*y,c+.03+.05*Math.abs(Math.sin(g*2)),Math.sin(g)*y,4,u)}};_e.forEach(([,,,,,,,d,u],p)=>{const[c,w,g]=Ws[d];d===3?a(p,u,c/2,w):d===4?(n(p,u,c,w,g,0,0),n(p,(u+2)%5,c*.62,w*.8,g*.62,w,.8)):n(p,u,c,w,g)});const l=new we;l.setAttribute("position",new O(new Float32Array(i.length),3)),l.setAttribute("local",new O(new Float32Array(i),3)),l.setAttribute("meta",new O(new Float32Array(s),3));const f=_e.map(([d,u,p,c])=>new os(d,u,p,c)),v=_e.map(([,,,,d,u,p])=>new $(d,u,p));return he(l,{uDpr:{value:1},uTime:{value:0},uAlpha:{value:0},uOpen:{value:0},uBase:{value:f},uScatter:{value:v},uLow:{value:new $(1,.5,.6)},uHigh:{value:new $(1,.85,.6)}},`
    attribute vec3 local;
    attribute vec3 meta;
    uniform float uDpr, uTime, uAlpha, uOpen;
    uniform vec4 uBase[${_e.length}];
    uniform vec3 uScatter[${_e.length}];
    varying float vLight, vKind, vTwinkle, vRibbon;
    void main() {
      int box = int(meta.x + .5);
      vRibbon = meta.z;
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
    varying float vLight, vKind, vTwinkle, vRibbon;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      // Ribbon colours: gold, rose, ice, champagne, and the tree's own colour.
      vec3 ribbon = vRibbon < .5 ? vec3(1., .84, .5) : vRibbon < 1.5 ? vec3(1., .62, .76) : vRibbon < 2.5 ? vec3(.78, .9, 1.)
        : vRibbon < 3.5 ? vec3(.98, .88, .7) : mix(uLow, uHigh, .25) * 1.2;
      vec3 c = vKind < .5 ? mix(uHigh, vec3(1.), .35) : vKind > 1.5 ? ribbon : mix(uLow, uHigh, .4);
      gl_FragColor = vec4(c + vTwinkle * .4, vLight * (1. + vTwinkle) * exp(-dot(p, p) * 3.));
    }`)}const st=2300,Ei=3850,Fe=st+Ei+450,Xs={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},fi=15.6,{clamp:Z,damp:me,lerp:Be,smoothstep:W}=Pe;function Ys(){const e=new we;e.setAttribute("position",new O(new Float32Array(2800*3),3)),e.setAttribute("seed",new O(Float32Array.from({length:2800},(o,n)=>n),1));const i=new te({transparent:!0,depthWrite:!1,depthTest:!1,blending:ie,uniforms:{build:{value:0},dpr:{value:1},alpha:{value:1}},vertexShader:`attribute float seed;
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
      }`}),s=new He(e,i);return s.frustumCulled=!1,s}function Ks(){const t=new ot(new wi(8.25,8.25),new te({transparent:!0,depthWrite:!1,blending:ie,uniforms:{alpha:{value:1},hue:{value:new $(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return t.rotation.x=-Math.PI/2,t.position.y=-3.42,t}class Zs{constructor(e,i,s={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=s,this.renderer=new Zi({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new Ct,this.camera=new rs(35,1,.1,75),this.field=new Ps(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new $(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new ns,this.world.add(this.display),this.air=zs(),this.world.add(this.air),this.ground=Ks(),this.wakes=Ys(),this.stars=Array.from({length:5},()=>pi("star",350)),this.topper=pi("heart"),this.swirl=Ds(),this.streaks=qs(),this.burst=Is(),this.galaxy=Os(),this.ribbons=Rs(),this.ornaments=js(),this.flies=Hs(),this.glow=Us(),this.flare=Gs(),this.floor=Vs(),this.gifts=Ns(),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.ornaments,this.flies,this.gifts],this.display.add(this.floor,this.ground,this.glow,this.swirl,this.galaxy,this.field.points,this.ribbons,this.ornaments,this.gifts,this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.orbit=new Re,this.orbitGoal=new Re,this.cameraDistance=fi,this.gestureScale=this.scaleTarget=this.zoom=1,this.phone=!!s.phone,this.count=s.fixedCount||(this.phone?24e3:56e3),this.dprScale=s.dprScale||1,this.bloomScale=s.bloomScale||.38,this.intervals=[],this.orbs=[],this.photoPosition=new $,this.started=this.previous=performance.now(),this.resize(),new ResizeObserver(()=>this.resize()).observe(e),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=Ti(e,i)}setColors(e,i=!1){for(const[s,o]of[this.low,this.high].entries()){const n=Number.parseInt(e[s].slice(1),16);o.set((n>>16)/255,(n>>8&255)/255,(n&255)/255)}i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){e==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=e,this.targetWeights.fromArray(Xs[e])}setBackground(e){this.snow=+(e==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(e,i){if(this.state==="cloud"){this.spinVelocity=Z(this.spinVelocity+e*16,-7,7);return}this.orbitGoal.x-=e*7.8,this.orbitGoal.y=Z(this.orbitGoal.y+i*4.6,-.23,.35)}scaleBy(e){this.scaleTarget=Z(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=Z(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let s;for(const o of this.orbs)o.active&&Math.hypot(e-o.x,i-o.y)<=o.radius+11&&(!s||o.depth<s.depth)&&(s=o);return s?.button}replay(e){this.showStart=e,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const e=Math.min(devicePixelRatio,this.phone?1.3:1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.renderer.getDrawingBufferSize(this.floor.material.uniforms.uView.value),this.air.material.uniforms.uDpr.value=this.wakes.material.uniforms.dpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr;for(const i of this.fx)i.material.uniforms.uDpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((l,f)=>l-f);const s=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const o=this.dprScale,n=this.bloomScale,a=Math.min(this.field.gpu?Ls:3e5,this.phone?14e4:1/0);s>20.7?(this.count=Math.max(15e3,Math.round(this.count*(s>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):s<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(a,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(o!==this.dprScale||n!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden)return;const i=e-this.previous,s=Z(i/1e3,0,.05);this.previous=e;const o=this.reduced?12:(e-this.started)/1e3,n=this.showStart===void 0?1/0:e-this.showStart,a=this.reduced?2:Z((n-st)/Ei*1.1,-.07,2);this.adapt(i,e);const l=this.burstAt===void 0?0:W(o-this.burstAt,0,4.2),f=this.showStart!==void 0,v=f?Be(.95,1,l):1,d=f?Be(Be(-.32,.14,Z(a,0,1)),0,l):0;this.cameraDistance=me(this.cameraDistance,fi*v*this.zoom*Math.max(1,(this.phone?.6:.8)/this.camera.aspect),f?2.2:7,s),this.orbit.x=me(this.orbit.x,this.orbitGoal.x,9,s),this.orbit.y=me(this.orbit.y,this.orbitGoal.y,9,s),this.sweep=me(this.sweep??0,d,3,s);const u=.1+this.orbit.y,p=this.cameraDistance*Math.cos(u),c=this.orbit.x+this.sweep;this.camera.position.set(Math.sin(c)*p,Math.sin(u)*this.cameraDistance,Math.cos(c)*p),this.camera.lookAt(0,.1,0),this.camera.updateMatrixWorld(),this.gestureScale=me(this.gestureScale,this.scaleTarget,7,s),this.display.scale.setScalar(this.gestureScale);const w=this.reduced?1:1-Math.exp(-4.5*s);this.weights.lerp(this.targetWeights,w),this.turn=me(this.turn,o*.068+this.pointer*.33,3.1,s);const g=this.field.uniforms;g.uBuild.value=a,g.uTime.value=o,g.uTurn.value=this.turn,g.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,o-this.waveAt),this.spinVelocity*=Math.exp(-s*1.1),this.spin+=(.2+this.spinVelocity)*s,g.uLow.value.lerp(this.low,w),g.uHigh.value.lerp(this.high,w),this.air.material.uniforms.uTime.value=o,this.air.material.uniforms.uSnow.value=me(this.air.material.uniforms.uSnow.value,this.snow,2,s);const y=this.ground.material.uniforms;y.hue.value.copy(g.uLow.value).lerp(g.uHigh.value,.38),y.alpha.value=(.3+.7*this.weights.x)*W(a,-.045,.18),y.time.value=o,this.updateStars(o,a),this.updateEffects(o,a,n,s),this.field.render(this.world,this.camera,this.count,this.gestureScale,s),this.positionOrbs(o),this.onFrame?.(e,s,n)}updateStars(e,i){const s=i>-.046&&i<1.15,o=W(i,-.045,.03)*(1-W(i,1.045,1.15));this.wakes.visible=s,this.wakes.material.uniforms.build.value=i,this.wakes.material.uniforms.alpha.value=o;for(const[l,f]of this.stars.entries()){const v=Z(i-l*.034,0,1),d=i*Math.PI*6.5+l*Math.PI*.4+.6,u=(2.9*(1-v)**.84+.07)*(1-W(i,1.05,1.14)),p=W(i,-.045,.034);f.visible=s,f.position.set(Be((l-2)*.32,Math.cos(d)*u,p),Be(-.8,-3.42+6.56*v,p),Math.sin(d)*u*p),f.scale.setScalar(.25+(1-v)*.075),f.rotation.set(f.position.z*-.017,this.orbit.x,e*.6+l*2.1);const c=f.material.uniforms;c.opacity.value=o,c.time.value=e,c.flare.value=.83,c.tint.value.set(1,.85-l*.053,.49+l*.065)}const n=W(i,1.025,1.25);this.topper.visible=n*this.weights.x>.001,this.topper.position.set(0,3.51-(1-n)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*n)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.2;const a=this.topper.material.uniforms;a.time.value=e,a.opacity.value=1.65*this.weights.x*n,a.flare.value=.79}updateEffects(e,i,s,o){const n=this.weights.x,a=W(i,1,1.3)*n,l=Z(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Ai*l));const f=this.swirl.material.uniforms;f.uTime.value=e,f.uAlpha.value=W(i,.15,.9),f.uFocus.value=this.cameraDistance;const v=this.streaks.material.uniforms;v.uTime.value=e,v.uAlpha.value=a,v.uLow.value.copy(this.field.uniforms.uLow.value),v.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&i>=1.07&&this.burstAt===void 0&&(this.burstAt=e);const d=this.burst.material.uniforms,u=this.burstAt===void 0?-1:e-this.burstAt;this.burst.visible=u>=0&&u<4.5,d.uTime.value=u,d.uClock.value=e,d.uOrigin.value.set(0,3.5,0);const p=this.field.uniforms.uLow.value,c=this.field.uniforms.uHigh.value,w=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&i>-.07&&i<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Pi*l)),w.uBuild.value=i,w.uTime.value=e;const g=this.ribbons.material.uniforms;g.uBuild.value=i,g.uTime.value=e,g.uAlpha.value=n;const y=this.ornaments.material.uniforms;y.uTime.value=e,y.uAlpha.value=a;const M=this.flies.material.uniforms;M.uTime.value=e,M.uAlpha.value=a;for(const Q of[w,g])Q.uLow.value.copy(p),Q.uHigh.value.copy(c);const T=this.glow.material.uniforms;T.uAlpha.value=W(i,.2,1.1)*n,T.uLow.value.copy(p),T.uHigh.value.copy(c),this.glow.quaternion.copy(this.camera.quaternion);const z=this.flare.material.uniforms;this.flare.position.set(0,3.52,0),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,z.uAge.value=u,z.uTime.value=e,z.uAlpha.value=n;const A=this.floor.material.uniforms;A.uAge.value=u,A.uBurst.value=this.waveAt===void 0||this.reduced?-1:e-this.waveAt,A.uTime.value=e,A.uAlpha.value=W(i,.1,1)*n,A.uTint.value.copy(p).lerp(c,.4);const m=this.gifts.material.uniforms;m.uTime.value=e,m.uAlpha.value=Math.max(a,1-n),m.uOpen.value=1-n;const L=Math.atan2(Math.sin(this.spin),Math.cos(this.spin));this.gifts.rotation.y=-this.turn*n+L*(1-n)*(1-this.weights.y),m.uLow.value.copy(p),m.uHigh.value.copy(c)}positionOrbs(e){const i=this.orbs.length,s=1-this.weights.x;if(s<.012&&this.state==="tree"){if(this.orbsVisible)for(const a of this.orbs)a.active=!1,a.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const o=this.weights.y/Math.max(s,.001),n=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let a=0;a<i;a++){const l=this.orbs[a],f=a*2.39996,[v,d]=Cs((a+.53)/i),u=this.spin+a*Math.PI*2/i,p=Math.sin(u)*5.4,c=(a%3-1)*.85+Math.sin(e*.7+f)*.2,w=Math.cos(u)*5.4,g=Pe.lerp(w,1.5+Math.cos(f+e*.42)*.33,o),y=Pe.lerp(p,v*.91,o),M=Pe.lerp(c,d*.9+.13,o);this.photoPosition.set(y*(.2+s*.8),M*s,g).multiplyScalar(this.gestureScale).project(this.camera);const T=Pe.clamp(n*(.32+g/18)*Math.min(1,3.4/Math.sqrt(i)),14,48);l.x=(this.photoPosition.x*.5+.5)*this.width,l.y=(-this.photoPosition.y*.5+.5)*this.height,l.radius=T,l.depth=this.photoPosition.z,l.active=s>.62&&this.state!=="tree";const z=T/45*(.28+s*.72),A=Pe.smoothstep(s,.14,.72),m=(a%2===0?-1:1)*(3+a%3*2)*(1-o);l.button.style.transform=`translate3d(${l.x-45}px,${l.y-45}px,0) rotate(${m}deg) scale(${z})`,l.button.style.opacity=A.toFixed(3),l.button.style.zIndex=Math.round((1-l.depth)*1e4)}}}const Js="http://www.w3.org/2000/svg",Ci=/[，。！？；、：,.!?;:—…]/u,Et=/\p{Script=Han}/u,ea=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),zi=t=>Array.from(ea.segment(t),({segment:e})=>e),et=document.createElement("canvas").getContext("2d"),$i='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',ta={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},ia={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function ne(t,e={},i){const s=document.createElementNS(Js,t);for(const[o,n]of Object.entries(e))s.setAttribute(o,n);return i!==void 0&&(s.textContent=i),s}function mi(t,e,i){et.font=`${i}px ${$i}`;const s=[];for(const o of t.split(`
`)){let n="";const a=o.match(/\s+|[\p{Script=Han}]|[^\s\p{Script=Han}]+/gu)??[];for(const l of a){n&&et.measureText(n+l).width>e&&l.trim()&&(s.push(n.trimEnd()),n="");for(const f of et.measureText(l).width>e?zi(l):[l])n&&et.measureText(n+f).width>e&&(s.push(n.trimEnd()),n=""),(n||f.trim())&&(n+=f)}s.push(n.trimEnd())}return s}function sa(t,e){const i=e?.[t];if(i)return i.map(n=>n.map(([a,l],f)=>`${f?"L":"M"}${(a/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const s=t.normalize("NFD")[0],o=ia[s]||ta[s?.toLowerCase()];return o?o.split(" M").map((n,a)=>a?`M${n}`:n):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const gi=t=>Ci.test(t)?255:Et.test(t)?155:/^\s+$/u.test(t)?32:71;let aa=0;class oa{constructor(e){this.writing=e.querySelector(".letter-writing"),this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++aa,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:s})=>s).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;const s=getComputedStyle(this.writing);if(this.writingWidth=parseFloat(s.width),this.writingHeight=parseFloat(s.height),this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const o=ne("svg",{width:i,"aria-hidden":"true"}),n=ne("defs");o.append(n);const a=`ink-wet-${this.id}`;n.insertAdjacentHTML("beforeend",`<filter id="${a}" x="-4%" y="-8%" width="108%" height="116%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.62" result="pressure"/>
      <feComposite in="SourceGraphic" in2="pressure" operator="in" result="inked"/>
      <feMorphology in="SourceAlpha" operator="dilate" radius=".55" result="spread"/>
      <feGaussianBlur in="spread" stdDeviation=".85" result="soft"/>
      <feFlood class="ink-bleed" flood-color="#5b3b22" flood-opacity=".32"/>
      <feComposite in2="soft" operator="in" result="bleed"/>
      <feMerge><feMergeNode in="bleed"/><feMergeNode in="inked"/></feMerge>
    </filter>`);const l=ne("g",{filter:`url(#${a})`});o.append(l),this.container.append(o);const f=(p,c,w)=>{const g=c==="title",y=Et.test(p)?Math.min(44,(i-16)/4.6):Math.min(54,(i-16)/5.2),M=Math.min(46,i*.15),T=(g?y:c==="from"?M+2:M)*w;return{title:g,size:T,height:Math.round(T*(g?1.36:1.32))}};let v=1;for(;v>.5;v*=.94){let p=8;for(const{text:c,role:w}of this.content){if(!c)continue;const{title:g,size:y,height:M}=f(c,w,v);w==="from"&&(p+=11*v);for(const T of mi(c,i-16,y))p+=T?M:M*.65;g&&(p+=7*v),w==="to"&&(p+=6*v)}if(p<=this.viewportHeight)break}let d=0,u=0;for(const{text:p,role:c}of this.content){if(!p)continue;const{title:w,size:g,height:y}=f(p,c,v);c==="from"&&(d+=11*v);for(const M of mi(p,i-16,g)){if(!M){d+=y*.65,u+=225;continue}const T=`ink-${this.id}-${this.lines.length}`,z=ne("mask",{id:T,x:0,y:d-5,width:i,height:y+15,maskUnits:"userSpaceOnUse"}),A=ne("rect",{x:0,y:d-5,width:0,height:y+15,fill:"white"}),m=ne("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});z.append(A,m),n.append(z);const L=d+g*.9,Q=ne("text",{x:8,y:L,"font-family":$i,"font-size":g,class:`ink-${c}`,mask:`url(#${T})`,"xml:space":"preserve"},M);l.append(Q);const S=[];let B=0;for(const E of zi(M)){const ae=Q.getNumberOfChars(),q=Q.getStartPositionOfChar(Math.min(B,ae-1))?.x??8,U=Q.getEndPositionOfChar(Math.min(B+E.length-1,ae-1))?.x??q+g*.55;S.push({glyph:E,offset:B,start:q,end:U,from:u,duration:gi(E)}),u+=gi(E),B+=E.length}this.lines.push({label:Q,completed:A,animated:m,letters:S,y:d,size:g,baseline:L,height:y,end:u,visible:-1}),d+=y,u+=140}w&&(d+=7*v),c==="to"&&(d+=6*v)}o.setAttribute("height",Math.max(18,d+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=u,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const s=Et.test(i.glyph),o=Math.max(3,i.end-i.start),n=i.start-(s?0:e.size*.1),a=o+(s?0:e.size*.24),l=e.baseline-e.size*(s?.88:.74),f=e.size*(s?1:.8);this.strokeBox={x:n,top:l,width:a,height:f};let v=sa(i.glyph,this.medians);Ci.test(i.glyph)&&(v=["M.27 .71Q.68 .68 .64 .94"]);for(const d of v){const u=ne("path",{d,transform:`translate(${n} ${l}) scale(${a} ${f})`,"stroke-width":s?.22:.31,visibility:"hidden"});e.animated.append(u);const p=Math.max(.01,u.getTotalLength());u.setAttribute("stroke-dasharray",`${p} ${p+.02}`),this.paths.push({path:u,length:p}),this.length+=p}}setElapsed(e){this.elapsed=e;let i;for(const c of this.lines){if(e>=c.end){c.visible!==c.letters.length&&(c.completed.setAttribute("width",this.width),c.animated.replaceChildren(),c.visible=c.letters.length);continue}const w=c.letters.findIndex(M=>e<M.from+M.duration),g=c.letters[w];if(!g)continue;const y=e>=g.from?w:-1;y!==c.visible&&(c.completed.setAttribute("width",y>0?g.start+c.size*.035:0),c.animated.replaceChildren(),c.visible=y),y>=0&&!i&&(i={line:c,letter:g})}if(!i)return;const{line:s,letter:o}=i;this.current!==o&&this.prepareGlyph(s,o);let n=this.length*Math.min(1,(e-o.from)/o.duration*1.08),a;for(const{path:c,length:w}of this.paths)c.setAttribute("visibility",n>.001?"visible":"hidden"),c.setAttribute("stroke-dashoffset",Math.max(0,w-n)),n>0&&(a={path:c,distance:Math.min(w,n)}),n-=w;if(!a)return;const l=a.path.getPointAtLength(a.distance),{x:f,top:v,width:d,height:u}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:f+l.x*d,y:v+l.y*u};const p=Math.min(this.maxScroll,Math.ceil(s.y+s.height-this.viewportHeight+10));p>this.scrollTop&&(this.scrollTop=p,this.viewport.scrollTop=p),this.placeQuill()}placeQuill(){const e=this.tip.x-this.writingWidth,i=this.tip.y-this.scrollTop-this.writingHeight;this.quill.style.transform=`translate3d(calc(${e}px - var(--quill-offset)), calc(${i}px - var(--quill-drop)), 0)`}parkQuill(e=!1){this.tip=void 0,this.quill.classList.remove("is-writing"),this.quill.classList.toggle("is-resting",e),this.quill.style.removeProperty("transform")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill(!0)}}async function ra(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function Fa(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const na={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function D(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${na[t]}</svg>`}const tt=(()=>{let t=20261219;return()=>(t=t*1664525+1013904223>>>0)/4294967296})(),J=t=>t.toFixed(2);function la(t){const[e,i,s,o,n,a]=[5,-30,22,-96,74,-150],l=1-t;return{x:l*l*e+2*l*t*s+t*t*n,y:l*l*i+2*l*t*o+t*t*a,dx:2*l*(s-e)+2*t*(n-s),dy:2*l*(o-i)+2*t*(a-o)}}function ca(){const t=[],e=[],i={[-1]:[],1:[]},s=["#f6f1e7","#ece4d6","#ddd2c1","#cbbda8","#b6a58c"];for(let n=0;n<=96;n++){const a=.1+n/96*.9,l=la(a),f=Math.hypot(l.dx,l.dy),v=l.dx/f,d=l.dy/f,u=(a-.1)/.9,p=Math.sin(Math.PI*Math.min(1,u**.62*1.04))**.8*(1-u**6*.35);for(const c of[-1,1]){const w=-d*c,g=v*c,y=p*(c>0?15.5:10.5)*(.9+tt()*.18),M=.62+u*.35,T=l.x+(w+v*M)*y,z=l.y+(g+d*M)*y,A=y*(.18+tt()*.1),m=l.x+w*y*.55+v*(y*M*.3-A),L=l.y+g*y*.55+d*(y*M*.3-A);if(i[c].push([T,z]),(n===37||n===38||n===61)&&c>0)continue;const Q=s[Math.min(4,Math.floor(tt()*2.2+u*2.6))];(u<.14?e:t).push(`<path d="M${J(l.x)} ${J(l.y)}Q${J(m)} ${J(L)} ${J(T)} ${J(z)}" stroke="${Q}" opacity="${J(.5+tt()*.4)}"/>`)}}const o=[...i[1],...i[-1].reverse()].map(([n,a])=>`${J(n)} ${J(a)}`).join("L");return{barbs:t.join(""),fluff:e.join(""),outline:o}}const kt=ca(),ua=`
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
    <path d="M${kt.outline}Z" fill="url(#quill-vane)" opacity=".5"/>
    <g fill="none" stroke-width=".5" stroke-linecap="round">${kt.barbs}</g>
    <g fill="none" stroke-width=".38" stroke-linecap="round" opacity=".75">${kt.fluff}</g>
    <path d="M5-30Q22-96 74-150" fill="none" stroke="#f7f0e2" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M5.6-30Q22.6-96 74-150" fill="none" stroke="#8c7a62" stroke-width=".45" opacity=".7"/>
    <path d="M.3-.4 2.6-13Q3.4-23 4-31L7-30Q6.4-21 5-12.4Z" fill="url(#quill-barrel)" stroke="#5b4936" stroke-width=".35"/>
    <path d="M0 0 2.3-8.6Q3.6-10.2 4.9-9.2Z" fill="#241a14"/>
    <path d="m.6-1.6 2-5.4" stroke="#c9b48f" stroke-width=".3" opacity=".7"/>
  </svg>`,St=1900,_i={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function Lt(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function H(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${D(e)}</button>`}function ha(t){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${D("sparkle")}<span>Everlight</span></div>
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
          ${H("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${D("sparkle")}
              <select id="gift-palette" data-label="color">${Lt([...Object.keys(je),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${D("moon")}
              <select id="gift-background" data-label="background">${Lt([...Object.keys(_t),"custom"])}</select>
            </label>
            <label data-label="music">${D("volume")}
              <select id="gift-track" data-label="music">${Lt([...Object.keys($t),"custom"])}</select>
            </label>
            <label data-label="ink">${D("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(ve).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${D("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(_i).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>
          <div class="dock-actions">
            ${H("dock-toggle","sliders","settings")}
            ${H("play-audio","play","play")}
            ${H("gesture-toggle","hand","camera")}
            ${H("meteor-toggle","meteor","meteor")}
            ${H("shape-heart","heart","heart")}
            ${H("shape-burst","burst","burst")}
            ${H("view-reset","refresh","reset")}
            ${H("replay-show","replay","replay")}
          </div>
          <div class="mouse-instructions" data-text="hints"></div>
          <div class="touch-instructions" data-text="touchHints"></div>
          <span id="input-status" role="status" hidden></span>
        </div>
      </section>
      <p class="swipe-hint" id="swipe-hint" data-text="swipeUp" hidden></p>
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
              <div class="ink-quill" aria-hidden="true">${ua}</div>
            </div>
            <div class="letter-text sr-only"></div>
          </div>
        </article>
      </aside>
    </main>
    <div class="show-credit" id="show-credit" hidden aria-live="off">
      <div class="credit-ornament" aria-hidden="true">${D("sparkle")}</div>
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
        ${H("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${H("memory-next","right","next")}
        ${H("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function da(t,e,i,s={}){const o=!!s.creator,n=!o&&matchMedia("(pointer: coarse) and (max-width: 900px)").matches;t.classList.add("everlight"),t.dataset.device=n?"phone":"desktop",n&&(t.dataset.card="hidden"),t.dataset.view=o?"studio":"gift",t.dataset.phase=o?"complete":"credit",t.innerHTML=ha(o);const a=r=>t.querySelector(`#${r}`),l=a("gift-stage"),f=t.querySelector(".gift-backdrop"),v=new oa(a("letter-paper"));Promise.resolve(i.url(ps)).then(r=>{r&&a("letter-paper").style.setProperty("--parchment",`url("${r}")`)});const d=a("memory-dialog"),u=a("gesture-dialog");i.offline&&location.protocol==="file:"&&(u.querySelector('[data-text="cameraFile"]').hidden=!1,u.querySelector('[data-text="cameraNote"]').hidden=!0,u.querySelector('[data-text="cameraPoses"]').hidden=!0,a("start-camera").hidden=!0),(n||s.hosted)&&(a("gesture-toggle").hidden=!0);const p=a("gift-orbs"),c=a("gift-audio"),w=a("dock-settings"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,y=a("meteor-toggle"),M=t.querySelector(".shooting-star");let T=!g,z,A,m=qe(e),L={...s.custom},Q=s.medians,S,B,E,ae,q="tree",U=[],ct=-1,be=null,Ut=0,Gt=0,Vt=0,Wt,Nt;const I=r=>r==="topper"?m.language==="zh"?"树顶装饰":"Tree topper":De(m.language,r);function Xt(){clearTimeout(z),A?.cancel()}function Ee(){Xt(),y.setAttribute("aria-pressed",String(T)),!(!T||document.hidden)&&(z=setTimeout(()=>{Ee();const r=14+Math.random()*42,h=Math.random()<.5?r:180-r,b=22+Math.random()*20,k=Math.cos(h*Math.PI/180)*b,C=Math.sin(h*Math.PI/180)*b,V=h+180;M.style.left=`${8+Math.random()*84}%`,M.style.top=`${4+Math.random()*42}%`,M.style.width=`${70+Math.random()*150}px`,A=M.animate([{transform:`translate3d(0, 0, 0) rotate(${V}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${k}vw, ${C}vw, 0) rotate(${V}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}y.addEventListener("click",()=>{T=!T,Ee()}),document.addEventListener("visibilitychange",Ee),window.addEventListener("pagehide",Xt),window.addEventListener("pageshow",Ee),Ee();function Yt(){document.documentElement.lang=m.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(h=>{h.textContent=I(h.dataset.text)}),t.querySelectorAll("[data-label]").forEach(h=>{h.setAttribute("aria-label",I(h.dataset.label)),h.tagName!=="LABEL"&&(h.title=I(h.dataset.label))});const r={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(const h of a("gift-ink").options)r[h.value]&&(h.textContent=I(r[h.value]));n&&(a("credit-open").textContent=I("tapGift"));for(const h of a("gift-topper").options)h.textContent=_i[h.value][m.language==="zh"?1:0];pt(),o||(document.title=m.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}let X=[[]],xe=0,G;const Me=a("letter-paper"),Ce=r=>{const h=Math.min(1,Math.max(0,r));Me.style.setProperty("--open",(h*h*(3-2*h)).toFixed(4))};function ke(r,h){xe=Math.min(r,X.length-1),v.update(X[xe],Q),Me.querySelector(".letter-text").textContent=Qt(m).map(({text:b})=>b).join(`
`),h?v.finish():v.start()}function Ve(){X=ki(m),E===void 0?ke(X.length-1,!0):ae!=="writing"?ke(0,!1):v.update(X[Math.min(xe,X.length-1)],Q)}function Hi(r){G??={mode:"write",start:r};const h=r-G.start,b=k=>{G={mode:k,start:r},Me.dataset.sheet=k};if(G.mode==="write"){if(v.setElapsed(h),h<(v.total??2e3))return;xe>=X.length-1?ze():(v.finish(),b("hold"))}else G.mode==="hold"?h>1600&&b("rollup"):G.mode==="rollup"?(Ce(1-h/1100),h>=1100&&(ke(xe+1,!1),b("unroll"))):(Ce(h/1500),h>=1500&&b("write"))}async function ut(r){const h=++Ut,b=await(r==="custom"?L.background:i.url(_t[r]));h===Ut&&(t.dataset.background=r,b&&f.style.setProperty("--scenery",`url("${b}")`),S?.setBackground(r))}async function We(r,h=!1){const b=++Vt,k=await(r==="custom"?L.music:i.url($t[r]));if(!(b!==Vt||!k)){if(c.getAttribute("src")!==k&&(c.src=k),!h)return!1;try{return await c.play(),!0}catch(C){return C.name!=="NotAllowedError"&&Se("muteError"),!1}}}let ht;async function Kt(){cancelAnimationFrame(ht),c.volume=0;const r=await We(m.track,!0),h=performance.now(),b=k=>{c.volume=Math.min(1,(k-h)/2e3),c.volume<1&&(ht=requestAnimationFrame(b))};return r?ht=requestAnimationFrame(b):c.volume=1,r}let dt=!1;async function Zt(){if(await Kt()||g){Ke();return}Ke(),dt=!0,t.dataset.gate="waiting",a("credit-open").hidden=!1;const r=h=>{h.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(h.key)||(window.removeEventListener("pointerdown",r,!0),window.removeEventListener("keydown",r,!0),dt=!1,delete t.dataset.gate,a("credit-open").hidden=!0,Kt(),Ke())};window.addEventListener("pointerdown",r,!0),window.addEventListener("keydown",r,!0)}function Se(r){const h=a("input-status");h.textContent=r?I(r):"",h.hidden=!r}function pt(){const r=a("play-audio"),h=c.paused?"play":"pause";r.innerHTML=D(h),r.dataset.label=h,r.setAttribute("aria-label",I(h)),r.title=I(h)}function Ui(){t.dataset.letter=m.paper?"paper":"float",t.style.setProperty("--ink",m.ink),a("gift-ink").value=Object.keys(ve).find(r=>ve[r]===m.ink)??"custom",a("gift-ink-color").value=m.ink}function ft(){Ui(),a("gift-palette").value=m.palette,a("gift-low").value=m.colors[0],a("gift-high").value=m.colors[1],a("gift-colors").hidden=m.palette!=="custom";for(const[r,h,b]of[["gift-background","background",m.background],["gift-track","music",m.track],["gift-topper","shape",m.topper]]){const k=a(r);k.querySelector('option[value="custom"]').hidden=h==="shape"?!m.shape.length&&!L.shape?.length:!L[h],k.value=b}}let Jt=m.shape;const Ne=()=>L.shape?.length?L.shape:Jt;function pe(r){m=qe({...m,...r,shape:Ne()}),ft(),s.onSettings?.(m)}function Gi(){g||E!==void 0||(G=void 0,delete Me.dataset.sheet,ke(0,!1),E=performance.now()-Fe-St,oe("writing"))}function Xe(r){const h=q==="cloud"&&r==="tree";q=r,h&&Gi(),t.dataset.shape=r,S?.setState(r),p.inert=r==="tree",a("shape-heart").setAttribute("aria-pressed",String(r==="heart")),a("shape-burst").setAttribute("aria-pressed",String(r==="cloud"));const b=r==="cloud"?"gather":"burst";a("shape-burst").dataset.label=b,a("shape-burst").setAttribute("aria-label",I(b)),a("shape-burst").title=I(b),Ye(null)}function Ye(r){be!==r&&(be?.classList.remove("targeted"),be=r,be?.classList.add("targeted"))}const mt=new Si(Ye),gt=new Ss({onPose(r){if(!u.open){if(d.open){r==="fist"&&d.close();return}r==="palm"&&q==="cloud"&&be?Ze(Number(be.dataset.index)):r==="palm"?re("cloud"):r==="fist"?re("tree"):r==="peace"&&re("heart")}},onOrbit(r,h){S?.orbitBy(r,h)},onScale(r){S?.scaleBy(r)},onLost(){mt.reset(),Ye(null)}});function Vi(r){if(r==="ready"){t.dataset.camera="ready",a("gesture-status").textContent=I("ready");return}Le(),Se(r)}function Le(){B?.stop(),B=void 0,t.dataset.camera="off",a("gesture-preview").hidden=!0,a("gesture-toggle").setAttribute("aria-pressed","false"),a("gesture-cursor").hidden=!0,gt.lose()}function Wi(){Le(),Se(),a("gesture-preview").hidden=!1,a("gesture-status").textContent=I("starting"),a("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",B=new ys(a("gesture-video"),async()=>{const[r,h,b,k]=await Promise.all([i.url(i.offline?Je.worker:fs),i.url(Je.loader),i.url(Je.wasm),i.url(Je.model)]);return{worker:r,settings:{loader:h,wasm:b,model:k}}},Vi,(r,h)=>gt.receive(r,h,q==="cloud",d.open)),B.start()}function Ni(r,h){if(!B||!S)return;const b=gt.frame(r,h),k=a("gesture-cursor");if(k.hidden=!b||q!=="cloud"||d.open,k.hidden){mt.reset();return}const C=b.x*S.width,V=b.y*S.height;k.style.transform=`translate(${C}px, ${V}px)`;const K=S.findOrb(C,V);mt.update(K??null,r)}function oe(r){ae!==r&&(ae=r,t.dataset.phase=r,a("show-credit").hidden=r!=="credit"&&r!=="dissolve",a("skip-show").hidden=r==="complete",(r==="credit"||r==="dissolve"||r==="climb")&&Ce(0),(r==="writing"||r==="complete")&&Ce(1),r==="complete"&&(G=void 0,delete Me.dataset.sheet,xe!==X.length-1&&ke(X.length-1,!0),v.finish(),a("letter-scroll").scrollTop=0))}function Ke(){if(Se(),Xe("tree"),g){ze();return}E=performance.now(),S?.replay(E),G=void 0,delete Me.dataset.sheet,ke(0,!1),oe("credit")}function ze(){E=void 0,S?.skip(),oe("complete")}function ei(r){const h=Math.min(.05,(r-(Wt??r))/1e3);Wt=r,dt&&E!==void 0&&(E=r,S&&(S.showStart=r));const b=n&&t.dataset.card==="hidden"&&E!==void 0&&r-E>=Fe;if(b){const k=r-(Nt??r);E+=k,S&&(S.showStart=Math.min(S.showStart,E)),G&&(G.start+=k)}if(Nt=b?r:void 0,a("swipe-hint").hidden=!n||t.dataset.card!=="hidden"||["credit","dissolve","climb"].includes(ae),E!==void 0&&!document.hidden){const k=r-E;k<st-200?oe("credit"):k<st+100?oe("dissolve"):k<Fe?oe("climb"):k<Fe+St?(oe("unfurl"),Ce((k-Fe-150)/(St-300))):(oe("writing"),Hi(r))}Ni(r,h),requestAnimationFrame(ei)}function re(r){E!==void 0&&ze(),Xe(r)}function Ze(r){if(!U[r])return;ct=r;const h=a("memory-image");h.src=U[r],h.alt=`${I("photo")} ${r+1}`,a("memory-counter").value=`${r+1} / ${U.length}`,a("memory-previous").hidden=a("memory-next").hidden=U.length<2,d.open||d.showModal()}async function ti(r){const h=++Gt,b=(await Promise.all(r.map(C=>typeof C=="object"?C.url:i.url(C)))).filter(Boolean);if(h!==Gt)return;U=b;const k=U.map((C,V)=>{const K=document.createElement("button");K.type="button",K.className="memory-orb",K.dataset.index=V,K.setAttribute("aria-label",`${I("photo")} ${V+1}`);const vt=new Image;return vt.src=C,vt.alt="",K.append(vt),K.addEventListener("click",()=>Ze(V)),K});p.replaceChildren(...k),S?.setOrbs(k)}function Xi(r,h,b={}){const k=m,C=L;L={...L,...b},m=qe(r),m.shape.length&&(Jt=m.shape),k.language!==m.language&&Yt(),(k.topper!==m.topper||m.topper==="custom"&&C.shape!==L.shape)&&S?.setTopper(m.topper,Ne()),S?.setColors(m.colors),ft(),Ve(),(k.background!==m.background||C.background!==L.background)&&ut(m.background),(k.track!==m.track||C.music!==L.music)&&c.hasAttribute("src")&&We(m.track,!c.paused),h&&ti(h)}a("gift-palette").addEventListener("change",r=>{const h=r.target.value,b=je[h]??m.colors;pe({palette:h,colors:b}),S?.setColors(b)});for(const r of["gift-low","gift-high"])a(r).addEventListener("input",()=>{const h=[a("gift-low").value,a("gift-high").value];pe({colors:h,palette:"custom"}),S?.setColors(h)});a("gift-ink").addEventListener("change",r=>{ve[r.target.value]?pe({ink:ve[r.target.value]}):a("gift-ink-color").click()}),a("gift-ink-color").addEventListener("input",r=>pe({ink:r.target.value})),a("gift-background").addEventListener("change",r=>{pe({background:r.target.value}),ut(m.background)}),a("gift-track").addEventListener("change",r=>{pe({track:r.target.value}),We(m.track,!c.paused)}),a("gift-topper").addEventListener("change",r=>{pe({topper:r.target.value}),S?.setTopper(m.topper,Ne())}),a("dock-toggle").setAttribute("aria-expanded","false"),a("dock-toggle").setAttribute("aria-controls","dock-settings"),a("dock-toggle").addEventListener("click",()=>{w.hidden=!w.hidden,a("dock-toggle").setAttribute("aria-expanded",String(!w.hidden))}),a("play-audio").addEventListener("click",()=>{Se(),c.paused?We(m.track,!0):c.pause()}),c.addEventListener("play",pt),c.addEventListener("pause",pt),c.addEventListener("error",()=>Se("muteError")),a("skip-show").addEventListener("click",ze),a("replay-show").addEventListener("click",Ke),a("shape-heart").addEventListener("click",()=>re(q==="heart"?"tree":"heart")),a("shape-burst").addEventListener("click",()=>re(q==="cloud"?"tree":"cloud")),a("view-reset").addEventListener("click",()=>S?.resetView()),a("gesture-toggle").addEventListener("click",()=>B?Le():u.showModal()),a("start-camera").addEventListener("click",()=>{u.close(),Wi()}),a("stop-camera").addEventListener("click",Le),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>u.close()),a("memory-close").addEventListener("click",()=>d.close()),a("memory-previous").addEventListener("click",()=>Ze((ct+U.length-1)%U.length)),a("memory-next").addEventListener("click",()=>Ze((ct+1)%U.length)),d.addEventListener("click",r=>{r.target===d&&d.close()}),d.addEventListener("keydown",r=>{r.key==="ArrowLeft"&&a("memory-previous").click(),r.key==="ArrowRight"&&a("memory-next").click()}),d.addEventListener("close",()=>Ye(null));const Te=a("gift-world"),Y=new Map;let $e,Ae,ii=-1/0;const si=()=>{const[r,h]=[...Y.values()];return Math.hypot(r.x-h.x,r.y-h.y)};Te.addEventListener("pointerdown",r=>{B||r.button!==0||(Te.setPointerCapture(r.pointerId),Y.set(r.pointerId,{x:r.clientX,y:r.clientY,x0:r.clientX,y0:r.clientY,t0:r.timeStamp}),$e=Y.size===2?si():void 0)}),Te.addEventListener("pointermove",r=>{if(!S||B)return;const h=Y.get(r.pointerId);if(!h){S.pointer=(r.offsetX/l.clientWidth-.5)*2;return}const[b,k]=[r.clientX-h.x,r.clientY-h.y];if(h.x=r.clientX,h.y=r.clientY,Y.size===2&&$e){const C=si();S.zoomBy(-Math.log(C/$e)/85e-5),$e=C}else Y.size===1&&S.orbitBy(b/l.clientWidth,k/l.clientHeight)});const Yi=r=>{const h=Y.get(r.pointerId);if(!h||(Y.delete(r.pointerId),$e=void 0,r.type!=="pointerup"||r.pointerType!=="touch"||Y.size))return;const b=Math.hypot(r.clientX-h.x0,r.clientY-h.y0);r.timeStamp-h.t0<280&&b<14&&(Ae&&r.timeStamp-Ae.t<340&&Math.hypot(r.clientX-Ae.x,r.clientY-Ae.y)<40?(Ae=void 0,ii=r.timeStamp,re(q==="cloud"?"tree":"cloud")):Ae={t:r.timeStamp,x:r.clientX,y:r.clientY})};for(const r of["pointerup","pointercancel","lostpointercapture"])Te.addEventListener(r,Yi);if(n){let r;t.addEventListener("touchstart",h=>{r=h.touches.length===1?{x:h.touches[0].clientX,y:h.touches[0].clientY,t:h.timeStamp}:void 0},{passive:!0}),t.addEventListener("touchend",h=>{const b=h.changedTouches[0];if(!r||!b||h.touches.length)return;const k=b.clientX-r.x,C=b.clientY-r.y,V=h.timeStamp-r.t>900;r=void 0,!(V||Math.abs(C)<56||Math.abs(C)<Math.abs(k)*1.6)&&(["credit","dissolve","climb"].includes(ae)||d.open||(t.dataset.card=C<0?"shown":"hidden"))},{passive:!0})}l.addEventListener("wheel",r=>{!S||r.ctrlKey||r.target.closest(".gift-dock")||(r.preventDefault(),S.zoomBy(r.deltaY*(r.deltaMode?18:1)))},{passive:!1}),l.addEventListener("dblclick",r=>{r.timeStamp-ii<800||!B&&!r.target.closest("button, .gift-dock")&&re(q==="cloud"?"tree":"cloud")}),Te.addEventListener("contextmenu",r=>{B||(r.preventDefault(),re(q==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Le);function ai(r){t.dataset.view=r?"preview":"studio",a("leave-preview").hidden=!r,r?Zt():(ze(),Le(),Xe("tree"),c.pause())}a("leave-preview")?.addEventListener("click",()=>ai(!1)),Yt(),ft(),Ve(),Xe("tree"),ut(m.background),ti(m.photos),o||Zt();const Ki=ms(i).then(()=>Ve());return requestAnimationFrame(ei),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{S=new Zs(l,Te,{...s.performance,phone:n}),S.setTopper(m.topper,Ne()),S.setColors(m.colors,!0),S.setBackground(m.background),S.setState(q),S.setOrbs([...p.children]),E!==void 0&&S.replay(E),s.profile&&s.profile(S)}catch(r){console.warn(r),a("stage-error").hidden=!1}})),{preview:ai,setData:Xi,setMedians(r){Q=r,Ve()},fontsReady:Ki,get data(){return m}}}const pa="everlight-card",Fi="photos",Ue="media";let Tt;function fa(){return Tt??=new Promise((t,e)=>{const i=indexedDB.open(pa,2);i.onupgradeneeded=s=>{s.oldVersion<1&&i.result.createObjectStore(Fi,{keyPath:"id"}),s.oldVersion<2&&i.result.createObjectStore(Ue)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw Tt=null,t}),Tt}async function de(t,e,i=Fi){const s=await fa();return new Promise((o,n)=>{const a=s.transaction(i,t),l=e(a.objectStore(i));a.oncomplete=()=>o(l?.result),a.onabort=()=>n(a.error)})}function ma(){return de("readonly",t=>t.getAll())}function ga(t){return de("readwrite",e=>t.forEach(i=>e.put(i)))}function va(t){return de("readwrite",e=>e.delete(t))}function wa(){return de("readwrite",t=>t.clear())}function ya(){return de("readonly",t=>t.get("background"),Ue)}function ba(t){return de("readwrite",e=>e.put(t,"background"),Ue)}function xa(){return de("readonly",t=>t.get("music"),Ue)}function Ma(t){return de("readwrite",e=>e.put(t,"music"),Ue)}async function Bi(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),s=Math.min(1,e/Math.max(i.width,i.height)),o=document.createElement("canvas");o.width=Math.max(1,Math.round(i.width*s)),o.height=Math.max(1,Math.round(i.height*s)),o.getContext("2d").drawImage(i,0,0,o.width,o.height),i.close();const n=await new Promise(a=>o.toBlob(a,"image/webp",.87));if(!n)throw new Error("Photo encoding failed");return n}async function ka(t,e){const i=await Bi(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),o=>o.toString(16)).join("-"),name:t.name,order:e,blob:i}}const Sa=document.getElementById("app"),Di="everlight-letter",La=new URL("/everlight/",document.baseURI),qt={url:t=>new URL(t,La).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},Ta={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],parchment:["Parchment card","羊皮纸信笺"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function Aa(){try{return JSON.parse(localStorage.getItem(Di))??{}}catch{return{}}}let le=Aa(),j=le.language==="zh"?"zh":"en",P=qe({...le,colors:le.colors??je.rose,background:le.background||"night"}),ce=[],_={shape:P.shape},It=!1,R=!1,N=!1,F="",qi,At;const Oe=t=>Ta[t]?.[j==="zh"?1:0]??"",nt=da(Sa,P,qt,{creator:!0,onSettings(t){P=t,Rt(),Ii()},...Pa()});function Pa(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const vi=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,Pt=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${D(e)}<span data-studio="${i}"></span></button>`,lt=document.getElementById("studio-slot");lt.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${vi("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
      <div class="page-plan" id="page-plan" aria-live="polite"></div>
    </div>
    ${vi("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(ve).map(([t,e])=>`<button type="button" class="ink-swatch" data-ink="${e}" style="--swatch:${e}"><span data-studio="${t}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
      <label class="studio-check"><input type="checkbox" id="studio-paper" /><span data-studio="parchment"></span></label>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${D(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${Pt("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${Pt("add-background","moon","background")}
        ${Pt("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    <div class="studio-actions">
      <button type="button" class="studio-quiet" id="studio-preview">${D("play")}<span data-studio="preview"></span></button>
      <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${D("arrow")}</button>
    </div>
    <p class="studio-status" id="studio-status" role="status" hidden></p>
    <p class="studio-privacy">${D("lock")}<span data-studio="privacy"></span></p>
  </form>`;const x=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])x(t).value=typeof le[e]=="string"?le[e]:"";let Ge=rt.templates.find(({id:t,[j]:e})=>t===le.template&&e===x("message").value)?.id;function Ot(){return qe({...P,language:j,to:x("recipient").value,message:x("message").value,signature:x("signature").value,shape:_.shape})}function Ii(){try{const t=Ot();localStorage.setItem(Di,JSON.stringify({language:j,to:x("recipient").value,message:x("message").value,signature:x("signature").value,template:Ge,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track,ink:t.ink,paper:t.paper}))}catch{}}function ue(){x("export-gift").disabled=!It||R||N,x("studio-preview").disabled=R||N,x("studio-status").hidden=!F&&!N,x("studio-status").textContent=Oe(N?"working":F),x("add-background").classList.toggle("attached",!!_.backgroundBlob),x("add-music").classList.toggle("attached",!!_.musicBlob)}function Qa(){lt.querySelectorAll("[data-ink]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.ink===P.ink))),x("studio-ink").value=P.ink,x("studio-paper").checked=P.paper}function Rt(){Qa(),lt.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===P.topper))})}function Oi(){lt.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=Oe(e.dataset.studio)});const t=x("blessing-template");t.setAttribute("aria-label",Oe("template")),t.replaceChildren(new Option(Oe("template"),""),...rt.templates.map(e=>new Option(e.label[j],e.id))),t.value=Ge||"",x("studio-language").textContent=j==="zh"?"English":"中文",document.title=j==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",ue(),Rt()}function Ea(){const t=ki(P);x("page-plan").replaceChildren(...t.map((i,s)=>{const o=i.filter(({role:f})=>f==="to"||f==="message").reduce((f,{text:v})=>f+Mi(v),0),n=document.createElement("div");n.className="page-plan-item";const a=document.createElement("b");a.textContent=P.paper?`${j==="zh"?"第"+(s+1)+"页":"Page "+(s+1)} · ${Math.round(o)}/${Ft}`:`${j==="zh"?"全文一次显示":"Shown all at once"} · ${Math.round(o)}`;const l=document.createElement("span");return l.textContent=i.filter(({role:f})=>f!=="title").map(({text:f})=>f).join(" "),n.append(a,l),n}))}function se(t=!1){P=Ot(),Ea(),Ii(),nt.setData(P,t?ce:void 0,{background:_.background,music:_.music,shape:_.shape}),Rt()}function Ca(){const t=x("studio-photos"),e=ce.map((i,s)=>{const o=document.createElement("div"),n=new Image;n.src=i.url,n.alt="";const a=document.createElement("button");return a.type="button",a.dataset.removePhoto=i.id,a.innerHTML=D("close"),a.setAttribute("aria-label",`${Oe("remove")} ${s+1}`),o.append(n,a),o});t.replaceChildren(...e),x("clear-photos").hidden=!ce.length}function jt(){return At??=qt.blob(ds).then(ra).then(t=>(qi=t,nt.setMedians(t),t)).catch(t=>{throw At=void 0,t}),At}function at(t,e){_[t]&&URL.revokeObjectURL(_[t]),_[t]=e?URL.createObjectURL(e):void 0,_[`${t}Blob`]=e}function Qe(){se(!0),Ca(),ue()}const Ht=Promise.allSettled([ma(),ya(),xa()]).then(([t,e,i])=>{if(t.status==="fulfilled"?ce=t.value.sort((s,o)=>s.order-o.order).map(s=>({...s,url:URL.createObjectURL(s.blob)})):F="storage",e.status==="fulfilled"&&e.value){if(at("background",e.value),P.background==="night"&&!le.background)try{localStorage.getItem("everlight-background")==="custom"&&(P.background="custom")}catch{}}else P.background==="custom"&&(P.background="night");i.status==="fulfilled"&&i.value?.blob?(at("music",i.value.blob),_.musicExtension=i.value.extension):P.track==="custom"&&(P.track="track1"),It=!0,Qe()});async function Ri(t){if(!(!t.length||R||N)){R=!0,F="",ue();try{await Ht;const e=[];for(const[i,s]of Array.from(t).entries())try{e.push(await ka(s,Date.now()+i))}catch{F="badImage"}try{await ga(e)}catch{F="storage"}ce.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{R=!1,Qe()}}}async function ji(t){if(!(R||N)){R=!0,ue();try{await Ht,t?await va(t):await wa(),ce=ce.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{F="storage"}finally{R=!1,Qe()}}}for(const t of["recipient","message","signature"])x(t).addEventListener("input",()=>{t==="message"&&(Ge=void 0,x("blessing-template").value=""),se()});x("studio-language").addEventListener("click",()=>{j=j==="en"?"zh":"en";const t=rt.templates.find(({id:e})=>e===Ge);t&&(x("message").value=t[j]),Oi(),Qe()});x("blessing-template").addEventListener("change",t=>{const e=rt.templates.find(({id:i})=>i===t.target.value);e&&(Ge=e.id,x("message").value=e[j],se())});x("studio-inks").addEventListener("click",t=>{const e=t.target.closest("[data-ink]")?.dataset.ink;e&&(P.ink=e,se())});x("studio-ink").addEventListener("input",t=>{P.ink=t.target.value,se()});x("studio-paper").addEventListener("change",t=>{P.paper=t.target.checked,se()});x("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?x("shape-file").click():(P.topper=e,se()))});x("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){R=!0,ue();try{_.shape=await Bs(e),P.topper="custom",F=""}catch{F="badShape"}finally{R=!1,Qe()}}});x("add-photos").addEventListener("click",()=>x("photo-input").click());x("photo-input").addEventListener("change",t=>{Ri(Array.from(t.target.files)),t.target.value=""});x("add-photos").addEventListener("dragover",t=>t.preventDefault());x("add-photos").addEventListener("drop",t=>{t.preventDefault(),Ri(t.dataTransfer.files)});x("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&ji(e.dataset.removePhoto)});x("clear-photos").addEventListener("click",()=>ji());for(const t of["background","music"])x(`add-${t}`).addEventListener("click",()=>x(`custom-${t}`).click()),x(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||R||N)){R=!0,ue(),F="";try{if(await Ht,t==="background"){const s=await Bi(i,1920);at(t,s),P.background="custom",await ba(s).catch(()=>{F="storage"})}else{const{audioExtension:s}=await zt(async()=>{const{audioExtension:n}=await import("./export-folder-B2ltCHIA.js");return{audioExtension:n}},__vite__mapDeps([0,1,2])),o=s(i);if(!o)throw new Error("Unsupported audio");at(t,i),_.musicExtension=o,P.track="custom",await Ma({blob:i,extension:o}).catch(()=>{F="storage"})}}catch{F=t==="music"?"badAudio":"badImage"}finally{R=!1,Qe()}}});x("studio-preview").addEventListener("click",()=>{se(),jt().catch(()=>{}),nt.preview(!0)});x("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!(R||N||!It)){F="",N=!0,ue();try{const e=Ot(),i=[...ce],s={background:e.background==="custom"?_.backgroundBlob:void 0,music:e.track==="custom"?_.musicBlob:void 0,musicExtension:_.musicExtension},[{exportFolder:o},n]=await Promise.all([zt(()=>import("./export-folder-B2ltCHIA.js"),__vite__mapDeps([0,1,2])),jt()]);await o(e,i,s,n,qt),F="done"}catch(e){console.error(e),F="exportError"}finally{N=!1,ue()}}});Oi();se();qi||jt().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&nt.preview(!0);export{_a as a,_t as b,gs as c,hs as f,qe as g,Qt as l,ps as p,Fa as s,$t as t,Je as v};
