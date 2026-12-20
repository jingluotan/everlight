(()=>{var v_=Object.defineProperty;var Yf=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var y_=(e,t)=>{for(var n in t)v_(e,n,{get:t[n],enumerable:!0})};function Oa(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=wr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function Ds(){throw Error("Invalid UTF8")}function Kf(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}function om(e){if(T_)e=(w_||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){let r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function lm(e){wr.setTimeout((()=>{throw e}),0)}function ep(){var e=wr.navigator;return e&&(e=e.userAgent)?e:""}function tl(e){return tl[" "](e),e}function E_(e){let t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);let i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let u=r.charAt(l++),d=Ia[u];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(u))throw Error("Unknown base64 encoding at char: "+u)}return c}hm();let l=0;for(;;){let c=o(-1),u=o(0),d=o(64),h=o(64);if(h===64&&c===-1)break;a(c<<2|u>>4),d!=64&&(a(u<<4&240|d>>2),h!=64&&a(d<<6&192|h))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function hm(){if(!Ia){Ia={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=e.concat(t[n].split(""));cm[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Ia[r]===void 0&&(Ia[r]=s)}}}}function I_(e){return R_[e]||""}function dm(e){if(!um)return E_(e);e=ip.test(e)?e.replace(ip,I_):e,e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function fu(e){return C_&&e!=null&&e instanceof Uint8Array}function Vs(){return P_||=new mi(null,Tr)}function pu(e){fm(Tr);var t=e.g;return(t=t==null||fu(t)?t:typeof t=="string"?dm(t):null)==null?t:e.g=t}function fm(e){if(e!==Tr)throw Error("illegal external caller")}function pm(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Xh(e){return pm(e=Error(e),"warning"),e}function Ar(e,t){if(e!=null){var n=L_??={},i=n[e]||0;i>=t||(n[e]=i+1,pm(e=Error(),"incident"),lm(e))}}function Or(){return typeof BigInt=="function"}function gi(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}function Ha(e,t){Br||wt in e||gm(e,mm),e[wt]|=t}function We(e,t){Br||wt in e||gm(e,mm),e[wt]=t}function Wa(e){return Ha(e,34),e}function Ba(e){return Ha(e,8192),e}function En(e,t){return t===void 0?e.h!==Gs&&!!(2&(0|e.v[wt])):!!(2&t)&&e.h!==Gs}function mu(e,t){if(e!=null){if(typeof e=="string")e=e?new mi(e,Tr):Vs();else if(e.constructor!==mi)if(fu(e))e=e.length?new mi(new Uint8Array(e),Tr):Vs();else{if(!t)throw Error();e=void 0}}return e}function _m(e,t,n){let i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let a=s+(r?-1:0);for(t=128&t?1:0;t<a;t++)n(t-i,e[t]);if(r){e=e[s-1];for(let o in e)!isNaN(o)&&n(+o,e[o])}}function kr(e){return 128&e?xm:void 0}function el(e){return e.Na=!0,e}function An(e){var t=e;if(op(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(B_(t)&&!Number.isSafeInteger(t))throw Error(String(t));return nl?BigInt(e):e=k_(e)?e?"1":"0":op(e)?e.trim()||"0":String(e)}function lp(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}function cp(e){let t=e>>>0;Se=t,Ne=(e-t)/4294967296>>>0}function Rr(e){if(e<0){cp(-e);let[t,n]=vu(Se,Ne);Se=t>>>0,Ne=n>>>0}else cp(e)}function gu(e){let t=X_||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),Ne=0,Se=t.getUint32(0,!0)}function $h(e,t){let n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:ka(e,t)}function q_(e,t){return An(Or()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):ka(e,t))}function _u(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=$h(e,t))=="number"?n?-e:e:n?"-"+e:e}function vm(e,t){return Or()?An(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):An(xu(e,t))}function ka(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Or()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+hp(n)+hp(e));return n}function hp(e){return e=String(e),"0000000".slice(e.length)+e}function xu(e,t){if(2147483648&t)if(Or())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=vu(e,t);e="-"+ka(n,i)}else e=ka(e,t);return e}function il(e){if(e.length<16)Rr(Number(e));else if(Or())e=BigInt(e),Se=Number(e&BigInt(4294967295))>>>0,Ne=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Ne=Se=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Ne*=1e6,Se=1e6*Se+r,Se>=4294967296&&(Ne+=Math.trunc(Se/4294967296),Ne>>>=0,Se>>>=0)}if(t){let[i,s]=vu(Se,Ne);Se=i,Ne=s}}}function vu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Kn(e){return Array.prototype.slice.call(e)}function Pa(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function pi(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function za(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function ym(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}function qa(e){switch(typeof e){case"bigint":return!0;case"number":return sl(e);case"string":return Z_.test(e);default:return!1}}function zr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return sl(e)?0|e:void 0}function Mm(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return sl(e)?e>>>0:void 0}function bm(e){let t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(il(e),xu(Se,Ne))}function yu(e){return e=Ir(e),Hs(e)||(Rr(e),e=_u(Se,Ne)),e}function Sm(e){var t=Ir(Number(e));return Hs(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),bm(e))}function wm(e){var t=Ir(Number(e));return Hs(t)?An(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Or()?An(Xa(64,BigInt(e))):An(bm(e)))}function Tm(e){return Hs(e)?e=An(yu(e)):(e=Ir(e),Hs(e)?e=String(e):(Rr(e),e=xu(Se,Ne)),e=An(e)),e}function Q_(e){return e==null?e:typeof e=="bigint"?(Yh(e)?e=Number(e):(e=Xa(64,e),e=Yh(e)?Number(e):String(e)),e):qa(e)?typeof e=="number"?yu(e):Sm(e):void 0}function Yo(e){let t=typeof e;return e==null?e:t==="bigint"?An(Xa(64,e)):qa(e)?t==="string"?wm(e):Tm(e):void 0}function Am(e){if(typeof e!="string")throw Error();return e}function Ya(e){if(e!=null&&typeof e!="string")throw Error();return e}function tn(e){return e==null||typeof e=="string"?e:void 0}function Mu(e,t,n,i){return e!=null&&e[Er]===Cr?e:Array.isArray(e)?((i=(n=0|e[wt])|32&i|2&i)!==n&&We(e,i),new t(e)):(n?2&i?((e=t[sp])||(Wa((e=new t).v),e=t[sp]=e),t=e):t=new t:t=void 0,t)}function J_(e,t,n){if(t)t:{if(!qa(t=e))throw Xh("int64");switch(typeof t){case"string":t=wm(t);break t;case"bigint":t=An(Xa(64,t));break t;default:t=Tm(t)}}else t=Yo(e);return(e=t)==null?n?$_:void 0:e}function up(e){return e}function Nh(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}function ex(e,t,n,i,s,r){return e=Mu(e,i,n,r),s&&(e=Su(e)),e}function nx(e){return[e,this.get(e)]}function dp(){return ix||=new Fi(Wa([]),void 0,void 0,void 0,j_)}function rl(e){return Tn?e[Tn]:void 0}function $o(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}function rx(e,t){t<100||Ar(U_,1)}function al(e,t,n,i){let s=i!==void 0;i=!!i;var r,a=Tn;!s&&Br&&a&&(r=e[a])&&$o(r,rx),a=[];var o=e.length;let l;r=4294967295;let c=!1,u=!!(64&t),d=u?128&t?0:-1:void 0;1&t||(l=o&&e[o-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--o:l=void 0,!u||128&t||s||(c=!0,r=r-d+d)),t=void 0;for(var h=0;h<o;h++){let f=e[h];if(f!=null&&(f=n(f,i))!=null)if(u&&h>=r){let g=h-d;(t??={})[g]=f}else a[h]=f}if(l)for(let f in l){if((o=l[f])==null||(o=n(o,i))==null)continue;let g;h=+f,u&&!Number.isNaN(h)&&(g=h+d)<r?a[g]=o:(t??={})[f]=o}return t&&(c?a.push(t):a[r]=t),s&&Tn&&(e=rl(e))&&e instanceof Zh&&(a[Tn]=(function(f){let g=new Zh;return $o(f,((y,m,p)=>{g[m]=Kn(p)})),g.da=f.da,g})(e)),a}function ax(e){return e[0]=Va(e[0]),e[1]=Va(e[1]),e}function Va(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return Yh(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[wt];return e.length===0&&1&t?void 0:al(e,t,Va)}if(e!=null&&e[Er]===Cr)return Em(e);if(e instanceof mi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(um){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),hm(),n=cm[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,u=0;for(;c<t.length-2;c+=3){var r=t[c],a=t[c+1],o=t[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[u++]=l+r+a+o}switch(l=0,o=s,t.length-c){case 2:o=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[u]=n[t>>2]+n[(3&t)<<4|l>>4]+o+s}t=i.join("")}e=e.g=t}return e}return e instanceof Fi?e=e.size!==0?e.V(ax):void 0:void 0}return e}function Em(e){return al(e=e.v,0|e[wt],Va)}function Ns(e,t){return Cm(e,t[0],t[1])}function Cm(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[wt],tp&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(tp)throw Error("carr");Ar(N_,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&We(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+t]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break t}}if(t){if((o=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return We(e,64|s|i),e}function cx(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[wt];return e.length===0&&1&n?void 0:fp(e,n,t)}if(e!=null&&e[Er]===Cr)return pp(e);if(e instanceof Fi){if(2&(t=e.J))return e;if(!e.size)return;if(n=Wa(e.V()),e.K)for(e=0;e<n.length;e++){let i=n[e],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Er]===Cr?pp(s):Array.isArray(s)?fp(s,0|s[wt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof mi?e:void 0}function fp(e,t,n){return 2&t||(!n||4096&t||16&t?e=Vr(e,t,!1,n&&!(16&t)):(Ha(e,34),4&t&&Object.freeze(e))),e}function bu(e,t,n){return e=new e.constructor(t),n&&(e.h=Gs),e.m=Gs,e}function pp(e){let t=e.v,n=0|t[wt];return En(e,n)?e:wu(e,t,n)?bu(e,t):Vr(t,n)}function Vr(e,t,n,i){return i??=!!(34&t),e=al(e,t,cx,i),i=32,n&&(i|=2),We(e,t=16769217&t|i),e}function Su(e){let t=e.v,n=0|t[wt];return En(e,n)?wu(e,t,n)?bu(e,t,!0):new e.constructor(Vr(t,n,!1)):e}function Gr(e){if(e.h!==Gs)return!1;var t=e.v;return Ha(t=Vr(t,0|t[wt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function Hr(e){if(!Gr(e)&&En(e,0|e.v[wt]))throw Error()}function Xs(e,t){t===void 0&&(t=0|e[wt]),32&t&&!(4096&t)&&We(e,4096|t)}function wu(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(We(t,2|n),e.h=Gs,!0)}function Me(e,t,n,i,s){if((t=Ui(e.v,t,n,s))!==null||i&&e.m!==Gs)return t}function Ui(e,t,n,i){if(t===-1)return null;let s=t+(n?0:-1),r=e.length-1,a,o;if(!(r<1+(n?0:-1))){if(s>=r)if(a=e[r],a!=null&&typeof a=="object"&&a.constructor===Object)n=a[t],o=!0;else{if(s!==r)return;n=a}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[t]=i:e[s]=i,i}return n}}function ue(e,t,n,i){Hr(e),Ge(e=e.v,0|e[wt],t,n,i)}function Ge(e,t,n,i,s){let r=n+(s?0:-1);var a=e.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=e[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,t}return r<=a?(e[r]=i,t):(i!==void 0&&(n>=(a=(t??=0|e[wt])>>14&1023||536870912)?i!=null&&(e[a+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Fs(){return O_===void 0?2:4}function Us(e,t,n,i,s){let r=e.v,a=0|r[wt];i=En(e,a)?1:i,s=!!s||i===3,i===2&&Gr(e)&&(r=e.v,a=0|r[wt]);let o=(e=Tu(r,t))===Ws?7:0|e[wt],l=Au(o,a);var c=!(4&l);if(c){4&l&&(e=Kn(e),o=0,l=Bs(l,a),a=Ge(r,a,t,e));let u=0,d=0;for(;u<e.length;u++){let h=n(e[u]);h!=null&&(e[d++]=h)}d<u&&(e.length=d),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==o&&(We(e,l),2&l&&Object.freeze(e)),Rm(e,l,r,a,t,i,c,s)}function Rm(e,t,n,i,s,r,a,o){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Os(t)||((t|=!e.length||a&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&We(e,t),Object.freeze(e)):(r===2&&Os(t)&&(e=Kn(e),l=0,t=Bs(t,i),i=Ge(n,i,s,e)),Os(t)||(o||(t|=16),t!==l&&We(e,t))),2&t||!(4096&t||16&t)||Xs(n,i),e}function Tu(e,t,n){return e=Ui(e,t,n),Array.isArray(e)?e:Ws}function Au(e,t){return 2&t&&(e|=2),1|e}function Os(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function Im(e){return mu(e,!0)}function Pm(e){e=Kn(e);for(let t=0;t<e.length;t++){let n=e[t]=Kn(e[t]);Array.isArray(n[1])&&(n[1]=Wa(n[1]))}return Ba(e)}function is(e,t,n,i){Hr(e),Ge(e=e.v,0|e[wt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Wr(e,t,n){if(2&t)throw Error();let i=kr(t),s=Tu(e,n,i),r=s===Ws?7:0|s[wt],a=Au(r,t);return(2&a||Os(a)||16&a)&&(a===r||Os(a)||We(s,a),s=Kn(s),r=0,a=Bs(a,t),Ge(e,t,n,s,i)),a&=-13,a!==r&&We(s,a),s}function Oh(e,t){var n=Sg;return Cu(Eu(e=e.v),e,void 0,n)===t?t:-1}function Eu(e){if(Br)return e[Ea]??(e[Ea]=new Map);if(Ea in e)return e[Ea];let t=new Map;return Object.defineProperty(e,Ea,{value:t}),t}function Lm(e,t,n,i,s){let r=Eu(e),a=Cu(r,e,t,n,s);return a!==i&&(a&&(t=Ge(e,t,a,void 0,s)),r.set(n,i)),t}function Cu(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Ui(t,o,s)!=null&&(r!==0&&(n=Ge(t,n,r,void 0,s)),r=o)}return e.set(i,r),r}function Ru(e,t,n){let i=0|e[wt],s=kr(i),r=Ui(e,n,s),a;if(r!=null&&r[Er]===Cr){if(!En(r))return Gr(r),r.v;a=r.v}else Array.isArray(r)&&(a=r);if(a){let o=0|a[wt];2&o&&(a=Vr(a,o))}return a=Ns(a,t),a!==r&&Ge(e,i,n,a,s),a}function Dm(e,t,n,i,s){let r=!1;if((i=Ui(e,i,s,(a=>{let o=Mu(a,n,!1,t);return r=o!==a&&o!=null,o})))!=null)return r&&!En(i)&&Xs(e,t),i}function ne(e,t,n,i){let s=e.v,r=0|s[wt];if((t=Dm(s,r,t,n,i))==null)return t;if(r=0|s[wt],!En(e,r)){let a=Su(t);a!==t&&(Gr(e)&&(s=e.v,r=0|s[wt]),r=Ge(s,r,n,t=a,i),Xs(s,r))}return t}function Fm(e,t,n,i,s,r,a,o){var l=En(e,n);r=l?1:r,a=!!a||r===3,l=o&&!l,(r===2||l)&&Gr(e)&&(n=0|(t=e.v)[wt]);var c=(e=Tu(t,s))===Ws?7:0|e[wt],u=Au(c,n);if(o=!(4&u)){var d=e,h=n;let f=!!(2&u);f&&(h|=2);let g=!f,y=!0,m=0,p=0;for(;m<d.length;m++){let b=Mu(d[m],i,!1,h);if(b instanceof i){if(!f){let T=En(b);g&&=!T,y&&=T}d[p++]=b}}p<m&&(d.length=p),u|=4,u=y?-4097&u:4096|u,u=g?8|u:-9&u}if(u!==c&&(We(e,u),2&u&&Object.freeze(e)),l&&!(8&u||!e.length&&(r===1||r===4&&(2&u||!(16&u)&&32&n)))){for(Os(u)&&(e=Kn(e),u=Bs(u,n),n=Ge(t,n,s,e)),i=e,l=u,c=0;c<i.length;c++)(d=i[c])!==(u=Su(d))&&(i[c]=u);l|=8,We(e,u=l=i.length?4096|l:-4097&l)}return Rm(e,u,t,n,s,r,o,a)}function Ni(e,t,n){let i=e.v;return Fm(e,i,0|i[wt],t,n,Fs(),!1,!0)}function Um(e){return e==null&&(e=void 0),e}function Dt(e,t,n,i,s){return ue(e,n,i=Um(i),s),i&&!En(i)&&Xs(e.v),e}function Fa(e,t,n,i){t:{var s=i=Um(i);Hr(e);let r=e.v,a=0|r[wt];if(s==null){let o=Eu(r);if(Cu(o,r,a,n)!==t)break t;o.set(n,0)}else a=Lm(r,a,n,t);Ge(r,a,t,s)}i&&!En(i)&&Xs(e.v)}function Bs(e,t){return-273&(2&t?2|e:-3&e)}function Iu(e,t,n,i){var s=i;Hr(e),e=Fm(e,i=e.v,0|i[wt],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Ws?7:0|e[wt],(s=En(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&We(e,n),s||Xs(i)}function Hn(e,t,n){return zr(Me(e,t,void 0,n))}function Nm(e){return(du?Me(e,2,void 0,void 0,Yo):Yo(Me(e,2)))??hx}function Le(e,t){return Me(e,t,void 0,void 0,pi)??0}function Oi(e,t,n){if(n!=null){if(typeof n!="number"||!sl(n))throw Xh("int32");n|=0}ue(e,t,n)}function Lt(e,t,n){ue(e,t,Pa(n))}function Cn(e,t,n){is(e,t,Ya(n),"")}function Zo(e,t,n){{Hr(e);let a=e.v,o=0|a[wt];if(n==null)Ge(a,o,t);else{var i=e=n===Ws?7:0|n[wt],s=Os(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Kn(n),i=0,e=Bs(e,o),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??(du?1024:0),s=0;s<n.length;s++){let l=n[s],c=Am(l);Object.is(l,c)||(r&&(n=Kn(n),i=0,e=Bs(e,o),r=!1),n[s]=c)}e!==i&&(r&&(n=Kn(n),e=Bs(e,o)),We(n,e)),Ge(a,o,t,n)}}}function ol(e,t,n){Hr(e),Us(e,t,tn,2,!0).push(Am(n))}function Pu(e,t){if(typeof e=="string")return new xr(dm(e),t);if(Array.isArray(e))return new xr(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new xr(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new xr(e,!1);if(e.constructor===mi)return t=pu(e)||new Uint8Array(0),new xr(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new xr(e,!1);throw Error()}function Pr(e,t){let n,i=0,s=0,r=0,a=e.h,o=e.g;do n=a[o++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=a[o++],s|=(127&n)<<r;if(ks(e,o),!(128&n))return t(i>>>0,s>>>0);throw Error()}function Lu(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return ks(e,n),!!(127&t)}throw Error()}function rs(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return ks(e,n),s}function Bi(e){return rs(e)>>>0}function Qo(e){var t=e.h;let n=e.g;var i=t[n],s=t[n+1];let r=t[n+2];return t=t[n+3],ks(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function ux(e){return rs(e)}function ks(e,t){if(e.g=t,t>e.l)throw Error()}function Om(e,t){if(t<0)throw Error();let n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function Bm(e,t){if(t==0)return Vs();var n=Om(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):W_?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Vs():new mi(n,Tr)}function km(e,t,n,i){if(Jo.length){let s=Jo.pop();return s.o(i),s.g.init(e,t,n,i),s}return new dx(e,t,n,i)}function zm(e){e.g.clear(),e.l=-1,e.h=-1,Jo.length<100&&Jo.push(e)}function Vm(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=Bi(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Go(e){switch(e.h){case 0:e.h!=0?Go(e):Lu(e.g);break;case 1:ks(e=e.g,e.g+8);break;case 2:if(e.h!=2)Go(e);else{var t=Bi(e.g);ks(e=e.g,e.g+t)}break;case 5:ks(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!Vm(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Go(e)}break;default:throw Error()}}function $a(e,t,n){let i=e.g.l;var s=Bi(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function Du(e){var t=Bi(e.g),n=Om(e=e.g,t);if(e=e.h,S_){var i,s=e;(i=Uh)||(i=Uh=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(o){if(Bo===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Bo=!0}catch{Bo=!1}}throw!Bo&&(Uh=void 0),o}}else{t=(r=n)+t,n=[];let o,l=null;for(;r<t;){var a=e[r++];a<128?n.push(a):a<224?r>=t?Ds():(o=e[r++],a<194||(192&o)!=128?(r--,Ds()):n.push((31&a)<<6|63&o)):a<240?r>=t-1?Ds():(o=e[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=e[r++]))!=128?(r--,Ds()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=t-2?Ds():(o=e[r++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Ds()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):Ds(),n.length>=8192&&(l=Kf(l,n),n.length=0)}r=Kf(l,n)}return r}function Gm(e){let t=Bi(e.g);return Bm(e.g,t)}function ll(e,t,n){var i=Bi(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}function gp(e){return e?/^\d+$/.test(e)?(il(e),new Qh(Se,Ne)):null:fx||=new Qh(0,0)}function _p(e){return e?/^-?\d+$/.test(e)?(il(e),new Jh(Se,Ne)):null:px||=new Jh(0,0)}function br(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Xr(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function cl(e,t){if(t>=0)Xr(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Fu(e){var t=Se;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Lr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Wn(e,t,n){Xr(e.g,8*t+n)}function Uu(e,t){return Wn(e,t,2),t=e.g.end(),Lr(e,t),t.push(e.h),t}function Nu(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function hl(e,t,n){Wn(e,t,2),Xr(e.g,n.length),Lr(e,e.g.end()),Lr(e,n)}function jo(e,t,n,i){n!=null&&(t=Uu(e,t),i(n,e),Nu(e,t))}function _i(){let e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}function xi(e,t,n){var i=e.v;Tn&&Tn in i&&(i=i[Tn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}function dl(e,t){return new qr(e,t,Ou)}function $m(e,t,n,i,s){jo(e,n,jm(t,i),s)}function qs(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(d){switch(typeof d){case"boolean":return ox||=[0,void 0,!0];case"number":return d>0?void 0:d===0?lx||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1];let a=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++a])=="function"&&(s.ma=!0,Zm??=r,Qm??=i[a+1],r=i[a+=2]));let o={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let d;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof qr?d=r:(d=gx,a--),d?.l){r=i[++a],c=i;var u=a;typeof r=="function"&&(r=r(),c[u]=r),c=r}for(u=l+1,typeof(r=i[++a])=="number"&&r<0&&(u-=r,r=i[++a]);l<u;l++){let h=o[l];c?n(s,l,d,c,h):t(s,l,d,h)}}return i[e]=s}function Jm(e){return Array.isArray(e)?e[0]instanceof qr?e:[_x,e]:[e,void 0]}function jm(e,t){return e instanceof Tt?e.v:Array.isArray(e)?Ns(e,t):void 0}function zu(e,t,n,i){let s=n.g;e[t]=i?(r,a,o)=>s(r,a,o,i):s}function Vu(e,t,n,i,s){let r=n.g,a,o;e[t]=(l,c,u)=>r(l,c,u,o||=qs(pl,zu,Vu,i).T,a||=Gu(i),s)}function Gu(e){let t=e[jh];if(t!=null)return t;let n=qs(pl,zu,Vu,e);return t=n.ma?(i,s)=>Zm(i,s,n):(i,s)=>{for(;Vm(s)&&s.h!=4;){var r=s.l,a=n[r];if(a==null){var o=n.ba;o&&(o=o[r])&&(o=vx(o))!=null&&(a=n[r]=o)}if(a==null||!a(s,i,r)){if(a=(o=s).m,Go(o),o.ha)var l=void 0;else l=o.g.g-a,o.g.g=a,l=Bm(o.g,l);a=void 0,o=i,l&&((a=o[Tn]??(o[Tn]=new Zh))[r]??(a[r]=[])).push(l)}}return(i=rl(i))&&(i.da=n.qa[vp]),!0},e[jh]=t,e[vp]=xx.bind(e),t}function xx(e,t,n,i){var s=this[pl];let r=this[jh],a=Ns(void 0,s.T),o=rl(e);if(o){var l=!1,c=s.ba;if(c){if(s=(u,d,h)=>{if(h.length!==0)if(c[d])for(let f of h){u=km(f);try{l=!0,r(a,u)}finally{zm(u)}}else i?.(e,d,h)},t==null)$o(o,s);else if(o!=null){let u=o[t];u&&s(o,t,u)}if(l){let u=0|e[wt];if(2&u&&2048&u&&!n?.Ka)throw Error();let d=kr(u),h=(f,g)=>{if(Ui(e,f,d)!=null){if(n?.Qa===1)return;throw Error()}g!=null&&(u=Ge(e,u,f,g,d)),delete o[f]};t==null?_m(a,0|a[wt],((f,g)=>{h(f,g)})):h(t,Ui(a,t,d))}}}}function vx(e){let t=(e=Jm(e))[0].g;if(e=e[1]){let n=Gu(e),i=qs(pl,zu,Vu,e).T;return(s,r,a)=>t(s,r,a,i,n)}return t}function ml(e,t,n){e[t]=n.h}function gl(e,t,n,i){let s,r,a=n.h;e[t]=(o,l,c)=>a(o,l,c,r||=qs(fl,ml,gl,i).T,s||=Km(i))}function Km(e){let t=e[xp];if(!t){let n=qs(fl,ml,gl,e);t=(i,s)=>tg(i,s,n),e[xp]=t}return t}function tg(e,t,n){_m(e,0|e[wt],((i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.ba)&&(l=l[o])){var c=(l=Jm(l))[0].h;if(l=l[1]){let u=Km(l),d=qs(fl,ml,gl,l).T;l=a.ma?Qm(d,u):(h,f,g)=>c(h,f,g,d,u)}else l=c;return a[o]=l}})(n,i);r?r(t,s,i):i<500||Ar(qh,3)}})),(e=rl(e))&&$o(e,((i,s,r)=>{for(Lr(t,t.g.end()),i=0;i<r.length;i++)Lr(t,pu(r[i])||new Uint8Array(0))}))}function Yr(e,t){if(Array.isArray(t)){var n=0|t[wt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&We(t,e),2&e&&Object.freeze(t),t}}function dn(e,t,n){return new qr(e,t,n)}function $r(e,t,n){return new qr(e,t,n)}function Qe(e,t,n){Ge(e,0|e[wt],t,n,kr(0|e[wt]))}function eg(e,t,n){(t=pi(t))!=null&&(Wn(e,n,5),e=e.g,gu(t),Fu(e))}function ng(e,t,n){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(Xa(64,i));if(qa(i)){if(s==="string")return Sm(i);if(s==="number")return yu(i)}})(t),t!=null&&(typeof t=="string"&&_p(t),t!=null))switch(Wn(e,n,0),typeof t){case"number":e=e.g,Rr(t),br(e,Se,Ne);break;case"bigint":n=BigInt.asUintN(64,t),n=new Jh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),br(e.g,n.h,n.g);break;default:n=_p(t),br(e.g,n.h,n.g)}}function ig(e,t,n){(t=zr(t))!=null&&t!=null&&(Wn(e,n,0),cl(e.g,t))}function sg(e,t,n){(t=ym(t))!=null&&(Wn(e,n,0),e.g.g.push(t?1:0))}function rg(e,t,n){(t=tn(t))!=null&&hl(e,n,om(t))}function ag(e,t,n,i,s){jo(e,n,jm(t,i),s)}function og(e,t,n){(t=t==null||typeof t=="string"||t instanceof mi?t:void 0)!=null&&hl(e,n,Pu(t,!0).buffer)}function lg(e,t,n){return(e.h===5||e.h===2)&&(t=Wr(t,0|t[wt],n),e.h==2?ll(e,Qo,t):t.push(Qo(e.g)),!0)}function vi(e,t){return new Kh(e,t)}function ls(e,t){return(n,i)=>{{let r={ea:!0};i&&Object.assign(r,i),n=km(n,void 0,void 0,r);try{let a=new e,o=a.v;Gu(t)(o,n);var s=a}finally{zm(n)}}return s}}function _l(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let a=this.g;return this.g=[],a}}}};tg(this.v,t,qs(fl,ml,gl,e)),Lr(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let a=0;a<s;a++){let o=i[a];n.set(o,r),r+=o.length}return t.l=[n],n}}function Sp(e){var t;return kh===void 0&&(kh=(function(){let n=null;if(!bp)return n;try{let i=s=>s;n=bp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=kh)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Ex(e,...t){if(t.length===0)return Sp(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Sp(n)}function be(e,t){ol(e,3,t)}function Zt(e,t){ol(e,4,t)}function Xn(e,t){Iu(e,1,vn,t)}function we(e,t){ol(e,10,t)}function se(e,t){ol(e,15,t)}function iu(e,t){return t=t?t.clone():new Wu,e.displayNamesLocale!==void 0?ue(t,1,Ya(e.displayNamesLocale)):e.displayNamesLocale===void 0&&ue(t,1),e.maxResults!==void 0?Oi(t,2,e.maxResults):"maxResults"in e&&ue(t,2),e.scoreThreshold!==void 0?Lt(t,3,e.scoreThreshold):"scoreThreshold"in e&&ue(t,3),e.categoryAllowlist!==void 0?Zo(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&ue(t,4),e.categoryDenylist!==void 0?Zo(t,5,e.categoryDenylist):"categoryDenylist"in e&&ue(t,5),t}function Wg(e){let t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Ju(e,t=-1,n=""){return{categories:e.map((i=>({index:Hn(i,1)??0??-1,score:Le(i,2)??0,categoryName:tn(Me(i,3))??""??"",displayName:tn(Me(i,4))??""??""}))),headIndex:t,headName:n}}function tv(e){let t={classifications:Ni(e,Ux,1).map((n=>Ju(ne(n,_g,4)?.g()??[],Hn(n,2)??0,tn(Me(n,3))??"")))};return(function(n){return Q_(du?Me(n,2,void 0,void 0,Yo):Me(n,2))})(e)!=null&&(t.timestampMs=Wg(Nm(e))),t}function Xg(e){var t=Us(e,3,pi,Fs()),n=Us(e,2,zr,Fs()),i=Us(e,1,tn,Fs()),s=Us(e,9,tn,Fs());let r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((t=ne(e,zh,4)?.l())&&(r.boundingBox={originX:Hn(t,1,es)??0,originY:Hn(t,2,es)??0,width:Hn(t,3,es)??0,height:Hn(t,4,es)??0,angle:0}),ne(e,zh,4)?.g().length)for(let a of ne(e,zh,4).g())r.keypoints.push({x:Me(a,1,void 0,es,pi)??0,y:Me(a,2,void 0,es,pi)??0,score:Me(a,4,void 0,es,pi)??0,label:tn(Me(a,3,void 0,es))??""});return r}function yl(e){let t=[];for(let n of Ni(e,Mg,1))t.push({x:Le(n,1)??0,y:Le(n,2)??0,z:Le(n,3)??0,visibility:Le(n,4)??0});return t}function Na(e){let t=[];for(let n of Ni(e,yg,1))t.push({x:Le(n,1)??0,y:Le(n,2)??0,z:Le(n,3)??0,visibility:Le(n,4)??0});return t}function Fp(e){return Array.from(e,(t=>t>127?t-256:t))}function Up(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}async function qg(){if(ko===void 0)try{await WebAssembly.instantiate(ev),ko=!0}catch{ko=!1}return ko}async function Ca(e,t=Ex``){let n=await qg()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}function Yg(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Np(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;await self.import(e.toString())}}function $g(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Et(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Op(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=$g(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Bp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function ui(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function ns(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}async function nv(e,t,n,i){return e=await(async(s,r,a,o,l)=>{if(r&&await Np(r),!self.ModuleFactory||a&&(await Np(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Gh(e,t){let n=ne(e.baseOptions,Ko,1)||new Ko;typeof t=="string"?(ue(n,2,Ya(t)),ue(n,1)):t instanceof Uint8Array&&(ue(n,1,mu(t,!1)),ue(n,2)),Dt(e.baseOptions,0,1,n)}function kp(e){try{let t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function xt(e,t){e.C=Math.max(e.C,t)}function Ml(e,t){e.B=new vn,Cn(e.B,2,"PassThroughCalculator"),be(e.B,"free_memory"),Zt(e.B,"free_memory_unused_out"),we(t,"free_memory"),Xn(t,e.B)}function Dr(e,t){be(e.B,t),Zt(e.B,t+"_unused_out")}function bl(e){e.g.addBoolToStream(!0,"free_memory",e.C)}function un(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}function zp(e,t,n){let i=e.g;if(n=un(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Vp(e,t){let n=e.g,i=un(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=un(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=un(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new ru(n,i,s,r)}function ju(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Ja(e,t,n,i){return ju(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Vp(e,!0)),n=e.u):(e.A||(e.A=Vp(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function os(e,t,n){return ju(e,t),e=un(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Sl(e,t,n){ju(e,t),e.B||(e.B=un(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Ku(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}function Di(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function au(e){var t=Di(e,1);if(!t){if(t=Di(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=Fr(e);var n=td(e);if(Sl(n,i,Zg(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Zg(e){let t=Di(e,2);if(!t){let n=Fr(e);t=Jg(e);let i=au(e),s=Qg(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),ou(e)}return t}function Fr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=un(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Qg(e){if(e=Fr(e),!zo)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))zo=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");zo=e.R16F}return zo}function td(e){return e.l||(e.l=new Zr),e.l}function Jg(e){let t=Fr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Di(e,2);return n||(n=os(td(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function ou(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Hh(e){return{...rv,fillColor:(e=e||{}).color,...e}}function Li(e,t){return e instanceof Function?e(t):e}function Hp(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Ra(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function Ga(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Wp(e,t,n){if(t.R())n(t.N());else{let i=t.ka()?t.ia():t.ja();e.m=e.m??new Zr;let s=Ga(e);n((e=new Ve([i],t.m,!1,s.canvas,e.m,t.width,t.height)).N()),e.close()}}function Xp(e,t,n,i){let s=(function(o){return o.g||(o.g=new iv),o.g})(e),r=Ga(e),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Ja(s,r,!0,(()=>{(function(l,c,u,d){let h=l.g;if(h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,c),h.activeTexture(h.TEXTURE1),h.bindTexture(h.TEXTURE_2D,l.C),h.texImage2D(h.TEXTURE_2D,0,h.RGBA,h.RGBA,h.UNSIGNED_BYTE,u),l.I&&(function(f,g){if(f!==g)return!1;f=f.entries(),g=g.entries();for(let[m,p]of f){f=m;let b=p;var y=g.next();if(y.done)return!1;let[T,M]=y.value;if(y=M,f!==T||b[0]!==y[0]||b[1]!==y[1]||b[2]!==y[2]||b[3]!==y[3])return!1}return!!g.next().done})(l.I,d))h.activeTexture(h.TEXTURE2),h.bindTexture(h.TEXTURE_2D,l.j);else{l.I=d;let f=Array(1024).fill(0);d.forEach(((g,y)=>{if(g.length!==4)throw Error(`Color at index ${y} is not a four-channel value.`);f[4*y]=g[0],f[4*y+1]=g[1],f[4*y+2]=g[2],f[4*y+3]=g[3]})),h.activeTexture(h.TEXTURE2),h.bindTexture(h.TEXTURE_2D,l.j),h.texImage2D(h.TEXTURE_2D,0,h.RGBA,256,1,0,h.RGBA,h.UNSIGNED_BYTE,new Uint8Array(f))}})(s,t,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let o=s.g;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)}))}function qp(e,t,n,i){let s=Ga(e),r=(function(l){return l.h||(l.h=new sv),l.h})(e),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Ja(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.C),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}function fi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function jg(e){var t=fi(e,0);if(!t){t=Ur(e);let n=wl(e),i=new Uint8Array(e.width*e.height*4);Sl(n,t,Wo(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Ku(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Wo(e){let t=fi(e,2);if(!t){let n=Ur(e);t=Xo(e);let i=fi(e,1)||jg(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),La(e)}return t}function Ur(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=un(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function wl(e){return e.l||(e.l=new Zr),e.l}function Xo(e){let t=Ur(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=fi(e,2);return n||(n=os(wl(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function La(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Yp(e){let t=Ur(e);return Ja(wl(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}function ti(...e){return e.map((([t,n])=>({start:t,end:n})))}async function Kt(e,t,n){return(async function(i,s,r,a){return nv(i,s,r,a)})(e,n.canvas??(Yg()?void 0:document.createElement("canvas")),t,n)}function Kg(e,t,n,i){if(e.U){let r=new bg;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Lt(r,1,(s.left+s.right)/2),Lt(r,2,(s.top+s.bottom)/2),Lt(r,4,s.right-s.left),Lt(r,3,s.bottom-s.top)}else Lt(r,1,.5),Lt(r,2,.5),Lt(r,4,1),Lt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Lt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[a,o]=$g(t);n=Le(r,3)*o/a,s=Le(r,4)*a/o,Lt(r,4,n),Lt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function ni(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Kg(e,t,n,e.C+1)}function yi(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Kg(e,t,n,i)}function Nr(e,t,n,i){var s=t.data;let r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return e=new Ve([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}function Qp(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function Jp(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function jp(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Kp(e,t=!0){let n=[];for(let s of e){var i=xl(s);e=[];for(let r of i.g())i=t&&Hn(r,1)!=null?Hn(r,1)??0:-1,e.push({score:Le(r,2)??0,index:i,categoryName:tn(Me(r,3))??""??"",displayName:tn(Me(r,4))??""??""});n.push(e)}return n}function tm(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}function em(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function nm(e){try{if(!e.D)return e.h;e.D(e.h)}finally{bl(e)}}function Vo(e,t){e=Qa(e),t.push(yl(e))}function ov(e){let t=(function(n){return Ni(n,vn,1)})(e.ca()).filter((n=>(tn(Me(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ne(t[0],Pn,7)?.j()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=tn(Me(n,1))??""}))}function im(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function sm(e){try{let t=new lu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{bl(e)}}function rm(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function am(e){try{let t=new hu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{bl(e)}}var wr,Bo,Uh,S_,w_,T_,Wh,A_,tp,uu,du,np,cm,Ia,C_,um,ip,R_,Tr,mi,P_,L_,Br,D_,sp,Ea,Tn,F_,U_,qh,N_,Er,rp,mm,gm,wt,Ws,ap,Cr,Gs,qo,O_,xm,B_,op,k_,nl,Yh,z_,V_,G_,H_,W_,X_,Se,Ne,Xa,Y_,Hs,sl,Ir,$_,Z_,j_,K_,Da,tx,Fi,ix,Zh,sx,ox,lx,hx,es,xr,mp,dx,Jo,Qh,fx,Jh,px,Ou,Hm,Bu,ku,Wm,Xm,mx,ul,qm,Ym,Tt,qr,gx,_x,fl,pl,jh,xp,vp,Zm,Qm,yx,Mx,Oe,bx,Hu,Sx,as,Bh,wx,Ze,Za,Mr,De,zs,sn,ss,ge,$e,Pe,cg,Tx,Ax,Rn,Kh,yp,Mp,kh,bp,hg,Cx,ug,dg,fg,wp,pg,mg,Pn,He,Tp,vn,Ua,Ap,Ep,Ln,gg,Rx,Ix,_g,xg,xl,Px,Lx,zh,vg,yg,Sr,Mg,Qa,Dx,Fx,bg,Ux,Nx,Cp,Ox,Bx,Sg,kx,Wu,wg,Rp,zx,Ip,Ho,Ko,Ce,Tg,Be,vl,Xu,Vx,Gx,Ag,Eg,tu,Hx,vr,Cg,Wx,Rg,qu,Yu,Ig,Pp,Pg,$u,Lg,Xx,qx,Yx,Dg,Fg,Ug,Zu,eu,Ng,$x,Og,Zx,Bg,Lp,kg,Qx,Qu,zg,Vh,Dp,Jx,Vg,nu,Gg,jx,Hg,Kx,ko,ev,yr,su,ru,Zr,iv,sv,zo,Ve,Gp,rv,_n,Ke,$p,av,Zp,ei,In,zn,ed,nd,id,t0,sd,rd,e0,ad,n0,i0,Ee,od,bn,hn,s0,ye,Vn,Sn,lu,xn,cu,di,Gn,hu,wn,r0=Yf(()=>{wr=typeof self<"u"?self:{};S_=typeof TextDecoder<"u",T_=typeof TextEncoder<"u";A_=Oa(610401301,!1),tp=Oa(748402147,!0),uu=Oa(824648567,!0),du=Oa(824656860,Oa(1,!0));np=wr.navigator;Wh=np&&np.userAgentData||null,tl[" "]=function(){};cm={},Ia=null;C_=typeof Uint8Array<"u",um=!(!(A_&&Wh&&Wh.brands.length>0)&&(ep().indexOf("Trident")!=-1||ep().indexOf("MSIE")!=-1))&&typeof btoa=="function",ip=/[-_.]/g,R_={"-":"+",_:"/",".":"="};Tr={};mi=class{h(){return new Uint8Array(pu(this)||0)}constructor(e,t){if(fm(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};Br=typeof Symbol=="function"&&typeof Symbol()=="symbol";D_=gi("jas",void 0,!0),sp=gi(void 0,"0di"),Ea=gi(void 0,"1oa"),Tn=gi(void 0,Symbol()),F_=gi(void 0,"0ub"),U_=gi(void 0,"0ubs"),qh=gi(void 0,"0ubsb"),N_=gi(void 0,"0actk"),Er=gi("m_m","Pa",!0),rp=gi(),mm={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},gm=Object.defineProperties,wt=Br?D_:"Ga",ap=[];We(ap,7),Ws=Object.freeze(ap);Cr={};Gs={};qo=class{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},O_=Object.freeze({});xm={};B_=el((e=>typeof e=="number")),op=el((e=>typeof e=="string")),k_=el((e=>typeof e=="boolean")),nl=typeof wr.BigInt=="function"&&typeof wr.BigInt(0)=="bigint";Yh=el((e=>nl?e>=V_&&e<=H_:e[0]==="-"?lp(e,z_):lp(e,G_))),z_=Number.MIN_SAFE_INTEGER.toString(),V_=nl?BigInt(Number.MIN_SAFE_INTEGER):void 0,G_=Number.MAX_SAFE_INTEGER.toString(),H_=nl?BigInt(Number.MAX_SAFE_INTEGER):void 0;W_=typeof Uint8Array.prototype.slice=="function",Se=0,Ne=0;Xa=typeof BigInt=="function"?BigInt.asIntN:void 0,Y_=typeof BigInt=="function"?BigInt.asUintN:void 0,Hs=Number.isSafeInteger,sl=Number.isFinite,Ir=Math.trunc,$_=An(0);Z_=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;j_={},K_=(function(){try{return tl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Da=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},tx=K_?(Object.setPrototypeOf(Da.prototype,Map.prototype),Object.defineProperties(Da.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Da):class extends Map{constructor(){super()}};Fi=class extends tx{constructor(e,t,n=up,i=up){super(),this.J=0|e[wt],this.K=t,this.S=n,this.fa=this.K?ex:i;for(let s=0;s<e.length;s++){let r=e[s],a=n(r[0],!1,!0),o=r[1];t?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.J),super.set(a,o)}}V(e){return Ba(Array.from(super.entries(),e))}clear(){Nh(this),super.clear()}delete(e){return Nh(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new qo(e,nx,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new qo(e,Fi.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return Nh(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};Fi.prototype.toJSON=void 0;Zh=class{},sx={Ka:!0};hx=An(0),es={};xr=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};mp=[];dx=class{constructor(e,t,n,i){if(mp.length){let s=mp.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,a,o){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,a,o)}init(s,r,a,{Y:o=!1,ea:l=!1}={}){this.Y=o,this.ea=l,s&&(s=Pu(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=a!==void 0?this.m+a:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},Jo=[];Qh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};Jh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};Ou=_i(),Hm=_i(),Bu=_i(),ku=_i(),Wm=_i(),Xm=_i(),mx=_i(),ul=_i(),qm=_i(),Ym=_i();Tt=class{constructor(e,t){this.v=Cm(e,t,void 0,2048)}toJSON(){return Em(this)}j(){var e=Qx,t=this.v,n=e.g,i=Tn;if(Br&&i&&t[i]?.[n]!=null&&Ar(F_,3),t=e.g,rp&&Tn&&rp===void 0&&(i=(n=this.v)[Tn])&&(i=i.da))try{i(n,t,sx)}catch(s){lm(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){let e=this.v,t=0|e[wt];return wu(this,e,t)?bu(this,e,!0):new this.constructor(Vr(e,t,!1))}};Tt.prototype[Er]=Cr,Tt.prototype.toString=function(){return this.v.toString()};qr=class{constructor(e,t,n){this.g=e,this.h=t,e=Ou,this.l=!!e&&n===e||!1}};gx=dl((function(e,t,n,i,s){return e.h===2&&($a(e,Ru(t,i,n),s),!0)}),$m),_x=dl((function(e,t,n,i,s){return e.h===2&&($a(e,Ru(t,i,n),s),!0)}),$m),fl=Symbol(),pl=Symbol(),jh=Symbol(),xp=Symbol(),vp=Symbol();yx=An(0);Mx=dl((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=Kn(e=$a(e,Ns([void 0,void 0],i),s)),s=kr(i=0|t[wt]),2&i)throw Error();let r=Ui(t,n,s);if(r instanceof Fi)(2&r.J)!=0?(r=r.V(),r.push(e),Ge(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var a=0|r[wt];8192&a||We(r,a|=8192),2&a&&(r=Pm(r),Ge(t,i,n,r,s)),r.push(e)}else Ge(t,i,n,Ba([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof Fi)t.forEach(((r,a)=>{jo(e,n,Ns([a,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let a=t[r];Array.isArray(a)&&jo(e,n,Ns(a,i),s)}Ba(t)}}));Oe=dn((function(e,t,n){return e.h===5&&(Qe(t,n,Qo(e.g)),!0)}),eg,ul),bx=$r(lg,(function(e,t,n){if((t=Yr(pi,t))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Wn(i,s,5),i=i.g,gu(r),Fu(i))}}),ul),Hu=$r(lg,(function(e,t,n){if((t=Yr(pi,t))!=null&&t.length){Wn(e,n,2),Xr(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,gu(t[i]),Fu(n)}}),ul),Sx=dn((function(e,t,n){return e.h===5&&(Qe(t,n,(e=Qo(e.g))===0?void 0:e),!0)}),eg,ul),as=dn((function(e,t,n){return uu?(e.h!==0?e=!1:(Qe(t,n,Pr(e.g,vm)),e=!0),e):e.h===0&&(Qe(t,n,Pr(e.g,_u)),!0)}),ng,Xm),Bh=dn((function(e,t,n){return uu?(e.h!==0?t=!1:(Qe(t,n,(e=Pr(e.g,vm))===yx?void 0:e),t=!0),t):e.h===0&&(Qe(t,n,(e=Pr(e.g,_u))===0?void 0:e),!0)}),ng,Xm),wx=dn((function(e,t,n){return uu?(e.h!==0?e=!1:(Qe(t,n,Pr(e.g,q_)),e=!0),e):e.h===0&&(Qe(t,n,Pr(e.g,$h)),!0)}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(Y_(64,i));if(qa(i)){if(s==="string")return s=Ir(Number(i)),Hs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(il(i),i=ka(Se,Ne))),i;if(s==="number")return(i=Ir(i))>=0&&Hs(i)||(Rr(i),i=$h(Se,Ne)),i}})(t),t!=null&&(typeof t=="string"&&gp(t),t!=null))switch(Wn(e,n,0),typeof t){case"number":e=e.g,Rr(t),br(e,Se,Ne);break;case"bigint":n=BigInt.asUintN(64,t),n=new Qh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),br(e.g,n.h,n.g);break;default:n=gp(t),br(e.g,n.h,n.g)}}),mx),Ze=dn((function(e,t,n){return e.h===0&&(Qe(t,n,rs(e.g)),!0)}),ig,ku),Za=$r((function(e,t,n){return(e.h===0||e.h===2)&&(t=Wr(t,0|t[wt],n),e.h==2?ll(e,rs,t):t.push(rs(e.g)),!0)}),(function(e,t,n){if((t=Yr(zr,t))!=null&&t.length){n=Uu(e,n);for(let i=0;i<t.length;i++)cl(e.g,t[i]);Nu(e,n)}}),ku),Mr=dn((function(e,t,n){return e.h===0&&(Qe(t,n,(e=rs(e.g))===0?void 0:e),!0)}),ig,ku),De=dn((function(e,t,n){return e.h===0&&(Qe(t,n,Lu(e.g)),!0)}),sg,Hm),zs=dn((function(e,t,n){return e.h===0&&(Qe(t,n,(e=Lu(e.g))===!1?void 0:e),!0)}),sg,Hm),sn=$r((function(e,t,n){return e.h===2&&(e=Du(e),Wr(t,0|t[wt],n).push(e),!0)}),(function(e,t,n){if((t=Yr(tn,t))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&hl(i,s,om(r))}}),Bu),ss=dn((function(e,t,n){return e.h===2&&(Qe(t,n,(e=Du(e))===""?void 0:e),!0)}),rg,Bu),ge=dn((function(e,t,n){return e.h===2&&(Qe(t,n,Du(e)),!0)}),rg,Bu),$e=(function(e,t,n=Ou){return new qr(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Ns(void 0,i),Wr(t,0|t[wt],n).push(i),$a(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)ag(e,t[r],n,i,s);1&(e=0|t[wt])||We(t,1|e)}})),Pe=dl((function(e,t,n,i,s,r){if(e.h!==2)return!1;let a=0|t[wt];return Lm(t,a,r,n,kr(a)),$a(e,t=Ru(t,i,n),s),!0}),ag),cg=dn((function(e,t,n){return e.h===2&&(Qe(t,n,Gm(e)),!0)}),og,qm),Tx=$r((function(e,t,n){return(e.h===0||e.h===2)&&(t=Wr(t,0|t[wt],n),e.h==2?ll(e,Bi,t):t.push(Bi(e.g)),!0)}),(function(e,t,n){if((t=Yr(Mm,t))!=null)for(let a=0;a<t.length;a++){var i=e,s=n,r=t[a];r!=null&&(Wn(i,s,0),Xr(i.g,r))}}),Wm),Ax=dn((function(e,t,n){return e.h===0&&(Qe(t,n,(e=Bi(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=Mm(t))!=null&&t!=null&&(Wn(e,n,0),Xr(e.g,t))}),Wm),Rn=dn((function(e,t,n){return e.h===0&&(Qe(t,n,rs(e.g)),!0)}),(function(e,t,n){(t=zr(t))!=null&&(t=parseInt(t,10),Wn(e,n,0),cl(e.g,t))}),Ym),Kh=class{constructor(t,n){var i=Pn;this.g=t,this.h=n,this.m=ne,this.j=Dt,this.defaultValue=void 0,this.l=i.Oa!=null?xm:void 0}register(){tl(this)}};yp=class extends Tt{constructor(e){super(e)}},Mp=[0,ss,dn((function(e,t,n){return e.h===2&&(Qe(t,n,(e=Gm(e))===Vs()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Tt){let i=t.Ra;return void(i?(t=i(t),t!=null&&hl(e,n,Pu(t,!0).buffer)):Ar(qh,3))}if(Array.isArray(t))return void Ar(qh,3)}og(e,t,n)}),qm)],bp=globalThis.trustedTypes;hg=[0,Ze,Rn,De,-1,Za,Rn,-1,De],Cx=class extends Tt{constructor(e){super(e)}},ug=[0,De,ge,De,Rn,-1,$r((function(e,t,n){return(e.h===0||e.h===2)&&(t=Wr(t,0|t[wt],n),e.h==2?ll(e,ux,t):t.push(rs(e.g)),!0)}),(function(e,t,n){if((t=Yr(zr,t))!=null&&t.length){n=Uu(e,n);for(let i=0;i<t.length;i++)cl(e.g,t[i]);Nu(e,n)}}),Ym),ge,-1,[0,De,-1],Rn,De,-1],dg=[0,3,De,-1,2,[0,Ze],[0,Rn,De],[0,ge,-1],[0]],fg=[0,ge,-2],wp=class extends Tt{constructor(e){super(e)}},pg=[0],mg=[0,Ze,De,1,De,-4],Pn=class extends Tt{constructor(e){super(e,2)}},He={};He[336783863]=[0,ge,De,-1,Ze,[0,[1,2,3,4,5,6,7,8,9],Pe,pg,Pe,ug,Pe,fg,Pe,mg,Pe,hg,Pe,[0,ge,-2],Pe,[0,ge,Rn],Pe,dg,Pe,[0,Rn,-1,De]],[0,ge],De,[0,[1,3],[2,4],Pe,[0,Za],-1,Pe,[0,sn],-1,$e,[0,ge,-1]],ge];Tp=[0,Bh,-1,zs,-3,Bh,Za,ss,Mr,Bh,-1,zs,Mr,zs,-2,ss];vn=class extends Tt{constructor(e){super(e,500)}o(e){return Dt(this,0,7,e)}},Ua=[-1,{}],Ap=[0,ge,1,Ua],Ep=[0,ge,sn,Ua];Ln=class extends Tt{constructor(e){super(e,500)}o(e){return Dt(this,0,1001,e)}},gg=[-500,$e,[-500,ss,-1,sn,-3,[-2,He,De],$e,Mp,Mr,-1,Ap,Ep,$e,[0,ss,zs],ss,Tp,Mr,sn,987,sn],4,$e,[-500,ge,-1,[-1,{}],998,ge],$e,[-500,ge,sn,-1,[-2,{},De],997,sn,-1],Mr,$e,[-500,ge,sn,Ua,998,sn],sn,Mr,Ap,Ep,$e,[0,ss,-1,Ua],sn,-2,Tp,ss,-1,zs,[0,zs,Ax],978,Ua,$e,Mp];Ln.prototype.g=_l(gg);Rx=ls(Ln,gg),Ix=class extends Tt{constructor(e){super(e)}},_g=class extends Tt{constructor(e){super(e)}g(){return Ni(this,Ix,1)}},xg=[0,$e,[0,Ze,Oe,ge,-1]],xl=ls(_g,xg),Px=class extends Tt{constructor(e){super(e)}},Lx=class extends Tt{constructor(e){super(e)}},zh=class extends Tt{constructor(e){super(e)}l(){return ne(this,Px,2)}g(){return Ni(this,Lx,5)}},vg=ls(class extends Tt{constructor(e){super(e)}},[0,sn,Za,Hu,[0,Rn,[0,Ze,-3],[0,Oe,-3],[0,Ze,-1,[0,$e,[0,Ze,-2]]],$e,[0,Oe,-1,ge,Oe]],ge,-1,as,$e,[0,Ze,Oe],sn,as]),yg=class extends Tt{constructor(e){super(e)}},Sr=ls(class extends Tt{constructor(e){super(e)}},[0,$e,[0,Oe,-4]]),Mg=class extends Tt{constructor(e){super(e)}},Qa=ls(class extends Tt{constructor(e){super(e)}},[0,$e,[0,Oe,-4]]),Dx=class extends Tt{constructor(e){super(e)}},Fx=[0,Ze,-1,Hu,Rn],bg=class extends Tt{constructor(e){super(e)}};bg.prototype.g=_l([0,Oe,-4,as]);Ux=class extends Tt{constructor(e){super(e)}},Nx=ls(class extends Tt{constructor(e){super(e)}},[0,$e,[0,1,Ze,ge,xg],as]),Cp=class extends Tt{constructor(e){super(e)}},Ox=class extends Tt{constructor(e){super(e)}na(){let e=Me(this,1,void 0,void 0,Im);return e??Vs()}},Bx=class extends Tt{constructor(e){super(e)}},Sg=[1,2],kx=ls(class extends Tt{constructor(e){super(e)}},[0,$e,[0,Sg,Pe,[0,Hu],Pe,[0,cg],Ze,ge],as]),Wu=class extends Tt{constructor(e){super(e)}},wg=[0,ge,Ze,Oe,sn,-1],Rp=class extends Tt{constructor(e){super(e)}},zx=[0,De,-1],Ip=class extends Tt{constructor(e){super(e)}},Ho=[1,2,3,4,5,6],Ko=class extends Tt{constructor(e){super(e)}g(){return Me(this,1,void 0,void 0,Im)!=null}l(){return tn(Me(this,2))!=null}},Ce=class extends Tt{constructor(e){super(e)}g(){return ym(Me(this,2))??!1}},Tg=[0,cg,ge,[0,Ze,as,-1],[0,wx,as]],Be=[0,Tg,De,[0,Ho,Pe,mg,Pe,ug,Pe,hg,Pe,pg,Pe,fg,Pe,dg],Rn],vl=class extends Tt{constructor(e){super(e)}},Xu=[0,Be,Oe,-1,Ze],Vx=vi(502141897,vl);He[502141897]=Xu;Gx=ls(class extends Tt{constructor(e){super(e)}},[0,[0,Rn,-1,bx,Tx],Fx]),Ag=class extends Tt{constructor(e){super(e)}},Eg=class extends Tt{constructor(e){super(e)}},tu=[0,Be,Oe,[0,Be],De],Hx=vi(508968150,Eg);He[508968150]=[0,Be,Xu,tu,Oe,[0,[0,Tg]]],He[508968149]=tu;vr=class extends Tt{constructor(e){super(e)}l(){return ne(this,Wu,2)}g(){ue(this,2)}},Cg=[0,Be,wg];He[478825465]=Cg;Wx=class extends Tt{constructor(e){super(e)}},Rg=class extends Tt{constructor(e){super(e)}},qu=class extends Tt{constructor(e){super(e)}},Yu=class extends Tt{constructor(e){super(e)}},Ig=class extends Tt{constructor(e){super(e)}},Pp=[0,Be,[0,Be],Cg,-1],Pg=[0,Be,Oe,Ze],$u=[0,Be,Oe],Lg=[0,Be,Pg,$u,Oe],Xx=vi(479097054,Ig);He[479097054]=[0,Be,Lg,Pp],He[463370452]=Pp,He[464864288]=Pg;qx=vi(462713202,Yu);He[462713202]=Lg,He[474472470]=$u;Yx=class extends Tt{constructor(e){super(e)}},Dg=class extends Tt{constructor(e){super(e)}},Fg=class extends Tt{constructor(e){super(e)}},Ug=class extends Tt{constructor(e){super(e)}},Zu=[0,Be,Oe,-1,Ze],eu=[0,Be,Oe,De];Ug.prototype.g=_l([0,Be,$u,[0,Be],Xu,tu,Zu,eu]);Ng=class extends Tt{constructor(e){super(e)}},$x=vi(456383383,Ng);He[456383383]=[0,Be,wg];Og=class extends Tt{constructor(e){super(e)}},Zx=vi(476348187,Og);He[476348187]=[0,Be,zx];Bg=class extends Tt{constructor(e){super(e)}},Lp=class extends Tt{constructor(e){super(e)}},kg=[0,Rn,-1],Qx=vi(458105876,class extends Tt{constructor(e){super(e)}g(){let e;var t=this.v;let n=0|t[wt];return e=En(this,n),t=(function(i,s,r,a){var o=Lp;!a&&Gr(i)&&(r=0|(s=i.v)[wt]);var l=Ui(s,2);if(i=!1,l==null){if(a)return dp();l=[]}else if(l.constructor===Fi){if(!(2&l.J)||a)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[wt])):l=[];if(a){if(!l.length)return dp();i||(i=!0,Wa(l))}else i&&(i=!1,Ba(l),l=Pm(l));return!i&&32&r&&Ha(l,32),r=Ge(s,r,2,a=new Fi(l,o,J_,void 0)),i||Xs(s,r),a})(this,t,n,e),!e&&Lp&&(t.ra=!0),t}});He[458105876]=[0,kg,Mx,[!0,as,[0,ge,-1,sn]],[0,Za,De,Rn]];Qu=class extends Tt{constructor(e){super(e)}},zg=vi(458105758,Qu);He[458105758]=[0,Be,ge,kg];Vh=class extends Tt{constructor(e){super(e)}},Dp=[0,Sx,-1,zs],Jx=class extends Tt{constructor(e){super(e)}},Vg=class extends Tt{constructor(e){super(e)}},nu=[1,2];Vg.prototype.g=_l([0,nu,Pe,Dp,Pe,[0,$e,Dp]]);Gg=class extends Tt{constructor(e){super(e)}},jx=vi(443442058,Gg);He[443442058]=[0,Be,ge,Ze,Oe,sn,-1,De,Oe],He[514774813]=Zu;Hg=class extends Tt{constructor(e){super(e)}},Kx=vi(516587230,Hg);He[516587230]=[0,Be,Zu,eu,Oe],He[518928384]=eu;ev=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);yr=class{};yr.forVisionTasks=function(e){return Ca("vision",e)},yr.forTextTasks=function(e){return Ca("text",e)},yr.forGenAiExperimentalTasks=function(e){return Ca("genai_experimental",e)},yr.forGenAiTasks=function(e){return Ca("genai",e)},yr.forAudioTasks=function(e){return Ca("audio",e)},yr.isSimdSupported=function(){return qg()};su=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ne(this.baseOptions,Ko,1)?.g()||ne(this.baseOptions,Ko,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ne(i.baseOptions,Ip,3);if(!r){var a=r=new Ip,o=new wp;Fa(a,4,Ho,o)}"delegate"in s&&(s.delegate==="GPU"?(s=r,a=new Cx,Fa(s,2,Ho,a)):(s=r,a=new wp,Fa(s,4,Ho,a))),Dt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Gh(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Gh(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:a,value:o}=await i.read();if(a)break;s.push(o),r+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let a of s)i.set(a,r),r+=a.length;return i})(n.modelAssetBuffer).then((i=>{Gh(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=Rx(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,kp(this)}finishProcessing(){this.g.finishProcessing(),kp(this)}close(){this.B=void 0,this.g.closeGraph()}};su.prototype.close=su.prototype.close;ru=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};Zr=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=un(e.createProgram(),"Failed to create WebGL program"),this.X=zp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=zp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},iv=class extends Zr{H(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=os(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=os(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.P=un(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=un(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=un(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.M,0),e.uniform1i(this.P,1),e.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},sv=class extends Zr{H(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=os(this,e),e.activeTexture(e.TEXTURE2),this.C=os(this,e)}m(){super.m();let e=this.g;this.M=un(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=un(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=un(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.M,1),e.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};Ve=class{constructor(e,t,n,i,s,r,a){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=a,this.j&&--Gp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Di(this,0)}ka(){return!!Di(this,1)}R(){return!!Di(this,2)}ja(){return(t=Di(e=this,0))||(t=au(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return au(this)}N(){return Zg(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Fr(this),s=td(this);i.activeTexture(i.TEXTURE1),n=os(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Qg(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Sl(s,i,n),Ja(s,i,!1,(()=>{Jg(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ou(this)})),Ku(s),ou(this)}}e.push(n)}return new Ve(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Fr(this).deleteTexture(Di(this,2)),Gp=-1}};Ve.prototype.close=Ve.prototype.close,Ve.prototype.clone=Ve.prototype.clone,Ve.prototype.getAsWebGLTexture=Ve.prototype.N,Ve.prototype.getAsFloat32Array=Ve.prototype.ia,Ve.prototype.getAsUint8Array=Ve.prototype.ja,Ve.prototype.hasWebGLTexture=Ve.prototype.R,Ve.prototype.hasFloat32Array=Ve.prototype.ka,Ve.prototype.hasUint8Array=Ve.prototype.Fa;Gp=250,rv={color:"white",lineWidth:4,radius:6};_n=class{constructor(e,t){typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}ya(e,t){if(e){var n=Ra(this);t=Hh(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Li(t.fillColor,{index:s,from:r}),n.strokeStyle=Li(t.color,{index:s,from:r}),n.lineWidth=Li(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Li(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}xa(e,t,n){if(e&&t){var i=Ra(this);n=Hh(n),i.save();var s=i.canvas,r=0;for(let a of t){i.beginPath(),t=e[a.start];let o=e[a.end];t&&o&&(i.strokeStyle=Li(n.color,{index:r,from:t,to:o}),i.lineWidth=Li(n.lineWidth,{index:r,from:t,to:o}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}ua(e,t){let n=Ra(this);t=Hh(t),n.save(),n.beginPath(),n.lineWidth=Li(t.lineWidth,{}),n.strokeStyle=Li(t.color,{}),n.fillStyle=Li(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}va(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,a){let o=Ga(i);Wp(i,s,(l=>{Xp(i,l,r,a),(l=Ra(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,n,t):Xp(this,e.N(),n,t)}wa(e,t,n){this.l?(function(i,s,r,a){let o=Ga(i);Wp(i,s,(l=>{qp(i,l,r,a),(l=Ra(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,t,n):qp(this,e.N(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};_n.prototype.close=_n.prototype.close,_n.prototype.drawConfidenceMask=_n.prototype.wa,_n.prototype.drawCategoryMask=_n.prototype.va,_n.prototype.drawBoundingBox=_n.prototype.ua,_n.prototype.drawConnectors=_n.prototype.xa,_n.prototype.drawLandmarks=_n.prototype.ya,_n.lerp=function(e,t,n,i,s){return Hp(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},_n.clamp=Hp;Ke=class{constructor(e,t,n,i,s,r,a){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.j||this.m)&&--$p===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!fi(this,0)}la(){return!!fi(this,1)}R(){return!!fi(this,2)}Ca(){return jg(this)}Ba(){var e=fi(this,1);return e||(Wo(this),Xo(this),e=Yp(this),La(this),this.g.push(e),this.j=!0),e}N(){return Wo(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Ur(this),s=wl(this);i.activeTexture(i.TEXTURE1),n=os(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Sl(s,i,n),Ja(s,i,!1,(()=>{Xo(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),La(this)})),Ku(s),La(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Wo(this),Xo(this),n=Yp(this),La(this)}e.push(n)}return new Ke(e,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&fi(this,1).close(),this.m&&Ur(this).deleteTexture(fi(this,2)),$p=-1}};Ke.prototype.close=Ke.prototype.close,Ke.prototype.clone=Ke.prototype.clone,Ke.prototype.getAsWebGLTexture=Ke.prototype.N,Ke.prototype.getAsImageBitmap=Ke.prototype.Ba,Ke.prototype.getAsImageData=Ke.prototype.Ca,Ke.prototype.hasWebGLTexture=Ke.prototype.R,Ke.prototype.hasImageBitmap=Ke.prototype.la,Ke.prototype.hasImageData=Ke.prototype.Ea;$p=250;av=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Zp=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Yg()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Et(this,i||"input_audio",(r=>{Et(this,s=s||"audio_header",(a=>{this.i._configureAudio(r,a,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){ui(this,"__graph_config__",(t=>{e(t)})),Et(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Et(this,i,(a=>{this.i._addAudioToInputStream(this.g,t,n,a,s)}))}addGpuBufferToStream(e,t,n){Et(this,t,(i=>{let[s,r]=Op(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Et(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Et(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Et(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Et(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Et(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Et(this,t,(i=>{Et(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Et(this,t,(i=>{Bp(this,Object.keys(e),(s=>{Bp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Et(this,n,(s=>{Et(this,t,(r=>{let a=this.i._malloc(e.length);this.i.HEAPU8.set(e,a),this.i._addProtoToInputStream(a,e.length,r,s,i),this.i._free(a)}))}))}addEmptyPacketToStream(e,t){Et(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Et(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)Et(this,r,(a=>{this.i._addStringVectorEntry(s,a)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Et(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Et(this,t,(n=>{Et(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Et(this,n,(i=>{Et(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Et(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)Et(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){ui(this,e,t),Et(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){ns(this,e,t),Et(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){ui(this,e,t),Et(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){ns(this,e,t),Et(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){ui(this,e,t),Et(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){ns(this,e,t),Et(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){ui(this,e,t),Et(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){ns(this,e,t),Et(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){ui(this,e,t),Et(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){ns(this,e,t),Et(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){ui(this,e,t),Et(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){ns(this,e,t),Et(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){ui(this,e,t),Et(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){ns(this,e,t),Et(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ui(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Et(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Zp{get ga(){return this.i}pa(e,t,n){Et(this,t,(i=>{let[s,r]=Op(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){ui(this,e,t),Et(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){ns(this,e,t),Et(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}})),ei=class extends av{};In=class extends su{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new Zr}l(e,t=!0){if("runningMode"in e&&ue(this.baseOptions,2,za(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};In.prototype.close=In.prototype.close;zn=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Dt(e=this.h=new vl,0,1,t=new Ce),Lt(this.h,2,.5),Lt(this.h,3,.3)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Lt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Lt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},ni(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},yi(this,e,n,t),this.j}m(){var e=new Ln;we(e,"image_in"),we(e,"norm_rect_in"),se(e,"detections");let t=new Pn;xi(t,Vx,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),be(n,"IMAGE:image_in"),be(n,"NORM_RECT:norm_rect_in"),Zt(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=vg(r),this.j.detections.push(Xg(i));xt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};zn.prototype.detectForVideo=zn.prototype.G,zn.prototype.detect=zn.prototype.F,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=async function(e,t){return Kt(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return Kt(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return Kt(zn,e,t)};ed=ti([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),nd=ti([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),id=ti([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),t0=ti([474,475],[475,476],[476,477],[477,474]),sd=ti([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),rd=ti([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),e0=ti([469,470],[470,471],[471,472],[472,469]),ad=ti([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),n0=[...ed,...nd,...id,...sd,...rd,...ad],i0=ti([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Ee=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Dt(e=this.h=new Eg,0,1,t=new Ce),this.A=new Ag,Dt(this.h,0,3,this.A),this.u=new vl,Dt(this.h,0,2,this.u),Oi(this.u,4,1),Lt(this.u,2,.5),Lt(this.A,2,.5),Lt(this.h,4,.5)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return"numFaces"in e&&Oi(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Lt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Lt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Qp(this),ni(this,e,t),this.j}G(e,t,n){return Qp(this),yi(this,e,n,t),this.j}m(){var e=new Ln;we(e,"image_in"),we(e,"norm_rect"),se(e,"face_landmarks");let t=new Pn;xi(t,Hx,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),be(n,"IMAGE:image_in"),be(n,"NORM_RECT:norm_rect"),Zt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Qa(r),this.j.faceLandmarks.push(yl(i));xt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{xt(this,i)})),this.outputFaceBlendshapes&&(se(e,"blendshapes"),Zt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=xl(r),this.j.faceBlendshapes.push(Ju(i.g()??[]));xt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{xt(this,i)}))),this.outputFacialTransformationMatrixes&&(se(e,"face_geometry"),Zt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ne(i=Gx(r),Dx,2))&&this.j.facialTransformationMatrixes.push({rows:Hn(i,1)??0??0,columns:Hn(i,2)??0??0,data:Us(i,3,pi,Fs()).slice()??[]});xt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{xt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ee.prototype.detectForVideo=Ee.prototype.G,Ee.prototype.detect=Ee.prototype.F,Ee.prototype.setOptions=Ee.prototype.o,Ee.createFromModelPath=function(e,t){return Kt(Ee,e,{baseOptions:{modelAssetPath:t}})},Ee.createFromModelBuffer=function(e,t){return Kt(Ee,e,{baseOptions:{modelAssetBuffer:t}})},Ee.createFromOptions=function(e,t){return Kt(Ee,e,t)},Ee.FACE_LANDMARKS_LIPS=ed,Ee.FACE_LANDMARKS_LEFT_EYE=nd,Ee.FACE_LANDMARKS_LEFT_EYEBROW=id,Ee.FACE_LANDMARKS_LEFT_IRIS=t0,Ee.FACE_LANDMARKS_RIGHT_EYE=sd,Ee.FACE_LANDMARKS_RIGHT_EYEBROW=rd,Ee.FACE_LANDMARKS_RIGHT_IRIS=e0,Ee.FACE_LANDMARKS_FACE_OVAL=ad,Ee.FACE_LANDMARKS_CONTOURS=n0,Ee.FACE_LANDMARKS_TESSELATION=i0;od=ti([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);bn=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Dt(e=this.j=new Ig,0,1,t=new Ce),this.u=new Yu,Dt(this.j,0,2,this.u),this.D=new qu,Dt(this.u,0,3,this.D),this.A=new Rg,Dt(this.u,0,2,this.A),this.h=new Wx,Dt(this.j,0,3,this.h),Lt(this.A,2,.5),Lt(this.u,4,.5),Lt(this.D,2,.5)}get baseOptions(){return ne(this.j,Ce,1)}set baseOptions(e){Dt(this.j,0,1,e)}o(e){if(Oi(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Lt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Lt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new vr,n=t,i=iu(e.cannedGesturesClassifierOptions,ne(this.h,vr,3)?.l());Dt(n,0,2,i),Dt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&ne(this.h,vr,3)?.g();return e.customGesturesClassifierOptions?(Dt(n=t=new vr,0,2,i=iu(e.customGesturesClassifierOptions,ne(this.h,vr,4)?.l())),Dt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&ne(this.h,vr,4)?.g(),this.l(e)}Ha(e,t){return Jp(this),ni(this,e,t),jp(this)}Ia(e,t,n){return Jp(this),yi(this,e,n,t),jp(this)}m(){var e=new Ln;we(e,"image_in"),we(e,"norm_rect"),se(e,"hand_gestures"),se(e,"hand_landmarks"),se(e,"world_hand_landmarks"),se(e,"handedness");let t=new Pn;xi(t,Xx,this.j);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),be(n,"IMAGE:image_in"),be(n,"NORM_RECT:norm_rect"),Zt(n,"HAND_GESTURES:hand_gestures"),Zt(n,"LANDMARKS:hand_landmarks"),Zt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Zt(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Qa(r);let a=[];for(let o of Ni(i,Mg,1))a.push({x:Le(o,1)??0,y:Le(o,2)??0,z:Le(o,3)??0,visibility:Le(o,4)??0});this.landmarks.push(a)}xt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{xt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Sr(r);let a=[];for(let o of Ni(i,yg,1))a.push({x:Le(o,1)??0,y:Le(o,2)??0,z:Le(o,3)??0,visibility:Le(o,4)??0});this.worldLandmarks.push(a)}xt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{xt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Kp(i,!1)),xt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{xt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Kp(i)),xt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};bn.prototype.recognizeForVideo=bn.prototype.Ia,bn.prototype.recognize=bn.prototype.Ha,bn.prototype.setOptions=bn.prototype.o,bn.createFromModelPath=function(e,t){return Kt(bn,e,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(e,t){return Kt(bn,e,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(e,t){return Kt(bn,e,t)},bn.HAND_CONNECTIONS=od;hn=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Dt(e=this.h=new Yu,0,1,t=new Ce),this.u=new qu,Dt(this.h,0,3,this.u),this.j=new Rg,Dt(this.h,0,2,this.j),Oi(this.j,3,1),Lt(this.j,2,.5),Lt(this.u,2,.5),Lt(this.h,4,.5)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return"numHands"in e&&Oi(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Lt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Lt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ni(this,e,t),tm(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],yi(this,e,n,t),tm(this)}m(){var e=new Ln;we(e,"image_in"),we(e,"norm_rect"),se(e,"hand_landmarks"),se(e,"world_hand_landmarks"),se(e,"handedness");let t=new Pn;xi(t,qx,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),be(n,"IMAGE:image_in"),be(n,"NORM_RECT:norm_rect"),Zt(n,"LANDMARKS:hand_landmarks"),Zt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Zt(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Qa(r),this.landmarks.push(yl(i));xt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{xt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Sr(r),this.worldLandmarks.push(Na(i));xt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{xt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,a=r.push;let o=[];for(let l of i){i=xl(l);let c=[];for(let u of i.g())c.push({score:Le(u,2)??0,index:Hn(u,1)??0??-1,categoryName:tn(Me(u,3))??""??"",displayName:tn(Me(u,4))??""??""});o.push(c)}a.call(r,...o),xt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};hn.prototype.detectForVideo=hn.prototype.G,hn.prototype.detect=hn.prototype.F,hn.prototype.setOptions=hn.prototype.o,hn.createFromModelPath=function(e,t){return Kt(hn,e,{baseOptions:{modelAssetPath:t}})},hn.createFromModelBuffer=function(e,t){return Kt(hn,e,{baseOptions:{modelAssetBuffer:t}})},hn.createFromOptions=function(e,t){return Kt(hn,e,t)},hn.HAND_CONNECTIONS=od;s0=ti([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);ye=class extends In{constructor(e,t){super(new ei(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Dt(e=this.j=new Ug,0,1,t=new Ce),this.I=new qu,Dt(this.j,0,2,this.I),this.W=new Yx,Dt(this.j,0,3,this.W),this.u=new vl,Dt(this.j,0,4,this.u),this.O=new Ag,Dt(this.j,0,5,this.O),this.A=new Dg,Dt(this.j,0,6,this.A),this.M=new Fg,Dt(this.j,0,7,this.M),Lt(this.u,2,.5),Lt(this.u,3,.3),Lt(this.O,2,.5),Lt(this.A,2,.5),Lt(this.A,3,.3),Lt(this.M,2,.5),Lt(this.I,2,.5)}get baseOptions(){return ne(this.j,Ce,1)}set baseOptions(e){Dt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Lt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Lt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Lt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Lt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Lt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Lt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Lt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,em(this),ni(this,e,i),nm(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,em(this),yi(this,e,s,t),nm(this)}m(){var e=new Ln;we(e,"input_frames_image"),se(e,"pose_landmarks"),se(e,"pose_world_landmarks"),se(e,"face_landmarks"),se(e,"left_hand_landmarks"),se(e,"left_hand_world_landmarks"),se(e,"right_hand_landmarks"),se(e,"right_hand_world_landmarks");let t=new Pn,n=new yp;Cn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))ue(s,2,al(r,0,Va));else{if(!(typeof r=="string"||r instanceof mi||fu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");is(s,2,mu(r,!1),Vs())}})(n,this.j.g());let i=new vn;Cn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Iu(i,8,yp,n),be(i,"IMAGE:input_frames_image"),Zt(i,"POSE_LANDMARKS:pose_landmarks"),Zt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Zt(i,"FACE_LANDMARKS:face_landmarks"),Zt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Zt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Zt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Zt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Xn(e,i),Ml(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Vo(s,this.h.poseLandmarks),xt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{xt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var a=this.h.poseWorldLandmarks;s=Sr(s),a.push(Na(s)),xt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{xt(this,s)})),this.outputPoseSegmentationMasks&&(Zt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Dr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Nr(this,s,!0,!this.D)],xt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],xt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Vo(s,this.h.faceLandmarks),xt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{xt(this,s)})),this.outputFaceBlendshapes&&(se(e,"extra_blendshapes"),Zt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=xl(s),a.push(Ju(s.g()??[]))),xt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{xt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Vo(s,this.h.leftHandLandmarks),xt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{xt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var a=this.h.leftHandWorldLandmarks;s=Sr(s),a.push(Na(s)),xt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{xt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Vo(s,this.h.rightHandLandmarks),xt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{xt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var a=this.h.rightHandWorldLandmarks;s=Sr(s),a.push(Na(s)),xt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{xt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ye.prototype.detectForVideo=ye.prototype.G,ye.prototype.detect=ye.prototype.F,ye.prototype.setOptions=ye.prototype.o,ye.createFromModelPath=function(e,t){return Kt(ye,e,{baseOptions:{modelAssetPath:t}})},ye.createFromModelBuffer=function(e,t){return Kt(ye,e,{baseOptions:{modelAssetBuffer:t}})},ye.createFromOptions=function(e,t){return Kt(ye,e,t)},ye.HAND_CONNECTIONS=od,ye.POSE_CONNECTIONS=s0,ye.FACE_LANDMARKS_LIPS=ed,ye.FACE_LANDMARKS_LEFT_EYE=nd,ye.FACE_LANDMARKS_LEFT_EYEBROW=id,ye.FACE_LANDMARKS_LEFT_IRIS=t0,ye.FACE_LANDMARKS_RIGHT_EYE=sd,ye.FACE_LANDMARKS_RIGHT_EYEBROW=rd,ye.FACE_LANDMARKS_RIGHT_IRIS=e0,ye.FACE_LANDMARKS_FACE_OVAL=ad,ye.FACE_LANDMARKS_CONTOURS=n0,ye.FACE_LANDMARKS_TESSELATION=i0;Vn=class extends In{constructor(e,t){super(new ei(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Dt(e=this.h=new Ng,0,1,t=new Ce)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return Dt(this.h,0,2,iu(e,ne(this.h,Wu,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},ni(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},yi(this,e,n,t),this.j}m(){var e=new Ln;we(e,"input_image"),we(e,"norm_rect"),se(e,"classifications");let t=new Pn;xi(t,$x,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),be(n,"IMAGE:input_image"),be(n,"NORM_RECT:norm_rect"),Zt(n,"CLASSIFICATIONS:classifications"),n.o(t),Xn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=tv(Nx(i)),xt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Vn.prototype.classifyForVideo=Vn.prototype.ta,Vn.prototype.classify=Vn.prototype.sa,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(e,t){return Kt(Vn,e,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(e,t){return Kt(Vn,e,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(e,t){return Kt(Vn,e,t)};Sn=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!0),this.h=new Og,this.embeddings={embeddings:[]},Dt(e=this.h,0,1,t=new Ce)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){var t=this.h,n=ne(this.h,Rp,2);return n=n?n.clone():new Rp,e.l2Normalize!==void 0?ue(n,1,za(e.l2Normalize)):"l2Normalize"in e&&ue(n,1),e.quantize!==void 0?ue(n,2,za(e.quantize)):"quantize"in e&&ue(n,2),Dt(t,0,2,n),this.l(e)}za(e,t){return ni(this,e,t),this.embeddings}Aa(e,t,n){return yi(this,e,n,t),this.embeddings}m(){var e=new Ln;we(e,"image_in"),we(e,"norm_rect"),se(e,"embeddings_out");let t=new Pn;xi(t,Zx,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),be(n,"IMAGE:image_in"),be(n,"NORM_RECT:norm_rect"),Zt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Xn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=kx(i),this.embeddings=(function(r){return{embeddings:Ni(r,Bx,1).map((a=>{let o={headIndex:Hn(a,3)??0??-1,headName:tn(Me(a,4))??""??""};var l=a.v;return Dm(l,0|l[wt],Cp,Oh(a,1))!==void 0?(a=Us(a=ne(a,Cp,Oh(a,1),void 0),1,pi,Fs()),o.floatEmbedding=a.slice()):(l=new Uint8Array(0),o.quantizedEmbedding=ne(a,Ox,Oh(a,2),void 0)?.na()?.h()??l),o})),timestampMs:Wg(Nm(r))}})(i),xt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Sn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Up(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Up(Fp(e.quantizedEmbedding),Fp(t.quantizedEmbedding))}return e},Sn.prototype.embedForVideo=Sn.prototype.Aa,Sn.prototype.embed=Sn.prototype.za,Sn.prototype.setOptions=Sn.prototype.o,Sn.createFromModelPath=function(e,t){return Kt(Sn,e,{baseOptions:{modelAssetPath:t}})},Sn.createFromModelBuffer=function(e,t){return Kt(Sn,e,{baseOptions:{modelAssetBuffer:t}})},Sn.createFromOptions=function(e,t){return Kt(Sn,e,t)};lu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};lu.prototype.close=lu.prototype.close;xn=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Qu,this.A=new Bg,Dt(this.h,0,3,this.A),Dt(e=this.h,0,1,t=new Ce)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?ue(this.h,2,Ya(e.displayNamesLocale)):"displayNamesLocale"in e&&ue(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){ov(this)}segment(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,im(this),ni(this,e,i),sm(this)}La(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,im(this),yi(this,e,s,t),sm(this)}Da(){return this.u}m(){var e=new Ln;we(e,"image_in"),we(e,"norm_rect");let t=new Pn;xi(t,zg,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),be(n,"IMAGE:image_in"),be(n,"NORM_RECT:norm_rect"),n.o(t),Xn(e,n),Ml(this,e),this.outputConfidenceMasks&&(se(e,"confidence_masks"),Zt(n,"CONFIDENCE_MASKS:confidence_masks"),Dr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Nr(this,r,!0,!this.j))),xt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],xt(this,i)}))),this.outputCategoryMask&&(se(e,"category_mask"),Zt(n,"CATEGORY_MASK:category_mask"),Dr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Nr(this,i,!1,!this.j),xt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,xt(this,i)}))),se(e,"quality_scores"),Zt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,xt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};xn.prototype.getLabels=xn.prototype.Da,xn.prototype.segmentForVideo=xn.prototype.La,xn.prototype.segment=xn.prototype.segment,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(e,t){return Kt(xn,e,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(e,t){return Kt(xn,e,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(e,t){return Kt(xn,e,t)};cu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};cu.prototype.close=cu.prototype.close;di=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Qu,this.u=new Bg,Dt(this.h,0,3,this.u),Dt(e=this.h,0,1,t=new Ce)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){let s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new Vg,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Vh;is(r,3,za(!0),!1),is(r,1,Pa(t.keypoint.x),0),is(r,2,Pa(t.keypoint.y),0),Fa(i,1,nu,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new Jx;for(r of t.scribble)is(t=new Vh,3,za(!0),!1),is(t,1,Pa(r.x),0),is(t,2,Pa(r.y),0),Iu(o,1,Vh,t);Fa(i,2,nu,o)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),ni(this,e,s);t:{try{let o=new cu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var a=o;break t}this.j(o)}finally{bl(this)}a=void 0}return a}m(){var e=new Ln;we(e,"image_in"),we(e,"roi_in"),we(e,"norm_rect_in");let t=new Pn;xi(t,zg,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),be(n,"IMAGE:image_in"),be(n,"ROI:roi_in"),be(n,"NORM_RECT:norm_rect_in"),n.o(t),Xn(e,n),Ml(this,e),this.outputConfidenceMasks&&(se(e,"confidence_masks"),Zt(n,"CONFIDENCE_MASKS:confidence_masks"),Dr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Nr(this,r,!0,!this.j))),xt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],xt(this,i)}))),this.outputCategoryMask&&(se(e,"category_mask"),Zt(n,"CATEGORY_MASK:category_mask"),Dr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Nr(this,i,!1,!this.j),xt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,xt(this,i)}))),se(e,"quality_scores"),Zt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,xt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};di.prototype.segment=di.prototype.segment,di.prototype.setOptions=di.prototype.o,di.createFromModelPath=function(e,t){return Kt(di,e,{baseOptions:{modelAssetPath:t}})},di.createFromModelBuffer=function(e,t){return Kt(di,e,{baseOptions:{modelAssetBuffer:t}})},di.createFromOptions=function(e,t){return Kt(di,e,t)};Gn=class extends In{constructor(e,t){super(new ei(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Dt(e=this.h=new Gg,0,1,t=new Ce)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?ue(this.h,2,Ya(e.displayNamesLocale)):"displayNamesLocale"in e&&ue(this.h,2),e.maxResults!==void 0?Oi(this.h,3,e.maxResults):"maxResults"in e&&ue(this.h,3),e.scoreThreshold!==void 0?Lt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&ue(this.h,4),e.categoryAllowlist!==void 0?Zo(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&ue(this.h,5),e.categoryDenylist!==void 0?Zo(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&ue(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},ni(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},yi(this,e,n,t),this.j}m(){var e=new Ln;we(e,"input_frame_gpu"),we(e,"norm_rect"),se(e,"detections");let t=new Pn;xi(t,jx,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),be(n,"IMAGE:input_frame_gpu"),be(n,"NORM_RECT:norm_rect"),Zt(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=vg(r),this.j.detections.push(Xg(i));xt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{xt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Gn.prototype.detectForVideo=Gn.prototype.G,Gn.prototype.detect=Gn.prototype.F,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=async function(e,t){return Kt(Gn,e,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(e,t){return Kt(Gn,e,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(e,t){return Kt(Gn,e,t)};hu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};hu.prototype.close=hu.prototype.close;wn=class extends In{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Dt(e=this.h=new Hg,0,1,t=new Ce),this.A=new Fg,Dt(this.h,0,3,this.A),this.j=new Dg,Dt(this.h,0,2,this.j),Oi(this.j,4,1),Lt(this.j,2,.5),Lt(this.A,2,.5),Lt(this.h,4,.5)}get baseOptions(){return ne(this.h,Ce,1)}set baseOptions(e){Dt(this.h,0,1,e)}o(e){return"numPoses"in e&&Oi(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Lt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Lt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,rm(this),ni(this,e,i),am(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,rm(this),yi(this,e,s,t),am(this)}m(){var e=new Ln;we(e,"image_in"),we(e,"norm_rect"),se(e,"normalized_landmarks"),se(e,"world_landmarks"),se(e,"segmentation_masks");let t=new Pn;xi(t,Kx,this.h);let n=new vn;Cn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),be(n,"IMAGE:image_in"),be(n,"NORM_RECT:norm_rect"),Zt(n,"NORM_LANDMARKS:normalized_landmarks"),Zt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Xn(e,n),Ml(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Qa(r),this.landmarks.push(yl(i));xt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],xt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Sr(r),this.worldLandmarks.push(Na(i));xt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],xt(this,i)})),this.outputSegmentationMasks&&(Zt(n,"SEGMENTATION_MASK:segmentation_masks"),Dr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Nr(this,r,!0,!this.u))),xt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],xt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wn.prototype.detectForVideo=wn.prototype.G,wn.prototype.detect=wn.prototype.F,wn.prototype.setOptions=wn.prototype.o,wn.createFromModelPath=function(e,t){return Kt(wn,e,{baseOptions:{modelAssetPath:t}})},wn.createFromModelBuffer=function(e,t){return Kt(wn,e,{baseOptions:{modelAssetBuffer:t}})},wn.createFromOptions=function(e,t){return Kt(wn,e,t)},wn.POSE_CONNECTIONS=s0});var a0={};y_(a0,{createHandDetector:()=>lv});function lv({loader:e,wasm:t,model:n},i){return hn.createFromOptions({wasmLoaderPath:e,wasmBinaryPath:t},{baseOptions:{modelAssetPath:n,delegate:"CPU"},canvas:i,runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}var o0=Yf(()=>{r0()});var Lh={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"};var $f="art/parchment.webp",wa={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Zf="vision/hand-worker.mjs";async function Qf(e){return Promise.allSettled(Object.entries(Lh).map(async([t,n])=>{let i=await e.url(n);if(!i)return;let s=new FontFace(t,`url("${i}")`);document.fonts.add(await s.load())}))}function Jf(e,t){let n=new Map;async function i(s){if(!e[s])return new URL(t[s]??s,document.baseURI).href;if(!n.has(s)){let{data:r,mime:a}=e[s],o=Uint8Array.fromBase64?.(r)??Uint8Array.from(atob(r),l=>l.charCodeAt(0));n.set(s,URL.createObjectURL(new Blob([o],{type:a})))}return n.get(s)}return{url:i,offline:!0}}var Ta={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"};var Aa={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},gr={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"};var M_={subtitle:["Gift studio","\u8D3A\u5361\u5DE5\u4F5C\u5BA4"],title:["Merry Christmas","\u5723\u8BDE\u5FEB\u4E50"],dedication:["For someone special","\u9001\u7ED9\u7279\u522B\u7684\u4F60"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","\u613F\u5723\u8BDE\u7684\u6696\u5149\u957F\u4F34\u4F60\u5DE6\u53F3\uFF0C\u5373\u4F7F\u51AC\u96EA\u878D\u5316\uFF0C\u5FC3\u4E2D\u4F9D\u7136\u6E29\u67D4\u660E\u4EAE\u3002"],signature:["With love","\u5E26\u7740\u7231"],address:["Dear","\u4EB2\u7231\u7684"],edition:["A Christmas letter","\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1"],seal:["Everlight","\u51AC\u65E5\u661F\u5149"],settings:["Settings","\u8BBE\u7F6E"],color:["Tree colour","\u5723\u8BDE\u6811\u989C\u8272"],background:["Background","\u80CC\u666F"],music:["Music","\u97F3\u4E50"],rose:["Rose","\u73AB\u7470"],gold:["Gold","\u9999\u69DF\u91D1"],ice:["Ice","\u51B0\u84DD"],aurora:["Aurora","\u6781\u5149"],custom:["Custom","\u81EA\u5B9A\u4E49"],night:["Starlight","\u661F\u591C"],snow:["Snow","\u96EA\u666F"],cabin:["Cabin","\u6728\u5C4B"],track1:["Jingle Bells","\u94C3\u513F\u54CD\u53EE\u5F53"],track2:["Silent Night","\u5E73\u5B89\u591C"],track3:["Away in a Manger","\u9A6C\u69FD\u5723\u5A74"],track4:["O Christmas Tree","\u5723\u8BDE\u6811"],customMusic:["Choose audio\u2026","\u9009\u62E9\u97F3\u9891\u2026"],customBackground:["Choose image\u2026","\u9009\u62E9\u56FE\u7247\u2026"],low:["First colour","\u8D77\u59CB\u989C\u8272"],high:["Second colour","\u672B\u7AEF\u989C\u8272"],camera:["Hand gestures","\u624B\u52BF\u63A7\u5236"],meteor:["Shooting stars","\u6D41\u661F"],openGift:["Click to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],cameraTitle:["Turn on hand gestures?","\u542F\u7528\u624B\u52BF\u63A7\u5236\uFF1F"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","\u89C6\u9891\u4EC5\u5728\u672C\u673A\u5904\u7406\u3002\u79FB\u52A8\u4E00\u53EA\u624B\u53EF\u65CB\u8F6C\uFF0C\u53CC\u624B\u5F00\u5408\u53EF\u7F29\u653E\u3002"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","\u5F20\u624B\u6563\u5F00\uFF0C\u63E1\u62F3\u805A\u62E2\uFF0C\u6BD4\u8036\u53D8\u6210\u7231\u5FC3\uFF0C\u4F38\u51FA\u98DF\u6307\u9009\u62E9\u7167\u7247\u3002"],enable:["Enable camera","\u542F\u7528\u6444\u50CF\u5934"],stop:["Stop camera","\u5173\u95ED\u6444\u50CF\u5934"],starting:["Starting camera\u2026","\u6B63\u5728\u542F\u52A8\u6444\u50CF\u5934\u2026"],ready:["Hand gestures active","\u624B\u52BF\u63A7\u5236\u5DF2\u5F00\u542F"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","\u8981\u4F7F\u7528\u624B\u52BF\uFF0C\u8BF7\u6253\u5F00\u89E3\u538B\u6587\u4EF6\u5939\u4E2D\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF08Everlight.exe \u6216 Everlight.app\uFF09\u3002\u5F53\u524D\u9875\u9762\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u548C\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\u3002\u8BF7\u68C0\u67E5\u662F\u5426\u5DF2\u8FDE\u63A5\u6216\u88AB\u5360\u7528\uFF0C\u4E5F\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5728\u6B64\u7533\u8BF7\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u4F7F\u7528\u89E3\u538B\u540E\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","\u65E0\u6CD5\u542F\u52A8\u624B\u52BF\u8BC6\u522B\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u89E3\u538B\u793C\u7269\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],play:["Play music","\u64AD\u653E\u97F3\u4E50"],pause:["Pause music","\u6682\u505C\u97F3\u4E50"],muteError:["Audio could not be played.","\u65E0\u6CD5\u64AD\u653E\u8BE5\u97F3\u9891\u3002"],heart:["Heart","\u7231\u5FC3"],burst:["Scatter","\u6563\u5F00"],gather:["Gather","\u805A\u62E2"],reset:["Reset view","\u91CD\u7F6E\u89C6\u89D2"],close:["Close","\u5173\u95ED"],previous:["Previous photo","\u4E0A\u4E00\u5F20\u7167\u7247"],next:["Next photo","\u4E0B\u4E00\u5F20\u7167\u7247"],photo:["Photo","\u7167\u7247"],hints:["Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],replay:["Replay","\u91CD\u64AD"],skip:["Skip animation","\u8DF3\u8FC7\u52A8\u753B"],webgl:["The tree needs WebGL 2. Your letter is still here.","\u5723\u8BDE\u6811\u9700\u8981 WebGL 2\uFF0C\u4ECD\u53EF\u9605\u8BFB\u8D3A\u5361\u3002"],credit:["Made by Jingluoyun","Jingluoyun \u51FA\u54C1"],back:["Back to studio","\u8FD4\u56DE\u5DE5\u4F5C\u5BA4"],licenses:["Licences","\u8BB8\u53EF\u534F\u8BAE"]};function mr(e,t){return M_[t]?.[e==="zh"?1:0]??""}function jf(e){let t=e.language;return[{role:"title",text:mr(t,"title")},{role:"to",text:e.to?t==="zh"?`\u4EB2\u7231\u7684${e.to}\uFF1A`:`Dear ${e.to},`:mr(t,"dedication")},{role:"message",text:e.message||mr(t,"blessing")},{role:"from",text:e.signature||mr(t,"signature")}]}var Dh=(e,t)=>typeof e=="string"?e.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"",Fh=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t),b_=["star","heart","snowflake","custom"];function _r(e={}){let t=Array.isArray(e.shape)?e.shape.slice(0,5184).filter(s=>Array.isArray(s)&&s.length===2&&s.every(r=>Number.isFinite(r)&&Math.abs(r)<=1)):[],n=b_.includes(e.topper)&&(e.topper!=="custom"||t.length)?e.topper:"heart",i=Array.isArray(e.colors)&&e.colors.length===2&&e.colors.every(s=>/^#[0-9a-f]{6}$/i.test(s))?[...e.colors]:Aa.rose;return{version:1,language:e.language==="zh"?"zh":"en",to:Dh(e.to,64),message:Dh(e.message,600),signature:Dh(e.signature,64),topper:n,shape:t,colors:i,palette:Fh(Aa,e.palette)?e.palette:e.palette==="custom"?"custom":"rose",background:Fh(gr,e.background)||e.background==="custom"?e.background:"night",track:Fh(Ta,e.track)||e.track==="custom"?e.track:"track1",photos:Array.isArray(e.photos)?e.photos.filter(s=>/^photo-\d+$/u.test(s)):[]}}function l0(e){e?.getTracks().forEach(t=>t.stop())}var Tl=class{constructor(t,n,i,s){this.video=t,this.resolveSource=n,this.onState=i,this.onHands=s,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(n){let i=n.name==="NotAllowedError"||n.name==="SecurityError";return this.fail(i?"cameraDenied":"cameraUnavailable")}if(this.closed)return l0(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{let t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",()=>this.useMainThread()),t.addEventListener("message",({data:n})=>{this.worker!==t||this.closed||(n.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):n.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(n.hands,n.time)):n.type==="error"&&this.useMainThread())}),t.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{let{createHandDetector:t}=await Promise.resolve().then(()=>(o0(),a0));if(this.closed)return;let n=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return n.close();this.detector=n,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(t,n){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-n<220&&this.onHands(t,n)}queueFrame(){let t=n=>{if(this.closed)return;let i=this.detector?80:32;!this.pending&&this.video.readyState>=2&&n-this.lastFrame>=i&&!document.hidden&&this.processFrame(n),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{let{landmarks:i}=this.detector.detectForVideo(this.video,t);this.deliver(i,t)}catch{this.fail("cameraModelError")}return}let n=this.worker;n&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(n,t))}async sendFrame(t,n){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:i,time:n},[i]),i=void 0}catch{this.worker===t&&this.useMainThread()}finally{i?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),l0(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}};var ki=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function c0(e,t,n){let i=t.x-e.x,s=t.y-e.y,r=(t.z??0)-(e.z??0),a=n.x-t.x,o=n.y-t.y,l=(n.z??0)-(t.z??0),c=Math.hypot(i,s,r)*Math.hypot(a,o,l);return c?(i*a+s*o+r*l)/c:-1}function cv(e){if(!e||e.length!==21)return null;let t=e[0],n=ki(e[5],e[17]),i=ki(t,e[9]);if(i<.025)return null;let[s,r,a,o]=[5,9,13,17].map(c=>{let[u,d,h,f]=e.slice(c,c+4);return c0(u,d,f)>.54&&c0(d,h,f)>.36&&ki(t,f)>ki(t,d)+i*.12}),l=ki(e[8],e[12])>n*.29;return s&&r&&a&&o?"palm":s&&r&&!a&&!o&&l?"peace":s&&!r&&!a&&!o?"point":!s&&!r&&!a&&!o&&[8,12,16,20].every(c=>ki(e[c],e[9])<i*.9)?"fist":null}var ja=class{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,n){this.previous!==null&&n-this.previous>200&&this.reset(),this.previous=n,t!==this.pose&&(this.pose=t,this.since=n,this.sent=!1),t&&!this.sent&&n-this.since>=300&&(this.sent=!0,this.trigger(t))}},h0=200,hv=.035,uv=e=>Math.max(0,Math.min(1,e));function u0(e){let t=[0,5,9,13,17];return{x:1-t.reduce((n,i)=>n+e[i].x,0)/t.length,y:t.reduce((n,i)=>n+e[i].y,0)/t.length}}var Al=class{constructor({onPose:t,onOrbit:n,onScale:i,onLost:s}){this.hold=new ja(t),this.onOrbit=n,this.onScale=i,this.onLost=s,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,n,i,s){this.lastSample!==null&&n-this.lastSample>h0&&this.lose();let r=t.filter(d=>d.length===21),a=Math.min(r.length,2);if(this.lastSample=n,a!==this.topology&&(this.reanchor(),this.topology=a,this.topologySince=n,a||this.onLost()),!a||n-this.topologySince<65)return;let o=u0(r[0]);if(a===2){let d=Math.max(.1,ki(o,u0(r[1])));!s&&this.span&&Math.abs(Math.log(d/this.span))>.025&&(this.onScale(d/this.span),this.span=d),this.span??=d;return}let l=cv(r[0]),c=i&&l==="point";if(l!==this.lastPose&&(this.firedPose=null),this.lastPose=l,this.anchor??=o,this.center??=o,ki(o,this.anchor)>hv){let d=n<this.movingUntil?this.center:this.anchor;!c&&!s&&this.onOrbit(o.x-d.x,o.y-d.y),this.anchor=o,this.movingUntil=n+110}else n<this.movingUntil&&ki(o,this.center)>.009&&(!c&&!s&&this.onOrbit(o.x-this.center.x,o.y-this.center.y),this.anchor=o,this.movingUntil=n+110);this.center=o;let u=n>=this.movingUntil&&l!=="point"&&l!==this.firedPose;if(this.hold.update(u?l:null,n),this.hold.sent&&(this.firedPose=l),c){let d=r[0][8],h=f=>uv((f-.12)/.76);this.pointTarget={x:h(1-d.x),y:h(d.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,n){if(this.lastSample!==null&&t-this.lastSample>h0&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};let i=1-Math.exp(-n*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}};var L0=0,Od=1,D0=2;var So=1,F0=2,ma=3,Yi=0,mn=1,Ei=2,$n=0,js=1,gn=2,Bd=3,kd=4,U0=5;var gs=100,N0=101,O0=102,B0=103,k0=104,z0=200,V0=201,G0=202,H0=203,Ql=204,Jl=205,W0=206,X0=207,q0=208,Y0=209,$0=210,Z0=211,Q0=212,J0=213,j0=214,jl=0,Kl=1,tc=2,Ks=3,ec=4,nc=5,ic=6,sc=7,zd=0,K0=1,t1=2,oi=0,Vd=1,Gd=2,Hd=3,Wd=4,Xd=5,qd=6,Yd=7;var $d=300,ws=301,ir=302,Rc=303,Ic=304,wo=306,rc=1e3,Si=1001,ac=1002,Ue=1003,e1=1004;var To=1005;var en=1006,Pc=1007;var Ts=1008;var kn=1009,Zd=1010,Qd=1011,ga=1012,Lc=1013,li=1014,ci=1015,Zn=1016,Dc=1017,Fc=1018,_a=1020,Jd=35902,jd=35899,Kd=1021,tf=1022,Qn=1023,wi=1026,As=1027,ef=1028,Uc=1029,sr=1030,Nc=1031;var Oc=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,Bc=35840,kc=35841,zc=35842,Vc=35843,Gc=36196,Hc=37492,Wc=37496,Xc=37488,qc=37489,Yc=37490,$c=37491,Zc=37808,Qc=37809,Jc=37810,jc=37811,Kc=37812,th=37813,eh=37814,nh=37815,ih=37816,sh=37817,rh=37818,ah=37819,oh=37820,lh=37821,ch=36492,hh=36494,uh=36495,dh=36283,fh=36284,ph=36285,mh=36286;var ro=2300,oc=2301,Zl=2302,Rd=2303,Id=2400,Pd=2401,Ld=2402;var n1=3200;var i1=0,s1=1,Qi="",Un="srgb",tr="srgb-linear",ao="linear",ae="srgb";var Js=7680;var Dd=519,r1=512,a1=513,o1=514,gh=515,l1=516,c1=517,_h=518,h1=519,Fd=35044;var xa="300 es",ai=2e3,oo=2001;function dv(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function fv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function u1(){let e=lo("canvas");return e.style.display="block",e}var d0={},ha=null;function nf(...e){let t="THREE."+e.shift();ha?ha("log",t,...e):console.log(t,...e)}function d1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Nt(...e){e=d1(e);let t="THREE."+e.shift();if(ha)ha("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ut(...e){e=d1(e);let t="THREE."+e.shift();if(ha)ha("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function co(...e){let t=e.join(" ");t in d0||(d0[t]=!0,Nt(...e))}function f1(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var p1={[jl]:Kl,[tc]:ic,[ec]:sc,[Ks]:nc,[Kl]:jl,[ic]:tc,[sc]:ec,[nc]:Ks},$i=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],f0=1234567,io=Math.PI/180,ua=180/Math.PI;function va(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function qt(e,t,n){return Math.max(t,Math.min(n,e))}function sf(e,t){return(e%t+t)%t}function pv(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function mv(e,t,n){return e!==t?(n-e)/(t-e):0}function so(e,t,n){return(1-n)*e+n*t}function gv(e,t,n,i){return so(e,t,1-Math.exp(-n*i))}function _v(e,t=1){return t-Math.abs(sf(e,t*2)-t)}function xv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function vv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function yv(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Mv(e,t){return e+Math.random()*(t-e)}function bv(e){return e*(.5-Math.random())}function Sv(e){e!==void 0&&(f0=e);let t=f0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wv(e){return e*io}function Tv(e){return e*ua}function Av(e){return(e&e-1)===0&&e!==0}function Ev(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Cv(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Rv(e,t,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*u,l*d,l*h,o*c);break;case"YZY":e.set(l*h,o*u,l*d,o*c);break;case"ZXZ":e.set(l*d,l*h,o*u,o*c);break;case"XZX":e.set(o*u,l*g,l*f,o*c);break;case"YXY":e.set(l*f,o*u,l*g,o*c);break;case"ZYZ":e.set(l*g,l*f,o*u,o*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function la(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function fn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var rr={DEG2RAD:io,RAD2DEG:ua,generateUUID:va,clamp:qt,euclideanModulo:sf,mapLinear:pv,inverseLerp:mv,lerp:so,damp:gv,pingpong:_v,smoothstep:xv,smootherstep:vv,randInt:yv,randFloat:Mv,randFloatSpread:bv,seededRandom:Sv,degToRad:wv,radToDeg:Tv,isPowerOfTwo:Av,ceilPowerOfTwo:Ev,floorPowerOfTwo:Cv,setQuaternionFromProperEuler:Rv,normalize:fn,denormalize:la},Yt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=qt(this.x,t.x,n.x),this.y=qt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=qt(this.x,t,n),this.y=qt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*y;m<0&&(h=-h,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+y*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+y*o;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[n]=o*g+u*d+l*f-c*h,t[n+1]=l*g+u*h+c*d-o*f,t[n+2]=c*g+u*f+o*h-l*d,t[n+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(p0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(p0.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=qt(this.x,t.x,n.x),this.y=qt(this.y,t.y,n.y),this.z=qt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=qt(this.x,t,n),this.y=qt(this.y,t,n),this.z=qt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ld.copy(this).projectOnVector(t),this.sub(ld)}reflect(t){return this.sub(ld.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ld=new U,p0=new Ti,Gt=class e{constructor(t,n,i,s,r,a,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],b=s[1],T=s[4],M=s[7],E=s[2],C=s[5],A=s[8];return r[0]=a*y+o*b+l*E,r[3]=a*m+o*T+l*C,r[6]=a*p+o*M+l*A,r[1]=c*y+u*b+d*E,r[4]=c*m+u*T+d*C,r[7]=c*p+u*M+d*A,r[2]=h*y+f*b+g*E,r[5]=h*m+f*T+g*C,r[8]=h*p+f*M+g*A,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*a*u-n*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=n*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=h*y,t[4]=(u*n-s*l)*y,t[5]=(s*r-o*n)*y,t[6]=f*y,t[7]=(i*l-c*n)*y,t[8]=(a*n-i*r)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(cd.makeScale(t,n)),this}rotate(t){return this.premultiply(cd.makeRotation(-t)),this}translate(t,n){return this.premultiply(cd.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cd=new Gt,m0=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g0=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){let e={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[tr]:{primaries:t,whitePoint:i,transfer:ao,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),e}var Qt=Iv();function qi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ca(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Qr,lc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qr===void 0&&(Qr=lo("canvas")),Qr.width=t.width,Qr.height=t.height;let s=Qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Qr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=lo("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qi(n[i]/255)*255):n[i]=qi(n[i]);return{data:n,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pv=0,da=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=va(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hd(s[a].image)):r.push(hd(s[a]))}else r=hd(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function hd(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?lc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Lv=0,ud=new U,yn=class e extends $i{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Si,s=Si,r=en,a=Ts,o=Qn,l=kn,c=e.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=va(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ud).x}get height(){return this.source.getSize(ud).y}get depth(){return this.source.getSize(ud).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Nt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Nt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$d)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rc:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rc:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=$d;yn.DEFAULT_ANISOTROPY=1;var Re=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(c+1)/2,M=(f+1)/2,E=(p+1)/2,C=(u+h)/4,A=(d+y)/4,x=(g+m)/4;return T>M&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=C/i,r=A/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=x/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=A/r,s=x/r),this.set(i,s,r,n),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=qt(this.x,t.x,n.x),this.y=qt(this.y,t.y,n.y),this.z=qt(this.z,t.z,n.z),this.w=qt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=qt(this.x,t,n),this.y=qt(this.y,t,n),this.z=qt(this.z,t,n),this.w=qt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends $i{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Re(0,0,t,n),this.scissorTest=!1,this.viewport=new Re(0,0,t,n),this.textures=[];let s={width:t,height:n,depth:i.depth},r=new yn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new da(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends cc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ho=class extends yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class e{constructor(t,n,i,s,r,a,o,l,c,u,d,h,f,g,y,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,u,d,h,f,g,y,m)}set(t,n,i,s,r,a,o,l,c,u,d,h,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Jr.setFromMatrixColumn(t,0).length(),r=1/Jr.setFromMatrixColumn(t,1).length(),a=1/Jr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,y=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=f+g*c,n[5]=h-y*c,n[9]=-o*l,n[2]=y-h*c,n[6]=g+f*c,n[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,y=c*d;n[0]=h+y*o,n[4]=g*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=f*o-g,n[6]=y+h*o,n[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,y=c*d;n[0]=h-y*o,n[4]=-a*d,n[8]=g+f*o,n[1]=f+g*o,n[5]=a*u,n[9]=y-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,y=o*d;n[0]=l*u,n[4]=g*c-f,n[8]=h*c+y,n[1]=l*d,n[5]=y*c+h,n[9]=f*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,g=o*l,y=o*c;n[0]=l*u,n[4]=y-h*d,n[8]=g*d+f,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*d+g,n[10]=h-y*d}else if(t.order==="XZY"){let h=a*l,f=a*c,g=o*l,y=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+y,n[5]=a*u,n[9]=f*d-g,n[2]=g*d-f,n[6]=o*u,n[10]=y*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dv,t,Fv)}lookAt(t,n,i){let s=this.elements;return Dn.subVectors(t,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),cs.crossVectors(i,Dn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),cs.crossVectors(i,Dn)),cs.normalize(),El.crossVectors(Dn,cs),s[0]=cs.x,s[4]=El.x,s[8]=Dn.x,s[1]=cs.y,s[5]=El.y,s[9]=Dn.y,s[2]=cs.z,s[6]=El.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],b=i[3],T=i[7],M=i[11],E=i[15],C=s[0],A=s[4],x=s[8],S=s[12],q=s[1],R=s[5],N=s[9],z=s[13],H=s[2],G=s[6],V=s[10],B=s[14],it=s[3],j=s[7],ft=s[11],mt=s[15];return r[0]=a*C+o*q+l*H+c*it,r[4]=a*A+o*R+l*G+c*j,r[8]=a*x+o*N+l*V+c*ft,r[12]=a*S+o*z+l*B+c*mt,r[1]=u*C+d*q+h*H+f*it,r[5]=u*A+d*R+h*G+f*j,r[9]=u*x+d*N+h*V+f*ft,r[13]=u*S+d*z+h*B+f*mt,r[2]=g*C+y*q+m*H+p*it,r[6]=g*A+y*R+m*G+p*j,r[10]=g*x+y*N+m*V+p*ft,r[14]=g*S+y*z+m*B+p*mt,r[3]=b*C+T*q+M*H+E*it,r[7]=b*A+T*R+M*G+E*j,r[11]=b*x+T*N+M*V+E*ft,r[15]=b*S+T*z+M*B+E*mt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],b=l*f-c*h,T=o*f-c*d,M=o*h-l*d,E=a*f-c*u,C=a*h-l*u,A=a*d-o*u;return n*(y*b-m*T+p*M)-i*(g*b-m*E+p*C)+s*(g*T-y*E+p*A)-r*(g*M-y*C+m*A)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],b=n*o-i*a,T=n*l-s*a,M=n*c-r*a,E=i*l-s*o,C=i*c-r*o,A=s*c-r*l,x=u*y-d*g,S=u*m-h*g,q=u*p-f*g,R=d*m-h*y,N=d*p-f*y,z=h*p-f*m,H=b*z-T*N+M*R+E*q-C*S+A*x;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/H;return t[0]=(o*z-l*N+c*R)*G,t[1]=(s*N-i*z-r*R)*G,t[2]=(y*A-m*C+p*E)*G,t[3]=(h*C-d*A-f*E)*G,t[4]=(l*q-a*z-c*S)*G,t[5]=(n*z-s*q+r*S)*G,t[6]=(m*M-g*A-p*T)*G,t[7]=(u*A-h*M+f*T)*G,t[8]=(a*N-o*q+c*x)*G,t[9]=(i*q-n*N-r*x)*G,t[10]=(g*C-y*M+p*b)*G,t[11]=(d*M-u*C-f*b)*G,t[12]=(o*S-a*R-l*x)*G,t[13]=(n*R-i*S+s*x)*G,t[14]=(y*T-g*E-m*b)*G,t[15]=(u*E-d*T+h*b)*G,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,y=a*u,m=a*d,p=o*d,b=l*c,T=l*u,M=l*d,E=i.x,C=i.y,A=i.z;return s[0]=(1-(y+p))*E,s[1]=(f+M)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(f-M)*C,s[5]=(1-(h+p))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(g+T)*A,s[9]=(m-b)*A,s[10]=(1-(h+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Jr.set(s[0],s[1],s[2]).length(),o=Jr.set(s[4],s[5],s[6]).length(),l=Jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,u=1/o,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,n.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,r,a,o=ai,l=!1){let c=this.elements,u=2*r/(n-t),d=2*r/(i-s),h=(n+t)/(n-t),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===ai)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===oo)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=ai,l=!1){let c=this.elements,u=2/(n-t),d=2/(i-s),h=-(n+t)/(n-t),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===ai)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===oo)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Jr=new U,ii=new Fe,Dv=new U(0,0,0),Fv=new U(1,1,1),cs=new U,El=new U,Dn=new U,_0=new Fe,x0=new Ti,Ai=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return _0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_0,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return x0.setFromEuler(this),this.setFromQuaternion(x0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uv=0,v0=new U,jr=new Ti,zi=new Fe,Cl=new U,Ka=new U,Nv=new U,Ov=new Ti,y0=new U(1,0,0),M0=new U(0,1,0),b0=new U(0,0,1),S0={type:"added"},Bv={type:"removed"},Kr={type:"childadded",child:null},dd={type:"childremoved",child:null},Nn=class e extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Ai,i=new Ti,s=new U(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Gt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return jr.setFromAxisAngle(t,n),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,n){return jr.setFromAxisAngle(t,n),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(y0,t)}rotateY(t){return this.rotateOnAxis(M0,t)}rotateZ(t){return this.rotateOnAxis(b0,t)}translateOnAxis(t,n){return v0.copy(t).applyQuaternion(this.quaternion),this.position.add(v0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(y0,t)}translateY(t){return this.translateOnAxis(M0,t)}translateZ(t){return this.translateOnAxis(b0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Cl.copy(t):Cl.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Ka,Cl,this.up):zi.lookAt(Cl,Ka,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(zi),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(S0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Bv),dd.child=t,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(S0),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,t,Nv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,Ov,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new U(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=n.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Xi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},m1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function fd(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ie=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Qt.workingColorSpace){return this.r=t,this.g=n,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Qt.workingColorSpace){if(t=sf(t,1),n=qt(n,0,1),i=qt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=fd(a,r,t+1/3),this.g=fd(a,r,t),this.b=fd(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,n=Un){function i(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Un){let i=m1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return Qt.workingToColorSpace(an.copy(this),t),Math.round(qt(an.r*255,0,255))*65536+Math.round(qt(an.g*255,0,255))*256+Math.round(qt(an.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Qt.workingColorSpace){Qt.workingToColorSpace(an.copy(this),n);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=Qt.workingColorSpace){return Qt.workingToColorSpace(an.copy(this),n),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Un){Qt.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,s=an.b;return t!==Un?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+n,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(hs),t.getHSL(Rl);let i=so(hs.h,Rl.h,n),s=so(hs.s,Rl.s,n),r=so(hs.l,Rl.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ie;ie.NAMES=m1;var _s=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},si=new U,Vi=new U,pd=new U,Gi=new U,ta=new U,ea=new U,w0=new U,md=new U,gd=new U,_d=new U,xd=new Re,vd=new Re,yd=new Re,ms=class e{constructor(t=new U,n=new U,i=new U){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),si.subVectors(t,n),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){si.subVectors(s,n),Vi.subVectors(i,n),pd.subVectors(t,n);let a=si.dot(si),o=si.dot(Vi),l=si.dot(pd),c=Vi.dot(Vi),u=Vi.dot(pd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return xd.setScalar(0),vd.setScalar(0),yd.setScalar(0),xd.fromBufferAttribute(t,n),vd.fromBufferAttribute(t,i),yd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xd,r.x),a.addScaledVector(vd,r.y),a.addScaledVector(yd,r.z),a}static isFrontFacing(t,n,i,s){return si.subVectors(i,n),Vi.subVectors(t,n),si.cross(Vi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),si.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;ta.subVectors(s,i),ea.subVectors(r,i),md.subVectors(t,i);let l=ta.dot(md),c=ea.dot(md);if(l<=0&&c<=0)return n.copy(i);gd.subVectors(t,s);let u=ta.dot(gd),d=ea.dot(gd);if(u>=0&&d<=u)return n.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(ta,a);_d.subVectors(t,r);let f=ta.dot(_d),g=ea.dot(_d);if(g>=0&&f<=g)return n.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(ea,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return w0.subVectors(r,s),o=(d-u)/(d-u+(f-g)),n.copy(s).addScaledVector(w0,o);let p=1/(m+y+h);return a=y*p,o=h*p,n.copy(i).addScaledVector(ta,a).addScaledVector(ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xs=class{constructor(t=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ri.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ri.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Il.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Il.copy(i.boundingBox)),Il.applyMatrix4(t.matrixWorld),this.union(Il)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(to),Pl.subVectors(this.max,to),na.subVectors(t.a,to),ia.subVectors(t.b,to),sa.subVectors(t.c,to),us.subVectors(ia,na),ds.subVectors(sa,ia),Ys.subVectors(na,sa);let n=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Ys.z,Ys.y,us.z,0,-us.x,ds.z,0,-ds.x,Ys.z,0,-Ys.x,-us.y,us.x,0,-ds.y,ds.x,0,-Ys.y,Ys.x,0];return!Md(n,na,ia,sa,Pl)||(n=[1,0,0,0,1,0,0,0,1],!Md(n,na,ia,sa,Pl))?!1:(Ll.crossVectors(us,ds),n=[Ll.x,Ll.y,Ll.z],Md(n,na,ia,sa,Pl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,Il=new xs,na=new U,ia=new U,sa=new U,us=new U,ds=new U,Ys=new U,to=new U,Pl=new U,Ll=new U,$s=new U;function Md(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){$s.fromArray(e,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=n.dot($s),u=i.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ke=new U,Dl=new Yt,zv=0,fe=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zv++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Dl.fromBufferAttribute(this,n),Dl.applyMatrix3(t),this.setXY(n,Dl.x,Dl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)ke.fromBufferAttribute(this,n),ke.applyMatrix3(t),this.setXYZ(n,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)ke.fromBufferAttribute(this,n),ke.applyMatrix4(t),this.setXYZ(n,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)ke.fromBufferAttribute(this,n),ke.applyNormalMatrix(t),this.setXYZ(n,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)ke.fromBufferAttribute(this,n),ke.transformDirection(t),this.setXYZ(n,ke.x,ke.y,ke.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=la(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=la(n,this.array)),n}setX(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=la(n,this.array)),n}setY(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=la(n,this.array)),n}setZ(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=la(n,this.array)),n}setW(t,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=fn(n,this.array),i=fn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=fn(n,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=fn(n,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fd&&(t.usage=this.usage),t}};var fo=class extends fe{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var po=class extends fe{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Yn=class extends fe{constructor(t,n,i){super(new Float32Array(t),n,i)}},Vv=new xs,eo=new U,bd=new U,er=class{constructor(t=new U,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Vv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let n=eo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(eo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(bd)),this.expandByPoint(eo.copy(t.center).sub(bd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gv=0,qn=new Fe,Sd=new Nn,ra=new U,Fn=new xs,no=new xs,Je=new U,ze=class e extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dv(t)?po:fo)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,n,i){return qn.makeTranslation(t,n,i),this.applyMatrix4(qn),this}scale(t,n,i){return qn.makeScale(t,n,i),this.applyMatrix4(qn),this}lookAt(t){return Sd.lookAt(t),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];no.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Fn.min,no.min),Fn.expandByPoint(Je),Je.addVectors(Fn.max,no.max),Fn.expandByPoint(Je)):(Fn.expandByPoint(no.min),Fn.expandByPoint(no.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Je.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(t,c),Je.add(ra)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new U,l[x]=new U;let c=new U,u=new U,d=new U,h=new Yt,f=new Yt,g=new Yt,y=new U,m=new U;function p(x,S,q){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,q),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,q),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[x].add(y),o[S].add(y),o[q].add(y),l[x].add(m),l[S].add(m),l[q].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let x=0,S=b.length;x<S;++x){let q=b[x],R=q.start,N=q.count;for(let z=R,H=R+N;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let T=new U,M=new U,E=new U,C=new U;function A(x){E.fromBufferAttribute(s,x),C.copy(E);let S=o[x];T.copy(S),T.sub(E.multiplyScalar(E.dot(S))).normalize(),M.crossVectors(C,S);let R=M.dot(l[x])<0?-1:1;a.setXYZW(x,T.x,T.y,T.z,R)}for(let x=0,S=b.length;x<S;++x){let q=b[x],R=q.start,N=q.count;for(let z=R,H=R+N;z<H;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)s.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Je.fromBufferAttribute(t,n),Je.normalize(),t.setXYZ(n,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new fe(h,u,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hv=0,vs=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=va(),this.name="",this.type="Material",this.blending=js,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=Jl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Nt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Nt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ql&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new U,wd=new U,Fl=new U,fs=new U,Td=new U,Ul=new U,Ad=new U,mo=class{constructor(t=new U,n=new U(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Wi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,n),Wi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){wd.copy(t).add(n).multiplyScalar(.5),Fl.copy(n).sub(t).normalize(),fs.copy(this.origin).sub(wd);let r=t.distanceTo(n)*.5,a=-this.direction.dot(Fl),o=fs.dot(this.direction),l=-fs.dot(Fl),c=fs.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wd).addScaledVector(Fl,h),f}intersectSphere(t,n){Wi.subVectors(t.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,n,i,s,r){Td.subVectors(n,t),Ul.subVectors(i,t),Ad.crossVectors(Td,Ul);let a=this.direction.dot(Ad),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fs.subVectors(this.origin,t);let l=o*this.direction.dot(Ul.crossVectors(fs,Ul));if(l<0)return null;let c=o*this.direction.dot(Td.cross(fs));if(c<0||l+c>a)return null;let u=-o*fs.dot(Ad);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},go=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},T0=new Fe,Zs=new mo,Nl=new er,A0=new U,Ol=new U,Bl=new U,kl=new U,Ed=new U,zl=new U,E0=new U,Vl=new U,ln=class extends Nn{constructor(t=new ze,n=new go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){zl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Ed.fromBufferAttribute(d,t),a?zl.addScaledVector(Ed,u):zl.addScaledVector(Ed.sub(n),u))}n.add(zl)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(Nl.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Nl,A0)===null||Zs.origin.distanceToSquared(A0)>(t.far-t.near)**2))&&(T0.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(T0),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Zs)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,E=T;M<E;M+=3){let C=o.getX(M),A=o.getX(M+1),x=o.getX(M+2);s=Gl(this,p,t,i,c,u,d,C,A,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Gl(this,a,t,i,c,u,d,b,T,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,E=T;M<E;M+=3){let C=M,A=M+1,x=M+2;s=Gl(this,p,t,i,c,u,d,C,A,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,T=m+1,M=m+2;s=Gl(this,a,t,i,c,u,d,b,T,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function Wv(e,t,n,i,s,r,a,o){let l;if(t.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;Vl.copy(o),Vl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Vl);return c<n.near||c>n.far?null:{distance:c,point:Vl.clone(),object:e}}function Gl(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,Ol),e.getVertexPosition(l,Bl),e.getVertexPosition(c,kl);let u=Wv(e,t,n,i,Ol,Bl,kl,E0);if(u){let d=new U;ms.getBarycoord(E0,Ol,Bl,kl,d),s&&(u.uv=ms.getInterpolatedAttribute(s,o,l,c,d,new Yt)),r&&(u.uv1=ms.getInterpolatedAttribute(r,o,l,c,d,new Yt)),a&&(u.normal=ms.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};ms.getNormal(Ol,Bl,kl,h.normal),u.face=h,u.barycoord=d}return u}var uc=class extends yn{constructor(t=null,n=1,i=1,s,r,a,o,l,c=Ue,u=Ue,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cd=new U,Xv=new U,qv=new Gt,bi=class{constructor(t=new U(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Cd.subVectors(i,n).cross(Xv.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Cd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||qv.getNormalMatrix(t),s=this.coplanarPoint(Cd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new er,Yv=new Yt(.5,.5),Hl=new U,_o=class{constructor(t=new bi,n=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ai,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,p-g,E-b).normalize(),s[1].setComponents(c+a,f+u,p+g,E+b).normalize(),s[2].setComponents(c+o,f+d,p+y,E+T).normalize(),s[3].setComponents(c-o,f-d,p-y,E-T).normalize(),i)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,f-h,p-m,E-M).normalize();else if(s[4].setComponents(c-l,f-h,p-m,E-M).normalize(),n===ai)s[5].setComponents(c+l,f+h,p+m,E+M).normalize();else if(n===oo)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let n=Yv.distanceTo(t.center);return Qs.radius=.7071067811865476+n,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Hl.x=s.normal.x>0?t.max.x:t.min.x,Hl.y=s.normal.y>0?t.max.y:t.min.y,Hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dc=class extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},C0=new Fe,Ud=new mo,Wl=new er,Xl=new U,On=class extends Nn{constructor(t=new ze,n=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;C0.copy(s).invert(),Ud.copy(t.ray).applyMatrix4(C0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,y=f;g<y;g++){let m=c.getX(g);Xl.fromBufferAttribute(d,m),R0(Xl,m,l,s,t,n,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,y=f;g<y;g++)Xl.fromBufferAttribute(d,g),R0(Xl,g,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function R0(e,t,n,i,s,r,a){let o=Ud.distanceSqToPoint(e);if(o<n){let l=new U;Ud.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xo=class extends yn{constructor(t=[],n=ws,i,s,r,a,o,l,c,u){super(t,n,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ys=class extends yn{constructor(t,n,i=li,s,r,a,o=Ue,l=Ue,c,u=wi,d=1){if(u!==wi&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new da(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},fc=class extends ys{constructor(t,n=li,i=ws,s,r,a=Ue,o=Ue,l,c=wi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,n,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vo=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pa=class e extends ze{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,n,t,a,r,0),g("z","y","x",1,-1,i,n,-t,a,r,1),g("x","z","y",1,1,t,i,n,s,a,2),g("x","z","y",1,-1,t,i,-n,s,a,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yn(c,3)),this.setAttribute("normal",new Yn(u,3)),this.setAttribute("uv",new Yn(d,2));function g(y,m,p,b,T,M,E,C,A,x,S){let q=M/A,R=E/x,N=M/2,z=E/2,H=C/2,G=A+1,V=x+1,B=0,it=0,j=new U;for(let ft=0;ft<V;ft++){let mt=ft*R-z;for(let pt=0;pt<G;pt++){let Ot=pt*q-N;j[y]=Ot*b,j[m]=mt*T,j[p]=H,c.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[p]=C>0?1:-1,u.push(j.x,j.y,j.z),d.push(pt/A),d.push(1-ft/x),B+=1}}for(let ft=0;ft<x;ft++)for(let mt=0;mt<A;mt++){let pt=h+mt+G*ft,Ot=h+mt+G*(ft+1),le=h+(mt+1)+G*(ft+1),re=h+(mt+1)+G*ft;l.push(pt,Ot,re),l.push(Ot,le,re),it+=6}o.addGroup(f,it,S),f+=it,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zi=class e extends ze{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=n/l,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let b=p*h-a;for(let T=0;T<c;T++){let M=T*d-r;g.push(M,-b,0),y.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let T=b+c*p,M=b+c*(p+1),E=b+1+c*(p+1),C=b+1+c*p;f.push(T,M,C),f.push(M,E,C)}this.setIndex(f),this.setAttribute("position",new Yn(g,3)),this.setAttribute("normal",new Yn(y,3)),this.setAttribute("uv",new Yn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function ar(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=ar(e[n]);for(let s in i)t[s]=i[s]}return t}function $v(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function rf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var g1={clone:ar,merge:cn},Zv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zv,this.fragmentShader=Qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=$v(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},pc=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mc=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ql(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var Ms=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break e}a=n.length;break n}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends Ms{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pd:r=t,o=2*n-i;break;case Ld:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pd:a=t,l=2*i-n;break;case Ld:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-n)/(s-n),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,b=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,T=(-1-f)*m+(1.5+f)*y+.5*g,M=f*m-f*y;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+b*a[c+E]+T*a[l+E]+M*a[d+E];return r}},xc=class extends Ms{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},vc=class extends Ms{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yc=class extends Ms{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let y=(i-n)/(s-n),m=1-y;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*y;return r}let f=o*2,g=t-1;for(let y=0;y!==o;++y){let m=a[c+y],p=a[l+y],b=g*f+y*2,T=h[b],M=h[b+1],E=t*f+y*2,C=d[E],A=d[E+1],x=(i-n)/(s-n),S,q,R,N,z;for(let H=0;H<8;H++){S=x*x,q=S*x,R=1-x,N=R*R,z=N*R;let V=z*n+3*N*x*T+3*R*S*C+q*s-i;if(Math.abs(V)<1e-10)break;let B=3*N*(T-n)+6*R*x*(C-T)+3*S*(s-C);if(Math.abs(B)<1e-10)break;x=x-V/B,x=Math.max(0,Math.min(1,x))}r[y]=z*m+3*N*x*M+3*R*S*A+q*p}return r}},Bn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ql(n,this.TimeBufferType),this.values=ql(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ql(t.times,Array),values:ql(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.settings=this.settings),n}setInterpolation(t){let n;switch(t){case ro:n=this.InterpolantFactoryMethodDiscrete;break;case oc:n=this.InterpolantFactoryMethodLinear;break;case Zl:n=this.InterpolantFactoryMethodSmooth;break;case Rd:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Nt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return Rd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let y=n[d+g];if(y!==n[h+g]||y!==n[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)n[h+f]=n[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=oc;var bs=class extends Bn{constructor(t,n,i){super(t,n,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ro;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Bn{constructor(t,n,i,s){super(t,n,i,s)}};Mc.prototype.ValueTypeName="color";var bc=class extends Bn{constructor(t,n,i,s){super(t,n,i,s)}};bc.prototype.ValueTypeName="number";var Sc=class extends Ms{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},yo=class extends Bn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Bn{constructor(t,n,i){super(t,n,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ro;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Bn{constructor(t,n,i,s){super(t,n,i,s)}};wc.prototype.ValueTypeName="vector";var Tc=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_1=new Tc,Ac=class{constructor(t){this.manager=t!==void 0?t:_1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yl=new U,$l=new Ti,Mi=new U,nr=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yl,$l,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,$l,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorld.decompose(Yl,$l,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,$l,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new U,I0=new Yt,P0=new Yt,on=class extends nr{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ua*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,n){return this.getViewBounds(t,I0,P0),n.subVectors(P0,I0)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(io*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Mo=class extends nr{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var bo=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var aa=-90,oa=1,Ec=class extends Nn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(aa,oa,t,n);s.layers=this.layers,this.add(s);let r=new on(aa,oa,t,n);r.layers=this.layers,this.add(r);let a=new on(aa,oa,t,n);a.layers=this.layers,this.add(a);let o=new on(aa,oa,t,n);o.layers=this.layers,this.add(o);let l=new on(aa,oa,t,n);l.layers=this.layers,this.add(l);let c=new on(aa,oa,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Cc=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var af="\\[\\]\\.:\\/",Jv=new RegExp("["+af+"]","g"),of="[^"+af+"]",jv="[^"+af.replace("\\.","")+"]",Kv=/((?:WC+[\/:])*)/.source.replace("WC",of),ty=/(WCOD+)?/.source.replace("WCOD",jv),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),iy=new RegExp("^"+Kv+ty+ey+ny+"$"),sy=["material","materials","bones","map"],Nd=class{constructor(t,n,i){let s=i||_e.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},_e=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jv,"")}static parseTrackName(t){let n=iy.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=n.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Nd;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hT=new Float32Array(1);function lf(e,t,n,i){let s=ry(i);switch(n){case Kd:return e*t;case ef:return e*t/s.components*s.byteLength;case Uc:return e*t/s.components*s.byteLength;case sr:return e*t*2/s.components*s.byteLength;case Nc:return e*t*2/s.components*s.byteLength;case tf:return e*t*3/s.components*s.byteLength;case Qn:return e*t*4/s.components*s.byteLength;case Oc:return e*t*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Co:case Ro:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kc:case Vc:return Math.max(e,16)*Math.max(t,8)/4;case Bc:case zc:return Math.max(e,8)*Math.max(t,8)/2;case Gc:case Hc:case Xc:case qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Wc:case Yc:case $c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case th:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case eh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case nh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ih:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ah:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ch:case hh:case uh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dh:case fh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ph:case mh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ry(e){switch(e){case kn:case Zd:return{byteLength:1,components:1};case ga:case Qd:case Zn:return{byteLength:2,components:1};case Dc:case Fc:return{byteLength:2,components:4};case li:case Lc:case ci:return{byteLength:4,components:1};case Jd:case jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function z1(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function oy(e){let t=new WeakMap;function n(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];e.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,py=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,my=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,My=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,by=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ly=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,By="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ky=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,t2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,e2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,a2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,o2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,w2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,O2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,X2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,q2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Y2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,J2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,e3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,a3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,p3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,m3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,g3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,b3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,A3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,C3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,L3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,N3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:ly,alphahash_pars_fragment:cy,alphamap_fragment:hy,alphamap_pars_fragment:uy,alphatest_fragment:dy,alphatest_pars_fragment:fy,aomap_fragment:py,aomap_pars_fragment:my,batching_pars_vertex:gy,batching_vertex:_y,begin_vertex:xy,beginnormal_vertex:vy,bsdfs:yy,iridescence_fragment:My,bumpmap_pars_fragment:by,clipping_planes_fragment:Sy,clipping_planes_pars_fragment:wy,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ay,color_fragment:Ey,color_pars_fragment:Cy,color_pars_vertex:Ry,color_vertex:Iy,common:Py,cube_uv_reflection_fragment:Ly,defaultnormal_vertex:Dy,displacementmap_pars_vertex:Fy,displacementmap_vertex:Uy,emissivemap_fragment:Ny,emissivemap_pars_fragment:Oy,colorspace_fragment:By,colorspace_pars_fragment:ky,envmap_fragment:zy,envmap_common_pars_fragment:Vy,envmap_pars_fragment:Gy,envmap_pars_vertex:Hy,envmap_physical_pars_fragment:t2,envmap_vertex:Wy,fog_vertex:Xy,fog_pars_vertex:qy,fog_fragment:Yy,fog_pars_fragment:$y,gradientmap_pars_fragment:Zy,lightmap_pars_fragment:Qy,lights_lambert_fragment:Jy,lights_lambert_pars_fragment:jy,lights_pars_begin:Ky,lights_toon_fragment:e2,lights_toon_pars_fragment:n2,lights_phong_fragment:i2,lights_phong_pars_fragment:s2,lights_physical_fragment:r2,lights_physical_pars_fragment:a2,lights_fragment_begin:o2,lights_fragment_maps:l2,lights_fragment_end:c2,logdepthbuf_fragment:h2,logdepthbuf_pars_fragment:u2,logdepthbuf_pars_vertex:d2,logdepthbuf_vertex:f2,map_fragment:p2,map_pars_fragment:m2,map_particle_fragment:g2,map_particle_pars_fragment:_2,metalnessmap_fragment:x2,metalnessmap_pars_fragment:v2,morphinstance_vertex:y2,morphcolor_vertex:M2,morphnormal_vertex:b2,morphtarget_pars_vertex:S2,morphtarget_vertex:w2,normal_fragment_begin:T2,normal_fragment_maps:A2,normal_pars_fragment:E2,normal_pars_vertex:C2,normal_vertex:R2,normalmap_pars_fragment:I2,clearcoat_normal_fragment_begin:P2,clearcoat_normal_fragment_maps:L2,clearcoat_pars_fragment:D2,iridescence_pars_fragment:F2,opaque_fragment:U2,packing:N2,premultiplied_alpha_fragment:O2,project_vertex:B2,dithering_fragment:k2,dithering_pars_fragment:z2,roughnessmap_fragment:V2,roughnessmap_pars_fragment:G2,shadowmap_pars_fragment:H2,shadowmap_pars_vertex:W2,shadowmap_vertex:X2,shadowmask_pars_fragment:q2,skinbase_vertex:Y2,skinning_pars_vertex:$2,skinning_vertex:Z2,skinnormal_vertex:Q2,specularmap_fragment:J2,specularmap_pars_fragment:j2,tonemapping_fragment:K2,tonemapping_pars_fragment:t3,transmission_fragment:e3,transmission_pars_fragment:n3,uv_pars_fragment:i3,uv_pars_vertex:s3,uv_vertex:r3,worldpos_vertex:a3,background_vert:o3,background_frag:l3,backgroundCube_vert:c3,backgroundCube_frag:h3,cube_vert:u3,cube_frag:d3,depth_vert:f3,depth_frag:p3,distance_vert:m3,distance_frag:g3,equirect_vert:_3,equirect_frag:x3,linedashed_vert:v3,linedashed_frag:y3,meshbasic_vert:M3,meshbasic_frag:b3,meshlambert_vert:S3,meshlambert_frag:w3,meshmatcap_vert:T3,meshmatcap_frag:A3,meshnormal_vert:E3,meshnormal_frag:C3,meshphong_vert:R3,meshphong_frag:I3,meshphysical_vert:P3,meshphysical_frag:L3,meshtoon_vert:D3,meshtoon_frag:F3,points_vert:U3,points_frag:N3,shadow_vert:O3,shadow_frag:B3,sprite_vert:k3,sprite_frag:z3},ct={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Ri={basic:{uniforms:cn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:cn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:cn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:cn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:cn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:cn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:cn([ct.points,ct.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:cn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:cn([ct.common,ct.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:cn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:cn([ct.sprite,ct.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:cn([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:cn([ct.lights,ct.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Ri.physical={uniforms:cn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var xh={r:0,b:0,g:0},or=new Ai,V3=new Fe;function G3(e,t,n,i,s,r){let a=new ie(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let M=b.backgroundBlurriness>0;T=t.get(T,M)}return T}function g(b){let T=!1,M=f(b);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(b,T){let M=f(T);M&&(M.isCubeTexture||M.mapping===wo)?(c===void 0&&(c=new ln(new pa(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:ar(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),or.copy(T.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V3.makeRotationFromEuler(or)),c.material.toneMapped=Qt.getTransfer(M.colorSpace)!==ae,(u!==M||d!==M.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=e.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ln(new Zi(2,2),new xe({name:"BackgroundMaterial",uniforms:ar(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,T){b.getRGB(xh,rf(e)),n.buffers.color.setClear(xh.r,xh.g,xh.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:y,dispose:p}}function H3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(R,N,z,H,G){let V=!1,B=d(R,H,z,N);r!==B&&(r=B,c(r.object)),V=f(R,H,z,G),V&&g(R,H,z,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(R,N,z,H),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(R){return e.bindVertexArray(R)}function u(R){return e.deleteVertexArray(R)}function d(R,N,z,H){let G=H.wireframe===!0,V=i[N.id];V===void 0&&(V={},i[N.id]=V);let B=R.isInstancedMesh===!0?R.id:0,it=V[B];it===void 0&&(it={},V[B]=it);let j=it[z.id];j===void 0&&(j={},it[z.id]=j);let ft=j[G];return ft===void 0&&(ft=h(l()),j[G]=ft),ft}function h(R){let N=[],z=[],H=[];for(let G=0;G<n;G++)N[G]=0,z[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:H,object:R,attributes:{},index:null}}function f(R,N,z,H){let G=r.attributes,V=N.attributes,B=0,it=z.getAttributes();for(let j in it)if(it[j].location>=0){let mt=G[j],pt=V[j];if(pt===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(pt=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(pt=R.instanceColor)),mt===void 0||mt.attribute!==pt||pt&&mt.data!==pt.data)return!0;B++}return r.attributesNum!==B||r.index!==H}function g(R,N,z,H){let G={},V=N.attributes,B=0,it=z.getAttributes();for(let j in it)if(it[j].location>=0){let mt=V[j];mt===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(mt=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(mt=R.instanceColor));let pt={};pt.attribute=mt,mt&&mt.data&&(pt.data=mt.data),G[j]=pt,B++}r.attributes=G,r.attributesNum=B,r.index=H}function y(){let R=r.newAttributes;for(let N=0,z=R.length;N<z;N++)R[N]=0}function m(R){p(R,0)}function p(R,N){let z=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;z[R]=1,H[R]===0&&(e.enableVertexAttribArray(R),H[R]=1),G[R]!==N&&(e.vertexAttribDivisor(R,N),G[R]=N)}function b(){let R=r.newAttributes,N=r.enabledAttributes;for(let z=0,H=N.length;z<H;z++)N[z]!==R[z]&&(e.disableVertexAttribArray(z),N[z]=0)}function T(R,N,z,H,G,V,B){B===!0?e.vertexAttribIPointer(R,N,z,G,V):e.vertexAttribPointer(R,N,z,H,G,V)}function M(R,N,z,H){y();let G=H.attributes,V=z.getAttributes(),B=N.defaultAttributeValues;for(let it in V){let j=V[it];if(j.location>=0){let ft=G[it];if(ft===void 0&&(it==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),it==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor)),ft!==void 0){let mt=ft.normalized,pt=ft.itemSize,Ot=t.get(ft);if(Ot===void 0)continue;let le=Ot.buffer,re=Ot.type,Q=Ot.bytesPerElement,rt=re===e.INT||re===e.UNSIGNED_INT||ft.gpuType===Lc;if(ft.isInterleavedBufferAttribute){let at=ft.data,Bt=at.stride,Ct=ft.offset;if(at.isInstancedInterleavedBuffer){for(let Ft=0;Ft<j.locationSize;Ft++)p(j.location+Ft,at.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<j.locationSize;Ft++)m(j.location+Ft);e.bindBuffer(e.ARRAY_BUFFER,le);for(let Ft=0;Ft<j.locationSize;Ft++)T(j.location+Ft,pt/j.locationSize,re,mt,Bt*Q,(Ct+pt/j.locationSize*Ft)*Q,rt)}else{if(ft.isInstancedBufferAttribute){for(let at=0;at<j.locationSize;at++)p(j.location+at,ft.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let at=0;at<j.locationSize;at++)m(j.location+at);e.bindBuffer(e.ARRAY_BUFFER,le);for(let at=0;at<j.locationSize;at++)T(j.location+at,pt/j.locationSize,re,mt,pt*Q,pt/j.locationSize*at*Q,rt)}}else if(B!==void 0){let mt=B[it];if(mt!==void 0)switch(mt.length){case 2:e.vertexAttrib2fv(j.location,mt);break;case 3:e.vertexAttrib3fv(j.location,mt);break;case 4:e.vertexAttrib4fv(j.location,mt);break;default:e.vertexAttrib1fv(j.location,mt)}}}}b()}function E(){S();for(let R in i){let N=i[R];for(let z in N){let H=N[z];for(let G in H){let V=H[G];for(let B in V)u(V[B].object),delete V[B];delete H[G]}}delete i[R]}}function C(R){if(i[R.id]===void 0)return;let N=i[R.id];for(let z in N){let H=N[z];for(let G in H){let V=H[G];for(let B in V)u(V[B].object),delete V[B];delete H[G]}}delete i[R.id]}function A(R){for(let N in i){let z=i[N];for(let H in z){let G=z[H];if(G[R.id]===void 0)continue;let V=G[R.id];for(let B in V)u(V[B].object),delete V[B];delete G[R.id]}}}function x(R){for(let N in i){let z=i[N],H=R.isInstancedMesh===!0?R.id:0,G=z[H];if(G!==void 0){for(let V in G){let B=G[V];for(let it in B)u(B[it].object),delete B[it];delete G[V]}delete z[H],Object.keys(z).length===0&&delete i[N]}}}function S(){q(),a=!0,r!==s&&(r=s,c(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:q,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function W3(e,t,n){let i;function s(c){i=c}function r(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,d){d!==0&&(e.drawArraysInstanced(i,c,u,d),n.update(u,i,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];n.update(f,i,1)}function l(c,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*h[y];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function X3(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Qn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let x=A===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ci&&!x)}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:C}}function q3(e){let t=this,n=null,i=0,s=!1,r=!1,a=new bi,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=e.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let b=r?0:i,T=b*4,M=p.clippingState||null;l.value=M,M=u(g,h,T,f);for(let E=0;E!==T;++E)M[E]=n[E];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=f;T!==y;++T,M+=4)a.copy(d[T]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Es=4,x1=[.125,.215,.35,.446,.526,.582],cr=20,Y3=256,Io=new Mo,v1=new ie,cf=null,hf=0,uf=0,df=!1,$3=new U,yh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=$3}=r;cf=this._renderer.getRenderTarget(),hf=this._renderer.getActiveCubeFace(),uf=this._renderer.getActiveMipmapLevel(),df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(cf,hf,uf),this._renderer.xr.enabled=df,t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ws||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cf=this._renderer.getRenderTarget(),hf=this._renderer.getActiveCubeFace(),uf=this._renderer.getActiveMipmapLevel(),df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Zn,format:Qn,colorSpace:tr,depthBuffer:!1},s=y1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y1(t,n,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Z3(r)),this._blurMaterial=J3(r,t,n),this._ggxMaterial=Q3(r,t,n)}return s}_compileMaterial(t){let n=new ln(new ze,t);this._renderer.compile(n,Io)}_sceneToCubeUV(t,n,i,s,r){let l=new on(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(v1),d.toneMapping=oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ln(new pa,new go({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,b=t.background;b?b.isColor&&(m.color.copy(b),t.background=null,p=!0):(m.color.copy(v1),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let E=this._cubeSize;ya(s,M*E,T>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(y,l),d.render(t,l)}d.toneMapping=f,d.autoClear=h,t.background=b}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===ws||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=b1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=M1());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ya(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Io)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);n.autoClear=i}_applyGGXFilter(t,n,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),u=n/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,f=d*h,{_lodMax:g}=this,y=this._sizeLods[i],m=3*y*(i>g-Es?i-g+Es:0),p=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-n,ya(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,Io),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,ya(t,m,p,3*y,2*y),s.setRenderTarget(t),s.render(o,Io)}_blur(t,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ut("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cr-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):cr;m>cr&&Nt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let p=[],b=0;for(let A=0;A<cr;++A){let x=A/y,S=Math.exp(-x*x/2);p.push(S),A===0?b+=S:A<m&&(b+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:T}=this;h.dTheta.value=g,h.mipInt.value=T-i;let M=this._sizeLods[s],E=3*M*(s>T-Es?s-T+Es:0),C=4*(this._cubeSize-M);ya(n,E,C,3*M,2*M),l.setRenderTarget(n),l.render(d,Io)}};function Z3(e){let t=[],n=[],i=[],s=e,r=e-Es+1+x1.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>e-Es?l=x1[a-e+Es-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*f),T=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let C=0;C<f;C++){let A=C%3*2/3-1,x=C>2?0:-1,S=[A,x,0,A+2/3,x,0,A+2/3,x+1,0,A,x,0,A+2/3,x+1,0,A,x+1,0];b.set(S,y*g*C),T.set(h,m*g*C);let q=[C,C,C,C,C,C];M.set(q,p*g*C)}let E=new ze;E.setAttribute("position",new fe(b,y)),E.setAttribute("uv",new fe(T,m)),E.setAttribute("faceIndex",new fe(M,p)),i.push(new ln(E,null)),s>Es&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function y1(e,t,n){let i=new pn(e,t,n);return i.texture.mapping=wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ya(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Q3(e,t,n){return new xe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Y3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Sh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function J3(e,t,n){let i=new Float32Array(cr),s=new U(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function M1(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function b1(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Sh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Mh=class extends pn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pa(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:$n});r.uniforms.tEquirect.value=n;let a=new ln(s,r),o=n.minFilter;return n.minFilter===Ts&&(n.minFilter=en),new Ec(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}};function j3(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Rc||f===Ic)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new Mh(g.height);return y.fromEquirectangularTexture(e,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===Rc||f===Ic,y=f===ws||f===ir;if(g||y){let m=n.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new yh(e)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return g&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new yh(e)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Rc?h.mapping=ws:f===Ic&&(h.mapping=ir),h}function l(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=n.get(f);g!==void 0&&(n.delete(f),g.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function K3(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&co("WebGLRenderer: "+i+" extension not supported."),s}}}function tM(e,t,n,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,n.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)t.update(h[f],e.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,y=0;if(g===void 0)return;if(f!==null){let b=f.array;y=f.version;for(let T=0,M=b.length;T<M;T+=3){let E=b[T+0],C=b[T+1],A=b[T+2];h.push(E,C,C,A,A,E)}}else{let b=g.array;y=g.version;for(let T=0,M=b.length/3-1;T<M;T+=3){let E=T+0,C=T+1,A=T+2;h.push(E,C,C,A,A,E)}}let m=new(g.count>=65535?po:fo)(h,1);m.version=y;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function eM(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){e.drawElements(i,f,r,h*a),n.update(f,i,1)}function c(h,f,g){g!==0&&(e.drawElementsInstanced(i,f,r,h*a,g),n.update(f,i,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];n.update(m,i,1)}function d(h,f,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,y,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*y[b];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function nM(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function iM(e,t,n){let i=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let M=o.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let C=new Float32Array(M*E*4*d),A=new ho(C,M,E,d);A.type=ci,A.needsUpdate=!0;let x=T*4;for(let q=0;q<d;q++){let R=m[q],N=p[q],z=b[q],H=M*E*4*q;for(let G=0;G<R.count;G++){let V=G*x;f===!0&&(s.fromBufferAttribute(R,G),C[H+V+0]=s.x,C[H+V+1]=s.y,C[H+V+2]=s.z,C[H+V+3]=0),g===!0&&(s.fromBufferAttribute(N,G),C[H+V+4]=s.x,C[H+V+5]=s.y,C[H+V+6]=s.z,C[H+V+7]=0),y===!0&&(s.fromBufferAttribute(z,G),C[H+V+8]=s.x,C[H+V+9]=s.y,C[H+V+10]=s.z,C[H+V+11]=z.itemSize===4?s.w:1)}}h={count:d,texture:A,size:new Yt(M,E)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function sM(e,t,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}var rM={[Vd]:"LINEAR_TONE_MAPPING",[Gd]:"REINHARD_TONE_MAPPING",[Hd]:"CINEON_TONE_MAPPING",[Wd]:"ACES_FILMIC_TONE_MAPPING",[qd]:"AGX_TONE_MAPPING",[Yd]:"NEUTRAL_TONE_MAPPING",[Xd]:"CUSTOM_TONE_MAPPING"};function aM(e,t,n,i,s){let r=new pn(t,n,{type:e,depthBuffer:i,stencilBuffer:s}),a=new pn(t,n,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),o=new ze;o.setAttribute("position",new Yn([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Yn([0,2,0,0,2,0],2));let l=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new ln(o,l),u=new Mo(-1,1,1,-1,0,1),d=null,h=null,f=!1,g,y=null,m=[],p=!1;this.setSize=function(b,T){r.setSize(b,T),a.setSize(b,T);for(let M=0;M<m.length;M++){let E=m[M];E.setSize&&E.setSize(b,T)}},this.setEffects=function(b){m=b,p=m.length>0&&m[0].isRenderPass===!0;let T=r.width,M=r.height;for(let E=0;E<m.length;E++){let C=m[E];C.setSize&&C.setSize(T,M)}},this.begin=function(b,T){if(f||b.toneMapping===oi&&m.length===0)return!1;if(y=T,T!==null){let M=T.width,E=T.height;(r.width!==M||r.height!==E)&&this.setSize(M,E)}return p===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=oi,!0},this.hasRenderPass=function(){return p},this.end=function(b,T){b.toneMapping=g,f=!0;let M=r,E=a;for(let C=0;C<m.length;C++){let A=m[C];if(A.enabled!==!1&&(A.render(b,E,M,T),A.needsSwap!==!1)){let x=M;M=E,E=x}}if(d!==b.outputColorSpace||h!==b.toneMapping){d=b.outputColorSpace,h=b.toneMapping,l.defines={},Qt.getTransfer(d)===ae&&(l.defines.SRGB_TRANSFER="");let C=rM[h];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(y),b.render(c,u),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var V1=new yn,mf=new ys(1,1),G1=new ho,H1=new hc,W1=new xo,S1=[],w1=[],T1=new Float32Array(16),A1=new Float32Array(9),E1=new Float32Array(4);function ba(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=S1[s];if(r===void 0&&(r=new Float32Array(s),S1[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Xe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function qe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function wh(e,t){let n=w1[t];n===void 0&&(n=new Int32Array(t),w1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function oM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xe(n,t))return;e.uniform2fv(this.addr,t),qe(n,t)}}function cM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Xe(n,t))return;e.uniform3fv(this.addr,t),qe(n,t)}}function hM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xe(n,t))return;e.uniform4fv(this.addr,t),qe(n,t)}}function uM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Xe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),qe(n,t)}else{if(Xe(n,i))return;E1.set(i),e.uniformMatrix2fv(this.addr,!1,E1),qe(n,i)}}function dM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Xe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),qe(n,t)}else{if(Xe(n,i))return;A1.set(i),e.uniformMatrix3fv(this.addr,!1,A1),qe(n,i)}}function fM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Xe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),qe(n,t)}else{if(Xe(n,i))return;T1.set(i),e.uniformMatrix4fv(this.addr,!1,T1),qe(n,i)}}function pM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xe(n,t))return;e.uniform2iv(this.addr,t),qe(n,t)}}function gM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xe(n,t))return;e.uniform3iv(this.addr,t),qe(n,t)}}function _M(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xe(n,t))return;e.uniform4iv(this.addr,t),qe(n,t)}}function xM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Xe(n,t))return;e.uniform2uiv(this.addr,t),qe(n,t)}}function yM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Xe(n,t))return;e.uniform3uiv(this.addr,t),qe(n,t)}}function MM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Xe(n,t))return;e.uniform4uiv(this.addr,t),qe(n,t)}}function bM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(mf.compareFunction=n.isReversedDepthBuffer()?_h:gh,r=mf):r=V1,n.setTexture2D(t||r,s)}function SM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||H1,s)}function wM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||W1,s)}function TM(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||G1,s)}function AM(e){switch(e){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return uM;case 35675:return dM;case 35676:return fM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return _M;case 5125:return xM;case 36294:return vM;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return TM}}function EM(e,t){e.uniform1fv(this.addr,t)}function CM(e,t){let n=ba(t,this.size,2);e.uniform2fv(this.addr,n)}function RM(e,t){let n=ba(t,this.size,3);e.uniform3fv(this.addr,n)}function IM(e,t){let n=ba(t,this.size,4);e.uniform4fv(this.addr,n)}function PM(e,t){let n=ba(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function LM(e,t){let n=ba(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function DM(e,t){let n=ba(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function FM(e,t){e.uniform1iv(this.addr,t)}function UM(e,t){e.uniform2iv(this.addr,t)}function NM(e,t){e.uniform3iv(this.addr,t)}function OM(e,t){e.uniform4iv(this.addr,t)}function BM(e,t){e.uniform1uiv(this.addr,t)}function kM(e,t){e.uniform2uiv(this.addr,t)}function zM(e,t){e.uniform3uiv(this.addr,t)}function VM(e,t){e.uniform4uiv(this.addr,t)}function GM(e,t,n){let i=this.cache,s=t.length,r=wh(n,s);Xe(i,r)||(e.uniform1iv(this.addr,r),qe(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=mf:a=V1;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function HM(e,t,n){let i=this.cache,s=t.length,r=wh(n,s);Xe(i,r)||(e.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||H1,r[a])}function WM(e,t,n){let i=this.cache,s=t.length,r=wh(n,s);Xe(i,r)||(e.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)n.setTextureCube(t[a]||W1,r[a])}function XM(e,t,n){let i=this.cache,s=t.length,r=wh(n,s);Xe(i,r)||(e.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||G1,r[a])}function qM(e){switch(e){case 5126:return EM;case 35664:return CM;case 35665:return RM;case 35666:return IM;case 35674:return PM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return FM;case 35667:case 35671:return UM;case 35668:case 35672:return NM;case 35669:case 35673:return OM;case 5125:return BM;case 36294:return kM;case 36295:return zM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}var gf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=AM(n.type)}},_f=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=qM(n.type)}},xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},ff=/(\w+)(\])?(\[|\.)?/g;function C1(e,t){e.seq.push(t),e.map[t.id]=t}function YM(e,t,n){let i=e.name,s=i.length;for(ff.lastIndex=0;;){let r=ff.exec(i),a=ff.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){C1(n,c===void 0?new gf(o,e,t):new _f(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new xf(o),C1(n,d)),n=d}}}var Ma=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);YM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function R1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var $M=37297,ZM=0;function QM(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var I1=new Gt;function JM(e){Qt._getMatrix(I1,Qt.workingColorSpace,e);let t=`mat3( ${I1.elements.map(n=>n.toFixed(4))} )`;switch(Qt.getTransfer(e)){case ao:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function P1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+QM(e.getShaderSource(t),o)}else return r}function jM(e,t){let n=JM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var KM={[Vd]:"Linear",[Gd]:"Reinhard",[Hd]:"Cineon",[Wd]:"ACESFilmic",[qd]:"AgX",[Yd]:"Neutral",[Xd]:"Custom"};function tb(e,t){let n=KM[t];return n===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vh=new U;function eb(){Qt.getLuminanceCoefficients(vh);let e=vh.x.toFixed(4),t=vh.y.toFixed(4),n=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function ib(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function sb(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Lo(e){return e!==""}function L1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function D1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(e){return e.replace(rb,ob)}var ab=new Map;function ob(e,t){let n=Ht[t];if(n===void 0){let i=ab.get(t);if(i!==void 0)n=Ht[i],Nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vf(n)}var lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F1(e){return e.replace(lb,cb)}function cb(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hb={[So]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function ub(e){return hb[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var db={[ws]:"ENVMAP_TYPE_CUBE",[ir]:"ENVMAP_TYPE_CUBE",[wo]:"ENVMAP_TYPE_CUBE_UV"};function fb(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":db[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var pb={[ir]:"ENVMAP_MODE_REFRACTION"};function mb(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":pb[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gb={[zd]:"ENVMAP_BLENDING_MULTIPLY",[K0]:"ENVMAP_BLENDING_MIX",[t1]:"ENVMAP_BLENDING_ADD"};function _b(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":gb[e.combine]||"ENVMAP_BLENDING_NONE"}function xb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function vb(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=ub(n),c=fb(n),u=mb(n),d=_b(n),h=xb(n),f=nb(n),g=ib(r),y=s.createProgram(),m,p,b=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(m=[U1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[U1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==oi?"#define TONE_MAPPING":"",n.toneMapping!==oi?Ht.tonemapping_pars_fragment:"",n.toneMapping!==oi?tb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,jM("linearToOutputTexel",n.outputColorSpace),eb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Lo).join(`
`)),a=vf(a),a=L1(a,n),a=D1(a,n),o=vf(o),o=L1(o,n),o=D1(o,n),a=F1(a),o=F1(o),n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=b+m+a,M=b+p+o,E=R1(s,s.VERTEX_SHADER,T),C=R1(s,s.FRAGMENT_SHADER,M);s.attachShader(y,E),s.attachShader(y,C),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(R){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",z=s.getShaderInfoLog(E)||"",H=s.getShaderInfoLog(C)||"",G=N.trim(),V=z.trim(),B=H.trim(),it=!0,j=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(it=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,y,E,C);else{let ft=P1(s,E,"vertex"),mt=P1(s,C,"fragment");Ut("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+ft+`
`+mt)}else G!==""?Nt("WebGLProgram: Program Info Log:",G):(V===""||B==="")&&(j=!1);j&&(R.diagnostics={runnable:it,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(E),s.deleteShader(C),x=new Ma(s,y),S=sb(s,y)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let q=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(y,$M)),q},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ZM++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=C,this}var yb=0,yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Mf(t),n.set(t,i)),i}},Mf=class{constructor(t){this.id=yb++,this.code=t,this.usedTimes=0}};function Mb(e,t,n,i,s,r){let a=new uo,o=new yf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,S,q,R,N){let z=R.fog,H=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||G,V),it=B&&B.mapping===wo?B.image.height:null,j=f[x.type];x.precision!==null&&(h=i.getMaxPrecision(x.precision),h!==x.precision&&Nt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,mt=ft!==void 0?ft.length:0,pt=0;H.morphAttributes.position!==void 0&&(pt=1),H.morphAttributes.normal!==void 0&&(pt=2),H.morphAttributes.color!==void 0&&(pt=3);let Ot,le,re,Q;if(j){let oe=Ri[j];Ot=oe.vertexShader,le=oe.fragmentShader}else Ot=x.vertexShader,le=x.fragmentShader,o.update(x),re=o.getVertexShaderID(x),Q=o.getFragmentShaderID(x);let rt=e.getRenderTarget(),at=e.state.buffers.depth.getReversed(),Bt=N.isInstancedMesh===!0,Ct=N.isBatchedMesh===!0,Ft=!!x.map,Te=!!x.matcap,Xt=!!B,$t=!!x.aoMap,Jt=!!x.lightMap,kt=!!x.bumpMap,pe=!!x.normalMap,L=!!x.displacementMap,ve=!!x.emissiveMap,te=!!x.metalnessMap,jt=!!x.roughnessMap,yt=x.anisotropy>0,w=x.clearcoat>0,_=x.dispersion>0,D=x.iridescence>0,$=x.sheen>0,J=x.transmission>0,X=yt&&!!x.anisotropyMap,gt=w&&!!x.clearcoatMap,ot=w&&!!x.clearcoatNormalMap,Rt=w&&!!x.clearcoatRoughnessMap,Pt=D&&!!x.iridescenceMap,K=D&&!!x.iridescenceThicknessMap,st=$&&!!x.sheenColorMap,vt=$&&!!x.sheenRoughnessMap,I=!!x.specularMap,Z=!!x.specularColorMap,dt=!!x.specularIntensityMap,P=J&&!!x.transmissionMap,tt=J&&!!x.thicknessMap,et=!!x.gradientMap,lt=!!x.alphaMap,nt=x.alphaTest>0,Y=!!x.alphaHash,Mt=!!x.extensions,zt=oi;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(zt=e.toneMapping);let me={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:le,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ct,batchingColor:Ct&&N._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&N.instanceColor!==null,instancingMorph:Bt&&N.morphTexture!==null,outputColorSpace:rt===null?e.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:tr,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:Te,envMap:Xt,envMapMode:Xt&&B.mapping,envMapCubeUVHeight:it,aoMap:$t,lightMap:Jt,bumpMap:kt,normalMap:pe,displacementMap:L,emissiveMap:ve,normalMapObjectSpace:pe&&x.normalMapType===s1,normalMapTangentSpace:pe&&x.normalMapType===i1,metalnessMap:te,roughnessMap:jt,anisotropy:yt,anisotropyMap:X,clearcoat:w,clearcoatMap:gt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Rt,dispersion:_,iridescence:D,iridescenceMap:Pt,iridescenceThicknessMap:K,sheen:$,sheenColorMap:st,sheenRoughnessMap:vt,specularMap:I,specularColorMap:Z,specularIntensityMap:dt,transmission:J,transmissionMap:P,thicknessMap:tt,gradientMap:et,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:nt,alphaHash:Y,combine:x.combine,mapUv:Ft&&g(x.map.channel),aoMapUv:$t&&g(x.aoMap.channel),lightMapUv:Jt&&g(x.lightMap.channel),bumpMapUv:kt&&g(x.bumpMap.channel),normalMapUv:pe&&g(x.normalMap.channel),displacementMapUv:L&&g(x.displacementMap.channel),emissiveMapUv:ve&&g(x.emissiveMap.channel),metalnessMapUv:te&&g(x.metalnessMap.channel),roughnessMapUv:jt&&g(x.roughnessMap.channel),anisotropyMapUv:X&&g(x.anisotropyMap.channel),clearcoatMapUv:gt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ot&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:st&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:vt&&g(x.sheenRoughnessMap.channel),specularMapUv:I&&g(x.specularMap.channel),specularColorMapUv:Z&&g(x.specularColorMap.channel),specularIntensityMapUv:dt&&g(x.specularIntensityMap.channel),transmissionMapUv:P&&g(x.transmissionMap.channel),thicknessMapUv:tt&&g(x.thicknessMap.channel),alphaMapUv:lt&&g(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(pe||yt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Ft||lt),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:pt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ei,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Mt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&x.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function m(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let q in x.defines)S.push(q),S.push(x.defines[q]);return x.isRawShaderMaterial===!1&&(p(S,x),b(S,x),S.push(e.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function b(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),x.push(a.mask)}function T(x){let S=f[x.type],q;if(S){let R=Ri[S];q=g1.clone(R.uniforms)}else q=x.uniforms;return q}function M(x,S){let q=u.get(S);return q!==void 0?++q.usedTimes:(q=new vb(e,S,x,s),c.push(q),u.set(S,q)),q}function E(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:T,acquireProgram:M,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:A}}function bb(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Sb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function N1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function O1(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,y,m,p){let b=e[t];return b===void 0?(b={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},e[t]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=g,b.materialVariant=a(h),b.groupOrder=y,b.renderOrder=h.renderOrder,b.z=m,b.group=p),t++,b}function l(h,f,g,y,m,p){let b=o(h,f,g,y,m,p);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):n.push(b)}function c(h,f,g,y,m,p){let b=o(h,f,g,y,m,p);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):n.unshift(b)}function u(h,f){n.length>1&&n.sort(h||Sb),i.length>1&&i.sort(f||N1),s.length>1&&s.sort(f||N1)}function d(){for(let h=t,f=e.length;h<f;h++){let g=e[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function wb(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new O1,e.set(i,[a])):s>=r.length?(a=new O1,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Tb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new U,color:new ie};break;case"SpotLight":n={position:new U,direction:new U,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":n={color:new ie,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function Ab(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Eb=0;function Cb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Rb(e){let t=new Tb,n=Ab(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Fe,a=new Fe;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,T=0,M=0,E=0,C=0,A=0;c.sort(Cb);for(let S=0,q=c.length;S<q;S++){let R=c[S],N=R.color,z=R.intensity,H=R.distance,G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===sr?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*z,d+=N.g*z,h+=N.b*z;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],z);A++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,it=n.get(R);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,i.directionalShadow[f]=it,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=R.shadow.matrix,b++}i.directional[f]=V,f++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(N).multiplyScalar(z),V.distance=H,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[y]=V;let B=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,B.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[y]=B.matrix,R.castShadow){let it=n.get(R);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=G,M++}y++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(N).multiplyScalar(z),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=V,m++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let B=R.shadow,it=n.get(R);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,it.shadowCameraNear=B.camera.near,it.shadowCameraFar=B.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=R.shadow.matrix,T++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(z),V.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[p]=V,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let x=i.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==y||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==b||x.numPointShadows!==T||x.numSpotShadows!==M||x.numSpotMaps!==E||x.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,x.directionalLength=f,x.pointLength=g,x.spotLength=y,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=b,x.numPointShadows=T,x.numSpotShadows=M,x.numSpotMaps=E,x.numLightProbes=A,i.version=Eb++)}function l(c,u){let d=0,h=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let T=c[p];if(T.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(T.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){let M=i.hemi[y];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function B1(e){let t=new Rb(e),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function o(){t.setup(n)}function l(u){t.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ib(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new B1(e),t.set(s,[o])):r>=a.length?(o=new B1(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Db=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Fb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],k1=new Fe,Po=new U,pf=new U;function Ub(e,t,n){let i=new _o,s=new Yt,r=new Yt,a=new Re,o=new mc,l=new gc,c={},u=n.maxTextureSize,d={[Yi]:mn,[mn]:Yi,[Ei]:Ei},h=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Pb,fragmentShader:Lb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ln(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let p=this.type;this.render=function(C,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===F0&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=So);let S=e.getRenderTarget(),q=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),N=e.state;N.setBlending($n),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==this.type;z&&A.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=C.length;H<G;H++){let V=C[H],B=V.shadow;if(B===void 0){Nt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let it=B.getFrameExtents();s.multiply(it),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,B.mapSize.y=r.y));let j=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=j,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ma){if(V.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new pn(s.x,s.y,{format:sr,type:Zn,minFilter:en,magFilter:en,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new ys(s.x,s.y,ci),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=wi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ue,B.map.depthTexture.magFilter=Ue}else V.isPointLight?(B.map=new Mh(s.x),B.map.depthTexture=new fc(s.x,li)):(B.map=new pn(s.x,s.y),B.map.depthTexture=new ys(s.x,s.y,li)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=wi,this.type===So?(B.map.depthTexture.compareFunction=j?_h:gh,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ue,B.map.depthTexture.magFilter=Ue);B.camera.updateProjectionMatrix()}let ft=B.map.isWebGLCubeRenderTarget?6:1;for(let mt=0;mt<ft;mt++){if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,mt),e.clear();else{mt===0&&(e.setRenderTarget(B.map),e.clear());let pt=B.getViewport(mt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),N.viewport(a)}if(V.isPointLight){let pt=B.camera,Ot=B.matrix,le=V.distance||pt.far;le!==pt.far&&(pt.far=le,pt.updateProjectionMatrix()),Po.setFromMatrixPosition(V.matrixWorld),pt.position.copy(Po),pf.copy(pt.position),pf.add(Db[mt]),pt.up.copy(Fb[mt]),pt.lookAt(pf),pt.updateMatrixWorld(),Ot.makeTranslation(-Po.x,-Po.y,-Po.z),k1.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(k1,pt.coordinateSystem,pt.reversedDepth)}else B.updateMatrices(V);i=B.getFrustum(),M(A,x,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===ma&&b(B,x),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(S,q,R)};function b(C,A){let x=t.update(y);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new pn(s.x,s.y,{format:sr,type:Zn})),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(A,null,x,h,y,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(A,null,x,f,y,null)}function T(C,A,x,S){let q=null,R=x.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)q=R;else if(q=x.isPointLight===!0?l:o,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=q.uuid,z=A.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let G=H[z];G===void 0&&(G=q.clone(),H[z]=G,A.addEventListener("dispose",E)),q=G}if(q.visible=A.visible,q.wireframe=A.wireframe,S===ma?q.side=A.shadowSide!==null?A.shadowSide:A.side:q.side=A.shadowSide!==null?A.shadowSide:d[A.side],q.alphaMap=A.alphaMap,q.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,q.map=A.map,q.clipShadows=A.clipShadows,q.clippingPlanes=A.clippingPlanes,q.clipIntersection=A.clipIntersection,q.displacementMap=A.displacementMap,q.displacementScale=A.displacementScale,q.displacementBias=A.displacementBias,q.wireframeLinewidth=A.wireframeLinewidth,q.linewidth=A.linewidth,x.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let N=e.properties.get(q);N.light=x}return q}function M(C,A,x,S,q){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&q===ma)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,C.matrixWorld);let z=t.update(C),H=C.material;if(Array.isArray(H)){let G=z.groups;for(let V=0,B=G.length;V<B;V++){let it=G[V],j=H[it.materialIndex];if(j&&j.visible){let ft=T(C,j,S,q);C.onBeforeShadow(e,C,A,x,z,ft,it),e.renderBufferDirect(x,null,z,ft,C,it),C.onAfterShadow(e,C,A,x,z,ft,it)}}}else if(H.visible){let G=T(C,H,S,q);C.onBeforeShadow(e,C,A,x,z,G,null),e.renderBufferDirect(x,null,z,G,C,null),C.onAfterShadow(e,C,A,x,z,G,null)}}let N=C.children;for(let z=0,H=N.length;z<H;z++)M(N[z],A,x,S,q)}function E(C){C.target.removeEventListener("dispose",E);for(let x in c){let S=c[x],q=C.target.uuid;q in S&&(S[q].dispose(),delete S[q])}}}function Nb(e,t){function n(){let P=!1,tt=new Re,et=null,lt=new Re(0,0,0,0);return{setMask:function(nt){et!==nt&&!P&&(e.colorMask(nt,nt,nt,nt),et=nt)},setLocked:function(nt){P=nt},setClear:function(nt,Y,Mt,zt,me){me===!0&&(nt*=zt,Y*=zt,Mt*=zt),tt.set(nt,Y,Mt,zt),lt.equals(tt)===!1&&(e.clearColor(nt,Y,Mt,zt),lt.copy(tt))},reset:function(){P=!1,et=null,lt.set(-1,0,0,0)}}}function i(){let P=!1,tt=!1,et=null,lt=null,nt=null;return{setReversed:function(Y){if(tt!==Y){let Mt=t.get("EXT_clip_control");Y?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),tt=Y;let zt=nt;nt=null,this.setClear(zt)}},getReversed:function(){return tt},setTest:function(Y){Y?rt(e.DEPTH_TEST):at(e.DEPTH_TEST)},setMask:function(Y){et!==Y&&!P&&(e.depthMask(Y),et=Y)},setFunc:function(Y){if(tt&&(Y=p1[Y]),lt!==Y){switch(Y){case jl:e.depthFunc(e.NEVER);break;case Kl:e.depthFunc(e.ALWAYS);break;case tc:e.depthFunc(e.LESS);break;case Ks:e.depthFunc(e.LEQUAL);break;case ec:e.depthFunc(e.EQUAL);break;case nc:e.depthFunc(e.GEQUAL);break;case ic:e.depthFunc(e.GREATER);break;case sc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}lt=Y}},setLocked:function(Y){P=Y},setClear:function(Y){nt!==Y&&(nt=Y,tt&&(Y=1-Y),e.clearDepth(Y))},reset:function(){P=!1,et=null,lt=null,nt=null,tt=!1}}}function s(){let P=!1,tt=null,et=null,lt=null,nt=null,Y=null,Mt=null,zt=null,me=null;return{setTest:function(oe){P||(oe?rt(e.STENCIL_TEST):at(e.STENCIL_TEST))},setMask:function(oe){tt!==oe&&!P&&(e.stencilMask(oe),tt=oe)},setFunc:function(oe,Ii,Pi){(et!==oe||lt!==Ii||nt!==Pi)&&(e.stencilFunc(oe,Ii,Pi),et=oe,lt=Ii,nt=Pi)},setOp:function(oe,Ii,Pi){(Y!==oe||Mt!==Ii||zt!==Pi)&&(e.stencilOp(oe,Ii,Pi),Y=oe,Mt=Ii,zt=Pi)},setLocked:function(oe){P=oe},setClear:function(oe){me!==oe&&(e.clearStencil(oe),me=oe)},reset:function(){P=!1,tt=null,et=null,lt=null,nt=null,Y=null,Mt=null,zt=null,me=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,b=null,T=null,M=null,E=null,C=null,A=new ie(0,0,0),x=0,S=!1,q=null,R=null,N=null,z=null,H=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,B=0,it=e.getParameter(e.VERSION);it.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(it)[1]),V=B>=1):it.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),V=B>=2);let j=null,ft={},mt=e.getParameter(e.SCISSOR_BOX),pt=e.getParameter(e.VIEWPORT),Ot=new Re().fromArray(mt),le=new Re().fromArray(pt);function re(P,tt,et,lt){let nt=new Uint8Array(4),Y=e.createTexture();e.bindTexture(P,Y),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Mt=0;Mt<et;Mt++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(tt,0,e.RGBA,1,1,lt,0,e.RGBA,e.UNSIGNED_BYTE,nt):e.texImage2D(tt+Mt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,nt);return Y}let Q={};Q[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),Q[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Q[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(e.DEPTH_TEST),a.setFunc(Ks),kt(!1),pe(Od),rt(e.CULL_FACE),$t($n);function rt(P){u[P]!==!0&&(e.enable(P),u[P]=!0)}function at(P){u[P]!==!1&&(e.disable(P),u[P]=!1)}function Bt(P,tt){return d[P]!==tt?(e.bindFramebuffer(P,tt),d[P]=tt,P===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=tt),P===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ct(P,tt){let et=f,lt=!1;if(P){et=h.get(tt),et===void 0&&(et=[],h.set(tt,et));let nt=P.textures;if(et.length!==nt.length||et[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,Mt=nt.length;Y<Mt;Y++)et[Y]=e.COLOR_ATTACHMENT0+Y;et.length=nt.length,lt=!0}}else et[0]!==e.BACK&&(et[0]=e.BACK,lt=!0);lt&&e.drawBuffers(et)}function Ft(P){return g!==P?(e.useProgram(P),g=P,!0):!1}let Te={[gs]:e.FUNC_ADD,[N0]:e.FUNC_SUBTRACT,[O0]:e.FUNC_REVERSE_SUBTRACT};Te[B0]=e.MIN,Te[k0]=e.MAX;let Xt={[z0]:e.ZERO,[V0]:e.ONE,[G0]:e.SRC_COLOR,[Ql]:e.SRC_ALPHA,[$0]:e.SRC_ALPHA_SATURATE,[q0]:e.DST_COLOR,[W0]:e.DST_ALPHA,[H0]:e.ONE_MINUS_SRC_COLOR,[Jl]:e.ONE_MINUS_SRC_ALPHA,[Y0]:e.ONE_MINUS_DST_COLOR,[X0]:e.ONE_MINUS_DST_ALPHA,[Z0]:e.CONSTANT_COLOR,[Q0]:e.ONE_MINUS_CONSTANT_COLOR,[J0]:e.CONSTANT_ALPHA,[j0]:e.ONE_MINUS_CONSTANT_ALPHA};function $t(P,tt,et,lt,nt,Y,Mt,zt,me,oe){if(P===$n){y===!0&&(at(e.BLEND),y=!1);return}if(y===!1&&(rt(e.BLEND),y=!0),P!==U0){if(P!==m||oe!==S){if((p!==gs||M!==gs)&&(e.blendEquation(e.FUNC_ADD),p=gs,M=gs),oe)switch(P){case js:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gn:e.blendFunc(e.ONE,e.ONE);break;case Bd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case kd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ut("WebGLState: Invalid blending: ",P);break}else switch(P){case js:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Bd:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kd:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",P);break}b=null,T=null,E=null,C=null,A.set(0,0,0),x=0,m=P,S=oe}return}nt=nt||tt,Y=Y||et,Mt=Mt||lt,(tt!==p||nt!==M)&&(e.blendEquationSeparate(Te[tt],Te[nt]),p=tt,M=nt),(et!==b||lt!==T||Y!==E||Mt!==C)&&(e.blendFuncSeparate(Xt[et],Xt[lt],Xt[Y],Xt[Mt]),b=et,T=lt,E=Y,C=Mt),(zt.equals(A)===!1||me!==x)&&(e.blendColor(zt.r,zt.g,zt.b,me),A.copy(zt),x=me),m=P,S=!1}function Jt(P,tt){P.side===Ei?at(e.CULL_FACE):rt(e.CULL_FACE);let et=P.side===mn;tt&&(et=!et),kt(et),P.blending===js&&P.transparent===!1?$t($n):$t(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ve(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(e.SAMPLE_ALPHA_TO_COVERAGE):at(e.SAMPLE_ALPHA_TO_COVERAGE)}function kt(P){q!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),q=P)}function pe(P){P!==L0?(rt(e.CULL_FACE),P!==R&&(P===Od?e.cullFace(e.BACK):P===D0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):at(e.CULL_FACE),R=P}function L(P){P!==N&&(V&&e.lineWidth(P),N=P)}function ve(P,tt,et){P?(rt(e.POLYGON_OFFSET_FILL),(z!==tt||H!==et)&&(z=tt,H=et,a.getReversed()&&(tt=-tt),e.polygonOffset(tt,et))):at(e.POLYGON_OFFSET_FILL)}function te(P){P?rt(e.SCISSOR_TEST):at(e.SCISSOR_TEST)}function jt(P){P===void 0&&(P=e.TEXTURE0+G-1),j!==P&&(e.activeTexture(P),j=P)}function yt(P,tt,et){et===void 0&&(j===null?et=e.TEXTURE0+G-1:et=j);let lt=ft[et];lt===void 0&&(lt={type:void 0,texture:void 0},ft[et]=lt),(lt.type!==P||lt.texture!==tt)&&(j!==et&&(e.activeTexture(et),j=et),e.bindTexture(P,tt||Q[P]),lt.type=P,lt.texture=tt)}function w(){let P=ft[j];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{e.compressedTexImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function D(){try{e.compressedTexImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function $(){try{e.texSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function J(){try{e.texSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function gt(){try{e.compressedTexSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ot(){try{e.texStorage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Rt(){try{e.texStorage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Pt(){try{e.texImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function K(){try{e.texImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function st(P){Ot.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),Ot.copy(P))}function vt(P){le.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),le.copy(P))}function I(P,tt){let et=c.get(tt);et===void 0&&(et=new WeakMap,c.set(tt,et));let lt=et.get(P);lt===void 0&&(lt=e.getUniformBlockIndex(tt,P.name),et.set(P,lt))}function Z(P,tt){let lt=c.get(tt).get(P);l.get(tt)!==lt&&(e.uniformBlockBinding(tt,lt,P.__bindingPointIndex),l.set(tt,lt))}function dt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},j=null,ft={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,b=null,T=null,M=null,E=null,C=null,A=new ie(0,0,0),x=0,S=!1,q=null,R=null,N=null,z=null,H=null,Ot.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:at,bindFramebuffer:Bt,drawBuffers:Ct,useProgram:Ft,setBlending:$t,setMaterial:Jt,setFlipSided:kt,setCullFace:pe,setLineWidth:L,setPolygonOffset:ve,setScissorTest:te,activeTexture:jt,bindTexture:yt,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:D,texImage2D:Pt,texImage3D:K,updateUBOMapping:I,uniformBlockBinding:Z,texStorage2D:ot,texStorage3D:Rt,texSubImage2D:$,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:gt,scissor:st,viewport:vt,reset:dt}}function Ob(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return f?new OffscreenCanvas(w,_):lo("canvas")}function y(w,_,D){let $=1,J=yt(w);if((J.width>D||J.height>D)&&($=D/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let X=Math.floor($*J.width),gt=Math.floor($*J.height);d===void 0&&(d=g(X,gt));let ot=_?g(X,gt):d;return ot.width=X,ot.height=gt,ot.getContext("2d").drawImage(w,0,0,X,gt),Nt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+gt+")."),ot}else return"data"in w&&Nt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){e.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(w,_,D,$,J=!1){if(w!==null){if(e[w]!==void 0)return e[w];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=_;if(_===e.RED&&(D===e.FLOAT&&(X=e.R32F),D===e.HALF_FLOAT&&(X=e.R16F),D===e.UNSIGNED_BYTE&&(X=e.R8)),_===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.R8UI),D===e.UNSIGNED_SHORT&&(X=e.R16UI),D===e.UNSIGNED_INT&&(X=e.R32UI),D===e.BYTE&&(X=e.R8I),D===e.SHORT&&(X=e.R16I),D===e.INT&&(X=e.R32I)),_===e.RG&&(D===e.FLOAT&&(X=e.RG32F),D===e.HALF_FLOAT&&(X=e.RG16F),D===e.UNSIGNED_BYTE&&(X=e.RG8)),_===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.RG8UI),D===e.UNSIGNED_SHORT&&(X=e.RG16UI),D===e.UNSIGNED_INT&&(X=e.RG32UI),D===e.BYTE&&(X=e.RG8I),D===e.SHORT&&(X=e.RG16I),D===e.INT&&(X=e.RG32I)),_===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.RGB8UI),D===e.UNSIGNED_SHORT&&(X=e.RGB16UI),D===e.UNSIGNED_INT&&(X=e.RGB32UI),D===e.BYTE&&(X=e.RGB8I),D===e.SHORT&&(X=e.RGB16I),D===e.INT&&(X=e.RGB32I)),_===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),D===e.UNSIGNED_INT&&(X=e.RGBA32UI),D===e.BYTE&&(X=e.RGBA8I),D===e.SHORT&&(X=e.RGBA16I),D===e.INT&&(X=e.RGBA32I)),_===e.RGB&&(D===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),_===e.RGBA){let gt=J?ao:Qt.getTransfer($);D===e.FLOAT&&(X=e.RGBA32F),D===e.HALF_FLOAT&&(X=e.RGBA16F),D===e.UNSIGNED_BYTE&&(X=gt===ae?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(w,_){let D;return w?_===null||_===li||_===_a?D=e.DEPTH24_STENCIL8:_===ci?D=e.DEPTH32F_STENCIL8:_===ga&&(D=e.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===li||_===_a?D=e.DEPTH_COMPONENT24:_===ci?D=e.DEPTH_COMPONENT32F:_===ga&&(D=e.DEPTH_COMPONENT16),D}function E(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ue&&w.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function C(w){let _=w.target;_.removeEventListener("dispose",C),x(_),_.isVideoTexture&&u.delete(_)}function A(w){let _=w.target;_.removeEventListener("dispose",A),q(_)}function x(w){let _=i.get(w);if(_.__webglInit===void 0)return;let D=w.source,$=h.get(D);if($){let J=$[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(w),Object.keys($).length===0&&h.delete(D)}i.remove(w)}function S(w){let _=i.get(w);e.deleteTexture(_.__webglTexture);let D=w.source,$=h.get(D);delete $[_.__cacheKey],a.memory.textures--}function q(w){let _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let J=0;J<_.__webglFramebuffer[$].length;J++)e.deleteFramebuffer(_.__webglFramebuffer[$][J]);else e.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)e.deleteFramebuffer(_.__webglFramebuffer[$]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&e.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let D=w.textures;for(let $=0,J=D.length;$<J;$++){let X=i.get(D[$]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(D[$])}i.remove(w)}let R=0;function N(){R=0}function z(){let w=R;return w>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function H(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function G(w,_){let D=i.get(w);if(w.isVideoTexture&&te(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&D.__version!==w.version){let $=w.image;if($===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(D,w,_);return}}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+_)}function V(w,_){let D=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){Q(D,w,_);return}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+_)}function B(w,_){let D=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){Q(D,w,_);return}n.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+_)}function it(w,_){let D=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&D.__version!==w.version){rt(D,w,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+_)}let j={[rc]:e.REPEAT,[Si]:e.CLAMP_TO_EDGE,[ac]:e.MIRRORED_REPEAT},ft={[Ue]:e.NEAREST,[e1]:e.NEAREST_MIPMAP_NEAREST,[To]:e.NEAREST_MIPMAP_LINEAR,[en]:e.LINEAR,[Pc]:e.LINEAR_MIPMAP_NEAREST,[Ts]:e.LINEAR_MIPMAP_LINEAR},mt={[r1]:e.NEVER,[h1]:e.ALWAYS,[a1]:e.LESS,[gh]:e.LEQUAL,[o1]:e.EQUAL,[_h]:e.GEQUAL,[l1]:e.GREATER,[c1]:e.NOTEQUAL};function pt(w,_){if(_.type===ci&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===en||_.magFilter===Pc||_.magFilter===To||_.magFilter===Ts||_.minFilter===en||_.minFilter===Pc||_.minFilter===To||_.minFilter===Ts)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,j[_.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,j[_.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,j[_.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,ft[_.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,ft[_.minFilter]),_.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,mt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ue||_.minFilter!==To&&_.minFilter!==Ts||_.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ot(w,_){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",C));let $=_.source,J=h.get($);J===void 0&&(J={},h.set($,J));let X=H(_);if(X!==w.__cacheKey){J[X]===void 0&&(J[X]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,D=!0),J[X].usedTimes++;let gt=J[w.__cacheKey];gt!==void 0&&(J[w.__cacheKey].usedTimes--,gt.usedTimes===0&&S(_)),w.__cacheKey=X,w.__webglTexture=J[X].texture}return D}function le(w,_,D){return Math.floor(Math.floor(w/D)/_)}function re(w,_,D,$){let X=w.updateRanges;if(X.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_.width,_.height,D,$,_.data);else{X.sort((K,st)=>K.start-st.start);let gt=0;for(let K=1;K<X.length;K++){let st=X[gt],vt=X[K],I=st.start+st.count,Z=le(vt.start,_.width,4),dt=le(st.start,_.width,4);vt.start<=I+1&&Z===dt&&le(vt.start+vt.count-1,_.width,4)===Z?st.count=Math.max(st.count,vt.start+vt.count-st.start):(++gt,X[gt]=vt)}X.length=gt+1;let ot=e.getParameter(e.UNPACK_ROW_LENGTH),Rt=e.getParameter(e.UNPACK_SKIP_PIXELS),Pt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,_.width);for(let K=0,st=X.length;K<st;K++){let vt=X[K],I=Math.floor(vt.start/4),Z=Math.ceil(vt.count/4),dt=I%_.width,P=Math.floor(I/_.width),tt=Z,et=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),n.texSubImage2D(e.TEXTURE_2D,0,dt,P,tt,et,D,$,_.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ot),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(e.UNPACK_SKIP_ROWS,Pt)}}function Q(w,_,D){let $=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=e.TEXTURE_3D);let J=Ot(w,_),X=_.source;n.bindTexture($,w.__webglTexture,e.TEXTURE0+D);let gt=i.get(X);if(X.version!==gt.__version||J===!0){n.activeTexture(e.TEXTURE0+D);let ot=Qt.getPrimaries(Qt.workingColorSpace),Rt=_.colorSpace===Qi?null:Qt.getPrimaries(_.colorSpace),Pt=_.colorSpace===Qi||ot===Rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let K=y(_.image,!1,s.maxTextureSize);K=jt(_,K);let st=r.convert(_.format,_.colorSpace),vt=r.convert(_.type),I=T(_.internalFormat,st,vt,_.colorSpace,_.isVideoTexture);pt($,_);let Z,dt=_.mipmaps,P=_.isVideoTexture!==!0,tt=gt.__version===void 0||J===!0,et=X.dataReady,lt=E(_,K);if(_.isDepthTexture)I=M(_.format===As,_.type),tt&&(P?n.texStorage2D(e.TEXTURE_2D,1,I,K.width,K.height):n.texImage2D(e.TEXTURE_2D,0,I,K.width,K.height,0,st,vt,null));else if(_.isDataTexture)if(dt.length>0){P&&tt&&n.texStorage2D(e.TEXTURE_2D,lt,I,dt[0].width,dt[0].height);for(let nt=0,Y=dt.length;nt<Y;nt++)Z=dt[nt],P?et&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Z.width,Z.height,st,vt,Z.data):n.texImage2D(e.TEXTURE_2D,nt,I,Z.width,Z.height,0,st,vt,Z.data);_.generateMipmaps=!1}else P?(tt&&n.texStorage2D(e.TEXTURE_2D,lt,I,K.width,K.height),et&&re(_,K,st,vt)):n.texImage2D(e.TEXTURE_2D,0,I,K.width,K.height,0,st,vt,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,lt,I,dt[0].width,dt[0].height,K.depth);for(let nt=0,Y=dt.length;nt<Y;nt++)if(Z=dt[nt],_.format!==Qn)if(st!==null)if(P){if(et)if(_.layerUpdates.size>0){let Mt=lf(Z.width,Z.height,_.format,_.type);for(let zt of _.layerUpdates){let me=Z.data.subarray(zt*Mt/Z.data.BYTES_PER_ELEMENT,(zt+1)*Mt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,zt,Z.width,Z.height,1,st,me)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,st,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,nt,I,Z.width,Z.height,K.depth,0,Z.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?et&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,st,vt,Z.data):n.texImage3D(e.TEXTURE_2D_ARRAY,nt,I,Z.width,Z.height,K.depth,0,st,vt,Z.data)}else{P&&tt&&n.texStorage2D(e.TEXTURE_2D,lt,I,dt[0].width,dt[0].height);for(let nt=0,Y=dt.length;nt<Y;nt++)Z=dt[nt],_.format!==Qn?st!==null?P?et&&n.compressedTexSubImage2D(e.TEXTURE_2D,nt,0,0,Z.width,Z.height,st,Z.data):n.compressedTexImage2D(e.TEXTURE_2D,nt,I,Z.width,Z.height,0,Z.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?et&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Z.width,Z.height,st,vt,Z.data):n.texImage2D(e.TEXTURE_2D,nt,I,Z.width,Z.height,0,st,vt,Z.data)}else if(_.isDataArrayTexture)if(P){if(tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,lt,I,K.width,K.height,K.depth),et)if(_.layerUpdates.size>0){let nt=lf(K.width,K.height,_.format,_.type);for(let Y of _.layerUpdates){let Mt=K.data.subarray(Y*nt/K.data.BYTES_PER_ELEMENT,(Y+1)*nt/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,K.width,K.height,1,st,vt,Mt)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,st,vt,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,st,vt,K.data);else if(_.isData3DTexture)P?(tt&&n.texStorage3D(e.TEXTURE_3D,lt,I,K.width,K.height,K.depth),et&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,st,vt,K.data)):n.texImage3D(e.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,st,vt,K.data);else if(_.isFramebufferTexture){if(tt)if(P)n.texStorage2D(e.TEXTURE_2D,lt,I,K.width,K.height);else{let nt=K.width,Y=K.height;for(let Mt=0;Mt<lt;Mt++)n.texImage2D(e.TEXTURE_2D,Mt,I,nt,Y,0,st,vt,null),nt>>=1,Y>>=1}}else if(dt.length>0){if(P&&tt){let nt=yt(dt[0]);n.texStorage2D(e.TEXTURE_2D,lt,I,nt.width,nt.height)}for(let nt=0,Y=dt.length;nt<Y;nt++)Z=dt[nt],P?et&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,st,vt,Z):n.texImage2D(e.TEXTURE_2D,nt,I,st,vt,Z);_.generateMipmaps=!1}else if(P){if(tt){let nt=yt(K);n.texStorage2D(e.TEXTURE_2D,lt,I,nt.width,nt.height)}et&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,st,vt,K)}else n.texImage2D(e.TEXTURE_2D,0,I,st,vt,K);m(_)&&p($),gt.__version=X.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function rt(w,_,D){if(_.image.length!==6)return;let $=Ot(w,_),J=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+D);let X=i.get(J);if(J.version!==X.__version||$===!0){n.activeTexture(e.TEXTURE0+D);let gt=Qt.getPrimaries(Qt.workingColorSpace),ot=_.colorSpace===Qi?null:Qt.getPrimaries(_.colorSpace),Rt=_.colorSpace===Qi||gt===ot?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Pt=_.isCompressedTexture||_.image[0].isCompressedTexture,K=_.image[0]&&_.image[0].isDataTexture,st=[];for(let Y=0;Y<6;Y++)!Pt&&!K?st[Y]=y(_.image[Y],!0,s.maxCubemapSize):st[Y]=K?_.image[Y].image:_.image[Y],st[Y]=jt(_,st[Y]);let vt=st[0],I=r.convert(_.format,_.colorSpace),Z=r.convert(_.type),dt=T(_.internalFormat,I,Z,_.colorSpace),P=_.isVideoTexture!==!0,tt=X.__version===void 0||$===!0,et=J.dataReady,lt=E(_,vt);pt(e.TEXTURE_CUBE_MAP,_);let nt;if(Pt){P&&tt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,dt,vt.width,vt.height);for(let Y=0;Y<6;Y++){nt=st[Y].mipmaps;for(let Mt=0;Mt<nt.length;Mt++){let zt=nt[Mt];_.format!==Qn?I!==null?P?et&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,0,0,zt.width,zt.height,I,zt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,dt,zt.width,zt.height,0,zt.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,0,0,zt.width,zt.height,I,Z,zt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,dt,zt.width,zt.height,0,I,Z,zt.data)}}}else{if(nt=_.mipmaps,P&&tt){nt.length>0&&lt++;let Y=yt(st[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,dt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(K){P?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,st[Y].width,st[Y].height,I,Z,st[Y].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,dt,st[Y].width,st[Y].height,0,I,Z,st[Y].data);for(let Mt=0;Mt<nt.length;Mt++){let me=nt[Mt].image[Y].image;P?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,0,0,me.width,me.height,I,Z,me.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,dt,me.width,me.height,0,I,Z,me.data)}}else{P?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,I,Z,st[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,dt,I,Z,st[Y]);for(let Mt=0;Mt<nt.length;Mt++){let zt=nt[Mt];P?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,0,0,I,Z,zt.image[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,dt,I,Z,zt.image[Y])}}}m(_)&&p(e.TEXTURE_CUBE_MAP),X.__version=J.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function at(w,_,D,$,J,X){let gt=r.convert(D.format,D.colorSpace),ot=r.convert(D.type),Rt=T(D.internalFormat,gt,ot,D.colorSpace),Pt=i.get(_),K=i.get(D);if(K.__renderTarget=_,!Pt.__hasExternalTextures){let st=Math.max(1,_.width>>X),vt=Math.max(1,_.height>>X);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?n.texImage3D(J,X,Rt,st,vt,_.depth,0,gt,ot,null):n.texImage2D(J,X,Rt,st,vt,0,gt,ot,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),ve(_)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,J,K.__webglTexture,0,L(_)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,J,K.__webglTexture,X),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(w,_,D){if(e.bindRenderbuffer(e.RENDERBUFFER,w),_.depthBuffer){let $=_.depthTexture,J=$&&$.isDepthTexture?$.type:null,X=M(_.stencilBuffer,J),gt=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(_)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(_),X,_.width,_.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(_),X,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,X,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,w)}else{let $=_.textures;for(let J=0;J<$.length;J++){let X=$[J],gt=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),Rt=T(X.internalFormat,gt,ot,X.colorSpace);ve(_)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(_),Rt,_.width,_.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(_),Rt,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,Rt,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ct(w,_,D){let $=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(_.depthTexture);if(J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$){if(J.__webglInit===void 0&&(J.__webglInit=!0,_.depthTexture.addEventListener("dispose",C)),J.__webglTexture===void 0){J.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),pt(e.TEXTURE_CUBE_MAP,_.depthTexture);let Pt=r.convert(_.depthTexture.format),K=r.convert(_.depthTexture.type),st;_.depthTexture.format===wi?st=e.DEPTH_COMPONENT24:_.depthTexture.format===As&&(st=e.DEPTH24_STENCIL8);for(let vt=0;vt<6;vt++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,st,_.width,_.height,0,Pt,K,null)}}else G(_.depthTexture,0);let X=J.__webglTexture,gt=L(_),ot=$?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,Rt=_.depthTexture.format===As?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(_.depthTexture.format===wi)ve(_)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Rt,ot,X,0,gt):e.framebufferTexture2D(e.FRAMEBUFFER,Rt,ot,X,0);else if(_.depthTexture.format===As)ve(_)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Rt,ot,X,0,gt):e.framebufferTexture2D(e.FRAMEBUFFER,Rt,ot,X,0);else throw new Error("Unknown depthTexture format")}function Ft(w){let _=i.get(w),D=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let $=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=$}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(D)for(let $=0;$<6;$++)Ct(_.__webglFramebuffer[$],w,$);else{let $=w.texture.mipmaps;$&&$.length>0?Ct(_.__webglFramebuffer[0],w,0):Ct(_.__webglFramebuffer,w,0)}else if(D){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=e.createRenderbuffer(),Bt(_.__webglDepthbuffer[$],w,!1);else{let J=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,X)}}else{let $=w.texture.mipmaps;if($&&$.length>0?n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),Bt(_.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,X)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(w,_,D){let $=i.get(w);_!==void 0&&at($.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&Ft(w)}function Xt(w){let _=w.texture,D=i.get(w),$=i.get(_);w.addEventListener("dispose",A);let J=w.textures,X=w.isWebGLCubeRenderTarget===!0,gt=J.length>1;if(gt||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=_.version,a.memory.textures++),X){D.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[ot]=[];for(let Rt=0;Rt<_.mipmaps.length;Rt++)D.__webglFramebuffer[ot][Rt]=e.createFramebuffer()}else D.__webglFramebuffer[ot]=e.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)D.__webglFramebuffer[ot]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(gt)for(let ot=0,Rt=J.length;ot<Rt;ot++){let Pt=i.get(J[ot]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=e.createTexture(),a.memory.textures++)}if(w.samples>0&&ve(w)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){let Rt=J[ot];D.__webglColorRenderbuffer[ot]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[ot]);let Pt=r.convert(Rt.format,Rt.colorSpace),K=r.convert(Rt.type),st=T(Rt.internalFormat,Pt,K,Rt.colorSpace,w.isXRRenderTarget===!0),vt=L(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,vt,st,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.RENDERBUFFER,D.__webglColorRenderbuffer[ot])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(D.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),pt(e.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let Rt=0;Rt<_.mipmaps.length;Rt++)at(D.__webglFramebuffer[ot][Rt],w,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt);else at(D.__webglFramebuffer[ot],w,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(_)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(gt){for(let ot=0,Rt=J.length;ot<Rt;ot++){let Pt=J[ot],K=i.get(Pt),st=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(st=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(st,K.__webglTexture),pt(st,Pt),at(D.__webglFramebuffer,w,Pt,e.COLOR_ATTACHMENT0+ot,st,0),m(Pt)&&p(st)}n.unbindTexture()}else{let ot=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ot=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ot,$.__webglTexture),pt(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let Rt=0;Rt<_.mipmaps.length;Rt++)at(D.__webglFramebuffer[Rt],w,_,e.COLOR_ATTACHMENT0,ot,Rt);else at(D.__webglFramebuffer,w,_,e.COLOR_ATTACHMENT0,ot,0);m(_)&&p(ot),n.unbindTexture()}w.depthBuffer&&Ft(w)}function $t(w){let _=w.textures;for(let D=0,$=_.length;D<$;D++){let J=_[D];if(m(J)){let X=b(w),gt=i.get(J).__webglTexture;n.bindTexture(X,gt),p(X),n.unbindTexture()}}}let Jt=[],kt=[];function pe(w){if(w.samples>0){if(ve(w)===!1){let _=w.textures,D=w.width,$=w.height,J=e.COLOR_BUFFER_BIT,X=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,gt=i.get(w),ot=_.length>1;if(ot)for(let Pt=0;Pt<_.length;Pt++)n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let Rt=w.texture.mipmaps;Rt&&Rt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Pt=0;Pt<_.length;Pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),ot){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,gt.__webglColorRenderbuffer[Pt]);let K=i.get(_[Pt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,K,0)}e.blitFramebuffer(0,0,D,$,0,0,D,$,J,e.NEAREST),l===!0&&(Jt.length=0,kt.length=0,Jt.push(e.COLOR_ATTACHMENT0+Pt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Jt.push(X),kt.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,kt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Jt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ot)for(let Pt=0;Pt<_.length;Pt++){n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.RENDERBUFFER,gt.__webglColorRenderbuffer[Pt]);let K=i.get(_[Pt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,gt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Pt,e.TEXTURE_2D,K,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function L(w){return Math.min(s.maxSamples,w.samples)}function ve(w){let _=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function te(w){let _=a.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function jt(w,_){let D=w.colorSpace,$=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==tr&&D!==Qi&&(Qt.getTransfer(D)===ae?($!==Qn||J!==kn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",D)),_}function yt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=B,this.setTextureCube=it,this.rebindTextures=Te,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Bb(e,t){function n(i,s=Qi){let r,a=Qt.getTransfer(s);if(i===kn)return e.UNSIGNED_BYTE;if(i===Dc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Fc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===jd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zd)return e.BYTE;if(i===Qd)return e.SHORT;if(i===ga)return e.UNSIGNED_SHORT;if(i===Lc)return e.INT;if(i===li)return e.UNSIGNED_INT;if(i===ci)return e.FLOAT;if(i===Zn)return e.HALF_FLOAT;if(i===Kd)return e.ALPHA;if(i===tf)return e.RGB;if(i===Qn)return e.RGBA;if(i===wi)return e.DEPTH_COMPONENT;if(i===As)return e.DEPTH_STENCIL;if(i===ef)return e.RED;if(i===Uc)return e.RED_INTEGER;if(i===sr)return e.RG;if(i===Nc)return e.RG_INTEGER;if(i===Oc)return e.RGBA_INTEGER;if(i===Ao||i===Eo||i===Co||i===Ro)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bc||i===kc||i===zc||i===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Hc)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xc)return r.COMPRESSED_R11_EAC;if(i===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yc)return r.COMPRESSED_RG11_EAC;if(i===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zc||i===Qc||i===Jc||i===jc||i===Kc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eh)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nh)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ih)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sh)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rh)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oh)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lh)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ch||i===hh||i===uh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ch)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===fh||i===ph||i===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_a?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new vo(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new xe({vertexShader:kb,fragmentShader:zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ln(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sf=class extends $i{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new bf,p={},b=n.getContextAttributes(),T=null,M=null,E=[],C=[],A=new Yt,x=null,S=new on;S.viewport=new Re;let q=new on;q.viewport=new Re;let R=[S,q],N=new Cc,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=E[Q];return rt===void 0&&(rt=new fa,E[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=E[Q];return rt===void 0&&(rt=new fa,E[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=E[Q];return rt===void 0&&(rt=new fa,E[Q]=rt),rt.getHandSpace()};function G(Q){let rt=C.indexOf(Q.inputSource);if(rt===-1)return;let at=E[rt];at!==void 0&&(at.update(Q.inputSource,Q.frame,c||a),at.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",B);for(let Q=0;Q<E.length;Q++){let rt=C[Q];rt!==null&&(C[Q]=null,E[Q].disconnect(rt))}z=null,H=null,m.reset();for(let Q in p)delete p[Q];t.setRenderTarget(T),f=null,h=null,d=null,s=null,M=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await n.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Bt=null,Ct=null;b.depth&&(Ct=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,at=b.stencil?As:wi,Bt=b.stencil?_a:li);let Ft={colorFormat:n.RGBA8,depthFormat:Ct,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ft),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new pn(h.textureWidth,h.textureHeight,{format:Qn,type:kn,depthTexture:new ys(h.textureWidth,h.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let at={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Q){for(let rt=0;rt<Q.removed.length;rt++){let at=Q.removed[rt],Bt=C.indexOf(at);Bt>=0&&(C[Bt]=null,E[Bt].disconnect(at))}for(let rt=0;rt<Q.added.length;rt++){let at=Q.added[rt],Bt=C.indexOf(at);if(Bt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=C.length){C.push(at),Bt=Ft;break}else if(C[Ft]===null){C[Ft]=at,Bt=Ft;break}if(Bt===-1)break}let Ct=E[Bt];Ct&&Ct.connect(at)}}let it=new U,j=new U;function ft(Q,rt,at){it.setFromMatrixPosition(rt.matrixWorld),j.setFromMatrixPosition(at.matrixWorld);let Bt=it.distanceTo(j),Ct=rt.projectionMatrix.elements,Ft=at.projectionMatrix.elements,Te=Ct[14]/(Ct[10]-1),Xt=Ct[14]/(Ct[10]+1),$t=(Ct[9]+1)/Ct[5],Jt=(Ct[9]-1)/Ct[5],kt=(Ct[8]-1)/Ct[0],pe=(Ft[8]+1)/Ft[0],L=Te*kt,ve=Te*pe,te=Bt/(-kt+pe),jt=te*-kt;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(jt),Q.translateZ(te),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ct[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let yt=Te+te,w=Xt+te,_=L-jt,D=ve+(Bt-jt),$=$t*Xt/w*yt,J=Jt*Xt/w*yt;Q.projectionMatrix.makePerspective(_,D,$,J,yt,w),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function mt(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let rt=Q.near,at=Q.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(at=m.depthFar)),N.near=q.near=S.near=rt,N.far=q.far=S.far=at,(z!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,H=N.far),N.layers.mask=Q.layers.mask|6,S.layers.mask=N.layers.mask&-5,q.layers.mask=N.layers.mask&-3;let Bt=Q.parent,Ct=N.cameras;mt(N,Bt);for(let Ft=0;Ft<Ct.length;Ft++)mt(Ct[Ft],Bt);Ct.length===2?ft(N,S,q):N.projectionMatrix.copy(S.projectionMatrix),pt(Q,N,Bt)};function pt(Q,rt,at){at===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(at.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ua*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Q){return p[Q]};let Ot=null;function le(Q,rt){if(u=rt.getViewerPose(c||a),g=rt,u!==null){let at=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Bt=!1;at.length!==N.cameras.length&&(N.cameras.length=0,Bt=!0);for(let Xt=0;Xt<at.length;Xt++){let $t=at[Xt],Jt=null;if(f!==null)Jt=f.getViewport($t);else{let pe=d.getViewSubImage(h,$t);Jt=pe.viewport,Xt===0&&(t.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(M))}let kt=R[Xt];kt===void 0&&(kt=new on,kt.layers.enable(Xt),kt.viewport=new Re,R[Xt]=kt),kt.matrix.fromArray($t.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray($t.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Xt===0&&(N.matrix.copy(kt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Bt===!0&&N.cameras.push(kt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Xt=d.getDepthInformation(at[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Xt=0;Xt<at.length;Xt++){let $t=at[Xt].camera;if($t){let Jt=p[$t];Jt||(Jt=new vo,p[$t]=Jt);let kt=d.getCameraImage($t);Jt.sourceTexture=kt}}}}for(let at=0;at<E.length;at++){let Bt=C[at],Ct=E[at];Bt!==null&&Ct!==void 0&&Ct.update(Bt,rt,c||a)}Ot&&Ot(Q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let re=new z1;re.setAnimationLoop(le),this.setAnimationLoop=function(Q){Ot=Q},this.dispose=function(){}}},lr=new Ai,Vb=new Fe;function Gb(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,rf(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,T,M){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),T=b.envMap,M=b.envMapRotation;T&&(m.envMap.value=T,lr.copy(M),lr.x*=-1,lr.y*=-1,lr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),m.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(lr)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hb(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let M=T.program;i.uniformBlockBinding(b,M)}function c(b,T){let M=s[b.id];M===void 0&&(g(b),M=u(b),s[b.id]=M,b.addEventListener("dispose",m));let E=T.program;i.updateUBOMapping(b,E);let C=t.render.frame;r[b.id]!==C&&(h(b),r[b.id]=C)}function u(b){let T=d();b.__bindingPointIndex=T;let M=e.createBuffer(),E=b.__size,C=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,E,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,M),M}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return Ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let T=s[b.id],M=b.uniforms,E=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let C=0,A=M.length;C<A;C++){let x=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,q=x.length;S<q;S++){let R=x[S];if(f(R,C,S,E)===!0){let N=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],H=0;for(let G=0;G<z.length;G++){let V=z[G],B=y(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,N+H,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,H),H+=B.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(b,T,M,E){let C=b.value,A=T+"_"+M;if(E[A]===void 0)return typeof C=="number"||typeof C=="boolean"?E[A]=C:E[A]=C.clone(),!0;{let x=E[A];if(typeof C=="number"||typeof C=="boolean"){if(x!==C)return E[A]=C,!0}else if(x.equals(C)===!1)return x.copy(C),!0}return!1}function g(b){let T=b.uniforms,M=0,E=16;for(let A=0,x=T.length;A<x;A++){let S=Array.isArray(T[A])?T[A]:[T[A]];for(let q=0,R=S.length;q<R;q++){let N=S[q],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,G=z.length;H<G;H++){let V=z[H],B=y(V),it=M%E,j=it%B.boundary,ft=it+j;M+=j,ft!==0&&E-ft<B.storage&&(M+=E-ft),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=B.storage}}}let C=M%E;return C>0&&(M+=E-C),b.__size=M,b.__cache={},this}function y(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Nt("WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)e.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Xb(){return Ci===null&&(Ci=new uc(Wb,16,16,sr,Zn),Ci.name="DFG_LUT",Ci.minFilter=en,Ci.magFilter=en,Ci.wrapS=Si,Ci.wrapT=Si,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var bh=class{constructor(t={}){let{canvas:n=u1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=kn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,m=new Set([Oc,Nc,Uc]),p=new Set([kn,li,ga,_a,Dc,Fc]),b=new Uint32Array(4),T=new Int32Array(4),M=null,E=null,C=[],A=[],x=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,q=!1;this._outputColorSpace=Un;let R=0,N=0,z=null,H=-1,G=null,V=new Re,B=new Re,it=null,j=new ie(0),ft=0,mt=n.width,pt=n.height,Ot=1,le=null,re=null,Q=new Re(0,0,mt,pt),rt=new Re(0,0,mt,pt),at=!1,Bt=new _o,Ct=!1,Ft=!1,Te=new Fe,Xt=new U,$t=new Re,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function pe(){return z===null?Ot:1}let L=i;function ve(v,F){return n.getContext(v,F)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"183"}`),n.addEventListener("webglcontextlost",Mt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",me,!1),L===null){let F="webgl2";if(L=ve(F,v),L===null)throw ve(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw Ut("WebGLRenderer: "+v.message),v}let te,jt,yt,w,_,D,$,J,X,gt,ot,Rt,Pt,K,st,vt,I,Z,dt,P,tt,et,lt;function nt(){te=new K3(L),te.init(),tt=new Bb(L,te),jt=new X3(L,te,t,tt),yt=new Nb(L,te),jt.reversedDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),w=new nM(L),_=new bb,D=new Ob(L,te,yt,_,jt,tt,w),$=new j3(S),J=new oy(L),et=new H3(L,J),X=new tM(L,J,w,et),gt=new sM(L,X,J,et,w),Z=new iM(L,jt,D),st=new q3(_),ot=new Mb(S,$,te,jt,et,st),Rt=new Gb(S,_),Pt=new wb,K=new Ib(te),I=new G3(S,$,yt,gt,g,l),vt=new Ub(S,gt,jt),lt=new Hb(L,w,jt,yt),dt=new W3(L,te,w),P=new eM(L,te,w),w.programs=ot.programs,S.capabilities=jt,S.extensions=te,S.properties=_,S.renderLists=Pt,S.shadowMap=vt,S.state=yt,S.info=w}nt(),y!==kn&&(x=new aM(y,n.width,n.height,s,r));let Y=new Sf(S,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=te.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=te.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(v){v!==void 0&&(Ot=v,this.setSize(mt,pt,!1))},this.getSize=function(v){return v.set(mt,pt)},this.setSize=function(v,F,W=!0){if(Y.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=v,pt=F,n.width=Math.floor(v*Ot),n.height=Math.floor(F*Ot),W===!0&&(n.style.width=v+"px",n.style.height=F+"px"),x!==null&&x.setSize(n.width,n.height),this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(mt*Ot,pt*Ot).floor()},this.setDrawingBufferSize=function(v,F,W){mt=v,pt=F,Ot=W,n.width=Math.floor(v*W),n.height=Math.floor(F*W),this.setViewport(0,0,v,F)},this.setEffects=function(v){if(y===kn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let F=0;F<v.length;F++)if(v[F].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(V)},this.getViewport=function(v){return v.copy(Q)},this.setViewport=function(v,F,W,k){v.isVector4?Q.set(v.x,v.y,v.z,v.w):Q.set(v,F,W,k),yt.viewport(V.copy(Q).multiplyScalar(Ot).round())},this.getScissor=function(v){return v.copy(rt)},this.setScissor=function(v,F,W,k){v.isVector4?rt.set(v.x,v.y,v.z,v.w):rt.set(v,F,W,k),yt.scissor(B.copy(rt).multiplyScalar(Ot).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(v){yt.setScissorTest(at=v)},this.setOpaqueSort=function(v){le=v},this.setTransparentSort=function(v){re=v},this.getClearColor=function(v){return v.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,W=!0){let k=0;if(v){let O=!1;if(z!==null){let ht=z.texture.format;O=m.has(ht)}if(O){let ht=z.texture.type,_t=p.has(ht),ut=I.getClearColor(),bt=I.getClearAlpha(),At=ut.r,Vt=ut.g,Wt=ut.b;_t?(b[0]=At,b[1]=Vt,b[2]=Wt,b[3]=bt,L.clearBufferuiv(L.COLOR,0,b)):(T[0]=At,T[1]=Vt,T[2]=Wt,T[3]=bt,L.clearBufferiv(L.COLOR,0,T))}else k|=L.COLOR_BUFFER_BIT}F&&(k|=L.DEPTH_BUFFER_BIT),W&&(k|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&L.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Mt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",me,!1),I.dispose(),Pt.dispose(),K.dispose(),_.dispose(),$.dispose(),gt.dispose(),et.dispose(),lt.dispose(),ot.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",kf),Y.removeEventListener("sessionend",zf),Ps.stop()};function Mt(v){v.preventDefault(),nf("WebGLRenderer: Context Lost."),q=!0}function zt(){nf("WebGLRenderer: Context Restored."),q=!1;let v=w.autoReset,F=vt.enabled,W=vt.autoUpdate,k=vt.needsUpdate,O=vt.type;nt(),w.autoReset=v,vt.enabled=F,vt.autoUpdate=W,vt.needsUpdate=k,vt.type=O}function me(v){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function oe(v){let F=v.target;F.removeEventListener("dispose",oe),Ii(F)}function Ii(v){Pi(v),_.remove(v)}function Pi(v){let F=_.get(v).programs;F!==void 0&&(F.forEach(function(W){ot.releaseProgram(W)}),v.isShaderMaterial&&ot.releaseShaderCache(v))}this.renderBufferDirect=function(v,F,W,k,O,ht){F===null&&(F=Jt);let _t=O.isMesh&&O.matrixWorld.determinant()<0,ut=f_(v,F,W,k,O);yt.setMaterial(k,_t);let bt=W.index,At=1;if(k.wireframe===!0){if(bt=X.getWireframeAttribute(W),bt===void 0)return;At=2}let Vt=W.drawRange,Wt=W.attributes.position,It=Vt.start*At,ce=(Vt.start+Vt.count)*At;ht!==null&&(It=Math.max(It,ht.start*At),ce=Math.min(ce,(ht.start+ht.count)*At)),bt!==null?(It=Math.max(It,0),ce=Math.min(ce,bt.count)):Wt!=null&&(It=Math.max(It,0),ce=Math.min(ce,Wt.count));let Ie=ce-It;if(Ie<0||Ie===1/0)return;et.setup(O,k,ut,W,bt);let Ae,he=dt;if(bt!==null&&(Ae=J.get(bt),he=P,he.setIndex(Ae)),O.isMesh)k.wireframe===!0?(yt.setLineWidth(k.wireframeLinewidth*pe()),he.setMode(L.LINES)):he.setMode(L.TRIANGLES);else if(O.isLine){let nn=k.linewidth;nn===void 0&&(nn=1),yt.setLineWidth(nn*pe()),O.isLineSegments?he.setMode(L.LINES):O.isLineLoop?he.setMode(L.LINE_LOOP):he.setMode(L.LINE_STRIP)}else O.isPoints?he.setMode(L.POINTS):O.isSprite&&he.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)co("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))he.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let nn=O._multiDrawStarts,St=O._multiDrawCounts,Mn=O._multiDrawCount,ee=bt?J.get(bt).bytesPerElement:1,jn=_.get(k).currentProgram.getUniforms();for(let hi=0;hi<Mn;hi++)jn.setValue(L,"_gl_DrawID",hi),he.render(nn[hi]/ee,St[hi])}else if(O.isInstancedMesh)he.renderInstances(It,Ie,O.count);else if(W.isInstancedBufferGeometry){let nn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,St=Math.min(W.instanceCount,nn);he.renderInstances(It,Ie,St)}else he.render(It,Ie)};function Bf(v,F,W){v.transparent===!0&&v.side===Ei&&v.forceSinglePass===!1?(v.side=mn,v.needsUpdate=!0,Oo(v,F,W),v.side=Yi,v.needsUpdate=!0,Oo(v,F,W),v.side=Ei):Oo(v,F,W)}this.compile=function(v,F,W=null){W===null&&(W=v),E=K.get(W),E.init(F),A.push(E),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),v!==W&&v.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),E.setupLights();let k=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ht=O.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){let ut=ht[_t];Bf(ut,W,O),k.add(ut)}else Bf(ht,W,O),k.add(ht)}),E=A.pop(),k},this.compileAsync=function(v,F,W=null){let k=this.compile(v,F,W);return new Promise(O=>{function ht(){if(k.forEach(function(_t){_.get(_t).currentProgram.isReady()&&k.delete(_t)}),k.size===0){O(v);return}setTimeout(ht,10)}te.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ih=null;function d_(v){Ih&&Ih(v)}function kf(){Ps.stop()}function zf(){Ps.start()}let Ps=new z1;Ps.setAnimationLoop(d_),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(v){Ih=v,Y.setAnimationLoop(v),v===null?Ps.stop():Ps.start()},Y.addEventListener("sessionstart",kf),Y.addEventListener("sessionend",zf),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;let W=Y.enabled===!0&&Y.isPresenting===!0,k=x!==null&&(z===null||W)&&x.begin(S,z);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,F,z),E=K.get(v,A.length),E.init(F),A.push(E),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Bt.setFromProjectionMatrix(Te,ai,F.reversedDepth),Ft=this.localClippingEnabled,Ct=st.init(this.clippingPlanes,Ft),M=Pt.get(v,C.length),M.init(),C.push(M),Y.enabled===!0&&Y.isPresenting===!0){let _t=S.xr.getDepthSensingMesh();_t!==null&&Ph(_t,F,-1/0,S.sortObjects)}Ph(v,F,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(le,re),kt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,kt&&I.addToRenderList(M,v),this.info.render.frame++,Ct===!0&&st.beginShadows();let O=E.state.shadowsArray;if(vt.render(O,v,F),Ct===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset(),(k&&x.hasRenderPass())===!1){let _t=M.opaque,ut=M.transmissive;if(E.setupLights(),F.isArrayCamera){let bt=F.cameras;if(ut.length>0)for(let At=0,Vt=bt.length;At<Vt;At++){let Wt=bt[At];Gf(_t,ut,v,Wt)}kt&&I.render(v);for(let At=0,Vt=bt.length;At<Vt;At++){let Wt=bt[At];Vf(M,v,Wt,Wt.viewport)}}else ut.length>0&&Gf(_t,ut,v,F),kt&&I.render(v),Vf(M,v,F)}z!==null&&N===0&&(D.updateMultisampleRenderTarget(z),D.updateRenderTargetMipmap(z)),k&&x.end(S),v.isScene===!0&&v.onAfterRender(S,v,F),et.resetDefaultState(),H=-1,G=null,A.pop(),A.length>0?(E=A[A.length-1],Ct===!0&&st.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?M=C[C.length-1]:M=null};function Ph(v,F,W,k){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(F);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Bt.intersectsSprite(v)){k&&$t.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Te);let _t=gt.update(v),ut=v.material;ut.visible&&M.push(v,_t,ut,W,$t.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Bt.intersectsObject(v))){let _t=gt.update(v),ut=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),$t.copy(v.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),$t.copy(_t.boundingSphere.center)),$t.applyMatrix4(v.matrixWorld).applyMatrix4(Te)),Array.isArray(ut)){let bt=_t.groups;for(let At=0,Vt=bt.length;At<Vt;At++){let Wt=bt[At],It=ut[Wt.materialIndex];It&&It.visible&&M.push(v,_t,It,W,$t.z,Wt)}}else ut.visible&&M.push(v,_t,ut,W,$t.z,null)}}let ht=v.children;for(let _t=0,ut=ht.length;_t<ut;_t++)Ph(ht[_t],F,W,k)}function Vf(v,F,W,k){let{opaque:O,transmissive:ht,transparent:_t}=v;E.setupLightsView(W),Ct===!0&&st.setGlobalState(S.clippingPlanes,W),k&&yt.viewport(V.copy(k)),O.length>0&&No(O,F,W),ht.length>0&&No(ht,F,W),_t.length>0&&No(_t,F,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Gf(v,F,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let It=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new pn(1,1,{generateMipmaps:!0,type:It?Zn:kn,minFilter:Ts,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ht=E.state.transmissionRenderTarget[k.id],_t=k.viewport||V;ht.setSize(_t.z*S.transmissionResolutionScale,_t.w*S.transmissionResolutionScale);let ut=S.getRenderTarget(),bt=S.getActiveCubeFace(),At=S.getActiveMipmapLevel();S.setRenderTarget(ht),S.getClearColor(j),ft=S.getClearAlpha(),ft<1&&S.setClearColor(16777215,.5),S.clear(),kt&&I.render(W);let Vt=S.toneMapping;S.toneMapping=oi;let Wt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),Ct===!0&&st.setGlobalState(S.clippingPlanes,k),No(v,W,k),D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht),te.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ce=0,Ie=F.length;ce<Ie;ce++){let Ae=F[ce],{object:he,geometry:nn,material:St,group:Mn}=Ae;if(St.side===Ei&&he.layers.test(k.layers)){let ee=St.side;St.side=mn,St.needsUpdate=!0,Hf(he,W,k,nn,St,Mn),St.side=ee,St.needsUpdate=!0,It=!0}}It===!0&&(D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht))}S.setRenderTarget(ut,bt,At),S.setClearColor(j,ft),Wt!==void 0&&(k.viewport=Wt),S.toneMapping=Vt}function No(v,F,W){let k=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ht=v.length;O<ht;O++){let _t=v[O],{object:ut,geometry:bt,group:At}=_t,Vt=_t.material;Vt.allowOverride===!0&&k!==null&&(Vt=k),ut.layers.test(W.layers)&&Hf(ut,F,W,bt,Vt,At)}}function Hf(v,F,W,k,O,ht){v.onBeforeRender(S,F,W,k,O,ht),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(S,F,W,k,v,ht),O.transparent===!0&&O.side===Ei&&O.forceSinglePass===!1?(O.side=mn,O.needsUpdate=!0,S.renderBufferDirect(W,F,k,O,v,ht),O.side=Yi,O.needsUpdate=!0,S.renderBufferDirect(W,F,k,O,v,ht),O.side=Ei):S.renderBufferDirect(W,F,k,O,v,ht),v.onAfterRender(S,F,W,k,O,ht)}function Oo(v,F,W){F.isScene!==!0&&(F=Jt);let k=_.get(v),O=E.state.lights,ht=E.state.shadowsArray,_t=O.state.version,ut=ot.getParameters(v,O.state,ht,F,W),bt=ot.getProgramCacheKey(ut),At=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,k.fog=F.fog;let Vt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=$.get(v.envMap||k.environment,Vt),k.envMapRotation=k.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,At===void 0&&(v.addEventListener("dispose",oe),At=new Map,k.programs=At);let Wt=At.get(bt);if(Wt!==void 0){if(k.currentProgram===Wt&&k.lightsStateVersion===_t)return Xf(v,ut),Wt}else ut.uniforms=ot.getUniforms(v),v.onBeforeCompile(ut,S),Wt=ot.acquireProgram(ut,bt),At.set(bt,Wt),k.uniforms=ut.uniforms;let It=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=st.uniform),Xf(v,ut),k.needsLights=m_(v),k.lightsStateVersion=_t,k.needsLights&&(It.ambientLightColor.value=O.state.ambient,It.lightProbe.value=O.state.probe,It.directionalLights.value=O.state.directional,It.directionalLightShadows.value=O.state.directionalShadow,It.spotLights.value=O.state.spot,It.spotLightShadows.value=O.state.spotShadow,It.rectAreaLights.value=O.state.rectArea,It.ltc_1.value=O.state.rectAreaLTC1,It.ltc_2.value=O.state.rectAreaLTC2,It.pointLights.value=O.state.point,It.pointLightShadows.value=O.state.pointShadow,It.hemisphereLights.value=O.state.hemi,It.directionalShadowMatrix.value=O.state.directionalShadowMatrix,It.spotLightMatrix.value=O.state.spotLightMatrix,It.spotLightMap.value=O.state.spotLightMap,It.pointShadowMatrix.value=O.state.pointShadowMatrix),k.currentProgram=Wt,k.uniformsList=null,Wt}function Wf(v){if(v.uniformsList===null){let F=v.currentProgram.getUniforms();v.uniformsList=Ma.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function Xf(v,F){let W=_.get(v);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function f_(v,F,W,k,O){F.isScene!==!0&&(F=Jt),D.resetTextureUnits();let ht=F.fog,_t=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?F.environment:null,ut=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:tr,bt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,At=$.get(k.envMap||_t,bt),Vt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),It=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Ie=!!W.morphAttributes.color,Ae=oi;k.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ae=S.toneMapping);let he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nn=he!==void 0?he.length:0,St=_.get(k),Mn=E.state.lights;if(Ct===!0&&(Ft===!0||v!==G)){let Ye=v===G&&k.id===H;st.setState(k,v,Ye)}let ee=!1;k.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Mn.state.version||St.outputColorSpace!==ut||O.isBatchedMesh&&St.batching===!1||!O.isBatchedMesh&&St.batching===!0||O.isBatchedMesh&&St.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&St.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&St.instancing===!1||!O.isInstancedMesh&&St.instancing===!0||O.isSkinnedMesh&&St.skinning===!1||!O.isSkinnedMesh&&St.skinning===!0||O.isInstancedMesh&&St.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&St.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&St.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&St.instancingMorph===!1&&O.morphTexture!==null||St.envMap!==At||k.fog===!0&&St.fog!==ht||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==st.numPlanes||St.numIntersection!==st.numIntersection)||St.vertexAlphas!==Vt||St.vertexTangents!==Wt||St.morphTargets!==It||St.morphNormals!==ce||St.morphColors!==Ie||St.toneMapping!==Ae||St.morphTargetsCount!==nn)&&(ee=!0):(ee=!0,St.__version=k.version);let jn=St.currentProgram;ee===!0&&(jn=Oo(k,F,O));let hi=!1,Ls=!1,fr=!1,de=jn.getUniforms(),je=St.uniforms;if(yt.useProgram(jn.program)&&(hi=!0,Ls=!0,fr=!0),k.id!==H&&(H=k.id,Ls=!0),hi||G!==v){yt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),de.setValue(L,"projectionMatrix",v.projectionMatrix),de.setValue(L,"viewMatrix",v.matrixWorldInverse);let ts=de.map.cameraPosition;ts!==void 0&&ts.setValue(L,Xt.setFromMatrixPosition(v.matrixWorld)),jt.logarithmicDepthBuffer&&de.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&de.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),G!==v&&(G=v,Ls=!0,fr=!0)}if(St.needsLights&&(Mn.state.directionalShadowMap.length>0&&de.setValue(L,"directionalShadowMap",Mn.state.directionalShadowMap,D),Mn.state.spotShadowMap.length>0&&de.setValue(L,"spotShadowMap",Mn.state.spotShadowMap,D),Mn.state.pointShadowMap.length>0&&de.setValue(L,"pointShadowMap",Mn.state.pointShadowMap,D)),O.isSkinnedMesh){de.setOptional(L,O,"bindMatrix"),de.setOptional(L,O,"bindMatrixInverse");let Ye=O.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),de.setValue(L,"boneTexture",Ye.boneTexture,D))}O.isBatchedMesh&&(de.setOptional(L,O,"batchingTexture"),de.setValue(L,"batchingTexture",O._matricesTexture,D),de.setOptional(L,O,"batchingIdTexture"),de.setValue(L,"batchingIdTexture",O._indirectTexture,D),de.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&de.setValue(L,"batchingColorTexture",O._colorsTexture,D));let Ki=W.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&Z.update(O,W,jn),(Ls||St.receiveShadow!==O.receiveShadow)&&(St.receiveShadow=O.receiveShadow,de.setValue(L,"receiveShadow",O.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&F.environment!==null&&(je.envMapIntensity.value=F.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Xb()),Ls&&(de.setValue(L,"toneMappingExposure",S.toneMappingExposure),St.needsLights&&p_(je,fr),ht&&k.fog===!0&&Rt.refreshFogUniforms(je,ht),Rt.refreshMaterialUniforms(je,k,Ot,pt,E.state.transmissionRenderTarget[v.id]),Ma.upload(L,Wf(St),je,D)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ma.upload(L,Wf(St),je,D),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&de.setValue(L,"center",O.center),de.setValue(L,"modelViewMatrix",O.modelViewMatrix),de.setValue(L,"normalMatrix",O.normalMatrix),de.setValue(L,"modelMatrix",O.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Ye=k.uniformsGroups;for(let ts=0,pr=Ye.length;ts<pr;ts++){let qf=Ye[ts];lt.update(qf,jn),lt.bind(qf,jn)}}return jn}function p_(v,F){v.ambientLightColor.needsUpdate=F,v.lightProbe.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function m_(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(v,F,W){let k=_.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),_.get(v.texture).__webglTexture=F,_.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){let W=_.get(v);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let g_=L.createFramebuffer();this.setRenderTarget=function(v,F=0,W=0){z=v,R=F,N=W;let k=null,O=!1,ht=!1;if(v){let ut=_.get(v);if(ut.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(L.FRAMEBUFFER,ut.__webglFramebuffer),V.copy(v.viewport),B.copy(v.scissor),it=v.scissorTest,yt.viewport(V),yt.scissor(B),yt.setScissorTest(it),H=-1;return}else if(ut.__webglFramebuffer===void 0)D.setupRenderTarget(v);else if(ut.__hasExternalTextures)D.rebindTextures(v,_.get(v.texture).__webglTexture,_.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Vt=v.depthTexture;if(ut.__boundDepthTexture!==Vt){if(Vt!==null&&_.has(Vt)&&(v.width!==Vt.image.width||v.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(v)}}let bt=v.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ht=!0);let At=_.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(At[F])?k=At[F][W]:k=At[F],O=!0):v.samples>0&&D.useMultisampledRTT(v)===!1?k=_.get(v).__webglMultisampledFramebuffer:Array.isArray(At)?k=At[W]:k=At,V.copy(v.viewport),B.copy(v.scissor),it=v.scissorTest}else V.copy(Q).multiplyScalar(Ot).floor(),B.copy(rt).multiplyScalar(Ot).floor(),it=at;if(W!==0&&(k=g_),yt.bindFramebuffer(L.FRAMEBUFFER,k)&&yt.drawBuffers(v,k),yt.viewport(V),yt.scissor(B),yt.setScissorTest(it),O){let ut=_.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ut.__webglTexture,W)}else if(ht){let ut=F;for(let bt=0;bt<v.textures.length;bt++){let At=_.get(v.textures[bt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+bt,At.__webglTexture,W,ut)}}else if(v!==null&&W!==0){let ut=_.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,W)}H=-1},this.readRenderTargetPixels=function(v,F,W,k,O,ht,_t,ut=0){if(!(v&&v.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=_.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){yt.bindFramebuffer(L.FRAMEBUFFER,bt);try{let At=v.textures[ut],Vt=At.format,Wt=At.type;if(v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ut),!jt.textureFormatReadable(Vt)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Wt)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=v.width-k&&W>=0&&W<=v.height-O&&L.readPixels(F,W,k,O,tt.convert(Vt),tt.convert(Wt),ht)}finally{let At=z!==null?_.get(z).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(v,F,W,k,O,ht,_t,ut=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=_.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(F>=0&&F<=v.width-k&&W>=0&&W<=v.height-O){yt.bindFramebuffer(L.FRAMEBUFFER,bt);let At=v.textures[ut],Vt=At.format,Wt=At.type;if(v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ut),!jt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.bufferData(L.PIXEL_PACK_BUFFER,ht.byteLength,L.STREAM_READ),L.readPixels(F,W,k,O,tt.convert(Vt),tt.convert(Wt),0);let ce=z!==null?_.get(z).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ce);let Ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await f1(L,Ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ht),L.deleteBuffer(It),L.deleteSync(Ie),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,W=0){let k=Math.pow(2,-W),O=Math.floor(v.image.width*k),ht=Math.floor(v.image.height*k),_t=F!==null?F.x:0,ut=F!==null?F.y:0;D.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,_t,ut,O,ht),yt.unbindTexture()};let __=L.createFramebuffer(),x_=L.createFramebuffer();this.copyTextureToTexture=function(v,F,W=null,k=null,O=0,ht=0){let _t,ut,bt,At,Vt,Wt,It,ce,Ie,Ae=v.isCompressedTexture?v.mipmaps[ht]:v.image;if(W!==null)_t=W.max.x-W.min.x,ut=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,At=W.min.x,Vt=W.min.y,Wt=W.isBox3?W.min.z:0;else{let je=Math.pow(2,-O);_t=Math.floor(Ae.width*je),ut=Math.floor(Ae.height*je),v.isDataArrayTexture?bt=Ae.depth:v.isData3DTexture?bt=Math.floor(Ae.depth*je):bt=1,At=0,Vt=0,Wt=0}k!==null?(It=k.x,ce=k.y,Ie=k.z):(It=0,ce=0,Ie=0);let he=tt.convert(F.format),nn=tt.convert(F.type),St;F.isData3DTexture?(D.setTexture3D(F,0),St=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),St=L.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),St=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Mn=L.getParameter(L.UNPACK_ROW_LENGTH),ee=L.getParameter(L.UNPACK_IMAGE_HEIGHT),jn=L.getParameter(L.UNPACK_SKIP_PIXELS),hi=L.getParameter(L.UNPACK_SKIP_ROWS),Ls=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,At),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);let fr=v.isDataArrayTexture||v.isData3DTexture,de=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){let je=_.get(v),Ki=_.get(F),Ye=_.get(je.__renderTarget),ts=_.get(Ki.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Ye.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let pr=0;pr<bt;pr++)fr&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_.get(v).__webglTexture,O,Wt+pr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_.get(F).__webglTexture,ht,Ie+pr)),L.blitFramebuffer(At,Vt,_t,ut,It,ce,_t,ut,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||_.has(v)){let je=_.get(v),Ki=_.get(F);yt.bindFramebuffer(L.READ_FRAMEBUFFER,__),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,x_);for(let Ye=0;Ye<bt;Ye++)fr?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,O,Wt+Ye):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,O),de?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ki.__webglTexture,ht,Ie+Ye):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ki.__webglTexture,ht),O!==0?L.blitFramebuffer(At,Vt,_t,ut,It,ce,_t,ut,L.COLOR_BUFFER_BIT,L.NEAREST):de?L.copyTexSubImage3D(St,ht,It,ce,Ie+Ye,At,Vt,_t,ut):L.copyTexSubImage2D(St,ht,It,ce,At,Vt,_t,ut);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else de?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(St,ht,It,ce,Ie,_t,ut,bt,he,nn,Ae.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(St,ht,It,ce,Ie,_t,ut,bt,he,Ae.data):L.texSubImage3D(St,ht,It,ce,Ie,_t,ut,bt,he,nn,Ae):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ht,It,ce,_t,ut,he,nn,Ae.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ht,It,ce,Ae.width,Ae.height,he,Ae.data):L.texSubImage2D(L.TEXTURE_2D,ht,It,ce,_t,ut,he,nn,Ae);L.pixelStorei(L.UNPACK_ROW_LENGTH,Mn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ee),L.pixelStorei(L.UNPACK_SKIP_PIXELS,jn),L.pixelStorei(L.UNPACK_SKIP_ROWS,hi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ls),ht===0&&F.generateMipmaps&&L.generateMipmap(St),yt.unbindTexture()},this.initRenderTarget=function(v){_.get(v).__webglFramebuffer===void 0&&D.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?D.setTextureCube(v,0):v.isData3DTexture?D.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?D.setTexture2DArray(v,0):D.setTexture2D(v,0),yt.unbindTexture()},this.resetState=function(){R=0,N=0,z=null,yt.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Qt._getUnpackColorSpace()}};var q1=1e6,hr=1e3,qb=new Zi(2,2),wf=new nr,Yb=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,X1=`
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
  }`;function Tf(e,t,n=!1){let i=new _s,s=new xe({glslVersion:xa,uniforms:t,vertexShader:Yb,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:n?gn:$n,transparent:n}),r=new ln(qb,s);return r.frustumCulled=!1,i.add(r),i}function Af(e,t,n){return new pn(e,t,{depthBuffer:!1,...n})}var Th=class{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new U(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new U(.69,.11,.34)},uHigh:{value:new U(1,.73,.4)},uPositions:{value:null}};let n=t.getContext();this.gpu=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>Af(hr,hr,{type:Zn,minFilter:Ue,magFilter:Ue})),t.setRenderTarget(this.buffers[0]),this.gpu=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(s=>s.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=Tf(`${X1}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${hr} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new _s,this.glowScene.add(this.glow),this.glowBuffer=Af(1,1),this.blurBuffer=Af(1,1);let i=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Yt}},this.spread=Tf(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Yt}},this.composite=Tf(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(t){let n=new bo;n.setAttribute("position",new fe(new Float32Array(3),3)),n.instanceCount=0;let i={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},s=new xe({uniforms:i,glslVersion:xa,transparent:!0,blending:gn,depthTest:!1,depthWrite:!1,vertexShader:`${X1}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${hr}, index / ${hr}), 0) : target(id, noise);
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
        }`}),r=new On(n,s);return r.frustumCulled=!1,r}resize(t,n,i,s){this.uniforms.uDpr.value=i,this.glow.material.uniforms.uGlowDpr.value=s*i,this.glowBuffer.setSize(Math.ceil(t*i*s),Math.ceil(n*i*s)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,n,i,s,r){let a=this.renderer;if(this.gpu){let o=this.buffers[this.index];o.scissor.set(0,0,hr,Math.ceil(i/hr)),o.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,a.setRenderTarget(o),a.render(this.simulation,wf),this.uniforms.uPositions.value=o.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(s),a.setRenderTarget(this.glowBuffer),a.render(this.glowScene,n),a.setRenderTarget(this.blurBuffer),a.render(this.spread,wf),a.setRenderTarget(null),a.render(t,n),a.autoClear=!1,a.render(this.composite,wf),a.autoClear=!0}};var $b=Math.PI*2;function Ef(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function Zb(e){let t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}var Do=Array.from({length:257},(e,t)=>Zb(t/256*$b)),ur=[0];for(let e=1;e<Do.length;e++){let[t,n]=Do[e],[i,s]=Do[e-1];ur.push(ur[e-1]+Math.hypot(t-i,n-s))}function Y1(e){let t=e*ur[256],n=0,i=256;for(;i-n>1;){let r=n+i>>>1;ur[r]<t?n=r:i=r}let s=(t-ur[n])/(ur[i]-ur[n]);return Do[n].map((r,a)=>r+(Do[i][a]-r)*s)}function $1(){let e=Ef(2736),t=520,n=new Float32Array(t*3),i=new Float32Array(t);for(let o=0;o<t;o++)n.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],o*3),i[o]=e()**4;let s=new ze;s.setAttribute("position",new fe(n,3)),s.setAttribute("aSize",new fe(i,1));let r=new xe({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:gn,vertexShader:`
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
    `}),a=new On(s,r);return a.frustumCulled=!1,a}var Cf=2*Math.PI,Z1=Array.from({length:10},(e,t)=>{let n=t*Cf/10,i=t%2?.39:1;return[Math.sin(n)*i,Math.cos(n)*i]});function Qb(e){let t=e()*10,n=Z1[Math.floor(t)],i=Z1[(Math.floor(t)+1)%10],s=t%1,r=e()<.55?.87+e()*.13:Math.sqrt(e());return[(n[0]+(i[0]-n[0])*s)*r,(n[1]+(i[1]-n[1])*s)*r]}function Jb(e){let t=e()*Cf,n=Math.sqrt(e());return[Math.sin(t)**3*n,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2)/16*n]}function jb(e){let t=Math.floor(e()*6)*Cf/6,n=0,i=e();if(e()<.65){let s=e()*.32;i=(e()<.52?.42:.65)+s*.65,n=s*(e()<.5?1:-1)}return n+=(e()-.5)*.06,[Math.sin(t)*i+Math.cos(t)*n,Math.cos(t)*i-Math.sin(t)*n]}function Rf(e,t,n=1450){let i=Ef(937153),s=new Float32Array((n+1)*3),r=new Float32Array(n+1),a=e==="heart"?Jb:e==="snowflake"?jb:Qb;r[0]=-1;for(let l=1;l<=n;l++){let[c,u]=e==="custom"&&t?.length?t[Math.floor(i()*t.length)]:a(i);s.set([c,u,(i()-.5)*.012],l*3),r[l]=i()}let o=new ze;return o.setAttribute("position",new fe(s,3)),o.setAttribute("seed",new fe(r,1)),o}function If(e,t){let n=new xe({transparent:!0,depthWrite:!1,depthTest:!1,blending:gn,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new U(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),i=new On(Rf(e,null,t),n);return i.frustumCulled=!1,i}function Pf(e,t,n){let i=9241,s=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(e*t);for(let o=0;o<e;o++)r.set(n(s),o*t);let a=new ze;return a.setAttribute("position",new fe(new Float32Array(e*3),3)),a.setAttribute("seed",new fe(r,t)),a}function Lf(e,t,n,i){let s=new On(e,new xe({uniforms:t,vertexShader:n,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn}));return s.frustumCulled=!1,s}var Df=1100;function Q1(){let e=Pf(Df,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return Lf(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function J1(){let e=Pf(64,4,t=>[t()*6.2832,.35+t()*.55,t(),t()]);return Lf(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new U(1,.5,.6)},uHigh:{value:new U(1,.85,.6)}},`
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
    }`)}function j1(){let e=Pf(900,4,t=>{let n=t()*1.7-.7,i=t()*6.2832,s=Math.sqrt(1-n*n);return[Math.cos(i)*s,n,Math.sin(i)*s,t()]});return Lf(e,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new U(0,3.5,0)}},`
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
    }`)}var Fo=1450,e_=3850,Uo=Fo+e_+450,Kb={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},K1=13.85,{clamp:Cs,damp:Sa,lerp:t_,smoothstep:Rs}=rr;function tS(){let t=new ze;t.setAttribute("position",new fe(new Float32Array(2800*3),3)),t.setAttribute("seed",new fe(Float32Array.from({length:2800},(s,r)=>r),1));let n=new xe({transparent:!0,depthWrite:!1,depthTest:!1,blending:gn,uniforms:{build:{value:0},dpr:{value:1},alpha:{value:1}},vertexShader:`attribute float seed;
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
      }`}),i=new On(t,n);return i.frustumCulled=!1,i}function eS(){let e=new ln(new Zi(8.25,8.25),new xe({transparent:!0,depthWrite:!1,blending:gn,uniforms:{alpha:{value:1},hue:{value:new U(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-3.42,e.scale.y=.68,e}var Ah=class{constructor(t,n,i={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.renderer=new bh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new _s,this.camera=new on(35,1,.1,75),this.field=new Th(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new U(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new Xi,this.world.add(this.display),this.air=$1(),this.world.add(this.air),this.ground=eS(),this.wakes=tS(),this.stars=Array.from({length:5},()=>If("star",350)),this.topper=If("heart"),this.swirl=Q1(),this.streaks=J1(),this.burst=j1(),this.fx=[this.swirl,this.streaks,this.burst],this.display.add(this.ground,this.swirl,this.field.points,this.streaks,this.wakes,...this.stars,this.topper,this.burst),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.orbit=new Yt,this.orbitGoal=new Yt,this.cameraDistance=K1,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=i.fixedCount||56e3,this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.photoPosition=new U,this.started=this.previous=performance.now(),this.resize(),new ResizeObserver(()=>this.resize()).observe(t),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(s=>this.frame(s))}setTopper(t,n){this.topper.geometry.dispose(),this.topper.geometry=Rf(t,n)}setColors(t,n=!1){for(let[i,s]of[this.low,this.high].entries()){let r=Number.parseInt(t[i].slice(1),16);s.set((r>>16)/255,(r>>8&255)/255,(r&255)/255)}n&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){this.state=t,this.targetWeights.fromArray(Kb[t])}setBackground(t){this.snow=+(t==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=this.orbitGoal.y=0}orbitBy(t,n){this.orbitGoal.x=Cs(this.orbitGoal.x-t*3.9,-2.1,2.1),this.orbitGoal.y=Cs(this.orbitGoal.y+n*2.3,-.23,.35)}scaleBy(t){this.scaleTarget=Cs(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=Cs(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(n=>({button:n,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,n){let i;for(let s of this.orbs)s.active&&Math.hypot(t-s.x,n-s.y)<=s.radius+11&&(!i||s.depth<i.depth)&&(i=s);return i?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();let t=Math.min(devicePixelRatio,1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(t*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.wakes.material.uniforms.dpr.value=this.dpr;for(let n of[...this.stars,this.topper])n.material.uniforms.dpr.value=this.dpr;for(let n of this.fx)n.material.uniforms.uDpr.value=this.dpr}adapt(t,n){if(this.settings.fixedCount||t<=0||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||n-(this.lastQuality??this.started)<275))return;this.lastQuality=n,this.intervals.sort((o,l)=>o-l);let i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;let s=this.dprScale,r=this.bloomScale,a=this.field.gpu?q1:3e5;i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=n+950):i<17.65&&n>(this.slowUntil||0)&&(this.count=Math.min(a,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(s!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(t){if(document.hidden)return;let n=t-this.previous,i=Cs(n/1e3,0,.05);this.previous=t;let s=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,a=this.reduced?2:Cs((r-Fo)/e_*1.1,-.07,2);this.adapt(n,t),this.cameraDistance=Sa(this.cameraDistance,K1*this.zoom*Math.max(1,.8/this.camera.aspect),7,i),this.orbit.x=Sa(this.orbit.x,this.orbitGoal.x,9,i),this.orbit.y=Sa(this.orbit.y,this.orbitGoal.y,9,i);let o=.1+this.orbit.y,l=this.cameraDistance*Math.cos(o);this.camera.position.set(Math.sin(this.orbit.x)*l,Math.sin(o)*this.cameraDistance,Math.cos(this.orbit.x)*l),this.camera.lookAt(0,.04,0),this.camera.updateMatrixWorld(),this.gestureScale=Sa(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);let c=this.reduced?1:1-Math.exp(-4.5*i);this.weights.lerp(this.targetWeights,c),this.turn=Sa(this.turn,s*.068+this.pointer*.33,3.1,i);let u=this.field.uniforms;u.uBuild.value=a,u.uTime.value=s,u.uTurn.value=this.turn,u.uLow.value.lerp(this.low,c),u.uHigh.value.lerp(this.high,c),this.air.material.uniforms.uTime.value=s,this.air.material.uniforms.uSnow.value=Sa(this.air.material.uniforms.uSnow.value,this.snow,2,i);let d=this.ground.material.uniforms;d.hue.value.copy(u.uLow.value).lerp(u.uHigh.value,.38),d.alpha.value=(.3+.7*this.weights.x)*Rs(a,-.045,.18),d.time.value=s,this.updateStars(s,a),this.updateEffects(s,a,r,i),this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(s),this.onFrame?.(t,i,r)}updateStars(t,n){let i=n>-.046&&n<1.15,s=Rs(n,-.045,.03)*(1-Rs(n,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.build.value=n,this.wakes.material.uniforms.alpha.value=s;for(let[o,l]of this.stars.entries()){let c=Cs(n-o*.034,0,1),u=n*Math.PI*6.5+o*Math.PI*.4+.6,d=(2.9*(1-c)**.84+.07)*(1-Rs(n,1.05,1.14)),h=Rs(n,-.045,.034);l.visible=i,l.position.set(t_((o-2)*.32,Math.cos(u)*d,h),t_(-.8,-3.42+6.56*c,h),Math.sin(u)*d*h),l.scale.setScalar(.25+(1-c)*.075),l.rotation.set(l.position.z*-.017,this.orbit.x,t*.6+o*2.1);let f=l.material.uniforms;f.opacity.value=s,f.time.value=t,f.flare.value=.83,f.tint.value.set(1,.85-o*.053,.49+o*.065)}let r=Rs(n,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.51-(1-r)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.2;let a=this.topper.material.uniforms;a.time.value=t,a.opacity.value=1.65*this.weights.x*r,a.flare.value=.79}updateEffects(t,n,i,s){let r=this.weights.x,a=Rs(n,1,1.3)*r,o=Cs(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(Df*o));let l=this.swirl.material.uniforms;l.uTime.value=t,l.uAlpha.value=Rs(n,.15,.9),l.uFocus.value=this.cameraDistance;let c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=a,c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&n>=1.07&&this.burstAt===void 0&&(this.burstAt=t);let u=this.burst.material.uniforms,d=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=d>=0&&d<4.5,u.uTime.value=d,u.uClock.value=t,u.uOrigin.value.set(0,3.5,0)}positionOrbs(t){let n=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(let l of this.orbs)l.active=!1,l.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;let s=this.weights.y/Math.max(i,.001),r=Math.ceil(Math.sqrt(n*1.55)),a=Math.ceil(n/r),o=this.height/(2*Math.tan(Math.PI*35/360)*this.cameraDistance);for(let l=0;l<n;l++){let c=this.orbs[l],u=Math.floor(l/r),d=l%r,h=Math.min(r,n-u*r),f=l*2.39996,[g,y]=Y1((l+.53)/n),m=(d-(h-1)/2)*Math.min(2.12,7.1/r)+(u%2?.44:-.29)+Math.sin(t*.45+f)*.26,p=((a-1)/2-u)*Math.min(1.58,4.9/a)+Math.sin(t*.74+f)*.27+Math.cos(l*2.12)*.27,b=1.5+Math.cos(f+t*.42)*(.98-s*.65),T=rr.lerp(m,g*.91,s),M=rr.lerp(p,y*.9+.13,s);this.photoPosition.set(T*(.2+i*.8),M*i,b).multiplyScalar(this.gestureScale).project(this.camera);let E=rr.clamp(o*(.32+b/18)*Math.min(1,3.4/Math.sqrt(n)),14,48);c.x=(this.photoPosition.x*.5+.5)*this.width,c.y=(-this.photoPosition.y*.5+.5)*this.height,c.radius=E,c.depth=this.photoPosition.z,c.active=i>.62&&this.state!=="tree";let C=E/45*(.28+i*.72),A=rr.smoothstep(i,.14,.72),x=(l%2===0?-1:1)*(3+l%3*2)*(1-s);c.button.style.transform=`translate3d(${c.x-45}px,${c.y-45}px,0) rotate(${x}deg) scale(${C})`,c.button.style.opacity=A.toFixed(3),c.button.style.zIndex=Math.round((1-c.depth)*1e4)}}};var nS="http://www.w3.org/2000/svg",s_=/[，。！？；、：,.!?;:—…]/u,Ff=/\p{Script=Han}/u,iS=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),r_=e=>Array.from(iS.segment(e),({segment:t})=>t),Eh=document.createElement("canvas").getContext("2d"),a_='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',sS={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},rS={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function dr(e,t={},n){let i=document.createElementNS(nS,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n!==void 0&&(i.textContent=n),i}function n_(e,t,n){Eh.font=`${n}px ${a_}`;let i=[];for(let s of e.split(`
`)){let r="",a=s.match(/\s+|[\p{Script=Han}]|[^\s\p{Script=Han}]+/gu)??[];for(let o of a){r&&Eh.measureText(r+o).width>t&&o.trim()&&(i.push(r.trimEnd()),r="");for(let l of Eh.measureText(o).width>t?r_(o):[o])r&&Eh.measureText(r+l).width>t&&(i.push(r.trimEnd()),r=""),(r||l.trim())&&(r+=l)}i.push(r.trimEnd())}return i}function aS(e,t){let n=t?.[e];if(n)return n.map(r=>r.map(([a,o],l)=>`${l?"L":"M"}${(a/1024).toFixed(3)} ${((900-o)/1024).toFixed(3)}`).join(" "));let i=e.normalize("NFD")[0],s=rS[i]||sS[i?.toLowerCase()];return s?s.split(" M").map((r,a)=>a?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}var i_=e=>s_.test(e)?255:Ff.test(e)?155:/^\s+$/u.test(e)?32:71,oS=0,Ch=class{constructor(t){this.writing=t.querySelector(".letter-writing"),this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++oS,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,n){this.content=t,this.medians=n,this.accessible.textContent=t.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(t=!1){let n=this.viewport.clientWidth-3;if(!this.content||n<100)return;let i=getComputedStyle(this.writing);if(this.writingWidth=parseFloat(i.width),this.writingHeight=parseFloat(i.height),this.viewportHeight=this.viewport.clientHeight,!t&&n===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=n,this.lines=[],this.container.replaceChildren(),this.current=null;let s=dr("svg",{width:n,"aria-hidden":"true"}),r=dr("defs");s.append(r),this.container.append(s);let a=(u,d,h)=>{let f=d==="title",g=Ff.test(u)?Math.min(35,(n-16)/4.8):Math.min(48,(n-16)/5.6),y=Math.min(22,n*.095),m=(f?g:d==="from"?y+2:y)*h;return{title:f,size:m,height:Math.round(m*(f?1.36:1.32))}},o=1;for(;o>.5;o*=.94){let u=8;for(let{text:d,role:h}of this.content){if(!d)continue;let{title:f,size:g,height:y}=a(d,h,o);h==="from"&&(u+=11*o);for(let m of n_(d,n-16,g))u+=m?y:y*.65;f&&(u+=7*o),h==="to"&&(u+=6*o)}if(u<=this.viewportHeight)break}let l=0,c=0;for(let{text:u,role:d}of this.content){if(!u)continue;let{title:h,size:f,height:g}=a(u,d,o);d==="from"&&(l+=11*o);for(let y of n_(u,n-16,f)){if(!y){l+=g*.65,c+=225;continue}let m=`ink-${this.id}-${this.lines.length}`,p=dr("mask",{id:m,x:0,y:l-5,width:n,height:g+15,maskUnits:"userSpaceOnUse"}),b=dr("rect",{x:0,y:l-5,width:0,height:g+15,fill:"white"}),T=dr("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});p.append(b,T),r.append(p);let M=l+f*.9,E=dr("text",{x:8,y:M,"font-family":a_,"font-size":f,class:`ink-${d}`,mask:`url(#${m})`,"xml:space":"preserve"},y);s.append(E);let C=[],A=0;for(let x of r_(y)){let S=E.getNumberOfChars(),q=E.getStartPositionOfChar(Math.min(A,S-1))?.x??8,R=E.getEndPositionOfChar(Math.min(A+x.length-1,S-1))?.x??q+f*.55;C.push({glyph:x,offset:A,start:q,end:R,from:c,duration:i_(x)}),c+=i_(x),A+=x.length}this.lines.push({label:E,completed:b,animated:T,letters:C,y:l,size:f,baseline:M,height:g,end:c,visible:-1}),l+=g,c+=140}h&&(l+=7*o),d==="to"&&(l+=6*o)}s.setAttribute("height",Math.max(18,l+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,n){if(t.animated.replaceChildren(),this.current=n,this.paths=[],this.length=0,!n.glyph.trim())return;let i=Ff.test(n.glyph),s=Math.max(3,n.end-n.start),r=n.start-(i?0:t.size*.1),a=s+(i?0:t.size*.24),o=t.baseline-t.size*(i?.88:.74),l=t.size*(i?1:.8);this.strokeBox={x:r,top:o,width:a,height:l};let c=aS(n.glyph,this.medians);s_.test(n.glyph)&&(c=["M.27 .71Q.68 .68 .64 .94"]);for(let u of c){let d=dr("path",{d:u,transform:`translate(${r} ${o}) scale(${a} ${l})`,"stroke-width":i?.22:.31,visibility:"hidden"});t.animated.append(d);let h=Math.max(.01,d.getTotalLength());d.setAttribute("stroke-dasharray",`${h} ${h+.02}`),this.paths.push({path:d,length:h}),this.length+=h}}setElapsed(t){this.elapsed=t;let n;for(let f of this.lines){if(t>=f.end){f.visible!==f.letters.length&&(f.completed.setAttribute("width",this.width),f.animated.replaceChildren(),f.visible=f.letters.length);continue}let g=f.letters.findIndex(p=>t<p.from+p.duration),y=f.letters[g];if(!y)continue;let m=t>=y.from?g:-1;m!==f.visible&&(f.completed.setAttribute("width",m>0?y.start+f.size*.035:0),f.animated.replaceChildren(),f.visible=m),m>=0&&!n&&(n={line:f,letter:y})}if(!n)return;let{line:i,letter:s}=n;this.current!==s&&this.prepareGlyph(i,s);let r=this.length*Math.min(1,(t-s.from)/s.duration*1.08),a;for(let{path:f,length:g}of this.paths)f.setAttribute("visibility",r>.001?"visible":"hidden"),f.setAttribute("stroke-dashoffset",Math.max(0,g-r)),r>0&&(a={path:f,distance:Math.min(g,r)}),r-=g;if(!a)return;let o=a.path.getPointAtLength(a.distance),{x:l,top:c,width:u,height:d}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:l+o.x*u,y:c+o.y*d};let h=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));h>this.scrollTop&&(this.scrollTop=h,this.viewport.scrollTop=h),this.placeQuill()}placeQuill(){let t=this.tip.x-this.writingWidth,n=this.tip.y-this.scrollTop-this.writingHeight;this.quill.style.transform=`translate3d(calc(${t}px - var(--quill-offset)), calc(${n}px - var(--quill-drop)), 0)`}parkQuill(t=!1){let n=!!this.tip;this.tip=void 0,this.quill.classList.remove("is-writing"),this.quill.classList.toggle("is-leaving",t&&n),(!t||!n)&&this.quill.style.removeProperty("transform")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill(!0)}};var lS={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function Ji(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lS[e]}</svg>`}var Rh=(()=>{let e=20261219;return()=>(e=e*1664525+1013904223>>>0)/4294967296})(),ji=e=>e.toFixed(2);function cS(e){let[t,n,i,s,r,a]=[5,-30,22,-96,74,-150],o=1-e;return{x:o*o*t+2*o*e*i+e*e*r,y:o*o*n+2*o*e*s+e*e*a,dx:2*o*(i-t)+2*e*(r-i),dy:2*o*(s-n)+2*e*(a-s)}}function hS(){let e=[],t=[],n={[-1]:[],1:[]},i=["#f6f1e7","#ece4d6","#ddd2c1","#cbbda8","#b6a58c"];for(let r=0;r<=96;r++){let a=.1+r/96*.9,o=cS(a),l=Math.hypot(o.dx,o.dy),c=o.dx/l,u=o.dy/l,d=(a-.1)/.9,h=Math.sin(Math.PI*Math.min(1,d**.62*1.04))**.8*(1-d**6*.35);for(let f of[-1,1]){let g=-u*f,y=c*f,m=h*(f>0?15.5:10.5)*(.9+Rh()*.18),p=.62+d*.35,b=o.x+(g+c*p)*m,T=o.y+(y+u*p)*m,M=m*(.18+Rh()*.1),E=o.x+g*m*.55+c*(m*p*.3-M),C=o.y+y*m*.55+u*(m*p*.3-M);if(n[f].push([b,T]),(r===37||r===38||r===61)&&f>0)continue;let A=i[Math.min(4,Math.floor(Rh()*2.2+d*2.6))];(d<.14?t:e).push(`<path d="M${ji(o.x)} ${ji(o.y)}Q${ji(E)} ${ji(C)} ${ji(b)} ${ji(T)}" stroke="${A}" opacity="${ji(.5+Rh()*.4)}"/>`)}}let s=[...n[1],...n[-1].reverse()].map(([r,a])=>`${ji(r)} ${ji(a)}`).join("L");return{barbs:e.join(""),fluff:t.join(""),outline:s}}var Uf=hS(),o_=`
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
    <path d="M${Uf.outline}Z" fill="url(#quill-vane)" opacity=".5"/>
    <g fill="none" stroke-width=".5" stroke-linecap="round">${Uf.barbs}</g>
    <g fill="none" stroke-width=".38" stroke-linecap="round" opacity=".75">${Uf.fluff}</g>
    <path d="M5-30Q22-96 74-150" fill="none" stroke="#f7f0e2" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M5.6-30Q22.6-96 74-150" fill="none" stroke="#8c7a62" stroke-width=".45" opacity=".7"/>
    <path d="M.3-.4 2.6-13Q3.4-23 4-31L7-30Q6.4-21 5-12.4Z" fill="url(#quill-barrel)" stroke="#5b4936" stroke-width=".35"/>
    <path d="M0 0 2.3-8.6Q3.6-10.2 4.9-9.2Z" fill="#241a14"/>
    <path d="m.6-1.6 2-5.4" stroke="#c9b48f" stroke-width=".3" opacity=".7"/>
  </svg>`;var Nf=1900,l_={star:["Star","\u7ECF\u5178\u661F\u661F","sparkle"],heart:["Heart topper","\u7231\u5FC3\u6811\u9876","heart"],snowflake:["Snowflake","\u96EA\u82B1","snow"],custom:["My shape","\u81EA\u5B9A\u4E49\u5F62\u72B6","image"]};function Of(e){return e.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function Jn(e,t,n=e){return`<button class="round-action" type="button" id="${e}" data-label="${n}">${Ji(t)}</button>`}function uS(e){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${Ji("sparkle")}<span>Everlight</span></div>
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
          ${Jn("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Ji("sparkle")}
              <select id="gift-palette" data-label="color">${Of([...Object.keys(Aa),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Ji("moon")}
              <select id="gift-background" data-label="background">${Of([...Object.keys(gr),"custom"])}</select>
            </label>
            <label data-label="music">${Ji("volume")}
              <select id="gift-track" data-label="music">${Of([...Object.keys(Ta),"custom"])}</select>
            </label>
            <label data-label="topper">${Ji("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(l_).map(t=>`<option value="${t}"></option>`).join("")}</select>
            </label>
          </div>
          <div class="dock-actions">
            ${Jn("dock-toggle","sliders","settings")}
            ${Jn("play-audio","play","play")}
            ${Jn("gesture-toggle","hand","camera")}
            ${Jn("meteor-toggle","meteor","meteor")}
            ${Jn("shape-heart","heart","heart")}
            ${Jn("shape-burst","burst","burst")}
            ${Jn("view-reset","refresh","reset")}
            ${Jn("replay-show","replay","replay")}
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
              <div class="ink-quill" aria-hidden="true">${o_}</div>
            </div>
            <div class="letter-text sr-only"></div>
          </div>
        </article>
      </aside>
    </main>
    <div class="show-credit" id="show-credit" hidden aria-live="off">
      <div class="credit-ornament" aria-hidden="true">${Ji("sparkle")}</div>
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
        ${Jn("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${Jn("memory-next","right","next")}
        ${Jn("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function c_(e,t,n,i={}){let s=!!i.creator;e.classList.add("everlight"),e.dataset.view=s?"studio":"gift",e.dataset.phase=s?"complete":"credit",e.innerHTML=uS(s);let r=I=>e.querySelector(`#${I}`),a=r("gift-stage"),o=e.querySelector(".gift-backdrop"),l=new Ch(r("letter-paper"));Promise.resolve(n.url($f)).then(I=>{I&&r("letter-paper").style.setProperty("--parchment",`url("${I}")`)});let c=r("memory-dialog"),u=r("gesture-dialog");n.offline&&location.protocol==="file:"&&(u.querySelector('[data-text="cameraFile"]').hidden=!1,u.querySelector('[data-text="cameraNote"]').hidden=!0,u.querySelector('[data-text="cameraPoses"]').hidden=!0,r("start-camera").hidden=!0);let d=r("gift-orbs"),h=r("gift-audio"),f=r("dock-settings"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,y=r("meteor-toggle"),m=e.querySelector(".shooting-star"),p=!g,b,T,M=_r(t),E={...i.custom},C=i.medians,A,x,S,q,R="tree",N=[],z=-1,H=null,G=0,V=0,B=0,it,j=I=>I==="topper"?M.language==="zh"?"\u6811\u9876\u88C5\u9970":"Tree topper":mr(M.language,I);function ft(){clearTimeout(b),T?.cancel()}function mt(){ft(),y.setAttribute("aria-pressed",String(p)),!(!p||document.hidden)&&(b=setTimeout(()=>{mt();let I=14+Math.random()*42,Z=Math.random()<.5?I:180-I,dt=22+Math.random()*20,P=Math.cos(Z*Math.PI/180)*dt,tt=Math.sin(Z*Math.PI/180)*dt,et=Z+180;m.style.left=`${8+Math.random()*84}%`,m.style.top=`${4+Math.random()*42}%`,m.style.width=`${70+Math.random()*150}px`,T=m.animate([{transform:`translate3d(0, 0, 0) rotate(${et}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${P}vw, ${tt}vw, 0) rotate(${et}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}y.addEventListener("click",()=>{p=!p,mt()}),document.addEventListener("visibilitychange",mt),window.addEventListener("pagehide",ft),window.addEventListener("pageshow",mt),mt();function pt(){document.documentElement.lang=M.language==="zh"?"zh-CN":"en",e.querySelectorAll("[data-text]").forEach(I=>{I.textContent=j(I.dataset.text)}),e.querySelectorAll("[data-label]").forEach(I=>{I.setAttribute("aria-label",j(I.dataset.label)),I.tagName!=="LABEL"&&(I.title=j(I.dataset.label))});for(let I of r("gift-topper").options)I.textContent=l_[I.value][M.language==="zh"?1:0];Ft(),s||(document.title=M.language==="zh"?"Everlight \xB7 \u5723\u8BDE\u6765\u4FE1":"Everlight \xB7 A Christmas letter")}function Ot(){l.update(jf(M),C),S===void 0?l.finish():q!=="writing"&&l.start()}async function le(I){let Z=++G,dt=await(I==="custom"?E.background:n.url(gr[I]));Z===G&&(e.dataset.background=I,dt&&o.style.setProperty("--scenery",`url("${dt}")`),A?.setBackground(I))}async function re(I,Z=!1){let dt=++B,P=await(I==="custom"?E.music:n.url(Ta[I]));if(!(dt!==B||!P)){if(h.getAttribute("src")!==P&&(h.src=P),!Z)return!1;try{return await h.play(),!0}catch(tt){return tt.name!=="NotAllowedError"&&Ct("muteError"),!1}}}let Q;async function rt(){cancelAnimationFrame(Q),h.volume=0;let I=await re(M.track,!0),Z=performance.now(),dt=P=>{h.volume=Math.min(1,(P-Z)/2e3),h.volume<1&&(Q=requestAnimationFrame(dt))};return I?Q=requestAnimationFrame(dt):h.volume=1,I}let at=!1;async function Bt(){if(await rt()||g){D();return}D(),at=!0,e.dataset.gate="waiting",r("credit-open").hidden=!1;let I=Z=>{Z.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(Z.key)||(window.removeEventListener("pointerdown",I,!0),window.removeEventListener("keydown",I,!0),at=!1,delete e.dataset.gate,r("credit-open").hidden=!0,rt(),D())};window.addEventListener("pointerdown",I,!0),window.addEventListener("keydown",I,!0)}function Ct(I){let Z=r("input-status");Z.textContent=I?j(I):"",Z.hidden=!I}function Ft(){let I=r("play-audio"),Z=h.paused?"play":"pause";I.innerHTML=Ji(Z),I.dataset.label=Z,I.setAttribute("aria-label",j(Z)),I.title=j(Z)}function Te(){r("gift-palette").value=M.palette,r("gift-low").value=M.colors[0],r("gift-high").value=M.colors[1],r("gift-colors").hidden=M.palette!=="custom";for(let[I,Z,dt]of[["gift-background","background",M.background],["gift-track","music",M.track],["gift-topper","shape",M.topper]]){let P=r(I);P.querySelector('option[value="custom"]').hidden=Z==="shape"?!M.shape.length&&!E.shape?.length:!E[Z],P.value=dt}}let Xt=M.shape,$t=()=>E.shape?.length?E.shape:Xt;function Jt(I){M=_r({...M,...I,shape:$t()}),Te(),i.onSettings?.(M)}function kt(I){R=I,e.dataset.shape=I,A?.setState(I),d.inert=I==="tree",r("shape-heart").setAttribute("aria-pressed",String(I==="heart")),r("shape-burst").setAttribute("aria-pressed",String(I==="cloud"));let Z=I==="cloud"?"gather":"burst";r("shape-burst").dataset.label=Z,r("shape-burst").setAttribute("aria-label",j(Z)),r("shape-burst").title=j(Z),pe(null)}function pe(I){H!==I&&(H?.classList.remove("targeted"),H=I,H?.classList.add("targeted"))}let L=new ja(pe),ve=new Al({onPose(I){if(!u.open){if(c.open){I==="fist"&&c.close();return}I==="palm"&&R==="cloud"&&H?gt(Number(H.dataset.index)):I==="palm"?X("cloud"):I==="fist"?X("tree"):I==="peace"&&X("heart")}},onOrbit(I,Z){A?.orbitBy(I,Z)},onScale(I){A?.scaleBy(I)},onLost(){L.reset(),pe(null)}});function te(I){if(I==="ready"){e.dataset.camera="ready",r("gesture-status").textContent=j("ready");return}jt(),Ct(I)}function jt(){x?.stop(),x=void 0,e.dataset.camera="off",r("gesture-preview").hidden=!0,r("gesture-toggle").setAttribute("aria-pressed","false"),r("gesture-cursor").hidden=!0,ve.lose()}function yt(){jt(),Ct(),r("gesture-preview").hidden=!1,r("gesture-status").textContent=j("starting"),r("gesture-toggle").setAttribute("aria-pressed","true"),e.dataset.camera="starting",x=new Tl(r("gesture-video"),async()=>{let[I,Z,dt,P]=await Promise.all([n.url(n.offline?wa.worker:Zf),n.url(wa.loader),n.url(wa.wasm),n.url(wa.model)]);return{worker:I,settings:{loader:Z,wasm:dt,model:P}}},te,(I,Z)=>ve.receive(I,Z,R==="cloud",c.open)),x.start()}function w(I,Z){if(!x||!A)return;let dt=ve.frame(I,Z),P=r("gesture-cursor");if(P.hidden=!dt||R!=="cloud"||c.open,P.hidden){L.reset();return}let tt=dt.x*A.width,et=dt.y*A.height;P.style.transform=`translate(${tt}px, ${et}px)`;let lt=A.findOrb(tt,et);L.update(lt??null,I)}function _(I){q!==I&&(q=I,e.dataset.phase=I,r("show-credit").hidden=I!=="credit"&&I!=="dissolve",r("skip-show").hidden=I==="complete",I==="complete"&&(l.finish(),r("letter-scroll").scrollTop=0))}function D(){if(Ct(),kt("tree"),g){$();return}S=performance.now(),A?.replay(S),l.start(),_("credit")}function $(){S=void 0,A?.skip(),_("complete")}function J(I){let Z=Math.min(.05,(I-(it??I))/1e3);if(it=I,at&&S!==void 0&&(S=I,A&&(A.showStart=I)),S!==void 0&&!document.hidden){let dt=I-S;dt<Fo-200?_("credit"):dt<Fo+100?_("dissolve"):dt<Uo?_("climb"):dt<Uo+Nf?_("unfurl"):dt<Uo+Nf+(l.total??2e3)?(_("writing"),l.setElapsed(dt-Uo-Nf)):$()}w(I,Z),requestAnimationFrame(J)}function X(I){S!==void 0&&$(),kt(I)}function gt(I){if(!N[I])return;z=I;let Z=r("memory-image");Z.src=N[I],Z.alt=`${j("photo")} ${I+1}`,r("memory-counter").value=`${I+1} / ${N.length}`,r("memory-previous").hidden=r("memory-next").hidden=N.length<2,c.open||c.showModal()}async function ot(I){let Z=++V,dt=(await Promise.all(I.map(tt=>typeof tt=="object"?tt.url:n.url(tt)))).filter(Boolean);if(Z!==V)return;N=dt;let P=N.map((tt,et)=>{let lt=document.createElement("button");lt.type="button",lt.className="memory-orb",lt.dataset.index=et,lt.setAttribute("aria-label",`${j("photo")} ${et+1}`);let nt=new Image;return nt.src=tt,nt.alt="",lt.append(nt),lt.addEventListener("click",()=>gt(et)),lt});d.replaceChildren(...P),A?.setOrbs(P)}function Rt(I,Z,dt={}){let P=M,tt=E;E={...E,...dt},M=_r(I),M.shape.length&&(Xt=M.shape),P.language!==M.language&&pt(),(P.topper!==M.topper||M.topper==="custom"&&tt.shape!==E.shape)&&A?.setTopper(M.topper,$t()),A?.setColors(M.colors),Te(),Ot(),(P.background!==M.background||tt.background!==E.background)&&le(M.background),(P.track!==M.track||tt.music!==E.music)&&h.hasAttribute("src")&&re(M.track,!h.paused),Z&&ot(Z)}r("gift-palette").addEventListener("change",I=>{let Z=I.target.value,dt=Aa[Z]??M.colors;Jt({palette:Z,colors:dt}),A?.setColors(dt)});for(let I of["gift-low","gift-high"])r(I).addEventListener("input",()=>{let Z=[r("gift-low").value,r("gift-high").value];Jt({colors:Z,palette:"custom"}),A?.setColors(Z)});r("gift-background").addEventListener("change",I=>{Jt({background:I.target.value}),le(M.background)}),r("gift-track").addEventListener("change",I=>{Jt({track:I.target.value}),re(M.track,!h.paused)}),r("gift-topper").addEventListener("change",I=>{Jt({topper:I.target.value}),A?.setTopper(M.topper,$t())}),r("dock-toggle").setAttribute("aria-expanded","false"),r("dock-toggle").setAttribute("aria-controls","dock-settings"),r("dock-toggle").addEventListener("click",()=>{f.hidden=!f.hidden,r("dock-toggle").setAttribute("aria-expanded",String(!f.hidden))}),r("play-audio").addEventListener("click",()=>{Ct(),h.paused?re(M.track,!0):h.pause()}),h.addEventListener("play",Ft),h.addEventListener("pause",Ft),h.addEventListener("error",()=>Ct("muteError")),r("skip-show").addEventListener("click",$),r("replay-show").addEventListener("click",D),r("shape-heart").addEventListener("click",()=>X(R==="heart"?"tree":"heart")),r("shape-burst").addEventListener("click",()=>X(R==="cloud"?"tree":"cloud")),r("view-reset").addEventListener("click",()=>A?.resetView()),r("gesture-toggle").addEventListener("click",()=>x?jt():u.showModal()),r("start-camera").addEventListener("click",()=>{u.close(),yt()}),r("stop-camera").addEventListener("click",jt),e.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>u.close()),r("memory-close").addEventListener("click",()=>c.close()),r("memory-previous").addEventListener("click",()=>gt((z+N.length-1)%N.length)),r("memory-next").addEventListener("click",()=>gt((z+1)%N.length)),c.addEventListener("click",I=>{I.target===c&&c.close()}),c.addEventListener("keydown",I=>{I.key==="ArrowLeft"&&r("memory-previous").click(),I.key==="ArrowRight"&&r("memory-next").click()}),c.addEventListener("close",()=>pe(null));let Pt,K=r("gift-world");K.addEventListener("pointerdown",I=>{x||I.button!==0||(K.setPointerCapture(I.pointerId),Pt=[I.clientX,I.clientY])}),K.addEventListener("pointermove",I=>{!A||x||(Pt?(A.orbitBy((I.clientX-Pt[0])/a.clientWidth,(I.clientY-Pt[1])/a.clientHeight),Pt=[I.clientX,I.clientY]):A.pointer=(I.offsetX/a.clientWidth-.5)*2)});for(let I of["pointerup","pointercancel","lostpointercapture"])K.addEventListener(I,()=>{Pt=void 0});a.addEventListener("wheel",I=>{!A||I.ctrlKey||I.target.closest(".gift-dock")||(I.preventDefault(),A.zoomBy(I.deltaY*(I.deltaMode?18:1)))},{passive:!1}),a.addEventListener("dblclick",I=>{!x&&!I.target.closest("button, .gift-dock")&&X(R==="cloud"?"tree":"cloud")}),K.addEventListener("contextmenu",I=>{x||(I.preventDefault(),X(R==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",jt);function st(I){e.dataset.view=I?"preview":"studio",r("leave-preview").hidden=!I,I?Bt():($(),jt(),kt("tree"),h.pause())}r("leave-preview")?.addEventListener("click",()=>st(!1)),pt(),Te(),Ot(),kt("tree"),le(M.background),ot(M.photos),s||Bt();let vt=Qf(n).then(()=>Ot());return requestAnimationFrame(J),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{A=new Ah(a,K,i.performance),A.setTopper(M.topper,$t()),A.setColors(M.colors,!0),A.setBackground(M.background),A.setState(R),A.setOrbs([...d.children]),S!==void 0&&A.replay(S),i.profile&&i.profile(A)}catch(I){console.warn(I),r("stage-error").hidden=!1}})),{preview:st,setData:Rt,setMedians(I){C=I,Ot()},fontsReady:vt,get data(){return M}}}var Is=window.everlightGift;delete window.everlightGift;var h_=window.everlightStrokeMedians;delete window.everlightStrokeMedians;var u_=document.getElementById("app");if(Is?.card&&Is.folderPaths&&h_&&document.getElementById("gift-css").sheet&&Object.values(Lh).every(e=>Is.fonts?.[e])){let e=Jf(Is.fonts,Is.folderPaths),t=_r(Is.card),n=Is.folderPaths["custom-background"]?e.url("custom-background"):void 0,i=Is.folderPaths["custom-music"]?e.url("custom-music"):void 0;c_(u_,t,e,{custom:{background:n,music:i},medians:h_,autoplay:!0}),u_.setAttribute("data-gift-ready","");let s=t.background==="custom"?n:e.url(gr[t.background]);for(let r of[s,...t.photos.map(a=>e.url(a))])Promise.resolve(r).then(a=>{let o=new Image;o.onerror=()=>window.dispatchEvent(new Event("everlight:incomplete")),o.src=a});if(location.protocol==="http:"&&location.hostname==="127.0.0.1"){let r=()=>fetch("./_keepalive",{method:"HEAD",cache:"no-store"}).catch(()=>{}),a,o=()=>{clearInterval(a),r(),a=setInterval(r,25e3)};window.addEventListener("pageshow",o),window.addEventListener("pagehide",()=>clearInterval(a)),document.addEventListener("visibilitychange",()=>{document.hidden||r()}),o()}}})();
