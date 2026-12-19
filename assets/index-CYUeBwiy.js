import{W as Vt}from"./three-renderer-CO_EwtCj.js";import{V as B,au as Ce,bE as Ee,cg as pt,i as mt,av as ee,ch as jt,P as qt,ci as Wt,C as Nt,cj as _t,ck as gt,cl as $,cm as it,m as ve,cn as Gt,c6 as Jt,aJ as ft,D as Yt,co as Xt}from"./three-core-Cy2ducGS.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function a(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(i){if(i.ep)return;i.ep=!0;const n=a(i);fetch(i.href,n)}})();const be=6e4,vt=24e3,Ue=Math.PI*2,st=-3.65,Zt=8;function _e(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function Kt(e){const t=e*Zt%1;return 2.72*Math.pow(1-e,.89)*(.8+.2*(1-t)**2)}function Qt(e){const t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}const le=Array.from({length:257},(e,t)=>Qt(t/256*Ue)),q=[0];for(let e=1;e<le.length;e++){const[t,a]=le[e],[o,i]=le[e-1];q.push(q[e-1]+Math.hypot(t-o,a-i))}function bt(e){const t=e*q[256];let a=0,o=256;for(;o-a>1;){const n=a+o>>>1;q[n]<t?a=n:o=n}const i=(t-q[a])/(q[o]-q[a]);return le[a].map((n,r)=>n+(le[o][r]-n)*i)}function ea(){const e=_e(90734),t=()=>e()*2-1,a=()=>(t()+t()+t())/3,o=new Float32Array(be*3),i=new Float32Array(o.length),n=new Float32Array(o.length),r=new Float32Array(be*4),l=(d,p,h,m,u)=>d.set([h,m,u],p*3);for(let d=0;d<be;d++){const p=e();let h=e()**1.32,m=e()*Ue,u=Kt(h),v=st+h*6.8,S=1.9+e()**3*2.5,z=.24+e()*.58,T=0;if(p<.1)u=.45+e()**.58*3.3,v=st+Math.abs(a())*.13,h=e()*.32,z*=.51;else if(p<.26){const j=e(),Z=j>.84?.095:0;m=h*Ue*5.7+a()*.4+Z*2+.6,u=2.63*(1-h)**.93+.13+a()*.13,v+=a()*.12+Z,S=2.4+e()*3.35,z+=j>.84?.25:.69,T=1}else if(p<.278)u=u*(.88+.17*e())+.12,S=6+e()**1.8*15,z+=.62,T=2;else if(p<.335)u=u+.16+e()**2*.94,v+=a()*.35,z*=.8;else{const j=.92+.08*Math.sin(m*7+h*34)+.08*Math.cos(m*11-h*22);u*=j*(.31+.69*e()**.29),v+=a()*.15}l(o,d,Math.cos(m)*u,v,Math.sin(m)*u);const[w,f]=bt(e()),L=p<.26?.94+e()*.075:.13+e()**.53*.86,V=(1.05-Math.min(1,L))**.52;l(i,d,w*L+a()*.2,f*L+.08+a()*.18,a()*(.43+V*2));const A=.5+3.72*e()**.65,D=m+u*1.07,X=a()*3.4+Math.cos(D*2+A*.8)*A*.38;l(n,d,Math.cos(D)*A,X,Math.sin(D)*A*.89+a()*.75),r.set([S,z,h,T+e()*.85],d*4)}const c=new mt;return c.setAttribute("position",new ee(o,3)),c.setAttribute("aHeart",new ee(i,3)),c.setAttribute("aCloud",new ee(n,3)),c.setAttribute("aDetails",new ee(r,4)),c.setDrawRange(0,vt),c}const ta=`
  attribute vec3 aHeart, aCloud;
  attribute vec4 aDetails;
  uniform vec3 uWeights, uLow, uHigh;
  uniform float uTime, uDpr, uIntro, uTurn;
  varying vec3 vColor;
  varying float vLight, vRole, vTwinkle;

  void main() {
    float seed = fract(aDetails.w);
    float liftStart = aDetails.z * .44 + seed * .055;
    float rise = smoothstep(liftStart, .53 + aDetails.z * .47, uIntro);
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
    float forming = mix(.62 + .38 * seed, 1., smoothstep(.08, .53, rise));
    gl_PointSize = aDetails.x * depth * uDpr * forming;

    float band = clamp(aDetails.z * .83 + seed * .54 - .11, 0., 1.);
    band = mix(band, clamp((p.y + 2.4) / 5.7 + seed * .25, 0., 1.), uWeights.y);
    vec3 gradient = mix(uLow, uHigh, band);
    vec3 ivory = mix(vec3(1., .73, .41), vec3(1., .94, .77), seed);
    vRole = floor(aDetails.w + .001);
    vColor = mix(gradient, ivory, (vRole == 1. ? .27 : .04) + seed * .14);
    vLight = aDetails.y * clamp(pow(depth, 1.8), .42, 1.35) * forming;
    vTwinkle = .80 + .20 * sin(uTime * (1.4 + seed * 2.) + seed * 146.);
  }
