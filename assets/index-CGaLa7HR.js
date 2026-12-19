import{W as gt}from"./three-renderer-DwliO4-j.js";import{V as P,au as pe,bE as me,cg as We,i as Ne,av as j,ch as ft,P as vt,ci as bt,C as yt,cj as wt,ck as E,cl as xt,cm as Be,m as ne,cn as zt,c6 as Mt,aJ as Ue,D as kt,co as Ct}from"./three-core-CgGuWciI.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=a(i);fetch(i.href,s)}})();const se=6e4,Ge=24e3,Le=Math.PI*2,Oe=-3.65,Lt=8;function _e(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function St(e){const t=e*Lt%1;return 2.72*Math.pow(1-e,.89)*(.8+.2*(1-t)**2)}function Et(e){const t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}const Z=Array.from({length:257},(e,t)=>Et(t/256*Le)),I=[0];for(let e=1;e<Z.length;e++){const[t,a]=Z[e],[n,i]=Z[e-1];I.push(I[e-1]+Math.hypot(t-n,a-i))}function Ye(e){const t=e*I[256];let a=0,n=256;for(;n-a>1;){const s=a+n>>>1;I[s]<t?a=s:n=s}const i=(t-I[a])/(I[n]-I[a]);return Z[a].map((s,r)=>s+(Z[n][r]-s)*i)}function Pt(){const e=_e(90734),t=()=>e()*2-1,a=()=>(t()+t()+t())/3,n=new Float32Array(se*3),i=new Float32Array(n.length),s=new Float32Array(n.length),r=new Float32Array(se*4),l=(c,p,g,y,u)=>c.set([g,y,u],p*3);for(let c=0;c<se;c++){const p=e();let g=e()**1.32,y=e()*Le,u=St(g),C=Oe+g*6.8,W=1.9+e()**3*2.5,H=.24+e()*.58,N=0;if(p<.1)u=.45+e()**.58*3.3,C=Oe+Math.abs(a())*.13,g=e()*.32,H*=.51;else if(p<.26){const ie=e(),Re=ie>.84?.095:0;y=g*Le*5.7+a()*.4+Re*2+.6,u=2.63*(1-g)**.93+.13+a()*.13,C+=a()*.12+Re,W=2.4+e()*3.35,H+=ie>.84?.25:.69,N=1}else if(p<.278)u=u*(.88+.17*e())+.12,W=6+e()**1.8*15,H+=.62,N=2;else if(p<.335)u=u+.16+e()**2*.94,C+=a()*.35,H*=.8;else{const ie=.92+.08*Math.sin(y*7+g*34)+.08*Math.cos(y*11-g*22);u*=ie*(.31+.69*e()**.29),C+=a()*.15}l(n,c,Math.cos(y)*u,C,Math.sin(y)*u);const[U,ze]=Ye(e()),G=p<.26?.94+e()*.075:.13+e()**.53*.86,oe=(1.05-Math.min(1,G))**.52;l(i,c,U*G+a()*.2,ze*G+.08+a()*.18,a()*(.43+oe*2));const O=.5+3.72*e()**.65,_=y+u*1.07,mt=a()*3.4+Math.cos(_*2+O*.8)*O*.38;l(s,c,Math.cos(_)*O,mt,Math.sin(_)*O*.89+a()*.75),r.set([W,H,g,N+e()*.85],c*4)}const d=new Ne;return d.setAttribute("position",new j(n,3)),d.setAttribute("aHeart",new j(i,3)),d.setAttribute("aCloud",new j(s,3)),d.setAttribute("aDetails",new j(r,4)),d.setDrawRange(0,Ge),d}const At=`
  attribute vec3 aHeart, aCloud;
  attribute vec4 aDetails;
  uniform vec3 uWeights, uLow, uHigh;
  uniform float uTime, uDpr, uIntro, uTurn;
  varying vec3 vColor;
  varying float vLight, vRole, vTwinkle;

  void main() {
    float seed = fract(aDetails.w);
    float rise = smoothstep(aDetails.z * .29, .65 + aDetails.z * .35, uIntro);
    float spin = uTurn + (1. - rise) * (2.4 + seed * 4.);
    float c = cos(spin);
    float s = sin(spin);
    vec3 p = position * uWeights.x + aCloud * uWeights.z;
    p.xz = mat2(c, -s, s, c) * p.xz;
    p += aHeart * uWeights.y;
    float drift = uWeights.z * .26 + uWeights.y * .034;
    p += drift * vec3(sin(uTime * .44 + seed * 31.),
                       cos(uTime * .68 + seed * 24.),
                       sin(uTime * .52 + seed * 43.));
    p.xz = mix(p.xz * (.12 + seed * .8), p.xz, rise);
    p.y = mix(-3.68 + seed * .22, p.y, rise);

    vec4 view = modelViewMatrix * vec4(p, 1.);
    float depth = clamp(15.8 / -view.z, .56, 1.8);
    gl_Position = projectionMatrix * view;
    gl_PointSize = aDetails.x * depth * uDpr;

    float band = clamp(aDetails.z * .83 + seed * .54 - .11, 0., 1.);
    band = mix(band, clamp((p.y + 2.4) / 5.7 + seed * .25, 0., 1.), uWeights.y);
    vec3 gradient = mix(uLow, uHigh, band);
    vec3 ivory = mix(vec3(1., .73, .41), vec3(1., .94, .77), seed);
    vRole = floor(aDetails.w + .001);
    vColor = mix(gradient, ivory, (vRole == 1. ? .27 : .04) + seed * .14);
    vLight = aDetails.y * clamp(pow(depth, 1.8), .42, 1.35);
    vTwinkle = .80 + .20 * sin(uTime * (1.4 + seed * 2.) + seed * 146.);
  }
`,Tt=`
  varying vec3 vColor;
  varying float vLight, vRole, vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - .5;
    float r = length(uv) * 2.;
    if (r > 1.) discard;
    float edge = 1. - smoothstep(.55, 1., r);
    float soft = exp(-r * r * 4.) * edge;
    float core = exp(-r * r * 24.);
    float light = soft * .68 + core * .32;
    if (vRole > 1.5) {
      float ray = exp(-min(abs(uv.x), abs(uv.y)) * 46.) * exp(-r * 3.8);
      light = soft * .36 + core * .54 + ray * .58 * edge;
    }
    vec3 color = mix(vColor, vec3(1., .96, .90), core * .23);
    gl_FragColor = vec4(color, light * vLight * vTwinkle);
  }
