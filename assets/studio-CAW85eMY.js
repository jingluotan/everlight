const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-BHqjfjZl.js","assets/profile-BsLAiVRQ.js","assets/index-B-_PlkiZ.js","assets/index-CXVhc2fM.css","assets/three-renderer-5bSFYzf0.js","assets/three-core-Co0FN-4_.js"])))=>i.map(i=>d[i]);
import{_ as B}from"./index-B-_PlkiZ.js";import{g as X,b as ce,m as pe,p as he,s as U,i as ge,c as x,d as Y,e as me,a as fe,r as be,f as ve,M as I,h as Q}from"./profile-BsLAiVRQ.js";import"./three-renderer-5bSFYzf0.js";import"./three-core-Co0FN-4_.js";const ye=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],O={templates:ye},we="everlight-card",ee="photos",A="media";let q;function ke(){return q??=new Promise((e,t)=>{const o=indexedDB.open(we,2);o.onupgradeneeded=i=>{i.oldVersion<1&&o.result.createObjectStore(ee,{keyPath:"id"}),i.oldVersion<2&&o.result.createObjectStore(A)},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error)}).catch(e=>{throw q=null,e}),q}async function k(e,t,o=ee){const i=await ke();return new Promise((n,u)=>{const p=i.transaction(o,e),b=t(p.objectStore(o));p.oncomplete=()=>n(b?.result),p.onabort=()=>u(p.error)})}function Ee(){return k("readonly",e=>e.getAll())}function W(e){return k("readwrite",t=>e.forEach(o=>t.put(o)))}function xe(e){return k("readwrite",t=>t.delete(e))}function Le(){return k("readwrite",e=>e.clear())}function Se(){return k("readonly",e=>e.get("background"),A)}function Ae(e){return k("readwrite",t=>t.put(e,"background"),A)}function Pe(){return k("readonly",e=>e.get("music"),A)}function $e(e){return k("readwrite",t=>t.put(e,"music"),A)}async function te(e,t){if(e.type&&!e.type.startsWith("image/"))throw new Error("Not an image");const o=await createImageBitmap(e),i=Math.min(1,t/Math.max(o.width,o.height)),n=document.createElement("canvas");n.width=Math.max(1,Math.round(o.width*i)),n.height=Math.max(1,Math.round(o.height*i)),n.getContext("2d").drawImage(o,0,0,n.width,n.height),o.close();const u=await new Promise(p=>n.toBlob(p,"image/webp",.87));if(!u)throw new Error("Photo encoding failed");return u}async function Ce(e,t){const o=await te(e,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join("-"),name:e.name,order:t,blob:o,caption:""}}function Me(e){if(e?.kind!=="everlight-publication"||e.version!==1)throw new Error("Unknown receipt");const t=new URL(e.url);if(t.protocol!=="https:"||t.port||t.username||t.password||t.search||t.hash||!/^everlight-gifts(?:-[a-z0-9]+)?\.pages\.dev$/u.test(t.hostname)||!/^\/[a-z0-9]{20}\/$/u.test(t.pathname))throw new Error("Unknown gift URL");return t.href}const Oe=document.getElementById("app"),ae="everlight-letter",Re={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift","导出礼物"],working:["Packing your gift…","正在打包礼物…"],exportTitle:["Where will they open the gift?","收件人将在哪个设备打开？"],windows:["Windows","Windows"],mac:["macOS","macOS"],mobile:["Phone (iOS / Android)","手机（iOS / Android）"],windowsDone:["Windows package downloaded. Extract it and open Everlight.exe or index.html.","Windows 离线包已下载。解压后打开 Everlight.exe 或 index.html。"],macDone:["macOS package downloaded. The recipient extracts it and double-clicks Everlight.html (no Gatekeeper prompt); Everlight.app adds camera gestures.","macOS 离线包已下载。收件人解压后双击 Everlight.html 即可观看（不会触发 Gatekeeper）；Everlight.app 可额外启用摄像头手势。"],mobileDone:["Web publishing package downloaded. Publish it to get a link that opens on Windows, macOS and phones.","网页发布包已下载。发布成功后，链接可在 Windows、macOS 和手机上打开。"],publishHeading:["Share a web link","分享网页链接"],publishHelp:["On the signed-in publishing computer, drop the ZIP onto publish-gift.bat or run the command below. Import the .everlight-link.json receipt after a successful publish.","在已登录 Cloudflare 的发布电脑上，将 ZIP 拖到 publish-gift.bat，或运行下方命令。发布成功后导入 .everlight-link.json 回执。"],importReceipt:["Import publication receipt","导入发布回执"],receiptError:["Choose a receipt from a successful Everlight publication.","请选择 Everlight 发布成功后生成的回执。"],copyLink:["Copy link","复制链接"],copied:["Link copied.","已复制链接。"],copyError:["Select the link to copy it manually.","请选择链接并手动复制。"],downloadQR:["Download QR code","下载二维码"],openGift:["Open gift","打开成品"],qrAlt:["Scan to open the gift","扫码打开礼物"],close:["Close","关闭"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"],captionPlaceholder:["Add a note (optional)","写一句配文（可选）"],captionLabel:["Photo caption","照片配文"]};function Te(){try{return JSON.parse(localStorage.getItem(ae))??{}}catch{return{}}}let y=Te(),g=y.language==="zh"?"zh":"en",s=X({...y,colors:y.colors??ce.rose,background:y.background||"night"}),v=[],r={shape:s.shape},R=!1,l=!1,h=!1,d="",oe,D;const m=e=>Re[e]?.[g==="zh"?1:0]??"",P=pe(Oe,s,U,{creator:!0,onSettings(e){s=e,N(),ie()},...he()}),F=(e,t,o)=>`<label class="studio-field" for="${e}"><span data-studio="${t}"></span>${o}</label>`,_=(e,t,o=e)=>`<button class="studio-quiet" type="button" id="${e}">${x(t)}<span data-studio="${o}"></span></button>`,T=document.getElementById("studio-slot");T.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${F("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${F("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(ge).map(([e,t])=>`<button type="button" class="ink-swatch" data-ink="${t}" style="--swatch:${t}"><span data-studio="${e}"></span></button>`).join("")}
        <label class="ink-swatch ink-custom"><input type="color" id="studio-ink" /><span data-studio="custom"></span></label>
      </div>
    </fieldset>
    <fieldset class="studio-topper">
      <legend data-studio="topper"></legend>
      <div id="studio-toppers">
        ${[["star","sparkle"],["heart","heart"],["snowflake","snow"],["custom","image"]].map(([e,t])=>`<button type="button" class="studio-quiet" data-topper="${e}">
            ${x(t)}<span data-studio="${e}"></span>
          </button>`).join("")}
      </div>
      <input id="shape-file" type="file" accept="image/*" hidden />
    </fieldset>
    <div class="studio-photos">
      <input id="photo-input" type="file" accept="image/*" multiple hidden />
      ${_("add-photos","image","photos")}
      <div id="studio-photos"></div>
      <button type="button" id="clear-photos" data-studio="clear" hidden></button>
    </div>
    <details class="studio-defaults">
      <summary data-studio="appearance"></summary>
      <div class="studio-media">
        ${_("add-background","moon","background")}
        ${_("add-music","volume","music")}
        <input id="custom-background" type="file" accept="image/*" hidden />
        <input id="custom-music" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm" hidden />
      </div>
    </details>
    </div>
    <div class="studio-footer">
      <div class="studio-actions">
        <button type="button" class="studio-quiet" id="studio-preview">${x("play")}<span data-studio="preview"></span></button>
        <button class="export-button" type="submit" id="export-gift"><span data-studio="export"></span>${x("arrow")}</button>
      </div>
      <p class="studio-status" id="studio-status" role="status" hidden></p>
      <p class="studio-privacy">${x("lock")}<span data-studio="privacy"></span></p>
    </div>
  </form>
  <dialog class="studio-export gift-dialog" id="studio-export" aria-labelledby="studio-export-title">
    <h2 id="studio-export-title" data-studio="exportTitle"></h2>
    <div class="export-platforms">
      ${["windows","mac","mobile"].map(e=>`<button type="button" class="studio-quiet" data-export-platform="${e}" data-studio="${e}"></button>`).join("")}
    </div>
    <p id="export-progress" role="status" hidden></p>
    <section class="export-share" id="export-share" hidden>
      <h3 data-studio="publishHeading"></h3>
      <p data-studio="publishHelp"></p>
      <code>npm run publish-gift -- "path/to/your-gift.zip"</code>
      <button type="button" class="studio-quiet" id="import-receipt" data-studio="importReceipt"></button>
      <input type="file" id="publication-receipt" accept=".json,application/json" hidden />
      <div id="published-gift" hidden>
        <input type="url" id="published-url" data-studio-label="publishHeading" readonly />
        <img id="published-qr" width="128" height="128" data-studio-alt="qrAlt" />
        <div class="published-actions">
          <a id="open-published-gift" class="studio-quiet" data-studio="openGift" target="_blank" rel="noopener noreferrer"></a>
          <button type="button" class="studio-quiet" id="copy-published-link" data-studio="copyLink"></button>
          <a id="download-published-qr" class="studio-quiet" data-studio="downloadQR" download="Everlight QR.png"></a>
        </div>
      </div>
    </section>
    <div class="dialog-actions"><form method="dialog"><button data-studio="close"></button></form></div>
  </dialog>`;const a=e=>document.getElementById(e);for(const[e,t]of[["recipient","to"],["message","message"],["signature","signature"]])a(e).value=typeof y[t]=="string"?y[t]:"";let $=O.templates.find(({id:e,[g]:t})=>e===y.template&&t===a("message").value)?.id;function H(){return X({...s,language:g,to:a("recipient").value,message:a("message").value,signature:a("signature").value,shape:r.shape})}function ie(){try{const e=H();localStorage.setItem(ae,JSON.stringify({language:g,to:a("recipient").value,message:a("message").value,signature:a("signature").value,template:$,topper:e.topper,shape:e.shape,colors:e.colors,palette:e.palette,background:e.background,track:e.track,ink:e.ink}))}catch{}}function f(){a("export-gift").disabled=!R||l||h,a("studio-preview").disabled=l||h,a("studio-status").hidden=!d&&!h,a("studio-status").textContent=m(h?"working":d),a("add-background").classList.toggle("attached",!!r.backgroundBlob),a("add-music").classList.toggle("attached",!!r.musicBlob)}function ze(){T.querySelectorAll("[data-ink]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.ink===s.ink))),a("studio-ink").value=s.ink}function N(){ze(),T.querySelectorAll("[data-topper]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.topper===s.topper))})}function ne(){T.querySelectorAll("[data-studio]").forEach(t=>{t.textContent=m(t.dataset.studio)}),a("published-url").setAttribute("aria-label",m("publishHeading")),a("published-qr").alt=m("qrAlt");const e=a("blessing-template");e.setAttribute("aria-label",m("template")),e.replaceChildren(new Option(m("template"),""),...O.templates.map(t=>new Option(t.label[g],t.id))),e.value=$||"",a("studio-language").textContent=g==="zh"?"English":"中文",document.title=g==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",se(),f(),N()}function E(e=!1){s=H(),ie(),P.setData(s,e?v:void 0,{background:r.background,music:r.music,shape:r.shape}),N()}let J;function Ie(e){clearTimeout(J),J=setTimeout(()=>{const{url:t,...o}=e;W([o]).catch(()=>{d="storage",f()})},220)}function se(){const e=a("studio-photos"),t=v.map((o,i)=>{const n=document.createElement("div");n.className="studio-photo-row";const u=document.createElement("div");u.className="studio-photo-thumb";const p=new Image;p.src=o.url,p.alt="";const b=document.createElement("button");b.type="button",b.dataset.removePhoto=o.id,b.innerHTML=x("close"),b.setAttribute("aria-label",`${m("remove")} ${i+1}`),u.append(p,b);const z=document.createElement("div");z.className="studio-caption-box";const c=document.createElement("input");c.type="text",c.className="studio-caption-input",c.maxLength=I,c.placeholder=m("captionPlaceholder"),c.setAttribute("aria-label",`${m("captionLabel")} ${i+1}`),c.value=Q(o.caption||"");const C=document.createElement("span");return C.className="studio-caption-count",C.textContent=`${Array.from(c.value).length}/${I}`,c.addEventListener("input",()=>{const S=Q(c.value);c.value!==S&&(c.value=S),o.caption=Y(S),C.textContent=`${Array.from(S).length}/${I}`,Ie(o),P.setData(s,v,{background:r.background,music:r.music,shape:r.shape})}),c.addEventListener("blur",()=>{const{url:S,...ue}=o;W([ue]).catch(()=>{d="storage",f()})}),z.append(c,C),n.append(u,z),n});e.replaceChildren(...t),a("clear-photos").hidden=!v.length}function G(){return D??=U.blob(fe).then(be).then(e=>(oe=e,P.setMedians(e),e)).catch(e=>{throw D=void 0,e}),D}function M(e,t){r[e]&&URL.revokeObjectURL(r[e]),r[e]=t?URL.createObjectURL(t):void 0,r[`${e}Blob`]=t}function L(){E(!0),se(),f()}const V=Promise.allSettled([Ee(),Se(),Pe()]).then(([e,t,o])=>{if(e.status==="fulfilled"?v=e.value.sort((i,n)=>i.order-n.order).map(i=>({...i,caption:Y(i.caption||""),url:URL.createObjectURL(i.blob)})):d="storage",t.status==="fulfilled"&&t.value){if(M("background",t.value),s.background==="night"&&!y.background)try{localStorage.getItem("everlight-background")==="custom"&&(s.background="custom")}catch{}}else s.background==="custom"&&(s.background="night");o.status==="fulfilled"&&o.value?.blob?(M("music",o.value.blob),r.musicExtension=o.value.extension):s.track==="custom"&&(s.track="track1"),R=!0,L()});async function re(e){if(!(!e.length||l||h)){l=!0,d="",f();try{await V;const t=[];for(const[o,i]of Array.from(e).entries())try{t.push(await Ce(i,Date.now()+o))}catch{d="badImage"}try{await W(t)}catch{d="storage"}v.push(...t.map(o=>({...o,url:URL.createObjectURL(o.blob)})))}finally{l=!1,L()}}}async function de(e){if(!(l||h)){l=!0,f();try{await V,e?await xe(e):await Le(),v=v.filter(t=>e&&t.id!==e?!0:(URL.revokeObjectURL(t.url),!1))}catch{d="storage"}finally{l=!1,L()}}}for(const e of["recipient","message","signature"])a(e).addEventListener("input",()=>{e==="message"&&($=void 0,a("blessing-template").value=""),E()});a("studio-language").addEventListener("click",()=>{g=g==="en"?"zh":"en";const e=O.templates.find(({id:t})=>t===$);e&&(a("message").value=e[g]),ne(),L()});a("blessing-template").addEventListener("change",e=>{const t=O.templates.find(({id:o})=>o===e.target.value);t&&($=t.id,a("message").value=t[g],E())});a("studio-inks").addEventListener("click",e=>{const t=e.target.closest("[data-ink]")?.dataset.ink;t&&(s.ink=t,E())});a("studio-ink").addEventListener("input",e=>{s.ink=e.target.value,E()});a("studio-toppers").addEventListener("click",e=>{const t=e.target.closest("[data-topper]")?.dataset.topper;t&&(t==="custom"?a("shape-file").click():(s.topper=t,E()))});a("shape-file").addEventListener("change",async e=>{const[t]=e.target.files;if(e.target.value="",!!t){l=!0,f();try{r.shape=await me(t),s.topper="custom",d=""}catch{d="badShape"}finally{l=!1,L()}}});a("add-photos").addEventListener("click",()=>a("photo-input").click());a("photo-input").addEventListener("change",e=>{re(Array.from(e.target.files)),e.target.value=""});a("add-photos").addEventListener("dragover",e=>e.preventDefault());a("add-photos").addEventListener("drop",e=>{e.preventDefault(),re(e.dataTransfer.files)});a("studio-photos").addEventListener("click",e=>{const t=e.target.closest("[data-remove-photo]");t&&de(t.dataset.removePhoto)});a("clear-photos").addEventListener("click",()=>de());for(const e of["background","music"])a(`add-${e}`).addEventListener("click",()=>a(`custom-${e}`).click()),a(`custom-${e}`).addEventListener("change",async t=>{const[o]=t.target.files;if(t.target.value="",!(!o||l||h)){l=!0,f(),d="";try{if(await V,e==="background"){const i=await te(o,1920);M(e,i),s.background="custom",await Ae(i).catch(()=>{d="storage"})}else{const{audioExtension:i}=await B(async()=>{const{audioExtension:u}=await import("./export-folder-BHqjfjZl.js");return{audioExtension:u}},__vite__mapDeps([0,1,2,3,4,5])),n=i(o);if(!n)throw new Error("Unsupported audio");M(e,o),r.musicExtension=n,s.track="custom",await $e({blob:o,extension:n}).catch(()=>{d="storage"})}}catch{d=e==="music"?"badAudio":"badImage"}finally{l=!1,L()}}});a("studio-preview").addEventListener("click",()=>{E(),G().catch(()=>{}),P.preview(!0)});const le=a("studio-export"),Z=a("export-progress"),j=[...le.querySelectorAll("[data-export-platform]")],K=a("export-share");function w(e){Z.hidden=!e,Z.textContent=m(e)}a("studio-form").addEventListener("submit",e=>{e.preventDefault(),!(l||h||!R)&&(w(""),le.showModal())});async function qe(e){if(!(l||h||!R)){h=!0,f(),w("working");for(const t of j)t.disabled=!0;K.hidden=!0,a("published-gift").hidden=!0;try{const t=H(),o=[...v],i={background:t.background==="custom"?r.backgroundBlob:void 0,music:t.track==="custom"?r.musicBlob:void 0,musicExtension:r.musicExtension},[{exportFolder:n},u,p]=await Promise.all([B(()=>import("./export-folder-BHqjfjZl.js"),__vite__mapDeps([0,1,2,3,4,5])),G(),ve(t).catch(b=>{console.warn("Could not capture poster artwork.",b)})]);await n(t,o,i,u,U,p,e),w(`${e}Done`),K.hidden=e!=="mobile"}catch(t){console.error(t),w("exportError")}finally{h=!1;for(const t of j)t.disabled=!1;f()}}}for(const e of j)e.addEventListener("click",()=>{qe(e.dataset.exportPlatform)});a("import-receipt").addEventListener("click",()=>a("publication-receipt").click());a("publication-receipt").addEventListener("change",async e=>{const[t]=e.target.files;if(e.target.value="",!!t){a("published-gift").hidden=!0;try{if(t.size>4096)throw new Error("Invalid receipt size");const o=Me(JSON.parse(await t.text())),{giftQr:i}=await B(async()=>{const{giftQr:u}=await import("./export-folder-BHqjfjZl.js");return{giftQr:u}},__vite__mapDeps([0,1,2,3,4,5])),n=await i(o);a("published-url").value=o,a("published-qr").src=a("download-published-qr").href=n,a("open-published-gift").href=o,a("published-gift").hidden=!1,w("")}catch{w("receiptError")}}});a("copy-published-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(a("published-url").value),w("copied")}catch{a("published-url").select(),w("copyError")}});ne();E();oe||G().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&P.preview(!0);
