const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-DaPn9ipA.js","assets/three-renderer-CRCbX0cq.js","assets/three-core-BiyTx0_b.js"])))=>i.map(i=>d[i]);
import{W as ai}from"./three-renderer-CRCbX0cq.js";import{aJ as Be,cg as ri,V as J,ch as ee,o as Ct,ci as ni,av as K,au as lt,bE as ct,c1 as qe,cj as At,d as li,ay as ci,m as Fe,ah as xe,H as hi,i as ie,P as di,ck as ui,cl as ft}from"./three-core-BiyTx0_b.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();const pi="modulepreload",fi=function(t){return"/everlight/"+t},Me={},_e=function(e,i,o){let a=Promise.resolve();if(i&&i.length>0){let c=function(h){return Promise.all(h.map(g=>Promise.resolve(g).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),l=n?.nonce||n?.getAttribute("nonce");a=c(i.map(h=>{if(h=fi(h),h in Me)return;Me[h]=!0;const g=h.endsWith(".css"),f=g?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=g?"stylesheet":pi,g||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),g)return new Promise((p,M)=>{u.addEventListener("load",p),u.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(n){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=n,window.dispatchEvent(l),!l.defaultPrevented)throw n}return a.then(n=>{for(const l of n||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})},gi=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],$t={templates:gi},mi={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Zhi Mang Xing":"fonts/zhi-mang-xing.ttf"},vi="fonts/hanzi-medians.bin",It={worker:"vision/offline-worker.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},bi="vision/hand-worker.mjs",Ls=["fonts/dmsans-OFL.txt","fonts/cormorantgaramond-OFL.txt","licenses/zhimangxing.txt","licenses/greatvibes.txt","licenses/three.txt","licenses/mediapipe.txt","licenses/arphic.txt","licenses/cc0.txt"];async function yi(t){return Promise.allSettled(Object.entries(mi).map(async([e,i])=>{const o=await t.url(i);if(!o)return;const a=new FontFace(e,`url("${o}")`);document.fonts.add(await a.load())}))}const se={track1:"audio/silent-night.mp3",track2:"audio/away-in-a-manger.mp3",track3:"audio/o-christmas-tree.mp3"},yt={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},oe={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"},wi={subtitle:["Gift studio","贺卡工作室"],title:["Merry Christmas","圣诞快乐"],dedication:["For someone special","送给特别的你"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","愿圣诞的暖光长伴你左右，即使冬雪融化，心中依然温柔明亮。"],signature:["With love","带着爱"],address:["Dear","亲爱的"],edition:["A Christmas letter","一封圣诞来信"],seal:["Everlight","冬日星光"],settings:["Settings","设置"],color:["Tree colour","圣诞树颜色"],background:["Background","背景"],music:["Music","音乐"],rose:["Rose","玫瑰"],gold:["Gold","香槟金"],ice:["Ice","冰蓝"],aurora:["Aurora","极光"],custom:["Custom","自定义"],night:["Starlight","星夜"],snow:["Snow","雪景"],cabin:["Cabin","木屋"],track1:["Silent Night","平安夜"],track2:["Away in a Manger","马槽圣婴"],track3:["O Christmas Tree","圣诞树"],customMusic:["Choose audio…","选择音频…"],customBackground:["Choose image…","选择图片…"],low:["First colour","起始颜色"],high:["Second colour","末端颜色"],camera:["Hand gestures","手势控制"],cameraTitle:["Turn on hand gestures?","启用手势控制？"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","视频仅在本机处理。移动一只手可旋转，双手开合可缩放。"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","张手散开，握拳聚拢，比耶变成爱心，伸出食指选择照片。"],enable:["Enable camera","启用摄像头"],stop:["Stop camera","关闭摄像头"],starting:["Starting camera…","正在启动摄像头…"],ready:["Hand gestures active","手势控制已开启"],cameraError:["Camera unavailable. Mouse controls are ready.","摄像头不可用，可继续使用鼠标。"],play:["Play music","播放音乐"],pause:["Pause music","暂停音乐"],muteError:["Audio could not be played.","无法播放该音频。"],heart:["Heart","爱心"],burst:["Scatter","散开"],gather:["Gather","聚拢"],reset:["Reset view","重置视角"],close:["Close","关闭"],previous:["Previous photo","上一张照片"],next:["Next photo","下一张照片"],photo:["Photo","照片"],hints:["Drag to orbit · Scroll to zoom · Double-click to scatter","拖动旋转 · 滚轮缩放 · 双击散开"],replay:["Replay","重播"],skip:["Skip animation","跳过动画"],webgl:["The tree needs WebGL 2. Your letter is still here.","圣诞树需要 WebGL 2，仍可阅读贺卡。"],credit:["Made by Jingluoyun","Jingluoyun 出品"],back:["Back to studio","返回工作室"],licenses:["Licences","许可协议"]};function gt(t,e){return wi[e]?.[t==="zh"?1:0]??""}function xi(t){const e=t.language;return[{role:"title",text:gt(e,"title")},{role:"to",text:t.to?e==="zh"?`亲爱的${t.to}：`:`Dear ${t.to},`:gt(e,"dedication")},{role:"message",text:t.message||gt(e,"blessing")},{role:"from",text:t.signature||gt(e,"signature")}]}const Gt=(t,e)=>typeof t=="string"?t.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,e):"",Ht=(t,e)=>typeof e=="string"&&Object.hasOwn(t,e),Mi=["star","heart","snowflake","custom"];function mt(t={}){const e=Array.isArray(t.shape)?t.shape.slice(0,5184).filter(a=>Array.isArray(a)&&a.length===2&&a.every(s=>Number.isFinite(s)&&Math.abs(s)<=1)):[],i=Mi.includes(t.topper)&&(t.topper!=="custom"||e.length)?t.topper:"heart",o=Array.isArray(t.colors)&&t.colors.length===2&&t.colors.every(a=>/^#[0-9a-f]{6}$/i.test(a))?[...t.colors]:yt.rose;return{version:1,language:t.language==="zh"?"zh":"en",to:Gt(t.to,64),message:Gt(t.message,600),signature:Gt(t.signature,64),topper:i,shape:e,colors:o,palette:Ht(yt,t.palette)?t.palette:t.palette==="custom"?"custom":"rose",background:Ht(oe,t.background)||t.background==="custom"?t.background:"night",track:Ht(se,t.track)||t.track==="custom"?t.track:"track1",photos:Array.isArray(t.photos)?t.photos.filter(a=>/^photo-\d+$/u.test(a)):[]}}function ke(t){t?.getTracks().forEach(e=>e.stop())}class ki{constructor(e,i,o,a){this.video=e,this.workerURL=i,this.onState=o,this.onHands=a,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){this.fail("httpsRequired");return}try{const e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}});if(this.closed){ke(e);return}if(this.stream=e,this.video.srcObject=e,e.getVideoTracks()[0].addEventListener("ended",()=>this.fail("unavailable"),{once:!0}),await this.video.play(),this.closed)return;const i=typeof this.workerURL=="function"?await this.workerURL():{worker:this.workerURL};if(this.closed)return;this.worker=new Worker(i.worker),this.worker.addEventListener("error",()=>this.fail("initializationFailed")),this.worker.addEventListener("message",({data:o})=>{this.closed||(o.type==="ready"?(clearTimeout(this.startTimer),this.onState("ready"),this.queueFrame()):o.type==="frame"?(this.pending=!1,performance.now()-o.time<220&&this.onHands(o.hands,o.time)):o.type==="error"&&this.fail("initializationFailed"))}),this.startTimer=setTimeout(()=>this.fail("initializationFailed"),2e4),this.worker.postMessage({type:"init",assets:i.settings},i.transfer??[])}catch(e){const i=e.name==="NotAllowedError"||e.name==="SecurityError";this.fail(i?"denied":"unavailable")}}queueFrame(){this.closed||(this.callback=this.video.requestVideoFrameCallback(e=>{this.queueFrame(),!(this.pending||e-this.lastFrame<32)&&(this.lastFrame=e,this.pending=!0,createImageBitmap(this.video).then(i=>{this.closed?i.close():this.worker.postMessage({type:"frame",bitmap:i,time:e},[i])}).catch(()=>this.fail("initializationFailed")))}))}fail(e){this.closed||(this.stop(),this.onState(e))}stop(){this.closed||(this.closed=!0,clearTimeout(this.startTimer),this.callback!==void 0&&this.video.cancelVideoFrameCallback(this.callback),this.worker?.terminate(),ke(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null))}}const Si=300,R=(t,e)=>Math.hypot(t.x-e.x,t.y-e.y);function Se(t,e,i){const o=e.x-t.x,a=e.y-t.y,s=(e.z??0)-(t.z??0),n=i.x-e.x,l=i.y-e.y,c=(i.z??0)-(e.z??0),h=Math.hypot(o,a,s)*Math.hypot(n,l,c);return h?(o*n+a*l+s*c)/h:-1}function Qi(t){if(!t||t.length!==21)return null;const e=t[0],i=R(t[5],t[17]),o=R(e,t[9]);if(o<.025)return null;const[a,s,n,l]=[5,9,13,17].map(h=>{const[g,f,u,p]=t.slice(h,h+4);return Se(g,f,p)>.54&&Se(f,u,p)>.36&&R(e,p)>R(e,f)+o*.12}),c=R(t[8],t[12])>i*.29;return a&&s&&n&&l?"palm":a&&s&&!n&&!l&&c?"peace":a&&!s&&!n&&!l?"point":!a&&!s&&!n&&!l&&[8,12,16,20].every(h=>R(t[h],t[9])<o*.9)?"fist":null}class Oe{constructor(e){this.trigger=e,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(e,i){this.previous!==null&&i-this.previous>200&&this.reset(),this.previous=i,e!==this.pose&&(this.pose=e,this.since=i,this.sent=!1),e&&!this.sent&&i-this.since>=Si&&(this.sent=!0,this.trigger(e))}}const Qe=200,Li=.035,Ei=t=>Math.max(0,Math.min(1,t));function Le(t){const e=[0,5,9,13,17];return{x:1-e.reduce((i,o)=>i+t[o].x,0)/e.length,y:e.reduce((i,o)=>i+t[o].y,0)/e.length}}class Pi{constructor({onPose:e,onOrbit:i,onScale:o,onLost:a}){this.hold=new Oe(e),this.onOrbit=i,this.onScale=o,this.onLost=a,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(e,i,o,a){this.lastSample!==null&&i-this.lastSample>Qe&&this.lose();const s=e.filter(f=>f.length===21),n=Math.min(s.length,2);if(this.lastSample=i,n!==this.topology&&(this.reanchor(),this.topology=n,this.topologySince=i,n||this.onLost()),!n||i-this.topologySince<65)return;const l=Le(s[0]);if(n===2){const f=Math.max(.1,R(l,Le(s[1])));!a&&this.span&&Math.abs(Math.log(f/this.span))>.025&&(this.onScale(f/this.span),this.span=f),this.span??=f;return}const c=Qi(s[0]),h=o&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=l,this.center??=l,R(l,this.anchor)>Li){const f=i<this.movingUntil?this.center:this.anchor;!h&&!a&&this.onOrbit(l.x-f.x,l.y-f.y),this.anchor=l,this.movingUntil=i+110}else i<this.movingUntil&&R(l,this.center)>.009&&(!h&&!a&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=i+110);this.center=l;const g=i>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(g?c:null,i),this.hold.sent&&(this.firedPose=c),h){const f=s[0][8],u=p=>Ei((p-.12)/.76);this.pointTarget={x:u(1-f.x),y:u(f.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(e,i){if(this.lastSample!==null&&e-this.lastSample>Qe&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const o=1-Math.exp(-i*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*o,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*o,this.cursor}}const Ci=1e6,N=1e3,Ti=new Be(2,2),Wt=new ri,zi=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Ee=`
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
  }`;function Vt(t,e,i=!1){const o=new ee,a=new lt({glslVersion:qe,uniforms:e,vertexShader:zi,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:i?ct:ci,transparent:i}),s=new Fe(Ti,a);return s.frustumCulled=!1,o.add(s),o}function Nt(t,e,i){return new li(t,e,{depthBuffer:!1,...i})}class Ai{constructor(e){this.renderer=e,this.uniforms={uWeights:{value:new J(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new J(.69,.11,.34)},uHigh:{value:new J(1,.73,.4)},uPositions:{value:null}};const i=e.getContext();this.gpu=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>Nt(N,N,{type:hi,minFilter:xe,magFilter:xe})),e.setRenderTarget(this.buffers[0]),this.gpu=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE,e.setRenderTarget(null),this.gpu||this.buffers.forEach(a=>a.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=Vt(`${Ee}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${N} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new ee,this.glowScene.add(this.glow),this.glowBuffer=Nt(1,1),this.blurBuffer=Nt(1,1);const o=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Ct}},this.spread=Vt(o,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Ct}},this.composite=Vt(o.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(e){const i=new ni;i.setAttribute("position",new K(new Float32Array(3),3)),i.instanceCount=0;const o={...this.uniforms,uGlow:{value:e},uGlowDpr:{value:.4}},a=new lt({uniforms:o,glslVersion:qe,transparent:!0,blending:ct,depthTest:!1,depthWrite:!1,vertexShader:`${Ee}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${N}, index / ${N}), 0) : target(id, noise);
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
            opacity = (jewel ? .17 : ribbon ? .074 : .019) * max(.19, density);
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
        }`}),s=new At(i,a);return s.frustumCulled=!1,s}resize(e,i,o,a){this.uniforms.uDpr.value=o,this.glow.material.uniforms.uGlowDpr.value=a*o,this.glowBuffer.setSize(Math.ceil(e*o*a),Math.ceil(i*o*a)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(e,i,o,a,s){const n=this.renderer;if(this.gpu){const l=this.buffers[this.index];l.scissor.set(0,0,N,Math.ceil(o/N)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,s)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,n.setRenderTarget(l),n.render(this.simulation,Wt),this.uniforms.uPositions.value=l.texture,this.previousCount=o,this.index=1-this.index}this.uniforms.uCount.value=o,this.points.geometry.instanceCount=o,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(o/13)),this.glow.scale.setScalar(a),n.setRenderTarget(this.glowBuffer),n.render(this.glowScene,i),n.setRenderTarget(this.blurBuffer),n.render(this.spread,Wt),n.setRenderTarget(null),n.render(e,i),n.autoClear=!1,n.render(this.composite,Wt),n.autoClear=!0}}const $i=Math.PI*2;function Ue(t){return()=>(t=1664525*t+1013904223>>>0,t/4294967296)}function Bi(t){const e=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return[16*Math.sin(t)**3/5.6,e/5.55+.46]}const vt=Array.from({length:257},(t,e)=>Bi(e/256*$i)),Y=[0];for(let t=1;t<vt.length;t++){const[e,i]=vt[t],[o,a]=vt[t-1];Y.push(Y[t-1]+Math.hypot(e-o,i-a))}function qi(t){const e=t*Y[256];let i=0,o=256;for(;o-i>1;){const s=i+o>>>1;Y[s]<e?i=s:o=s}const a=(e-Y[i])/(Y[o]-Y[i]);return vt[i].map((s,n)=>s+(vt[o][n]-s)*a)}function Fi(){const t=Ue(2736),e=520,i=new Float32Array(e*3),o=new Float32Array(e);for(let l=0;l<e;l++)i.set([(t()-.5)*19,(t()-.5)*14,t()*16-10],l*3),o[l]=t()**4;const a=new ie;a.setAttribute("position",new K(i,3)),a.setAttribute("aSize",new K(o,1));const s=new lt({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:ct,vertexShader:`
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
    `}),n=new At(a,s);return n.frustumCulled=!1,n}const ae=2*Math.PI,Pe=Array.from({length:10},(t,e)=>{const i=e*ae/10,o=e%2?.39:1;return[Math.sin(i)*o,Math.cos(i)*o]});function _i(t){const e=t()*10,i=Pe[Math.floor(e)],o=Pe[(Math.floor(e)+1)%10],a=e%1,s=t()<.55?.87+t()*.13:Math.sqrt(t());return[(i[0]+(o[0]-i[0])*a)*s,(i[1]+(o[1]-i[1])*a)*s]}function Oi(t){const e=t()*ae,i=Math.sqrt(t());return[Math.sin(e)**3*i,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e)+2)/16*i]}function Ui(t){const e=Math.floor(t()*6)*ae/6;let i=0,o=t();if(t()<.65){const a=t()*.32;o=(t()<.52?.42:.65)+a*.65,i=a*(t()<.5?1:-1)}return i+=(t()-.5)*.06,[Math.sin(e)*o+Math.cos(e)*i,Math.cos(e)*o-Math.sin(e)*i]}function De(t,e,i=1450){const o=Ue(937153),a=new Float32Array((i+1)*3),s=new Float32Array(i+1),n=t==="heart"?Oi:t==="snowflake"?Ui:_i;s[0]=-1;for(let c=1;c<=i;c++){const[h,g]=t==="custom"&&e?.length?e[Math.floor(o()*e.length)]:n(o);a.set([h,g,(o()-.5)*.012],c*3),s[c]=o()}const l=new ie;return l.setAttribute("position",new K(a,3)),l.setAttribute("seed",new K(s,1)),l}function Ce(t,e){const i=new lt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ct,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new J(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),o=new At(De(t,null,e),i);return o.frustumCulled=!1,o}async function Di(t){const e=await createImageBitmap(t),i=document.createElement("canvas");i.width=i.height=72;const o=i.getContext("2d",{willReadFrequently:!0}),a=68/Math.max(e.width,e.height),s=e.width*a,n=e.height*a;o.drawImage(e,(72-s)/2,(72-n)/2,s,n),e.close();const l=o.getImageData(0,0,72,72).data,c=[];for(let b=0;b<72;b++)for(let k=0;k<72;k++){const v=(b*72+k)*4;l[v+3]>128&&Math.min(l[v],l[v+1],l[v+2])<235&&c.push([k,b])}if(c.length<12){for(let b=0;b<5184;b++)l[b*4+3]>128&&c.push([b%72,Math.floor(b/72)]);if(c.length>s*n*.86)throw new Error("Upload a shape with a visible silhouette.")}if(c.length<12)throw new Error("The shape has too few visible pixels.");const h=c.map(([b])=>b),g=c.map(([,b])=>b),f=Math.min(...h),u=Math.min(...g),p=Math.max(...h),M=Math.max(...g),d=Math.max(p-f,M-u,1)/2;return c.map(([b,k])=>[Math.round((b-(f+p)/2)/d*1e3)/1e3,Math.round(((u+M)/2-k)/d*1e3)/1e3])}const Tt=1450,Re=3850,Zt=Tt+Re+450,Ri={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},{clamp:Z,damp:rt,lerp:Te,smoothstep:nt}=ft;function ji(){const e=new ie;e.setAttribute("position",new K(new Float32Array(2800*3),3)),e.setAttribute("seed",new K(Float32Array.from({length:2800},(a,s)=>s),1));const i=new lt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ct,uniforms:{build:{value:0},dpr:{value:1},alpha:{value:1}},vertexShader:`attribute float seed;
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
      }`}),o=new At(e,i);return o.frustumCulled=!1,o}function Ii(){const t=new Fe(new Be(8.25,8.25),new lt({transparent:!0,depthWrite:!1,blending:ct,uniforms:{alpha:{value:1},hue:{value:new J(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return t.rotation.x=-Math.PI/2,t.position.y=-3.51,t}class Gi{constructor(e,i,o={}){this.stage=e,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=o,this.renderer=new ai({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new ee,this.camera=new di(35,1,.1,75),this.field=new Ai(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new J(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new ui,this.world.add(this.display),this.air=Fi(),this.world.add(this.air),this.ground=Ii(),this.wakes=ji(),this.stars=Array.from({length:5},()=>Ce("star",350)),this.topper=Ce("heart"),this.display.add(this.ground,this.field.points,this.wakes,...this.stars,this.topper),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.orbit=new Ct,this.orbitGoal=new Ct,this.cameraDistance=14.15,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=o.fixedCount||56e3,this.dprScale=o.dprScale||1,this.bloomScale=o.bloomScale||.38,this.intervals=[],this.orbs=[],this.photoPosition=new J,this.started=this.previous=performance.now(),this.resize(),new ResizeObserver(()=>this.resize()).observe(e),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(a=>this.frame(a))}setTopper(e,i){this.topper.geometry.dispose(),this.topper.geometry=De(e,i)}setColors(e,i=!1){for(const[o,a]of[this.low,this.high].entries()){const s=Number.parseInt(e[o].slice(1),16);a.set((s>>16)/255,(s>>8&255)/255,(s&255)/255)}i&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(e){this.state=e,this.targetWeights.fromArray(Ri[e])}setBackground(e){this.snow=+(e==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=this.orbitGoal.y=0}orbitBy(e,i){this.orbitGoal.x=Z(this.orbitGoal.x+e*3.9,-2.1,2.1),this.orbitGoal.y=Z(this.orbitGoal.y+i*2.3,-.23,.35)}scaleBy(e){this.scaleTarget=Z(this.scaleTarget*e,.67,1.3)}zoomBy(e){this.zoom=Z(this.zoom*Math.exp(e*85e-5),.69,1.6)}setOrbs(e){this.orbs=e.map(i=>({button:i,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(e,i){let o;for(const a of this.orbs)a.active&&Math.hypot(e-a.x,i-a.y)<=a.radius+11&&(!o||a.depth<o.depth)&&(o=a);return o?.button}replay(e){this.showStart=e,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();const e=Math.min(devicePixelRatio,1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(e*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.wakes.material.uniforms.dpr.value=this.dpr;for(const i of[...this.stars,this.topper])i.material.uniforms.dpr.value=this.dpr}adapt(e,i){if(this.settings.fixedCount||e<=0||(this.intervals.push(e+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||i-(this.lastQuality??this.started)<275))return;this.lastQuality=i,this.intervals.sort((l,c)=>l-c);const o=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;const a=this.dprScale,s=this.bloomScale,n=this.field.gpu?Ci:3e5;o>20.7?(this.count=Math.max(15e3,Math.round(this.count*(o>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=i+950):o<17.65&&i>(this.slowUntil||0)&&(this.count=Math.min(n,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(a!==this.dprScale||s!==this.bloomScale)&&this.resize()}frame(e){if(document.hidden)return;const i=e-this.previous,o=Z(i/1e3,0,.05);this.previous=e;const a=this.reduced?12:(e-this.started)/1e3,s=this.showStart===void 0?1/0:e-this.showStart,n=this.reduced?2:Z((s-Tt)/Re*1.1,-.07,2);this.adapt(i,e),this.cameraDistance=rt(this.cameraDistance,14.15*this.zoom*Math.max(1,.8/this.camera.aspect),7,o),this.orbit.x=rt(this.orbit.x,this.orbitGoal.x,9,o),this.orbit.y=rt(this.orbit.y,this.orbitGoal.y,9,o);const l=.1+this.orbit.y,c=this.cameraDistance*Math.cos(l);this.camera.position.set(Math.sin(this.orbit.x)*c,Math.sin(l)*this.cameraDistance,Math.cos(this.orbit.x)*c),this.camera.lookAt(0,.04,0),this.camera.updateMatrixWorld(),this.gestureScale=rt(this.gestureScale,this.scaleTarget,7,o),this.display.scale.setScalar(this.gestureScale);const h=this.reduced?1:1-Math.exp(-4.5*o);this.weights.lerp(this.targetWeights,h),this.turn=rt(this.turn,a*.068+this.pointer*.33,3.1,o);const g=this.field.uniforms;g.uBuild.value=n,g.uTime.value=a,g.uTurn.value=this.turn,g.uLow.value.lerp(this.low,h),g.uHigh.value.lerp(this.high,h),this.air.material.uniforms.uTime.value=a,this.air.material.uniforms.uSnow.value=rt(this.air.material.uniforms.uSnow.value,this.snow,2,o);const f=this.ground.material.uniforms;f.hue.value.copy(g.uLow.value).lerp(g.uHigh.value,.38),f.alpha.value=(.3+.7*this.weights.x)*nt(n,-.045,.18),f.time.value=a,this.updateStars(a,n),this.field.render(this.world,this.camera,this.count,this.gestureScale,o),this.positionOrbs(a),this.onFrame?.(e,o,s)}updateStars(e,i){const o=i>-.046&&i<1.15,a=nt(i,-.045,.03)*(1-nt(i,1.045,1.15));this.wakes.visible=o,this.wakes.material.uniforms.build.value=i,this.wakes.material.uniforms.alpha.value=a;for(const[l,c]of this.stars.entries()){const h=Z(i-l*.034,0,1),g=i*Math.PI*6.5+l*Math.PI*.4+.6,f=(2.9*(1-h)**.84+.07)*(1-nt(i,1.05,1.14)),u=nt(i,-.045,.034);c.visible=o,c.position.set(Te((l-2)*.32,Math.cos(g)*f,u),Te(-.8,-3.42+6.56*h,u),Math.sin(g)*f*u),c.scale.setScalar(.25+(1-h)*.075),c.rotation.set(c.position.z*-.017,this.orbit.x,e*.6+l*2.1);const p=c.material.uniforms;p.opacity.value=a,p.time.value=e,p.flare.value=.83,p.tint.value.set(1,.85-l*.053,.49+l*.065)}const s=nt(i,1.025,1.25);this.topper.visible=s*this.weights.x>.001,this.topper.position.set(0,3.6-(1-s)*.55,0),this.topper.scale.setScalar(.68*(.55+.45*s)),this.topper.rotation.y=this.orbit.x+Math.sin(e*.56)*.2;const n=this.topper.material.uniforms;n.time.value=e,n.opacity.value=1.65*this.weights.x*s,n.flare.value=.79}positionOrbs(e){const i=this.orbs.length,o=1-this.weights.x;if(o<.012&&this.state==="tree"){if(this.orbsVisible)for(const c of this.orbs)c.active=!1,c.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const a=this.weights.y/Math.max(o,.001),s=Math.ceil(Math.sqrt(i*1.55)),n=Math.ceil(i/s),l=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let c=0;c<i;c++){const h=this.orbs[c],g=Math.floor(c/s),f=c%s,u=Math.min(s,i-g*s),p=c*2.39996,[M,d]=qi((c+.53)/i),b=(f-(u-1)/2)*Math.min(2.12,7.1/s)+(g%2?.44:-.29)+Math.sin(e*.45+p)*.26,k=((n-1)/2-g)*Math.min(1.58,4.9/n)+Math.sin(e*.74+p)*.27+Math.cos(c*2.12)*.27,v=1.5+Math.cos(p+e*.42)*(.98-a*.65),z=ft.lerp(b,M*.91,a),S=ft.lerp(k,d*.9+.13,a);this.photoPosition.set(z*(.2+o*.8),S*o,v).multiplyScalar(this.gestureScale).project(this.camera);const O=ft.clamp(l*(.32+v/18)*Math.min(1,3.4/Math.sqrt(i)),14,48);h.x=(this.photoPosition.x*.5+.5)*this.width,h.y=(-this.photoPosition.y*.5+.5)*this.height,h.radius=O,h.depth=this.photoPosition.z,h.active=o>.62&&this.state!=="tree";const E=O/45*(.28+o*.72),Q=ft.smoothstep(o,.14,.72),j=(c%2===0?-1:1)*(3+c%3*2)*(1-a);h.button.style.transform=`translate3d(${h.x-45}px,${h.y-45}px,0) rotate(${j}deg) scale(${E})`,h.button.style.opacity=Q.toFixed(3),h.button.style.zIndex=Math.round((1-h.depth)*1e4)}}}const Hi="http://www.w3.org/2000/svg",je=/[，。！？；、：,.!?;:—…]/u,te=/\p{Script=Han}/u,Wi=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Ie=t=>Array.from(Wi.segment(t),({segment:e})=>e),Pt=document.createElement("canvas").getContext("2d"),Ge='"Great Vibes", "Zhi Mang Xing", cursive',Vi='"Great Vibes", "Zhi Mang Xing", cursive',Ni={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},Zi={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function X(t,e={},i){const o=document.createElementNS(Hi,t);for(const[a,s]of Object.entries(e))o.setAttribute(a,s);return i!==void 0&&(o.textContent=i),o}function Xi(t,e,i){Pt.font=`${i}px ${Ge}`;const o=[];for(const a of t.split(`
`)){let s="";const n=a.match(/\s+|[\p{Script=Han}]|[^\s\p{Script=Han}]+/gu)??[];for(const l of n){s&&Pt.measureText(s+l).width>e&&l.trim()&&(o.push(s.trimEnd()),s="");for(const c of Pt.measureText(l).width>e?Ie(l):[l])s&&Pt.measureText(s+c).width>e&&(o.push(s.trimEnd()),s=""),(s||c.trim())&&(s+=c)}o.push(s.trimEnd())}return o}function Yi(t,e){const i=e?.[t];if(i)return i.map(s=>s.map(([n,l],c)=>`${c?"L":"M"}${(n/1024).toFixed(3)} ${((900-l)/1024).toFixed(3)}`).join(" "));const o=t.normalize("NFD")[0],a=Zi[o]||Ni[o?.toLowerCase()];return a?a.split(" M").map((s,n)=>n?`M${s}`:s):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}const ze=t=>je.test(t)?255:te.test(t)?155:/^\s+$/u.test(t)?32:71;let Ji=0;class Ki{constructor(e){this.writing=e.querySelector(".letter-writing"),this.viewport=e.querySelector(".letter-scroll"),this.container=e.querySelector(".ink"),this.accessible=e.querySelector(".letter-text"),this.quill=e.querySelector(".ink-quill"),this.id=++Ji,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(e,i){this.content=e,this.medians=i,this.accessible.textContent=e.map(({text:o})=>o).join(`
`),this.layout(!0)}layout(e=!1){const i=this.viewport.clientWidth-3;if(!this.content||i<100)return;const o=getComputedStyle(this.writing);if(this.writingWidth=parseFloat(o.width),this.writingHeight=parseFloat(o.height),this.viewportHeight=this.viewport.clientHeight,!e&&i===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=i,this.lines=[],this.container.replaceChildren(),this.current=null;const a=X("svg",{width:i,"aria-hidden":"true"}),s=X("defs");a.append(s),this.container.append(a);let n=0,l=0;for(const{text:c,role:h}of this.content){if(!c)continue;const g=h==="title",f=te.test(c)?Math.min(48,i/6.6):Math.min(72,i/5.6),u=g?f:h==="to"?30:h==="from"?34:31,p=Math.round(u*(g?1.35:1.23));h==="from"&&(n+=14);for(const M of Xi(c,i-25,u)){if(!M){n+=p*.65,l+=225;continue}const d=`ink-${this.id}-${this.lines.length}`,b=X("mask",{id:d,x:0,y:n-5,width:i,height:p+15,maskUnits:"userSpaceOnUse"}),k=X("rect",{x:0,y:n-5,width:0,height:p+15,fill:"white"}),v=X("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});b.append(k,v),s.append(b);const z=n+u*.9,S=X("text",{x:12,y:z,"font-family":g?Vi:Ge,"font-size":u,class:`ink-${h}`,mask:`url(#${d})`,"xml:space":"preserve"},M);a.append(S);const O=[];let E=0;for(const Q of Ie(M)){const j=S.getNumberOfChars(),U=S.getStartPositionOfChar(Math.min(E,j-1))?.x??12,Mt=S.getEndPositionOfChar(Math.min(E+Q.length-1,j-1))?.x??U+u*.55;O.push({glyph:Q,offset:E,start:U,end:Mt,from:l,duration:ze(Q)}),l+=ze(Q),E+=Q.length}this.lines.push({label:S,completed:k,animated:v,letters:O,y:n,size:u,baseline:z,height:p,end:l,visible:-1}),n+=p,l+=140}g&&(n+=7),h==="to"&&(n+=6)}a.setAttribute("height",Math.max(18,n+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=l,this.setElapsed(this.elapsed)}prepareGlyph(e,i){if(e.animated.replaceChildren(),this.current=i,this.paths=[],this.length=0,!i.glyph.trim())return;const o=te.test(i.glyph),a=Math.max(3,i.end-i.start),s=i.start-(o?0:e.size*.1),n=a+(o?0:e.size*.24),l=e.baseline-e.size*(o?.88:.74),c=e.size*(o?1:.8);this.strokeBox={x:s,top:l,width:n,height:c};let h=Yi(i.glyph,this.medians);je.test(i.glyph)&&(h=["M.27 .71Q.68 .68 .64 .94"]);for(const g of h){const f=X("path",{d:g,transform:`translate(${s} ${l}) scale(${n} ${c})`,"stroke-width":o?.22:.31,visibility:"hidden"});e.animated.append(f);const u=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${u} ${u+.02}`),this.paths.push({path:f,length:u}),this.length+=u}}setElapsed(e){this.elapsed=e;let i;for(const p of this.lines){if(e>=p.end){p.visible!==p.letters.length&&(p.completed.setAttribute("width",this.width),p.animated.replaceChildren(),p.visible=p.letters.length);continue}const M=p.letters.findIndex(k=>e<k.from+k.duration),d=p.letters[M];if(!d)continue;const b=e>=d.from?M:-1;b!==p.visible&&(p.completed.setAttribute("width",b>0?d.start+p.size*.035:0),p.animated.replaceChildren(),p.visible=b),b>=0&&!i&&(i={line:p,letter:d})}if(!i)return;const{line:o,letter:a}=i;this.current!==a&&this.prepareGlyph(o,a);let s=this.length*Math.min(1,(e-a.from)/a.duration*1.08),n;for(const{path:p,length:M}of this.paths)p.setAttribute("visibility",s>.001?"visible":"hidden"),p.setAttribute("stroke-dashoffset",Math.max(0,M-s)),s>0&&(n={path:p,distance:Math.min(M,s)}),s-=M;if(!n)return;const l=n.path.getPointAtLength(n.distance),{x:c,top:h,width:g,height:f}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:c+l.x*g,y:h+l.y*f};const u=Math.min(this.maxScroll,Math.ceil(o.y+o.height-this.viewportHeight+10));u>this.scrollTop&&(this.scrollTop=u,this.viewport.scrollTop=u),this.placeQuill()}placeQuill(){const e=this.tip.x-this.writingWidth,i=this.tip.y-this.scrollTop-this.writingHeight;this.quill.style.transform=`translate3d(calc(${e}px - var(--quill-offset)), calc(${i}px - var(--quill-drop)), 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing"),this.quill.style.removeProperty("transform")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}}async function ts(t){const{medians:e}=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).json();return e}function Es(t,e){return Object.fromEntries([...new Set(e.join(""))].filter(i=>Object.hasOwn(t,i)).map(i=>[i,t[i]]))}const es={sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function P(t){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${es[t]}</svg>`}const is=`
  <svg class="scroll-holly" viewBox="0 0 82 63" aria-hidden="true">
    <defs>
      <linearGradient id="holly-leaf" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#718253"/><stop offset=".44" stop-color="#34573c"/><stop offset="1" stop-color="#153629"/>
      </linearGradient>
      <radialGradient id="holly-berry" cx=".33" cy=".26" r=".72">
        <stop stop-color="#f29572"/><stop offset=".4" stop-color="#ba4944"/><stop offset="1" stop-color="#641d2d"/>
      </radialGradient>
    </defs>
    <g fill="url(#holly-leaf)" stroke="#294532" stroke-width=".7" stroke-linejoin="round">
      <path d="M31 34C21 29 18 24 15 18Q14 12 4 9Q11 8 9 2Q17 7 21 4Q21 10 29 9Q27 16 35 16Q31 22 36 23Q33 30 31 34Z"/>
      <path d="M35 33Q41 24 47 19Q50 19 50 11Q55 14 59 5Q62 11 75 8Q71 13 74 19Q64 17 65 26Q57 24 54 31Q48 28 35 37Z"/>
      <path d="M29 38Q23 43 19 49Q17 50 16 57Q11 53 5 60Q8 53 4 49Q12 48 10 41Q18 43 18 36Q24 40 33 35Z"/>
    </g>
    <path d="M11 7Q25 15 34 38M35 37Q48 20 70 12M33 35Q17 44 9 55" fill="none" stroke="#c1b981" stroke-width=".85" opacity=".72"/>
    <g fill="url(#holly-berry)" stroke="#742a31" stroke-width=".6">
      <circle cx="33" cy="34" r="6.8"/><circle cx="43" cy="39" r="6.2"/><circle cx="33" cy="45" r="6.3"/>
    </g>
    <g fill="#fff7e4" opacity=".85"><path d="M14 8q4-2 7 1l3 3q-5 0-10-4ZM58 10q5-1 9 .5l-4 2q-2-2-5-2.5Z"/><circle cx="29" cy="27" r="1.2"/><circle cx="53" cy="19" r=".9"/></g>
  </svg>`,ss=`
  <svg viewBox="-11 -101 64 107" aria-hidden="true">
    <defs>
      <linearGradient id="quill-feather" x1="0" y1="0" x2="1" y2=".68" gradientUnits="objectBoundingBox">
        <stop stop-color="#9c7047"/><stop offset=".26" stop-color="#e0ba7a"/><stop offset=".57" stop-color="#fff2cd"/><stop offset=".79" stop-color="#e7c489"/><stop offset="1" stop-color="#a4784b"/>
      </linearGradient>
      <linearGradient id="quill-nib">
        <stop stop-color="#513828"/><stop offset=".48" stop-color="#d9b17b"/><stop offset="1" stop-color="#815532"/>
      </linearGradient>
    </defs>
    <path d="M7-17C3-32 2-43 7-56l1 7 3-16 1 5c5-15 16-28 33-37-1 9-5 19-10 26l-7 5 5-1-8 12-8 5 6-1C19-41 14-30 7-17Z" fill="url(#quill-feather)" stroke="#705134" stroke-width=".85" stroke-linejoin="round"/>
    <path d="M43-94C26-77 18-59 7-17" fill="none" stroke="#826040" stroke-width="1.35" stroke-linecap="round"/>
    <path d="M11-30q4-7 9-10m-7 2q-5-8-6-15m8 8q6-7 12-12m-10 4q-4-6-3-13m7 4q5-5 12-8m-9 1q-3-7-1-12m6 4 8-5m-5 0q0-5 2-8" fill="none" stroke="#a78558" stroke-width=".8" opacity=".82"/>
    <path d="M9-31C17-62 25-77 39-90" fill="none" stroke="#fff7db" stroke-width=".8" opacity=".8"/>
    <path d="M8-23 4-12 0 0l9-10 3-13Z" fill="url(#quill-nib)" stroke="#5c402c" stroke-width=".7" stroke-linejoin="round"/>
    <path d="m8-12-8 12" stroke="#3b2a25" stroke-width=".75"/>
    <path d="m7-20 4 1m-5 2 4 1" stroke="#f5d398" stroke-width="1.2"/>
  </svg>`,os=`
  <svg class="ink-bottle" viewBox="-24 -8 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="ink-glass" x1="0" y1="0" x2="1" y2=".22" gradientUnits="objectBoundingBox">
        <stop stop-color="#12241f"/><stop offset=".25" stop-color="#50816d"/><stop offset=".44" stop-color="#325c4d"/><stop offset=".78" stop-color="#19392e"/><stop offset="1" stop-color="#10251f"/>
      </linearGradient>
      <linearGradient id="ink-brass" x2="0" y2="1">
        <stop stop-color="#f5d798"/><stop offset=".54" stop-color="#aa7a42"/><stop offset="1" stop-color="#6e462b"/>
      </linearGradient>
    </defs>
    <ellipse cy="36" rx="21" ry="3.5" fill="#150e16" opacity=".55"/>
    <path d="M-7-1H7v9l12 7 2 14-5 6h-32l-5-6 2-14 12-7Z" fill="url(#ink-glass)" stroke="#1d3429" stroke-width="1.1"/>
    <path d="m-7 9-10 7-1 12 3 4h29l3-4-1-12L7 9" fill="none" stroke="#a5bb8f" stroke-opacity=".52" stroke-width=".75"/>
    <path d="M-8 0h16v7q-8 3-16 0Z" fill="url(#ink-brass)"/>
    <path d="M-8 0Q-10-5 0-5T8 0Q0 2-8 0Z" fill="#d7b273"/>
    <path d="M-5-1q5-5 10 0Q0 2-5-1Z" fill="#262324"/>
    <path d="m0 16 8 7-8 7-8-7Z" fill="#172d28" stroke="#c09e69" stroke-width=".85"/>
    <path d="m0 19 1.3 2.7L4 23l-2.7 1.3L0 27l-1.3-2.7L-4 23l2.7-1.3Z" fill="#d6b77e"/>
    <path d="m-13 17-2 10m27-10 2 10" stroke="#b6ceb2" stroke-opacity=".57" stroke-width="1.15" stroke-linecap="round"/>
  </svg>`,He={star:["Star","经典星星","sparkle"],heart:["Heart topper","爱心树顶","heart"],snowflake:["Snowflake","雪花","snow"],custom:["My shape","自定义形状","image"]};function Xt(t){return t.map(e=>`<option value="${e}" data-text="${e}"></option>`).join("")}function q(t,e,i=t){return`<button class="round-action" type="button" id="${t}" data-label="${i}">${P(e)}</button>`}function Ae(t){return`<div class="scroll-roller scroll-roller-${t}" aria-hidden="true"><i></i><i></i></div>`}function as(t){return`
    <div class="gift-backdrop" aria-hidden="true"></div>
    <header class="gift-header">
      <div class="brand">${P("sparkle")}<span>Everlight</span></div>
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
          ${q("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${P("sparkle")}
              <select id="gift-palette" data-label="color">${Xt([...Object.keys(yt),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${P("moon")}
              <select id="gift-background" data-label="background">${Xt([...Object.keys(oe),"custom"])}</select>
            </label>
            <label data-label="music">${P("volume")}
              <select id="gift-track" data-label="music">${Xt([...Object.keys(se),"custom"])}</select>
            </label>
            <label data-label="topper">${P("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(He).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>
          <div class="dock-actions">
            ${q("dock-toggle","sliders","settings")}
            ${q("play-audio","play","play")}
            ${q("gesture-toggle","hand","camera")}
            ${q("shape-heart","heart","heart")}
            ${q("shape-burst","burst","burst")}
            ${q("view-reset","refresh","reset")}
            ${q("replay-show","replay","replay")}
          </div>
          <div class="mouse-instructions" data-text="hints"></div>
          <span id="input-status" role="status" hidden></span>
        </div>
      </section>
      <aside class="letter-slot">
        <article class="letter-paper" id="letter-paper" aria-labelledby="letter-heading">
          <div class="scroll-unroll" aria-hidden="true">
            <div class="scroll-reveal">
              <div class="scroll-sheet">
                ${is}
                <div class="scroll-frost"><i></i><i></i><i></i><i></i><i></i><i></i></div>
              </div>
            </div>
            ${Ae("bottom")}
          </div>
          ${Ae("top")}
          <div class="letter-content">
            <div class="paper-rule" aria-hidden="true">${P("sparkle")}</div>
            <div class="paper-edition" id="letter-heading" data-text="edition"></div>
            <div class="letter-writing">
              <div class="letter-scroll" id="letter-scroll" tabindex="0" aria-label="Letter">
                <div class="ink" aria-hidden="true"></div>
              </div>
              <div class="ink-quill" aria-hidden="true">${ss}</div>
              ${os}
            </div>
            <div class="letter-text sr-only"></div>
            <footer class="paper-footer" aria-hidden="true">
              <span class="wax-seal">${P("sparkle")}</span>
            </footer>
          </div>
        </article>
      </aside>
    </main>
    <div class="show-credit" id="show-credit" hidden aria-live="off">
      <div class="credit-ornament" aria-hidden="true">${P("sparkle")}</div>
      <p class="credit-brand">Everlight</p>
      <p class="credit-name" data-text="credit"></p>
      <div class="credit-lights" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    </div>
    <dialog id="gesture-dialog" class="gift-dialog">
      <h2 data-text="cameraTitle"></h2>
      <p data-text="cameraNote"></p><p data-text="cameraPoses"></p>
      <div class="dialog-actions">
        <button data-text="close" type="button" data-close="gesture-dialog"></button>
        <button data-text="enable" id="start-camera" type="button"></button>
      </div>
    </dialog>
    <dialog id="memory-dialog" class="memory-dialog" aria-label="Photo">
      <figure><img id="memory-image" alt="" /></figure>
      <div class="memory-controls">
        ${q("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${q("memory-next","right","next")}
        ${q("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function rs(t,e,i,o={}){const a=!!o.creator;t.classList.add("everlight"),t.dataset.view=a?"studio":"gift",t.dataset.phase=a?"complete":"credit",t.innerHTML=as(a);const s=r=>t.querySelector(`#${r}`),n=s("gift-stage"),l=t.querySelector(".gift-backdrop"),c=new Ki(s("letter-paper")),h=s("memory-dialog"),g=s("gesture-dialog"),f=s("gift-orbs"),u=s("gift-audio"),p=s("dock-settings"),M=matchMedia("(prefers-reduced-motion: reduce)").matches;let d=mt(e),b={...o.custom},k=o.medians,v,z,S,O,E="tree",Q=[],j=-1,U=null,Mt=0,pe=0,fe=0,ge;const B=r=>r==="topper"?d.language==="zh"?"树顶装饰":"Tree topper":gt(d.language,r);function me(){document.documentElement.lang=d.language==="zh"?"zh-CN":"en",t.querySelectorAll("[data-text]").forEach(r=>{r.textContent=B(r.dataset.text)}),t.querySelectorAll("[data-label]").forEach(r=>{r.setAttribute("aria-label",B(r.dataset.label)),r.tagName!=="LABEL"&&(r.title=B(r.dataset.label))});for(const r of s("gift-topper").options)r.textContent=He[r.value][d.language==="zh"?1:0];_t(),a||(document.title=d.language==="zh"?"Everlight · 圣诞来信":"Everlight · A Christmas letter")}function kt(){c.update(xi(d),k),S===void 0?c.finish():O!=="writing"&&c.start()}async function qt(r){const m=++Mt,w=await(r==="custom"?b.background:i.url(oe[r]));m===Mt&&(t.dataset.background=r,w&&l.style.setProperty("--scenery",`url("${w}")`),v?.setBackground(r))}async function Ft(r,m=!1){const w=++fe,x=await(r==="custom"?b.music:i.url(se[r]));if(!(w!==fe||!x)&&(u.getAttribute("src")!==x&&(u.src=x),m))try{await u.play()}catch(A){(!o.autoplay||A.name!=="NotAllowedError")&&tt("muteError")}}function tt(r){const m=s("input-status");m.textContent=r?B(r):"",m.hidden=!r}function _t(){const r=s("play-audio"),m=u.paused?"play":"pause";r.innerHTML=P(m),r.dataset.label=m,r.setAttribute("aria-label",B(m)),r.title=B(m)}function Ot(){s("gift-palette").value=d.palette,s("gift-low").value=d.colors[0],s("gift-high").value=d.colors[1],s("gift-colors").hidden=d.palette!=="custom";for(const[r,m,w]of[["gift-background","background",d.background],["gift-track","music",d.track],["gift-topper","shape",d.topper]]){const x=s(r);x.querySelector('option[value="custom"]').hidden=m==="shape"?!d.shape.length&&!b.shape?.length:!b[m],x.value=w}}let ve=d.shape;const St=()=>b.shape?.length?b.shape:ve;function ut(r){d=mt({...d,...r,shape:St()}),Ot(),o.onSettings?.(d)}function Qt(r){E=r,t.dataset.shape=r,v?.setState(r),f.inert=r==="tree",s("shape-heart").setAttribute("aria-pressed",String(r==="heart")),s("shape-burst").setAttribute("aria-pressed",String(r==="cloud"));const m=r==="cloud"?"gather":"burst";s("shape-burst").dataset.label=m,s("shape-burst").setAttribute("aria-label",B(m)),s("shape-burst").title=B(m),Lt(null)}function Lt(r){U!==r&&(U?.classList.remove("targeted"),U=r,U?.classList.add("targeted"))}const Ut=new Oe(Lt),Dt=new Pi({onPose(r){if(!g.open){if(h.open){r==="fist"&&h.close();return}r==="palm"&&E==="cloud"&&U?Et(Number(U.dataset.index)):r==="palm"?V("cloud"):r==="fist"?V("tree"):r==="peace"&&V("heart")}},onOrbit(r,m){v?.orbitBy(r,m)},onScale(r){v?.scaleBy(r)},onLost(){Ut.reset(),Lt(null)}});function ti(r){if(r==="ready"){t.dataset.camera="ready",s("gesture-status").textContent=B("ready");return}et(),tt("cameraError")}function et(){z?.stop(),z=void 0,t.dataset.camera="off",s("gesture-preview").hidden=!0,s("gesture-toggle").setAttribute("aria-pressed","false"),s("gesture-cursor").hidden=!0,Dt.lose()}function ei(){et(),tt(),s("gesture-preview").hidden=!1,s("gesture-status").textContent=B("starting"),s("gesture-toggle").setAttribute("aria-pressed","true"),t.dataset.camera="starting",z=new ki(s("gesture-video"),async()=>{if(!i.offline)return{worker:await i.url(bi)};const[r,m,w]=await Promise.all([i.url(It.worker),i.blob(It.wasm).then(x=>x.arrayBuffer()),i.blob(It.model).then(x=>x.arrayBuffer())]);return{worker:r,settings:{wasm:m,model:w},transfer:[m,w]}},ti,(r,m)=>Dt.receive(r,m,E==="cloud",h.open)),z.start()}function ii(r,m){if(!z||!v)return;const w=Dt.frame(r,m),x=s("gesture-cursor");if(x.hidden=!w||E!=="cloud"||h.open,x.hidden){Ut.reset();return}const A=w.x*v.width,at=w.y*v.height;x.style.transform=`translate(${A}px, ${at}px)`;const D=v.findOrb(A,at);Ut.update(D??null,r)}function it(r){O!==r&&(O=r,t.dataset.phase=r,s("show-credit").hidden=r!=="credit"&&r!=="dissolve",s("skip-show").hidden=r==="complete",r==="complete"&&(c.finish(),s("letter-scroll").scrollTop=0))}function Rt(){if(tt(),Qt("tree"),M){pt();return}S=performance.now(),v?.replay(S),c.start(),it("credit")}function pt(){S=void 0,v?.skip(),it("complete")}function be(r){const m=Math.min(.05,(r-(ge??r))/1e3);if(ge=r,S!==void 0&&!document.hidden){const w=r-S;w<Tt-200?it("credit"):w<Tt+100?it("dissolve"):w<Zt?it("climb"):w<Zt+(c.total??2e3)?(it("writing"),c.setElapsed(w-Zt)):pt()}ii(r,m),requestAnimationFrame(be)}function V(r){S!==void 0&&pt(),Qt(r)}function Et(r){if(!Q[r])return;j=r;const m=s("memory-image");m.src=Q[r],m.alt=`${B("photo")} ${r+1}`,s("memory-counter").value=`${r+1} / ${Q.length}`,s("memory-previous").hidden=s("memory-next").hidden=Q.length<2,h.open||h.showModal()}async function ye(r){const m=++pe,w=(await Promise.all(r.map(A=>typeof A=="object"?A.url:i.url(A)))).filter(Boolean);if(m!==pe)return;Q=w;const x=Q.map((A,at)=>{const D=document.createElement("button");D.type="button",D.className="memory-orb",D.dataset.index=at,D.setAttribute("aria-label",`${B("photo")} ${at+1}`);const jt=new Image;return jt.src=A,jt.alt="",D.append(jt),D.addEventListener("click",()=>Et(at)),D});f.replaceChildren(...x),v?.setOrbs(x)}function si(r,m,w={}){const x=d,A=b;b={...b,...w},d=mt(r),d.shape.length&&(ve=d.shape),x.language!==d.language&&me(),(x.topper!==d.topper||d.topper==="custom"&&A.shape!==b.shape)&&v?.setTopper(d.topper,St()),v?.setColors(d.colors),Ot(),kt(),(x.background!==d.background||A.background!==b.background)&&qt(d.background),(x.track!==d.track||A.music!==b.music)&&u.hasAttribute("src")&&Ft(d.track,!u.paused),m&&ye(m)}s("gift-palette").addEventListener("change",r=>{const m=r.target.value,w=yt[m]??d.colors;ut({palette:m,colors:w}),v?.setColors(w)});for(const r of["gift-low","gift-high"])s(r).addEventListener("input",()=>{const m=[s("gift-low").value,s("gift-high").value];ut({colors:m,palette:"custom"}),v?.setColors(m)});s("gift-background").addEventListener("change",r=>{ut({background:r.target.value}),qt(d.background)}),s("gift-track").addEventListener("change",r=>{ut({track:r.target.value}),Ft(d.track,!u.paused)}),s("gift-topper").addEventListener("change",r=>{ut({topper:r.target.value}),v?.setTopper(d.topper,St())}),s("dock-toggle").setAttribute("aria-expanded","false"),s("dock-toggle").setAttribute("aria-controls","dock-settings"),s("dock-toggle").addEventListener("click",()=>{p.hidden=!p.hidden,s("dock-toggle").setAttribute("aria-expanded",String(!p.hidden))}),s("play-audio").addEventListener("click",()=>{tt(),u.paused?Ft(d.track,!0):u.pause()}),u.addEventListener("play",_t),u.addEventListener("pause",_t),u.addEventListener("error",()=>tt("muteError")),s("skip-show").addEventListener("click",pt),s("replay-show").addEventListener("click",Rt),s("shape-heart").addEventListener("click",()=>V(E==="heart"?"tree":"heart")),s("shape-burst").addEventListener("click",()=>V(E==="cloud"?"tree":"cloud")),s("view-reset").addEventListener("click",()=>v?.resetView()),s("gesture-toggle").addEventListener("click",()=>z?et():g.showModal()),s("start-camera").addEventListener("click",()=>{g.close(),ei()}),s("stop-camera").addEventListener("click",et),t.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>g.close()),s("memory-close").addEventListener("click",()=>h.close()),s("memory-previous").addEventListener("click",()=>Et((j+Q.length-1)%Q.length)),s("memory-next").addEventListener("click",()=>Et((j+1)%Q.length)),h.addEventListener("click",r=>{r.target===h&&h.close()}),h.addEventListener("keydown",r=>{r.key==="ArrowLeft"&&s("memory-previous").click(),r.key==="ArrowRight"&&s("memory-next").click()}),h.addEventListener("close",()=>Lt(null));let st;const ot=s("gift-world");ot.addEventListener("pointerdown",r=>{z||r.button!==0||(ot.setPointerCapture(r.pointerId),st=[r.clientX,r.clientY])}),ot.addEventListener("pointermove",r=>{!v||z||(st?(v.orbitBy((r.clientX-st[0])/n.clientWidth,(r.clientY-st[1])/n.clientHeight),st=[r.clientX,r.clientY]):v.pointer=(r.offsetX/n.clientWidth-.5)*2)});for(const r of["pointerup","pointercancel","lostpointercapture"])ot.addEventListener(r,()=>{st=void 0});n.addEventListener("wheel",r=>{!v||r.ctrlKey||r.target.closest(".gift-dock")||(r.preventDefault(),v.zoomBy(r.deltaY*(r.deltaMode?18:1)))},{passive:!1}),n.addEventListener("dblclick",r=>{!z&&!r.target.closest("button, .gift-dock")&&V(E==="cloud"?"tree":"cloud")}),ot.addEventListener("contextmenu",r=>{z||(r.preventDefault(),V(E==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",et);function we(r){t.dataset.view=r?"preview":"studio",s("leave-preview").hidden=!r,r?Rt():(pt(),et(),Qt("tree"),u.pause())}s("leave-preview")?.addEventListener("click",()=>we(!1)),me(),Ot(),kt(),Qt("tree"),qt(d.background),ye(d.photos),a||Rt();const oi=yi(i).then(()=>kt());return requestAnimationFrame(be),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{v=new Gi(n,ot,o.performance),v.setTopper(d.topper,St()),v.setColors(d.colors,!0),v.setBackground(d.background),v.setState(E),v.setOrbs([...f.children]),S!==void 0&&v.replay(S),o.profile&&o.profile(v)}catch(r){console.warn(r),s("stage-error").hidden=!1}})),{preview:we,setData:si,setMedians(r){k=r,kt()},fontsReady:oi,get data(){return d}}}const ns="everlight-card",We="photos",wt="media";let Yt;function ls(){return Yt??=new Promise((t,e)=>{const i=indexedDB.open(ns,2);i.onupgradeneeded=o=>{o.oldVersion<1&&i.result.createObjectStore(We,{keyPath:"id"}),o.oldVersion<2&&i.result.createObjectStore(wt)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}).catch(t=>{throw Yt=null,t}),Yt}async function W(t,e,i=We){const o=await ls();return new Promise((a,s)=>{const n=o.transaction(i,t),l=e(n.objectStore(i));n.oncomplete=()=>a(l?.result),n.onabort=()=>s(n.error)})}function cs(){return W("readonly",t=>t.getAll())}function hs(t){return W("readwrite",e=>t.forEach(i=>e.put(i)))}function ds(t){return W("readwrite",e=>e.delete(t))}function us(){return W("readwrite",t=>t.clear())}function ps(){return W("readonly",t=>t.get("background"),wt)}function fs(t){return W("readwrite",e=>e.put(t,"background"),wt)}function gs(){return W("readonly",t=>t.get("music"),wt)}function ms(t){return W("readwrite",e=>e.put(t,"music"),wt)}async function Ve(t,e){if(t.type&&!t.type.startsWith("image/"))throw new Error("Not an image");const i=await createImageBitmap(t),o=Math.min(1,e/Math.max(i.width,i.height)),a=document.createElement("canvas");a.width=Math.max(1,Math.round(i.width*o)),a.height=Math.max(1,Math.round(i.height*o)),a.getContext("2d").drawImage(i,0,0,a.width,a.height),i.close();const s=await new Promise(n=>a.toBlob(n,"image/webp",.87));if(!s)throw new Error("Photo encoding failed");return s}async function vs(t,e){const i=await Ve(t,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),a=>a.toString(16)).join("-"),name:t.name,order:e,blob:i}}const bs=document.getElementById("app"),Ne="everlight-letter",ys=new URL("/everlight/",document.baseURI),re={url:t=>new URL(t,ys).href,async blob(t){const e=await fetch(this.url(t));if(!e.ok)throw new Error(`Could not load ${t}.`);return e.blob()}},ws={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift folder","导出礼物文件夹"],working:["Packing your gift…","正在打包礼物…"],done:["ZIP downloaded. Extract it before opening your gift.","ZIP 已下载。请先解压，再打开礼物。"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"]};function xs(){try{return JSON.parse(localStorage.getItem(Ne))??{}}catch{return{}}}let I=xs(),F=I.language==="zh"?"zh":"en",L=mt({...I,colors:I.colors??yt.rose,background:I.background||"night"}),G=[],C={shape:L.shape},ne=!1,$=!1,_=!1,T="",Ze,Jt;const bt=t=>ws[t]?.[F==="zh"?1:0]??"",Bt=rs(bs,L,re,{creator:!0,onSettings(t){L=t,he(),Xe()},...Ms()});function Ms(){const t=new URLSearchParams(location.search);return t.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:t.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:t.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:i=>{window.__everlightScene=i}}}const $e=(t,e,i)=>`<label class="studio-field" for="${t}"><span data-studio="${e}"></span>${i}</label>`,Kt=(t,e,i=t)=>`<button class="studio-quiet" type="button" id="${t}">${P(e)}<span data-studio="${i}"></span></button>`,le=document.getElementById("studio-slot");le.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${$e("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${$e("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([t,e])=>`<button type="button" class="studio-quiet" data-topper="${t}">
            ${P(e)}<span data-studio="${t}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${Kt("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${Kt("add-background","moon","background")}
        ${Kt("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    <div class="studio-actions">
      <button type="button" class="studio-quiet" id="studio-preview">${P("play")}<span data-studio="preview"></span></button>
      <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${P("arrow")}</button>
    </div>
    <p class="studio-status" id="studio-status" role="status" hidden></p>
    <p class="studio-privacy">${P("lock")}<span data-studio="privacy"></span></p>
  </form>`;const y=t=>document.getElementById(t);for(const[t,e]of[["recipient","to"],["message","message"],["signature","signature"]])y(t).value=typeof I[e]=="string"?I[e]:"";let xt=$t.templates.find(({id:t,[F]:e})=>t===I.template&&e===y("message").value)?.id;function ce(){return mt({...L,language:F,to:y("recipient").value,message:y("message").value,signature:y("signature").value,shape:C.shape})}function Xe(){try{const t=ce();localStorage.setItem(Ne,JSON.stringify({language:F,to:y("recipient").value,message:y("message").value,signature:y("signature").value,template:xt,topper:t.topper,shape:t.shape,colors:t.colors,palette:t.palette,background:t.background,track:t.track}))}catch{}}function H(){y("export-gift").disabled=!ne||$||_,y("studio-preview").disabled=$||_,y("studio-status").hidden=!T&&!_,y("studio-status").textContent=bt(_?"working":T),y("add-background").classList.toggle("attached",!!C.backgroundBlob),y("add-music").classList.toggle("attached",!!C.musicBlob)}function he(){le.querySelectorAll("[data-topper]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.topper===L.topper))})}function Ye(){le.querySelectorAll("[data-studio]").forEach(e=>{e.textContent=bt(e.dataset.studio)});const t=y("blessing-template");t.setAttribute("aria-label",bt("template")),t.replaceChildren(new Option(bt("template"),""),...$t.templates.map(e=>new Option(e.label[F],e.id))),t.value=xt||"",y("studio-language").textContent=F==="zh"?"English":"中文",document.title=F==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",H(),he()}function ht(t=!1){L=ce(),Xe(),Bt.setData(L,t?G:void 0,{background:C.background,music:C.music,shape:C.shape}),he()}function ks(){const t=y("studio-photos"),e=G.map((i,o)=>{const a=document.createElement("div"),s=new Image;s.src=i.url,s.alt="";const n=document.createElement("button");return n.type="button",n.dataset.removePhoto=i.id,n.innerHTML=P("close"),n.setAttribute("aria-label",`${bt("remove")} ${o+1}`),a.append(s,n),a});t.replaceChildren(...e),y("clear-photos").hidden=!G.length}function de(){return Jt??=re.blob(vi).then(ts).then(t=>(Ze=t,Bt.setMedians(t),t)).catch(t=>{throw Jt=void 0,t}),Jt}function zt(t,e){C[t]&&URL.revokeObjectURL(C[t]),C[t]=e?URL.createObjectURL(e):void 0,C[`${t}Blob`]=e}function dt(){ht(!0),ks(),H()}const ue=Promise.allSettled([cs(),ps(),gs()]).then(([t,e,i])=>{if(t.status==="fulfilled"?G=t.value.sort((o,a)=>o.order-a.order).map(o=>({...o,url:URL.createObjectURL(o.blob)})):T="storage",e.status==="fulfilled"&&e.value){if(zt("background",e.value),L.background==="night"&&!I.background)try{localStorage.getItem("everlight-background")==="custom"&&(L.background="custom")}catch{}}else L.background==="custom"&&(L.background="night");i.status==="fulfilled"&&i.value?.blob?(zt("music",i.value.blob),C.musicExtension=i.value.extension):L.track==="custom"&&(L.track="track1"),ne=!0,dt()});async function Je(t){if(!(!t.length||$||_)){$=!0,T="",H();try{await ue;const e=[];for(const[i,o]of Array.from(t).entries())try{e.push(await vs(o,Date.now()+i))}catch{T="badImage"}try{await hs(e)}catch{T="storage"}G.push(...e.map(i=>({...i,url:URL.createObjectURL(i.blob)})))}finally{$=!1,dt()}}}async function Ke(t){if(!($||_)){$=!0,H();try{await ue,t?await ds(t):await us(),G=G.filter(e=>t&&e.id!==t?!0:(URL.revokeObjectURL(e.url),!1))}catch{T="storage"}finally{$=!1,dt()}}}for(const t of["recipient","message","signature"])y(t).addEventListener("input",()=>{t==="message"&&(xt=void 0,y("blessing-template").value=""),ht()});y("studio-language").addEventListener("click",()=>{F=F==="en"?"zh":"en";const t=$t.templates.find(({id:e})=>e===xt);t&&(y("message").value=t[F]),Ye(),dt()});y("blessing-template").addEventListener("change",t=>{const e=$t.templates.find(({id:i})=>i===t.target.value);e&&(xt=e.id,y("message").value=e[F],ht())});y("studio-toppers").addEventListener("click",t=>{const e=t.target.closest("[data-topper]")?.dataset.topper;e&&(e==="custom"?y("shape-file").click():(L.topper=e,ht()))});y("shape-file").addEventListener("change",async t=>{const[e]=t.target.files;if(t.target.value="",!!e){$=!0,H();try{C.shape=await Di(e),L.topper="custom",T=""}catch{T="badShape"}finally{$=!1,dt()}}});y("add-photos").addEventListener("click",()=>y("photo-input").click());y("photo-input").addEventListener("change",t=>{Je(Array.from(t.target.files)),t.target.value=""});y("add-photos").addEventListener("dragover",t=>t.preventDefault());y("add-photos").addEventListener("drop",t=>{t.preventDefault(),Je(t.dataTransfer.files)});y("studio-photos").addEventListener("click",t=>{const e=t.target.closest("[data-remove-photo]");e&&Ke(e.dataset.removePhoto)});y("clear-photos").addEventListener("click",()=>Ke());for(const t of["background","music"])y(`add-${t}`).addEventListener("click",()=>y(`custom-${t}`).click()),y(`custom-${t}`).addEventListener("change",async e=>{const[i]=e.target.files;if(e.target.value="",!(!i||$||_)){$=!0,H(),T="";try{if(await ue,t==="background"){const o=await Ve(i,1920);zt(t,o),L.background="custom",await fs(o).catch(()=>{T="storage"})}else{const{audioExtension:o}=await _e(async()=>{const{audioExtension:s}=await import("./export-folder-DaPn9ipA.js");return{audioExtension:s}},__vite__mapDeps([0,1,2])),a=o(i);if(!a)throw new Error("Unsupported audio");zt(t,i),C.musicExtension=a,L.track="custom",await ms({blob:i,extension:a}).catch(()=>{T="storage"})}}catch{T=t==="music"?"badAudio":"badImage"}finally{$=!1,dt()}}});y("studio-preview").addEventListener("click",()=>{ht(),de().catch(()=>{}),Bt.preview(!0)});y("studio-form").addEventListener("submit",async t=>{if(t.preventDefault(),!($||_||!ne)){T="",_=!0,H();try{const e=ce(),i=[...G],o={background:e.background==="custom"?C.backgroundBlob:void 0,music:e.track==="custom"?C.musicBlob:void 0,musicExtension:C.musicExtension},[{exportFolder:a},s]=await Promise.all([_e(()=>import("./export-folder-DaPn9ipA.js"),__vite__mapDeps([0,1,2])),de()]);await a(e,i,o,s,re),T="done"}catch(e){console.error(e),T="exportError"}finally{_=!1,H()}}});Ye();ht();Ze||de().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&Bt.preview(!0);export{Ls as a,oe as b,wi as c,mi as f,mt as g,xi as l,Es as s,se as t,It as v};
