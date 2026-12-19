import{W as ca}from"./three-renderer-CO_EwtCj.js";import{V as U,au as Ne,bE as _e,cg as Tt,i as Pt,av as le,ch as da,P as ha,ci as ua,C as pa,cj as ma,ck as $t,cl as E,cm as vt,m as Ie,cn as ga,c6 as fa,aJ as At,D as ba,co as va}from"./three-core-Cy2ducGS.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function a(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(i){if(i.ep)return;i.ep=!0;const n=a(i);fetch(i.href,n)}})();const Be=6e4,Rt=24e3,De=Math.PI*2,ot=-3.65,ya=8,It=4.2,Bt=.16;function wa(e,t){const a=e*De*It+.9,o=2.95*Math.pow(1-e,.9)+.12;return t.set(Math.cos(a)*o,ot+e*6.86,Math.sin(a)*o)}function ct(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function ka(e){const t=e*ya%1;return 2.72*Math.pow(1-e,.89)*(.8+.2*(1-t)**2)}function xa(e){const t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}const ze=Array.from({length:257},(e,t)=>xa(t/256*De)),K=[0];for(let e=1;e<ze.length;e++){const[t,a]=ze[e],[o,i]=ze[e-1];K.push(K[e-1]+Math.hypot(t-o,a-i))}function Ht(e){const t=e*K[256];let a=0,o=256;for(;o-a>1;){const n=a+o>>>1;K[n]<t?a=n:o=n}const i=(t-K[a])/(K[o]-K[a]);return ze[a].map((n,l)=>n+(ze[o][l]-n)*i)}function za(){const e=ct(90734),t=()=>e()*2-1,a=()=>(t()+t()+t())/3,o=new Float32Array(Be*3),i=new Float32Array(o.length),n=new Float32Array(o.length),l=new Float32Array(Be*4),r=(d,f,h,p,u)=>d.set([h,p,u],f*3);for(let d=0;d<Be;d++){const f=e();let h=e()**1.32,p=e()*De,u=ka(h),x=ot+h*6.8,m=1.9+e()**3*2.5,y=.24+e()*.58,C=0;if(f<.1)u=.45+e()**.58*3.3,x=ot+Math.abs(a())*.13,h=e()*.32,y*=.51;else if(f<.26){const Y=e(),L=Y>.84?.095:0;p=h*De*5.7+a()*.4+L*2+.6,u=2.63*(1-h)**.93+.13+a()*.13,x+=a()*.12+L,m=2.4+e()*3.35,y+=Y>.84?.25:.69,C=1}else if(f<.278)u=u*(.88+.17*e())+.12,m=6+e()**1.8*15,y+=.62,C=2;else if(f<.335)u=u+.16+e()**2*.94,x+=a()*.35,y*=.8;else{const Y=.92+.08*Math.sin(p*7+h*34)+.08*Math.cos(p*11-h*22);u*=Y*(.31+.69*e()**.29),x+=a()*.15}r(o,d,Math.cos(p)*u,x,Math.sin(p)*u);const[b,S]=Ht(e()),w=f<.26?.94+e()*.075:.13+e()**.53*.86,G=(1.05-Math.min(1,w))**.52;r(i,d,b*w+a()*.2,S*w+.08+a()*.18,a()*(.43+G*2));const B=.5+3.72*e()**.65,H=p+u*1.07,J=a()*3.4+Math.cos(H*2+B*.8)*B*.38;r(n,d,Math.cos(H)*B,J,Math.sin(H)*B*.89+a()*.75),l.set([m,y,h,C+e()*.85],d*4)}const c=new Pt;return c.setAttribute("position",new le(o,3)),c.setAttribute("aHeart",new le(i,3)),c.setAttribute("aCloud",new le(n,3)),c.setAttribute("aDetails",new le(l,4)),c.setDrawRange(0,Rt),c}const Ma=`
  attribute vec3 aHeart, aCloud;
  attribute vec4 aDetails;
  uniform vec3 uWeights, uLow, uHigh;
  uniform float uTime, uDpr, uIntro, uTurn, uBuild;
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

    // Splash build: a particle is born on the star's spiral trail once the star
    // passes its height, then settles into its place on the tree.
    float alive = 1.;
    float flash = 0.;
    if (uBuild < 1.5) {
      float h = clamp(aDetails.z, 0., 1.);
      float born = clamp((uBuild - h) / ${Bt.toFixed(3)}, 0., 1.);
      float a = h * 6.2831853 * ${It.toFixed(3)} + .9 + (seed - .5) * .32;
      float r = 2.95 * pow(1. - h, .9) + .12;
      vec3 jitter = vec3(fract(seed * 13.7), fract(seed * 29.3), fract(seed * 47.1)) - .5;
      vec3 trail = vec3(cos(a) * r, -3.65 + h * 6.86, sin(a) * r) + jitter * .3;
      float settle = born * born * (3. - 2. * born);
      p = mix(trail, p, settle);
      alive = step(.0001, born);
      flash = (1. - settle) * alive;
    }

    vec4 view = modelViewMatrix * vec4(p, 1.);
    float depth = clamp(15.8 / -view.z, .56, 1.8);
    gl_Position = projectionMatrix * view;
    float forming = mix(.62 + .38 * seed, 1., smoothstep(.08, .53, rise));
    gl_PointSize = aDetails.x * depth * uDpr * forming * alive * (1. + flash * .7);

    float band = clamp(aDetails.z * .83 + seed * .54 - .11, 0., 1.);
    band = mix(band, clamp((p.y + 2.4) / 5.7 + seed * .25, 0., 1.), uWeights.y);
    vec3 gradient = mix(uLow, uHigh, band);
    vec3 ivory = mix(vec3(1., .73, .41), vec3(1., .94, .77), seed);
    vRole = floor(aDetails.w + .001);
    vColor = mix(gradient, ivory, (vRole == 1. ? .27 : .04) + seed * .14);
    vLight = aDetails.y * clamp(pow(depth, 1.8), .42, 1.35) * forming * alive * (1. + flash * 1.4);
    vTwinkle = .80 + .20 * sin(uTime * (1.4 + seed * 2.) + seed * 146.);
  }