`;function $t(){const e={uTime:{value:0},uDpr:{value:1},uIntro:{value:1},uTurn:{value:0},uWeights:{value:new P(1,0,0)},uLow:{value:new P(.93,.42,.49)},uHigh:{value:new P(1,.9,.65)}},t=new pe({vertexShader:At,fragmentShader:Tt,uniforms:e,blending:me,transparent:!0,depthWrite:!1}),a=new We(Pt(),t);return a.frustumCulled=!1,a}function Dt(){const e=_e(2736),t=520,a=new Float32Array(t*3),n=new Float32Array(t);for(let l=0;l<t;l++)a.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],l*3),n[l]=e()**4;const i=new Ne;i.setAttribute("position",new j(a,3)),i.setAttribute("aSize",new j(n,1));const s=new pe({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:me,vertexShader:`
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
    `}),r=new We(i,s);return r.frustumCulled=!1,r}const Ht=1.07,It={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},Me=E.damp;function Ve(e){const t=new Ct;for(let a=0;a<16;a++){const n=a*Math.PI/8,i=(a%2?.23:a%4?.59:1)*e,s=Math.sin(n)*i*.79,r=Math.cos(n)*i;a===0?t.moveTo(s,r):t.lineTo(s,r)}return t.closePath(),t}function Ft(){const e=new xt,t=new Be(Ve(.53),{depth:.09,bevelEnabled:!0,bevelSegments:2,bevelSize:.026,bevelThickness:.028});t.translate(0,0,-.045);const a=new ne(t,new zt({color:16768924,emissive:16753729,emissiveIntensity:1.18,metalness:.27,roughness:.36,transparent:!0,depthWrite:!1})),n=new ne(new Be(Ve(.42),{depth:.01,bevelEnabled:!1}),new Mt({color:16772539,transparent:!0,depthWrite:!1}));n.position.z=.075;const i=new ne(new Ue(2.9,2.9),new pe({blending:me,transparent:!0,depthWrite:!1,uniforms:{uGlow:{value:1}},vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv;
      uniform float uGlow;
      void main() {
        vec2 p = (vUv - .5) * 2.;
        float r = length(p);
        float halo = exp(-r * r * 7.) * .16 + exp(-r * r * 62.) * .61;
        float cross = exp(-min(abs(p.x), abs(p.y)) * 76.) * exp(-r * 4.) * .24;
        gl_FragColor = vec4(1., .7, .39, (halo + cross) * uGlow * (1. - smoothstep(.7, 1., r)));
      }`}));return i.position.z=-.06,e.add(i,a,n),e.position.set(0,3.51,0),{star:e,core:a,face:n,halo:i}}function Rt(){const e=new ne(new Ue(9.7,9.7),new pe({side:kt,blending:me,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new P(1,.62,.39)},uTime:{value:0},uAlpha:{value:1}},vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv;
      uniform vec3 uColor;
      uniform float uTime, uAlpha;
      void main() {
        vec2 p = vUv - .5;
        float r = length(p);
        float angle = atan(p.y, p.x);
        float ring = exp(-pow((r - .308) * 150., 2.)) * (.59 + .41 * sin(angle * 2. + uTime * .55));
        ring += exp(-pow((r - .365) * 142., 2.)) * (.37 + .27 * sin(angle * 3. - uTime * .37));
        ring += exp(-pow((r - .23) * 120., 2.)) * .22;
        float alpha = (ring * .23 + exp(-r * r * 33.) * .21) * (1. - smoothstep(.35, .5, r)) * uAlpha;
        gl_FragColor = vec4(uColor, alpha);
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-3.71,e}class Bt{constructor(t,a){this.stage=t,this.renderer=new gt({canvas:a,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new ft,this.camera=new vt(35,1,.1,75),this.particles=$t(),this.air=Dt(),this.topper=Ft(),this.ground=Rt();const n=new bt(new yt(16770221),2.4);n.position.set(3,5,10),this.world.add(this.air,this.ground,this.particles,this.topper.star,n,new wt(16765593,1.3)),this.state="tree",this.weights=this.particles.material.uniforms.uWeights.value,this.targetWeights=new P(1,0,0),this.targetLow=new P,this.targetHigh=new P,this.targetLow.copy(this.particles.material.uniforms.uLow.value),this.targetHigh.copy(this.particles.material.uniforms.uHigh.value),this.pointer=0,this.turn=0,this.zoom=1,this.cameraDistance=16.9,this.snow=1,this.introAt=-1/0,this.startedAt=performance.now(),this.lastFrame=this.startedAt,this.visible=!0,this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches,this.orbs=[],this.photoPosition=new P,this.resize(),new ResizeObserver(()=>this.resize()).observe(t),document.addEventListener("visibilitychange",()=>{this.visible=!document.hidden,this.visible&&(this.lastFrame=performance.now())}),this.renderer.setAnimationLoop(i=>this.frame(i))}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight);const t=Math.min(devicePixelRatio,1.5,Math.sqrt(165e4/(this.width*this.height)));this.renderer.setPixelRatio(t),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.particles.material.uniforms.uDpr.value=t,this.air.material.uniforms.uDpr.value=t}setState(t){this.state=t,this.targetWeights.fromArray(It[t])}setColors(t,a,n=!1){const i=(s,r)=>{const l=parseInt(s.slice(1),16);r.set((l>>16)/255,(l>>8&255)/255,(l&255)/255)};i(t,this.targetLow),i(a,this.targetHigh),n&&(this.particles.material.uniforms.uLow.value.copy(this.targetLow),this.particles.material.uniforms.uHigh.value.copy(this.targetHigh))}setCount(t){this.particles.geometry.setDrawRange(0,t)}startIntro(){this.setState("tree"),this.zoom=1,this.introAt=performance.now()}setBackground(t){this.snow=t==="snow"?1:0}zoomBy(t){this.zoom=E.clamp(this.zoom*Math.exp(t*9e-4),.69,1.67)}setOrbs(t){this.orbs=t.map(a=>({button:a,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,a){const n=this.stage.getBoundingClientRect(),i=t-n.left,s=a-n.top;let r=null;for(const l of this.orbs)!l.active||Math.hypot(i-l.x,s-l.y)>l.radius+11||(!r||l.depth<r.depth)&&(r=l);return r?.button??null}frame(t){if(!this.visible)return;const a=(t-this.startedAt)/1e3,n=Math.min((t-this.lastFrame)/1e3,.05);this.lastFrame=t;const i=this.reducedMotion?12:a,s=this.reducedMotion?1:E.clamp((t-this.introAt)/2900,0,1),r=Math.max(1,Ht/this.camera.aspect),l=Math.max(16.4,16.9*r);this.cameraDistance=Me(this.cameraDistance,this.zoom*l,5,n),this.camera.position.set(0,1.35,this.cameraDistance),this.camera.lookAt(0,-.05,0);const d=this.reducedMotion?1:1-Math.exp(-4.6*n);this.weights.lerp(this.targetWeights,d),this.turn=Me(this.turn,i*.098+this.pointer*.28,2.1,n);const c=this.particles.material.uniforms;c.uTime.value=i,c.uIntro.value=s,c.uTurn.value=this.turn,c.uLow.value.lerp(this.targetLow,d),c.uHigh.value.lerp(this.targetHigh,d),this.air.material.uniforms.uTime.value=i,this.air.material.uniforms.uSnow.value=Me(this.air.material.uniforms.uSnow.value,this.snow,2,n),this.ground.material.uniforms.uTime.value=i,this.ground.material.uniforms.uColor.value.copy(c.uLow.value).lerp(c.uHigh.value,.43),this.ground.material.uniforms.uAlpha.value=(.46+.54*this.weights.x)*(.22+.78*s);const p=this.weights.x*E.smoothstep(s,.67,1),{star:g,core:y,face:u,halo:C}=this.topper;g.visible=p>.01,g.visible&&(g.scale.setScalar(.55+p*.45),y.rotation.y=u.rotation.y=Math.sin(i*.6)*.26,y.material.opacity=u.material.opacity=p,C.material.uniforms.uGlow.value=p*(.84+Math.sin(i*2)*.16)),this.renderer.render(this.world,this.camera),this.positionOrbs(i)}positionOrbs(t){const a=this.orbs.length,n=1-this.weights.x;if(n<.012&&this.state==="tree")return;const i=this.weights.y/Math.max(n,.001),s=Math.ceil(Math.sqrt(a*1.55)),r=Math.ceil(a/s),l=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let d=0;d<a;d++){const c=this.orbs[d],p=Math.floor(d/s),g=d%s,y=Math.min(s,a-p*s),u=d*2.39996,[C,W]=Ye((d+.53)/a),H=(g-(y-1)/2)*Math.min(2.12,7.1/s)+(p%2?.44:-.29)+Math.sin(t*.45+u)*.26,N=((r-1)/2-p)*Math.min(1.58,4.9/r)+Math.sin(t*.74+u)*.27+Math.cos(d*2.12)*.27,U=1.5+Math.cos(u+t*.42)*(.98-i*.65),ze=E.lerp(H,C*.91,i),G=E.lerp(N,W*.9+.13,i);this.photoPosition.set(ze*(.2+n*.8),G*n,U).project(this.camera);const oe=E.clamp(l*(.36+U/15)*Math.min(1,3.4/Math.sqrt(a)),14,52);c.x=(this.photoPosition.x*.5+.5)*this.width,c.y=(-this.photoPosition.y*.5+.5)*this.height,c.radius=oe,c.depth=this.photoPosition.z,c.active=n>.62&&this.state!=="tree";const O=oe/45*(.28+n*.72),_=E.smoothstep(n,.14,.72);c.button.style.transform=`translate3d(${c.x-45}px,${c.y-45}px,0) scale(${O})`,c.button.style.opacity=_.toFixed(3),c.button.style.zIndex=Math.round(U*10)}}}function je(e){e?.getTracks().forEach(t=>t.stop())}class Ot{constructor(t,a,n,i){this.video=t,this.workerURL=a,this.onState=n,this.onHand=i,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){this.fail("httpsRequired");return}try{const t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}});if(this.closed){je(t);return}if(this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0].addEventListener("ended",()=>this.fail("unavailable"),{once:!0}),await this.video.play(),this.closed)return;this.worker=new Worker(this.workerURL),this.worker.addEventListener("error",()=>this.fail("initializationFailed")),this.worker.addEventListener("message",({data:a})=>{this.closed||(a.type==="ready"?(clearTimeout(this.startTimer),this.onState("ready"),this.queueFrame()):a.type==="frame"?(this.pending=!1,this.onHand(a.hand,performance.now())):a.type==="error"&&this.fail("initializationFailed"))}),this.startTimer=setTimeout(()=>this.fail("initializationFailed"),2e4),this.worker.postMessage({type:"init"})}catch(t){const a=t.name==="NotAllowedError"||t.name==="SecurityError";this.fail(a?"denied":"unavailable")}}queueFrame(){this.closed||(this.callback=this.video.requestVideoFrameCallback(t=>{this.queueFrame(),!(this.pending||t-this.lastFrame<42)&&(this.lastFrame=t,this.pending=!0,createImageBitmap(this.video).then(a=>{this.closed?a.close():this.worker.postMessage({type:"frame",bitmap:a,time:t},[a])}).catch(()=>this.fail("initializationFailed")))}))}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.startTimer),this.callback!==void 0&&this.video.cancelVideoFrameCallback(this.callback),this.worker?.terminate(),je(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null))}}const Vt=300,V=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function qe(e,t,a){const n=t.x-e.x,i=t.y-e.y,s=(t.z??0)-(e.z??0),r=a.x-t.x,l=a.y-t.y,d=(a.z??0)-(t.z??0),c=Math.hypot(n,i,s)*Math.hypot(r,l,d);return c?(n*r+i*l+s*d)/c:-1}function jt(e){if(!e||e.length!==21)return null;const t=e[0],a=V(e[5],e[17]),n=V(t,e[9]);if(n<.025)return null;const[i,s,r,l]=[5,9,13,17].map(c=>{const[p,g,y,u]=e.slice(c,c+4);return qe(p,g,u)>.54&&qe(g,y,u)>.36&&V(t,u)>V(t,g)+n*.12}),d=V(e[8],e[12])>a*.29;return i&&s&&r&&l?"palm":i&&s&&!r&&!l&&d?"peace":i&&!s&&!r&&!l?"point":!i&&!s&&!r&&!l&&[8,12,16,20].every(c=>V(e[c],e[9])<n*.9)?"fist":null}class Ze{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,a){this.previous!==null&&a-this.previous>200&&this.reset(),this.previous=a,t!==this.pose&&(this.pose=t,this.since=a,this.sent=!1),t&&!this.sent&&a-this.since>=Vt&&(this.sent=!0,this.trigger(t))}}const qt="everlight-card",Se="photos";let ke;function Wt(){return ke??=new Promise((e,t)=>{const a=indexedDB.open(qt,1);a.onupgradeneeded=()=>a.result.createObjectStore(Se,{keyPath:"id"}),a.onsuccess=()=>e(a.result),a.onerror=()=>t(a.error)}).catch(e=>{throw ke=null,e}),ke}async function ge(e,t){const a=await Wt();return new Promise((n,i)=>{const s=a.transaction(Se,e),r=t(s.objectStore(Se));s.oncomplete=()=>n(r?.result),s.onabort=()=>i(s.error)})}function Nt(){return ge("readonly",e=>e.getAll())}function Ut(e){return ge("readwrite",t=>e.forEach(a=>t.put(a)))}function Gt(e){return ge("readwrite",t=>t.delete(e))}function _t(){return ge("readwrite",e=>e.clear())}async function Yt(e,t){if(e.type&&!e.type.startsWith("image/"))throw new Error("Not an image");const a=await createImageBitmap(e),n=Math.min(1,1600/Math.max(a.width,a.height)),i=document.createElement("canvas");i.width=Math.max(1,Math.round(a.width*n)),i.height=Math.max(1,Math.round(a.height*n)),i.getContext("2d").drawImage(a,0,0,i.width,i.height),a.close();const s=await new Promise(l=>i.toBlob(l,"image/webp",.87));if(!s)throw new Error("Photo encoding failed");return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),l=>l.toString(16)).join("-"),name:e.name,order:t,blob:s}}const Zt={appTitle:{en:"Particle Christmas Tree",zh:"粒子圣诞树"},languageToggle:{en:"中文",zh:"EN"},privacyNote:{en:"Runs locally. Your photos are never uploaded.",zh:"纯本地运行，照片不会上传。"}},Xt={heading:{en:"Make a Christmas Tree",zh:"送你一棵圣诞树"},subheading:{en:"Add a name, a short note, and a few photos to wrap it up.",zh:"写上名字和祝福，再放几张照片就好。"},toLabel:{en:"To",zh:"送给"},toPlaceholder:{en:"Name or nickname",zh:"TA 的名字或昵称"},messageLabel:{en:"Message",zh:"祝福语"},messagePlaceholder:{en:"Write a short note…",zh:"写几句想说的话…"},pickBlessing:{en:"Pick a template",zh:"选一句祝福"},closeTemplates:{en:"Hide templates",zh:"收起模板"},addPhotosLabel:{en:"Add photos",zh:"添加照片"},addPhotosHint:{en:"Optional. Pick multiple photos—stored only in this browser.",zh:"可选，支持多选。照片只保存在当前浏览器里。"},photoCount:{en:"{count} photos added",zh:"已添加 {count} 张照片"},photoCountSingle:{en:"1 photo added",zh:"已添加 1 张照片"},removePhoto:{en:"Remove photo",zh:"移除照片"},clearPhotos:{en:"Clear all",zh:"清空"},noPhotosYet:{en:"No photos yet",zh:"暂未添加照片"},storageError:{en:"Could not save photos in this browser. Try fewer or smaller images.",zh:"浏览器未能保存照片，请减少数量或换小一点的图片。"},enterButton:{en:"Enter",zh:"进入圣诞树"}},Jt={title:{en:"Merry Christmas",zh:"圣诞快乐"},subtitle:{en:"Made this little light for you.",zh:"给你点了一棵会发光的树。"},subtitleAlternatives:[{en:"Made this little light for you.",zh:"给你点了一棵会发光的树。"},{en:"Hope tonight feels warm and slow.",zh:"愿今晚温暖又轻松。"},{en:"A small tree, a few good memories.",zh:"一棵小树，几段好时光。"}],toPrefix:{en:"To: {name}",zh:"致：{name}"},defaultName:{en:"You",zh:"你"},skipButton:{en:"Skip",zh:"跳过"},replayButton:{en:"Replay intro",zh:"重播开场"}},Kt={title:{en:"Controls",zh:"控制面板"},collapse:{en:"Hide panel",zh:"收起面板"},expand:{en:"Show panel",zh:"展开面板"},treeColor:{label:{en:"Tree colour",zh:"树色"},presets:{roseGold:{en:"Rose gold",zh:"玫瑰金"},aurora:{en:"Aurora",zh:"极光"},iceBlue:{en:"Ice blue",zh:"冰蓝"},champagneGold:{en:"Champagne gold",zh:"香槟金"},candy:{en:"Candy",zh:"糖果"},custom:{en:"Custom",zh:"自定义"}},customStart:{en:"Color 1",zh:"渐变色 1"},customEnd:{en:"Color 2",zh:"渐变色 2"},glow:{en:"Glow",zh:"光晕"}},particleCount:{label:{en:"Particles",zh:"粒子数量"},hint:{en:"5k–60k. Lower it if playback feels choppy.",zh:"范围 5k–60k，卡顿时可适当调低。"}},background:{label:{en:"Background",zh:"背景"},snow:{en:"Snow",zh:"雪夜"},nightSky:{en:"Night sky",zh:"星空"},logCabin:{en:"Log cabin",zh:"小木屋"}},interactionMode:{label:{en:"Interaction",zh:"互动方式"},gesture:{en:"Gesture",zh:"手势"},mouse:{en:"Mouse",zh:"鼠标"}},actions:{heart:{en:"Heart",zh:"爱心"},heartActive:{en:"Back to tree",zh:"恢复成树"},burst:{en:"Burst",zh:"散开"},gather:{en:"Gather",zh:"聚拢"},resetView:{en:"Reset view",zh:"重置视角"},editCard:{en:"Edit card",zh:"修改贺卡"}},zoomHint:{en:"Scroll wheel always zooms in and out.",zh:"随时可用滚轮缩放视角。"}},Qt={sectionTitle:{en:"Gesture tips",zh:"手势说明"},holdHint:{en:"Hold each gesture for ~0.3 s to trigger.",zh:"每个手势保持约 0.3 秒触发。"},tips:{openPalm:{en:"Open palm to burst the tree",zh:"张开手掌，散开圣诞树"},fist:{en:"Make a fist to gather the tree back",zh:"握拳，让粒子聚回圣诞树"},peace:{en:"V sign to form a heart",zh:"比个耶（V），变成爱心"},indexFinger:{en:"After bursting, point with one finger to pick a photo",zh:"散开后，伸出食指移动光标选中照片"},openPalmPhoto:{en:"With a photo selected, open palm to enlarge it",zh:"选中照片后张开手掌，放大查看"},fistClosePhoto:{en:"Make a fist to close the photo",zh:"握拳关闭照片"}},camera:{label:{en:"Camera preview",zh:"摄像头预览"},privacyHint:{en:"Processed locally. Video never leaves your device.",zh:"仅本地识别手势，画面不会上传。"},starting:{en:"Starting camera…",zh:"正在开启摄像头…"},ready:{en:"Camera ready — show a hand",zh:"摄像头已就绪，请伸出单手"},denied:{en:"Camera access denied. Allow it in your browser or switch to Mouse mode.",zh:"摄像头权限被拒绝，请在浏览器中允许或切到鼠标模式。"},unavailable:{en:"No camera detected. Switched to Mouse mode.",zh:"未检测到摄像头，已切到鼠标模式。"},httpsRequired:{en:"Camera needs HTTPS. Switch to Mouse mode for now.",zh:"摄像头需要 HTTPS 环境，请先使用鼠标模式。"}}},ea={sectionTitle:{en:"Mouse tips",zh:"鼠标说明"},tips:{doubleClick:{en:"Double-click to burst or gather the tree",zh:"双击让树散开或聚拢"},clickPhoto:{en:"Click a photo orb to enlarge it",zh:"点击照片球放大查看"},clickOutside:{en:"Click outside to close the photo",zh:"点击空白处关闭照片"},rightClick:{en:"Right-click to toggle the heart shape",zh:"右键切换爱心形状"},wheelZoom:{en:"Scroll wheel to zoom in and out",zh:"滚轮缩放远近"}}},ta={close:{en:"Close",zh:"关闭"},previous:{en:"Previous",zh:"上一张"},next:{en:"Next",zh:"下一张"},counter:{en:"{current} / {total}",zh:"{current} / {total}"},emptyHint:{en:"No photos yet. Add some from Edit card.",zh:"还没有照片，点「修改贺卡」即可添加。"}},aa={meta:Zt,landing:Xt,intro:Jt,panel:Kt,gesture:Qt,mouse:ea,photoViewer:ta},oa={friend:{en:"Friend",zh:"朋友"},partner:{en:"Partner",zh:"恋人"},family:{en:"Family",zh:"家人"},colleague:{en:"Colleague",zh:"同事"}},ia=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],B={categories:oa,templates:ia},Ae={roseGold:["#e64281","#ffe0a5"],aurora:["#3bd6b2","#b597ff"],iceBlue:["#3875ea","#aaf3ff"],champagneGold:["#d7853f","#fff1b4"],candy:["#f252a7","#95e7ff"]},Ee={snow:"snow",night:"nightSky",cabin:"logCabin"},na={"landing.uploading":["Preparing photos…","正在处理照片…"],"landing.photoError":["Some files could not be opened as photos.","有些文件无法作为照片打开。"],"landing.dropPhotos":["Click to browse or drop photos here","点击选择或将照片拖到这里"],"gesture.camera.enable":["Enable camera","启用摄像头"],"gesture.camera.initializationFailed":["Hand tracking could not start. Mouse mode is available.","无法启动手势识别，已切到鼠标模式。"],"scene.title":["Interactive Christmas tree","互动圣诞树"],"scene.tree":["Tree","圣诞树"],"scene.heart":["Heart","爱心"],"scene.cloud":["Memories","回忆"],"scene.webgl":["This browser could not start 3D rendering. Try a browser with WebGL 2 enabled.","浏览器无法启动 3D 渲染，请启用 WebGL 2。"],"scene.doubleClick":["Double-click","双击"],"scene.rightClick":["Right-click","右键"],"scene.scroll":["Scroll to zoom","滚轮缩放"],"scene.photoViewer":["Photo viewer","照片查看器"]};function sa(e,t,a={}){const n=na[t],i=t.split(".").reduce((r,l)=>r?.[l],aa);return(n?n[e==="zh"?1:0]:i?.[e]??"").replace(/\{(\w+)\}/g,(r,l)=>a[l]??"")}const ra={sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>'};function h(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ra[e]}</svg>`}const b=e=>`<span data-text="${e}"></span>`,L=(e,t,a)=>`<button type="button" class="icon-button" id="${e}" data-label="${a}">${h(t)}</button>`;function la(){return`
    <div class="backdrops" aria-hidden="true">
      ${Object.keys(Ee).map(e=>`<div class="backdrop" data-background-image="${e}"></div>`).join("")}
    </div>
    <header class="topbar">
      <div class="wordmark">${h("sparkle")}<span>Everlight</span></div>
      <div class="top-actions">
        <button type="button" id="edit-card" class="quiet-button" hidden>${h("edit")}${b("panel.actions.editCard")}</button>
        <button type="button" id="locale" class="quiet-button language" data-label="meta.languageToggle">${h("globe")}${b("meta.languageToggle")}</button>
      </div>
    </header>
    <main>
      <section id="stage" class="stage" data-label="scene.title" tabindex="-1">
        <canvas id="world" aria-hidden="true"></canvas>
        <div id="orbs" class="orbs" inert></div>
        <div id="hand-cursor" class="hand-cursor" aria-hidden="true" hidden></div>
        <p id="webgl-error" class="webgl-error" data-text="scene.webgl" hidden></p>
      </section>
      <section id="landing" class="landing" aria-labelledby="landing-title">
        <div class="landing-heading">
          <div class="greeting-rule" aria-hidden="true">${h("sparkle")}</div>
          <h1 id="landing-title"></h1>
          <p data-text="landing.subheading"></p>
        </div>
        <form id="card-form" class="card-form">
          <div class="field">
            <label for="recipient" data-text="landing.toLabel"></label>
            <input id="recipient" maxlength="64" autocomplete="off" data-placeholder="landing.toPlaceholder" />
          </div>
          <div class="field">
            <div class="field-heading">
              <label for="message" data-text="landing.messageLabel"></label>
              <button type="button" id="templates" class="text-button" aria-haspopup="dialog">${h("sparkle")}${b("landing.pickBlessing")}</button>
            </div>
            <textarea id="message" rows="3" maxlength="600" data-placeholder="landing.messagePlaceholder"></textarea>
          </div>
          <div class="photo-field">
            <input id="photo-input" type="file" accept="image/*" multiple data-label="landing.addPhotosLabel" />
            <button type="button" id="dropzone" class="dropzone" data-label="landing.addPhotosLabel" data-title="landing.addPhotosHint">
              <span class="dropzone-icon">${h("image")}</span>
              <span><strong data-text="landing.addPhotosLabel"></strong><small data-text="landing.dropPhotos"></small></span>
              <span class="dropzone-plus" aria-hidden="true">+</span>
            </button>
            <div id="photo-tray" class="photo-tray" hidden>
              <div id="thumbnails" class="thumbnails"></div>
              <span id="photo-count"></span>
              <button type="button" class="text-button" id="clear-photos" data-text="landing.clearPhotos"></button>
            </div>
            <p id="landing-status" class="status-line" role="status" hidden></p>
          </div>
          <button type="submit" id="enter" class="enter-button">${b("landing.enterButton")}${h("arrow")}</button>
        </form>
        <p class="privacy">${h("lock")}${b("meta.privacyNote")}</p>
      </section>
      <section id="letter" class="letter" aria-labelledby="christmas-title" hidden>
        <div class="greeting-rule" aria-hidden="true">${h("sparkle")}</div>
        <h1 id="christmas-title" data-text="intro.title"></h1>
        <div class="letter-body" id="letter-body" aria-live="off">
          <h2 id="letter-to"></h2>
          <p id="letter-message" tabindex="0"></p>
        </div>
        <button type="button" id="replay" class="text-button">${h("replay")}${b("intro.replayButton")}</button>
      </section>
      <aside id="controls" class="controls" aria-labelledby="control-title" hidden>
        <div class="control-header">
          <h2 id="control-title">${h("sliders")}${b("panel.title")}</h2>
          ${L("collapse","right","panel.collapse")}
        </div>
        <div id="control-body" class="control-body">
          <section class="control-section">
            <h3 data-text="panel.treeColor.label"></h3>
            <div id="presets" class="presets">
              ${Object.entries(Ae).map(([e,t])=>`<button type="button" class="preset" data-preset="${e}" aria-pressed="false">
                  <i style="--swatch: linear-gradient(135deg, ${t[0]}, ${t[1]})"></i>
                  ${b(`panel.treeColor.presets.${e}`)}
                </button>`).join("")}
              <button type="button" class="preset" data-preset="custom" aria-pressed="false"><i id="custom-swatch"></i>
                ${b("panel.treeColor.presets.custom")}
              </button>
            </div>
            <div id="custom-colors" class="custom-colors" hidden>
              <label><input id="color-low" type="color" />${b("panel.treeColor.customStart")}</label>
              <label><input id="color-high" type="color" />${b("panel.treeColor.customEnd")}</label>
            </div>
          </section>
          <section class="control-section">
            <div class="range-heading">
              <label for="particle-count" data-text="panel.particleCount.label"></label>
              <output id="particle-output" for="particle-count"></output>
            </div>
            <input id="particle-count" type="range" min="5000" max="60000" step="1000" data-title="panel.particleCount.hint" />
            <div class="range-limits" aria-hidden="true"><span>5k</span><span>60k</span></div>
          </section>
          <section class="control-section">
            <h3 data-text="panel.background.label"></h3>
            <div class="backgrounds">
              ${Object.entries(Ee).map(([e,t])=>`<button type="button" data-background="${e}" aria-pressed="false">
                  <span class="background-thumb ${e}">${h(e==="night"?"moon":e)}</span>
                  ${b(`panel.background.${t}`)}
                </button>`).join("")}
            </div>
          </section>
          <section class="control-section">
            <h3 data-text="panel.interactionMode.label"></h3>
            <div class="segmented">
              <button type="button" id="mouse-mode" aria-pressed="true">${h("mouse")}${b("panel.interactionMode.mouse")}</button>
              <button type="button" id="gesture-mode" aria-pressed="false">${h("hand")}${b("panel.interactionMode.gesture")}</button>
            </div>
            <p id="camera-error" role="status" class="status-line" hidden></p>
          </section>
          <div class="control-actions">
            <button type="button" id="heart-action" class="action-button">${h("heart")}<span></span></button>
            <button type="button" id="burst-action" class="action-button">${h("burst")}<span></span></button>
          </div>
        </div>
      </aside>
      <div id="stage-footer" class="stage-footer" hidden>
        <button type="button" id="skip" class="quiet-button" data-text="intro.skipButton" hidden></button>
        <p id="no-photos-hint" class="no-photos-hint" data-text="photoViewer.emptyHint" hidden></p>
        <div id="scene-hud" class="scene-hud">
          <span class="scene-state" id="scene-state"></span>
          <span id="mouse-hints">
            <span data-title="mouse.tips.doubleClick" data-text="scene.doubleClick"></span>
            <span data-title="mouse.tips.rightClick" data-text="scene.rightClick"></span>
          </span>
          <span class="zoom-hint" data-title="panel.zoomHint">${h("mouse")}${b("scene.scroll")}</span>
          ${L("reset-zoom","refresh","panel.actions.resetView")}
        </div>
      </div>
      <section id="camera-preview" class="camera-preview" hidden>
        <video id="camera-video" autoplay muted playsinline data-label="gesture.camera.label"></video>
        <div class="camera-caption"><i></i><span id="camera-state" role="status"></span>${L("gesture-tips","help","gesture.sectionTitle")}</div>
      </section>
    </main>
    <dialog id="blessing-dialog" class="sheet">
      <div class="sheet-inner">
        <header><h2 data-text="landing.pickBlessing"></h2>${L("blessing-close","close","photoViewer.close")}</header>
        <div id="blessing-list" class="blessing-list">
          ${Object.keys(B.categories).map(e=>`
            <section><h3 data-category="${e}"></h3>
            ${B.templates.filter(t=>t.category===e).map(t=>`<button type="button" data-template="${t.id}"><strong></strong><small></small></button>`).join("")}
            </section>`).join("")}
        </div>
      </div>
    </dialog>
    <dialog id="camera-dialog" class="sheet camera-dialog">
      <div class="sheet-inner">
        <header><h2 data-text="gesture.camera.label"></h2>${L("camera-close","close","photoViewer.close")}</header>
        <p data-text="gesture.camera.privacyHint"></p>
        <button type="button" id="enable-camera" class="enter-button">${b("gesture.camera.enable")}${h("video")}</button>
      </div>
    </dialog>
    <dialog id="tips-dialog" class="sheet camera-dialog">
      <div class="sheet-inner">
        <header><h2 data-text="gesture.sectionTitle"></h2>${L("tips-close","close","photoViewer.close")}</header>
        <p data-text="gesture.holdHint"></p>
        <ul>${["openPalm","fist","peace","indexFinger","openPalmPhoto","fistClosePhoto"].map(e=>`<li data-text="gesture.tips.${e}"></li>`).join("")}</ul>
      </div>
    </dialog>
    <dialog id="photo-dialog" class="photo-dialog" data-label="scene.photoViewer">
      <div class="viewer-shell">
        ${L("photo-close","close","photoViewer.close")}
        <figure class="photo-frame">
          <div class="photo-mat"><img id="viewer-image" alt="" /></div>
          <span class="corner tl">${h("sparkle")}</span><span class="corner tr">${h("sparkle")}</span>
          <span class="corner bl">${h("sparkle")}</span><span class="corner br">${h("sparkle")}</span>
        </figure>
        <div class="viewer-nav">
          ${L("photo-previous","left","photoViewer.previous")}
          <output id="photo-counter"></output>
          ${L("photo-next","right","photoViewer.next")}
        </div>
      </div>
    </dialog>`}const w=document.querySelector("#app");w.innerHTML=la();const o=e=>document.getElementById(e),k=o("stage"),Q=o("recipient"),T=o("message"),J=o("orbs"),A=o("photo-dialog"),ca=o("camera-video"),re=o("hand-cursor"),Xe=o("controls"),da=matchMedia("(prefers-reduced-motion: reduce)"),Je="everlight-letter",ha=e=>new URL(`/everlight/${e}`,document.baseURI).href;function ua(){try{const e=JSON.parse(localStorage.getItem(Je));return e&&typeof e=="object"?e:{}}catch{return{}}}const q=ua();let x=q.language==="zh"?"zh":"en";Q.value=typeof q.to=="string"?q.to.slice(0,64):"";T.value=typeof q.message=="string"?q.message.slice(0,600):"";let fe=B.templates.find(e=>e.id===q.template&&e[x]===T.value)?.id??null,ee="landing",z="tree",Ke="roseGold",Qe="snow",$="mouse",Y=Ge,ce,K="",X="",S="",f=[],ve=null,de=null,le,te=!1,Te="",$e="",M=null,Ce=!1,v,F=!1;function ae(){try{localStorage.setItem(Je,JSON.stringify({language:x,to:Q.value,message:T.value,template:fe}))}catch{}}function m(e,t){return sa(x,e,t)}function et(){document.documentElement.lang=x==="zh"?"zh-CN":"en",document.title=`Everlight · ${m("meta.appTitle")}`,w.querySelectorAll("[data-text]").forEach(a=>{a.textContent=m(a.dataset.text)}),w.querySelectorAll("[data-label]").forEach(a=>a.setAttribute("aria-label",m(a.dataset.label))),w.querySelectorAll("[data-title]").forEach(a=>{a.title=m(a.dataset.title)}),w.querySelectorAll(".icon-button[data-label]").forEach(a=>{a.title=m(a.dataset.label)}),w.querySelectorAll("[data-placeholder]").forEach(a=>{a.placeholder=m(a.dataset.placeholder)});const e=m("landing.heading"),t=o("landing-title");if(x==="en"&&e.endsWith("Christmas Tree")){const a=document.createElement("em");a.textContent="Christmas Tree",t.replaceChildren(e.slice(0,-14),a)}else t.textContent=e;w.querySelectorAll("[data-category]").forEach(a=>{a.textContent=B.categories[a.dataset.category][x]}),w.querySelectorAll("[data-template]").forEach(a=>{const n=B.templates.find(i=>i.id===a.dataset.template);a.querySelector("strong").textContent=n.label[x],a.querySelector("small").textContent=n[x]}),tt(),ue(),be(),ot(),at()}function De(e){ee=e,w.dataset.screen=e;const t=e==="landing";o("landing").hidden=!t,o("letter").hidden=t,Xe.hidden=t,o("stage-footer").hidden=t,o("edit-card").hidden=t,t&&(R("tree"),we())}function R(e){z=e,k.dataset.shape=e,v?.setState(e),ye(null),tt()}function tt(){const e=z==="heart",t=z==="cloud";o("heart-action").setAttribute("aria-pressed",String(e)),o("burst-action").setAttribute("aria-pressed",String(t)),o("heart-action").lastElementChild.textContent=m(e?"panel.actions.heartActive":"panel.actions.heart"),o("burst-action").lastElementChild.textContent=m(t?"panel.actions.gather":"panel.actions.burst"),o("scene-state").innerHTML=`${h(e?"heart":t?"burst":"tree")}<span></span>`,o("scene-state").lastElementChild.textContent=m(`scene.${z}`),J.inert=z==="tree",o("no-photos-hint").hidden=z!=="cloud"||!!f.length}function at(){Xe.classList.toggle("collapsed",F),o("control-body").hidden=F,o("collapse").setAttribute("aria-expanded",String(!F)),o("collapse").setAttribute("aria-controls","control-body");const e=m(F?"panel.expand":"panel.collapse");o("collapse").setAttribute("aria-label",e),o("collapse").title=e,w.classList.toggle("panel-collapsed",F)}function ot(){o("particle-output").value=new Intl.NumberFormat(x==="zh"?"zh-CN":"en").format(Y);const e=o("particle-count");e.value=Y,e.style.setProperty("--progress",`${(Y-5e3)/(se-5e3)*100}%`),v?.setCount(Y)}function He(e,t=!1){Ke=e;const a=[o("color-low").value,o("color-high").value],n=Ae[e]??a;document.querySelectorAll("[data-preset]").forEach(i=>{i.setAttribute("aria-pressed",String(i.dataset.preset===e))}),o("custom-colors").hidden=e!=="custom",o("custom-swatch").style.setProperty("--swatch",`linear-gradient(135deg, ${a.join(", ")})`),v?.setColors(...n,t)}function it(e){Qe=e,w.dataset.background=e,w.querySelectorAll("[data-background]").forEach(t=>{t.setAttribute("aria-pressed",String(t.dataset.background===e))}),v?.setBackground(e)}function nt(e){return{...e,url:URL.createObjectURL(e.blob)}}function be(){const e=f.length===1?m("landing.photoCountSingle"):m("landing.photoCount",{count:f.length});o("photo-count").textContent=e,o("photo-tray").hidden=!f.length,o("no-photos-hint").hidden=z!=="cloud"||!!f.length,o("landing-status").textContent=S?m(S):"",o("landing-status").hidden=!S,w.querySelectorAll("[data-remove]").forEach(t=>{const a=f.find(i=>i.id===t.dataset.remove),n=`${m("landing.removePhoto")} · ${a.name}`;t.title=n,t.setAttribute("aria-label",n)}),lt()}function Ie(){const e=document.createDocumentFragment(),t=document.createDocumentFragment();for(const a of f){const n=document.createElement("div");n.className="thumbnail";const i=new Image;i.src=a.url,i.alt="";const s=document.createElement("button");s.type="button",s.dataset.remove=a.id,s.innerHTML=h("close"),n.append(i,s),e.append(n);const r=document.createElement("button");r.type="button",r.className="orb",r.dataset.photo=a.id,r.setAttribute("aria-label",a.name);const l=new Image;l.src=a.url,l.alt="",r.append(l),t.append(r)}o("thumbnails").replaceChildren(e),J.replaceChildren(t),v?.setOrbs(Array.from(J.children)),be()}const pa=Nt().then(e=>{f=e.sort((t,a)=>t.order-a.order).map(nt),Ie()}).catch(()=>{S="landing.storageError",be()});async function st(e){if(Ce||!e.length)return;const t=Array.from(e);Ce=!0,o("dropzone").disabled=!0,S="landing.uploading",be();try{await pa;const a=[],n=Date.now();for(const[i,s]of t.entries())try{a.push(await Yt(s,n+i))}catch{}a.length&&(await Ut(a),f.push(...a.map(nt))),S=a.length===t.length?"":"landing.photoError"}catch{S="landing.storageError"}finally{Ce=!1,o("dropzone").disabled=!1,o("photo-input").value="",Ie()}}async function rt(e){try{e?await Gt(e):await _t(),f=f.filter(t=>e&&t.id!==e?!0:(URL.revokeObjectURL(t.url),!1)),S=""}catch{S="landing.storageError"}Ie()}function lt(){const e=f.findIndex(n=>n.id===ve);if(e<0)return;const t=f[e],a=o("viewer-image");a.src!==t.url&&(a.src=t.url),a.alt=t.name,o("photo-counter").value=m("photoViewer.counter",{current:e+1,total:f.length}),o("photo-previous").disabled=o("photo-next").disabled=f.length<2}function Fe(e){f.some(t=>t.id===e)&&(ve=e,lt(),A.open||A.showModal())}function he(e){const t=f.findIndex(a=>a.id===ve);t<0||Fe(f[(t+e+f.length)%f.length].id)}function ye(e){if(de!==e){de=e;for(const t of J.children)t.classList.toggle("highlighted",t.dataset.photo===e)}}function ct(){Te=m("intro.toPrefix",{name:Q.value.trim()||m("intro.defaultName")}),$e=T.value.trim()||m("intro.subtitle")}function D(){cancelAnimationFrame(le),te=!1,o("letter-to").textContent=Te,o("letter-message").textContent=$e,o("skip").hidden=!0,o("letter").classList.remove("typing"),v&&(v.introAt=-1/0)}function dt(){if(cancelAnimationFrame(le),R("tree"),v?.startIntro(),ct(),da.matches){D();return}te=!0,o("letter-to").textContent="",o("letter-message").textContent="",o("letter").classList.add("typing"),o("skip").hidden=!1;const e=performance.now(),t=new Intl.Segmenter(x,{granularity:"grapheme"}),a=d=>Array.from(t.segment(d),({segment:c})=>c),n=a(Te),i=a($e),s=n.length+i.length,r=Math.min(3300,Math.max(1200,s*26)),l=d=>{const c=Math.max(0,Math.min(1,(d-e-790)/r)),p=Math.floor(c*s);o("letter-to").textContent=n.slice(0,p).join(""),o("letter-message").textContent=i.slice(0,Math.max(0,p-n.length)).join(""),c<1?le=requestAnimationFrame(l):D()};le=requestAnimationFrame(l)}function ht(){te&&D(),R(z==="heart"?"tree":"heart")}function ut(){te&&D(),R(z==="cloud"?"tree":"cloud")}function ue(){const e=$==="gesture";o("mouse-mode").setAttribute("aria-pressed",String(!e)),o("gesture-mode").setAttribute("aria-pressed",String(e)),o("camera-preview").hidden=!e,o("mouse-hints").hidden=e,o("camera-state").textContent=K?m(`gesture.camera.${K}`):"",o("camera-error").hidden=!X,o("camera-error").textContent=X?m(`gesture.camera.${X}`):""}const pt=new Ze(e=>{if(e==="fist"&&A.open){A.close();return}A.open||(te&&e!=="point"&&D(),e==="palm"&&z==="cloud"&&de?Fe(de):e==="palm"?R("cloud"):e==="peace"?R("heart"):e==="fist"&&R("tree"))}),Pe=new Ze(ye);function ma(e,t){const a=jt(e);pt.update(a,t);const n=a==="point"&&z==="cloud"&&!A.open;if(re.hidden=!n,!n){M=null,Pe.reset();return}const i=c=>Math.max(0,Math.min(1,(c-.12)/.76)),s=k.getBoundingClientRect(),r=i(1-e[8].x)*s.width,l=i(e[8].y)*s.height;M??={x:r,y:l},M.x+=(r-M.x)*.45,M.y+=(l-M.y)*.45,re.style.transform=`translate3d(${M.x}px,${M.y}px,0)`;const d=v?.findOrb(s.left+M.x,s.top+M.y);re.classList.toggle("over-photo",!!d),Pe.update(d?.dataset.photo??null,t)}function we(e=""){ce?.stop(),ce=void 0,X=e,K="",$="mouse",pt.reset(),Pe.reset(),M=null,re.hidden=!0,ye(null),ue()}function ga(){$!=="gesture"&&($="gesture",X="",K="starting",ue(),ce=new Ot(ca,ha("vision/hand-worker.mjs"),e=>{e==="ready"?(K=e,ue()):we(e)},ma),ce.start())}try{v=new Bt(k,o("world"))}catch{o("webgl-error").hidden=!1,o("enter").disabled=!0}function xe({id:e,open:t,close:a}){const n=o(e);t&&o(t).addEventListener("click",()=>{n.open||n.showModal()});const i=()=>n.close();o(a).addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}xe({id:"blessing-dialog",open:"templates",close:"blessing-close"});xe({id:"camera-dialog",close:"camera-close"});xe({id:"tips-dialog",open:"gesture-tips",close:"tips-close"});xe({id:"photo-dialog",close:"photo-close"});o("locale").addEventListener("click",()=>{x=x==="en"?"zh":"en";const e=B.templates.find(t=>t.id===fe);e&&(T.value=e[x]),ae(),et(),ee==="experience"&&(ct(),D())});Q.addEventListener("input",ae);T.addEventListener("input",()=>{fe=null,ae()});o("blessing-list").addEventListener("click",e=>{const t=e.target.closest("[data-template]");if(!t)return;const a=B.templates.find(n=>n.id===t.dataset.template);fe=a.id,T.value=a[x],ae(),o("blessing-dialog").close(),T.focus()});o("card-form").addEventListener("submit",e=>{e.preventDefault(),v&&(ae(),De("experience"),dt(),k.focus({preventScroll:!0}))});o("edit-card").addEventListener("click",()=>{D(),De("landing"),Q.focus({preventScroll:!0})});o("replay").addEventListener("click",dt);o("skip").addEventListener("click",D);o("dropzone").addEventListener("click",()=>o("photo-input").click());o("photo-input").addEventListener("change",e=>st(e.target.files));o("dropzone").addEventListener("dragover",e=>{e.preventDefault(),o("dropzone").classList.add("dragover")});o("dropzone").addEventListener("dragleave",()=>o("dropzone").classList.remove("dragover"));o("dropzone").addEventListener("drop",e=>{e.preventDefault(),o("dropzone").classList.remove("dragover"),st(e.dataTransfer.files)});o("thumbnails").addEventListener("click",e=>{const t=e.target.closest("[data-remove]");t&&rt(t.dataset.remove)});o("clear-photos").addEventListener("click",()=>rt());o("particle-count").addEventListener("input",e=>{Y=Number(e.target.value),ot()});o("presets").addEventListener("click",e=>{const t=e.target.closest("[data-preset]");t&&He(t.dataset.preset)});for(const e of["color-low","color-high"])o(e).addEventListener("input",()=>He("custom"));for(const e of Object.keys(Ee))w.querySelector(`[data-background="${e}"]`).addEventListener("click",()=>it(e));o("collapse").addEventListener("click",()=>{F=!F,at()});o("heart-action").addEventListener("click",ht);o("burst-action").addEventListener("click",ut);o("reset-zoom").addEventListener("click",()=>{v&&(v.zoom=1)});o("mouse-mode").addEventListener("click",()=>we());o("gesture-mode").addEventListener("click",()=>{const e=o($==="gesture"?"tips-dialog":"camera-dialog");e.open||e.showModal()});o("enable-camera").addEventListener("click",()=>{o("camera-dialog").close(),ga()});k.addEventListener("pointermove",e=>{const t=k.getBoundingClientRect();v&&$==="mouse"&&(v.pointer=((e.clientX-t.left)/t.width-.5)*2)});k.addEventListener("pointerleave",()=>{v&&(v.pointer=0)});k.addEventListener("mousedown",e=>{e.detail>1&&e.target===o("world")&&e.preventDefault()});k.addEventListener("dblclick",e=>{ee==="experience"&&$==="mouse"&&!e.target.closest("[data-photo]")&&ut()});k.addEventListener("contextmenu",e=>{ee!=="experience"||$!=="mouse"||(e.preventDefault(),ht())});window.addEventListener("wheel",e=>{if(ee!=="experience"||!v||e.ctrlKey||e.target.closest(".sheet"))return;const t=e.target.closest("#letter-message");if(t&&t.scrollHeight>t.clientHeight)return;e.preventDefault();const a=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?k.clientHeight:1);v.zoomBy(a)},{passive:!1});J.addEventListener("click",e=>{const t=e.target.closest("[data-photo]");t&&z!=="tree"&&Fe(t.dataset.photo)});A.addEventListener("close",()=>{ve=null,ye(null)});A.addEventListener("keydown",e=>{e.key==="ArrowLeft"&&he(-1),e.key==="ArrowRight"&&he(1)});o("photo-previous").addEventListener("click",()=>he(-1));o("photo-next").addEventListener("click",()=>he(1));window.addEventListener("pagehide",()=>we());[o("color-low").value,o("color-high").value]=Ae.roseGold;De("landing");it(Qe);He(Ke,!0);et();