`,aa=`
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
`;function oa(){const e={uTime:{value:0},uDpr:{value:1},uIntro:{value:1},uTurn:{value:0},uWeights:{value:new B(1,0,0)},uLow:{value:new B(.93,.42,.49)},uHigh:{value:new B(1,.9,.65)}},t=new Ce({vertexShader:ta,fragmentShader:aa,uniforms:e,blending:Ee,transparent:!0,depthWrite:!1}),a=new pt(ea(),t);return a.frustumCulled=!1,a}function ia(){const e=_e(2736),t=520,a=new Float32Array(t*3),o=new Float32Array(t);for(let l=0;l<t;l++)a.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],l*3),o[l]=e()**4;const i=new mt;i.setAttribute("position",new ee(a,3)),i.setAttribute("aSize",new ee(o,1));const n=new Ce({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:Ee,vertexShader:`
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
    `}),r=new pt(i,n);return r.frustumCulled=!1,r}const sa=1,nt=14.6,na=2900,ra={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},K=$.damp;function rt(e){const t=new Xt;for(let a=0;a<16;a++){const o=a*Math.PI/8,i=(a%2?.23:a%4?.59:1)*e,n=Math.sin(o)*i*.79,r=Math.cos(o)*i;a===0?t.moveTo(n,r):t.lineTo(n,r)}return t.closePath(),t}function la(){const e=new gt,t=new it(rt(.53),{depth:.09,bevelEnabled:!0,bevelSegments:2,bevelSize:.026,bevelThickness:.028});t.translate(0,0,-.045);const a=new ve(t,new Gt({color:16768924,emissive:16753729,emissiveIntensity:1.18,metalness:.27,roughness:.36,transparent:!0,depthWrite:!1})),o=new ve(new it(rt(.42),{depth:.01,bevelEnabled:!1}),new Jt({color:16772539,transparent:!0,depthWrite:!1}));o.position.z=.075;const i=new ve(new ft(2.9,2.9),new Ce({blending:Ee,transparent:!0,depthWrite:!1,uniforms:{uGlow:{value:1}},vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv;
      uniform float uGlow;
      void main() {
        vec2 p = (vUv - .5) * 2.;
        float r = length(p);
        float halo = exp(-r * r * 7.) * .16 + exp(-r * r * 62.) * .61;
        float cross = exp(-min(abs(p.x), abs(p.y)) * 76.) * exp(-r * 4.) * .24;
        gl_FragColor = vec4(1., .7, .39, (halo + cross) * uGlow * (1. - smoothstep(.7, 1., r)));
      }`}));return i.position.z=-.06,e.add(i,a,o),e.position.set(0,3.51,0),{star:e,core:a,face:o,halo:i}}function ca(){const e=new ve(new ft(9.7,9.7),new Ce({side:Yt,blending:Ee,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new B(1,.62,.39)},uTime:{value:0},uAlpha:{value:1}},vertexShader:`varying vec2 vUv;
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
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-3.71,e}class da{constructor(t,a){this.stage=t,this.renderer=new Vt({canvas:a,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new jt,this.camera=new qt(35,1,.1,75),this.particles=oa(),this.air=ia(),this.topper=la(),this.ground=ca();const o=new Wt(new Nt(16770221),2.4);o.position.set(3,5,10),this.world.add(this.air,o,new _t(16765593,1.3)),this.state="tree",this.weights=this.particles.material.uniforms.uWeights.value,this.targetWeights=new B(1,0,0),this.targetLow=new B,this.targetHigh=new B,this.targetLow.copy(this.particles.material.uniforms.uLow.value),this.targetHigh.copy(this.particles.material.uniforms.uHigh.value),this.pointer=0,this.turn=0,this.zoom=1,this.cameraDistance=nt,this.orbitOffset={yaw:0,pitch:0},this.orbitTarget={yaw:0,pitch:0},this.gestureScale=1,this.scaleTarget=1,this.snow=1,this.intro=1,this.startedAt=performance.now(),this.lastFrame=this.startedAt,this.visible=!0,this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches,this.orbs=[],this.photoPosition=new B,this.display=new gt,this.display.add(this.ground,this.particles,this.topper.star),this.world.add(this.display),this.resize(),this.renderer.compile(this.world,this.camera),new ResizeObserver(()=>this.resize()).observe(t),document.addEventListener("visibilitychange",()=>{this.visible=!document.hidden,this.visible&&(this.lastFrame=performance.now())}),this.renderer.setAnimationLoop(i=>this.frame(i))}resize(){const t=Math.max(1,this.stage.clientWidth),a=Math.max(1,this.stage.clientHeight),o=Math.min(devicePixelRatio,1.5,Math.sqrt(165e4/(t*a)));t===this.width&&a===this.height&&o===this.dpr||(this.width=t,this.height=a,this.dpr=o,this.renderer.setDrawingBufferSize(this.width,this.height,o),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.particles.material.uniforms.uDpr.value=o,this.air.material.uniforms.uDpr.value=o)}setState(t){this.state=t,this.targetWeights.fromArray(ra[t])}setColors(t,a,o=!1){const i=(n,r)=>{const l=parseInt(n.slice(1),16);r.set((l>>16)/255,(l>>8&255)/255,(l&255)/255)};i(t,this.targetLow),i(a,this.targetHigh),o&&(this.particles.material.uniforms.uLow.value.copy(this.targetLow),this.particles.material.uniforms.uHigh.value.copy(this.targetHigh))}setCount(t){this.particles.geometry.setDrawRange(0,t)}startIntro(){this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView(),this.intro=this.reducedMotion?1:0,this.lastFrame=performance.now()}finishIntro(){this.intro=1}resetView(){this.zoom=1,this.scaleTarget=1,this.orbitTarget.yaw=this.orbitTarget.pitch=0}orbitBy(t,a){this.orbitTarget.yaw=$.clamp(this.orbitTarget.yaw+t*3.9,-1,1),this.orbitTarget.pitch=$.clamp(this.orbitTarget.pitch+a*2.3,-.22,.3)}scaleBy(t){this.scaleTarget=$.clamp(this.scaleTarget*t,.68,1.12)}setBackground(t){this.snow=t==="snow"?1:0}zoomBy(t){this.zoom=$.clamp(this.zoom*Math.exp(t*9e-4),.69,1.67)}setOrbs(t){this.orbs=t.map(a=>({button:a,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,a){let o=null;for(const i of this.orbs)!i.active||Math.hypot(t-i.x,a-i.y)>i.radius+11||(!o||i.depth<o.depth)&&(o=i);return o?.button??null}frame(t){if(!this.visible)return;const a=(t-this.startedAt)/1e3,o=$.clamp((t-this.lastFrame)/1e3,0,.05);this.lastFrame=t;const i=this.reducedMotion?12:a;this.intro=Math.min(1,this.intro+o*1e3/na);const n=this.intro,r=Math.max(1,sa/this.camera.aspect),l=nt*r;this.cameraDistance=K(this.cameraDistance,this.zoom*l,5,o);const c=this.orbitOffset;c.yaw=K(c.yaw,this.orbitTarget.yaw,9,o),c.pitch=K(c.pitch,this.orbitTarget.pitch,9,o);const d=.065+c.pitch,p=this.cameraDistance*Math.cos(d);this.camera.position.set(Math.sin(c.yaw)*p,Math.sin(d)*this.cameraDistance,Math.cos(c.yaw)*p),this.camera.lookAt(0,-.01,0),this.gestureScale=K(this.gestureScale,this.scaleTarget,7,o),this.display.scale.setScalar(this.gestureScale);const h=this.reducedMotion?1:1-Math.exp(-4.6*o);this.weights.lerp(this.targetWeights,h),this.turn=K(this.turn,i*.098+this.pointer*.28,2.1,o);const m=this.particles.material.uniforms;m.uTime.value=i,m.uIntro.value=n,m.uTurn.value=this.turn,m.uLow.value.lerp(this.targetLow,h),m.uHigh.value.lerp(this.targetHigh,h),this.air.material.uniforms.uTime.value=i,this.air.material.uniforms.uSnow.value=K(this.air.material.uniforms.uSnow.value,this.snow,2,o),this.ground.material.uniforms.uTime.value=i,this.ground.material.uniforms.uColor.value.copy(m.uLow.value).lerp(m.uHigh.value,.43),this.ground.material.uniforms.uAlpha.value=(.46+.54*this.weights.x)*(.22+.78*n);const u=this.weights.x*$.smoothstep(n,.77,1),{star:v,core:S,face:z,halo:T}=this.topper;v.visible=u>.01,v.visible&&(v.scale.setScalar(.55+u*.45),S.rotation.y=z.rotation.y=Math.sin(i*.6)*.26,S.material.opacity=z.material.opacity=u,T.material.uniforms.uGlow.value=u*(.84+Math.sin(i*2)*.16)),this.renderer.render(this.world,this.camera),this.positionOrbs(i),this.onFrame?.(t,o)}positionOrbs(t){const a=this.orbs.length,o=1-this.weights.x;if(o<.012&&this.state==="tree"){if(this.orbsVisible)for(const c of this.orbs)c.active=!1,c.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const i=this.weights.y/Math.max(o,.001),n=Math.ceil(Math.sqrt(a*1.55)),r=Math.ceil(a/n),l=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let c=0;c<a;c++){const d=this.orbs[c],p=Math.floor(c/n),h=c%n,m=Math.min(n,a-p*n),u=c*2.39996,[v,S]=bt((c+.53)/a),z=(h-(m-1)/2)*Math.min(2.12,7.1/n)+(p%2?.44:-.29)+Math.sin(t*.45+u)*.26,T=((r-1)/2-p)*Math.min(1.58,4.9/r)+Math.sin(t*.74+u)*.27+Math.cos(c*2.12)*.27,w=1.5+Math.cos(u+t*.42)*(.98-i*.65),f=$.lerp(z,v*.91,i),L=$.lerp(T,S*.9+.13,i);this.photoPosition.set(f*(.2+o*.8),L*o,w).multiplyScalar(this.gestureScale).project(this.camera);const V=$.clamp(l*(.32+w/18)*Math.min(1,3.4/Math.sqrt(a)),14,48);d.x=(this.photoPosition.x*.5+.5)*this.width,d.y=(-this.photoPosition.y*.5+.5)*this.height,d.radius=V,d.depth=this.photoPosition.z,d.active=o>.62&&this.state!=="tree";const A=V/45*(.28+o*.72),D=$.smoothstep(o,.14,.72),X=(c%2===0?-1:1)*(3+c%3*2)*(1-i);d.button.style.transform=`translate3d(${d.x-45}px,${d.y-45}px,0) rotate(${X}deg) scale(${A})`,d.button.style.opacity=D.toFixed(3),d.button.style.zIndex=Math.round((1-d.depth)*1e4)}}}function lt(e){e?.getTracks().forEach(t=>t.stop())}class ha{constructor(t,a,o,i){this.video=t,this.workerURL=a,this.onState=o,this.onHands=i,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){this.fail("httpsRequired");return}try{const t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}});if(this.closed){lt(t);return}if(this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0].addEventListener("ended",()=>this.fail("unavailable"),{once:!0}),await this.video.play(),this.closed)return;this.worker=new Worker(this.workerURL),this.worker.addEventListener("error",()=>this.fail("initializationFailed")),this.worker.addEventListener("message",({data:a})=>{this.closed||(a.type==="ready"?(clearTimeout(this.startTimer),this.onState("ready"),this.queueFrame()):a.type==="frame"?(this.pending=!1,performance.now()-a.time<220&&this.onHands(a.hands,a.time)):a.type==="error"&&this.fail("initializationFailed"))}),this.startTimer=setTimeout(()=>this.fail("initializationFailed"),2e4),this.worker.postMessage({type:"init"})}catch(t){const a=t.name==="NotAllowedError"||t.name==="SecurityError";this.fail(a?"denied":"unavailable")}}queueFrame(){this.closed||(this.callback=this.video.requestVideoFrameCallback(t=>{this.queueFrame(),!(this.pending||t-this.lastFrame<32)&&(this.lastFrame=t,this.pending=!0,createImageBitmap(this.video).then(a=>{this.closed?a.close():this.worker.postMessage({type:"frame",bitmap:a,time:t},[a])}).catch(()=>this.fail("initializationFailed")))}))}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.startTimer),this.callback!==void 0&&this.video.cancelVideoFrameCallback(this.callback),this.worker?.terminate(),lt(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null))}}const ua=300,R=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function ct(e,t,a){const o=t.x-e.x,i=t.y-e.y,n=(t.z??0)-(e.z??0),r=a.x-t.x,l=a.y-t.y,c=(a.z??0)-(t.z??0),d=Math.hypot(o,i,n)*Math.hypot(r,l,c);return d?(o*r+i*l+n*c)/d:-1}function pa(e){if(!e||e.length!==21)return null;const t=e[0],a=R(e[5],e[17]),o=R(t,e[9]);if(o<.025)return null;const[i,n,r,l]=[5,9,13,17].map(d=>{const[p,h,m,u]=e.slice(d,d+4);return ct(p,h,u)>.54&&ct(h,m,u)>.36&&R(t,u)>R(t,h)+o*.12}),c=R(e[8],e[12])>a*.29;return i&&n&&r&&l?"palm":i&&n&&!r&&!l&&c?"peace":i&&!n&&!r&&!l?"point":!i&&!n&&!r&&!l&&[8,12,16,20].every(d=>R(e[d],e[9])<o*.9)?"fist":null}class yt{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,a){this.previous!==null&&a-this.previous>200&&this.reset(),this.previous=a,t!==this.pose&&(this.pose=t,this.since=a,this.sent=!1),t&&!this.sent&&a-this.since>=ua&&(this.sent=!0,this.trigger(t))}}const dt=200,ma=.035,ga=e=>Math.max(0,Math.min(1,e));function ht(e){const t=[0,5,9,13,17];return{x:1-t.reduce((a,o)=>a+e[o].x,0)/t.length,y:t.reduce((a,o)=>a+e[o].y,0)/t.length}}class fa{constructor({onPose:t,onOrbit:a,onScale:o,onLost:i}){this.hold=new yt(t),this.onOrbit=a,this.onScale=o,this.onLost=i,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,a,o,i){this.lastSample!==null&&a-this.lastSample>dt&&this.lose();const n=t.filter(h=>h.length===21),r=Math.min(n.length,2);if(this.lastSample=a,r!==this.topology&&(this.reanchor(),this.topology=r,this.topologySince=a,r||this.onLost()),!r||a-this.topologySince<65)return;const l=ht(n[0]);if(r===2){const h=Math.max(.1,R(l,ht(n[1])));!i&&this.span&&Math.abs(Math.log(h/this.span))>.025&&(this.onScale(h/this.span),this.span=h),this.span??=h;return}const c=pa(n[0]),d=o&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=l,this.center??=l,R(l,this.anchor)>ma){const h=a<this.movingUntil?this.center:this.anchor;!d&&!i&&this.onOrbit(l.x-h.x,l.y-h.y),this.anchor=l,this.movingUntil=a+110}else a<this.movingUntil&&R(l,this.center)>.009&&(!d&&!i&&this.onOrbit(l.x-this.center.x,l.y-this.center.y),this.anchor=l,this.movingUntil=a+110);this.center=l;const p=a>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(p?c:null,a),this.hold.sent&&(this.firedPose=c),d){const h=n[0][8],m=u=>ga((u-.12)/.76);this.pointTarget={x:m(1-h.x),y:m(h.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,a){if(this.lastSample!==null&&t-this.lastSample>dt&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const o=1-Math.exp(-a*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*o,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*o,this.cursor}}const va="everlight-card",wt="photos",Te="media";let Be;function ba(){return Be??=new Promise((e,t)=>{const a=indexedDB.open(va,2);a.onupgradeneeded=o=>{o.oldVersion<1&&a.result.createObjectStore(wt,{keyPath:"id"}),o.oldVersion<2&&a.result.createObjectStore(Te)},a.onsuccess=()=>e(a.result),a.onerror=()=>t(a.error)}).catch(e=>{throw Be=null,e}),Be}async function J(e,t,a=wt){const o=await ba();return new Promise((i,n)=>{const r=o.transaction(a,e),l=t(r.objectStore(a));r.oncomplete=()=>i(l?.result),r.onabort=()=>n(r.error)})}function ya(){return J("readonly",e=>e.getAll())}function wa(e){return J("readwrite",t=>e.forEach(a=>t.put(a)))}function ka(e){return J("readwrite",t=>t.delete(e))}function xa(){return J("readwrite",e=>e.clear())}function za(){return J("readonly",e=>e.get("background"),Te)}function Ma(e){return J("readwrite",t=>t.put(e,"background"),Te)}function Sa(){return J("readwrite",e=>e.delete("background"),Te)}async function kt(e,t){if(e.type&&!e.type.startsWith("image/"))throw new Error("Not an image");const a=await createImageBitmap(e),o=Math.min(1,t/Math.max(a.width,a.height)),i=document.createElement("canvas");i.width=Math.max(1,Math.round(a.width*o)),i.height=Math.max(1,Math.round(a.height*o)),i.getContext("2d").drawImage(a,0,0,i.width,i.height),a.close();const n=await new Promise(r=>i.toBlob(r,"image/webp",.87));if(!n)throw new Error("Photo encoding failed");return n}async function La(e,t){const a=await kt(e,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),i=>i.toString(16)).join("-"),name:e.name,order:t,blob:a}}const Ge="feedback@example.com",Ve={track1:"audio/silent-night.mp3",track2:"audio/away-in-a-manger.mp3",track3:"audio/o-christmas-tree.mp3"},Ca={appTitle:{en:"Particle Christmas Tree",zh:"粒子圣诞树"},languageToggle:{en:"中文",zh:"EN"},privacyNote:{en:"Runs locally. Your photos are never uploaded.",zh:"纯本地运行，照片不会上传。"}},Ea={heading:{en:"Make a Christmas Tree",zh:"送你一棵圣诞树"},subheading:{en:"Add a name, a short note, and a few photos to wrap it up.",zh:"写上名字和祝福，再放几张照片就好。"},toLabel:{en:"To",zh:"送给"},toPlaceholder:{en:"Name or nickname",zh:"TA 的名字或昵称"},messageLabel:{en:"Message",zh:"祝福语"},messagePlaceholder:{en:"Write a short note…",zh:"写几句想说的话…"},pickBlessing:{en:"Pick a template",zh:"选一句祝福"},closeTemplates:{en:"Hide templates",zh:"收起模板"},addPhotosLabel:{en:"Add photos",zh:"添加照片"},addPhotosHint:{en:"Optional. Pick multiple photos—stored only in this browser.",zh:"可选，支持多选。照片只保存在当前浏览器里。"},photoCount:{en:"{count} photos added",zh:"已添加 {count} 张照片"},photoCountSingle:{en:"1 photo added",zh:"已添加 1 张照片"},removePhoto:{en:"Remove photo",zh:"移除照片"},clearPhotos:{en:"Clear all",zh:"清空"},noPhotosYet:{en:"No photos yet",zh:"暂未添加照片"},storageError:{en:"Could not save photos in this browser. Try fewer or smaller images.",zh:"浏览器未能保存照片，请减少数量或换小一点的图片。"},enterButton:{en:"Enter",zh:"进入圣诞树"}},Ta={title:{en:"Merry Christmas",zh:"圣诞快乐"},subtitle:{en:"Made this little light for you.",zh:"给你点了一棵会发光的树。"},subtitleAlternatives:[{en:"Made this little light for you.",zh:"给你点了一棵会发光的树。"},{en:"Hope tonight feels warm and slow.",zh:"愿今晚温暖又轻松。"},{en:"A small tree, a few good memories.",zh:"一棵小树，几段好时光。"}],toPrefix:{en:"To: {name}",zh:"致：{name}"},defaultName:{en:"You",zh:"你"},skipButton:{en:"Skip",zh:"跳过"},replayButton:{en:"Replay intro",zh:"重播开场"}},Pa={title:{en:"Controls",zh:"控制面板"},collapse:{en:"Hide panel",zh:"收起面板"},expand:{en:"Show panel",zh:"展开面板"},treeColor:{label:{en:"Tree colour",zh:"树色"},presets:{roseGold:{en:"Rose gold",zh:"玫瑰金"},aurora:{en:"Aurora",zh:"极光"},iceBlue:{en:"Ice blue",zh:"冰蓝"},champagneGold:{en:"Champagne gold",zh:"香槟金"},candy:{en:"Candy",zh:"糖果"},custom:{en:"Custom",zh:"自定义"}},customStart:{en:"Color 1",zh:"渐变色 1"},customEnd:{en:"Color 2",zh:"渐变色 2"},glow:{en:"Glow",zh:"光晕"}},particleCount:{label:{en:"Particles",zh:"粒子数量"},hint:{en:"5k–60k. Lower it if playback feels choppy.",zh:"范围 5k–60k，卡顿时可适当调低。"}},background:{label:{en:"Background",zh:"背景"},snow:{en:"Snow",zh:"雪夜"},nightSky:{en:"Night sky",zh:"星空"},logCabin:{en:"Log cabin",zh:"小木屋"},uploadCustom:{en:"Upload your own background",zh:"上传自定义背景"},removeCustom:{en:"Remove",zh:"移除"},customHint:{en:"Saved only on this device and never uploaded.",zh:"仅保存在本地，不会上传。"}},interactionMode:{label:{en:"Interaction",zh:"互动方式"},gesture:{en:"Gesture",zh:"手势"},mouse:{en:"Mouse",zh:"鼠标"}},actions:{heart:{en:"Heart",zh:"爱心"},heartActive:{en:"Back to tree",zh:"恢复成树"},burst:{en:"Burst",zh:"散开"},gather:{en:"Gather",zh:"聚拢"},resetView:{en:"Reset view",zh:"重置视角"},editCard:{en:"Edit card",zh:"修改贺卡"}},zoomHint:{en:"Scroll wheel always zooms in and out.",zh:"随时可用滚轮缩放视角。"}},$a={sectionTitle:{en:"Gesture tips",zh:"手势说明"},holdHint:{en:"Hold each gesture for ~0.3 s to trigger.",zh:"每个手势保持约 0.3 秒触发。"},tips:{openPalm:{en:"Open palm to burst the tree",zh:"张开手掌，散开圣诞树"},fist:{en:"Make a fist to gather the tree back",zh:"握拳，让粒子聚回圣诞树"},peace:{en:"V sign to form a heart",zh:"比个耶（V），变成爱心"},indexFinger:{en:"After bursting, point with one finger to pick a photo",zh:"散开后，伸出食指移动光标选中照片"},openPalmPhoto:{en:"With a photo selected, open palm to enlarge it",zh:"选中照片后张开手掌，放大查看"},fistClosePhoto:{en:"Make a fist to close the photo",zh:"握拳关闭照片"}},camera:{label:{en:"Camera preview",zh:"摄像头预览"},privacyHint:{en:"Processed locally. Video never leaves your device.",zh:"仅本地识别手势，画面不会上传。"},starting:{en:"Starting camera…",zh:"正在开启摄像头…"},ready:{en:"Camera ready — show a hand",zh:"摄像头已就绪，请伸出单手"},denied:{en:"Camera access denied. Allow it in your browser or switch to Mouse mode.",zh:"摄像头权限被拒绝，请在浏览器中允许或切到鼠标模式。"},unavailable:{en:"No camera detected. Switched to Mouse mode.",zh:"未检测到摄像头，已切到鼠标模式。"},httpsRequired:{en:"Camera needs HTTPS. Switch to Mouse mode for now.",zh:"摄像头需要 HTTPS 环境，请先使用鼠标模式。"}}},Aa={sectionTitle:{en:"Mouse tips",zh:"鼠标说明"},tips:{doubleClick:{en:"Double-click to burst or gather the tree",zh:"双击让树散开或聚拢"},clickPhoto:{en:"Click a photo orb to enlarge it",zh:"点击照片球放大查看"},clickOutside:{en:"Click outside to close the photo",zh:"点击空白处关闭照片"},rightClick:{en:"Right-click to toggle the heart shape",zh:"右键切换爱心形状"},wheelZoom:{en:"Scroll wheel to zoom in and out",zh:"滚轮缩放远近"}}},Ha={close:{en:"Close",zh:"关闭"},previous:{en:"Previous",zh:"上一张"},next:{en:"Next",zh:"下一张"},counter:{en:"{current} / {total}",zh:"{current} / {total}"},emptyHint:{en:"No photos yet. Add some from Edit card.",zh:"还没有照片，点「修改贺卡」即可添加。"}},Ra={wordmark:{en:"Jingluoyun",zh:"Jingluoyun"},credit:{en:"Made by Jingluoyun",zh:"Jingluoyun 出品"},creditOptions:[{en:"Made by Jingluoyun",zh:"Jingluoyun 出品"},{en:"A Jingluoyun project",zh:"Jingluoyun 作品"}]},Oa={label:{en:"Music",zh:"音乐"},importAudio:{en:"Import audio",zh:"导入音频"},importHint:{en:"Audio stays on this device and is never uploaded.",zh:"音频仅在本地播放，不会上传。"},play:{en:"Play",zh:"播放"},pause:{en:"Pause",zh:"暂停"},volume:{en:"Volume",zh:"音量"},removeCustom:{en:"Remove audio",zh:"移除音频"},track1:{en:"Silent Night",zh:"平安夜"},track2:{en:"Away in a Manger",zh:"马槽圣婴"},track3:{en:"O Christmas Tree",zh:"圣诞树"}},Ia={disclaimer:{en:"Free personal tool, runs locally—photos and audio are never uploaded; user content is your own responsibility.",zh:"免费个人小工具，纯本地运行，照片与音频不会上传，用户内容由使用者自行负责。"},copyright:{en:"© 2026 Jingluoyun",zh:"© 2026 Jingluoyun"},oneLiner:{en:"Free personal tool, runs locally—photos and audio are never uploaded; user content is your own responsibility. © 2026 Jingluoyun",zh:"免费个人小工具，纯本地运行，照片与音频不会上传，用户内容由使用者自行负责。© 2026 Jingluoyun"}},Da={openButton:{en:"Feedback",zh:"反馈"},title:{en:"Share feedback",zh:"意见与建议"},description:{en:"Spotted a bug or have an idea? Send a quick note—I read every email.",zh:"遇到问题或有好点子？欢迎发邮件告诉我，每封我都会看。"},copyEmail:{en:"Copy email",zh:"复制邮箱"},sendEmail:{en:"Send email",zh:"发送邮件"},copiedToast:{en:"Email copied",zh:"邮箱已复制"},close:{en:"Close",zh:"关闭"}},Ba={meta:Ca,landing:Ea,intro:Ta,panel:Pa,gesture:$a,mouse:Aa,photoViewer:Ha,splash:Ra,music:Oa,footer:Ia,feedback:Da},Fa={friend:{en:"Friend",zh:"朋友"},partner:{en:"Partner",zh:"恋人"},family:{en:"Family",zh:"家人"},colleague:{en:"Colleague",zh:"同事"}},Ua=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],_={categories:Fa,templates:Ua},Je={roseGold:["#e64281","#ffe0a5"],aurora:["#3bd6b2","#b597ff"],iceBlue:["#3875ea","#aaf3ff"],champagneGold:["#d7853f","#fff1b4"],candy:["#f252a7","#95e7ff"]},we={snow:"snow",night:"nightSky",cabin:"logCabin"},Va={"landing.uploading":["Preparing photos…","正在处理照片…"],"landing.photoError":["Some files could not be opened as photos.","有些文件无法作为照片打开。"],"landing.dropPhotos":["Click to browse or drop photos here","点击选择或将照片拖到这里"],"gesture.camera.enable":["Enable camera","启用摄像头"],"gesture.camera.initializationFailed":["Hand tracking could not start. Mouse mode is available.","无法启动手势识别，已切到鼠标模式。"],"scene.title":["Interactive Christmas tree","互动圣诞树"],"scene.tree":["Tree","圣诞树"],"scene.heart":["Heart","爱心"],"scene.cloud":["Memories","回忆"],"scene.webgl":["This browser could not start 3D rendering. Try a browser with WebGL 2 enabled.","浏览器无法启动 3D 渲染，请启用 WebGL 2。"],"scene.doubleClick":["Double-click","双击"],"scene.rightClick":["Right-click","右键"],"scene.scroll":["Scroll to zoom","滚轮缩放"],"scene.photoViewer":["Photo viewer","照片查看器"],"splash.skip":["Click to continue","点击继续"],"feedback.copyFailed":["Select the address to copy it.","请选择并复制邮箱地址。"],"music.unavailable":["This audio could not be played.","无法播放此音频。"],"music.credits":["Music CC0","音乐 CC0"],"panel.background.custom":["Custom","自定义"],"panel.background.error":["Could not save the background image.","无法保存背景图片。"],"gesture.tips.moveHand":["Move one hand to orbit the tree. Hold a pose still to act.","移动单手以环绕圣诞树。保持手势静止以触发操作。"],"gesture.tips.scaleHands":["Move two hands apart or together to resize the tree.","将双手张开或靠拢可调整圣诞树大小。"]};function ja(e,t,a={}){const o=Va[t],i=t.split(".").reduce((r,l)=>r?.[l],Ba);return(o?o[e==="zh"?1:0]:i?.[e]??"").replace(/\{(\w+)\}/g,(r,l)=>a[l]??"")}const qa={sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function g(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${qa[e]}</svg>`}const k=e=>`<span data-text="${e}"></span>`,P=(e,t,a)=>`<button type="button" class="icon-button" id="${e}" data-label="${a}">${g(t)}</button>`;function Wa(){return`
    <div class="backdrops" aria-hidden="true">
      ${Object.keys(we).map(e=>`<div class="backdrop" data-background-image="${e}"></div>`).join("")}
      <div class="backdrop" id="custom-backdrop" data-background-image="custom"></div>
    </div>
    <header class="topbar">
      <div class="wordmark">${g("sparkle")}<span>Everlight</span></div>
      <div class="top-actions">
        <button type="button" id="edit-card" class="quiet-button" hidden>${g("edit")}${k("panel.actions.editCard")}</button>
        <button type="button" id="locale" class="quiet-button language" data-label="meta.languageToggle">${g("globe")}${k("meta.languageToggle")}</button>
        <button type="button" id="feedback" class="quiet-button" aria-haspopup="dialog">${g("email")}${k("feedback.openButton")}</button>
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
          <div class="greeting-rule" aria-hidden="true">${g("sparkle")}</div>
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
              <button type="button" id="templates" class="text-button" aria-haspopup="dialog">${g("sparkle")}${k("landing.pickBlessing")}</button>
            </div>
            <textarea id="message" rows="3" maxlength="600" data-placeholder="landing.messagePlaceholder"></textarea>
          </div>
          <div class="photo-field">
            <input id="photo-input" type="file" accept="image/*" multiple data-label="landing.addPhotosLabel" />
            <button type="button" id="dropzone" class="dropzone" data-label="landing.addPhotosLabel" data-title="landing.addPhotosHint">
              <span class="dropzone-icon">${g("image")}</span>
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
          <button type="submit" id="enter" class="enter-button" disabled>${k("landing.enterButton")}${g("arrow")}</button>
        </form>
        <p class="privacy">${g("lock")}${k("meta.privacyNote")}</p>
      </section>
      <section id="letter" class="letter" aria-labelledby="christmas-title" hidden>
        <div class="greeting-rule" aria-hidden="true">${g("sparkle")}</div>
        <h1 id="christmas-title" data-text="intro.title"></h1>
        <div class="letter-body" id="letter-body" aria-live="off">
          <h2 id="letter-to"></h2>
          <p id="letter-message" tabindex="0"></p>
        </div>
        <button type="button" id="replay" class="text-button">${g("replay")}${k("intro.replayButton")}</button>
      </section>
      <aside id="controls" class="controls" aria-labelledby="control-title" hidden>
        <div class="control-header">
          <h2 id="control-title">${g("sliders")}${k("panel.title")}</h2>
          ${P("collapse","right","panel.collapse")}
        </div>
        <div id="control-body" class="control-body">
          <section class="control-section">
            <h3 data-text="panel.treeColor.label"></h3>
            <div id="presets" class="presets">
              ${Object.entries(Je).map(([e,t])=>`<button type="button" class="preset" data-preset="${e}" aria-pressed="false">
                  <i style="--swatch: linear-gradient(135deg, ${t[0]}, ${t[1]})"></i>
                  ${k(`panel.treeColor.presets.${e}`)}
                </button>`).join("")}
              <button type="button" class="preset" data-preset="custom" aria-pressed="false"><i id="custom-swatch"></i>
                ${k("panel.treeColor.presets.custom")}
              </button>
            </div>
            <div id="custom-colors" class="custom-colors" hidden>
              <label><input id="color-low" type="color" />${k("panel.treeColor.customStart")}</label>
              <label><input id="color-high" type="color" />${k("panel.treeColor.customEnd")}</label>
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
              ${Object.entries(we).map(([e,t])=>`<button type="button" data-background="${e}" aria-pressed="false">
                  <span class="background-thumb ${e}">${g(e==="night"?"moon":e)}</span>
                  ${k(`panel.background.${t}`)}
                </button>`).join("")}
              <button type="button" id="use-background" data-background="custom" aria-pressed="false" hidden>
                <span class="background-thumb" id="custom-thumb">${g("image")}</span>
                ${k("panel.background.custom")}
              </button>
            </div>
            <div class="media-actions">
              <button type="button" id="import-background" class="text-button" data-title="panel.background.customHint">${g("image")}${k("panel.background.uploadCustom")}</button>
              <button type="button" id="remove-background" class="text-button" data-text="panel.background.removeCustom" hidden></button>
              <input id="background-input" type="file" accept="image/*" hidden />
            </div>
            <p id="background-status" class="status-line" role="status" hidden></p>
          </section>
          <section class="control-section">
            <h3 data-text="panel.interactionMode.label"></h3>
            <div class="segmented">
              <button type="button" id="mouse-mode" aria-pressed="true">${g("mouse")}${k("panel.interactionMode.mouse")}</button>
              <button type="button" id="gesture-mode" aria-pressed="false">${g("hand")}${k("panel.interactionMode.gesture")}</button>
            </div>
            <p id="camera-error" role="status" class="status-line" hidden></p>
          </section>
          <div class="control-actions">
            <button type="button" id="heart-action" class="action-button">${g("heart")}<span></span></button>
            <button type="button" id="burst-action" class="action-button">${g("burst")}<span></span></button>
          </div>
          <section class="control-section music" aria-labelledby="music-title">
            <h3 id="music-title" data-text="music.label"></h3>
            <div class="music-player">
              ${P("music-toggle","play","music.play")}
              <select id="music-track" data-label="music.label">
                ${Object.keys(Ve).map(e=>`<option value="${e}" data-text="music.${e}"></option>`).join("")}
                <option value="custom" id="custom-track" hidden></option>
              </select>
            </div>
            <label class="music-volume">${g("volume")}<input id="music-volume" type="range" min="0" max="100" value="40" data-label="music.volume" /></label>
            <div class="media-actions">
              <button type="button" id="import-audio" class="text-button" data-title="music.importHint">${k("music.importAudio")}</button>
              <button type="button" id="remove-audio" class="text-button" data-text="music.removeCustom" hidden></button>
              <input id="audio-input" type="file" accept="audio/*,.mp3,.ogg,.wav,.m4a,.flac,.aac,.opus" hidden />
            </div>
            <p id="music-status" class="status-line" role="status" hidden></p>
            <audio id="music-audio" preload="none"></audio>
          </section>
        </div>
      </aside>
      ${P("expand-controls","left","panel.expand")}
      <div id="stage-footer" class="stage-footer" hidden>
        <button type="button" id="skip" class="quiet-button" data-text="intro.skipButton" hidden></button>
        <p id="no-photos-hint" class="no-photos-hint" data-text="photoViewer.emptyHint" hidden></p>
        <div id="scene-hud" class="scene-hud">
          <span class="scene-state" id="scene-state"></span>
          <span id="mouse-hints">
            <span data-title="mouse.tips.doubleClick" data-text="scene.doubleClick"></span>
            <span data-title="mouse.tips.rightClick" data-text="scene.rightClick"></span>
          </span>
          <span class="zoom-hint" data-title="panel.zoomHint">${g("mouse")}${k("scene.scroll")}</span>
          ${P("reset-zoom","refresh","panel.actions.resetView")}
        </div>
      </div>
      <section id="camera-preview" class="camera-preview" hidden>
        <video id="camera-video" autoplay muted playsinline data-label="gesture.camera.label"></video>
        <div class="camera-caption"><i></i><span id="camera-state" role="status"></span>${P("gesture-tips","help","gesture.sectionTitle")}</div>
      </section>
    </main>
    <footer class="site-footer">
      ${k("footer.oneLiner")}
      <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer" data-text="music.credits"></a>
    </footer>
    <button type="button" id="splash" class="splash" data-label="splash.skip">
      <canvas id="splash-lights" aria-hidden="true"></canvas>
      <span class="splash-lockup"><span class="splash-wordmark" data-text="splash.wordmark"></span>
        <span class="splash-credit" data-text="splash.credit"></span></span>
      <span class="splash-skip" data-text="splash.skip"></span>
    </button>
    <dialog id="blessing-dialog" class="sheet">
      <div class="sheet-inner">
        <header><h2 data-text="landing.pickBlessing"></h2>${P("blessing-close","close","photoViewer.close")}</header>
        <div id="blessing-list" class="blessing-list">
          ${Object.keys(_.categories).map(e=>`
            <section><h3 data-category="${e}"></h3>
            ${_.templates.filter(t=>t.category===e).map(t=>`<button type="button" data-template="${t.id}"><strong></strong><small></small></button>`).join("")}
            </section>`).join("")}
        </div>
      </div>
    </dialog>
    <dialog id="feedback-dialog" class="sheet feedback-dialog" aria-labelledby="feedback-title">
      <div class="sheet-inner">
        <header><h2 id="feedback-title" data-text="feedback.title"></h2>${P("feedback-close","close","feedback.close")}</header>
        <p data-text="feedback.description"></p>
        <a id="feedback-address" class="feedback-address"></a>
        <div class="feedback-actions">
          <button type="button" id="feedback-copy" class="quiet-button" data-text="feedback.copyEmail"></button>
          <a id="feedback-send" class="quiet-button" data-text="feedback.sendEmail"></a>
        </div>
        <p id="feedback-status" class="status-line" role="status" hidden></p>
      </div>
    </dialog>
    <dialog id="camera-dialog" class="sheet camera-dialog">
      <div class="sheet-inner">
        <header><h2 data-text="gesture.camera.label"></h2>${P("camera-close","close","photoViewer.close")}</header>
        <p data-text="gesture.camera.privacyHint"></p>
        <button type="button" id="enable-camera" class="enter-button">${k("gesture.camera.enable")}${g("video")}</button>
      </div>
    </dialog>
    <dialog id="tips-dialog" class="sheet camera-dialog">
      <div class="sheet-inner">
        <header><h2 data-text="gesture.sectionTitle"></h2>${P("tips-close","close","photoViewer.close")}</header>
        <p data-text="gesture.holdHint"></p>
        <ul>${["openPalm","fist","peace","indexFinger","openPalmPhoto","fistClosePhoto","moveHand","scaleHands"].map(e=>`<li data-text="gesture.tips.${e}"></li>`).join("")}</ul>
      </div>
    </dialog>
    <dialog id="photo-dialog" class="photo-dialog" data-label="scene.photoViewer">
      <div class="viewer-shell">
        ${P("photo-close","close","photoViewer.close")}
        <figure class="photo-frame">
          <div class="photo-mat"><img id="viewer-image" alt="" /></div>
          <span class="corner tl">${g("sparkle")}</span><span class="corner tr">${g("sparkle")}</span>
          <span class="corner bl">${g("sparkle")}</span><span class="corner br">${g("sparkle")}</span>
        </figure>
        <div class="viewer-nav">
          ${P("photo-previous","left","photoViewer.previous")}
          <output id="photo-counter"></output>
          ${P("photo-next","right","photoViewer.next")}
        </div>
      </div>
    </dialog>`}function Na(e,t,a){const o=e("music-audio"),i=e("music-track"),n=e("music-toggle"),r=e("music-volume"),l=e("audio-input"),c=e("music-status"),d=e("custom-track"),p=e("remove-audio"),h=Object.keys(Ve);let m,u=!1;function v(){const f=!o.paused&&!o.ended?"pause":"play",L=t(`music.${f}`);n.innerHTML=g(f),n.setAttribute("aria-label",L),n.title=L,c.hidden=!u,c.textContent=u?t("music.unavailable"):""}async function S(){o.getAttribute("src")||z(i.value);const w=o.src;try{await o.play(),o.src===w&&(u=!1)}catch(f){o.src===w&&f.name!=="AbortError"&&(u=!0)}v()}function z(w,f=!1){u=!1,i.value=w,o.src=w==="custom"?m:a(Ve[w]),f&&S(),v()}const T=()=>{o.volume=Number(r.value)/100,r.style.setProperty("--progress",`${r.value}%`)};return T(),r.addEventListener("input",T),n.addEventListener("click",()=>{o.paused||o.ended?S():o.pause()}),i.addEventListener("change",()=>z(i.value,!o.paused)),e("import-audio").addEventListener("click",()=>l.click()),l.addEventListener("change",()=>{const[w]=l.files;if(l.value="",!w)return;const f=m;m=URL.createObjectURL(w),d.textContent=w.name,d.hidden=p.hidden=!1,z("custom",!o.paused),f&&URL.revokeObjectURL(f)}),p.addEventListener("click",()=>{i.value==="custom"&&z(h[0],!o.paused),URL.revokeObjectURL(m),m=void 0,d.hidden=p.hidden=!0,e("import-audio").focus()}),o.addEventListener("play",v),o.addEventListener("pause",v),o.addEventListener("error",()=>{u=!0,v()}),o.addEventListener("ended",()=>{const w=h.indexOf(i.value);z(w===-1?"custom":h[(w+1)%h.length],!0)}),{update:v,pause:()=>o.pause()}}const _a=3300;function Ga(e,t,a,o){if(o){e.hidden=!0;return}const i=t.getContext("2d"),n=_e(430121),r=Array.from({length:160},()=>({angle:n()*Math.PI*2,reach:.17+n()**.62*1.05,lag:n()*.36,size:.55+n()**3*2.1,length:5+n()**2*126,tint:n()>.84?"240,118,146":"255,205,139"})),l=performance.now();let c,d=0,p=0,h=!1;const m=()=>{if(!h){h=!0,e.classList.add("splash-leaving"),e.disabled=!0;for(const v of a)v.inert=!1;cancelAnimationFrame(c),setTimeout(()=>{e.hidden=!0},440)}};for(const v of a)v.inert=!0;e.addEventListener("click",m,{once:!0}),e.addEventListener("keydown",v=>{v.key==="Escape"&&m()});const u=v=>{const S=Math.max(0,(v-l)/_a);if(S>=1){m();return}if(d!==e.clientWidth||p!==e.clientHeight){d=e.clientWidth,p=e.clientHeight;const f=Math.min(devicePixelRatio,1.4);t.width=d*f,t.height=p*f,i.setTransform(f,0,0,f,0,0)}i.clearRect(0,0,d,p),i.globalCompositeOperation="lighter";const z=d/2,T=p*.495,w=Math.min(d,p)*.64;for(const f of r){const L=Math.max(0,(S-f.lag*.47)/(1-f.lag*.47)),V=Math.sin(Math.PI*L)*(1-L*.55);if(V<=0)continue;const A=(1-Math.exp(-L*4))*f.reach*w,D=f.angle+(1-L)*.45,X=Math.cos(D),j=Math.sin(D),Z=z+X*A,Ie=T+j*A*.57,tt=Math.min(A,f.length*(1-L)),at=Z-X*tt,ot=Ie-j*tt*.57,De=i.createLinearGradient(at,ot,Z,Ie);De.addColorStop(0,`rgba(${f.tint},0)`),De.addColorStop(1,`rgba(${f.tint},${Math.min(1,V*1.5)})`),i.strokeStyle=De,i.lineWidth=f.size,i.beginPath(),i.moveTo(at,ot),i.lineTo(Z,Ie),i.stroke()}c=requestAnimationFrame(u)};c=requestAnimationFrame(u)}const M=document.querySelector("#app");M.innerHTML=Wa();const s=e=>document.getElementById(e),H=s("stage"),pe=s("recipient"),F=s("message"),oe=s("orbs"),ie=s("photo-dialog"),Ja=s("camera-video"),ne=s("hand-cursor"),je=s("controls"),xt=matchMedia("(prefers-reduced-motion: reduce)"),zt="everlight-letter",Mt="everlight-background",St=e=>new URL(`/everlight/${e}`,document.baseURI).href;function Ya(){try{const e=JSON.parse(localStorage.getItem(zt));return e&&typeof e=="object"?e:{}}catch{return{}}}const se=Ya();let C=se.language==="zh"?"zh":"en";pe.value=typeof se.to=="string"?se.to.slice(0,64):"";F.value=typeof se.message=="string"?se.message.slice(0,600):"";let Pe=_.templates.find(e=>e.id===se.template&&e[C]===F.value)?.id??null,G="landing",E="tree",Lt="roseGold",$e="snow",I="mouse",re=vt,ke,he="",ce="",O="",x=[],Ae=null,xe=null,Y=!1,qe="",We="",W,Fe=!1,b,te=!1,Q,de="",ye=!1,ae="";const Ct=Na(s,y,St);function me(){try{localStorage.setItem(zt,JSON.stringify({language:C,to:pe.value,message:F.value,template:Pe}))}catch{}}function y(e,t){return ja(C,e,t)}function Et(){document.documentElement.lang=C==="zh"?"zh-CN":"en",document.title=`Everlight · ${y("meta.appTitle")}`,M.querySelectorAll("[data-text]").forEach(a=>{a.textContent=y(a.dataset.text)}),M.querySelectorAll("[data-label]").forEach(a=>a.setAttribute("aria-label",y(a.dataset.label))),M.querySelectorAll("[data-title]").forEach(a=>{a.title=y(a.dataset.title)}),M.querySelectorAll(".icon-button[data-label]").forEach(a=>{a.title=y(a.dataset.label)}),M.querySelectorAll("[data-placeholder]").forEach(a=>{a.placeholder=y(a.dataset.placeholder)});const e=y("landing.heading"),t=s("landing-title");if(C==="en"&&e.endsWith("Christmas Tree")){const a=document.createElement("em");a.textContent="Christmas Tree",t.replaceChildren(e.slice(0,-14),a)}else t.textContent=e;M.querySelectorAll("[data-category]").forEach(a=>{a.textContent=_.categories[a.dataset.category][C]}),M.querySelectorAll("[data-template]").forEach(a=>{const o=_.templates.find(i=>i.id===a.dataset.template);a.querySelector("strong").textContent=o.label[C],a.querySelector("small").textContent=o[C]}),Tt(),Se(),Re(),Pt(),He(),ze(),et(),Ct.update()}function Ye(e){G=e,M.dataset.screen=e;const t=e==="landing";s("landing").hidden=!t,s("letter").hidden=t,je.hidden=t,s("stage-footer").hidden=t,s("edit-card").hidden=t,He(),t&&(N("tree"),Oe(),Ct.pause())}function N(e){E=e,H.dataset.shape=e,b?.setState(e),ge(null),Tt()}function Tt(){const e=E==="heart",t=E==="cloud";s("heart-action").setAttribute("aria-pressed",String(e)),s("burst-action").setAttribute("aria-pressed",String(t)),s("heart-action").lastElementChild.textContent=y(e?"panel.actions.heartActive":"panel.actions.heart"),s("burst-action").lastElementChild.textContent=y(t?"panel.actions.gather":"panel.actions.burst"),s("scene-state").innerHTML=`${g(e?"heart":t?"burst":"tree")}<span></span>`,s("scene-state").lastElementChild.textContent=y(`scene.${E}`),oe.inert=E==="tree",s("no-photos-hint").hidden=E!=="cloud"||!!x.length}function He(){je.classList.toggle("collapsed",te),je.inert=te||G==="landing";const e=s("expand-controls");e.inert=!te||G==="landing",e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls","controls"),s("collapse").setAttribute("aria-expanded","true"),s("collapse").setAttribute("aria-controls","controls"),M.classList.toggle("panel-collapsed",te)}function Pt(){s("particle-output").value=new Intl.NumberFormat(C==="zh"?"zh-CN":"en").format(re);const e=s("particle-count");e.value=re,e.style.setProperty("--progress",`${(re-5e3)/(be-5e3)*100}%`),b?.setCount(re)}function Xe(e,t=!1){Lt=e;const a=[s("color-low").value,s("color-high").value],o=Je[e]??a;document.querySelectorAll("[data-preset]").forEach(i=>{i.setAttribute("aria-pressed",String(i.dataset.preset===e))}),s("custom-colors").hidden=e!=="custom",s("custom-swatch").style.setProperty("--swatch",`linear-gradient(135deg, ${a.join(", ")})`),b?.setColors(...o,t)}function ue(e,t=!1){if($e=e,M.dataset.background=e,M.querySelectorAll("button[data-background]").forEach(a=>{a.setAttribute("aria-pressed",String(a.dataset.background===e))}),b?.setBackground(e),t)try{localStorage.setItem(Mt,e)}catch{}}function ze(){const e=!!Q;s("use-background").hidden=s("remove-background").hidden=!e,s("import-background").disabled=s("remove-background").disabled=ye,s("background-status").hidden=!de,s("background-status").textContent=de?y(de):""}function Ne(e){Q&&URL.revokeObjectURL(Q),Q=e?URL.createObjectURL(e):void 0;for(const t of["custom-backdrop","custom-thumb"])s(t).style.backgroundImage=Q?`url("${Q}")`:"";ze()}function $t(){try{return localStorage.getItem(Mt)}catch{return null}}const Xa=za().then(e=>{e&&(Ne(e),$t()==="custom"&&ue("custom"))}).catch(()=>{});async function At(e){if(!ye){ye=!0,de="",ze();try{if(await Xa,e){const t=await kt(e,1920);await Ma(t),Ne(t),ue("custom",!0)}else await Sa(),$e==="custom"&&ue("snow",!0),Ne(),s("import-background").focus()}catch{de="panel.background.error"}finally{ye=!1,ze()}}}function Ht(e){return{...e,url:URL.createObjectURL(e.blob)}}function Re(){const e=x.length===1?y("landing.photoCountSingle"):y("landing.photoCount",{count:x.length});s("photo-count").textContent=e,s("photo-tray").hidden=!x.length,s("no-photos-hint").hidden=E!=="cloud"||!!x.length,s("landing-status").textContent=O?y(O):"",s("landing-status").hidden=!O,M.querySelectorAll("[data-remove]").forEach(t=>{const a=x.find(i=>i.id===t.dataset.remove),o=`${y("landing.removePhoto")} · ${a.name}`;t.title=o,t.setAttribute("aria-label",o)}),It()}function Ze(){const e=document.createDocumentFragment(),t=document.createDocumentFragment();for(const a of x){const o=document.createElement("div");o.className="thumbnail";const i=new Image;i.src=a.url,i.alt="";const n=document.createElement("button");n.type="button",n.dataset.remove=a.id,n.innerHTML=g("close"),o.append(i,n),e.append(o);const r=document.createElement("button");r.type="button",r.className="orb",r.dataset.photo=a.id,r.setAttribute("aria-label",a.name);const l=new Image;l.src=a.url,l.alt="";const c=document.createElement("span");c.className="orb-mat",c.append(l),r.append(c);for(const d of["tl","tr","bl","br"]){const p=document.createElement("span");p.className=`orb-corner ${d}`,p.innerHTML=g("sparkle"),r.append(p)}t.append(r)}s("thumbnails").replaceChildren(e),oe.replaceChildren(t),b?.setOrbs(Array.from(oe.children)),Re()}const Za=ya().then(e=>{x=e.sort((t,a)=>t.order-a.order).map(Ht),Ze()}).catch(()=>{O="landing.storageError",Re()});async function Rt(e){if(Fe||!e.length)return;const t=Array.from(e);Fe=!0,s("dropzone").disabled=!0,O="landing.uploading",Re();try{await Za;const a=[],o=Date.now();for(const[i,n]of t.entries())try{a.push(await La(n,o+i))}catch{}a.length&&(await wa(a),x.push(...a.map(Ht))),O=a.length===t.length?"":"landing.photoError"}catch{O="landing.storageError"}finally{Fe=!1,s("dropzone").disabled=!1,s("photo-input").value="",Ze()}}async function Ot(e){try{e?await ka(e):await xa(),x=x.filter(t=>e&&t.id!==e?!0:(URL.revokeObjectURL(t.url),!1)),O=""}catch{O="landing.storageError"}Ze()}function It(){const e=x.findIndex(o=>o.id===Ae);if(e<0)return;const t=x[e],a=s("viewer-image");a.src!==t.url&&(a.src=t.url),a.alt=t.name,s("photo-counter").value=y("photoViewer.counter",{current:e+1,total:x.length}),s("photo-previous").disabled=s("photo-next").disabled=x.length<2}function Ke(e){x.some(t=>t.id===e)&&(Ae=e,It(),ie.open||ie.showModal())}function Me(e){const t=x.findIndex(a=>a.id===Ae);t<0||Ke(x[(t+e+x.length)%x.length].id)}function ge(e){if(xe!==e){xe=e;for(const t of oe.children)t.classList.toggle("highlighted",t.dataset.photo===e)}}function Dt(){qe=y("intro.toPrefix",{name:pe.value.trim()||y("intro.defaultName")}),We=F.value.trim()||y("intro.subtitle");const e=new Intl.Segmenter(C,{granularity:"grapheme"}),t=a=>Array.from(e.segment(a),({segment:o})=>o);W={elapsed:W?.elapsed??0,rendered:-1,to:t(qe),body:t(We)}}function U(e=!0){Y=!1,s("letter-to").textContent=qe,s("letter-message").textContent=We,s("skip").hidden=!0,s("letter").classList.remove("typing"),e&&b?.finishIntro()}function Bt(){if(N("tree"),b?.startIntro(),W=void 0,Dt(),xt.matches){U();return}Y=!0,s("letter-to").textContent="",s("letter-message").textContent="",s("letter").classList.add("typing"),s("skip").hidden=!1}function Ka(e){if(!Y)return;W.elapsed+=e*1e3;const{elapsed:t,to:a,body:o}=W,i=a.length+o.length,n=Math.min(3300,Math.max(1200,i*26)),r=Math.max(0,Math.min(1,(t-620)/n)),l=Math.floor(r*i);l!==W.rendered&&(W.rendered=l,s("letter-to").textContent=a.slice(0,l).join(""),s("letter-message").textContent=o.slice(0,Math.max(0,l-a.length)).join("")),r===1&&b.intro===1&&U(!1)}function Ft(){Y&&U(),N(E==="heart"?"tree":"heart")}function Ut(){Y&&U(),N(E==="cloud"?"tree":"cloud")}function Se(){const e=I==="gesture";s("mouse-mode").setAttribute("aria-pressed",String(!e)),s("gesture-mode").setAttribute("aria-pressed",String(e)),s("camera-preview").hidden=!e,s("mouse-hints").hidden=e,s("camera-state").textContent=he?y(`gesture.camera.${he}`):"",s("camera-error").hidden=!ce,s("camera-error").textContent=ce?y(`gesture.camera.${ce}`):""}function Qa(e){if(e==="fist"&&ie.open){ie.close();return}document.querySelector("dialog[open]")||(Y&&U(),e==="palm"&&E==="cloud"&&xe?Ke(xe):e==="palm"?N("cloud"):e==="peace"?N("heart"):e==="fist"&&N("tree"))}const Le=new yt(ge),Qe=new fa({onPose:Qa,onOrbit:(e,t)=>b?.orbitBy(e,t),onScale:e=>b?.scaleBy(e),onLost:()=>{Le.reset(),ge(null)}});function eo(e,t){const a=Qe.frame(e,t);if(ne.hidden=!a||E!=="cloud"||!!document.querySelector("dialog[open]"),ne.hidden){Le.reset();return}const o=a.x*b.width,i=a.y*b.height;ne.style.transform=`translate3d(${o}px,${i}px,0)`;const n=b.findOrb(o,i);ne.classList.toggle("over-photo",!!n),Le.update(n?.dataset.photo??null,e)}function Oe(e=""){ke?.stop(),ke=void 0,ce=e,he="",I="mouse",Qe.reset(),Le.reset(),ne.hidden=!0,ge(null),Se()}function to(){I!=="gesture"&&(I="gesture",ce="",he="starting",Se(),ke=new ha(Ja,St("vision/hand-worker.mjs"),e=>{e==="ready"?(he=e,Se()):Oe(e)},(e,t)=>{const a=!!document.querySelector("dialog[open]");Qe.receive(e,t,E==="cloud"&&!a,a)}),ke.start())}function ao(){document.fonts.load("700 72px Tangerine").catch(()=>{});try{b=new da(H,s("world")),b.setBackground($e),b.setOrbs(Array.from(oe.children)),b.onFrame=(e,t)=>{Ka(t),I==="gesture"&&eo(e,t)},s("enter").disabled=!1}catch(e){console.error(e),s("webgl-error").hidden=!1}}function fe({id:e,open:t,close:a}){const o=s(e);t&&s(t).addEventListener("click",()=>{o.open||o.showModal()});const i=()=>o.close();s(a).addEventListener("click",i),o.addEventListener("click",n=>{n.target===o&&i()})}fe({id:"blessing-dialog",open:"templates",close:"blessing-close"});fe({id:"camera-dialog",close:"camera-close"});fe({id:"tips-dialog",open:"gesture-tips",close:"tips-close"});fe({id:"photo-dialog",close:"photo-close"});fe({id:"feedback-dialog",open:"feedback",close:"feedback-close"});function et(){s("feedback-status").hidden=!ae,s("feedback-status").textContent=ae?y(ae):""}s("feedback-address").href=s("feedback-send").href=`mailto:${Ge}`;s("feedback-address").textContent=Ge;s("feedback-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(Ge),ae="feedback.copiedToast"}catch{const e=document.createRange();e.selectNodeContents(s("feedback-address")),window.getSelection()?.removeAllRanges(),window.getSelection()?.addRange(e),ae="feedback.copyFailed"}et()});s("feedback-dialog").addEventListener("close",()=>{ae="",et()});s("locale").addEventListener("click",()=>{C=C==="en"?"zh":"en";const e=_.templates.find(t=>t.id===Pe);e&&(F.value=e[C]),me(),Et(),G==="experience"&&(Dt(),Y||U(!1))});pe.addEventListener("input",me);F.addEventListener("input",()=>{Pe=null,me()});s("blessing-list").addEventListener("click",e=>{const t=e.target.closest("[data-template]");if(!t)return;const a=_.templates.find(o=>o.id===t.dataset.template);Pe=a.id,F.value=a[C],me(),s("blessing-dialog").close(),F.focus()});s("card-form").addEventListener("submit",e=>{e.preventDefault(),b&&(me(),Ye("experience"),Bt(),H.focus({preventScroll:!0}))});s("edit-card").addEventListener("click",()=>{U(),Ye("landing"),pe.focus({preventScroll:!0})});s("replay").addEventListener("click",Bt);s("skip").addEventListener("click",()=>U());s("dropzone").addEventListener("click",()=>s("photo-input").click());s("photo-input").addEventListener("change",e=>Rt(e.target.files));s("dropzone").addEventListener("dragover",e=>{e.preventDefault(),s("dropzone").classList.add("dragover")});s("dropzone").addEventListener("dragleave",()=>s("dropzone").classList.remove("dragover"));s("dropzone").addEventListener("drop",e=>{e.preventDefault(),s("dropzone").classList.remove("dragover"),Rt(e.dataTransfer.files)});s("thumbnails").addEventListener("click",e=>{const t=e.target.closest("[data-remove]");t&&Ot(t.dataset.remove)});s("clear-photos").addEventListener("click",()=>Ot());s("particle-count").addEventListener("input",e=>{re=Number(e.target.value),Pt()});s("presets").addEventListener("click",e=>{const t=e.target.closest("[data-preset]");t&&Xe(t.dataset.preset)});for(const e of["color-low","color-high"])s(e).addEventListener("input",()=>Xe("custom"));for(const e of[...Object.keys(we),"custom"])M.querySelector(`button[data-background="${e}"]`).addEventListener("click",()=>ue(e,!0));s("import-background").addEventListener("click",()=>s("background-input").click());s("background-input").addEventListener("change",e=>{const[t]=e.target.files;e.target.value="",t&&At(t)});s("remove-background").addEventListener("click",()=>At());s("collapse").addEventListener("click",()=>{te=!0,He(),s("expand-controls").focus({preventScroll:!0})});s("expand-controls").addEventListener("click",()=>{te=!1,He(),s("collapse").focus({preventScroll:!0})});s("heart-action").addEventListener("click",Ft);s("burst-action").addEventListener("click",Ut);s("reset-zoom").addEventListener("click",()=>b?.resetView());s("mouse-mode").addEventListener("click",()=>Oe());s("gesture-mode").addEventListener("click",()=>{const e=s(I==="gesture"?"tips-dialog":"camera-dialog");e.open||e.showModal()});s("enable-camera").addEventListener("click",()=>{s("camera-dialog").close(),to()});H.addEventListener("pointermove",e=>{const t=H.getBoundingClientRect();b&&I==="mouse"&&(b.pointer=((e.clientX-t.left)/t.width-.5)*2)});H.addEventListener("pointerleave",()=>{b&&(b.pointer=0)});H.addEventListener("mousedown",e=>{e.detail>1&&e.target===s("world")&&e.preventDefault()});H.addEventListener("dblclick",e=>{G==="experience"&&I==="mouse"&&!e.target.closest("[data-photo]")&&Ut()});H.addEventListener("contextmenu",e=>{G!=="experience"||I!=="mouse"||(e.preventDefault(),Ft())});window.addEventListener("wheel",e=>{if(G!=="experience"||!b||e.ctrlKey||e.target.closest("dialog, #controls"))return;const t=e.target.closest("#letter-message");if(t&&t.scrollHeight>t.clientHeight)return;e.preventDefault();const a=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?H.clientHeight:1);b.zoomBy(a)},{passive:!1});oe.addEventListener("click",e=>{const t=e.target.closest("[data-photo]");t&&E!=="tree"&&Ke(t.dataset.photo)});ie.addEventListener("close",()=>{Ae=null,ge(null)});ie.addEventListener("keydown",e=>{e.key==="ArrowLeft"&&Me(-1),e.key==="ArrowRight"&&Me(1)});s("photo-previous").addEventListener("click",()=>Me(-1));s("photo-next").addEventListener("click",()=>Me(1));window.addEventListener("pagehide",()=>Oe());[s("color-low").value,s("color-high").value]=Je.roseGold;Ye("landing");const ut=$t();ue(Object.hasOwn(we,ut)?ut:$e);Xe(Lt,!0);Et();Ga(s("splash"),s("splash-lights"),M.querySelectorAll(".topbar, main, .site-footer"),xt.matches);requestAnimationFrame(()=>requestAnimationFrame(ao));