`,Sa=`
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
`;function La(){const e={uTime:{value:0},uDpr:{value:1},uIntro:{value:1},uTurn:{value:0},uBuild:{value:2},uWeights:{value:new U(1,0,0)},uLow:{value:new U(.93,.42,.49)},uHigh:{value:new U(1,.9,.65)}},t=new Ne({vertexShader:Ma,fragmentShader:Sa,uniforms:e,blending:_e,transparent:!0,depthWrite:!1}),a=new Tt(za(),t);return a.frustumCulled=!1,a}function Ca(){const e=ct(2736),t=520,a=new Float32Array(t*3),o=new Float32Array(t);for(let r=0;r<t;r++)a.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],r*3),o[r]=e()**4;const i=new Pt;i.setAttribute("position",new le(a,3)),i.setAttribute("aSize",new le(o,1));const n=new Ne({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:_e,vertexShader:`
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
    `}),l=new Tt(i,n);return l.frustumCulled=!1,l}const we=1+Bt,it=3.51,Ea=1,yt=14.6,Ta=2900,Pa={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},se=E.damp;function wt(e){const t=new va;for(let a=0;a<16;a++){const o=a*Math.PI/8,i=(a%2?.23:a%4?.59:1)*e,n=Math.sin(o)*i*.79,l=Math.cos(o)*i;a===0?t.moveTo(n,l):t.lineTo(n,l)}return t.closePath(),t}function $a(){const e=new $t,t=new vt(wt(.53),{depth:.09,bevelEnabled:!0,bevelSegments:2,bevelSize:.026,bevelThickness:.028});t.translate(0,0,-.045);const a=new Ie(t,new ga({color:16768924,emissive:16753729,emissiveIntensity:1.18,metalness:.27,roughness:.36,transparent:!0,depthWrite:!1})),o=new Ie(new vt(wt(.42),{depth:.01,bevelEnabled:!1}),new fa({color:16772539,transparent:!0,depthWrite:!1}));o.position.z=.075;const i=new Ie(new At(2.9,2.9),new Ne({blending:_e,transparent:!0,depthWrite:!1,uniforms:{uGlow:{value:1}},vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vUv;
      uniform float uGlow;
      void main() {
        vec2 p = (vUv - .5) * 2.;
        float r = length(p);
        float halo = exp(-r * r * 7.) * .16 + exp(-r * r * 62.) * .61;
        float cross = exp(-min(abs(p.x), abs(p.y)) * 76.) * exp(-r * 4.) * .24;
        gl_FragColor = vec4(1., .7, .39, (halo + cross) * uGlow * (1. - smoothstep(.7, 1., r)));
      }`}));return i.position.z=-.06,e.add(i,a,o),e.position.set(0,it,0),{star:e,core:a,face:o,halo:i}}function Aa(){const e=new Ie(new At(9.7,9.7),new Ne({side:ba,blending:_e,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new U(1,.62,.39)},uTime:{value:0},uAlpha:{value:1}},vertexShader:`varying vec2 vUv;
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
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-3.71,e}class Ra{constructor(t,a){this.stage=t,this.renderer=new ca({canvas:a,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new da,this.camera=new ha(35,1,.1,75),this.particles=La(),this.air=Ca(),this.topper=$a(),this.ground=Aa();const o=new ua(new pa(16770221),2.4);o.position.set(3,5,10),this.world.add(this.air,o,new ma(16765593,1.3)),this.state="tree",this.weights=this.particles.material.uniforms.uWeights.value,this.targetWeights=new U(1,0,0),this.targetLow=new U,this.targetHigh=new U,this.targetLow.copy(this.particles.material.uniforms.uLow.value),this.targetHigh.copy(this.particles.material.uniforms.uHigh.value),this.pointer=0,this.turn=0,this.zoom=1,this.cameraDistance=yt,this.orbitOffset={yaw:0,pitch:0},this.orbitTarget={yaw:0,pitch:0},this.gestureScale=1,this.scaleTarget=1,this.snow=1,this.intro=1,this.build=2,this.buildPoint=new U,this.startedAt=performance.now(),this.lastFrame=this.startedAt,this.visible=!0,this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches,this.orbs=[],this.photoPosition=new U,this.display=new $t,this.display.add(this.ground,this.particles,this.topper.star),this.world.add(this.display),this.resize(),this.renderer.compile(this.world,this.camera),new ResizeObserver(()=>this.resize()).observe(t),document.addEventListener("visibilitychange",()=>{this.visible=!document.hidden,this.visible&&(this.lastFrame=performance.now())}),this.renderer.setAnimationLoop(i=>this.frame(i))}resize(){const t=Math.max(1,this.stage.clientWidth),a=Math.max(1,this.stage.clientHeight),o=Math.min(devicePixelRatio,1.5,Math.sqrt(165e4/(t*a)));t===this.width&&a===this.height&&o===this.dpr||(this.width=t,this.height=a,this.dpr=o,this.renderer.setDrawingBufferSize(this.width,this.height,o),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.particles.material.uniforms.uDpr.value=o,this.air.material.uniforms.uDpr.value=o)}setState(t){this.state=t,this.targetWeights.fromArray(Pa[t])}setColors(t,a,o=!1){const i=(n,l)=>{const r=parseInt(n.slice(1),16);l.set((r>>16)/255,(r>>8&255)/255,(r&255)/255)};i(t,this.targetLow),i(a,this.targetHigh),o&&(this.particles.material.uniforms.uLow.value.copy(this.targetLow),this.particles.material.uniforms.uHigh.value.copy(this.targetHigh))}setCount(t){this.particles.geometry.setDrawRange(0,t)}startIntro(){this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView(),this.intro=this.reducedMotion?1:0,this.lastFrame=performance.now()}finishIntro(){this.intro=1}projectBuild(t){const a=this.buildPosition(t,this.buildPoint).multiplyScalar(this.gestureScale);a.project(this.camera);const o=this.stage.getBoundingClientRect();return{x:o.left+(a.x*.5+.5)*o.width,y:o.top+(-a.y*.5+.5)*o.height}}buildPosition(t,a){wa(E.clamp(t,0,1),a);const o=E.smoothstep(t,1,we);return a.x*=1-o,a.z*=1-o,a.y=E.lerp(a.y,it,o),a}resetView(){this.zoom=1,this.scaleTarget=1,this.orbitTarget.yaw=this.orbitTarget.pitch=0}orbitBy(t,a){this.orbitTarget.yaw=E.clamp(this.orbitTarget.yaw+t*3.9,-1,1),this.orbitTarget.pitch=E.clamp(this.orbitTarget.pitch+a*2.3,-.22,.3)}scaleBy(t){this.scaleTarget=E.clamp(this.scaleTarget*t,.68,1.12)}setBackground(t){this.snow=t==="snow"?1:0}zoomBy(t){this.zoom=E.clamp(this.zoom*Math.exp(t*9e-4),.69,1.67)}setOrbs(t){this.orbs=t.map(a=>({button:a,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,a){let o=null;for(const i of this.orbs)!i.active||Math.hypot(t-i.x,a-i.y)>i.radius+11||(!o||i.depth<o.depth)&&(o=i);return o?.button??null}frame(t){if(!this.visible)return;const a=(t-this.startedAt)/1e3,o=E.clamp((t-this.lastFrame)/1e3,0,.05);this.lastFrame=t;const i=this.reducedMotion?12:a;this.intro=Math.min(1,this.intro+o*1e3/Ta);const n=this.intro,l=Math.max(1,Ea/this.camera.aspect),r=yt*l;this.cameraDistance=se(this.cameraDistance,this.zoom*r,5,o);const c=this.orbitOffset;c.yaw=se(c.yaw,this.orbitTarget.yaw,9,o),c.pitch=se(c.pitch,this.orbitTarget.pitch,9,o);const d=.065+c.pitch,f=this.cameraDistance*Math.cos(d);this.camera.position.set(Math.sin(c.yaw)*f,Math.sin(d)*this.cameraDistance,Math.cos(c.yaw)*f),this.camera.lookAt(0,-.01,0),this.gestureScale=se(this.gestureScale,this.scaleTarget,7,o),this.display.scale.setScalar(this.gestureScale);const h=this.reducedMotion?1:1-Math.exp(-4.6*o);this.weights.lerp(this.targetWeights,h),this.turn=se(this.turn,i*.098+this.pointer*.28,2.1,o);const p=this.particles.material.uniforms;p.uTime.value=i,p.uIntro.value=n;const u=this.build<=we;p.uBuild.value=u?this.build:2,p.uTurn.value=this.turn,p.uLow.value.lerp(this.targetLow,h),p.uHigh.value.lerp(this.targetHigh,h),this.air.material.uniforms.uTime.value=i,this.air.material.uniforms.uSnow.value=se(this.air.material.uniforms.uSnow.value,this.snow,2,o),this.ground.material.uniforms.uTime.value=i,this.ground.material.uniforms.uColor.value.copy(p.uLow.value).lerp(p.uHigh.value,.43);const x=u?E.clamp(this.build/we,0,1):1;this.ground.material.uniforms.uAlpha.value=(.46+.54*this.weights.x)*(.22+.78*n)*x;const m=u?1:this.weights.x*E.smoothstep(n,.77,1),{star:y,core:C,face:b,halo:S}=this.topper;if(y.visible=u?this.build>=0:m>.01,u){const w=E.smoothstep(this.build,1,we);this.buildPosition(this.build,y.position),y.scale.setScalar(.34+w*.66),C.rotation.y=b.rotation.y=Math.sin(i*3.1)*.55*(1-w),C.material.opacity=b.material.opacity=.55+w*.45,S.material.uniforms.uGlow.value=1.9-w*.9}else y.visible&&(y.position.set(0,it,0),y.scale.setScalar(.55+m*.45),C.rotation.y=b.rotation.y=Math.sin(i*.6)*.26,C.material.opacity=b.material.opacity=m,S.material.uniforms.uGlow.value=m*(.84+Math.sin(i*2)*.16));this.renderer.render(this.world,this.camera),this.positionOrbs(i),this.onFrame?.(t,o)}positionOrbs(t){const a=this.orbs.length,o=1-this.weights.x;if(o<.012&&this.state==="tree"){if(this.orbsVisible)for(const c of this.orbs)c.active=!1,c.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;const i=this.weights.y/Math.max(o,.001),n=Math.ceil(Math.sqrt(a*1.55)),l=Math.ceil(a/n),r=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let c=0;c<a;c++){const d=this.orbs[c],f=Math.floor(c/n),h=c%n,p=Math.min(n,a-f*n),u=c*2.39996,[x,m]=Ht((c+.53)/a),y=(h-(p-1)/2)*Math.min(2.12,7.1/n)+(f%2?.44:-.29)+Math.sin(t*.45+u)*.26,C=((l-1)/2-f)*Math.min(1.58,4.9/l)+Math.sin(t*.74+u)*.27+Math.cos(c*2.12)*.27,b=1.5+Math.cos(u+t*.42)*(.98-i*.65),S=E.lerp(y,x*.91,i),w=E.lerp(C,m*.9+.13,i);this.photoPosition.set(S*(.2+o*.8),w*o,b).multiplyScalar(this.gestureScale).project(this.camera);const G=E.clamp(r*(.32+b/18)*Math.min(1,3.4/Math.sqrt(a)),14,48);d.x=(this.photoPosition.x*.5+.5)*this.width,d.y=(-this.photoPosition.y*.5+.5)*this.height,d.radius=G,d.depth=this.photoPosition.z,d.active=o>.62&&this.state!=="tree";const B=G/45*(.28+o*.72),H=E.smoothstep(o,.14,.72),J=(c%2===0?-1:1)*(3+c%3*2)*(1-i);d.button.style.transform=`translate3d(${d.x-45}px,${d.y-45}px,0) rotate(${J}deg) scale(${B})`,d.button.style.opacity=H.toFixed(3),d.button.style.zIndex=Math.round((1-d.depth)*1e4)}}}function kt(e){e?.getTracks().forEach(t=>t.stop())}class Ia{constructor(t,a,o,i){this.video=t,this.workerURL=a,this.onState=o,this.onHands=i,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){this.fail("httpsRequired");return}try{const t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}});if(this.closed){kt(t);return}if(this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0].addEventListener("ended",()=>this.fail("unavailable"),{once:!0}),await this.video.play(),this.closed)return;this.worker=new Worker(this.workerURL),this.worker.addEventListener("error",()=>this.fail("initializationFailed")),this.worker.addEventListener("message",({data:a})=>{this.closed||(a.type==="ready"?(clearTimeout(this.startTimer),this.onState("ready"),this.queueFrame()):a.type==="frame"?(this.pending=!1,performance.now()-a.time<220&&this.onHands(a.hands,a.time)):a.type==="error"&&this.fail("initializationFailed"))}),this.startTimer=setTimeout(()=>this.fail("initializationFailed"),2e4),this.worker.postMessage({type:"init"})}catch(t){const a=t.name==="NotAllowedError"||t.name==="SecurityError";this.fail(a?"denied":"unavailable")}}queueFrame(){this.closed||(this.callback=this.video.requestVideoFrameCallback(t=>{this.queueFrame(),!(this.pending||t-this.lastFrame<32)&&(this.lastFrame=t,this.pending=!0,createImageBitmap(this.video).then(a=>{this.closed?a.close():this.worker.postMessage({type:"frame",bitmap:a,time:t},[a])}).catch(()=>this.fail("initializationFailed")))}))}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.startTimer),this.callback!==void 0&&this.video.cancelVideoFrameCallback(this.callback),this.worker?.terminate(),kt(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null))}}const Ba=300,j=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function xt(e,t,a){const o=t.x-e.x,i=t.y-e.y,n=(t.z??0)-(e.z??0),l=a.x-t.x,r=a.y-t.y,c=(a.z??0)-(t.z??0),d=Math.hypot(o,i,n)*Math.hypot(l,r,c);return d?(o*l+i*r+n*c)/d:-1}function Ha(e){if(!e||e.length!==21)return null;const t=e[0],a=j(e[5],e[17]),o=j(t,e[9]);if(o<.025)return null;const[i,n,l,r]=[5,9,13,17].map(d=>{const[f,h,p,u]=e.slice(d,d+4);return xt(f,h,u)>.54&&xt(h,p,u)>.36&&j(t,u)>j(t,h)+o*.12}),c=j(e[8],e[12])>a*.29;return i&&n&&l&&r?"palm":i&&n&&!l&&!r&&c?"peace":i&&!n&&!l&&!r?"point":!i&&!n&&!l&&!r&&[8,12,16,20].every(d=>j(e[d],e[9])<o*.9)?"fist":null}class Dt{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,a){this.previous!==null&&a-this.previous>200&&this.reset(),this.previous=a,t!==this.pose&&(this.pose=t,this.since=a,this.sent=!1),t&&!this.sent&&a-this.since>=Ba&&(this.sent=!0,this.trigger(t))}}const zt=200,Da=.035,Oa=e=>Math.max(0,Math.min(1,e));function Mt(e){const t=[0,5,9,13,17];return{x:1-t.reduce((a,o)=>a+e[o].x,0)/t.length,y:t.reduce((a,o)=>a+e[o].y,0)/t.length}}class Fa{constructor({onPose:t,onOrbit:a,onScale:o,onLost:i}){this.hold=new Dt(t),this.onOrbit=a,this.onScale=o,this.onLost=i,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,a,o,i){this.lastSample!==null&&a-this.lastSample>zt&&this.lose();const n=t.filter(h=>h.length===21),l=Math.min(n.length,2);if(this.lastSample=a,l!==this.topology&&(this.reanchor(),this.topology=l,this.topologySince=a,l||this.onLost()),!l||a-this.topologySince<65)return;const r=Mt(n[0]);if(l===2){const h=Math.max(.1,j(r,Mt(n[1])));!i&&this.span&&Math.abs(Math.log(h/this.span))>.025&&(this.onScale(h/this.span),this.span=h),this.span??=h;return}const c=Ha(n[0]),d=o&&c==="point";if(c!==this.lastPose&&(this.firedPose=null),this.lastPose=c,this.anchor??=r,this.center??=r,j(r,this.anchor)>Da){const h=a<this.movingUntil?this.center:this.anchor;!d&&!i&&this.onOrbit(r.x-h.x,r.y-h.y),this.anchor=r,this.movingUntil=a+110}else a<this.movingUntil&&j(r,this.center)>.009&&(!d&&!i&&this.onOrbit(r.x-this.center.x,r.y-this.center.y),this.anchor=r,this.movingUntil=a+110);this.center=r;const f=a>=this.movingUntil&&c!=="point"&&c!==this.firedPose;if(this.hold.update(f?c:null,a),this.hold.sent&&(this.firedPose=c),d){const h=n[0][8],p=u=>Oa((u-.12)/.76);this.pointTarget={x:p(1-h.x),y:p(h.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,a){if(this.lastSample!==null&&t-this.lastSample>zt&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};const o=1-Math.exp(-a*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*o,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*o,this.cursor}}const ja="everlight-card",Ot="photos",Ge="media";let et;function Ua(){return et??=new Promise((e,t)=>{const a=indexedDB.open(ja,2);a.onupgradeneeded=o=>{o.oldVersion<1&&a.result.createObjectStore(Ot,{keyPath:"id"}),o.oldVersion<2&&a.result.createObjectStore(Ge)},a.onsuccess=()=>e(a.result),a.onerror=()=>t(a.error)}).catch(e=>{throw et=null,e}),et}async function oe(e,t,a=Ot){const o=await Ua();return new Promise((i,n)=>{const l=o.transaction(a,e),r=t(l.objectStore(a));l.oncomplete=()=>i(r?.result),l.onabort=()=>n(l.error)})}function Va(){return oe("readonly",e=>e.getAll())}function qa(e){return oe("readwrite",t=>e.forEach(a=>t.put(a)))}function Wa(e){return oe("readwrite",t=>t.delete(e))}function Na(){return oe("readwrite",e=>e.clear())}function _a(){return oe("readonly",e=>e.get("background"),Ge)}function Ga(e){return oe("readwrite",t=>t.put(e,"background"),Ge)}function Ja(){return oe("readwrite",e=>e.delete("background"),Ge)}async function Ft(e,t){if(e.type&&!e.type.startsWith("image/"))throw new Error("Not an image");const a=await createImageBitmap(e),o=Math.min(1,t/Math.max(a.width,a.height)),i=document.createElement("canvas");i.width=Math.max(1,Math.round(a.width*o)),i.height=Math.max(1,Math.round(a.height*o)),i.getContext("2d").drawImage(a,0,0,i.width,i.height),a.close();const n=await new Promise(l=>i.toBlob(l,"image/webp",.87));if(!n)throw new Error("Photo encoding failed");return n}async function Ya(e,t){const a=await Ft(e,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),i=>i.toString(16)).join("-"),name:e.name,order:t,blob:a}}const dt="jingluotan618@gmail.com",st={track1:"audio/silent-night.mp3",track2:"audio/away-in-a-manger.mp3",track3:"audio/o-christmas-tree.mp3"},Za={appTitle:{en:"Particle Christmas Tree",zh:"粒子圣诞树"},languageToggle:{en:"中文",zh:"EN"},privacyNote:{en:"Runs locally. Your photos are never uploaded.",zh:"纯本地运行，照片不会上传。"}},Xa={heading:{en:"Make a Christmas Tree",zh:"送你一棵圣诞树"},subheading:{en:"Add a name, a short note, and a few photos to wrap it up.",zh:"写上名字和祝福，再放几张照片就好。"},toLabel:{en:"To",zh:"送给"},toPlaceholder:{en:"Name or nickname",zh:"TA 的名字或昵称"},messageLabel:{en:"Message",zh:"祝福语"},messagePlaceholder:{en:"Write a short note…",zh:"写几句想说的话…"},pickBlessing:{en:"Pick a template",zh:"选一句祝福"},closeTemplates:{en:"Hide templates",zh:"收起模板"},addPhotosLabel:{en:"Add photos",zh:"添加照片"},addPhotosHint:{en:"Optional. Pick multiple photos—stored only in this browser.",zh:"可选，支持多选。照片只保存在当前浏览器里。"},photoCount:{en:"{count} photos added",zh:"已添加 {count} 张照片"},photoCountSingle:{en:"1 photo added",zh:"已添加 1 张照片"},removePhoto:{en:"Remove photo",zh:"移除照片"},clearPhotos:{en:"Clear all",zh:"清空"},noPhotosYet:{en:"No photos yet",zh:"暂未添加照片"},storageError:{en:"Could not save photos in this browser. Try fewer or smaller images.",zh:"浏览器未能保存照片，请减少数量或换小一点的图片。"},enterButton:{en:"Enter",zh:"进入圣诞树"}},Ka={title:{en:"Merry Christmas",zh:"圣诞快乐"},subtitle:{en:"Made this little light for you.",zh:"给你点了一棵会发光的树。"},subtitleAlternatives:[{en:"Made this little light for you.",zh:"给你点了一棵会发光的树。"},{en:"Hope tonight feels warm and slow.",zh:"愿今晚温暖又轻松。"},{en:"A small tree, a few good memories.",zh:"一棵小树，几段好时光。"}],toPrefix:{en:"To: {name}",zh:"致：{name}"},defaultName:{en:"You",zh:"你"},skipButton:{en:"Skip",zh:"跳过"},replayButton:{en:"Replay intro",zh:"重播开场"}},Qa={title:{en:"Controls",zh:"控制面板"},collapse:{en:"Hide panel",zh:"收起面板"},expand:{en:"Show panel",zh:"展开面板"},treeColor:{label:{en:"Tree colour",zh:"树色"},presets:{roseGold:{en:"Rose gold",zh:"玫瑰金"},aurora:{en:"Aurora",zh:"极光"},iceBlue:{en:"Ice blue",zh:"冰蓝"},champagneGold:{en:"Champagne gold",zh:"香槟金"},candy:{en:"Candy",zh:"糖果"},custom:{en:"Custom",zh:"自定义"}},customStart:{en:"Color 1",zh:"渐变色 1"},customEnd:{en:"Color 2",zh:"渐变色 2"},glow:{en:"Glow",zh:"光晕"}},particleCount:{label:{en:"Particles",zh:"粒子数量"},hint:{en:"5k–60k. Lower it if playback feels choppy.",zh:"范围 5k–60k，卡顿时可适当调低。"}},background:{label:{en:"Background",zh:"背景"},snow:{en:"Snow",zh:"雪夜"},nightSky:{en:"Night sky",zh:"星空"},logCabin:{en:"Log cabin",zh:"小木屋"},uploadCustom:{en:"Upload your own background",zh:"上传自定义背景"},removeCustom:{en:"Remove",zh:"移除"},customHint:{en:"Saved only on this device and never uploaded.",zh:"仅保存在本地，不会上传。"}},interactionMode:{label:{en:"Interaction",zh:"互动方式"},gesture:{en:"Gesture",zh:"手势"},mouse:{en:"Mouse",zh:"鼠标"}},actions:{heart:{en:"Heart",zh:"爱心"},heartActive:{en:"Back to tree",zh:"恢复成树"},burst:{en:"Burst",zh:"散开"},gather:{en:"Gather",zh:"聚拢"},resetView:{en:"Reset view",zh:"重置视角"},editCard:{en:"Edit card",zh:"修改贺卡"}},zoomHint:{en:"Scroll wheel always zooms in and out.",zh:"随时可用滚轮缩放视角。"}},eo={sectionTitle:{en:"Gesture tips",zh:"手势说明"},holdHint:{en:"Hold each gesture for ~0.3 s to trigger.",zh:"每个手势保持约 0.3 秒触发。"},tips:{openPalm:{en:"Open palm to burst the tree",zh:"张开手掌，散开圣诞树"},fist:{en:"Make a fist to gather the tree back",zh:"握拳，让粒子聚回圣诞树"},peace:{en:"V sign to form a heart",zh:"比个耶（V），变成爱心"},indexFinger:{en:"After bursting, point with one finger to pick a photo",zh:"散开后，伸出食指移动光标选中照片"},openPalmPhoto:{en:"With a photo selected, open palm to enlarge it",zh:"选中照片后张开手掌，放大查看"},fistClosePhoto:{en:"Make a fist to close the photo",zh:"握拳关闭照片"}},camera:{label:{en:"Camera preview",zh:"摄像头预览"},privacyHint:{en:"Processed locally. Video never leaves your device.",zh:"仅本地识别手势，画面不会上传。"},starting:{en:"Starting camera…",zh:"正在开启摄像头…"},ready:{en:"Camera ready — show a hand",zh:"摄像头已就绪，请伸出单手"},denied:{en:"Camera access denied. Allow it in your browser or switch to Mouse mode.",zh:"摄像头权限被拒绝，请在浏览器中允许或切到鼠标模式。"},unavailable:{en:"No camera detected. Switched to Mouse mode.",zh:"未检测到摄像头，已切到鼠标模式。"},httpsRequired:{en:"Camera needs HTTPS. Switch to Mouse mode for now.",zh:"摄像头需要 HTTPS 环境，请先使用鼠标模式。"}}},to={sectionTitle:{en:"Mouse tips",zh:"鼠标说明"},tips:{doubleClick:{en:"Double-click to burst or gather the tree",zh:"双击让树散开或聚拢"},clickPhoto:{en:"Click a photo orb to enlarge it",zh:"点击照片球放大查看"},clickOutside:{en:"Click outside to close the photo",zh:"点击空白处关闭照片"},rightClick:{en:"Right-click to toggle the heart shape",zh:"右键切换爱心形状"},wheelZoom:{en:"Scroll wheel to zoom in and out",zh:"滚轮缩放远近"}}},ao={close:{en:"Close",zh:"关闭"},previous:{en:"Previous",zh:"上一张"},next:{en:"Next",zh:"下一张"},counter:{en:"{current} / {total}",zh:"{current} / {total}"},emptyHint:{en:"No photos yet. Add some from Edit card.",zh:"还没有照片，点「修改贺卡」即可添加。"}},oo={wordmark:{en:"Jingluoyun",zh:"Jingluoyun"},credit:{en:"Made by Jingluoyun",zh:"Jingluoyun 出品"},creditOptions:[{en:"Made by Jingluoyun",zh:"Jingluoyun 出品"},{en:"A Jingluoyun project",zh:"Jingluoyun 作品"}]},io={label:{en:"Music",zh:"音乐"},importAudio:{en:"Import audio",zh:"导入音频"},importHint:{en:"Audio stays on this device and is never uploaded.",zh:"音频仅在本地播放，不会上传。"},play:{en:"Play",zh:"播放"},pause:{en:"Pause",zh:"暂停"},volume:{en:"Volume",zh:"音量"},removeCustom:{en:"Remove audio",zh:"移除音频"},track1:{en:"Silent Night",zh:"平安夜"},track2:{en:"Away in a Manger",zh:"马槽圣婴"},track3:{en:"O Christmas Tree",zh:"圣诞树"}},so={disclaimer:{en:"Free personal tool, runs locally—photos and audio are never uploaded; user content is your own responsibility.",zh:"免费个人小工具，纯本地运行，照片与音频不会上传，用户内容由使用者自行负责。"},copyright:{en:"© 2026 Jingluoyun",zh:"© 2026 Jingluoyun"},oneLiner:{en:"Free personal tool, runs locally—photos and audio are never uploaded; user content is your own responsibility. © 2026 Jingluoyun",zh:"免费个人小工具，纯本地运行，照片与音频不会上传，用户内容由使用者自行负责。© 2026 Jingluoyun"}},no={openButton:{en:"Feedback",zh:"反馈"},title:{en:"Share feedback",zh:"意见与建议"},description:{en:"Spotted a bug or have an idea? Send a quick note—I read every email.",zh:"遇到问题或有好点子？欢迎发邮件告诉我，每封我都会看。"},copyEmail:{en:"Copy email",zh:"复制邮箱"},sendEmail:{en:"Send email",zh:"发送邮件"},copiedToast:{en:"Email copied",zh:"邮箱已复制"},close:{en:"Close",zh:"关闭"}},ro={meta:Za,landing:Xa,intro:Ka,panel:Qa,gesture:eo,mouse:to,photoViewer:ao,splash:oo,music:io,footer:so,feedback:no},lo={friend:{en:"Friend",zh:"朋友"},partner:{en:"Partner",zh:"恋人"},family:{en:"Family",zh:"家人"},colleague:{en:"Colleague",zh:"同事"}},co=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],te={categories:lo,templates:co},ht={roseGold:["#e64281","#ffe0a5"],aurora:["#3bd6b2","#b597ff"],iceBlue:["#3875ea","#aaf3ff"],champagneGold:["#d7853f","#fff1b4"],candy:["#f252a7","#95e7ff"]},Oe={snow:"snow",night:"nightSky",cabin:"logCabin"},ho={"landing.uploading":["Preparing photos…","正在处理照片…"],"landing.photoError":["Some files could not be opened as photos.","有些文件无法作为照片打开。"],"landing.dropPhotos":["Click to browse or drop photos here","点击选择或将照片拖到这里"],"gesture.camera.enable":["Enable camera","启用摄像头"],"gesture.camera.initializationFailed":["Hand tracking could not start. Mouse mode is available.","无法启动手势识别，已切到鼠标模式。"],"scene.title":["Interactive Christmas tree","互动圣诞树"],"scene.tree":["Tree","圣诞树"],"scene.heart":["Heart","爱心"],"scene.cloud":["Memories","回忆"],"scene.webgl":["This browser could not start 3D rendering. Try a browser with WebGL 2 enabled.","浏览器无法启动 3D 渲染，请启用 WebGL 2。"],"scene.doubleClick":["Double-click","双击"],"scene.rightClick":["Right-click","右键"],"scene.scroll":["Scroll to zoom","滚轮缩放"],"scene.photoViewer":["Photo viewer","照片查看器"],"splash.skip":["Click to continue","点击继续"],"feedback.copyFailed":["Select the address to copy it.","请选择并复制邮箱地址。"],"music.unavailable":["This audio could not be played.","无法播放此音频。"],"music.credits":["Music CC0","音乐 CC0"],"panel.background.custom":["Custom","自定义"],"panel.background.error":["Could not save the background image.","无法保存背景图片。"],"gesture.tips.moveHand":["Move one hand to orbit the tree. Hold a pose still to act.","移动单手以环绕圣诞树。保持手势静止以触发操作。"],"gesture.tips.scaleHands":["Move two hands apart or together to resize the tree.","将双手张开或靠拢可调整圣诞树大小。"]};function uo(e,t,a={}){const o=ho[t],i=t.split(".").reduce((l,r)=>l?.[r],ro);return(o?o[e==="zh"?1:0]:i?.[e]??"").replace(/\{(\w+)\}/g,(l,r)=>a[r]??"")}const po={sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function g(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${po[e]}</svg>`}const z=e=>`<span data-text="${e}"></span>`,R=(e,t,a)=>`<button type="button" class="icon-button" id="${e}" data-label="${a}">${g(t)}</button>`;function mo(){return`
    <div class="backdrops" aria-hidden="true">
      ${Object.keys(Oe).map(e=>`<div class="backdrop" data-background-image="${e}"></div>`).join("")}
      <div class="backdrop" id="custom-backdrop" data-background-image="custom"></div>
    </div>
    <header class="topbar">
      <div class="wordmark">${g("sparkle")}<span>Everlight</span></div>
      <div class="top-actions">
        <button type="button" id="edit-card" class="quiet-button" inert>${g("edit")}${z("panel.actions.editCard")}</button>
        <button type="button" id="locale" class="quiet-button language" data-label="meta.languageToggle">${g("globe")}${z("meta.languageToggle")}</button>
        <button type="button" id="feedback" class="quiet-button" aria-haspopup="dialog">${g("email")}${z("feedback.openButton")}</button>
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
              <button type="button" id="templates" class="text-button" aria-haspopup="dialog">${g("sparkle")}${z("landing.pickBlessing")}</button>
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
          <button type="submit" id="enter" class="enter-button" disabled>${z("landing.enterButton")}${g("arrow")}</button>
        </form>
        <p class="privacy">${g("lock")}${z("meta.privacyNote")}</p>
      </section>
      <section id="letter" class="letter" aria-labelledby="christmas-title" inert>
        <div class="greeting-rule" aria-hidden="true">${g("sparkle")}</div>
        <h1 id="christmas-title" data-text="intro.title"></h1>
        <div class="letter-body" id="letter-body" aria-live="off">
          <h2 id="letter-to"></h2>
          <p id="letter-message" tabindex="0"></p>
        </div>
        <button type="button" id="replay" class="text-button">${g("replay")}${z("intro.replayButton")}</button>
      </section>
      <aside id="controls" class="controls" aria-labelledby="control-title" inert>
        <div class="control-header">
          <h2 id="control-title">${g("sliders")}${z("panel.title")}</h2>
          ${R("collapse","right","panel.collapse")}
        </div>
        <div id="control-body" class="control-body">
          <section class="control-section">
            <h3 data-text="panel.treeColor.label"></h3>
            <div id="presets" class="presets">
              ${Object.entries(ht).map(([e,t])=>`<button type="button" class="preset" data-preset="${e}" aria-pressed="false">
                  <i style="--swatch: linear-gradient(135deg, ${t[0]}, ${t[1]})"></i>
                  ${z(`panel.treeColor.presets.${e}`)}
                </button>`).join("")}
              <button type="button" class="preset" data-preset="custom" aria-pressed="false"><i id="custom-swatch"></i>
                ${z("panel.treeColor.presets.custom")}
              </button>
            </div>
            <div id="custom-colors" class="custom-colors" hidden>
              <label><input id="color-low" type="color" />${z("panel.treeColor.customStart")}</label>
              <label><input id="color-high" type="color" />${z("panel.treeColor.customEnd")}</label>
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
              ${Object.entries(Oe).map(([e,t])=>`<button type="button" data-background="${e}" aria-pressed="false">
                  <span class="background-thumb ${e}">${g(e==="night"?"moon":e)}</span>
                  ${z(`panel.background.${t}`)}
                </button>`).join("")}
              <button type="button" id="use-background" data-background="custom" aria-pressed="false" hidden>
                <span class="background-thumb" id="custom-thumb">${g("image")}</span>
                ${z("panel.background.custom")}
              </button>
            </div>
            <div class="media-actions">
              <button type="button" id="import-background" class="text-button" data-title="panel.background.customHint">${g("image")}${z("panel.background.uploadCustom")}</button>
              <button type="button" id="remove-background" class="text-button" data-text="panel.background.removeCustom" hidden></button>
              <input id="background-input" type="file" accept="image/*" hidden />
            </div>
            <p id="background-status" class="status-line" role="status" hidden></p>
          </section>
          <section class="control-section">
            <h3 data-text="panel.interactionMode.label"></h3>
            <div class="segmented">
              <button type="button" id="mouse-mode" aria-pressed="true">${g("mouse")}${z("panel.interactionMode.mouse")}</button>
              <button type="button" id="gesture-mode" aria-pressed="false">${g("hand")}${z("panel.interactionMode.gesture")}</button>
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
              ${R("music-toggle","play","music.play")}
              <select id="music-track" data-label="music.label">
                ${Object.keys(st).map(e=>`<option value="${e}" data-text="music.${e}"></option>`).join("")}
                <option value="custom" id="custom-track" hidden></option>
              </select>
            </div>
            <label class="music-volume">${g("volume")}<input id="music-volume" type="range" min="0" max="100" value="40" data-label="music.volume" /></label>
            <div class="media-actions">
              <button type="button" id="import-audio" class="text-button" data-title="music.importHint">${z("music.importAudio")}</button>
              <button type="button" id="remove-audio" class="text-button" data-text="music.removeCustom" hidden></button>
              <input id="audio-input" type="file" accept="audio/*,.mp3,.ogg,.wav,.m4a,.flac,.aac,.opus" hidden />
            </div>
            <p id="music-status" class="status-line" role="status" hidden></p>
            <audio id="music-audio" preload="none"></audio>
          </section>
        </div>
      </aside>
      ${R("expand-controls","left","panel.expand")}
      <div id="stage-footer" class="stage-footer" inert>
        <button type="button" id="skip" class="quiet-button" data-text="intro.skipButton" hidden></button>
        <p id="no-photos-hint" class="no-photos-hint" data-text="photoViewer.emptyHint" hidden></p>
        <div id="scene-hud" class="scene-hud">
          <span class="scene-state" id="scene-state"></span>
          <span id="mouse-hints">
            <span data-title="mouse.tips.doubleClick" data-text="scene.doubleClick"></span>
            <span data-title="mouse.tips.rightClick" data-text="scene.rightClick"></span>
          </span>
          <span class="zoom-hint" data-title="panel.zoomHint">${g("mouse")}${z("scene.scroll")}</span>
          ${R("reset-zoom","refresh","panel.actions.resetView")}
        </div>
      </div>
      <section id="camera-preview" class="camera-preview" hidden>
        <video id="camera-video" autoplay muted playsinline data-label="gesture.camera.label"></video>
        <div class="camera-caption"><i></i><span id="camera-state" role="status"></span>${R("gesture-tips","help","gesture.sectionTitle")}</div>
      </section>
    </main>
    <footer class="site-footer">
      ${z("footer.oneLiner")}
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
        <header><h2 data-text="landing.pickBlessing"></h2>${R("blessing-close","close","photoViewer.close")}</header>
        <div id="blessing-list" class="blessing-list">
          ${Object.keys(te.categories).map(e=>`
            <section><h3 data-category="${e}"></h3>
            ${te.templates.filter(t=>t.category===e).map(t=>`<button type="button" data-template="${t.id}"><strong></strong><small></small></button>`).join("")}
            </section>`).join("")}
        </div>
      </div>
    </dialog>
    <dialog id="feedback-dialog" class="sheet feedback-dialog" aria-labelledby="feedback-title">
      <div class="sheet-inner">
        <header><h2 id="feedback-title" data-text="feedback.title"></h2>${R("feedback-close","close","feedback.close")}</header>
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
        <header><h2 data-text="gesture.camera.label"></h2>${R("camera-close","close","photoViewer.close")}</header>
        <p data-text="gesture.camera.privacyHint"></p>
        <button type="button" id="enable-camera" class="enter-button">${z("gesture.camera.enable")}${g("video")}</button>
      </div>
    </dialog>
    <dialog id="tips-dialog" class="sheet camera-dialog">
      <div class="sheet-inner">
        <header><h2 data-text="gesture.sectionTitle"></h2>${R("tips-close","close","photoViewer.close")}</header>
        <p data-text="gesture.holdHint"></p>
        <ul>${["openPalm","fist","peace","indexFinger","openPalmPhoto","fistClosePhoto","moveHand","scaleHands"].map(e=>`<li data-text="gesture.tips.${e}"></li>`).join("")}</ul>
      </div>
    </dialog>
    <dialog id="photo-dialog" class="photo-dialog" data-label="scene.photoViewer">
      <div class="viewer-shell">
        ${R("photo-close","close","photoViewer.close")}
        <figure class="photo-frame">
          <div class="photo-mat"><img id="viewer-image" alt="" /></div>
          <span class="corner tl">${g("sparkle")}</span><span class="corner tr">${g("sparkle")}</span>
          <span class="corner bl">${g("sparkle")}</span><span class="corner br">${g("sparkle")}</span>
        </figure>
        <div class="viewer-nav">
          ${R("photo-previous","left","photoViewer.previous")}
          <output id="photo-counter"></output>
          ${R("photo-next","right","photoViewer.next")}
        </div>
      </div>
    </dialog>`}function go(e,t,a){const o=e("music-audio"),i=e("music-track"),n=e("music-toggle"),l=e("music-volume"),r=e("audio-input"),c=e("music-status"),d=e("custom-track"),f=e("remove-audio"),h=Object.keys(st);let p,u=!1;function x(){const S=!o.paused&&!o.ended?"pause":"play",w=t(`music.${S}`);n.innerHTML=g(S),n.setAttribute("aria-label",w),n.title=w,c.hidden=!u,c.textContent=u?t("music.unavailable"):""}async function m(){o.getAttribute("src")||y(i.value);const b=o.src;try{await o.play(),o.src===b&&(u=!1)}catch(S){o.src===b&&S.name!=="AbortError"&&(u=!0)}x()}function y(b,S=!1){u=!1,i.value=b,o.src=b==="custom"?p:a(st[b]),S&&m(),x()}const C=()=>{o.volume=Number(l.value)/100,l.style.setProperty("--progress",`${l.value}%`)};return C(),l.addEventListener("input",C),n.addEventListener("click",()=>{o.paused||o.ended?m():o.pause()}),i.addEventListener("change",()=>y(i.value,!o.paused)),e("import-audio").addEventListener("click",()=>r.click()),r.addEventListener("change",()=>{const[b]=r.files;if(r.value="",!b)return;const S=p;p=URL.createObjectURL(b),d.textContent=b.name,d.hidden=f.hidden=!1,y("custom",!o.paused),S&&URL.revokeObjectURL(S)}),f.addEventListener("click",()=>{i.value==="custom"&&y(h[0],!o.paused),URL.revokeObjectURL(p),p=void 0,d.hidden=f.hidden=!0,e("import-audio").focus()}),o.addEventListener("play",x),o.addEventListener("pause",x),o.addEventListener("error",()=>{u=!0,x()}),o.addEventListener("ended",()=>{const b=h.indexOf(i.value);y(b===-1?"custom":h[(b+1)%h.length],!0)}),{update:x,pause:()=>o.pause()}}const St=1250,ve=1900,X=2350,Re=5250,Lt=5700,fo=1e3,bo=50,ye=e=>e*e*(3-2*e),jt=e=>Math.min(1,Math.max(0,e)),ne=(e,t,a)=>jt((e-t)/(a-t));function tt(e,t,a,o){if(o<=0)return;const i=e.createRadialGradient(t,a,0,t,a,70*o);i.addColorStop(0,`rgba(255,236,196,${.95*o})`),i.addColorStop(.12,`rgba(255,196,120,${.55*o})`),i.addColorStop(.45,`rgba(240,140,110,${.14*o})`),i.addColorStop(1,"rgba(240,140,110,0)"),e.fillStyle=i,e.beginPath(),e.arc(t,a,70*o,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255,226,180,${.6*o})`,e.lineWidth=1.2;const n=34*o;e.beginPath(),e.moveTo(t-n,a),e.lineTo(t+n,a),e.moveTo(t,a-n*1.25),e.lineTo(t,a+n*1.25),e.stroke(),e.fillStyle=`rgba(255,250,236,${o})`,e.beginPath(),e.arc(t,a,3.2+2*o,0,Math.PI*2),e.fill()}function vo({button:e,canvas:t,app:a,stage:o,background:i,getScene:n,reduceMotion:l}){if(l){e.hidden=!0;return}const r=t.getContext("2d"),c=e.querySelector(".splash-lockup"),d=ct(430121),f=Array.from({length:150},()=>({x:d(),y:d(),lag:d()*.4,size:.6+d()**3*2.2,tint:d()>.82?"240,128,150":"255,208,146"})),h=Array.from({length:24},()=>({offset:d(),drift:d()-.5})),p={frames:[],phases:{},skipped:!1};window.__splash=p;let u=0,x=0,m=0,y,C,b="",S=!1,w,G=!1;const B=()=>{const L=innerWidth/2-(o.offsetLeft+o.offsetWidth/2);a.style.setProperty("--splash-shift",`${L.toFixed(1)}px`)};B(),addEventListener("resize",B),a.dataset.intro="word";for(const L of i)L.inert=!0;const H=L=>{b!==L&&(b=L,p.phases[L]=Math.round(m),e.dataset.phase=L,L==="descend"&&(a.dataset.intro="build"))},J=L=>{if(S)return;S=!0,p.skipped=L,p.phases.done=Math.round(m),cancelAnimationFrame(C),removeEventListener("resize",B);const me=n();me&&(me.build=2),e.classList.add("splash-leaving"),e.disabled=!0;for(const O of i)O.inert=!1;a.classList.add("intro-settling"),delete a.dataset.intro,setTimeout(()=>{e.hidden=!0},440),setTimeout(()=>{a.classList.remove("intro-settling"),a.style.removeProperty("--splash-shift")},fo+300)};e.addEventListener("click",()=>J(!0),{once:!0}),e.addEventListener("keydown",L=>{L.key==="Escape"&&J(!0)});const Y=L=>{const me=y===void 0?0:L-y;y!==void 0&&p.frames.push([Math.round(m),+me.toFixed(2),b]),y=L;const O=n();if(m+=Math.min(me,bo),!O&&m>ve&&(m=ve),m>=Lt){J(!1);return}if(u!==e.clientWidth||x!==e.clientHeight){u=e.clientWidth,x=e.clientHeight;const P=Math.min(devicePixelRatio,1.5);t.width=u*P,t.height=x*P,r.setTransform(P,0,0,P,0,0),w=void 0}r.clearRect(0,0,u,x),r.globalCompositeOperation="lighter",w??=c.getBoundingClientRect();const F=w.left+w.width/2,W=w.top+w.height*.42;if(O)if(m<X)O.build=-1;else if(m<Re){const P=ne(m,X,Re);O.build=P*.55+ye(P)*.45}else O.build=1+(we-1)*ye(ne(m,Re,Lt));if(m<St)H("word"),m>200&&!G&&(G=!0,r.fillStyle="rgba(255,208,146,0.004)",r.beginPath(),r.arc(F,W,1.5,0,Math.PI*2),r.fill(),tt(r,F,W,.004));else if(m<ve){H("condense");const P=ne(m,St,ve);for(const D of f){const Z=ye(jt((P-D.lag*.5)/.6));if(Z<=0||Z>=1)continue;const Ae=w.left+D.x*w.width,ge=w.top+D.y*w.height,fe=Ae+(F-Ae)*Z,be=ge+(W-ge)*Z;r.fillStyle=`rgba(${D.tint},${Math.sin(Math.PI*Z)*.9})`,r.beginPath(),r.arc(fe,be,D.size,0,Math.PI*2),r.fill()}tt(r,F,W,ye(ne(P,.25,1)))}else if(m<X+260){H(m<X?"descend":"handoff");const P=ye(ne(m,ve,X)),D=O?O.projectBuild(0):{x:F,y:x*.8},Z=F+(D.x-F)*P+Math.sin(Math.PI*P)*60,Ae=W+(D.y-W)*P,ge=1-ne(m,X,X+260);for(const fe of h){const be=Math.max(0,P-fe.offset*.28),ra=F+(D.x-F)*be+Math.sin(Math.PI*be)*60+fe.drift*14,la=W+(D.y-W)*be;r.fillStyle=`rgba(255,210,150,${(1-fe.offset)*.6*ge})`,r.beginPath(),r.arc(ra,la,1.4,0,Math.PI*2),r.fill()}tt(r,Z,Ae,ge)}else H(m<Re?"climb":"rise");C=requestAnimationFrame(Y)};C=requestAnimationFrame(Y)}const T=document.querySelector("#app");T.innerHTML=mo();const s=e=>document.getElementById(e),I=s("stage"),Ee=s("recipient"),N=s("message"),he=s("orbs"),ue=s("photo-dialog"),yo=s("camera-video"),ke=s("hand-cursor"),Ct=s("controls"),Ut=matchMedia("(prefers-reduced-motion: reduce)"),Vt="everlight-letter",qt="everlight-background",Wt=e=>new URL(`/everlight/${e}`,document.baseURI).href;function wo(){try{const e=JSON.parse(localStorage.getItem(Vt));return e&&typeof e=="object"?e:{}}catch{return{}}}const pe=wo();let $=pe.language==="zh"?"zh":"en";Ee.value=typeof pe.to=="string"?pe.to.slice(0,64):"";N.value=typeof pe.message=="string"?pe.message.slice(0,600):"";let Je=te.templates.find(e=>e.id===pe.template&&e[$]===N.value)?.id??null,ae="landing",A="tree",Nt="roseGold",Ye="snow",q="mouse",xe=Rt,Fe,Le="",Me="",V="",M=[],Ze=null,je=null,ie=!1,nt="",rt="",Q,_t,at=!1,v,ce=!1,re,Se="",He=!1,de="";const Gt=go(s,k,Wt);function Te(){try{localStorage.setItem(Vt,JSON.stringify({language:$,to:Ee.value,message:N.value,template:Je}))}catch{}}function k(e,t){return uo($,e,t)}function Jt(){_t=new Intl.Segmenter($,{granularity:"grapheme"}),document.documentElement.lang=$==="zh"?"zh-CN":"en",document.title=`Everlight · ${k("meta.appTitle")}`,T.querySelectorAll("[data-text]").forEach(a=>{a.textContent=k(a.dataset.text)}),T.querySelectorAll("[data-label]").forEach(a=>a.setAttribute("aria-label",k(a.dataset.label))),T.querySelectorAll("[data-title]").forEach(a=>{a.title=k(a.dataset.title)}),T.querySelectorAll(".icon-button[data-label]").forEach(a=>{a.title=k(a.dataset.label)}),T.querySelectorAll("[data-placeholder]").forEach(a=>{a.placeholder=k(a.dataset.placeholder)});const e=k("landing.heading"),t=s("landing-title");if($==="en"&&e.endsWith("Christmas Tree")){const a=document.createElement("em");a.textContent="Christmas Tree",t.replaceChildren(e.slice(0,-14),a)}else t.textContent=e;T.querySelectorAll("[data-category]").forEach(a=>{a.textContent=te.categories[a.dataset.category][$]}),T.querySelectorAll("[data-template]").forEach(a=>{const o=te.templates.find(i=>i.id===a.dataset.template);a.querySelector("strong").textContent=o.label[$],a.querySelector("small").textContent=o[$]}),Yt(),qe(),Ke(),Zt(),Xe(),Ue(),bt(),Gt.update()}function ut(e){ae=e,T.dataset.screen=e;const t=e==="landing";s("landing").inert=!t,s("letter").inert=t,s("stage-footer").inert=t,s("edit-card").inert=t,Xe(),t&&(ee("tree"),Qe(),Gt.pause())}function ee(e){const t=I.dataset.shape!==e;A=e,t&&(I.dataset.shape=e),v?.setState(e),Pe(null),t&&Yt()}function Yt(){const e=A==="heart",t=A==="cloud";s("heart-action").setAttribute("aria-pressed",String(e)),s("burst-action").setAttribute("aria-pressed",String(t)),s("heart-action").lastElementChild.textContent=k(e?"panel.actions.heartActive":"panel.actions.heart"),s("burst-action").lastElementChild.textContent=k(t?"panel.actions.gather":"panel.actions.burst"),s("scene-state").innerHTML=`${g(e?"heart":t?"burst":"tree")}<span></span>`,s("scene-state").lastElementChild.textContent=k(`scene.${A}`),he.inert=A==="tree",s("no-photos-hint").hidden=A!=="cloud"||!!M.length}function Xe(){Ct.classList.toggle("collapsed",ce),Ct.inert=ce||ae==="landing";const e=s("expand-controls");e.inert=!ce||ae==="landing",e.setAttribute("aria-expanded","false"),e.setAttribute("aria-controls","controls"),s("collapse").setAttribute("aria-expanded","true"),s("collapse").setAttribute("aria-controls","controls"),T.classList.toggle("panel-collapsed",ce)}function Zt(){s("particle-output").value=new Intl.NumberFormat($==="zh"?"zh-CN":"en").format(xe);const e=s("particle-count");e.value=xe,e.style.setProperty("--progress",`${(xe-5e3)/(Be-5e3)*100}%`),v?.setCount(xe)}function pt(e,t=!1){Nt=e;const a=[s("color-low").value,s("color-high").value],o=ht[e]??a;document.querySelectorAll("[data-preset]").forEach(i=>{i.setAttribute("aria-pressed",String(i.dataset.preset===e))}),s("custom-colors").hidden=e!=="custom",s("custom-swatch").style.setProperty("--swatch",`linear-gradient(135deg, ${a.join(", ")})`),v?.setColors(...o,t)}function Ce(e,t=!1){if(Ye=e,T.dataset.background=e,T.querySelectorAll("button[data-background]").forEach(a=>{a.setAttribute("aria-pressed",String(a.dataset.background===e))}),v?.setBackground(e),t)try{localStorage.setItem(qt,e)}catch{}}function Ue(){const e=!!re;s("use-background").hidden=s("remove-background").hidden=!e,s("import-background").disabled=s("remove-background").disabled=He,s("background-status").hidden=!Se,s("background-status").textContent=Se?k(Se):""}function lt(e){re&&URL.revokeObjectURL(re),re=e?URL.createObjectURL(e):void 0;for(const t of["custom-backdrop","custom-thumb"])s(t).style.backgroundImage=re?`url("${re}")`:"";Ue()}function Xt(){try{return localStorage.getItem(qt)}catch{return null}}const ko=_a().then(e=>{e&&(lt(e),Xt()==="custom"&&Ce("custom"))}).catch(()=>{});async function Kt(e){if(!He){He=!0,Se="",Ue();try{if(await ko,e){const t=await Ft(e,1920);await Ga(t),lt(t),Ce("custom",!0)}else await Ja(),Ye==="custom"&&Ce("snow",!0),lt(),s("import-background").focus()}catch{Se="panel.background.error"}finally{He=!1,Ue()}}}function Qt(e){return{...e,url:URL.createObjectURL(e.blob)}}function Ke(){const e=M.length===1?k("landing.photoCountSingle"):k("landing.photoCount",{count:M.length});s("photo-count").textContent=e,s("photo-tray").hidden=!M.length,s("no-photos-hint").hidden=A!=="cloud"||!!M.length,s("landing-status").textContent=V?k(V):"",s("landing-status").hidden=!V,T.querySelectorAll("[data-remove]").forEach(t=>{const a=M.find(i=>i.id===t.dataset.remove),o=`${k("landing.removePhoto")} · ${a.name}`;t.title=o,t.setAttribute("aria-label",o)}),aa()}function mt(){const e=document.createDocumentFragment(),t=document.createDocumentFragment();for(const a of M){const o=document.createElement("div");o.className="thumbnail";const i=new Image;i.src=a.url,i.alt="";const n=document.createElement("button");n.type="button",n.dataset.remove=a.id,n.innerHTML=g("close"),o.append(i,n),e.append(o);const l=document.createElement("button");l.type="button",l.className="orb",l.dataset.photo=a.id,l.setAttribute("aria-label",a.name);const r=new Image;r.src=a.url,r.alt="";const c=document.createElement("span");c.className="orb-mat",c.append(r),l.append(c);for(const d of["tl","tr","bl","br"]){const f=document.createElement("span");f.className=`orb-corner ${d}`,f.innerHTML=g("sparkle"),l.append(f)}t.append(l)}s("thumbnails").replaceChildren(e),he.replaceChildren(t),v?.setOrbs(Array.from(he.children)),Ke()}const xo=Va().then(e=>{M=e.sort((t,a)=>t.order-a.order).map(Qt),mt()}).catch(()=>{V="landing.storageError",Ke()});async function ea(e){if(at||!e.length)return;const t=Array.from(e);at=!0,s("dropzone").disabled=!0,V="landing.uploading",Ke();try{await xo;const a=[],o=Date.now();for(const[i,n]of t.entries())try{a.push(await Ya(n,o+i))}catch{}a.length&&(await qa(a),M.push(...a.map(Qt))),V=a.length===t.length?"":"landing.photoError"}catch{V="landing.storageError"}finally{at=!1,s("dropzone").disabled=!1,s("photo-input").value="",mt()}}async function ta(e){try{e?await Wa(e):await Na(),M=M.filter(t=>e&&t.id!==e?!0:(URL.revokeObjectURL(t.url),!1)),V=""}catch{V="landing.storageError"}mt()}function aa(){const e=M.findIndex(o=>o.id===Ze);if(e<0)return;const t=M[e],a=s("viewer-image");a.src!==t.url&&(a.src=t.url),a.alt=t.name,s("photo-counter").value=k("photoViewer.counter",{current:e+1,total:M.length}),s("photo-previous").disabled=s("photo-next").disabled=M.length<2}function gt(e){M.some(t=>t.id===e)&&(Ze=e,aa(),ue.open||ue.showModal())}function Ve(e){const t=M.findIndex(a=>a.id===Ze);t<0||gt(M[(t+e+M.length)%M.length].id)}function Pe(e){if(je!==e){je=e;for(const t of he.children)t.classList.toggle("highlighted",t.dataset.photo===e)}}function oa(){nt=k("intro.toPrefix",{name:Ee.value.trim()||k("intro.defaultName")}),rt=N.value.trim()||k("intro.subtitle");const e=t=>Array.from(_t.segment(t),({segment:a})=>a);Q={elapsed:Q?.elapsed??0,rendered:-1,to:e(nt),body:e(rt)}}function _(e=!0){ie=!1,s("letter-to").textContent=nt,s("letter-message").textContent=rt,s("skip").hidden=!0,s("letter").classList.remove("typing"),e&&v?.finishIntro()}function ia(){if(ee("tree"),v?.startIntro(),Q=void 0,oa(),Ut.matches){_();return}ie=!0,s("letter-to").textContent="",s("letter-message").textContent="",s("letter").classList.add("typing"),s("skip").hidden=!1}function zo(e){if(!ie)return;Q.elapsed+=e*1e3;const{elapsed:t,to:a,body:o}=Q,i=a.length+o.length,n=Math.min(3300,Math.max(1200,i*26)),l=Math.max(0,Math.min(1,(t-620)/n)),r=Math.floor(l*i);r!==Q.rendered&&(Q.rendered=r,s("letter-to").textContent=a.slice(0,r).join(""),s("letter-message").textContent=o.slice(0,Math.max(0,r-a.length)).join("")),l===1&&v.intro===1&&_(!1)}function sa(){ie&&_(),ee(A==="heart"?"tree":"heart")}function na(){ie&&_(),ee(A==="cloud"?"tree":"cloud")}function qe(){const e=q==="gesture";s("mouse-mode").setAttribute("aria-pressed",String(!e)),s("gesture-mode").setAttribute("aria-pressed",String(e)),s("camera-preview").hidden=!e,s("mouse-hints").hidden=e,s("camera-state").textContent=Le?k(`gesture.camera.${Le}`):"",s("camera-error").hidden=!Me,s("camera-error").textContent=Me?k(`gesture.camera.${Me}`):""}function Mo(e){if(e==="fist"&&ue.open){ue.close();return}document.querySelector("dialog[open]")||(ie&&_(),e==="palm"&&A==="cloud"&&je?gt(je):e==="palm"?ee("cloud"):e==="peace"?ee("heart"):e==="fist"&&ee("tree"))}const We=new Dt(Pe),ft=new Fa({onPose:Mo,onOrbit:(e,t)=>v?.orbitBy(e,t),onScale:e=>v?.scaleBy(e),onLost:()=>{We.reset(),Pe(null)}});function So(e,t){const a=ft.frame(e,t);if(ke.hidden=!a||A!=="cloud"||!!document.querySelector("dialog[open]"),ke.hidden){We.reset();return}const o=a.x*v.width,i=a.y*v.height;ke.style.transform=`translate3d(${o}px,${i}px,0)`;const n=v.findOrb(o,i);ke.classList.toggle("over-photo",!!n),We.update(n?.dataset.photo??null,e)}function Qe(e=""){Fe?.stop(),Fe=void 0,Me=e,Le="",q="mouse",ft.reset(),We.reset(),ke.hidden=!0,Pe(null),qe()}function Lo(){q!=="gesture"&&(q="gesture",Me="",Le="starting",qe(),Fe=new Ia(yo,Wt("vision/hand-worker.mjs"),e=>{e==="ready"?(Le=e,qe()):Qe(e)},(e,t)=>{const a=!!document.querySelector("dialog[open]");ft.receive(e,t,A==="cloud"&&!a,a)}),Fe.start())}function Co(){document.fonts.load("700 72px Tangerine").catch(()=>{});try{v=new Ra(I,s("world")),v.setBackground(Ye),v.setOrbs(Array.from(he.children)),v.onFrame=(e,t)=>{zo(t),q==="gesture"&&So(e,t)},s("enter").disabled=!1}catch(e){console.error(e),s("webgl-error").hidden=!1}}function $e({id:e,open:t,close:a}){const o=s(e);t&&s(t).addEventListener("click",()=>{o.open||o.showModal()});const i=()=>o.close();s(a).addEventListener("click",i),o.addEventListener("click",n=>{n.target===o&&i()})}$e({id:"blessing-dialog",open:"templates",close:"blessing-close"});$e({id:"camera-dialog",close:"camera-close"});$e({id:"tips-dialog",open:"gesture-tips",close:"tips-close"});$e({id:"photo-dialog",close:"photo-close"});$e({id:"feedback-dialog",open:"feedback",close:"feedback-close"});function bt(){s("feedback-status").hidden=!de,s("feedback-status").textContent=de?k(de):""}s("feedback-address").href=s("feedback-send").href=`mailto:${dt}`;s("feedback-address").textContent=dt;s("feedback-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(dt),de="feedback.copiedToast"}catch{const e=document.createRange();e.selectNodeContents(s("feedback-address")),window.getSelection()?.removeAllRanges(),window.getSelection()?.addRange(e),de="feedback.copyFailed"}bt()});s("feedback-dialog").addEventListener("close",()=>{de="",bt()});s("locale").addEventListener("click",()=>{$=$==="en"?"zh":"en";const e=te.templates.find(t=>t.id===Je);e&&(N.value=e[$]),Te(),Jt(),ae==="experience"&&(oa(),ie||_(!1))});Ee.addEventListener("input",Te);N.addEventListener("input",()=>{Je=null,Te()});s("blessing-list").addEventListener("click",e=>{const t=e.target.closest("[data-template]");if(!t)return;const a=te.templates.find(o=>o.id===t.dataset.template);Je=a.id,N.value=a[$],Te(),s("blessing-dialog").close(),N.focus()});s("card-form").addEventListener("submit",e=>{e.preventDefault(),v&&(I.focus({preventScroll:!0}),Te(),ut("experience"),ia())});s("edit-card").addEventListener("click",()=>{_(),ut("landing"),Ee.focus({preventScroll:!0})});s("replay").addEventListener("click",ia);s("skip").addEventListener("click",()=>_());s("dropzone").addEventListener("click",()=>s("photo-input").click());s("photo-input").addEventListener("change",e=>ea(e.target.files));s("dropzone").addEventListener("dragover",e=>{e.preventDefault(),s("dropzone").classList.add("dragover")});s("dropzone").addEventListener("dragleave",()=>s("dropzone").classList.remove("dragover"));s("dropzone").addEventListener("drop",e=>{e.preventDefault(),s("dropzone").classList.remove("dragover"),ea(e.dataTransfer.files)});s("thumbnails").addEventListener("click",e=>{const t=e.target.closest("[data-remove]");t&&ta(t.dataset.remove)});s("clear-photos").addEventListener("click",()=>ta());s("particle-count").addEventListener("input",e=>{xe=Number(e.target.value),Zt()});s("presets").addEventListener("click",e=>{const t=e.target.closest("[data-preset]");t&&pt(t.dataset.preset)});for(const e of["color-low","color-high"])s(e).addEventListener("input",()=>pt("custom"));for(const e of[...Object.keys(Oe),"custom"])T.querySelector(`button[data-background="${e}"]`).addEventListener("click",()=>Ce(e,!0));s("import-background").addEventListener("click",()=>s("background-input").click());s("background-input").addEventListener("change",e=>{const[t]=e.target.files;e.target.value="",t&&Kt(t)});s("remove-background").addEventListener("click",()=>Kt());s("collapse").addEventListener("click",()=>{ce=!0,Xe(),s("expand-controls").focus({preventScroll:!0})});s("expand-controls").addEventListener("click",()=>{ce=!1,Xe(),s("collapse").focus({preventScroll:!0})});s("heart-action").addEventListener("click",sa);s("burst-action").addEventListener("click",na);s("reset-zoom").addEventListener("click",()=>v?.resetView());s("mouse-mode").addEventListener("click",()=>Qe());s("gesture-mode").addEventListener("click",()=>{const e=s(q==="gesture"?"tips-dialog":"camera-dialog");e.open||e.showModal()});s("enable-camera").addEventListener("click",()=>{s("camera-dialog").close(),Lo()});I.addEventListener("pointermove",e=>{const t=I.getBoundingClientRect();v&&q==="mouse"&&(v.pointer=((e.clientX-t.left)/t.width-.5)*2)});I.addEventListener("pointerleave",()=>{v&&(v.pointer=0)});I.addEventListener("mousedown",e=>{e.detail>1&&e.target===s("world")&&e.preventDefault()});I.addEventListener("dblclick",e=>{ae==="experience"&&q==="mouse"&&!e.target.closest("[data-photo]")&&na()});I.addEventListener("contextmenu",e=>{ae!=="experience"||q!=="mouse"||(e.preventDefault(),sa())});window.addEventListener("wheel",e=>{if(ae!=="experience"||!v||e.ctrlKey||e.target.closest("dialog, #controls"))return;const t=e.target.closest("#letter-message");if(t&&t.scrollHeight>t.clientHeight)return;e.preventDefault();const a=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?I.clientHeight:1);v.zoomBy(a)},{passive:!1});he.addEventListener("click",e=>{const t=e.target.closest("[data-photo]");t&&A!=="tree"&&gt(t.dataset.photo)});ue.addEventListener("close",()=>{Ze=null,Pe(null)});ue.addEventListener("keydown",e=>{e.key==="ArrowLeft"&&Ve(-1),e.key==="ArrowRight"&&Ve(1)});s("photo-previous").addEventListener("click",()=>Ve(-1));s("photo-next").addEventListener("click",()=>Ve(1));window.addEventListener("pagehide",()=>Qe());[s("color-low").value,s("color-high").value]=ht.roseGold;ut("landing");const Et=Xt();Ce(Object.hasOwn(Oe,Et)?Et:Ye);pt(Nt,!0);Jt();vo({button:s("splash"),canvas:s("splash-lights"),app:T,stage:I,background:T.querySelectorAll(".topbar, main, .site-footer"),getScene:()=>v,reduceMotion:Ut.matches});requestAnimationFrame(()=>requestAnimationFrame(Co));
