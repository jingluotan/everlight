const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-folder-DsXMxjJf.js","assets/profile-DbVjAZzv.js","assets/index-C_GvCs2u.js","assets/index-CwmtOTjQ.css","assets/three-renderer-5bSFYzf0.js","assets/three-core-Co0FN-4_.js"])))=>i.map(i=>d[i]);
import{_ as U}from"./index-C_GvCs2u.js";import{g as Y,b as pe,m as he,p as ge,s as W,i as me,c as x,d as ee,e as fe,a as be,r as ye,f as ve,P as we,M as I,h as F}from"./profile-DbVjAZzv.js";import"./three-renderer-5bSFYzf0.js";import"./three-core-Co0FN-4_.js";const ke=[{id:"friend-1",category:"friend",label:{en:"Light & warm",zh:"轻松"},en:`Merry Christmas!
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
新年见，祝假期愉快。`}],O={templates:ke},Ee="everlight-card",te="photos",A="media";let q;function xe(){return q??=new Promise((e,t)=>{const o=indexedDB.open(Ee,2);o.onupgradeneeded=i=>{i.oldVersion<1&&o.result.createObjectStore(te,{keyPath:"id"}),i.oldVersion<2&&o.result.createObjectStore(A)},o.onsuccess=()=>e(o.result),o.onerror=()=>t(o.error)}).catch(e=>{throw q=null,e}),q}async function w(e,t,o=te){const i=await xe();return new Promise((n,u)=>{const h=i.transaction(o,e),E=t(h.objectStore(o));h.oncomplete=()=>n(E?.result),h.onabort=()=>u(h.error)})}function Le(){return w("readonly",e=>e.getAll())}function H(e){return w("readwrite",t=>e.forEach(o=>t.put(o)))}function Se(e){return w("readwrite",t=>t.delete(e))}function Ae(){return w("readwrite",e=>e.clear())}function Pe(){return w("readonly",e=>e.get("background"),A)}function $e(e){return w("readwrite",t=>t.put(e,"background"),A)}function Ce(){return w("readonly",e=>e.get("music"),A)}function Me(e){return w("readwrite",t=>t.put(e,"music"),A)}async function ae(e,t){if(e.type&&!e.type.startsWith("image/"))throw new Error("Not an image");const o=await createImageBitmap(e),i=Math.min(1,t/Math.max(o.width,o.height)),n=document.createElement("canvas");n.width=Math.max(1,Math.round(o.width*i)),n.height=Math.max(1,Math.round(o.height*i)),n.getContext("2d").drawImage(o,0,0,n.width,n.height),o.close();const u=await new Promise(h=>n.toBlob(h,"image/webp",.87));if(!u)throw new Error("Photo encoding failed");return u}async function Oe(e,t){const o=await ae(e,1600);return{id:Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join("-"),name:e.name,order:t,blob:o,caption:""}}function Re(e){if(e?.kind!=="everlight-publication"||e.version!==1)throw new Error("Unknown receipt");const t=new URL(e.url);if(t.protocol!=="https:"||t.port||t.username||t.password||t.search||t.hash||!/^everlight-gifts(?:-[a-z0-9]+)?\.pages\.dev$/u.test(t.hostname)||!/^\/[a-z0-9]{20}\/$/u.test(t.pathname))throw new Error("Unknown gift URL");return t.href}const Te=document.getElementById("app"),oe="everlight-letter",ze={studio:["Gift studio","贺卡工作室"],heading:["Make a Christmas gift","制作圣诞礼物"],to:["To","收件人"],message:["Blessing","祝福"],signature:["Signature","署名"],template:["Choose a blessing","选择祝福"],topper:["Tree topper","树顶装饰"],star:["Star","星星"],heart:["Heart","爱心"],snowflake:["Snowflake","雪花"],custom:["Custom","自定义"],shape:["Upload shape","上传图案"],letterStyle:["Letter","祝福文字"],inkColour:["Text colour","文字颜色"],gold:["Warm gold","暖金"],rose:["Rose","玫瑰"],ice:["Ice white","冰白"],champagne:["Champagne","香槟"],photos:["Add photos","添加照片"],clear:["Clear photos","清空照片"],appearance:["Gift defaults","礼物默认设置"],background:["Custom background","自定义背景"],music:["Custom music","自定义音乐"],preview:["Preview show","预览演出"],export:["Export gift","导出礼物"],working:["Packing your gift…","正在打包礼物…"],exportTitle:["Where will they open the gift?","收件人将在哪个设备打开？"],windows:["Windows","Windows"],mac:["macOS","macOS"],mobile:["Phone (iOS / Android)","手机（iOS / Android）"],windowsDone:["Windows package downloaded. Extract it and open Everlight.exe or index.html.","Windows 离线包已下载。解压后打开 Everlight.exe 或 index.html。"],macDone:["macOS package downloaded. The recipient extracts it and double-clicks Everlight.html (no Gatekeeper prompt); Everlight.app adds camera gestures.","macOS 离线包已下载。收件人解压后双击 Everlight.html 即可观看（不会触发 Gatekeeper）；Everlight.app 可额外启用摄像头手势。"],mobileDone:["Web publishing package downloaded. Publish it to get a link that opens on Windows, macOS and phones.","网页发布包已下载。发布成功后，链接可在 Windows、macOS 和手机上打开。"],publishHeading:["Share a web link","分享网页链接"],publishHelp:["On the signed-in publishing computer, drop the ZIP onto publish-gift.bat or run the command below. Import the .everlight-link.json receipt after a successful publish.","在已登录 Cloudflare 的发布电脑上，将 ZIP 拖到 publish-gift.bat，或运行下方命令。发布成功后导入 .everlight-link.json 回执。"],importReceipt:["Import publication receipt","导入发布回执"],receiptError:["Choose a receipt from a successful Everlight publication.","请选择 Everlight 发布成功后生成的回执。"],copyLink:["Copy link","复制链接"],copied:["Link copied.","已复制链接。"],copyError:["Select the link to copy it manually.","请选择链接并手动复制。"],downloadQR:["Download QR code","下载二维码"],openGift:["Open gift","打开成品"],qrAlt:["Scan to open the gift","扫码打开礼物"],close:["Close","关闭"],privacy:["Photos and text stay on this device.","照片和文字仅保存在本机。"],storage:["Browser storage is unavailable.","浏览器存储不可用。"],badImage:["Some images could not be opened.","部分图像无法打开。"],badShape:["Use a visible silhouette on a transparent or light background.","请上传透明或浅色背景上的清晰图案。"],badAudio:["Choose MP3, WAV, Ogg, M4A, FLAC or WebM audio.","请选择 MP3、WAV、Ogg、M4A、FLAC 或 WebM 音频。"],exportError:["The gift could not be packed. Try exporting again.","无法打包礼物，请重试导出。"],posterError:["The poster tree did not render completely. Please retry the export.","海报中的圣诞树未能完整绘制，请重新导出。"],remove:["Remove photo","移除照片"],added:["Added","已添加"],captionPlaceholder:["Add a note (optional)","写一句配文（可选）"],captionLabel:["Photo caption","照片配文"]};function Ie(){try{return JSON.parse(localStorage.getItem(oe))??{}}catch{return{}}}let y=Ie(),m=y.language==="zh"?"zh":"en",s=Y({...y,colors:y.colors??pe.rose,background:y.background||"night"}),b=[],r={shape:s.shape},R=!1,l=!1,g=!1,d="",ie,D;const p=e=>ze[e]?.[m==="zh"?1:0]??"";let j="";const P=he(Te,s,W,{creator:!0,onSettings(e){s=e,G(),ne()},...ge()}),J=(e,t,o)=>`<label class="studio-field" for="${e}"><span data-studio="${t}"></span>${o}</label>`,_=(e,t,o=e)=>`<button class="studio-quiet" type="button" id="${e}">${x(t)}<span data-studio="${o}"></span></button>`,T=document.getElementById("studio-slot");T.innerHTML=`
  <form class="studio-panel" id="studio-form">
    <div class="studio-fields">
    <div class="studio-title">
      <small data-studio="studio"></small>
      <button type="button" id="studio-language" class="studio-quiet"></button>
    </div>
    <h1 data-studio="heading"></h1>
    ${J("recipient","to",'<input id="recipient" maxlength="64" autocomplete="off" />')}
    <div class="message-area">
      <label for="message" data-studio="message"></label>
      <select id="blessing-template" aria-label="Choose a blessing"></select>
      <textarea id="message" rows="3" maxlength="600"></textarea>
    </div>
    ${J("signature","signature",'<input id="signature" maxlength="64" autocomplete="off" />')}
    <fieldset class="studio-topper studio-letter">
      <legend data-studio="letterStyle"></legend>
      <div id="studio-inks">
        ${Object.entries(me).map(([e,t])=>`<button type="button" class="ink-swatch" data-ink="${t}" style="--swatch:${t}"><span data-studio="${e}"></span></button>`).join("")}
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
    <form method="dialog" class="export-close"><button type="submit" id="export-close">${x("close")}</button></form>
  </dialog>`;const a=e=>document.getElementById(e);for(const[e,t]of[["recipient","to"],["message","message"],["signature","signature"]])a(e).value=typeof y[t]=="string"?y[t]:"";let $=O.templates.find(({id:e,[m]:t})=>e===y.template&&t===a("message").value)?.id;function N(){return Y({...s,language:m,to:a("recipient").value,message:a("message").value,signature:a("signature").value,shape:r.shape})}function ne(){try{const e=N();localStorage.setItem(oe,JSON.stringify({language:m,to:a("recipient").value,message:a("message").value,signature:a("signature").value,template:$,topper:e.topper,shape:e.shape,colors:e.colors,palette:e.palette,background:e.background,track:e.track,ink:e.ink}))}catch{}}function f(){a("export-gift").disabled=!R||l||g,a("studio-preview").disabled=l||g,a("studio-status").hidden=!d&&!g,a("studio-status").textContent=p(g?"working":d),a("add-background").classList.toggle("attached",!!r.backgroundBlob),a("add-music").classList.toggle("attached",!!r.musicBlob)}function qe(){T.querySelectorAll("[data-ink]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.ink===s.ink))),a("studio-ink").value=s.ink}function G(){qe(),T.querySelectorAll("[data-topper]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.topper===s.topper))})}function se(){T.querySelectorAll("[data-studio]").forEach(t=>{t.textContent=p(t.dataset.studio)}),a("published-url").setAttribute("aria-label",p("publishHeading")),a("published-qr").alt=p("qrAlt"),a("export-close").setAttribute("aria-label",p("close")),a("export-close").title=p("close"),j&&(a("export-progress").textContent=p(j));const e=a("blessing-template");e.setAttribute("aria-label",p("template")),e.replaceChildren(new Option(p("template"),""),...O.templates.map(t=>new Option(t.label[m],t.id))),e.value=$||"",a("studio-language").textContent=m==="zh"?"English":"中文",document.title=m==="zh"?"Everlight · 贺卡工作室":"Everlight · Gift studio",re(),f(),G()}function k(e=!1){s=N(),ne(),P.setData(s,e?b:void 0,{background:r.background,music:r.music,shape:r.shape}),G()}let Z;function De(e){clearTimeout(Z),Z=setTimeout(()=>{const{url:t,...o}=e;H([o]).catch(()=>{d="storage",f()})},220)}function re(){const e=a("studio-photos"),t=b.map((o,i)=>{const n=document.createElement("div");n.className="studio-photo-row";const u=document.createElement("div");u.className="studio-photo-thumb";const h=new Image;h.src=o.url,h.alt="";const E=document.createElement("button");E.type="button",E.dataset.removePhoto=o.id,E.innerHTML=x("close"),E.setAttribute("aria-label",`${p("remove")} ${i+1}`),u.append(h,E);const z=document.createElement("div");z.className="studio-caption-box";const c=document.createElement("input");c.type="text",c.className="studio-caption-input",c.maxLength=I,c.placeholder=p("captionPlaceholder"),c.setAttribute("aria-label",`${p("captionLabel")} ${i+1}`),c.value=F(o.caption||"");const C=document.createElement("span");return C.className="studio-caption-count",C.textContent=`${Array.from(c.value).length}/${I}`,c.addEventListener("input",()=>{const S=F(c.value);c.value!==S&&(c.value=S),o.caption=ee(S),C.textContent=`${Array.from(S).length}/${I}`,De(o),P.setData(s,b,{background:r.background,music:r.music,shape:r.shape})}),c.addEventListener("blur",()=>{const{url:S,...ce}=o;H([ce]).catch(()=>{d="storage",f()})}),z.append(c,C),n.append(u,z),n});e.replaceChildren(...t),a("clear-photos").hidden=!b.length}function V(){return D??=W.blob(be).then(ye).then(e=>(ie=e,P.setMedians(e),e)).catch(e=>{throw D=void 0,e}),D}function M(e,t){r[e]&&URL.revokeObjectURL(r[e]),r[e]=t?URL.createObjectURL(t):void 0,r[`${e}Blob`]=t}function L(){k(!0),re(),f()}const Q=Promise.allSettled([Le(),Pe(),Ce()]).then(([e,t,o])=>{if(e.status==="fulfilled"?b=e.value.sort((i,n)=>i.order-n.order).map(i=>({...i,caption:ee(i.caption||""),url:URL.createObjectURL(i.blob)})):d="storage",t.status==="fulfilled"&&t.value){if(M("background",t.value),s.background==="night"&&!y.background)try{localStorage.getItem("everlight-background")==="custom"&&(s.background="custom")}catch{}}else s.background==="custom"&&(s.background="night");o.status==="fulfilled"&&o.value?.blob?(M("music",o.value.blob),r.musicExtension=o.value.extension):s.track==="custom"&&(s.track="track1"),R=!0,L()});async function de(e){if(!(!e.length||l||g)){l=!0,d="",f();try{await Q;const t=[];for(const[o,i]of Array.from(e).entries())try{t.push(await Oe(i,Date.now()+o))}catch{d="badImage"}try{await H(t)}catch{d="storage"}b.push(...t.map(o=>({...o,url:URL.createObjectURL(o.blob)})))}finally{l=!1,L()}}}async function le(e){if(!(l||g)){l=!0,f();try{await Q,e?await Se(e):await Ae(),b=b.filter(t=>e&&t.id!==e?!0:(URL.revokeObjectURL(t.url),!1))}catch{d="storage"}finally{l=!1,L()}}}for(const e of["recipient","message","signature"])a(e).addEventListener("input",()=>{e==="message"&&($=void 0,a("blessing-template").value=""),k()});a("studio-language").addEventListener("click",()=>{m=m==="en"?"zh":"en";const e=O.templates.find(({id:t})=>t===$);e&&(a("message").value=e[m]),se(),L()});a("blessing-template").addEventListener("change",e=>{const t=O.templates.find(({id:o})=>o===e.target.value);t&&($=t.id,a("message").value=t[m],k())});a("studio-inks").addEventListener("click",e=>{const t=e.target.closest("[data-ink]")?.dataset.ink;t&&(s.ink=t,k())});a("studio-ink").addEventListener("input",e=>{s.ink=e.target.value,k()});a("studio-toppers").addEventListener("click",e=>{const t=e.target.closest("[data-topper]")?.dataset.topper;t&&(t==="custom"?a("shape-file").click():(s.topper=t,k()))});a("shape-file").addEventListener("change",async e=>{const[t]=e.target.files;if(e.target.value="",!!t){l=!0,f();try{r.shape=await fe(t),s.topper="custom",d=""}catch{d="badShape"}finally{l=!1,L()}}});a("add-photos").addEventListener("click",()=>a("photo-input").click());a("photo-input").addEventListener("change",e=>{de(Array.from(e.target.files)),e.target.value=""});a("add-photos").addEventListener("dragover",e=>e.preventDefault());a("add-photos").addEventListener("drop",e=>{e.preventDefault(),de(e.dataTransfer.files)});a("studio-photos").addEventListener("click",e=>{const t=e.target.closest("[data-remove-photo]");t&&le(t.dataset.removePhoto)});a("clear-photos").addEventListener("click",()=>le());for(const e of["background","music"])a(`add-${e}`).addEventListener("click",()=>a(`custom-${e}`).click()),a(`custom-${e}`).addEventListener("change",async t=>{const[o]=t.target.files;if(t.target.value="",!(!o||l||g)){l=!0,f(),d="";try{if(await Q,e==="background"){const i=await ae(o,1920);M(e,i),s.background="custom",await $e(i).catch(()=>{d="storage"})}else{const{audioExtension:i}=await U(async()=>{const{audioExtension:u}=await import("./export-folder-DsXMxjJf.js");return{audioExtension:u}},__vite__mapDeps([0,1,2,3,4,5])),n=i(o);if(!n)throw new Error("Unsupported audio");M(e,o),r.musicExtension=n,s.track="custom",await Me({blob:o,extension:n}).catch(()=>{d="storage"})}}catch{d=e==="music"?"badAudio":"badImage"}finally{l=!1,L()}}});a("studio-preview").addEventListener("click",()=>{k(),V().catch(()=>{}),P.preview(!0)});const ue=a("studio-export"),K=a("export-progress"),B=[...ue.querySelectorAll("[data-export-platform]")],X=a("export-share");function v(e){j=e,K.hidden=!e,K.textContent=p(e)}a("studio-form").addEventListener("submit",e=>{e.preventDefault(),!(l||g||!R)&&(v(""),ue.showModal())});async function _e(e){if(!(l||g||!R)){g=!0,f(),v("working");for(const t of B)t.disabled=!0;X.hidden=!0,a("published-gift").hidden=!0;try{const t=N(),o=[...b],i={background:t.background==="custom"?r.backgroundBlob:void 0,music:t.track==="custom"?r.musicBlob:void 0,musicExtension:r.musicExtension},[{exportFolder:n},u,h]=await Promise.all([U(()=>import("./export-folder-DsXMxjJf.js"),__vite__mapDeps([0,1,2,3,4,5])),V(),ve(t)]);await n(t,o,i,u,W,h,e),v(`${e}Done`),X.hidden=e!=="mobile"}catch(t){console.error(t),v(t instanceof we?"posterError":"exportError")}finally{g=!1;for(const t of B)t.disabled=!1;f()}}}for(const e of B)e.addEventListener("click",()=>{_e(e.dataset.exportPlatform)});a("import-receipt").addEventListener("click",()=>a("publication-receipt").click());a("publication-receipt").addEventListener("change",async e=>{const[t]=e.target.files;if(e.target.value="",!!t){a("published-gift").hidden=!0;try{if(t.size>4096)throw new Error("Invalid receipt size");const o=Re(JSON.parse(await t.text())),{giftQr:i}=await U(async()=>{const{giftQr:u}=await import("./export-folder-DsXMxjJf.js");return{giftQr:u}},__vite__mapDeps([0,1,2,3,4,5])),n=await i(o);a("published-url").value=o,a("published-qr").src=a("download-published-qr").href=n,a("open-published-gift").href=o,a("published-gift").hidden=!1,v("")}catch{v("receiptError")}}});a("copy-published-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(a("published-url").value),v("copied")}catch{a("published-url").select(),v("copyError")}});se();k();ie||V().catch(()=>{});new URLSearchParams(location.search).get("start")==="profile"&&P.preview(!0);
