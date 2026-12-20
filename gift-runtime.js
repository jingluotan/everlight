(()=>{var _x=Object.defineProperty;var bm=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var xx=(e,t)=>{for(var n in t)_x(e,n,{get:t[n],enumerable:!0})};function _a(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=jr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function nr(){throw Error("Invalid UTF8")}function Em(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}function Ug(e){if(wx)e=(Sx||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){let r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function Ng(e){jr.setTimeout((()=>{throw e}),0)}function Rm(){var e=jr.navigator;return e&&(e=e.userAgent)?e:""}function Jl(e){return Jl[" "](e),e}function Tx(e){let t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);let i=new Uint8Array(n),s=0;return(function(r,o){function a(c){for(;l<r.length;){let h=r.charAt(l++),f=ua[h];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Bg();let l=0;for(;;){let c=a(-1),h=a(0),f=a(64),u=a(64);if(u===64&&c===-1)break;o(c<<2|h>>4),f!=64&&(o(h<<4&240|f>>2),u!=64&&o(f<<6&192|u))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function Bg(){if(!ua){ua={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=e.concat(t[n].split(""));Og[n]=i;for(let s=0;s<i.length;s++){let r=i[s];ua[r]===void 0&&(ua[r]=s)}}}}function Rx(e){return Cx[e]||""}function zg(e){if(!kg)return Tx(e);e=Pm.test(e)?e.replace(Pm,Rx):e,e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Ed(e){return Ex&&e!=null&&e instanceof Uint8Array}function hr(){return Ix||=new Fi(null,Kr)}function Cd(e){Vg(Kr);var t=e.g;return(t=t==null||Ed(t)?t:typeof t=="string"?zg(t):null)==null?t:e.g=t}function Vg(e){if(e!==Kr)throw Error("illegal external caller")}function Gg(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function rd(e){return Gg(e=Error(e),"warning"),e}function to(e,t){if(e!=null){var n=Px??={},i=n[e]||0;i>=t||(n[e]=i+1,Gg(e=Error(),"incident"),Ng(e))}}function uo(){return typeof BigInt=="function"}function Ui(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}function wa(e,t){fo||Ut in e||Wg(e,Hg),e[Ut]|=t}function je(e,t){fo||Ut in e||Wg(e,Hg),e[Ut]=t}function Aa(e){return wa(e,34),e}function xa(e){return wa(e,8192),e}function kn(e,t){return t===void 0?e.h!==ur&&!!(2&(0|e.v[Ut])):!!(2&t)&&e.h!==ur}function Rd(e,t){if(e!=null){if(typeof e=="string")e=e?new Fi(e,Kr):hr();else if(e.constructor!==Fi)if(Ed(e))e=e.length?new Fi(new Uint8Array(e),Kr):hr();else{if(!t)throw Error();e=void 0}}return e}function Xg(e,t,n){let i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(let a in e)!isNaN(a)&&n(+a,e[a])}}function po(e){return 128&e?qg:void 0}function jl(e){return e.Na=!0,e}function Bn(e){var t=e;if(Um(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(Ox(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Kl?BigInt(e):e=Bx(e)?e?"1":"0":Um(e)?e.trim()||"0":String(e)}function Nm(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}function Om(e){let t=e>>>0;De=t,Xe=(e-t)/4294967296>>>0}function io(e){if(e<0){Om(-e);let[t,n]=Dd(De,Xe);De=t>>>0,Xe=n>>>0}else Om(e)}function Id(e){let t=Wx||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),Xe=0,De=t.getUint32(0,!0)}function ld(e,t){let n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:ya(e,t)}function Xx(e,t){return Bn(uo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):ya(e,t))}function Pd(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=ld(e,t))=="number"?n?-e:e:n?"-"+e:e}function Yg(e,t){return uo()?Bn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Bn(Ld(e,t))}function ya(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else uo()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+Bm(n)+Bm(e));return n}function Bm(e){return e=String(e),"0000000".slice(e.length)+e}function Ld(e,t){if(2147483648&t)if(uo())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Dd(e,t);e="-"+ya(n,i)}else e=ya(e,t);return e}function tc(e){if(e.length<16)io(Number(e));else if(uo())e=BigInt(e),De=Number(e&BigInt(4294967295))>>>0,Xe=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Xe=De=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Xe*=1e6,De=1e6*De+r,De>=4294967296&&(Xe+=Math.trunc(De/4294967296),Xe>>>=0,De>>>=0)}if(t){let[i,s]=Dd(De,Xe);De=i,Xe=s}}}function Dd(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function mi(e){return Array.prototype.slice.call(e)}function da(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Di(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Ma(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function $g(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}function Ea(e){switch(typeof e){case"bigint":return!0;case"number":return ec(e);case"string":return $x.test(e);default:return!1}}function mo(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return ec(e)?0|e:void 0}function Zg(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return ec(e)?e>>>0:void 0}function Qg(e){let t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(tc(e),Ld(De,Xe))}function Fd(e){return e=so(e),dr(e)||(io(e),e=Pd(De,Xe)),e}function Jg(e){var t=so(Number(e));return dr(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Qg(e))}function jg(e){var t=so(Number(e));return dr(t)?Bn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),uo()?Bn(Ta(64,BigInt(e))):Bn(Qg(e)))}function Kg(e){return dr(e)?e=Bn(Fd(e)):(e=so(e),dr(e)?e=String(e):(io(e),e=Ld(De,Xe)),e=Bn(e)),e}function Zx(e){return e==null?e:typeof e=="bigint"?(ad(e)?e=Number(e):(e=Ta(64,e),e=ad(e)?Number(e):String(e)),e):Ea(e)?typeof e=="number"?Fd(e):Jg(e):void 0}function Wl(e){let t=typeof e;return e==null?e:t==="bigint"?Bn(Ta(64,e)):Ea(e)?t==="string"?jg(e):Kg(e):void 0}function t0(e){if(typeof e!="string")throw Error();return e}function Ca(e){if(e!=null&&typeof e!="string")throw Error();return e}function un(e){return e==null||typeof e=="string"?e:void 0}function Ud(e,t,n,i){return e!=null&&e[eo]===no?e:Array.isArray(e)?((i=(n=0|e[Ut])|32&i|2&i)!==n&&je(e,i),new t(e)):(n?2&i?((e=t[Lm])||(Aa((e=new t).v),e=t[Lm]=e),t=e):t=new t:t=void 0,t)}function Qx(e,t,n){if(t)t:{if(!Ea(t=e))throw rd("int64");switch(typeof t){case"string":t=jg(t);break t;case"bigint":t=Bn(Ta(64,t));break t;default:t=Kg(t)}}else t=Wl(e);return(e=t)==null?n?Yx:void 0:e}function km(e){return e}function Qu(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}function ty(e,t,n,i,s,r){return e=Ud(e,i,n,r),s&&(e=Od(e)),e}function ey(e){return[e,this.get(e)]}function zm(){return ny||=new ts(Aa([]),void 0,void 0,void 0,Jx)}function nc(e){return On?e[On]:void 0}function Xl(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}function sy(e,t){t<100||to(Fx,1)}function ic(e,t,n,i){let s=i!==void 0;i=!!i;var r,o=On;!s&&fo&&o&&(r=e[o])&&Xl(r,sy),o=[];var a=e.length;let l;r=4294967295;let c=!1,h=!!(64&t),f=h?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-f+f)),t=void 0;for(var u=0;u<a;u++){let d=e[u];if(d!=null&&(d=n(d,i))!=null)if(h&&u>=r){let p=u-f;(t??={})[p]=d}else o[u]=d}if(l)for(let d in l){if((a=l[d])==null||(a=n(a,i))==null)continue;let p;u=+d,h&&!Number.isNaN(u)&&(p=u+f)<r?o[p]=a:(t??={})[d]=a}return t&&(c?o.push(t):o[r]=t),s&&On&&(e=nc(e))&&e instanceof cd&&(o[On]=(function(d){let p=new cd;return Xl(d,((v,g,m)=>{p[g]=mi(m)})),p.da=d.da,p})(e)),o}function ry(e){return e[0]=ba(e[0]),e[1]=ba(e[1]),e}function ba(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return ad(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[Ut];return e.length===0&&1&t?void 0:ic(e,t,ba)}if(e!=null&&e[eo]===no)return e0(e);if(e instanceof Fi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(kg){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),Bg(),n=Og[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof ts?e=e.size!==0?e.V(ry):void 0:void 0}return e}function e0(e){return ic(e=e.v,0|e[Ut],ba)}function rr(e,t){return n0(e,t[0],t[1])}function n0(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[Ut],Cm&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Cm)throw Error("carr");to(Ux,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&je(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;let l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return je(e,64|s|i),e}function ly(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[Ut];return e.length===0&&1&n?void 0:Vm(e,n,t)}if(e!=null&&e[eo]===no)return Gm(e);if(e instanceof ts){if(2&(t=e.J))return e;if(!e.size)return;if(n=Aa(e.V()),e.K)for(e=0;e<n.length;e++){let i=n[e],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[eo]===no?Gm(s):Array.isArray(s)?Vm(s,0|s[Ut],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Fi?e:void 0}function Vm(e,t,n){return 2&t||(!n||4096&t||16&t?e=go(e,t,!1,n&&!(16&t)):(wa(e,34),4&t&&Object.freeze(e))),e}function Nd(e,t,n){return e=new e.constructor(t),n&&(e.h=ur),e.m=ur,e}function Gm(e){let t=e.v,n=0|t[Ut];return kn(e,n)?e:Bd(e,t,n)?Nd(e,t):go(t,n)}function go(e,t,n,i){return i??=!!(34&t),e=ic(e,t,ly,i),i=32,n&&(i|=2),je(e,t=16769217&t|i),e}function Od(e){let t=e.v,n=0|t[Ut];return kn(e,n)?Bd(e,t,n)?Nd(e,t,!0):new e.constructor(go(t,n,!1)):e}function vo(e){if(e.h!==ur)return!1;var t=e.v;return wa(t=go(t,0|t[Ut]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function _o(e){if(!vo(e)&&kn(e,0|e.v[Ut]))throw Error()}function pr(e,t){t===void 0&&(t=0|e[Ut]),32&t&&!(4096&t)&&je(e,4096|t)}function Bd(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(je(t,2|n),e.h=ur,!0)}function Ie(e,t,n,i,s){if((t=es(e.v,t,n,s))!==null||i&&e.m!==ur)return t}function es(e,t,n,i){if(t===-1)return null;let s=t+(n?0:-1),r=e.length-1,o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function Se(e,t,n,i){_o(e),Qe(e=e.v,0|e[Ut],t,n,i)}function Qe(e,t,n,i,s){let r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??=0|e[Ut])>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function ir(){return Nx===void 0?2:4}function sr(e,t,n,i,s){let r=e.v,o=0|r[Ut];i=kn(e,o)?1:i,s=!!s||i===3,i===2&&vo(e)&&(r=e.v,o=0|r[Ut]);let a=(e=kd(r,t))===fr?7:0|e[Ut],l=zd(a,o);var c=!(4&l);if(c){4&l&&(e=mi(e),a=0,l=ar(l,o),o=Qe(r,o,t,e));let h=0,f=0;for(;h<e.length;h++){let u=n(e[h]);u!=null&&(e[f++]=u)}f<h&&(e.length=f),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(je(e,l),2&l&&Object.freeze(e)),i0(e,l,r,o,t,i,c,s)}function i0(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?or(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&je(e,t),Object.freeze(e)):(r===2&&or(t)&&(e=mi(e),l=0,t=ar(t,i),i=Qe(n,i,s,e)),or(t)||(a||(t|=16),t!==l&&je(e,t))),2&t||!(4096&t||16&t)||pr(n,i),e}function kd(e,t,n){return e=es(e,t,n),Array.isArray(e)?e:fr}function zd(e,t){return 2&t&&(e|=2),1|e}function or(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function s0(e){return Rd(e,!0)}function r0(e){e=mi(e);for(let t=0;t<e.length;t++){let n=e[t]=mi(e[t]);Array.isArray(n[1])&&(n[1]=Aa(n[1]))}return xa(e)}function Rs(e,t,n,i){_o(e),Qe(e=e.v,0|e[Ut],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function xo(e,t,n){if(2&t)throw Error();let i=po(t),s=kd(e,n,i),r=s===fr?7:0|s[Ut],o=zd(r,t);return(2&o||or(o)||16&o)&&(o===r||or(o)||je(s,o),s=mi(s),r=0,o=ar(o,t),Qe(e,t,n,s,i)),o&=-13,o!==r&&je(s,o),s}function Ju(e,t){var n=J0;return Gd(Vd(e=e.v),e,void 0,n)===t?t:-1}function Vd(e){if(fo)return e[la]??(e[la]=new Map);if(la in e)return e[la];let t=new Map;return Object.defineProperty(e,la,{value:t}),t}function o0(e,t,n,i,s){let r=Vd(e),o=Gd(r,e,t,n,s);return o!==i&&(o&&(t=Qe(e,t,o,void 0,s)),r.set(n,i)),t}function Gd(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];es(t,a,s)!=null&&(r!==0&&(n=Qe(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Hd(e,t,n){let i=0|e[Ut],s=po(i),r=es(e,n,s),o;if(r!=null&&r[eo]===no){if(!kn(r))return vo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[Ut];2&a&&(o=go(o,a))}return o=rr(o,t),o!==r&&Qe(e,i,n,o,s),o}function a0(e,t,n,i,s){let r=!1;if((i=es(e,i,s,(o=>{let a=Ud(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!kn(i)&&pr(e,t),i}function me(e,t,n,i){let s=e.v,r=0|s[Ut];if((t=a0(s,r,t,n,i))==null)return t;if(r=0|s[Ut],!kn(e,r)){let o=Od(t);o!==t&&(vo(e)&&(s=e.v,r=0|s[Ut]),r=Qe(s,r,n,t=o,i),pr(s,r))}return t}function l0(e,t,n,i,s,r,o,a){var l=kn(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&vo(e)&&(n=0|(t=e.v)[Ut]);var c=(e=kd(t,s))===fr?7:0|e[Ut],h=zd(c,n);if(a=!(4&h)){var f=e,u=n;let d=!!(2&h);d&&(u|=2);let p=!d,v=!0,g=0,m=0;for(;g<f.length;g++){let _=Ud(f[g],i,!1,u);if(_ instanceof i){if(!d){let b=kn(_);p&&=!b,v&&=b}f[m++]=_}}m<g&&(f.length=m),h|=4,h=v?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(je(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(or(h)&&(e=mi(e),h=ar(h,n),n=Qe(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(f=i[c])!==(h=Od(f))&&(i[c]=h);l|=8,je(e,h=l=i.length?4096|l:-4097&l)}return i0(e,h,t,n,s,r,a,o)}function ns(e,t,n){let i=e.v;return l0(e,i,0|i[Ut],t,n,ir(),!1,!0)}function c0(e){return e==null&&(e=void 0),e}function Wt(e,t,n,i,s){return Se(e,n,i=c0(i),s),i&&!kn(i)&&pr(e.v),e}function ma(e,t,n,i){t:{var s=i=c0(i);_o(e);let r=e.v,o=0|r[Ut];if(s==null){let a=Vd(r);if(Gd(a,r,o,n)!==t)break t;a.set(n,0)}else o=o0(r,o,n,t);Qe(r,o,t,s)}i&&!kn(i)&&pr(e.v)}function ar(e,t){return-273&(2&t?2|e:-3&e)}function Wd(e,t,n,i){var s=i;_o(e),e=l0(e,i=e.v,0|i[Ut],n,t,2,!0),s=s??new n,e.push(s),t=n=e===fr?7:0|e[Ut],(s=kn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&je(e,n),s||pr(i)}function ni(e,t,n){return mo(Ie(e,t,void 0,n))}function h0(e){return(Td?Ie(e,2,void 0,void 0,Wl):Wl(Ie(e,2)))??cy}function Ge(e,t){return Ie(e,t,void 0,void 0,Di)??0}function is(e,t,n){if(n!=null){if(typeof n!="number"||!ec(n))throw rd("int32");n|=0}Se(e,t,n)}function Vt(e,t,n){Se(e,t,da(n))}function zn(e,t,n){Rs(e,t,Ca(n),"")}function ql(e,t,n){{_o(e);let o=e.v,a=0|o[Ut];if(n==null)Qe(o,a,t);else{var i=e=n===fr?7:0|n[Ut],s=or(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=mi(n),i=0,e=ar(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??(Td?1024:0),s=0;s<n.length;s++){let l=n[s],c=t0(l);Object.is(l,c)||(r&&(n=mi(n),i=0,e=ar(e,a),r=!1),n[s]=c)}e!==i&&(r&&(n=mi(n),e=ar(e,a)),je(n,e)),Qe(o,a,t,n)}}}function sc(e,t,n){_o(e),sr(e,t,un,2,!0).push(t0(n))}function Xd(e,t){if(typeof e=="string")return new qr(zg(e),t);if(Array.isArray(e))return new qr(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new qr(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new qr(e,!1);if(e.constructor===Fi)return t=Cd(e)||new Uint8Array(0),new qr(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new qr(e,!1);throw Error()}function ro(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(lr(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function qd(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return lr(e,n),!!(127&t)}throw Error()}function Ps(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return lr(e,n),s}function ss(e){return Ps(e)>>>0}function Yl(e){var t=e.h;let n=e.g;var i=t[n],s=t[n+1];let r=t[n+2];return t=t[n+3],lr(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function hy(e){return Ps(e)}function lr(e,t){if(e.g=t,t>e.l)throw Error()}function u0(e,t){if(t<0)throw Error();let n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function d0(e,t){if(t==0)return hr();var n=u0(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):Hx?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?hr():new Fi(n,Kr)}function f0(e,t,n,i){if($l.length){let s=$l.pop();return s.o(i),s.g.init(e,t,n,i),s}return new uy(e,t,n,i)}function p0(e){e.g.clear(),e.l=-1,e.h=-1,$l.length<100&&$l.push(e)}function m0(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=ss(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function kl(e){switch(e.h){case 0:e.h!=0?kl(e):qd(e.g);break;case 1:lr(e=e.g,e.g+8);break;case 2:if(e.h!=2)kl(e);else{var t=ss(e.g);lr(e=e.g,e.g+t)}break;case 5:lr(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!m0(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}kl(e)}break;default:throw Error()}}function Ra(e,t,n){let i=e.g.l;var s=ss(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function Yd(e){var t=ss(e.g),n=u0(e=e.g,t);if(e=e.h,bx){var i,s=e;(i=Zu)||(i=Zu=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Ul===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ul=!0}catch{Ul=!1}}throw!Ul&&(Zu=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?nr():(a=e[r++],o<194||(192&a)!=128?(r--,nr()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?nr():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,nr()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?nr():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,nr()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):nr(),n.length>=8192&&(l=Em(l,n),n.length=0)}r=Em(l,n)}return r}function g0(e){let t=ss(e.g);return d0(e.g,t)}function rc(e,t,n){var i=ss(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}function Wm(e){return e?/^\d+$/.test(e)?(tc(e),new hd(De,Xe)):null:dy||=new hd(0,0)}function Xm(e){return e?/^-?\d+$/.test(e)?(tc(e),new ud(De,Xe)):null:fy||=new ud(0,0)}function Qr(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function yo(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function oc(e,t){if(t>=0)yo(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function $d(e){var t=De;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function oo(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function ii(e,t,n){yo(e.g,8*t+n)}function Zd(e,t){return ii(e,t,2),t=e.g.end(),oo(e,t),t.push(e.h),t}function Qd(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function ac(e,t,n){ii(e,t,2),yo(e.g,n.length),oo(e,e.g.end()),oo(e,n)}function Zl(e,t,n,i){n!=null&&(t=Zd(e,t),i(n,e),Qd(e,t))}function Ni(){let e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}function Oi(e,t,n){var i=e.v;On&&On in i&&(i=i[On])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}function cc(e,t){return new Mo(e,t,Jd)}function b0(e,t,n,i,s){Zl(e,n,T0(t,i),s)}function mr(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(f){switch(typeof f){case"boolean":return oy||=[0,void 0,!0];case"number":return f>0?void 0:f===0?ay||=[0,void 0]:[-f,void 0];case"string":return[0,f];case"object":return f}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,S0??=r,w0??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let f;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Mo?f=r:(f=my,o--),f?.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){let u=a[l];c?n(s,l,f,c,u):t(s,l,f,u)}}return i[e]=s}function A0(e){return Array.isArray(e)?e[0]instanceof Mo?e:[gy,e]:[e,void 0]}function T0(e,t){return e instanceof Nt?e.v:Array.isArray(e)?rr(e,t):void 0}function tf(e,t,n,i){let s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function ef(e,t,n,i,s){let r=n.g,o,a;e[t]=(l,c,h)=>r(l,c,h,a||=mr(uc,tf,ef,i).T,o||=nf(i),s)}function nf(e){let t=e[dd];if(t!=null)return t;let n=mr(uc,tf,ef,e);return t=n.ma?(i,s)=>S0(i,s,n):(i,s)=>{for(;m0(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=_y(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,kl(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=d0(a.g,l);o=void 0,a=i,l&&((o=a[On]??(a[On]=new cd))[r]??(o[r]=[])).push(l)}}return(i=nc(i))&&(i.da=n.qa[Ym]),!0},e[dd]=t,e[Ym]=vy.bind(e),t}function vy(e,t,n,i){var s=this[uc];let r=this[dd],o=rr(void 0,s.T),a=nc(e);if(a){var l=!1,c=s.ba;if(c){if(s=(h,f,u)=>{if(u.length!==0)if(c[f])for(let d of u){h=f0(d);try{l=!0,r(o,h)}finally{p0(h)}}else i?.(e,f,u)},t==null)Xl(a,s);else if(a!=null){let h=a[t];h&&s(a,t,h)}if(l){let h=0|e[Ut];if(2&h&&2048&h&&!n?.Ka)throw Error();let f=po(h),u=(d,p)=>{if(es(e,d,f)!=null){if(n?.Qa===1)return;throw Error()}p!=null&&(h=Qe(e,h,d,p,f)),delete a[d]};t==null?Xg(o,0|o[Ut],((d,p)=>{u(d,p)})):u(t,es(o,t,f))}}}}function _y(e){let t=(e=A0(e))[0].g;if(e=e[1]){let n=nf(e),i=mr(uc,tf,ef,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function dc(e,t,n){e[t]=n.h}function fc(e,t,n,i){let s,r,o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||=mr(hc,dc,fc,i).T,s||=E0(i))}function E0(e){let t=e[qm];if(!t){let n=mr(hc,dc,fc,e);t=(i,s)=>C0(i,s,n),e[qm]=t}return t}function C0(e,t,n){Xg(e,0|e[Ut],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=A0(l))[0].h;if(l=l[1]){let h=E0(l),f=mr(hc,dc,fc,l).T;l=o.ma?w0(f,h):(u,d,p)=>c(u,d,p,f,h)}else l=c;return o[a]=l}})(n,i);r?r(t,s,i):i<500||to(od,3)}})),(e=nc(e))&&Xl(e,((i,s,r)=>{for(oo(t,t.g.end()),i=0;i<r.length;i++)oo(t,Cd(r[i])||new Uint8Array(0))}))}function bo(e,t){if(Array.isArray(t)){var n=0|t[Ut];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&je(t,e),2&e&&Object.freeze(t),t}}function bn(e,t,n){return new Mo(e,t,n)}function So(e,t,n){return new Mo(e,t,n)}function rn(e,t,n){Qe(e,0|e[Ut],t,n,po(0|e[Ut]))}function R0(e,t,n){(t=Di(t))!=null&&(ii(e,n,5),e=e.g,Id(t),$d(e))}function I0(e,t,n){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(Ta(64,i));if(Ea(i)){if(s==="string")return Jg(i);if(s==="number")return Fd(i)}})(t),t!=null&&(typeof t=="string"&&Xm(t),t!=null))switch(ii(e,n,0),typeof t){case"number":e=e.g,io(t),Qr(e,De,Xe);break;case"bigint":n=BigInt.asUintN(64,t),n=new ud(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Qr(e.g,n.h,n.g);break;default:n=Xm(t),Qr(e.g,n.h,n.g)}}function P0(e,t,n){(t=mo(t))!=null&&t!=null&&(ii(e,n,0),oc(e.g,t))}function L0(e,t,n){(t=$g(t))!=null&&(ii(e,n,0),e.g.g.push(t?1:0))}function D0(e,t,n){(t=un(t))!=null&&ac(e,n,Ug(t))}function F0(e,t,n,i,s){Zl(e,n,T0(t,i),s)}function U0(e,t,n){(t=t==null||typeof t=="string"||t instanceof Fi?t:void 0)!=null&&ac(e,n,Xd(t,!0).buffer)}function N0(e,t,n){return(e.h===5||e.h===2)&&(t=xo(t,0|t[Ut],n),e.h==2?rc(e,Yl,t):t.push(Yl(e.g)),!0)}function Bi(e,t){return new fd(e,t)}function Fs(e,t){return(n,i)=>{{let r={ea:!0};i&&Object.assign(r,i),n=f0(n,void 0,void 0,r);try{let o=new e,a=o.v;nf(t)(a,n);var s=o}finally{p0(n)}}return s}}function pc(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};C0(this.v,t,mr(hc,dc,fc,e)),oo(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}function Jm(e){var t;return Ku===void 0&&(Ku=(function(){let n=null;if(!Qm)return n;try{let i=s=>s;n=Qm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=Ku)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Ty(e,...t){if(t.length===0)return Jm(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Jm(n)}function Pe(e,t){sc(e,3,t)}function le(e,t){sc(e,4,t)}function si(e,t){Wd(e,1,In,t)}function Fe(e,t){sc(e,10,t)}function ge(e,t){sc(e,15,t)}function vd(e,t){return t=t?t.clone():new rf,e.displayNamesLocale!==void 0?Se(t,1,Ca(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Se(t,1),e.maxResults!==void 0?is(t,2,e.maxResults):"maxResults"in e&&Se(t,2),e.scoreThreshold!==void 0?Vt(t,3,e.scoreThreshold):"scoreThreshold"in e&&Se(t,3),e.categoryAllowlist!==void 0?ql(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Se(t,4),e.categoryDenylist!==void 0?ql(t,5,e.categoryDenylist):"categoryDenylist"in e&&Se(t,5),t}function _1(e){let t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function df(e,t=-1,n=""){return{categories:e.map((i=>({index:ni(i,1)??0??-1,score:Ge(i,2)??0,categoryName:un(Ie(i,3))??""??"",displayName:un(Ie(i,4))??""??""}))),headIndex:t,headName:n}}function Ky(e){let t={classifications:ns(e,Fy,1).map((n=>df(me(n,X0,4)?.g()??[],ni(n,2)??0,un(Ie(n,3))??"")))};return(function(n){return Zx(Td?Ie(n,2,void 0,void 0,Wl):Ie(n,2))})(e)!=null&&(t.timestampMs=_1(h0(e))),t}function x1(e){var t=sr(e,3,Di,ir()),n=sr(e,2,mo,ir()),i=sr(e,1,un,ir()),s=sr(e,9,un,ir());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=me(e,td,4)?.l())&&(r.boundingBox={originX:ni(t,1,Es)??0,originY:ni(t,2,Es)??0,width:ni(t,3,Es)??0,height:ni(t,4,Es)??0,angle:0}),me(e,td,4)?.g().length)for(let o of me(e,td,4).g())r.keypoints.push({x:Ie(o,1,void 0,Es,Di)??0,y:Ie(o,2,void 0,Es,Di)??0,score:Ie(o,4,void 0,Es,Di)??0,label:un(Ie(o,3,void 0,Es))??""});return r}function vc(e){let t=[];for(let n of ns(e,Z0,1))t.push({x:Ge(n,1)??0,y:Ge(n,2)??0,z:Ge(n,3)??0,visibility:Ge(n,4)??0});return t}function va(e){let t=[];for(let n of ns(e,$0,1))t.push({x:Ge(n,1)??0,y:Ge(n,2)??0,z:Ge(n,3)??0,visibility:Ge(n,4)??0});return t}function lg(e){return Array.from(e,(t=>t>127?t-256:t))}function cg(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}async function y1(){if(Nl===void 0)try{await WebAssembly.instantiate(t2),Nl=!0}catch{Nl=!1}return Nl}async function ca(e,t=Ty``){let n=await y1()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}function M1(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function hg(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;await self.import(e.toString())}}function b1(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Bt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function ug(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=b1(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function dg(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function Ii(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Cs(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}async function e2(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await hg(r),!self.ModuleFactory||o&&(await hg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function nd(e,t){let n=me(e.baseOptions,Ql,1)||new Ql;typeof t=="string"?(Se(n,2,Ca(t)),Se(n,1)):t instanceof Uint8Array&&(Se(n,1,Rd(t,!1)),Se(n,2)),Wt(e.baseOptions,0,1,n)}function fg(e){try{let t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function Ct(e,t){e.C=Math.max(e.C,t)}function _c(e,t){e.B=new In,zn(e.B,2,"PassThroughCalculator"),Pe(e.B,"free_memory"),le(e.B,"free_memory_unused_out"),Fe(t,"free_memory"),si(t,e.B)}function ao(e,t){Pe(e.B,t),le(e.B,t+"_unused_out")}function xc(e){e.g.addBoolToStream(!0,"free_memory",e.C)}function Mn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}function pg(e,t,n){let i=e.g;if(n=Mn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function mg(e,t){let n=e.g,i=Mn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=Mn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=Mn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new xd(n,i,s,r)}function ff(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function La(e,t,n,i){return ff(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=mg(e,!0)),n=e.u):(e.A||(e.A=mg(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Ds(e,t,n){return ff(e,t),e=Mn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function yc(e,t,n){ff(e,t),e.B||(e.B=Mn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function pf(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}function Ki(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function yd(e){var t=Ki(e,1);if(!t){if(t=Ki(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=lo(e);var n=mf(e);if(yc(n,i,S1(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function S1(e){let t=Ki(e,2);if(!t){let n=lo(e);t=A1(e);let i=yd(e),s=w1(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Md(e)}return t}function lo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Mn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function w1(e){if(e=lo(e),!Ol)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Ol=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ol=e.R16F}return Ol}function mf(e){return e.l||(e.l=new wo),e.l}function A1(e){let t=lo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ki(e,2);return n||(n=Ds(mf(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Md(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function id(e){return{...s2,fillColor:(e=e||{}).color,...e}}function ji(e,t){return e instanceof Function?e(t):e}function vg(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function ha(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function Sa(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function _g(e,t,n){if(t.R())n(t.N());else{let i=t.ka()?t.ia():t.ja();e.m=e.m??new wo;let s=Sa(e);n((e=new Ze([i],t.m,!1,s.canvas,e.m,t.width,t.height)).N()),e.close()}}function xg(e,t,n,i){let s=(function(a){return a.g||(a.g=new n2),a.g})(e),r=Sa(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;La(s,r,!0,(()=>{(function(l,c,h,f){let u=l.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.I&&(function(d,p){if(d!==p)return!1;d=d.entries(),p=p.entries();for(let[g,m]of d){d=g;let _=m;var v=p.next();if(v.done)return!1;let[b,M]=v.value;if(v=M,d!==b||_[0]!==v[0]||_[1]!==v[1]||_[2]!==v[2]||_[3]!==v[3])return!1}return!!p.next().done})(l.I,f))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j);else{l.I=f;let d=Array(1024).fill(0);f.forEach(((p,v)=>{if(p.length!==4)throw Error(`Color at index ${v} is not a four-channel value.`);d[4*v]=p[0],d[4*v+1]=p[1],d[4*v+2]=p[2],d[4*v+3]=p[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(d))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function yg(e,t,n,i){let s=Sa(e),r=(function(l){return l.h||(l.h=new i2),l.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;La(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.C),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}function Li(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function T1(e){var t=Li(e,0);if(!t){t=co(e);let n=Mc(e),i=new Uint8Array(e.width*e.height*4);yc(n,t,Vl(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),pf(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Vl(e){let t=Li(e,2);if(!t){let n=co(e);t=Gl(e);let i=Li(e,1)||T1(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),fa(e)}return t}function co(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Mn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Mc(e){return e.l||(e.l=new wo),e.l}function Gl(e){let t=co(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Li(e,2);return n||(n=Ds(Mc(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function fa(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Mg(e){let t=co(e);return La(Mc(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}function gi(...e){return e.map((([t,n])=>({start:t,end:n})))}async function ue(e,t,n){return(async function(i,s,r,o){return e2(i,s,r,o)})(e,n.canvas??(M1()?void 0:document.createElement("canvas")),t,n)}function E1(e,t,n,i){if(e.U){let r=new Q0;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Vt(r,1,(s.left+s.right)/2),Vt(r,2,(s.top+s.bottom)/2),Vt(r,4,s.right-s.left),Vt(r,3,s.bottom-s.top)}else Vt(r,1,.5),Vt(r,2,.5),Vt(r,4,1),Vt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Vt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=b1(t);n=Ge(r,3)*a/o,s=Ge(r,4)*o/a,Vt(r,4,n),Vt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function _i(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");E1(e,t,n,e.C+1)}function ki(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");E1(e,t,n,i)}function ho(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Ze([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}function wg(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function Ag(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Tg(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Eg(e,t=!0){let n=[];for(let s of e){var i=mc(s);e=[];for(let r of i.g())i=t&&ni(r,1)!=null?ni(r,1)??0:-1,e.push({score:Ge(r,2)??0,index:i,categoryName:un(Ie(r,3))??""??"",displayName:un(Ie(r,4))??""??""});n.push(e)}return n}function Cg(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}function Rg(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Ig(e){try{if(!e.D)return e.h;e.D(e.h)}finally{xc(e)}}function Bl(e,t){e=Pa(e),t.push(vc(e))}function o2(e){let t=(function(n){return ns(n,In,1)})(e.ca()).filter((n=>(un(Ie(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(me(t[0],Hn,7)?.j()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=un(Ie(n,1))??""}))}function Pg(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Lg(e){try{let t=new bd(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{xc(e)}}function Dg(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Fg(e){try{let t=new wd(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{xc(e)}}var jr,Ul,Zu,bx,Sx,wx,sd,Ax,Cm,Ad,Td,Im,Og,ua,Ex,kg,Pm,Cx,Kr,Fi,Ix,Px,fo,Lx,Lm,la,On,Dx,Fx,od,Ux,eo,Dm,Hg,Wg,Ut,fr,Fm,no,ur,Hl,Nx,qg,Ox,Um,Bx,Kl,ad,kx,zx,Vx,Gx,Hx,Wx,De,Xe,Ta,qx,dr,ec,so,Yx,$x,Jx,jx,pa,Kx,ts,ny,cd,iy,oy,ay,cy,Es,qr,Hm,uy,$l,hd,dy,ud,fy,Jd,v0,jd,Kd,_0,x0,py,lc,y0,M0,Nt,Mo,my,gy,hc,uc,dd,qm,Ym,S0,w0,xy,yy,qe,My,sf,by,Ls,ju,Sy,sn,Ia,Zr,He,cr,mn,Is,Te,nn,Ve,O0,wy,Ay,Vn,fd,$m,Zm,Ku,Qm,B0,Ey,k0,z0,V0,jm,G0,H0,Hn,Je,Km,In,ga,tg,eg,Wn,W0,Cy,Ry,X0,q0,mc,Iy,Py,td,Y0,$0,Jr,Z0,Pa,Ly,Dy,Q0,Fy,Uy,ng,Ny,Oy,J0,By,rf,j0,ig,ky,sg,zl,Ql,ke,K0,Ye,gc,of,zy,Vy,t1,e1,pd,Gy,Yr,n1,Hy,i1,af,lf,s1,rg,r1,cf,o1,Wy,Xy,qy,a1,l1,c1,hf,md,h1,Yy,u1,$y,d1,og,f1,Zy,uf,p1,ed,ag,Qy,m1,gd,g1,Jy,v1,jy,Nl,t2,$r,_d,xd,wo,n2,i2,Ol,Ze,gg,s2,Cn,hn,bg,r2,Sg,vi,Gn,Kn,gf,vf,_f,C1,xf,yf,R1,Mf,I1,P1,Be,bf,Fn,yn,L1,Re,ti,Un,bd,Rn,Sd,Pi,ei,wd,Nn,D1=bm(()=>{jr=typeof self<"u"?self:{};bx=typeof TextDecoder<"u",wx=typeof TextEncoder<"u";Ax=_a(610401301,!1),Cm=_a(748402147,!0),Ad=_a(824648567,!0),Td=_a(824656860,_a(1,!0));Im=jr.navigator;sd=Im&&Im.userAgentData||null,Jl[" "]=function(){};Og={},ua=null;Ex=typeof Uint8Array<"u",kg=!(!(Ax&&sd&&sd.brands.length>0)&&(Rm().indexOf("Trident")!=-1||Rm().indexOf("MSIE")!=-1))&&typeof btoa=="function",Pm=/[-_.]/g,Cx={"-":"+",_:"/",".":"="};Kr={};Fi=class{h(){return new Uint8Array(Cd(this)||0)}constructor(e,t){if(Vg(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};fo=typeof Symbol=="function"&&typeof Symbol()=="symbol";Lx=Ui("jas",void 0,!0),Lm=Ui(void 0,"0di"),la=Ui(void 0,"1oa"),On=Ui(void 0,Symbol()),Dx=Ui(void 0,"0ub"),Fx=Ui(void 0,"0ubs"),od=Ui(void 0,"0ubsb"),Ux=Ui(void 0,"0actk"),eo=Ui("m_m","Pa",!0),Dm=Ui(),Hg={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Wg=Object.defineProperties,Ut=fo?Lx:"Ga",Fm=[];je(Fm,7),fr=Object.freeze(Fm);no={};ur={};Hl=class{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},Nx=Object.freeze({});qg={};Ox=jl((e=>typeof e=="number")),Um=jl((e=>typeof e=="string")),Bx=jl((e=>typeof e=="boolean")),Kl=typeof jr.BigInt=="function"&&typeof jr.BigInt(0)=="bigint";ad=jl((e=>Kl?e>=zx&&e<=Gx:e[0]==="-"?Nm(e,kx):Nm(e,Vx))),kx=Number.MIN_SAFE_INTEGER.toString(),zx=Kl?BigInt(Number.MIN_SAFE_INTEGER):void 0,Vx=Number.MAX_SAFE_INTEGER.toString(),Gx=Kl?BigInt(Number.MAX_SAFE_INTEGER):void 0;Hx=typeof Uint8Array.prototype.slice=="function",De=0,Xe=0;Ta=typeof BigInt=="function"?BigInt.asIntN:void 0,qx=typeof BigInt=="function"?BigInt.asUintN:void 0,dr=Number.isSafeInteger,ec=Number.isFinite,so=Math.trunc,Yx=Bn(0);$x=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;Jx={},jx=(function(){try{return Jl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),pa=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},Kx=jx?(Object.setPrototypeOf(pa.prototype,Map.prototype),Object.defineProperties(pa.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),pa):class extends Map{constructor(){super()}};ts=class extends Kx{constructor(e,t,n=km,i=km){super(),this.J=0|e[Ut],this.K=t,this.S=n,this.fa=this.K?ty:i;for(let s=0;s<e.length;s++){let r=e[s],o=n(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return xa(Array.from(super.entries(),e))}clear(){Qu(this),super.clear()}delete(e){return Qu(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new Hl(e,ey,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new Hl(e,ts.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return Qu(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};ts.prototype.toJSON=void 0;cd=class{},iy={Ka:!0};cy=Bn(0),Es={};qr=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};Hm=[];uy=class{constructor(e,t,n,i){if(Hm.length){let s=Hm.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Xd(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},$l=[];hd=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};ud=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};Jd=Ni(),v0=Ni(),jd=Ni(),Kd=Ni(),_0=Ni(),x0=Ni(),py=Ni(),lc=Ni(),y0=Ni(),M0=Ni();Nt=class{constructor(e,t){this.v=n0(e,t,void 0,2048)}toJSON(){return e0(this)}j(){var e=Zy,t=this.v,n=e.g,i=On;if(fo&&i&&t[i]?.[n]!=null&&to(Dx,3),t=e.g,Dm&&On&&Dm===void 0&&(i=(n=this.v)[On])&&(i=i.da))try{i(n,t,iy)}catch(s){Ng(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){let e=this.v,t=0|e[Ut];return Bd(this,e,t)?Nd(this,e,!0):new this.constructor(go(e,t,!1))}};Nt.prototype[eo]=no,Nt.prototype.toString=function(){return this.v.toString()};Mo=class{constructor(e,t,n){this.g=e,this.h=t,e=Jd,this.l=!!e&&n===e||!1}};my=cc((function(e,t,n,i,s){return e.h===2&&(Ra(e,Hd(t,i,n),s),!0)}),b0),gy=cc((function(e,t,n,i,s){return e.h===2&&(Ra(e,Hd(t,i,n),s),!0)}),b0),hc=Symbol(),uc=Symbol(),dd=Symbol(),qm=Symbol(),Ym=Symbol();xy=Bn(0);yy=cc((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=mi(e=Ra(e,rr([void 0,void 0],i),s)),s=po(i=0|t[Ut]),2&i)throw Error();let r=es(t,n,s);if(r instanceof ts)(2&r.J)!=0?(r=r.V(),r.push(e),Qe(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[Ut];8192&o||je(r,o|=8192),2&o&&(r=r0(r),Qe(t,i,n,r,s)),r.push(e)}else Qe(t,i,n,xa([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof ts)t.forEach(((r,o)=>{Zl(e,n,rr([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Zl(e,n,rr(o,i),s)}xa(t)}}));qe=bn((function(e,t,n){return e.h===5&&(rn(t,n,Yl(e.g)),!0)}),R0,lc),My=So(N0,(function(e,t,n){if((t=bo(Di,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ii(i,s,5),i=i.g,Id(r),$d(i))}}),lc),sf=So(N0,(function(e,t,n){if((t=bo(Di,t))!=null&&t.length){ii(e,n,2),yo(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Id(t[i]),$d(n)}}),lc),by=bn((function(e,t,n){return e.h===5&&(rn(t,n,(e=Yl(e.g))===0?void 0:e),!0)}),R0,lc),Ls=bn((function(e,t,n){return Ad?(e.h!==0?e=!1:(rn(t,n,ro(e.g,Yg)),e=!0),e):e.h===0&&(rn(t,n,ro(e.g,Pd)),!0)}),I0,x0),ju=bn((function(e,t,n){return Ad?(e.h!==0?t=!1:(rn(t,n,(e=ro(e.g,Yg))===xy?void 0:e),t=!0),t):e.h===0&&(rn(t,n,(e=ro(e.g,Pd))===0?void 0:e),!0)}),I0,x0),Sy=bn((function(e,t,n){return Ad?(e.h!==0?e=!1:(rn(t,n,ro(e.g,Xx)),e=!0),e):e.h===0&&(rn(t,n,ro(e.g,ld)),!0)}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(qx(64,i));if(Ea(i)){if(s==="string")return s=so(Number(i)),dr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(tc(i),i=ya(De,Xe))),i;if(s==="number")return(i=so(i))>=0&&dr(i)||(io(i),i=ld(De,Xe)),i}})(t),t!=null&&(typeof t=="string"&&Wm(t),t!=null))switch(ii(e,n,0),typeof t){case"number":e=e.g,io(t),Qr(e,De,Xe);break;case"bigint":n=BigInt.asUintN(64,t),n=new hd(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Qr(e.g,n.h,n.g);break;default:n=Wm(t),Qr(e.g,n.h,n.g)}}),py),sn=bn((function(e,t,n){return e.h===0&&(rn(t,n,Ps(e.g)),!0)}),P0,Kd),Ia=So((function(e,t,n){return(e.h===0||e.h===2)&&(t=xo(t,0|t[Ut],n),e.h==2?rc(e,Ps,t):t.push(Ps(e.g)),!0)}),(function(e,t,n){if((t=bo(mo,t))!=null&&t.length){n=Zd(e,n);for(let i=0;i<t.length;i++)oc(e.g,t[i]);Qd(e,n)}}),Kd),Zr=bn((function(e,t,n){return e.h===0&&(rn(t,n,(e=Ps(e.g))===0?void 0:e),!0)}),P0,Kd),He=bn((function(e,t,n){return e.h===0&&(rn(t,n,qd(e.g)),!0)}),L0,v0),cr=bn((function(e,t,n){return e.h===0&&(rn(t,n,(e=qd(e.g))===!1?void 0:e),!0)}),L0,v0),mn=So((function(e,t,n){return e.h===2&&(e=Yd(e),xo(t,0|t[Ut],n).push(e),!0)}),(function(e,t,n){if((t=bo(un,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&ac(i,s,Ug(r))}}),jd),Is=bn((function(e,t,n){return e.h===2&&(rn(t,n,(e=Yd(e))===""?void 0:e),!0)}),D0,jd),Te=bn((function(e,t,n){return e.h===2&&(rn(t,n,Yd(e)),!0)}),D0,jd),nn=(function(e,t,n=Jd){return new Mo(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=rr(void 0,i),xo(t,0|t[Ut],n).push(i),Ra(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)F0(e,t[r],n,i,s);1&(e=0|t[Ut])||je(t,1|e)}})),Ve=cc((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[Ut];return o0(t,o,r,n,po(o)),Ra(e,t=Hd(t,i,n),s),!0}),F0),O0=bn((function(e,t,n){return e.h===2&&(rn(t,n,g0(e)),!0)}),U0,y0),wy=So((function(e,t,n){return(e.h===0||e.h===2)&&(t=xo(t,0|t[Ut],n),e.h==2?rc(e,ss,t):t.push(ss(e.g)),!0)}),(function(e,t,n){if((t=bo(Zg,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ii(i,s,0),yo(i.g,r))}}),_0),Ay=bn((function(e,t,n){return e.h===0&&(rn(t,n,(e=ss(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=Zg(t))!=null&&t!=null&&(ii(e,n,0),yo(e.g,t))}),_0),Vn=bn((function(e,t,n){return e.h===0&&(rn(t,n,Ps(e.g)),!0)}),(function(e,t,n){(t=mo(t))!=null&&(t=parseInt(t,10),ii(e,n,0),oc(e.g,t))}),M0),fd=class{constructor(t,n){var i=Hn;this.g=t,this.h=n,this.m=me,this.j=Wt,this.defaultValue=void 0,this.l=i.Oa!=null?qg:void 0}register(){Jl(this)}};$m=class extends Nt{constructor(e){super(e)}},Zm=[0,Is,bn((function(e,t,n){return e.h===2&&(rn(t,n,(e=g0(e))===hr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Nt){let i=t.Ra;return void(i?(t=i(t),t!=null&&ac(e,n,Xd(t,!0).buffer)):to(od,3))}if(Array.isArray(t))return void to(od,3)}U0(e,t,n)}),y0)],Qm=globalThis.trustedTypes;B0=[0,sn,Vn,He,-1,Ia,Vn,-1,He],Ey=class extends Nt{constructor(e){super(e)}},k0=[0,He,Te,He,Vn,-1,So((function(e,t,n){return(e.h===0||e.h===2)&&(t=xo(t,0|t[Ut],n),e.h==2?rc(e,hy,t):t.push(Ps(e.g)),!0)}),(function(e,t,n){if((t=bo(mo,t))!=null&&t.length){n=Zd(e,n);for(let i=0;i<t.length;i++)oc(e.g,t[i]);Qd(e,n)}}),M0),Te,-1,[0,He,-1],Vn,He,-1],z0=[0,3,He,-1,2,[0,sn],[0,Vn,He],[0,Te,-1],[0]],V0=[0,Te,-2],jm=class extends Nt{constructor(e){super(e)}},G0=[0],H0=[0,sn,He,1,He,-4],Hn=class extends Nt{constructor(e){super(e,2)}},Je={};Je[336783863]=[0,Te,He,-1,sn,[0,[1,2,3,4,5,6,7,8,9],Ve,G0,Ve,k0,Ve,V0,Ve,H0,Ve,B0,Ve,[0,Te,-2],Ve,[0,Te,Vn],Ve,z0,Ve,[0,Vn,-1,He]],[0,Te],He,[0,[1,3],[2,4],Ve,[0,Ia],-1,Ve,[0,mn],-1,nn,[0,Te,-1]],Te];Km=[0,ju,-1,cr,-3,ju,Ia,Is,Zr,ju,-1,cr,Zr,cr,-2,Is];In=class extends Nt{constructor(e){super(e,500)}o(e){return Wt(this,0,7,e)}},ga=[-1,{}],tg=[0,Te,1,ga],eg=[0,Te,mn,ga];Wn=class extends Nt{constructor(e){super(e,500)}o(e){return Wt(this,0,1001,e)}},W0=[-500,nn,[-500,Is,-1,mn,-3,[-2,Je,He],nn,Zm,Zr,-1,tg,eg,nn,[0,Is,cr],Is,Km,Zr,mn,987,mn],4,nn,[-500,Te,-1,[-1,{}],998,Te],nn,[-500,Te,mn,-1,[-2,{},He],997,mn,-1],Zr,nn,[-500,Te,mn,ga,998,mn],mn,Zr,tg,eg,nn,[0,Is,-1,ga],mn,-2,Km,Is,-1,cr,[0,cr,Ay],978,ga,nn,Zm];Wn.prototype.g=pc(W0);Cy=Fs(Wn,W0),Ry=class extends Nt{constructor(e){super(e)}},X0=class extends Nt{constructor(e){super(e)}g(){return ns(this,Ry,1)}},q0=[0,nn,[0,sn,qe,Te,-1]],mc=Fs(X0,q0),Iy=class extends Nt{constructor(e){super(e)}},Py=class extends Nt{constructor(e){super(e)}},td=class extends Nt{constructor(e){super(e)}l(){return me(this,Iy,2)}g(){return ns(this,Py,5)}},Y0=Fs(class extends Nt{constructor(e){super(e)}},[0,mn,Ia,sf,[0,Vn,[0,sn,-3],[0,qe,-3],[0,sn,-1,[0,nn,[0,sn,-2]]],nn,[0,qe,-1,Te,qe]],Te,-1,Ls,nn,[0,sn,qe],mn,Ls]),$0=class extends Nt{constructor(e){super(e)}},Jr=Fs(class extends Nt{constructor(e){super(e)}},[0,nn,[0,qe,-4]]),Z0=class extends Nt{constructor(e){super(e)}},Pa=Fs(class extends Nt{constructor(e){super(e)}},[0,nn,[0,qe,-4]]),Ly=class extends Nt{constructor(e){super(e)}},Dy=[0,sn,-1,sf,Vn],Q0=class extends Nt{constructor(e){super(e)}};Q0.prototype.g=pc([0,qe,-4,Ls]);Fy=class extends Nt{constructor(e){super(e)}},Uy=Fs(class extends Nt{constructor(e){super(e)}},[0,nn,[0,1,sn,Te,q0],Ls]),ng=class extends Nt{constructor(e){super(e)}},Ny=class extends Nt{constructor(e){super(e)}na(){let e=Ie(this,1,void 0,void 0,s0);return e??hr()}},Oy=class extends Nt{constructor(e){super(e)}},J0=[1,2],By=Fs(class extends Nt{constructor(e){super(e)}},[0,nn,[0,J0,Ve,[0,sf],Ve,[0,O0],sn,Te],Ls]),rf=class extends Nt{constructor(e){super(e)}},j0=[0,Te,sn,qe,mn,-1],ig=class extends Nt{constructor(e){super(e)}},ky=[0,He,-1],sg=class extends Nt{constructor(e){super(e)}},zl=[1,2,3,4,5,6],Ql=class extends Nt{constructor(e){super(e)}g(){return Ie(this,1,void 0,void 0,s0)!=null}l(){return un(Ie(this,2))!=null}},ke=class extends Nt{constructor(e){super(e)}g(){return $g(Ie(this,2))??!1}},K0=[0,O0,Te,[0,sn,Ls,-1],[0,Sy,Ls]],Ye=[0,K0,He,[0,zl,Ve,H0,Ve,k0,Ve,B0,Ve,G0,Ve,V0,Ve,z0],Vn],gc=class extends Nt{constructor(e){super(e)}},of=[0,Ye,qe,-1,sn],zy=Bi(502141897,gc);Je[502141897]=of;Vy=Fs(class extends Nt{constructor(e){super(e)}},[0,[0,Vn,-1,My,wy],Dy]),t1=class extends Nt{constructor(e){super(e)}},e1=class extends Nt{constructor(e){super(e)}},pd=[0,Ye,qe,[0,Ye],He],Gy=Bi(508968150,e1);Je[508968150]=[0,Ye,of,pd,qe,[0,[0,K0]]],Je[508968149]=pd;Yr=class extends Nt{constructor(e){super(e)}l(){return me(this,rf,2)}g(){Se(this,2)}},n1=[0,Ye,j0];Je[478825465]=n1;Hy=class extends Nt{constructor(e){super(e)}},i1=class extends Nt{constructor(e){super(e)}},af=class extends Nt{constructor(e){super(e)}},lf=class extends Nt{constructor(e){super(e)}},s1=class extends Nt{constructor(e){super(e)}},rg=[0,Ye,[0,Ye],n1,-1],r1=[0,Ye,qe,sn],cf=[0,Ye,qe],o1=[0,Ye,r1,cf,qe],Wy=Bi(479097054,s1);Je[479097054]=[0,Ye,o1,rg],Je[463370452]=rg,Je[464864288]=r1;Xy=Bi(462713202,lf);Je[462713202]=o1,Je[474472470]=cf;qy=class extends Nt{constructor(e){super(e)}},a1=class extends Nt{constructor(e){super(e)}},l1=class extends Nt{constructor(e){super(e)}},c1=class extends Nt{constructor(e){super(e)}},hf=[0,Ye,qe,-1,sn],md=[0,Ye,qe,He];c1.prototype.g=pc([0,Ye,cf,[0,Ye],of,pd,hf,md]);h1=class extends Nt{constructor(e){super(e)}},Yy=Bi(456383383,h1);Je[456383383]=[0,Ye,j0];u1=class extends Nt{constructor(e){super(e)}},$y=Bi(476348187,u1);Je[476348187]=[0,Ye,ky];d1=class extends Nt{constructor(e){super(e)}},og=class extends Nt{constructor(e){super(e)}},f1=[0,Vn,-1],Zy=Bi(458105876,class extends Nt{constructor(e){super(e)}g(){let e;var t=this.v;let n=0|t[Ut];return e=kn(this,n),t=(function(i,s,r,o){var a=og;!o&&vo(i)&&(r=0|(s=i.v)[Ut]);var l=es(s,2);if(i=!1,l==null){if(o)return zm();l=[]}else if(l.constructor===ts){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Ut])):l=[];if(o){if(!l.length)return zm();i||(i=!0,Aa(l))}else i&&(i=!1,xa(l),l=r0(l));return!i&&32&r&&wa(l,32),r=Qe(s,r,2,o=new ts(l,a,Qx,void 0)),i||pr(s,r),o})(this,t,n,e),!e&&og&&(t.ra=!0),t}});Je[458105876]=[0,f1,yy,[!0,Ls,[0,Te,-1,mn]],[0,Ia,He,Vn]];uf=class extends Nt{constructor(e){super(e)}},p1=Bi(458105758,uf);Je[458105758]=[0,Ye,Te,f1];ed=class extends Nt{constructor(e){super(e)}},ag=[0,by,-1,cr],Qy=class extends Nt{constructor(e){super(e)}},m1=class extends Nt{constructor(e){super(e)}},gd=[1,2];m1.prototype.g=pc([0,gd,Ve,ag,Ve,[0,nn,ag]]);g1=class extends Nt{constructor(e){super(e)}},Jy=Bi(443442058,g1);Je[443442058]=[0,Ye,Te,sn,qe,mn,-1,He,qe],Je[514774813]=hf;v1=class extends Nt{constructor(e){super(e)}},jy=Bi(516587230,v1);Je[516587230]=[0,Ye,hf,md,qe],Je[518928384]=md;t2=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);$r=class{};$r.forVisionTasks=function(e){return ca("vision",e)},$r.forTextTasks=function(e){return ca("text",e)},$r.forGenAiExperimentalTasks=function(e){return ca("genai_experimental",e)},$r.forGenAiTasks=function(e){return ca("genai",e)},$r.forAudioTasks=function(e){return ca("audio",e)},$r.isSimdSupported=function(){return y1()};_d=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(me(this.baseOptions,Ql,1)?.g()||me(this.baseOptions,Ql,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=me(i.baseOptions,sg,3);if(!r){var o=r=new sg,a=new jm;ma(o,4,zl,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new Ey,ma(s,2,zl,o)):(s=r,o=new jm,ma(s,4,zl,o))),Wt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),nd(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)nd(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{nd(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=Cy(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,fg(this)}finishProcessing(){this.g.finishProcessing(),fg(this)}close(){this.B=void 0,this.g.closeGraph()}};_d.prototype.close=_d.prototype.close;xd=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};wo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=Mn(e.createProgram(),"Failed to create WebGL program"),this.X=pg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=pg(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},n2=class extends wo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=Ds(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=Ds(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.P=Mn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Mn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Mn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.M,0),e.uniform1i(this.P,1),e.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},i2=class extends wo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=Ds(this,e),e.activeTexture(e.TEXTURE2),this.C=Ds(this,e)}m(){super.m();let e=this.g;this.M=Mn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Mn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Mn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.M,1),e.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};Ze=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--gg===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ki(this,0)}ka(){return!!Ki(this,1)}R(){return!!Ki(this,2)}ja(){return(t=Ki(e=this,0))||(t=yd(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return yd(this)}N(){return S1(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=lo(this),s=mf(this);i.activeTexture(i.TEXTURE1),n=Ds(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=w1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),yc(s,i,n),La(s,i,!1,(()=>{A1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Md(this)})),pf(s),Md(this)}}e.push(n)}return new Ze(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&lo(this).deleteTexture(Ki(this,2)),gg=-1}};Ze.prototype.close=Ze.prototype.close,Ze.prototype.clone=Ze.prototype.clone,Ze.prototype.getAsWebGLTexture=Ze.prototype.N,Ze.prototype.getAsFloat32Array=Ze.prototype.ia,Ze.prototype.getAsUint8Array=Ze.prototype.ja,Ze.prototype.hasWebGLTexture=Ze.prototype.R,Ze.prototype.hasFloat32Array=Ze.prototype.ka,Ze.prototype.hasUint8Array=Ze.prototype.Fa;gg=250,s2={color:"white",lineWidth:4,radius:6};Cn=class{constructor(e,t){typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}ya(e,t){if(e){var n=ha(this);t=id(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=ji(t.fillColor,{index:s,from:r}),n.strokeStyle=ji(t.color,{index:s,from:r}),n.lineWidth=ji(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,ji(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}xa(e,t,n){if(e&&t){var i=ha(this);n=id(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=ji(n.color,{index:r,from:t,to:a}),i.lineWidth=ji(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(e,t){let n=ha(this);t=id(t),n.save(),n.beginPath(),n.lineWidth=ji(t.lineWidth,{}),n.strokeStyle=ji(t.color,{}),n.fillStyle=ji(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}va(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=Sa(i);_g(i,s,(l=>{xg(i,l,r,o),(l=ha(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,n,t):xg(this,e.N(),n,t)}wa(e,t,n){this.l?(function(i,s,r,o){let a=Sa(i);_g(i,s,(l=>{yg(i,l,r,o),(l=ha(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,t,n):yg(this,e.N(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};Cn.prototype.close=Cn.prototype.close,Cn.prototype.drawConfidenceMask=Cn.prototype.wa,Cn.prototype.drawCategoryMask=Cn.prototype.va,Cn.prototype.drawBoundingBox=Cn.prototype.ua,Cn.prototype.drawConnectors=Cn.prototype.xa,Cn.prototype.drawLandmarks=Cn.prototype.ya,Cn.lerp=function(e,t,n,i,s){return vg(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},Cn.clamp=vg;hn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--bg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Li(this,0)}la(){return!!Li(this,1)}R(){return!!Li(this,2)}Ca(){return T1(this)}Ba(){var e=Li(this,1);return e||(Vl(this),Gl(this),e=Mg(this),fa(this),this.g.push(e),this.j=!0),e}N(){return Vl(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=co(this),s=Mc(this);i.activeTexture(i.TEXTURE1),n=Ds(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),yc(s,i,n),La(s,i,!1,(()=>{Gl(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),fa(this)})),pf(s),fa(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Vl(this),Gl(this),n=Mg(this),fa(this)}e.push(n)}return new hn(e,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Li(this,1).close(),this.m&&co(this).deleteTexture(Li(this,2)),bg=-1}};hn.prototype.close=hn.prototype.close,hn.prototype.clone=hn.prototype.clone,hn.prototype.getAsWebGLTexture=hn.prototype.N,hn.prototype.getAsImageBitmap=hn.prototype.Ba,hn.prototype.getAsImageData=hn.prototype.Ca,hn.prototype.hasWebGLTexture=hn.prototype.R,hn.prototype.hasImageBitmap=hn.prototype.la,hn.prototype.hasImageData=hn.prototype.Ea;bg=250;r2=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Sg=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:M1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Bt(this,i||"input_audio",(r=>{Bt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){Ii(this,"__graph_config__",(t=>{e(t)})),Bt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Bt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Bt(this,t,(i=>{let[s,r]=ug(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Bt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Bt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Bt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Bt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Bt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Bt(this,t,(i=>{Bt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Bt(this,t,(i=>{dg(this,Object.keys(e),(s=>{dg(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Bt(this,n,(s=>{Bt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Bt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)Bt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Bt(this,t,(n=>{Bt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Bt(this,n,(i=>{Bt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)Bt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Ii(this,e,t),Bt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Cs(this,e,t),Bt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Ii(this,e,t),Bt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Cs(this,e,t),Bt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Ii(this,e,t),Bt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Cs(this,e,t),Bt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Ii(this,e,t),Bt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Cs(this,e,t),Bt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Ii(this,e,t),Bt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Cs(this,e,t),Bt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Ii(this,e,t),Bt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Cs(this,e,t),Bt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Ii(this,e,t),Bt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Cs(this,e,t),Bt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ii(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Bt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Sg{get ga(){return this.i}pa(e,t,n){Bt(this,t,(i=>{let[s,r]=ug(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){Ii(this,e,t),Bt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Cs(this,e,t),Bt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}})),vi=class extends r2{};Gn=class extends _d{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new wo}l(e,t=!0){if("runningMode"in e&&Se(this.baseOptions,2,Ma(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};Gn.prototype.close=Gn.prototype.close;Kn=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Wt(e=this.h=new gc,0,1,t=new ke),Vt(this.h,2,.5),Vt(this.h,3,.3)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Vt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Vt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},_i(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},ki(this,e,n,t),this.j}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"norm_rect_in"),ge(e,"detections");let t=new Hn;Oi(t,zy,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect_in"),le(n,"DETECTIONS:detections"),n.o(t),si(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Y0(r),this.j.detections.push(x1(i));Ct(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Kn.prototype.detectForVideo=Kn.prototype.G,Kn.prototype.detect=Kn.prototype.F,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=async function(e,t){return ue(Kn,e,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(e,t){return ue(Kn,e,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(e,t){return ue(Kn,e,t)};gf=gi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),vf=gi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),_f=gi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),C1=gi([474,475],[475,476],[476,477],[477,474]),xf=gi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),yf=gi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),R1=gi([469,470],[470,471],[471,472],[472,469]),Mf=gi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),I1=[...gf,...vf,..._f,...xf,...yf,...Mf],P1=gi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Be=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Wt(e=this.h=new e1,0,1,t=new ke),this.A=new t1,Wt(this.h,0,3,this.A),this.u=new gc,Wt(this.h,0,2,this.u),is(this.u,4,1),Vt(this.u,2,.5),Vt(this.A,2,.5),Vt(this.h,4,.5)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numFaces"in e&&is(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Vt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Vt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Vt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return wg(this),_i(this,e,t),this.j}G(e,t,n){return wg(this),ki(this,e,n,t),this.j}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"norm_rect"),ge(e,"face_landmarks");let t=new Hn;Oi(t,Gy,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),le(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),si(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Pa(r),this.j.faceLandmarks.push(vc(i));Ct(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Ct(this,i)})),this.outputFaceBlendshapes&&(ge(e,"blendshapes"),le(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=mc(r),this.j.faceBlendshapes.push(df(i.g()??[]));Ct(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Ct(this,i)}))),this.outputFacialTransformationMatrixes&&(ge(e,"face_geometry"),le(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=me(i=Vy(r),Ly,2))&&this.j.facialTransformationMatrixes.push({rows:ni(i,1)??0??0,columns:ni(i,2)??0??0,data:sr(i,3,Di,ir()).slice()??[]});Ct(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Ct(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Be.prototype.detectForVideo=Be.prototype.G,Be.prototype.detect=Be.prototype.F,Be.prototype.setOptions=Be.prototype.o,Be.createFromModelPath=function(e,t){return ue(Be,e,{baseOptions:{modelAssetPath:t}})},Be.createFromModelBuffer=function(e,t){return ue(Be,e,{baseOptions:{modelAssetBuffer:t}})},Be.createFromOptions=function(e,t){return ue(Be,e,t)},Be.FACE_LANDMARKS_LIPS=gf,Be.FACE_LANDMARKS_LEFT_EYE=vf,Be.FACE_LANDMARKS_LEFT_EYEBROW=_f,Be.FACE_LANDMARKS_LEFT_IRIS=C1,Be.FACE_LANDMARKS_RIGHT_EYE=xf,Be.FACE_LANDMARKS_RIGHT_EYEBROW=yf,Be.FACE_LANDMARKS_RIGHT_IRIS=R1,Be.FACE_LANDMARKS_FACE_OVAL=Mf,Be.FACE_LANDMARKS_CONTOURS=I1,Be.FACE_LANDMARKS_TESSELATION=P1;bf=gi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Fn=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Wt(e=this.j=new s1,0,1,t=new ke),this.u=new lf,Wt(this.j,0,2,this.u),this.D=new af,Wt(this.u,0,3,this.D),this.A=new i1,Wt(this.u,0,2,this.A),this.h=new Hy,Wt(this.j,0,3,this.h),Vt(this.A,2,.5),Vt(this.u,4,.5),Vt(this.D,2,.5)}get baseOptions(){return me(this.j,ke,1)}set baseOptions(e){Wt(this.j,0,1,e)}o(e){if(is(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Vt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Vt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Vt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Yr,n=t,i=vd(e.cannedGesturesClassifierOptions,me(this.h,Yr,3)?.l());Wt(n,0,2,i),Wt(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&me(this.h,Yr,3)?.g();return e.customGesturesClassifierOptions?(Wt(n=t=new Yr,0,2,i=vd(e.customGesturesClassifierOptions,me(this.h,Yr,4)?.l())),Wt(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&me(this.h,Yr,4)?.g(),this.l(e)}Ha(e,t){return Ag(this),_i(this,e,t),Tg(this)}Ia(e,t,n){return Ag(this),ki(this,e,n,t),Tg(this)}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"norm_rect"),ge(e,"hand_gestures"),ge(e,"hand_landmarks"),ge(e,"world_hand_landmarks"),ge(e,"handedness");let t=new Hn;Oi(t,Wy,this.j);let n=new In;zn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),le(n,"HAND_GESTURES:hand_gestures"),le(n,"LANDMARKS:hand_landmarks"),le(n,"WORLD_LANDMARKS:world_hand_landmarks"),le(n,"HANDEDNESS:handedness"),n.o(t),si(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Pa(r);let o=[];for(let a of ns(i,Z0,1))o.push({x:Ge(a,1)??0,y:Ge(a,2)??0,z:Ge(a,3)??0,visibility:Ge(a,4)??0});this.landmarks.push(o)}Ct(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Jr(r);let o=[];for(let a of ns(i,$0,1))o.push({x:Ge(a,1)??0,y:Ge(a,2)??0,z:Ge(a,3)??0,visibility:Ge(a,4)??0});this.worldLandmarks.push(o)}Ct(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Eg(i,!1)),Ct(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Eg(i)),Ct(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fn.prototype.recognizeForVideo=Fn.prototype.Ia,Fn.prototype.recognize=Fn.prototype.Ha,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=function(e,t){return ue(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return ue(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return ue(Fn,e,t)},Fn.HAND_CONNECTIONS=bf;yn=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Wt(e=this.h=new lf,0,1,t=new ke),this.u=new af,Wt(this.h,0,3,this.u),this.j=new i1,Wt(this.h,0,2,this.j),is(this.j,3,1),Vt(this.j,2,.5),Vt(this.u,2,.5),Vt(this.h,4,.5)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numHands"in e&&is(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Vt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Vt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Vt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],_i(this,e,t),Cg(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ki(this,e,n,t),Cg(this)}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"norm_rect"),ge(e,"hand_landmarks"),ge(e,"world_hand_landmarks"),ge(e,"handedness");let t=new Hn;Oi(t,Xy,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),le(n,"LANDMARKS:hand_landmarks"),le(n,"WORLD_LANDMARKS:world_hand_landmarks"),le(n,"HANDEDNESS:handedness"),n.o(t),si(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Pa(r),this.landmarks.push(vc(i));Ct(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Jr(r),this.worldLandmarks.push(va(i));Ct(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let l of i){i=mc(l);let c=[];for(let h of i.g())c.push({score:Ge(h,2)??0,index:ni(h,1)??0??-1,categoryName:un(Ie(h,3))??""??"",displayName:un(Ie(h,4))??""??""});a.push(c)}o.call(r,...a),Ct(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};yn.prototype.detectForVideo=yn.prototype.G,yn.prototype.detect=yn.prototype.F,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(e,t){return ue(yn,e,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(e,t){return ue(yn,e,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(e,t){return ue(yn,e,t)},yn.HAND_CONNECTIONS=bf;L1=gi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Re=class extends Gn{constructor(e,t){super(new vi(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Wt(e=this.j=new c1,0,1,t=new ke),this.I=new af,Wt(this.j,0,2,this.I),this.W=new qy,Wt(this.j,0,3,this.W),this.u=new gc,Wt(this.j,0,4,this.u),this.O=new t1,Wt(this.j,0,5,this.O),this.A=new a1,Wt(this.j,0,6,this.A),this.M=new l1,Wt(this.j,0,7,this.M),Vt(this.u,2,.5),Vt(this.u,3,.3),Vt(this.O,2,.5),Vt(this.A,2,.5),Vt(this.A,3,.3),Vt(this.M,2,.5),Vt(this.I,2,.5)}get baseOptions(){return me(this.j,ke,1)}set baseOptions(e){Wt(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Vt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Vt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Vt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Vt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Vt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Vt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Vt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,Rg(this),_i(this,e,i),Ig(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,Rg(this),ki(this,e,s,t),Ig(this)}m(){var e=new Wn;Fe(e,"input_frames_image"),ge(e,"pose_landmarks"),ge(e,"pose_world_landmarks"),ge(e,"face_landmarks"),ge(e,"left_hand_landmarks"),ge(e,"left_hand_world_landmarks"),ge(e,"right_hand_landmarks"),ge(e,"right_hand_world_landmarks");let t=new Hn,n=new $m;zn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))Se(s,2,ic(r,0,ba));else{if(!(typeof r=="string"||r instanceof Fi||Ed(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Rs(s,2,Rd(r,!1),hr())}})(n,this.j.g());let i=new In;zn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Wd(i,8,$m,n),Pe(i,"IMAGE:input_frames_image"),le(i,"POSE_LANDMARKS:pose_landmarks"),le(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),le(i,"FACE_LANDMARKS:face_landmarks"),le(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),le(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),le(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),le(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),si(e,i),_c(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Bl(s,this.h.poseLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Jr(s),o.push(va(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Ct(this,s)})),this.outputPoseSegmentationMasks&&(le(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),ao(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[ho(this,s,!0,!this.D)],Ct(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Ct(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Bl(s,this.h.faceLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Ct(this,s)})),this.outputFaceBlendshapes&&(ge(e,"extra_blendshapes"),le(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=mc(s),o.push(df(s.g()??[]))),Ct(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Ct(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Bl(s,this.h.leftHandLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Jr(s),o.push(va(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Bl(s,this.h.rightHandLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Jr(s),o.push(va(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Ct(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Re.prototype.detectForVideo=Re.prototype.G,Re.prototype.detect=Re.prototype.F,Re.prototype.setOptions=Re.prototype.o,Re.createFromModelPath=function(e,t){return ue(Re,e,{baseOptions:{modelAssetPath:t}})},Re.createFromModelBuffer=function(e,t){return ue(Re,e,{baseOptions:{modelAssetBuffer:t}})},Re.createFromOptions=function(e,t){return ue(Re,e,t)},Re.HAND_CONNECTIONS=bf,Re.POSE_CONNECTIONS=L1,Re.FACE_LANDMARKS_LIPS=gf,Re.FACE_LANDMARKS_LEFT_EYE=vf,Re.FACE_LANDMARKS_LEFT_EYEBROW=_f,Re.FACE_LANDMARKS_LEFT_IRIS=C1,Re.FACE_LANDMARKS_RIGHT_EYE=xf,Re.FACE_LANDMARKS_RIGHT_EYEBROW=yf,Re.FACE_LANDMARKS_RIGHT_IRIS=R1,Re.FACE_LANDMARKS_FACE_OVAL=Mf,Re.FACE_LANDMARKS_CONTOURS=I1,Re.FACE_LANDMARKS_TESSELATION=P1;ti=class extends Gn{constructor(e,t){super(new vi(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Wt(e=this.h=new h1,0,1,t=new ke)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return Wt(this.h,0,2,vd(e,me(this.h,rf,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},_i(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},ki(this,e,n,t),this.j}m(){var e=new Wn;Fe(e,"input_image"),Fe(e,"norm_rect"),ge(e,"classifications");let t=new Hn;Oi(t,Yy,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Pe(n,"IMAGE:input_image"),Pe(n,"NORM_RECT:norm_rect"),le(n,"CLASSIFICATIONS:classifications"),n.o(t),si(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=Ky(Uy(i)),Ct(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ti.prototype.classifyForVideo=ti.prototype.ta,ti.prototype.classify=ti.prototype.sa,ti.prototype.setOptions=ti.prototype.o,ti.createFromModelPath=function(e,t){return ue(ti,e,{baseOptions:{modelAssetPath:t}})},ti.createFromModelBuffer=function(e,t){return ue(ti,e,{baseOptions:{modelAssetBuffer:t}})},ti.createFromOptions=function(e,t){return ue(ti,e,t)};Un=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!0),this.h=new u1,this.embeddings={embeddings:[]},Wt(e=this.h,0,1,t=new ke)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){var t=this.h,n=me(this.h,ig,2);return n=n?n.clone():new ig,e.l2Normalize!==void 0?Se(n,1,Ma(e.l2Normalize)):"l2Normalize"in e&&Se(n,1),e.quantize!==void 0?Se(n,2,Ma(e.quantize)):"quantize"in e&&Se(n,2),Wt(t,0,2,n),this.l(e)}za(e,t){return _i(this,e,t),this.embeddings}Aa(e,t,n){return ki(this,e,n,t),this.embeddings}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"norm_rect"),ge(e,"embeddings_out");let t=new Hn;Oi(t,$y,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),le(n,"EMBEDDINGS:embeddings_out"),n.o(t),si(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=By(i),this.embeddings=(function(r){return{embeddings:ns(r,Oy,1).map((o=>{let a={headIndex:ni(o,3)??0??-1,headName:un(Ie(o,4))??""??""};var l=o.v;return a0(l,0|l[Ut],ng,Ju(o,1))!==void 0?(o=sr(o=me(o,ng,Ju(o,1),void 0),1,Di,ir()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=me(o,Ny,Ju(o,2),void 0)?.na()?.h()??l),a})),timestampMs:_1(h0(r))}})(i),Ct(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Un.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=cg(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=cg(lg(e.quantizedEmbedding),lg(t.quantizedEmbedding))}return e},Un.prototype.embedForVideo=Un.prototype.Aa,Un.prototype.embed=Un.prototype.za,Un.prototype.setOptions=Un.prototype.o,Un.createFromModelPath=function(e,t){return ue(Un,e,{baseOptions:{modelAssetPath:t}})},Un.createFromModelBuffer=function(e,t){return ue(Un,e,{baseOptions:{modelAssetBuffer:t}})},Un.createFromOptions=function(e,t){return ue(Un,e,t)};bd=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};bd.prototype.close=bd.prototype.close;Rn=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new uf,this.A=new d1,Wt(this.h,0,3,this.A),Wt(e=this.h,0,1,t=new ke)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Se(this.h,2,Ca(e.displayNamesLocale)):"displayNamesLocale"in e&&Se(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){o2(this)}segment(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Pg(this),_i(this,e,i),Lg(this)}La(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Pg(this),ki(this,e,s,t),Lg(this)}Da(){return this.u}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"norm_rect");let t=new Hn;Oi(t,p1,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),n.o(t),si(e,n),_c(this,e),this.outputConfidenceMasks&&(ge(e,"confidence_masks"),le(n,"CONFIDENCE_MASKS:confidence_masks"),ao(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ho(this,r,!0,!this.j))),Ct(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ct(this,i)}))),this.outputCategoryMask&&(ge(e,"category_mask"),le(n,"CATEGORY_MASK:category_mask"),ao(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ho(this,i,!1,!this.j),Ct(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ct(this,i)}))),ge(e,"quality_scores"),le(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ct(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Rn.prototype.getLabels=Rn.prototype.Da,Rn.prototype.segmentForVideo=Rn.prototype.La,Rn.prototype.segment=Rn.prototype.segment,Rn.prototype.setOptions=Rn.prototype.o,Rn.createFromModelPath=function(e,t){return ue(Rn,e,{baseOptions:{modelAssetPath:t}})},Rn.createFromModelBuffer=function(e,t){return ue(Rn,e,{baseOptions:{modelAssetBuffer:t}})},Rn.createFromOptions=function(e,t){return ue(Rn,e,t)};Sd=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Sd.prototype.close=Sd.prototype.close;Pi=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new uf,this.u=new d1,Wt(this.h,0,3,this.u),Wt(e=this.h,0,1,t=new ke)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){let s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new m1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new ed;Rs(r,3,Ma(!0),!1),Rs(r,1,da(t.keypoint.x),0),Rs(r,2,da(t.keypoint.y),0),ma(i,1,gd,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new Qy;for(r of t.scribble)Rs(t=new ed,3,Ma(!0),!1),Rs(t,1,da(r.x),0),Rs(t,2,da(r.y),0),Wd(a,1,ed,t);ma(i,2,gd,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),_i(this,e,s);t:{try{let a=new Sd(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{xc(this)}o=void 0}return o}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"roi_in"),Fe(e,"norm_rect_in");let t=new Hn;Oi(t,p1,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Pe(n,"IMAGE:image_in"),Pe(n,"ROI:roi_in"),Pe(n,"NORM_RECT:norm_rect_in"),n.o(t),si(e,n),_c(this,e),this.outputConfidenceMasks&&(ge(e,"confidence_masks"),le(n,"CONFIDENCE_MASKS:confidence_masks"),ao(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ho(this,r,!0,!this.j))),Ct(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ct(this,i)}))),this.outputCategoryMask&&(ge(e,"category_mask"),le(n,"CATEGORY_MASK:category_mask"),ao(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ho(this,i,!1,!this.j),Ct(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ct(this,i)}))),ge(e,"quality_scores"),le(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ct(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Pi.prototype.segment=Pi.prototype.segment,Pi.prototype.setOptions=Pi.prototype.o,Pi.createFromModelPath=function(e,t){return ue(Pi,e,{baseOptions:{modelAssetPath:t}})},Pi.createFromModelBuffer=function(e,t){return ue(Pi,e,{baseOptions:{modelAssetBuffer:t}})},Pi.createFromOptions=function(e,t){return ue(Pi,e,t)};ei=class extends Gn{constructor(e,t){super(new vi(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Wt(e=this.h=new g1,0,1,t=new ke)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Se(this.h,2,Ca(e.displayNamesLocale)):"displayNamesLocale"in e&&Se(this.h,2),e.maxResults!==void 0?is(this.h,3,e.maxResults):"maxResults"in e&&Se(this.h,3),e.scoreThreshold!==void 0?Vt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Se(this.h,4),e.categoryAllowlist!==void 0?ql(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Se(this.h,5),e.categoryDenylist!==void 0?ql(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Se(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},_i(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},ki(this,e,n,t),this.j}m(){var e=new Wn;Fe(e,"input_frame_gpu"),Fe(e,"norm_rect"),ge(e,"detections");let t=new Hn;Oi(t,Jy,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Pe(n,"IMAGE:input_frame_gpu"),Pe(n,"NORM_RECT:norm_rect"),le(n,"DETECTIONS:detections"),n.o(t),si(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Y0(r),this.j.detections.push(x1(i));Ct(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ei.prototype.detectForVideo=ei.prototype.G,ei.prototype.detect=ei.prototype.F,ei.prototype.setOptions=ei.prototype.o,ei.createFromModelPath=async function(e,t){return ue(ei,e,{baseOptions:{modelAssetPath:t}})},ei.createFromModelBuffer=function(e,t){return ue(ei,e,{baseOptions:{modelAssetBuffer:t}})},ei.createFromOptions=function(e,t){return ue(ei,e,t)};wd=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};wd.prototype.close=wd.prototype.close;Nn=class extends Gn{constructor(e,t){super(new vi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Wt(e=this.h=new v1,0,1,t=new ke),this.A=new l1,Wt(this.h,0,3,this.A),this.j=new a1,Wt(this.h,0,2,this.j),is(this.j,4,1),Vt(this.j,2,.5),Vt(this.A,2,.5),Vt(this.h,4,.5)}get baseOptions(){return me(this.h,ke,1)}set baseOptions(e){Wt(this.h,0,1,e)}o(e){return"numPoses"in e&&is(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Vt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Vt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Vt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,Dg(this),_i(this,e,i),Fg(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Dg(this),ki(this,e,s,t),Fg(this)}m(){var e=new Wn;Fe(e,"image_in"),Fe(e,"norm_rect"),ge(e,"normalized_landmarks"),ge(e,"world_landmarks"),ge(e,"segmentation_masks");let t=new Hn;Oi(t,jy,this.h);let n=new In;zn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),le(n,"NORM_LANDMARKS:normalized_landmarks"),le(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),si(e,n),_c(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Pa(r),this.landmarks.push(vc(i));Ct(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Ct(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Jr(r),this.worldLandmarks.push(va(i));Ct(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Ct(this,i)})),this.outputSegmentationMasks&&(le(n,"SEGMENTATION_MASK:segmentation_masks"),ao(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>ho(this,r,!0,!this.u))),Ct(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Ct(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Nn.prototype.detectForVideo=Nn.prototype.G,Nn.prototype.detect=Nn.prototype.F,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=function(e,t){return ue(Nn,e,{baseOptions:{modelAssetPath:t}})},Nn.createFromModelBuffer=function(e,t){return ue(Nn,e,{baseOptions:{modelAssetBuffer:t}})},Nn.createFromOptions=function(e,t){return ue(Nn,e,t)},Nn.POSE_CONNECTIONS=L1});var F1={};xx(F1,{createHandDetector:()=>a2});function a2({loader:e,wasm:t,model:n},i){return yn.createFromOptions({wasmLoaderPath:e,wasmBinaryPath:t},{baseOptions:{modelAssetPath:n,delegate:"CPU"},canvas:i,runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}var U1=bm(()=>{D1()});var qu={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"};var sa={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Sm="vision/hand-worker.mjs";async function wm(e){return Promise.allSettled(Object.entries(qu).map(async([t,n])=>{let i=await e.url(n);if(!i)return;let s=new FontFace(t,`url("${i}")`);document.fonts.add(await s.load())}))}function Am(e,t){let n=new Map;async function i(s){if(!e[s])return new URL(t[s]??s,document.baseURI).href;if(!n.has(s)){let{data:r,mime:o}=e[s],a=Uint8Array.fromBase64?.(r)??Uint8Array.from(atob(r),l=>l.charCodeAt(0));n.set(s,URL.createObjectURL(new Blob([a],{type:o})))}return n.get(s)}return{url:i,offline:!0}}var ra={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"};var aa={rose:["#b86e7a","#f4c4cf"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},er={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},Wr={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"};var yx={subtitle:["Gift studio","\u8D3A\u5361\u5DE5\u4F5C\u5BA4"],dedication:["For someone special","\u9001\u7ED9\u7279\u522B\u7684\u4F60"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","\u613F\u5723\u8BDE\u7684\u6696\u5149\u957F\u4F34\u4F60\u5DE6\u53F3\uFF0C\u5373\u4F7F\u51AC\u96EA\u878D\u5316\uFF0C\u5FC3\u4E2D\u4F9D\u7136\u6E29\u67D4\u660E\u4EAE\u3002"],signature:["With love","\u5E26\u7740\u7231"],address:["Dear","\u4EB2\u7231\u7684"],friend:["friend","\u670B\u53CB"],edition:["A Christmas letter","\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1"],settings:["Settings","\u8BBE\u7F6E"],color:["Tree colour","\u5723\u8BDE\u6811\u989C\u8272"],background:["Background","\u80CC\u666F"],music:["Music","\u97F3\u4E50"],rose:["Rose","\u73AB\u7470"],gold:["Gold","\u9999\u69DF\u91D1"],ice:["Ice","\u51B0\u84DD"],aurora:["Aurora","\u6781\u5149"],custom:["Custom","\u81EA\u5B9A\u4E49"],night:["Starlight","\u661F\u591C"],snow:["Snow","\u96EA\u666F"],cabin:["Cabin","\u6728\u5C4B"],track1:["Jingle Bells","\u94C3\u513F\u54CD\u53EE\u5F53"],track2:["Silent Night","\u5E73\u5B89\u591C"],track3:["Away in a Manger","\u9A6C\u69FD\u5723\u5A74"],track4:["O Christmas Tree","\u5723\u8BDE\u6811"],customMusic:["Choose audio\u2026","\u9009\u62E9\u97F3\u9891\u2026"],customBackground:["Choose image\u2026","\u9009\u62E9\u56FE\u7247\u2026"],low:["First colour","\u8D77\u59CB\u989C\u8272"],high:["Second colour","\u672B\u7AEF\u989C\u8272"],camera:["Hand gestures","\u624B\u52BF\u63A7\u5236"],meteor:["Shooting stars","\u6D41\u661F"],openGift:["Click to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],tapGift:["Tap to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],ink:["Text colour","\u6587\u5B57\u989C\u8272"],champagne:["Champagne","\u9999\u69DF"],inkGold:["Warm gold","\u6696\u91D1"],inkRose:["Rose","\u73AB\u7470"],inkIce:["Ice white","\u51B0\u767D"],swipeUp:["Swipe up for your letter","\u4E0A\u6ED1\u67E5\u770B\u795D\u798F"],touchHints:["Drag to turn \xB7 Pinch to zoom \xB7 Double-tap to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],cameraTitle:["Turn on hand gestures?","\u542F\u7528\u624B\u52BF\u63A7\u5236\uFF1F"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","\u89C6\u9891\u4EC5\u5728\u672C\u673A\u5904\u7406\u3002\u79FB\u52A8\u4E00\u53EA\u624B\u53EF\u65CB\u8F6C\uFF0C\u53CC\u624B\u5F00\u5408\u53EF\u7F29\u653E\u3002"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","\u5F20\u624B\u6563\u5F00\uFF0C\u63E1\u62F3\u805A\u62E2\uFF0C\u6BD4\u8036\u53D8\u6210\u7231\u5FC3\uFF0C\u4F38\u51FA\u98DF\u6307\u9009\u62E9\u7167\u7247\u3002"],enable:["Enable camera","\u542F\u7528\u6444\u50CF\u5934"],stop:["Stop camera","\u5173\u95ED\u6444\u50CF\u5934"],starting:["Starting camera\u2026","\u6B63\u5728\u542F\u52A8\u6444\u50CF\u5934\u2026"],ready:["Hand gestures active","\u624B\u52BF\u63A7\u5236\u5DF2\u5F00\u542F"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","\u8981\u4F7F\u7528\u624B\u52BF\uFF0C\u8BF7\u6253\u5F00\u89E3\u538B\u6587\u4EF6\u5939\u4E2D\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF08Everlight.exe \u6216 Everlight.app\uFF09\u3002\u5F53\u524D\u9875\u9762\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u548C\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\u3002\u8BF7\u68C0\u67E5\u662F\u5426\u5DF2\u8FDE\u63A5\u6216\u88AB\u5360\u7528\uFF0C\u4E5F\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5728\u6B64\u7533\u8BF7\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u4F7F\u7528\u89E3\u538B\u540E\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","\u65E0\u6CD5\u542F\u52A8\u624B\u52BF\u8BC6\u522B\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u89E3\u538B\u793C\u7269\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],play:["Play music","\u64AD\u653E\u97F3\u4E50"],pause:["Pause music","\u6682\u505C\u97F3\u4E50"],muteError:["Audio could not be played.","\u65E0\u6CD5\u64AD\u653E\u8BE5\u97F3\u9891\u3002"],heart:["Heart","\u7231\u5FC3"],burst:["Scatter","\u6563\u5F00"],gather:["Gather","\u805A\u62E2"],reset:["Reset view","\u91CD\u7F6E\u89C6\u89D2"],close:["Close","\u5173\u95ED"],previous:["Previous photo","\u4E0A\u4E00\u5F20\u7167\u7247"],next:["Next photo","\u4E0B\u4E00\u5F20\u7167\u7247"],photo:["Photo","\u7167\u7247"],hints:["Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],replay:["Replay","\u91CD\u64AD"],skip:["Skip animation","\u8DF3\u8FC7\u52A8\u753B"],webgl:["The tree needs WebGL 2. Your letter is still here.","\u5723\u8BDE\u6811\u9700\u8981 WebGL 2\uFF0C\u4ECD\u53EF\u9605\u8BFB\u8D3A\u5361\u3002"],credit:["Made by Jingluoyun","Jingluoyun \u51FA\u54C1"],back:["Back to studio","\u8FD4\u56DE\u5DE5\u4F5C\u5BA4"],licenses:["Licences","\u8BB8\u53EF\u534F\u8BAE"]};function oa(e,t){return yx[t]?.[e==="zh"?1:0]??""}function Tm(e){let t=e.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${e.to||oa(t,"friend")},`},{role:"message",text:e.message||oa(t,"blessing")},{role:"from",text:e.signature||oa(t,"signature")}]}var Yu=(e,t)=>typeof e=="string"?e.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"",$u=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t),Mx=["star","heart","snowflake","custom"];function Xr(e={}){let t=Array.isArray(e.shape)?e.shape.slice(0,5184).filter(s=>Array.isArray(s)&&s.length===2&&s.every(r=>Number.isFinite(r)&&Math.abs(r)<=1)):[],n=Mx.includes(e.topper)&&(e.topper!=="custom"||t.length)?e.topper:"star",i=Array.isArray(e.colors)&&e.colors.length===2&&e.colors.every(s=>/^#[0-9a-f]{6}$/i.test(s))?[...e.colors]:aa.rose;return{version:1,language:e.language==="zh"?"zh":"en",to:Yu(e.to,64),message:Yu(e.message,600),signature:Yu(e.signature,64),topper:n,shape:t,colors:i,palette:$u(aa,e.palette)?e.palette:e.palette==="custom"?"custom":"rose",background:$u(Wr,e.background)||e.background==="custom"?e.background:"night",track:$u(ra,e.track)||e.track==="custom"?e.track:"track1",ink:typeof e.ink=="string"&&/^#[0-9a-f]{6}$/i.test(e.ink)?e.ink.toLowerCase():er.gold,photos:Array.isArray(e.photos)?e.photos.filter(s=>/^photo-\d+$/u.test(s)):[]}}function N1(e){e?.getTracks().forEach(t=>t.stop())}var bc=class{constructor(t,n,i,s){this.video=t,this.resolveSource=n,this.onState=i,this.onHands=s,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(n){let i=n.name==="NotAllowedError"||n.name==="SecurityError";return this.fail(i?"cameraDenied":"cameraUnavailable")}if(this.closed)return N1(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{let t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",()=>this.useMainThread()),t.addEventListener("message",({data:n})=>{this.worker!==t||this.closed||(n.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):n.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(n.hands,n.time)):n.type==="error"&&this.useMainThread())}),t.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{let{createHandDetector:t}=await Promise.resolve().then(()=>(U1(),F1));if(this.closed)return;let n=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return n.close();this.detector=n,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(t,n){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-n<220&&this.onHands(t,n)}queueFrame(){let t=n=>{if(this.closed)return;let i=this.detector?80:32;!this.pending&&this.video.readyState>=2&&n-this.lastFrame>=i&&!document.hidden&&this.processFrame(n),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{let{landmarks:i}=this.detector.detectForVideo(this.video,t);this.deliver(i,t)}catch{this.fail("cameraModelError")}return}let n=this.worker;n&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(n,t))}async sendFrame(t,n){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:i,time:n},[i]),i=void 0}catch{this.worker===t&&this.useMainThread()}finally{i?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),N1(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}};var rs=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function O1(e,t,n){let i=t.x-e.x,s=t.y-e.y,r=(t.z??0)-(e.z??0),o=n.x-t.x,a=n.y-t.y,l=(n.z??0)-(t.z??0),c=Math.hypot(i,s,r)*Math.hypot(o,a,l);return c?(i*o+s*a+r*l)/c:-1}function l2(e){if(!e||e.length!==21)return null;let t=e[0],n=rs(e[5],e[17]),i=rs(t,e[9]);if(i<.025)return null;let[s,r,o,a]=[5,9,13,17].map(c=>{let[h,f,u,d]=e.slice(c,c+4);return O1(h,f,d)>.54&&O1(f,u,d)>.36&&rs(t,d)>rs(t,f)+i*.12}),l=rs(e[8],e[12])>n*.29;return s&&r&&o&&a?"palm":s&&r&&!o&&!a&&l?"peace":s&&!r&&!o&&!a?"point":!s&&!r&&!o&&!a&&[8,12,16,20].every(c=>rs(e[c],e[9])<i*.9)?"fist":null}var Da=class{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,n){this.previous!==null&&n-this.previous>200&&this.reset(),this.previous=n,t!==this.pose&&(this.pose=t,this.since=n,this.sent=!1),t&&!this.sent&&n-this.since>=300&&(this.sent=!0,this.trigger(t))}},B1=200,c2=.035,h2=e=>Math.max(0,Math.min(1,e));function k1(e){let t=[0,5,9,13,17];return{x:1-t.reduce((n,i)=>n+e[i].x,0)/t.length,y:t.reduce((n,i)=>n+e[i].y,0)/t.length}}var Sc=class{constructor({onPose:t,onOrbit:n,onScale:i,onLost:s}){this.hold=new Da(t),this.onOrbit=n,this.onScale=i,this.onLost=s,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,n,i,s){this.lastSample!==null&&n-this.lastSample>B1&&this.lose();let r=t.filter(f=>f.length===21),o=Math.min(r.length,2);if(this.lastSample=n,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=n,o||this.onLost()),!o||n-this.topologySince<65)return;let a=k1(r[0]);if(o===2){let f=Math.max(.1,rs(a,k1(r[1])));!s&&this.span&&Math.abs(Math.log(f/this.span))>.025&&(this.onScale(f/this.span),this.span=f),this.span??=f;return}let l=l2(r[0]),c=i&&l==="point";if(l!==this.lastPose&&(this.firedPose=null),this.lastPose=l,this.anchor??=a,this.center??=a,rs(a,this.anchor)>c2){let f=n<this.movingUntil?this.center:this.anchor;!c&&!s&&this.onOrbit(a.x-f.x,a.y-f.y),this.anchor=a,this.movingUntil=n+110}else n<this.movingUntil&&rs(a,this.center)>.009&&(!c&&!s&&this.onOrbit(a.x-this.center.x,a.y-this.center.y),this.anchor=a,this.movingUntil=n+110);this.center=a;let h=n>=this.movingUntil&&l!=="point"&&l!==this.firedPose;if(this.hold.update(h?l:null,n),this.hold.sent&&(this.firedPose=l),c){let f=r[0][8],u=d=>h2((d-.12)/.76);this.pointTarget={x:u(1-f.x),y:u(f.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,n){if(this.lastSample!==null&&t-this.lastSample>B1&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};let i=1-Math.exp(-n*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}};var dv=0,rp=1,fv=2;var _l=1,pv=2,Zo=3,ds=0,fn=1,Ln=2,oi=0,br=1,Tn=2,op=3,ap=4,mv=5;var Gs=100,gv=101,vv=102,_v=103,xv=104,yv=200,Mv=201,bv=202,Sv=203,Jc=204,jc=205,wv=206,Av=207,Tv=208,Ev=209,Cv=210,Rv=211,Iv=212,Pv=213,Lv=214,Kc=0,th=1,eh=2,Sr=3,nh=4,ih=5,sh=6,rh=7,lp=0,Dv=1,Fv=2,Ai=0,cp=1,hp=2,up=3,dp=4,fp=5,pp=6,mp=7;var gp=300,Zs=301,Rr=302,Nh=303,Oh=304,xl=306,oh=1e3,Gi=1001,ah=1002,We=1003,Uv=1004;var yl=1005;var dn=1006,Bh=1007;var Qs=1008;var jn=1009,vp=1010,_p=1011,Qo=1012,kh=1013,Ti=1014,ai=1015,li=1016,zh=1017,Vh=1018,Jo=1020,xp=35902,yp=35899,Mp=1021,bp=1022,ci=1023,Hi=1026,Js=1027,Gh=1028,Hh=1029,Ir=1030,Wh=1031;var Xh=1033,Ml=33776,bl=33777,Sl=33778,wl=33779,qh=35840,Yh=35841,$h=35842,Zh=35843,Qh=36196,Jh=37492,jh=37496,Kh=37488,tu=37489,eu=37490,nu=37491,iu=37808,su=37809,ru=37810,ou=37811,au=37812,lu=37813,cu=37814,hu=37815,uu=37816,du=37817,fu=37818,pu=37819,mu=37820,gu=37821,vu=36492,_u=36494,xu=36495,yu=36283,Mu=36284,bu=36285,Su=36286;var Xa=2300,lh=2301,Qc=2302,Yf=2303,$f=2400,Zf=2401,Qf=2402;var Nv=3200;var Sp=0,Ov=1,xs="",Yn="srgb",wr="srgb-linear",qa="linear",ve="srgb";var yr=7680;var Jf=519,Bv=512,kv=513,zv=514,wu=515,Vv=516,Gv=517,Au=518,Hv=519,jf=35044,ys=35048;var jo="300 es",bi=2e3,Ya=2001;function u2(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function d2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $a(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Wv(){let e=$a("canvas");return e.style.display="block",e}var z1={},zo=null;function wp(...e){let t="THREE."+e.shift();zo?zo("log",t,...e):console.log(t,...e)}function Xv(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function $t(...e){e=Xv(e);let t="THREE."+e.shift();if(zo)zo("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Yt(...e){e=Xv(e);let t="THREE."+e.shift();if(zo)zo("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Za(...e){let t=e.join(" ");t in z1||(z1[t]=!0,$t(...e))}function qv(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Yv={[Kc]:th,[eh]:sh,[nh]:rh,[Sr]:ih,[th]:Kc,[sh]:eh,[rh]:nh,[ih]:Sr},fs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],V1=1234567,Va=Math.PI/180,Vo=180/Math.PI;function Pr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[e&255]+gn[e>>8&255]+gn[e>>16&255]+gn[e>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[n&63|128]+gn[n>>8&255]+"-"+gn[n>>16&255]+gn[n>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ie(e,t,n){return Math.max(t,Math.min(n,e))}function Ap(e,t){return(e%t+t)%t}function f2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function p2(e,t,n){return e!==t?(n-e)/(t-e):0}function Ga(e,t,n){return(1-n)*e+n*t}function m2(e,t,n,i){return Ga(e,t,1-Math.exp(-n*i))}function g2(e,t=1){return t-Math.abs(Ap(e,t*2)-t)}function v2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function _2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function x2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function y2(e,t){return e+Math.random()*(t-e)}function M2(e){return e*(.5-Math.random())}function b2(e){e!==void 0&&(V1=e);let t=V1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function S2(e){return e*Va}function w2(e){return e*Vo}function A2(e){return(e&e-1)===0&&e!==0}function T2(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function E2(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function C2(e,t,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*p,l*d,a*c);break;case"YXY":e.set(l*d,a*h,l*p,a*c);break;case"ZYZ":e.set(l*p,l*d,a*h,a*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Sn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Lr={DEG2RAD:Va,RAD2DEG:Vo,generateUUID:Pr,clamp:ie,euclideanModulo:Ap,mapLinear:f2,inverseLerp:p2,lerp:Ga,damp:m2,pingpong:g2,smoothstep:v2,smootherstep:_2,randInt:x2,randFloat:y2,randFloatSpread:M2,seededRandom:b2,degToRad:S2,radToDeg:w2,isPowerOfTwo:A2,ceilPowerOfTwo:T2,floorPowerOfTwo:E2,setQuaternionFromProperEuler:C2,normalize:Sn,denormalize:Bo},at=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wi=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[n]=a*p+h*f+l*d-c*u,t[n+1]=l*p+h*u+c*f-a*d,t[n+2]=c*p+h*d+a*u-l*f,t[n+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-n;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(G1.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(G1.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sf.copy(this).projectOnVector(t),this.sub(Sf)}reflect(t){return this.sub(Sf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sf=new P,G1=new Wi,ee=class e{constructor(t,n,i,s,r,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],_=s[1],b=s[4],M=s[7],E=s[2],w=s[5],I=s[8];return r[0]=o*v+a*_+l*E,r[3]=o*g+a*b+l*w,r[6]=o*m+a*M+l*I,r[1]=c*v+h*_+f*E,r[4]=c*g+h*b+f*w,r[7]=c*m+h*M+f*I,r[2]=u*v+d*_+p*E,r[5]=u*g+d*b+p*w,r[8]=u*m+d*M+p*I,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=n*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*n-s*l)*v,t[5]=(s*r-a*n)*v,t[6]=d*v,t[7]=(i*l-c*n)*v,t[8]=(o*n-i*r)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(wf.makeScale(t,n)),this}rotate(t){return this.premultiply(wf.makeRotation(-t)),this}translate(t,n){return this.premultiply(wf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wf=new ee,H1=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W1=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R2(){let e={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=ko(s.r),s.g=ko(s.g),s.b=ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Za("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Za("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[wr]:{primaries:t,whitePoint:i,transfer:qa,toXYZ:H1,fromXYZ:W1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:H1,fromXYZ:W1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),e}var ce=R2();function us(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ko(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ao,ch=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ao===void 0&&(Ao=$a("canvas")),Ao.width=t.width,Ao.height=t.height;let s=Ao.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ao}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=$a("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(us(n[i]/255)*255):n[i]=us(n[i]);return{data:n,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},I2=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Af(s[o].image)):r.push(Af(s[o]))}else r=Af(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Af(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ch.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var P2=0,Tf=new P,Pn=class e extends fs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Gi,s=Gi,r=dn,o=Qs,a=ci,l=jn,c=e.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=Pr(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){$t(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){$t(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oh:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oh:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=gp;Pn.DEFAULT_ANISOTROPY=1;var Le=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(c+1)/2,M=(d+1)/2,E=(m+1)/2,w=(h+u)/4,I=(f+v)/4,y=(p+g)/4;return b>M&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=I/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=y/r),this.set(i,s,r,n),this}let _=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this.w=ie(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this.w=ie(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hh=class extends fs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Le(0,0,t,n),this.scissorTest=!1,this.viewport=new Le(0,0,t,n),this.textures=[];let s={width:t,height:n,depth:i.depth},r=new Pn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Go(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends hh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Qa=class extends Pn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uh=class extends Pn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ce=class e{constructor(t,n,i,s,r,o,a,l,c,h,f,u,d,p,v,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,f,u,d,p,v,g)}set(t,n,i,s,r,o,a,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let n=this.elements,i=t.elements,s=1/To.setFromMatrixColumn(t,0).length(),r=1/To.setFromMatrixColumn(t,1).length(),o=1/To.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=d+p*c,n[5]=u-v*c,n[9]=-a*l,n[2]=v-u*c,n[6]=p+d*c,n[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;n[0]=u+v*a,n[4]=p*a-d,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=d*a-p,n[6]=v+u*a,n[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;n[0]=u-v*a,n[4]=-o*f,n[8]=p+d*a,n[1]=d+p*a,n[5]=o*h,n[9]=v-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;n[0]=l*h,n[4]=p*c-d,n[8]=u*c+v,n[1]=l*f,n[5]=v*c+u,n[9]=d*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;n[0]=l*h,n[4]=v-u*f,n[8]=p*f+d,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*f+p,n[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=u*f+v,n[5]=o*h,n[9]=d*f-p,n[2]=p*f-d,n[6]=a*h,n[10]=v*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(L2,t,D2)}lookAt(t,n,i){let s=this.elements;return Xn.subVectors(t,n),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Us.crossVectors(i,Xn),Us.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Us.crossVectors(i,Xn)),Us.normalize(),wc.crossVectors(Xn,Us),s[0]=Us.x,s[4]=wc.x,s[8]=Xn.x,s[1]=Us.y,s[5]=wc.y,s[9]=Xn.y,s[2]=Us.z,s[6]=wc.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],b=i[7],M=i[11],E=i[15],w=s[0],I=s[4],y=s[8],S=s[12],D=s[1],C=s[5],N=s[9],O=s[13],G=s[2],V=s[6],z=s[10],B=s[14],tt=s[3],j=s[7],vt=s[11],ft=s[15];return r[0]=o*w+a*D+l*G+c*tt,r[4]=o*I+a*C+l*V+c*j,r[8]=o*y+a*N+l*z+c*vt,r[12]=o*S+a*O+l*B+c*ft,r[1]=h*w+f*D+u*G+d*tt,r[5]=h*I+f*C+u*V+d*j,r[9]=h*y+f*N+u*z+d*vt,r[13]=h*S+f*O+u*B+d*ft,r[2]=p*w+v*D+g*G+m*tt,r[6]=p*I+v*C+g*V+m*j,r[10]=p*y+v*N+g*z+m*vt,r[14]=p*S+v*O+g*B+m*ft,r[3]=_*w+b*D+M*G+E*tt,r[7]=_*I+b*C+M*V+E*j,r[11]=_*y+b*N+M*z+E*vt,r[15]=_*S+b*O+M*B+E*ft,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*d-c*u,b=a*d-c*f,M=a*u-l*f,E=o*d-c*h,w=o*u-l*h,I=o*f-a*h;return n*(v*_-g*b+m*M)-i*(p*_-g*E+m*w)+s*(p*b-v*E+m*I)-r*(p*M-v*w+g*I)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=n*a-i*o,b=n*l-s*o,M=n*c-r*o,E=i*l-s*a,w=i*c-r*a,I=s*c-r*l,y=h*v-f*p,S=h*g-u*p,D=h*m-d*p,C=f*g-u*v,N=f*m-d*v,O=u*m-d*g,G=_*O-b*N+M*C+E*D-w*S+I*y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(a*O-l*N+c*C)*V,t[1]=(s*N-i*O-r*C)*V,t[2]=(v*I-g*w+m*E)*V,t[3]=(u*w-f*I-d*E)*V,t[4]=(l*D-o*O-c*S)*V,t[5]=(n*O-s*D+r*S)*V,t[6]=(g*M-p*I-m*b)*V,t[7]=(h*I-u*M+d*b)*V,t[8]=(o*N-a*D+c*y)*V,t[9]=(i*D-n*N-r*y)*V,t[10]=(p*w-v*M+m*_)*V,t[11]=(f*M-h*w-d*_)*V,t[12]=(a*S-o*C-l*y)*V,t[13]=(n*C-i*S+s*y)*V,t[14]=(v*b-p*E-g*_)*V,t[15]=(h*E-f*b+u*_)*V,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,g=o*f,m=a*f,_=l*c,b=l*h,M=l*f,E=i.x,w=i.y,I=i.z;return s[0]=(1-(v+m))*E,s[1]=(d+M)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+b)*I,s[9]=(g-_)*I,s[10]=(1-(u+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),n.identity(),this;let o=To.set(s[0],s[1],s[2]).length(),a=To.set(s[4],s[5],s[6]).length(),l=To.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,f=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,n.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,n,i,s,r,o,a=bi,l=!1){let c=this.elements,h=2*r/(n-t),f=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===bi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ya)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=bi,l=!1){let c=this.elements,h=2/(n-t),f=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===bi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ya)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},To=new P,xi=new Ce,L2=new P(0,0,0),D2=new P(1,1,1),Us=new P,wc=new P,Xn=new P,X1=new Ce,q1=new Wi,Si=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return X1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(X1,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return q1.setFromEuler(this),this.setFromQuaternion(q1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F2=0,Y1=new P,Eo=new Wi,os=new Ce,Ac=new P,Fa=new P,U2=new P,N2=new Wi,$1=new P(1,0,0),Z1=new P(0,1,0),Q1=new P(0,0,1),J1={type:"added"},O2={type:"removed"},Co={type:"childadded",child:null},Ef={type:"childremoved",child:null},an=class e extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new P,n=new Si,i=new Wi,s=new P(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ee}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Eo.setFromAxisAngle(t,n),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(t,n){return Eo.setFromAxisAngle(t,n),this.quaternion.premultiply(Eo),this}rotateX(t){return this.rotateOnAxis($1,t)}rotateY(t){return this.rotateOnAxis(Z1,t)}rotateZ(t){return this.rotateOnAxis(Q1,t)}translateOnAxis(t,n){return Y1.copy(t).applyQuaternion(this.quaternion),this.position.add(Y1.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis($1,t)}translateY(t){return this.translateOnAxis(Z1,t)}translateZ(t){return this.translateOnAxis(Q1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ac.copy(t):Ac.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Fa,Ac,this.up):os.lookAt(Ac,Fa,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Eo.setFromRotationMatrix(os),this.quaternion.premultiply(Eo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(J1),Co.child=t,this.dispatchEvent(Co),Co.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(O2),Ef.child=t,this.dispatchEvent(Ef),Ef.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(J1),Co.child=t,this.dispatchEvent(Co),Co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,t,U2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,N2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new P(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},B2={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new $n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},$v={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Cf(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Qt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ce.workingColorSpace){if(t=Ap(t,1),n=ie(n,0,1),i=ie(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Cf(o,r,t+1/3),this.g=Cf(o,r,t),this.b=Cf(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,n=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Yn){let i=$v[t.toLowerCase()];return i!==void 0?this.setHex(i,n):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return ce.workingToColorSpace(vn.copy(this),t),Math.round(ie(vn.r*255,0,255))*65536+Math.round(ie(vn.g*255,0,255))*256+Math.round(ie(vn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.workingToColorSpace(vn.copy(this),n);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ce.workingColorSpace){return ce.workingToColorSpace(vn.copy(this),n),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Yn){ce.workingToColorSpace(vn.copy(this),t);let n=vn.r,i=vn.g,s=vn.b;return t!==Yn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+n,Ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ns),t.getHSL(Tc);let i=Ga(Ns.h,Tc.h,n),s=Ga(Ns.s,Tc.s,n),r=Ga(Ns.l,Tc.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Qt;Qt.NAMES=$v;var Xi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},yi=new P,as=new P,Rf=new P,ls=new P,Ro=new P,Io=new P,j1=new P,If=new P,Pf=new P,Lf=new P,Df=new Le,Ff=new Le,Uf=new Le,Vs=class e{constructor(t=new P,n=new P,i=new P){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),yi.subVectors(t,n),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){yi.subVectors(s,n),as.subVectors(i,n),Rf.subVectors(t,n);let o=yi.dot(yi),a=yi.dot(as),l=yi.dot(Rf),c=as.dot(as),h=as.dot(Rf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return Df.setScalar(0),Ff.setScalar(0),Uf.setScalar(0),Df.fromBufferAttribute(t,n),Ff.fromBufferAttribute(t,i),Uf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Df,r.x),o.addScaledVector(Ff,r.y),o.addScaledVector(Uf,r.z),o}static isFrontFacing(t,n,i,s){return yi.subVectors(i,n),as.subVectors(t,n),yi.cross(as).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),yi.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;Ro.subVectors(s,i),Io.subVectors(r,i),If.subVectors(t,i);let l=Ro.dot(If),c=Io.dot(If);if(l<=0&&c<=0)return n.copy(i);Pf.subVectors(t,s);let h=Ro.dot(Pf),f=Io.dot(Pf);if(h>=0&&f<=h)return n.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Ro,o);Lf.subVectors(t,r);let d=Ro.dot(Lf),p=Io.dot(Lf);if(p>=0&&d<=p)return n.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(Io,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return j1.subVectors(r,s),a=(f-h)/(f-h+(d-p)),n.copy(s).addScaledVector(j1,a);let m=1/(g+v+u);return o=v*m,a=u*m,n.copy(i).addScaledVector(Ro,o).addScaledVector(Io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new P(1/0,1/0,1/0),n=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ua),Cc.subVectors(this.max,Ua),Po.subVectors(t.a,Ua),Lo.subVectors(t.b,Ua),Do.subVectors(t.c,Ua),Os.subVectors(Lo,Po),Bs.subVectors(Do,Lo),gr.subVectors(Po,Do);let n=[0,-Os.z,Os.y,0,-Bs.z,Bs.y,0,-gr.z,gr.y,Os.z,0,-Os.x,Bs.z,0,-Bs.x,gr.z,0,-gr.x,-Os.y,Os.x,0,-Bs.y,Bs.x,0,-gr.y,gr.x,0];return!Nf(n,Po,Lo,Do,Cc)||(n=[1,0,0,0,1,0,0,0,1],!Nf(n,Po,Lo,Do,Cc))?!1:(Rc.crossVectors(Os,Bs),n=[Rc.x,Rc.y,Rc.z],Nf(n,Po,Lo,Do,Cc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new P,new P,new P,new P,new P,new P,new P,new P],Mi=new P,Ec=new qi,Po=new P,Lo=new P,Do=new P,Os=new P,Bs=new P,gr=new P,Ua=new P,Cc=new P,Rc=new P,vr=new P;function Nf(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){vr.fromArray(e,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=t.dot(vr),c=n.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new P,Ic=new at,k2=0,Kt=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=jf,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ic.fromBufferAttribute(this,n),Ic.applyMatrix3(t),this.setXY(n,Ic.x,Ic.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix3(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix4(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyNormalMatrix(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.transformDirection(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Bo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Sn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Bo(n,this.array)),n}setX(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Bo(n,this.array)),n}setY(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Bo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Bo(n,this.array)),n}setW(t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Sn(n,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jf&&(t.usage=this.usage),t}};var ja=class extends Kt{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ka=class extends Kt{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var _e=class extends Kt{constructor(t,n,i){super(new Float32Array(t),n,i)}},z2=new qi,Na=new P,Of=new P,ps=class{constructor(t=new P,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):z2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let n=Na.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Of.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(Of)),this.expandByPoint(Na.copy(t.center).sub(Of))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},V2=0,ri=new Ce,Bf=new an,Fo=new P,qn=new qi,Oa=new qi,on=new P,he=class e extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(u2(t)?Ka:ja)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,n,i){return ri.makeTranslation(t,n,i),this.applyMatrix4(ri),this}scale(t,n,i){return ri.makeScale(t,n,i),this.applyMatrix4(ri),this}lookAt(t){return Bf.lookAt(t),Bf.updateMatrix(),this.applyMatrix4(Bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];Oa.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(qn.min,Oa.min),qn.expandByPoint(on),on.addVectors(qn.max,Oa.max),qn.expandByPoint(on)):(qn.expandByPoint(Oa.min),qn.expandByPoint(Oa.max))}qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(Fo.fromBufferAttribute(t,c),on.add(Fo)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new P,l[y]=new P;let c=new P,h=new P,f=new P,u=new at,d=new at,p=new at,v=new P,g=new P;function m(y,S,D){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,D),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,D),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(C),a[y].add(v),a[S].add(v),a[D].add(v),l[y].add(g),l[S].add(g),l[D].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let y=0,S=_.length;y<S;++y){let D=_[y],C=D.start,N=D.count;for(let O=C,G=C+N;O<G;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new P,M=new P,E=new P,w=new P;function I(y){E.fromBufferAttribute(s,y),w.copy(E);let S=a[y];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),M.crossVectors(w,S);let C=M.dot(l[y])<0?-1:1;o.setXYZW(y,b.x,b.y,b.z,C)}for(let y=0,S=_.length;y<S;++y){let D=_[y],C=D.start,N=D.count;for(let O=C,G=C+N;O<G;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,v),o.fromBufferAttribute(n,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Kt(u,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var G2=0,ms=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=br,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=jc,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){$t(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){$t(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(i.blending=this.blending),this.side!==ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==jc&&(i.blendDst=this.blendDst),this.blendEquation!==Gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hs=new P,kf=new P,Pc=new P,ks=new P,zf=new P,Lc=new P,Vf=new P,tl=class{constructor(t=new P,n=new P(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=hs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,n),hs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){kf.copy(t).add(n).multiplyScalar(.5),Pc.copy(n).sub(t).normalize(),ks.copy(this.origin).sub(kf);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Pc),a=ks.dot(this.direction),l=-ks.dot(Pc),c=ks.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kf).addScaledVector(Pc,u),d}intersectSphere(t,n){hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,n,i,s,r){zf.subVectors(n,t),Lc.subVectors(i,t),Vf.crossVectors(zf,Lc);let o=this.direction.dot(Vf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ks.subVectors(this.origin,t);let l=a*this.direction.dot(Lc.crossVectors(ks,Lc));if(l<0)return null;let c=a*this.direction.dot(zf.cross(ks));if(c<0||l+c>o)return null;let h=-a*ks.dot(Vf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},K1=new Ce,_r=new tl,Dc=new ps,tv=new P,Fc=new P,Uc=new P,Nc=new P,Gf=new P,Oc=new P,ev=new P,Bc=new P,Ne=class extends an{constructor(t=new he,n=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Gf.fromBufferAttribute(f,t),o?Oc.addScaledVector(Gf,h):Oc.addScaledVector(Gf.sub(n),h))}n.add(Oc)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(Dc.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Dc,tv)===null||_r.origin.distanceToSquared(tv)>(t.far-t.near)**2))&&(K1.copy(r).invert(),_r.copy(t.ray).applyMatrix4(K1),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,_r)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,E=b;M<E;M+=3){let w=a.getX(M),I=a.getX(M+1),y=a.getX(M+2);s=kc(this,m,t,i,c,h,f,w,I,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);s=kc(this,o,t,i,c,h,f,_,b,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,E=b;M<E;M+=3){let w=M,I=M+1,y=M+2;s=kc(this,m,t,i,c,h,f,w,I,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,b=g+1,M=g+2;s=kc(this,o,t,i,c,h,f,_,b,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function H2(e,t,n,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ds,a),l===null)return null;Bc.copy(a),Bc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Bc);return c<n.near||c>n.far?null:{distance:c,point:Bc.clone(),object:e}}function kc(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,Fc),e.getVertexPosition(l,Uc),e.getVertexPosition(c,Nc);let h=H2(e,t,n,i,Fc,Uc,Nc,ev);if(h){let f=new P;Vs.getBarycoord(ev,Fc,Uc,Nc,f),s&&(h.uv=Vs.getInterpolatedAttribute(s,a,l,c,f,new at)),r&&(h.uv1=Vs.getInterpolatedAttribute(r,a,l,c,f,new at)),o&&(h.normal=Vs.getInterpolatedAttribute(o,a,l,c,f,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Vs.getNormal(Fc,Uc,Nc,u.normal),h.face=u,h.barycoord=f}return h}var el=class extends Pn{constructor(t=null,n=1,i=1,s,r,o,a,l,c=We,h=We,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wo=class extends Kt{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Uo=new Ce,nv=new Ce,zc=[],iv=new qi,W2=new Ce,Ba=new Ne,ka=new ps,Hs=class extends Ne{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,W2)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Uo),iv.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(iv)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Uo),ka.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(ka)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),t.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),nv.multiplyMatrices(i,Uo),Ba.matrixWorld=nv,Ba.raycast(t,zc);for(let o=0,a=zc.length;o<a;o++){let l=zc[o];l.instanceId=r,l.object=this,n.push(l)}zc.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(s*this.count),s,this.count,Gh,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hf=new P,X2=new P,q2=new ee,Vi=class{constructor(t=new P(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Hf.subVectors(i,n).cross(X2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Hf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||q2.getNormalMatrix(t),s=this.coplanarPoint(Hf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new ps,Y2=new at(.5,.5),Vc=new P,nl=class{constructor(t=new Vi,n=new Vi,i=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,m-p,E-_).normalize(),s[1].setComponents(c+o,d+h,m+p,E+_).normalize(),s[2].setComponents(c+a,d+f,m+v,E+b).normalize(),s[3].setComponents(c-a,d-f,m-v,E-b).normalize(),i)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,E-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,E-M).normalize(),n===bi)s[5].setComponents(c+l,d+u,m+g,E+M).normalize();else if(n===Ya)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let n=Y2.distanceTo(t.center);return xr.radius=.7071067811865476+n,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Vc.x=s.normal.x>0?t.max.x:t.min.x,Vc.y=s.normal.y>0?t.max.y:t.min.y,Vc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dh=class extends ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sv=new Ce,Kf=new tl,Gc=new ps,Hc=new P,An=class extends an{constructor(t=new he,n=new dh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(s),Gc.radius+=r,t.ray.intersectsSphere(Gc)===!1)return;sv.copy(s).invert(),Kf.copy(t.ray).applyMatrix4(sv);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);Hc.fromBufferAttribute(f,g),rv(Hc,g,l,s,t,n,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Hc.fromBufferAttribute(f,p),rv(Hc,p,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rv(e,t,n,i,s,r,o){let a=Kf.distanceSqToPoint(e);if(a<n){let l=new P;Kf.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var il=class extends Pn{constructor(t=[],n=Zs,i,s,r,o,a,l,c,h){super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ws=class extends Pn{constructor(t,n,i=Ti,s,r,o,a=We,l=We,c,h=Hi,f=1){if(h!==Hi&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},fh=class extends Ws{constructor(t,n=Ti,i=Zs,s,r,o=We,a=We,l,c=Hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,n,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sl=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class e extends he{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,n,t,o,r,0),p("z","y","x",1,-1,i,n,-t,o,r,1),p("x","z","y",1,1,t,i,n,s,o,2),p("x","z","y",1,-1,t,i,-n,s,o,3),p("x","y","z",1,-1,t,n,i,s,r,4),p("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2));function p(v,g,m,_,b,M,E,w,I,y,S){let D=M/I,C=E/y,N=M/2,O=E/2,G=w/2,V=I+1,z=y+1,B=0,tt=0,j=new P;for(let vt=0;vt<z;vt++){let ft=vt*C-O;for(let mt=0;mt<V;mt++){let Gt=mt*D-N;j[v]=Gt*_,j[g]=ft*b,j[m]=G,c.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[m]=w>0?1:-1,h.push(j.x,j.y,j.z),f.push(mt/I),f.push(1-vt/y),B+=1}}for(let vt=0;vt<y;vt++)for(let ft=0;ft<I;ft++){let mt=u+ft+V*vt,Gt=u+ft+V*(vt+1),re=u+(ft+1)+V*(vt+1),oe=u+(ft+1)+V*vt;l.push(mt,Gt,oe),l.push(Gt,re,oe),tt+=6}a.addGroup(d,tt,S),d+=tt,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xs=class e extends he{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=i/2,m=0;_(),o===!1&&(t>0&&b(!0),n>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(d,2));function _(){let M=new P,E=new P,w=0,I=(n-t)/i;for(let y=0;y<=r;y++){let S=[],D=y/r,C=D*(n-t)+t;for(let N=0;N<=s;N++){let O=N/s,G=O*l+a,V=Math.sin(G),z=Math.cos(G);E.x=C*V,E.y=-D*i+g,E.z=C*z,f.push(E.x,E.y,E.z),M.set(V,I,z).normalize(),u.push(M.x,M.y,M.z),d.push(O,1-D),S.push(p++)}v.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){let D=v[S][y],C=v[S+1][y],N=v[S+1][y+1],O=v[S][y+1];(t>0||S!==0)&&(h.push(D,C,O),w+=3),(n>0||S!==r-1)&&(h.push(C,N,O),w+=3)}c.addGroup(m,w,0),m+=w}function b(M){let E=p,w=new at,I=new P,y=0,S=M===!0?t:n,D=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*D,0),u.push(0,D,0),d.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let G=N/s*l+a,V=Math.cos(G),z=Math.sin(G);I.x=S*z,I.y=g*D,I.z=S*V,f.push(I.x,I.y,I.z),u.push(0,D,0),w.x=V*.5+.5,w.y=z*.5*D+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let O=E+N,G=C+N;M===!0?h.push(G,G+1,O):h.push(G+1,G,O),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ph=class e extends he{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new P,M=new P,E=new P;for(let w=0;w<n.length;w+=3)d(n[w+0],b),d(n[w+1],M),d(n[w+2],E),l(b,M,E,_)}function l(_,b,M,E){let w=E+1,I=[];for(let y=0;y<=w;y++){I[y]=[];let S=_.clone().lerp(M,y/w),D=b.clone().lerp(M,y/w),C=w-y;for(let N=0;N<=C;N++)N===0&&y===w?I[y][N]=S:I[y][N]=S.clone().lerp(D,N/C)}for(let y=0;y<w;y++)for(let S=0;S<2*(w-y)-1;S++){let D=Math.floor(S/2);S%2===0?(u(I[y][D+1]),u(I[y+1][D]),u(I[y][D])):(u(I[y][D+1]),u(I[y+1][D+1]),u(I[y+1][D]))}}function c(_){let b=new P;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let M=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(M,1-E)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let b=o[_+0],M=o[_+2],E=o[_+4],w=Math.max(b,M,E),I=Math.min(b,M,E);w>.9&&I<.1&&(b<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,b){let M=_*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let _=new P,b=new P,M=new P,E=new P,w=new at,I=new at,y=new at;for(let S=0,D=0;S<r.length;S+=9,D+=6){_.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),w.set(o[D+0],o[D+1]),I.set(o[D+2],o[D+3]),y.set(o[D+4],o[D+5]),E.copy(_).add(b).add(M).divideScalar(3);let C=g(E);v(w,D+0,_,C),v(I,D+2,b,C),v(y,D+4,M,C)}}function v(_,b,M,E){E<0&&_.x===1&&(o[b]=_.x-1),M.x===0&&M.z===0&&(o[b]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new at:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new P,s=[],r=[],o=[],a=new P,l=new Ce;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xo=class extends Qn{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new at){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mh=class extends Xo{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tp(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var Wc=new P,Wf=new Tp,Xf=new Tp,qf=new Tp,gh=class extends Qn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new P){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wc.subVectors(s[0],s[1]).add(s[0]),c=Wc);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Wf.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),Xf.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),qf.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Wf.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Xf.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),qf.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Wf.calc(l),Xf.calc(l),qf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ov(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function $2(e,t){let n=1-e;return n*n*t}function Z2(e,t){return 2*(1-e)*e*t}function Q2(e,t){return e*e*t}function Ha(e,t,n,i){return $2(e,t)+Z2(e,n)+Q2(e,i)}function J2(e,t){let n=1-e;return n*n*n*t}function j2(e,t){let n=1-e;return 3*n*n*e*t}function K2(e,t){return 3*(1-e)*e*e*t}function t3(e,t){return e*e*e*t}function Wa(e,t,n,i,s){return J2(e,t)+j2(e,n)+K2(e,i)+t3(e,s)}var rl=class extends Qn{constructor(t=new at,n=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new at){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wa(t,s.x,r.x,o.x,a.x),Wa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vh=class extends Qn{constructor(t=new P,n=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new P){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wa(t,s.x,r.x,o.x,a.x),Wa(t,s.y,r.y,o.y,a.y),Wa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Qn{constructor(t=new at,n=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new at){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new at){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_h=class extends Qn{constructor(t=new P,n=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new P){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new P){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends Qn{constructor(t=new at,n=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new at){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Ha(t,s.x,r.x,o.x),Ha(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xh=class extends Qn{constructor(t=new P,n=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new P){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Ha(t,s.x,r.x,o.x),Ha(t,s.y,r.y,o.y),Ha(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new at){let i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(ov(a,l.x,c.x,h.x,f.x),ov(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new at().fromArray(s))}return this}},tp=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:gh,CubicBezierCurve:rl,CubicBezierCurve3:vh,EllipseCurve:Xo,LineCurve:ol,LineCurve3:_h,QuadraticBezierCurve:al,QuadraticBezierCurve3:xh,SplineCurve:ll}),yh=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tp[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new tp[s.type]().fromJSON(s))}return this}},Ar=class extends yh{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new ol(this.currentPoint.clone(),new at(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new al(this.currentPoint.clone(),new at(t,n),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,o){let a=new rl(this.currentPoint.clone(),new at(t,n),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new ll(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,n+l,i,s,r,o),this}absarc(t,n,i,s,r,o){return this.absellipse(t,n,i,i,s,r,o),this}ellipse(t,n,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,s,r,o,a,l),this}absellipse(t,n,i,s,r,o,a,l){let c=new Xo(t,n,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qo=class extends Ar{constructor(t){super(t),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Ar().fromJSON(s))}return this}};function e3(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Zv(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=o3(e,t,r,n)),e.length>80*n){a=e[0],l=e[1];let h=a,f=l;for(let u=n;u<s;u+=n){let d=e[u],p=e[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return cl(r,o,n,a,l,c,0),o}function Zv(e,t,n,i,s){let r;if(s===v3(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=av(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=av(o/i|0,e[o],e[o+1],r);return r&&Yo(r,r.next)&&(ul(r),r=r.next),r}function Tr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Yo(n,n.next)||Ue(n.prev,n,n.next)===0)){if(ul(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function cl(e,t,n,i,s,r,o){if(!e)return;!o&&r&&u3(e,i,s,r);let a=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(r?i3(e,i,s,r):n3(e)){t.push(l.i,e.i,c.i),ul(e),e=c.next,a=c.next;continue}if(e=c,e===a){o?o===1?(e=s3(Tr(e),t),cl(e,t,n,i,s,r,2)):o===2&&r3(e,t,n,i,s,r):cl(Tr(e),t,n,i,s,r,1);break}}}function n3(e){let t=e.prev,n=e,i=e.next;if(Ue(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&za(s,a,r,l,o,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function i3(e,t,n,i){let s=e.prev,r=e,o=e.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),v=Math.max(a,l,c),g=Math.max(h,f,u),m=ep(d,p,t,n,i),_=ep(v,g,t,n,i),b=e.prevZ,M=e.nextZ;for(;b&&b.z>=m&&M&&M.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&za(a,h,l,f,c,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&za(a,h,l,f,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&za(a,h,l,f,c,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&za(a,h,l,f,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function s3(e,t){let n=e;do{let i=n.prev,s=n.next.next;!Yo(i,s)&&Jv(i,n,n.next,s)&&hl(i,s)&&hl(s,i)&&(t.push(i.i,n.i,s.i),ul(n),ul(n.next),n=e=s),n=n.next}while(n!==e);return Tr(n)}function r3(e,t,n,i,s,r){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&p3(o,a)){let l=jv(o,a);o=Tr(o,o.next),l=Tr(l,l.next),cl(o,t,n,i,s,r,0),cl(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function o3(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,c=Zv(e,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(f3(c))}s.sort(a3);for(let r=0;r<s.length;r++)n=l3(s[r],n);return n}function a3(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function l3(e,t){let n=c3(e,t);if(!n)return t;let i=jv(n,e);return Tr(i,i.next),Tr(n,n.next)}function c3(e,t){let n=t,i=e.x,s=e.y,r=-1/0,o;if(Yo(e,n))return n;do{if(Yo(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r&&(r=f,o=n.x<n.next.x?n:n.next,f===i))return o}n=n.next}while(n!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Qv(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);hl(n,e)&&(f<h||f===h&&(n.x>o.x||n.x===o.x&&h3(o,n)))&&(o=n,h=f)}n=n.next}while(n!==a);return o}function h3(e,t){return Ue(e.prev,e,t.prev)<0&&Ue(t.next,e,e.next)<0}function u3(e,t,n,i){let s=e;do s.z===0&&(s.z=ep(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,d3(s)}function d3(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(t>1);return e}function ep(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function f3(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Qv(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function za(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&Qv(e,t,n,i,s,r,o,a)}function p3(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!m3(e,t)&&(hl(e,t)&&hl(t,e)&&g3(e,t)&&(Ue(e.prev,e,t.prev)||Ue(e,t.prev,t))||Yo(e,t)&&Ue(e.prev,e,e.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Yo(e,t){return e.x===t.x&&e.y===t.y}function Jv(e,t,n,i){let s=qc(Ue(e,t,n)),r=qc(Ue(e,t,i)),o=qc(Ue(n,i,e)),a=qc(Ue(n,i,t));return!!(s!==r&&o!==a||s===0&&Xc(e,n,t)||r===0&&Xc(e,i,t)||o===0&&Xc(n,e,i)||a===0&&Xc(n,t,i))}function Xc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function qc(e){return e>0?1:e<0?-1:0}function m3(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Jv(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function hl(e,t){return Ue(e.prev,e,e.next)<0?Ue(e,t,e.next)>=0&&Ue(e,e.prev,t)>=0:Ue(e,t,e.prev)<0||Ue(e,e.next,t)<0}function g3(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function jv(e,t){let n=np(e.i,e.x,e.y),i=np(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function av(e,t,n,i){let s=np(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ul(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function np(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v3(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}var ip=class{static triangulate(t,n,i=2){return e3(t,n,i)}},Mr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];lv(t),cv(i,t);let o=t.length;n.forEach(lv);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,cv(i,n[l]);let a=ip.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lv(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cv(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var dl=class e extends he{constructor(t=new qo([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:_3,b,M=!1,E,w,I,y;if(m){b=m.getSpacedPoints(h),M=!0,u=!1;let J=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,J),w=new P,I=new P,y=new P}u||(g=0,d=0,p=0,v=0);let S=a.extractPoints(c),D=S.shape,C=S.holes;if(!Mr.isClockWise(D)){D=D.reverse();for(let J=0,nt=C.length;J<nt;J++){let K=C[J];Mr.isClockWise(K)&&(C[J]=K.reverse())}}function O(J){let K=10000000000000001e-36,pt=J[0];for(let R=1;R<=J.length;R++){let Ft=R%J.length,gt=J[Ft],Ht=gt.x-pt.x,ct=gt.y-pt.y,T=Ht*Ht+ct*ct,x=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(pt.x),Math.abs(pt.y)),F=K*x*x;if(T<=F){J.splice(Ft,1),R--;continue}pt=gt}}O(D),C.forEach(O);let G=C.length,V=D;for(let J=0;J<G;J++){let nt=C[J];D=D.concat(nt)}function z(J,nt,K){return nt||Yt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(nt,K)}let B=D.length;function tt(J,nt,K){let pt,R,Ft,gt=J.x-nt.x,Ht=J.y-nt.y,ct=K.x-J.x,T=K.y-J.y,x=gt*gt+Ht*Ht,F=gt*T-Ht*ct;if(Math.abs(F)>Number.EPSILON){let q=Math.sqrt(x),Q=Math.sqrt(ct*ct+T*T),$=nt.x-Ht/q,wt=nt.y+gt/q,ut=K.x-T/Q,Pt=K.y+ct/Q,Rt=((ut-$)*T-(Pt-wt)*ct)/(gt*T-Ht*ct);pt=$+gt*Rt-J.x,R=wt+Ht*Rt-J.y;let et=pt*pt+R*R;if(et<=2)return new at(pt,R);Ft=Math.sqrt(et/2)}else{let q=!1;gt>Number.EPSILON?ct>Number.EPSILON&&(q=!0):gt<-Number.EPSILON?ct<-Number.EPSILON&&(q=!0):Math.sign(Ht)===Math.sign(T)&&(q=!0),q?(pt=-Ht,R=gt,Ft=Math.sqrt(x)):(pt=gt,R=Ht,Ft=Math.sqrt(x/2))}return new at(pt/Ft,R/Ft)}let j=[];for(let J=0,nt=V.length,K=nt-1,pt=J+1;J<nt;J++,K++,pt++)K===nt&&(K=0),pt===nt&&(pt=0),j[J]=tt(V[J],V[K],V[pt]);let vt=[],ft,mt=j.concat();for(let J=0,nt=G;J<nt;J++){let K=C[J];ft=[];for(let pt=0,R=K.length,Ft=R-1,gt=pt+1;pt<R;pt++,Ft++,gt++)Ft===R&&(Ft=0),gt===R&&(gt=0),ft[pt]=tt(K[pt],K[Ft],K[gt]);vt.push(ft),mt=mt.concat(ft)}let Gt;if(g===0)Gt=Mr.triangulateShape(V,C);else{let J=[],nt=[];for(let K=0;K<g;K++){let pt=K/g,R=d*Math.cos(pt*Math.PI/2),Ft=p*Math.sin(pt*Math.PI/2)+v;for(let gt=0,Ht=V.length;gt<Ht;gt++){let ct=z(V[gt],j[gt],Ft);kt(ct.x,ct.y,-R),pt===0&&J.push(ct)}for(let gt=0,Ht=G;gt<Ht;gt++){let ct=C[gt];ft=vt[gt];let T=[];for(let x=0,F=ct.length;x<F;x++){let q=z(ct[x],ft[x],Ft);kt(q.x,q.y,-R),pt===0&&T.push(q)}pt===0&&nt.push(T)}}Gt=Mr.triangulateShape(J,nt)}let re=Gt.length,oe=p+v;for(let J=0;J<B;J++){let nt=u?z(D[J],mt[J],oe):D[J];M?(I.copy(E.normals[0]).multiplyScalar(nt.x),w.copy(E.binormals[0]).multiplyScalar(nt.y),y.copy(b[0]).add(I).add(w),kt(y.x,y.y,y.z)):kt(nt.x,nt.y,0)}for(let J=1;J<=h;J++)for(let nt=0;nt<B;nt++){let K=u?z(D[nt],mt[nt],oe):D[nt];M?(I.copy(E.normals[J]).multiplyScalar(K.x),w.copy(E.binormals[J]).multiplyScalar(K.y),y.copy(b[J]).add(I).add(w),kt(y.x,y.y,y.z)):kt(K.x,K.y,f/h*J)}for(let J=g-1;J>=0;J--){let nt=J/g,K=d*Math.cos(nt*Math.PI/2),pt=p*Math.sin(nt*Math.PI/2)+v;for(let R=0,Ft=V.length;R<Ft;R++){let gt=z(V[R],j[R],pt);kt(gt.x,gt.y,f+K)}for(let R=0,Ft=C.length;R<Ft;R++){let gt=C[R];ft=vt[R];for(let Ht=0,ct=gt.length;Ht<ct;Ht++){let T=z(gt[Ht],ft[Ht],pt);M?kt(T.x,T.y+b[h-1].y,b[h-1].x+K):kt(T.x,T.y,f+K)}}}Z(),lt();function Z(){let J=s.length/3;if(u){let nt=0,K=B*nt;for(let pt=0;pt<re;pt++){let R=Gt[pt];Dt(R[2]+K,R[1]+K,R[0]+K)}nt=h+g*2,K=B*nt;for(let pt=0;pt<re;pt++){let R=Gt[pt];Dt(R[0]+K,R[1]+K,R[2]+K)}}else{for(let nt=0;nt<re;nt++){let K=Gt[nt];Dt(K[2],K[1],K[0])}for(let nt=0;nt<re;nt++){let K=Gt[nt];Dt(K[0]+B*h,K[1]+B*h,K[2]+B*h)}}i.addGroup(J,s.length/3-J,0)}function lt(){let J=s.length/3,nt=0;ht(V,nt),nt+=V.length;for(let K=0,pt=C.length;K<pt;K++){let R=C[K];ht(R,nt),nt+=R.length}i.addGroup(J,s.length/3-J,1)}function ht(J,nt){let K=J.length;for(;--K>=0;){let pt=K,R=K-1;R<0&&(R=J.length-1);for(let Ft=0,gt=h+g*2;Ft<gt;Ft++){let Ht=B*Ft,ct=B*(Ft+1),T=nt+pt+Ht,x=nt+R+Ht,F=nt+R+ct,q=nt+pt+ct;Xt(T,x,F,q)}}}function kt(J,nt,K){l.push(J),l.push(nt),l.push(K)}function Dt(J,nt,K){de(J),de(nt),de(K);let pt=s.length/3,R=_.generateTopUV(i,s,pt-3,pt-2,pt-1);Jt(R[0]),Jt(R[1]),Jt(R[2])}function Xt(J,nt,K,pt){de(J),de(nt),de(pt),de(nt),de(K),de(pt);let R=s.length/3,Ft=_.generateSideWallUV(i,s,R-6,R-3,R-2,R-1);Jt(Ft[0]),Jt(Ft[1]),Jt(Ft[3]),Jt(Ft[1]),Jt(Ft[2]),Jt(Ft[3])}function de(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Jt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return x3(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tp[s.type]().fromJSON(s)),new e(i,t.options)}},_3={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-f),new at(u,1-p),new at(v,1-m)]:[new at(a,1-l),new at(h,1-f),new at(d,1-p),new at(g,1-m)]}};function x3(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var fl=class e extends ph{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Er=class e extends he{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/n,f=new P,u=new at,d=new P,p=new P,v=new P,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=n;_++){let b=i+_*h*s,M=Math.sin(b),E=Math.cos(b);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*E,o.push(f.x,f.y,f.z),u.x=_/n,u.y=w/(t.length-1),a.push(u.x,u.y);let I=l[3*w+0]*M,y=l[3*w+1],S=l[3*w+0]*E;c.push(I,y,S)}}for(let _=0;_<n;_++)for(let b=0;b<t.length-1;b++){let M=b+_*t.length,E=M,w=M+t.length,I=M+t.length+1,y=M+1;r.push(E,w,y),r.push(I,y,w)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var vs=class e extends he{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=n/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*u-o;for(let b=0;b<c;b++){let M=b*f-r;p.push(M,-_,0),v.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let b=_+c*m,M=_+c*(m+1),E=_+1+c*(m+1),w=_+1+c*m;d.push(b,M,w),d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var wi=class e extends he{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let _=[],b=m/i,M=0;m===0&&o===0?M=.5/n:m===i&&l===Math.PI&&(M=-.5/n);for(let E=0;E<=n;E++){let w=E/n;f.x=-t*Math.cos(s+w*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+b*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(w+M,1-b),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<n;_++){let b=h[m][_+1],M=h[m][_],E=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&d.push(b,M,w),(m!==i-1||l<Math.PI)&&d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $o=class e extends he{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,p=new P;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+n*Math.cos(g))*Math.cos(_),d.y=(t+n*Math.cos(g))*Math.sin(_),d.z=n*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(m,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Dr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function xn(e){let t={};for(let n=0;n<e.length;n++){let i=Dr(e[n]);for(let s in i)t[s]=i[s]}return t}function y3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ep(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Kv={clone:Dr,merge:xn},M3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M3,this.fragmentShader=b3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=y3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Mh=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_s=class extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sp,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pl=class extends _s{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bh=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var qs=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends qs{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$f,endingEnd:$f}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zf:r=t,a=2*n-i;break;case Qf:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zf:o=t,l=2*i-n;break;case Qf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,b=(-1-d)*g+(1.5+d)*v+.5*p,M=d*g-d*v;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[c+E]+b*o[l+E]+M*o[f+E];return r}},Ah=class extends qs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(s-n),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Th=class extends qs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Eh=class extends qs{interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let v=(i-n)/(s-n),g=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*v;return r}let d=a*2,p=t-1;for(let v=0;v!==a;++v){let g=o[c+v],m=o[l+v],_=p*d+v*2,b=u[_],M=u[_+1],E=t*d+v*2,w=f[E],I=f[E+1],y=(i-n)/(s-n),S,D,C,N,O;for(let G=0;G<8;G++){S=y*y,D=S*y,C=1-y,N=C*C,O=N*C;let z=O*n+3*N*y*b+3*C*S*w+D*s-i;if(Math.abs(z)<1e-10)break;let B=3*N*(b-n)+6*C*y*(w-b)+3*S*(s-w);if(Math.abs(B)<1e-10)break;y=y-z/B,y=Math.max(0,Math.min(1,y))}r[v]=O*g+3*N*y*M+3*C*S*I+D*m}return r}},Jn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yc(n,this.TimeBufferType),this.values=Yc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Yc(t.times,Array),values:Yc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.settings=this.settings),n}setInterpolation(t){let n;switch(t){case Xa:n=this.InterpolantFactoryMethodDiscrete;break;case lh:n=this.InterpolantFactoryMethodLinear;break;case Qc:n=this.InterpolantFactoryMethodSmooth;break;case Yf:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return lh;case this.InterpolantFactoryMethodSmooth:return Qc;case this.InterpolantFactoryMethodBezier:return Yf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&d2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=n[f+p];if(v!==n[u+p]||v!==n[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)n[u+d]=n[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=lh;var Ys=class extends Jn{constructor(t,n,i){super(t,n,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Xa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};Ch.prototype.ValueTypeName="color";var Rh=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};Rh.prototype.ValueTypeName="number";var Ih=class extends qs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=t*a;for(let h=c+a;c!==h;c+=4)Wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ml=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}};ml.prototype.ValueTypeName="quaternion";ml.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Jn{constructor(t,n,i){super(t,n,i)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Xa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};Ph.prototype.ValueTypeName="vector";var Lh=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},t_=new Lh,Dh=class{constructor(t){this.manager=t!==void 0?t:t_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var $c=new P,Zc=new Wi,zi=new P,Cr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($c,Zc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Zc,zi.set(1,1,1)).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorld.decompose($c,Zc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Zc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new P,hv=new at,uv=new at,_n=class extends Cr{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,n){return this.getViewBounds(t,hv,uv),n.subVectors(uv,hv)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Va*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var gl=class extends Cr{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var vl=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var No=-90,Oo=1,Fh=class extends an{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(No,Oo,t,n);s.layers=this.layers,this.add(s);let r=new _n(No,Oo,t,n);r.layers=this.layers,this.add(r);let o=new _n(No,Oo,t,n);o.layers=this.layers,this.add(o);let a=new _n(No,Oo,t,n);a.layers=this.layers,this.add(a);let l=new _n(No,Oo,t,n);l.layers=this.layers,this.add(l);let c=new _n(No,Oo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Uh=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cp="\\[\\]\\.:\\/",S3=new RegExp("["+Cp+"]","g"),Rp="[^"+Cp+"]",w3="[^"+Cp.replace("\\.","")+"]",A3=/((?:WC+[\/:])*)/.source.replace("WC",Rp),T3=/(WCOD+)?/.source.replace("WCOD",w3),E3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rp),C3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rp),R3=new RegExp("^"+A3+T3+E3+C3+"$"),I3=["material","materials","bones","map"],sp=class{constructor(t,n,i){let s=i||Ee.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ee=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S3,"")}static parseTrackName(t){let n=R3.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);I3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=n.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=sp;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t4=new Float32Array(1);function Ip(e,t,n,i){let s=P3(i);switch(n){case Mp:return e*t;case Gh:return e*t/s.components*s.byteLength;case Hh:return e*t/s.components*s.byteLength;case Ir:return e*t*2/s.components*s.byteLength;case Wh:return e*t*2/s.components*s.byteLength;case bp:return e*t*3/s.components*s.byteLength;case ci:return e*t*4/s.components*s.byteLength;case Xh:return e*t*4/s.components*s.byteLength;case Ml:case bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sl:case wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yh:case Zh:return Math.max(e,16)*Math.max(t,8)/4;case qh:case $h:return Math.max(e,8)*Math.max(t,8)/2;case Qh:case Jh:case Kh:case tu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jh:case eu:case nu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ru:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case au:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case lu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case cu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case uu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case du:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case fu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case pu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vu:case _u:case xu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case yu:case Mu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bu:case Su:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function P3(e){switch(e){case jn:case vp:return{byteLength:1,components:1};case Qo:case _p:case li:return{byteLength:2,components:1};case zh:case Vh:return{byteLength:2,components:4};case Ti:case kh:case ai:return{byteLength:4,components:1};case xp:case yp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function S_(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function B3(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,a),f.length===0)e.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var k3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z3=`#ifdef USE_ALPHAHASH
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
#endif`,V3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X3=`#ifdef USE_AOMAP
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
#endif`,q3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y3=`#ifdef USE_BATCHING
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
#endif`,$3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j3=`#ifdef USE_IRIDESCENCE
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
#endif`,K3=`#ifdef USE_BUMPMAP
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
#endif`,tM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,aM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lM=`#define PI 3.141592653589793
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
} // validated`,cM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hM=`vec3 transformedNormal = objectNormal;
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
#endif`,uM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mM="gl_FragColor = linearToOutputTexel( gl_FragColor );",gM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vM=`#ifdef USE_ENVMAP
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
#endif`,_M=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xM=`#ifdef USE_ENVMAP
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
#endif`,yM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MM=`#ifdef USE_ENVMAP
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
#endif`,bM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TM=`#ifdef USE_GRADIENTMAP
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
}`,EM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IM=`uniform bool receiveShadow;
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
#endif`,PM=`#ifdef USE_ENVMAP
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
#endif`,LM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NM=`PhysicalMaterial material;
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
#endif`,OM=`uniform sampler2D dfgLUT;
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
}`,BM=`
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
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
#endif`,zM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,GM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$M=`#if defined( USE_POINTS_UV )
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
#endif`,ZM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`#ifdef USE_MORPHTARGETS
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
#endif`,eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ab=`#ifdef USE_NORMALMAP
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
#endif`,lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sb=`float getShadowMask() {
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
}`,wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eb=`#ifdef USE_SKINNING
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
#endif`,Cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kb=`uniform sampler2D t2D;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,Xb=`#if DEPTH_PACKING == 3200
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
}`,qb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`uniform float scale;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,jb=`#include <common>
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
}`,Kb=`uniform vec3 diffuse;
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
}`,tS=`#define LAMBERT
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
}`,eS=`#define LAMBERT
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
}`,nS=`#define MATCAP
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
}`,iS=`#define MATCAP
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
}`,sS=`#define NORMAL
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
}`,rS=`#define NORMAL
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
}`,oS=`#define PHONG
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
}`,aS=`#define PHONG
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
}`,lS=`#define STANDARD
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
}`,cS=`#define STANDARD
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
}`,hS=`#define TOON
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
}`,uS=`#define TOON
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
}`,dS=`uniform float size;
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
}`,fS=`uniform vec3 diffuse;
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
}`,pS=`#include <common>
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
}`,mS=`uniform vec3 color;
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
}`,gS=`uniform float rotation;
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
}`,vS=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:k3,alphahash_pars_fragment:z3,alphamap_fragment:V3,alphamap_pars_fragment:G3,alphatest_fragment:H3,alphatest_pars_fragment:W3,aomap_fragment:X3,aomap_pars_fragment:q3,batching_pars_vertex:Y3,batching_vertex:$3,begin_vertex:Z3,beginnormal_vertex:Q3,bsdfs:J3,iridescence_fragment:j3,bumpmap_pars_fragment:K3,clipping_planes_fragment:tM,clipping_planes_pars_fragment:eM,clipping_planes_pars_vertex:nM,clipping_planes_vertex:iM,color_fragment:sM,color_pars_fragment:rM,color_pars_vertex:oM,color_vertex:aM,common:lM,cube_uv_reflection_fragment:cM,defaultnormal_vertex:hM,displacementmap_pars_vertex:uM,displacementmap_vertex:dM,emissivemap_fragment:fM,emissivemap_pars_fragment:pM,colorspace_fragment:mM,colorspace_pars_fragment:gM,envmap_fragment:vM,envmap_common_pars_fragment:_M,envmap_pars_fragment:xM,envmap_pars_vertex:yM,envmap_physical_pars_fragment:PM,envmap_vertex:MM,fog_vertex:bM,fog_pars_vertex:SM,fog_fragment:wM,fog_pars_fragment:AM,gradientmap_pars_fragment:TM,lightmap_pars_fragment:EM,lights_lambert_fragment:CM,lights_lambert_pars_fragment:RM,lights_pars_begin:IM,lights_toon_fragment:LM,lights_toon_pars_fragment:DM,lights_phong_fragment:FM,lights_phong_pars_fragment:UM,lights_physical_fragment:NM,lights_physical_pars_fragment:OM,lights_fragment_begin:BM,lights_fragment_maps:kM,lights_fragment_end:zM,logdepthbuf_fragment:VM,logdepthbuf_pars_fragment:GM,logdepthbuf_pars_vertex:HM,logdepthbuf_vertex:WM,map_fragment:XM,map_pars_fragment:qM,map_particle_fragment:YM,map_particle_pars_fragment:$M,metalnessmap_fragment:ZM,metalnessmap_pars_fragment:QM,morphinstance_vertex:JM,morphcolor_vertex:jM,morphnormal_vertex:KM,morphtarget_pars_vertex:tb,morphtarget_vertex:eb,normal_fragment_begin:nb,normal_fragment_maps:ib,normal_pars_fragment:sb,normal_pars_vertex:rb,normal_vertex:ob,normalmap_pars_fragment:ab,clearcoat_normal_fragment_begin:lb,clearcoat_normal_fragment_maps:cb,clearcoat_pars_fragment:hb,iridescence_pars_fragment:ub,opaque_fragment:db,packing:fb,premultiplied_alpha_fragment:pb,project_vertex:mb,dithering_fragment:gb,dithering_pars_fragment:vb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:xb,shadowmap_pars_fragment:yb,shadowmap_pars_vertex:Mb,shadowmap_vertex:bb,shadowmask_pars_fragment:Sb,skinbase_vertex:wb,skinning_pars_vertex:Ab,skinning_vertex:Tb,skinnormal_vertex:Eb,specularmap_fragment:Cb,specularmap_pars_fragment:Rb,tonemapping_fragment:Ib,tonemapping_pars_fragment:Pb,transmission_fragment:Lb,transmission_pars_fragment:Db,uv_pars_fragment:Fb,uv_pars_vertex:Ub,uv_vertex:Nb,worldpos_vertex:Ob,background_vert:Bb,background_frag:kb,backgroundCube_vert:zb,backgroundCube_frag:Vb,cube_vert:Gb,cube_frag:Hb,depth_vert:Wb,depth_frag:Xb,distance_vert:qb,distance_frag:Yb,equirect_vert:$b,equirect_frag:Zb,linedashed_vert:Qb,linedashed_frag:Jb,meshbasic_vert:jb,meshbasic_frag:Kb,meshlambert_vert:tS,meshlambert_frag:eS,meshmatcap_vert:nS,meshmatcap_frag:iS,meshnormal_vert:sS,meshnormal_frag:rS,meshphong_vert:oS,meshphong_frag:aS,meshphysical_vert:lS,meshphysical_frag:cS,meshtoon_vert:hS,meshtoon_frag:uS,points_vert:dS,points_frag:fS,shadow_vert:pS,shadow_frag:mS,sprite_vert:gS,sprite_frag:vS},xt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},$i={basic:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:xn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:xn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:xn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:xn([xt.points,xt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:xn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:xn([xt.common,xt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:xn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:xn([xt.sprite,xt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:xn([xt.common,xt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:xn([xt.lights,xt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};$i.physical={uniforms:xn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Tu={r:0,b:0,g:0},Fr=new Si,_S=new Ce;function xS(e,t,n,i,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let M=_.backgroundBlurriness>0;b=t.get(b,M)}return b}function p(_){let b=!1,M=d(_);M===null?g(o,a):M&&M.isColor&&(g(M,1),b=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(_,b){let M=d(b);M&&(M.isCubeTexture||M.mapping===xl)?(c===void 0&&(c=new Ne(new Zn(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Dr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Fr.copy(b.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_S.makeRotationFromEuler(Fr)),c.material.toneMapped=ce.getTransfer(M.colorSpace)!==ve,(h!==M||f!==M.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ne(new vs(2,2),new xe({name:"BackgroundMaterial",uniforms:Dr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ce.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=e.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(Tu,Ep(e)),n.buffers.color.setClear(Tu.r,Tu.g,Tu.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:p,addToRenderList:v,dispose:m}}function yS(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,N,O,G,V){let z=!1,B=f(C,G,O,N);r!==B&&(r=B,c(r.object)),z=d(C,G,O,V),z&&p(C,G,O,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(C,N,O,G),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function f(C,N,O,G){let V=G.wireframe===!0,z=i[N.id];z===void 0&&(z={},i[N.id]=z);let B=C.isInstancedMesh===!0?C.id:0,tt=z[B];tt===void 0&&(tt={},z[B]=tt);let j=tt[O.id];j===void 0&&(j={},tt[O.id]=j);let vt=j[V];return vt===void 0&&(vt=u(l()),j[V]=vt),vt}function u(C){let N=[],O=[],G=[];for(let V=0;V<n;V++)N[V]=0,O[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:G,object:C,attributes:{},index:null}}function d(C,N,O,G){let V=r.attributes,z=N.attributes,B=0,tt=O.getAttributes();for(let j in tt)if(tt[j].location>=0){let ft=V[j],mt=z[j];if(mt===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),ft===void 0||ft.attribute!==mt||mt&&ft.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function p(C,N,O,G){let V={},z=N.attributes,B=0,tt=O.getAttributes();for(let j in tt)if(tt[j].location>=0){let ft=z[j];ft===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor));let mt={};mt.attribute=ft,ft&&ft.data&&(mt.data=ft.data),V[j]=mt,B++}r.attributes=V,r.attributesNum=B,r.index=G}function v(){let C=r.newAttributes;for(let N=0,O=C.length;N<O;N++)C[N]=0}function g(C){m(C,0)}function m(C,N){let O=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;O[C]=1,G[C]===0&&(e.enableVertexAttribArray(C),G[C]=1),V[C]!==N&&(e.vertexAttribDivisor(C,N),V[C]=N)}function _(){let C=r.newAttributes,N=r.enabledAttributes;for(let O=0,G=N.length;O<G;O++)N[O]!==C[O]&&(e.disableVertexAttribArray(O),N[O]=0)}function b(C,N,O,G,V,z,B){B===!0?e.vertexAttribIPointer(C,N,O,V,z):e.vertexAttribPointer(C,N,O,G,V,z)}function M(C,N,O,G){v();let V=G.attributes,z=O.getAttributes(),B=N.defaultAttributeValues;for(let tt in z){let j=z[tt];if(j.location>=0){let vt=V[tt];if(vt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){let ft=vt.normalized,mt=vt.itemSize,Gt=t.get(vt);if(Gt===void 0)continue;let re=Gt.buffer,oe=Gt.type,Z=Gt.bytesPerElement,lt=oe===e.INT||oe===e.UNSIGNED_INT||vt.gpuType===kh;if(vt.isInterleavedBufferAttribute){let ht=vt.data,kt=ht.stride,Dt=vt.offset;if(ht.isInstancedInterleavedBuffer){for(let Xt=0;Xt<j.locationSize;Xt++)m(j.location+Xt,ht.meshPerAttribute);C.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Xt=0;Xt<j.locationSize;Xt++)g(j.location+Xt);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Xt=0;Xt<j.locationSize;Xt++)b(j.location+Xt,mt/j.locationSize,oe,ft,kt*Z,(Dt+mt/j.locationSize*Xt)*Z,lt)}else{if(vt.isInstancedBufferAttribute){for(let ht=0;ht<j.locationSize;ht++)m(j.location+ht,vt.meshPerAttribute);C.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ht=0;ht<j.locationSize;ht++)g(j.location+ht);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ht=0;ht<j.locationSize;ht++)b(j.location+ht,mt/j.locationSize,oe,ft,mt*Z,mt/j.locationSize*ht*Z,lt)}}else if(B!==void 0){let ft=B[tt];if(ft!==void 0)switch(ft.length){case 2:e.vertexAttrib2fv(j.location,ft);break;case 3:e.vertexAttrib3fv(j.location,ft);break;case 4:e.vertexAttrib4fv(j.location,ft);break;default:e.vertexAttrib1fv(j.location,ft)}}}}_()}function E(){S();for(let C in i){let N=i[C];for(let O in N){let G=N[O];for(let V in G){let z=G[V];for(let B in z)h(z[B].object),delete z[B];delete G[V]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let O in N){let G=N[O];for(let V in G){let z=G[V];for(let B in z)h(z[B].object),delete z[B];delete G[V]}}delete i[C.id]}function I(C){for(let N in i){let O=i[N];for(let G in O){let V=O[G];if(V[C.id]===void 0)continue;let z=V[C.id];for(let B in z)h(z[B].object),delete z[B];delete V[C.id]}}}function y(C){for(let N in i){let O=i[N],G=C.isInstancedMesh===!0?C.id:0,V=O[G];if(V!==void 0){for(let z in V){let B=V[z];for(let tt in B)h(B[tt].object),delete B[tt];delete V[z]}delete O[G],Object.keys(O).length===0&&delete i[N]}}}function S(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function MS(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];n.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bS(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==ci&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let y=I===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==jn&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ai&&!y)}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:w}}function SS(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Vi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=e.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,b=_*4,M=m.clippingState||null;l.value=M,M=h(p,u,b,d);for(let E=0;E!==b;++E)M[E]=n[E];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=d;b!==v;++b,M+=4)o.copy(f[b]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var js=4,e_=[.125,.215,.35,.446,.526,.582],Nr=20,wS=256,Al=new gl,n_=new Qt,Pp=null,Lp=0,Dp=0,Fp=!1,AS=new P,ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=AS}=r;Pp=this._renderer.getRenderTarget(),Lp=this._renderer.getActiveCubeFace(),Dp=this._renderer.getActiveMipmapLevel(),Fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Pp,Lp,Dp),this._renderer.xr.enabled=Fp,t.scissorTest=!1,Ko(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Zs||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pp=this._renderer.getRenderTarget(),Lp=this._renderer.getActiveCubeFace(),Dp=this._renderer.getActiveMipmapLevel(),Fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:li,format:ci,colorSpace:wr,depthBuffer:!1},s=i_(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i_(t,n,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=TS(r)),this._blurMaterial=CS(r,t,n),this._ggxMaterial=ES(r,t,n)}return s}_compileMaterial(t){let n=new Ne(new he,t);this._renderer.compile(n,Al)}_sceneToCubeUV(t,n,i,s,r){let l=new _n(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(n_),f.toneMapping=Ai,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ne(new Zn,new gs({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,m=!0):(g.color.copy(n_),m=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;Ko(s,M*E,b>2?E:0,E,E),f.setRenderTarget(s),m&&f.render(v,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=_}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Zs||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=r_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=s_());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ko(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Al)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);n.autoClear=i}_applyGGXFilter(t,n,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:p}=this,v=this._sizeLods[i],g=3*v*(i>p-js?i-p+js:0),m=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-n,Ko(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(a,Al),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Ko(t,g,m,3*v,2*v),s.setRenderTarget(t),s.render(a,Al)}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Yt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Nr-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Nr;g>Nr&&$t(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Nr}`);let m=[],_=0;for(let I=0;I<Nr;++I){let y=I/v,S=Math.exp(-y*y/2);m.push(S),I===0?_+=S:I<g&&(_+=2*S)}for(let I=0;I<m.length;I++)m[I]=m[I]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-i;let M=this._sizeLods[s],E=3*M*(s>b-js?s-b+js:0),w=4*(this._cubeSize-M);Ko(n,E,w,3*M,2*M),l.setRenderTarget(n),l.render(f,Al)}};function TS(e){let t=[],n=[],i=[],s=e,r=e-js+1+e_.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>e-js?l=e_[o-e+js-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),b=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let w=0;w<d;w++){let I=w%3*2/3-1,y=w>2?0:-1,S=[I,y,0,I+2/3,y,0,I+2/3,y+1,0,I,y,0,I+2/3,y+1,0,I,y+1,0];_.set(S,v*p*w),b.set(u,g*p*w);let D=[w,w,w,w,w,w];M.set(D,m*p*w)}let E=new he;E.setAttribute("position",new Kt(_,v)),E.setAttribute("uv",new Kt(b,g)),E.setAttribute("faceIndex",new Kt(M,m)),i.push(new Ne(E,null)),s>js&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function i_(e,t,n){let i=new wn(e,t,n);return i.texture.mapping=xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ko(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function ES(e,t,n){return new xe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function CS(e,t,n){let i=new Float32Array(Nr),s=new P(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function s_(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function r_(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}var Cu=class extends wn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new il(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:oi});r.uniforms.tEquirect.value=n;let o=new Ne(s,r),a=n.minFilter;return n.minFilter===Qs&&(n.minFilter=dn),new Fh(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}};function RS(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Nh||d===Oh)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Cu(p.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,p=d===Nh||d===Oh,v=d===Zs||d===Rr;if(p||v){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ea(e)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new ea(e)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Nh?u.mapping=Zs:d===Oh&&(u.mapping=Rr),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function f(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function IS(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Za("WebGLRenderer: "+i+" extension not supported."),s}}}function PS(e,t,n,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],e.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(p===void 0)return;if(d!==null){let _=d.array;v=d.version;for(let b=0,M=_.length;b<M;b+=3){let E=_[b+0],w=_[b+1],I=_[b+2];u.push(E,w,w,I,I,E)}}else{let _=p.array;v=p.version;for(let b=0,M=_.length/3-1;b<M;b+=3){let E=b+0,w=b+1,I=b+2;u.push(E,w,w,I,I,E)}}let g=new(p.count>=65535?Ka:ja)(u,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function LS(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,p){p!==0&&(e.drawElementsInstanced(i,d,r,u*o,p),n.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];n.update(g,i,1)}function f(u,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];n.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function DS(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function FS(e,t,n){let i=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*E*4*f),I=new Qa(w,M,E,f);I.type=ai,I.needsUpdate=!0;let y=b*4;for(let D=0;D<f;D++){let C=g[D],N=m[D],O=_[D],G=M*E*4*D;for(let V=0;V<C.count;V++){let z=V*y;d===!0&&(s.fromBufferAttribute(C,V),w[G+z+0]=s.x,w[G+z+1]=s.y,w[G+z+2]=s.z,w[G+z+3]=0),p===!0&&(s.fromBufferAttribute(N,V),w[G+z+4]=s.x,w[G+z+5]=s.y,w[G+z+6]=s.z,w[G+z+7]=0),v===!0&&(s.fromBufferAttribute(O,V),w[G+z+8]=s.x,w[G+z+9]=s.y,w[G+z+10]=s.z,w[G+z+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:I,size:new at(M,E)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function US(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var NS={[cp]:"LINEAR_TONE_MAPPING",[hp]:"REINHARD_TONE_MAPPING",[up]:"CINEON_TONE_MAPPING",[dp]:"ACES_FILMIC_TONE_MAPPING",[pp]:"AGX_TONE_MAPPING",[mp]:"NEUTRAL_TONE_MAPPING",[fp]:"CUSTOM_TONE_MAPPING"};function OS(e,t,n,i,s){let r=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:s}),o=new wn(t,n,{type:li,depthBuffer:!1,stencilBuffer:!1}),a=new he;a.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new _e([0,2,0,0,2,0],2));let l=new Mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ne(a,l),h=new gl(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,v=null,g=[],m=!1;this.setSize=function(_,b){r.setSize(_,b),o.setSize(_,b);for(let M=0;M<g.length;M++){let E=g[M];E.setSize&&E.setSize(_,b)}},this.setEffects=function(_){g=_,m=g.length>0&&g[0].isRenderPass===!0;let b=r.width,M=r.height;for(let E=0;E<g.length;E++){let w=g[E];w.setSize&&w.setSize(b,M)}},this.begin=function(_,b){if(d||_.toneMapping===Ai&&g.length===0)return!1;if(v=b,b!==null){let M=b.width,E=b.height;(r.width!==M||r.height!==E)&&this.setSize(M,E)}return m===!1&&_.setRenderTarget(r),p=_.toneMapping,_.toneMapping=Ai,!0},this.hasRenderPass=function(){return m},this.end=function(_,b){_.toneMapping=p,d=!0;let M=r,E=o;for(let w=0;w<g.length;w++){let I=g[w];if(I.enabled!==!1&&(I.render(_,E,M,b),I.needsSwap!==!1)){let y=M;M=E,E=y}}if(f!==_.outputColorSpace||u!==_.toneMapping){f=_.outputColorSpace,u=_.toneMapping,l.defines={},ce.getTransfer(f)===ve&&(l.defines.SRGB_TRANSFER="");let w=NS[u];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(v),_.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var w_=new Pn,Op=new Ws(1,1),A_=new Qa,T_=new uh,E_=new il,o_=[],a_=[],l_=new Float32Array(16),c_=new Float32Array(9),h_=new Float32Array(4);function na(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=o_[s];if(r===void 0&&(r=new Float32Array(s),o_[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ke(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Pu(e,t){let n=a_[t];n===void 0&&(n=new Int32Array(t),a_[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function BS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function kS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2fv(this.addr,t),tn(n,t)}}function zS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ke(n,t))return;e.uniform3fv(this.addr,t),tn(n,t)}}function VS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4fv(this.addr,t),tn(n,t)}}function GS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tn(n,t)}else{if(Ke(n,i))return;h_.set(i),e.uniformMatrix2fv(this.addr,!1,h_),tn(n,i)}}function HS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tn(n,t)}else{if(Ke(n,i))return;c_.set(i),e.uniformMatrix3fv(this.addr,!1,c_),tn(n,i)}}function WS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tn(n,t)}else{if(Ke(n,i))return;l_.set(i),e.uniformMatrix4fv(this.addr,!1,l_),tn(n,i)}}function XS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function qS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2iv(this.addr,t),tn(n,t)}}function YS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ke(n,t))return;e.uniform3iv(this.addr,t),tn(n,t)}}function $S(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4iv(this.addr,t),tn(n,t)}}function ZS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function QS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2uiv(this.addr,t),tn(n,t)}}function JS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ke(n,t))return;e.uniform3uiv(this.addr,t),tn(n,t)}}function jS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4uiv(this.addr,t),tn(n,t)}}function KS(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(Op.compareFunction=n.isReversedDepthBuffer()?Au:wu,r=Op):r=w_,n.setTexture2D(t||r,s)}function tw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||T_,s)}function ew(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||E_,s)}function nw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||A_,s)}function iw(e){switch(e){case 5126:return BS;case 35664:return kS;case 35665:return zS;case 35666:return VS;case 35674:return GS;case 35675:return HS;case 35676:return WS;case 5124:case 35670:return XS;case 35667:case 35671:return qS;case 35668:case 35672:return YS;case 35669:case 35673:return $S;case 5125:return ZS;case 36294:return QS;case 36295:return JS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return tw;case 35680:case 36300:case 36308:case 36293:return ew;case 36289:case 36303:case 36311:case 36292:return nw}}function sw(e,t){e.uniform1fv(this.addr,t)}function rw(e,t){let n=na(t,this.size,2);e.uniform2fv(this.addr,n)}function ow(e,t){let n=na(t,this.size,3);e.uniform3fv(this.addr,n)}function aw(e,t){let n=na(t,this.size,4);e.uniform4fv(this.addr,n)}function lw(e,t){let n=na(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cw(e,t){let n=na(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hw(e,t){let n=na(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uw(e,t){e.uniform1iv(this.addr,t)}function dw(e,t){e.uniform2iv(this.addr,t)}function fw(e,t){e.uniform3iv(this.addr,t)}function pw(e,t){e.uniform4iv(this.addr,t)}function mw(e,t){e.uniform1uiv(this.addr,t)}function gw(e,t){e.uniform2uiv(this.addr,t)}function vw(e,t){e.uniform3uiv(this.addr,t)}function _w(e,t){e.uniform4uiv(this.addr,t)}function xw(e,t,n){let i=this.cache,s=t.length,r=Pu(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Op:o=w_;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function yw(e,t,n){let i=this.cache,s=t.length,r=Pu(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||T_,r[o])}function Mw(e,t,n){let i=this.cache,s=t.length,r=Pu(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||E_,r[o])}function bw(e,t,n){let i=this.cache,s=t.length,r=Pu(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||A_,r[o])}function Sw(e){switch(e){case 5126:return sw;case 35664:return rw;case 35665:return ow;case 35666:return aw;case 35674:return lw;case 35675:return cw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return dw;case 35668:case 35672:return fw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return vw;case 36296:return _w;case 35678:case 36198:case 36298:case 36306:case 35682:return xw;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return bw}}var Bp=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=iw(n.type)}},kp=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Sw(n.type)}},zp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},Up=/(\w+)(\])?(\[|\.)?/g;function u_(e,t){e.seq.push(t),e.map[t.id]=t}function ww(e,t,n){let i=e.name,s=i.length;for(Up.lastIndex=0;;){let r=Up.exec(i),o=Up.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){u_(n,c===void 0?new Bp(a,e,t):new kp(a,e,t));break}else{let f=n.map[a];f===void 0&&(f=new zp(a),u_(n,f)),n=f}}}var ta=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);ww(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function d_(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Aw=37297,Tw=0;function Ew(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var f_=new ee;function Cw(e){ce._getMatrix(f_,ce.workingColorSpace,e);let t=`mat3( ${f_.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(e)){case qa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function p_(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Ew(e.getShaderSource(t),a)}else return r}function Rw(e,t){let n=Cw(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var Iw={[cp]:"Linear",[hp]:"Reinhard",[up]:"Cineon",[dp]:"ACESFilmic",[pp]:"AgX",[mp]:"Neutral",[fp]:"Custom"};function Pw(e,t){let n=Iw[t];return n===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Eu=new P;function Lw(){ce.getLuminanceCoefficients(Eu);let e=Eu.x.toFixed(4),t=Eu.y.toFixed(4),n=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dw(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function Fw(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Uw(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function El(e){return e!==""}function m_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function g_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vp(e){return e.replace(Nw,Bw)}var Ow=new Map;function Bw(e,t){let n=ne[t];if(n===void 0){let i=Ow.get(t);if(i!==void 0)n=ne[i],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vp(n)}var kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v_(e){return e.replace(kw,zw)}function zw(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function __(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Vw={[_l]:"SHADOWMAP_TYPE_PCF",[Zo]:"SHADOWMAP_TYPE_VSM"};function Gw(e){return Vw[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hw={[Zs]:"ENVMAP_TYPE_CUBE",[Rr]:"ENVMAP_TYPE_CUBE",[xl]:"ENVMAP_TYPE_CUBE_UV"};function Ww(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Hw[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var Xw={[Rr]:"ENVMAP_MODE_REFRACTION"};function qw(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Xw[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yw={[lp]:"ENVMAP_BLENDING_MULTIPLY",[Dv]:"ENVMAP_BLENDING_MIX",[Fv]:"ENVMAP_BLENDING_ADD"};function $w(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Yw[e.combine]||"ENVMAP_BLENDING_NONE"}function Zw(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Qw(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=Gw(n),c=Ww(n),h=qw(n),f=$w(n),u=Zw(n),d=Dw(n),p=Fw(r),v=s.createProgram(),g,m,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(El).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(El).join(`
`),m.length>0&&(m+=`
`)):(g=[__(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),m=[__(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ai?"#define TONE_MAPPING":"",n.toneMapping!==Ai?ne.tonemapping_pars_fragment:"",n.toneMapping!==Ai?Pw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Rw("linearToOutputTexel",n.outputColorSpace),Lw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(El).join(`
`)),o=Vp(o),o=m_(o,n),o=g_(o,n),a=Vp(a),a=m_(a,n),a=g_(a,n),o=v_(o),a=v_(a),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+g+o,M=_+m+a,E=d_(s,s.VERTEX_SHADER,b),w=d_(s,s.FRAGMENT_SHADER,M);s.attachShader(v,E),s.attachShader(v,w),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(C){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(w)||"",V=N.trim(),z=O.trim(),B=G.trim(),tt=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(tt=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,E,w);else{let vt=p_(s,E,"vertex"),ft=p_(s,w,"fragment");Yt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+vt+`
`+ft)}else V!==""?$t("WebGLProgram: Program Info Log:",V):(z===""||B==="")&&(j=!1);j&&(C.diagnostics={runnable:tt,programLog:V,vertexShader:{log:z,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(E),s.deleteShader(w),y=new ta(s,v),S=Uw(s,v)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,Aw)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var Jw=0,Gp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Hp(t),n.set(t,i)),i}},Hp=class{constructor(t){this.id=Jw++,this.code=t,this.usedTimes=0}};function jw(e,t,n,i,s,r){let o=new Ja,a=new Gp,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,S,D,C,N){let O=C.fog,G=N.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=t.get(y.envMap||V,z),tt=B&&B.mapping===xl?B.image.height:null,j=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&$t("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let vt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=vt!==void 0?vt.length:0,mt=0;G.morphAttributes.position!==void 0&&(mt=1),G.morphAttributes.normal!==void 0&&(mt=2),G.morphAttributes.color!==void 0&&(mt=3);let Gt,re,oe,Z;if(j){let fe=$i[j];Gt=fe.vertexShader,re=fe.fragmentShader}else Gt=y.vertexShader,re=y.fragmentShader,a.update(y),oe=a.getVertexShaderID(y),Z=a.getFragmentShaderID(y);let lt=e.getRenderTarget(),ht=e.state.buffers.depth.getReversed(),kt=N.isInstancedMesh===!0,Dt=N.isBatchedMesh===!0,Xt=!!y.map,de=!!y.matcap,Jt=!!B,J=!!y.aoMap,nt=!!y.lightMap,K=!!y.bumpMap,pt=!!y.normalMap,R=!!y.displacementMap,Ft=!!y.emissiveMap,gt=!!y.metalnessMap,Ht=!!y.roughnessMap,ct=y.anisotropy>0,T=y.clearcoat>0,x=y.dispersion>0,F=y.iridescence>0,q=y.sheen>0,Q=y.transmission>0,$=ct&&!!y.anisotropyMap,wt=T&&!!y.clearcoatMap,ut=T&&!!y.clearcoatNormalMap,Pt=T&&!!y.clearcoatRoughnessMap,Rt=F&&!!y.iridescenceMap,et=F&&!!y.iridescenceThicknessMap,ot=q&&!!y.sheenColorMap,Tt=q&&!!y.sheenRoughnessMap,St=!!y.specularMap,bt=!!y.specularColorMap,jt=!!y.specularIntensityMap,U=Q&&!!y.transmissionMap,dt=Q&&!!y.thicknessMap,rt=!!y.gradientMap,_t=!!y.alphaMap,it=y.alphaTest>0,Y=!!y.alphaHash,Et=!!y.extensions,Zt=Ai;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Zt=e.toneMapping);let ye={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:re,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&N._colorsTexture!==null,instancing:kt,instancingColor:kt&&N.instanceColor!==null,instancingMorph:kt&&N.morphTexture!==null,outputColorSpace:lt===null?e.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:wr,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:de,envMap:Jt,envMapMode:Jt&&B.mapping,envMapCubeUVHeight:tt,aoMap:J,lightMap:nt,bumpMap:K,normalMap:pt,displacementMap:R,emissiveMap:Ft,normalMapObjectSpace:pt&&y.normalMapType===Ov,normalMapTangentSpace:pt&&y.normalMapType===Sp,metalnessMap:gt,roughnessMap:Ht,anisotropy:ct,anisotropyMap:$,clearcoat:T,clearcoatMap:wt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Pt,dispersion:x,iridescence:F,iridescenceMap:Rt,iridescenceThicknessMap:et,sheen:q,sheenColorMap:ot,sheenRoughnessMap:Tt,specularMap:St,specularColorMap:bt,specularIntensityMap:jt,transmission:Q,transmissionMap:U,thicknessMap:dt,gradientMap:rt,opaque:y.transparent===!1&&y.blending===br&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:it,alphaHash:Y,combine:y.combine,mapUv:Xt&&p(y.map.channel),aoMapUv:J&&p(y.aoMap.channel),lightMapUv:nt&&p(y.lightMap.channel),bumpMapUv:K&&p(y.bumpMap.channel),normalMapUv:pt&&p(y.normalMap.channel),displacementMapUv:R&&p(y.displacementMap.channel),emissiveMapUv:Ft&&p(y.emissiveMap.channel),metalnessMapUv:gt&&p(y.metalnessMap.channel),roughnessMapUv:Ht&&p(y.roughnessMap.channel),anisotropyMapUv:$&&p(y.anisotropyMap.channel),clearcoatMapUv:wt&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&p(y.sheenRoughnessMap.channel),specularMapUv:St&&p(y.specularMap.channel),specularColorMapUv:bt&&p(y.specularColorMap.channel),specularIntensityMapUv:jt&&p(y.specularIntensityMap.channel),transmissionMapUv:U&&p(y.transmissionMap.channel),thicknessMapUv:dt&&p(y.thicknessMap.channel),alphaMapUv:_t&&p(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pt||ct),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Xt||_t),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===ve,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&ce.getTransfer(y.emissiveMap.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ln,flipSided:y.side===fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function g(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)S.push(D),S.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(S,y),_(S,y),S.push(e.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let S=d[y.type],D;if(S){let C=$i[S];D=Kv.clone(C.uniforms)}else D=y.uniforms;return D}function M(y,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Qw(e,S,y,s),c.push(D),h.set(S,D)),D}function E(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function I(){a.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:b,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:I}}function Kw(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function tA(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function x_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function y_(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,v,g,m){let _=e[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},e[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,d,p,v,g,m){let _=a(u,d,p,v,g,m);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):n.push(_)}function c(u,d,p,v,g,m){let _=a(u,d,p,v,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):n.unshift(_)}function h(u,d){n.length>1&&n.sort(u||tA),i.length>1&&i.sort(d||x_),s.length>1&&s.sort(d||x_)}function f(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function eA(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new y_,e.set(i,[o])):s>=r.length?(o=new y_,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function nA(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new P,color:new Qt};break;case"SpotLight":n={position:new P,direction:new P,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":n={color:new Qt,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function iA(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var sA=0;function rA(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function oA(e){let t=new nA,n=iA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Ce,o=new Ce;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,b=0,M=0,E=0,w=0,I=0;c.sort(rA);for(let S=0,D=c.length;S<D;S++){let C=c[S],N=C.color,O=C.intensity,G=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ir?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*O,f+=N.g*O,u+=N.b*O;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],O);I++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,tt=n.get(C);tt.shadowIntensity=B.intensity,tt.shadowBias=B.bias,tt.shadowNormalBias=B.normalBias,tt.shadowRadius=B.radius,tt.shadowMapSize=B.mapSize,i.directionalShadow[d]=tt,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=z,d++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(N).multiplyScalar(O),z.distance=G,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[v]=z;let B=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,B.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[v]=B.matrix,C.castShadow){let tt=n.get(C);tt.shadowIntensity=B.intensity,tt.shadowBias=B.bias,tt.shadowNormalBias=B.normalBias,tt.shadowRadius=B.radius,tt.shadowMapSize=B.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=V,M++}v++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(N).multiplyScalar(O),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=z,g++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let B=C.shadow,tt=n.get(C);tt.shadowIntensity=B.intensity,tt.shadowBias=B.bias,tt.shadowNormalBias=B.normalBias,tt.shadowRadius=B.radius,tt.shadowMapSize=B.mapSize,tt.shadowCameraNear=B.camera.near,tt.shadowCameraFar=B.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=C.shadow.matrix,b++}i.point[p]=z,p++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(O),z.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[m]=z,m++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let y=i.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==v||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==_||y.numPointShadows!==b||y.numSpotShadows!==M||y.numSpotMaps!==E||y.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,y.directionalLength=d,y.pointLength=p,y.spotLength=v,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=_,y.numPointShadows=b,y.numSpotShadows=M,y.numSpotMaps=E,y.numLightProbes=I,i.version=sA++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let b=c[m];if(b.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function M_(e){let t=new oA(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function aA(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;return o===void 0?(a=new M_(e),t.set(s,[a])):r>=o.length?(a=new M_(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var lA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cA=`uniform sampler2D shadow_pass;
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
}`,hA=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],uA=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],b_=new Ce,Tl=new P,Np=new P;function dA(e,t,n){let i=new nl,s=new at,r=new at,o=new Le,a=new bh,l=new Sh,c={},h=n.maxTextureSize,f={[ds]:fn,[fn]:ds,[Ln]:Ln},u=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:lA,fragmentShader:cA}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let m=this.type;this.render=function(w,I,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===pv&&($t("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_l);let S=e.getRenderTarget(),D=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),N=e.state;N.setBlending(oi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&I.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=w.length;G<V;G++){let z=w[G],B=z.shadow;if(B===void 0){$t("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let tt=B.getFrameExtents();s.multiply(tt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,B.mapSize.y=r.y));let j=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=j,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Zo){if(z.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wn(s.x,s.y,{format:Ir,type:li,minFilter:dn,magFilter:dn,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new Ws(s.x,s.y,ai),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=Hi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=We,B.map.depthTexture.magFilter=We}else z.isPointLight?(B.map=new Cu(s.x),B.map.depthTexture=new fh(s.x,Ti)):(B.map=new wn(s.x,s.y),B.map.depthTexture=new Ws(s.x,s.y,Ti)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=Hi,this.type===_l?(B.map.depthTexture.compareFunction=j?Au:wu,B.map.depthTexture.minFilter=dn,B.map.depthTexture.magFilter=dn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=We,B.map.depthTexture.magFilter=We);B.camera.updateProjectionMatrix()}let vt=B.map.isWebGLCubeRenderTarget?6:1;for(let ft=0;ft<vt;ft++){if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,ft),e.clear();else{ft===0&&(e.setRenderTarget(B.map),e.clear());let mt=B.getViewport(ft);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),N.viewport(o)}if(z.isPointLight){let mt=B.camera,Gt=B.matrix,re=z.distance||mt.far;re!==mt.far&&(mt.far=re,mt.updateProjectionMatrix()),Tl.setFromMatrixPosition(z.matrixWorld),mt.position.copy(Tl),Np.copy(mt.position),Np.add(hA[ft]),mt.up.copy(uA[ft]),mt.lookAt(Np),mt.updateMatrixWorld(),Gt.makeTranslation(-Tl.x,-Tl.y,-Tl.z),b_.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(b_,mt.coordinateSystem,mt.reversedDepth)}else B.updateMatrices(z);i=B.getFrustum(),M(I,y,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Zo&&_(B,y),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(S,D,C)};function _(w,I){let y=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(s.x,s.y,{format:Ir,type:li})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(I,null,y,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(I,null,y,d,v,null)}function b(w,I,y,S){let D=null,C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)D=C;else if(D=y.isPointLight===!0?l:a,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=D.uuid,O=I.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let V=G[O];V===void 0&&(V=D.clone(),G[O]=V,I.addEventListener("dispose",E)),D=V}if(D.visible=I.visible,D.wireframe=I.wireframe,S===Zo?D.side=I.shadowSide!==null?I.shadowSide:I.side:D.side=I.shadowSide!==null?I.shadowSide:f[I.side],D.alphaMap=I.alphaMap,D.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,D.map=I.map,D.clipShadows=I.clipShadows,D.clippingPlanes=I.clippingPlanes,D.clipIntersection=I.clipIntersection,D.displacementMap=I.displacementMap,D.displacementScale=I.displacementScale,D.displacementBias=I.displacementBias,D.wireframeLinewidth=I.wireframeLinewidth,D.linewidth=I.linewidth,y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let N=e.properties.get(D);N.light=y}return D}function M(w,I,y,S,D){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Zo)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let O=t.update(w),G=w.material;if(Array.isArray(G)){let V=O.groups;for(let z=0,B=V.length;z<B;z++){let tt=V[z],j=G[tt.materialIndex];if(j&&j.visible){let vt=b(w,j,S,D);w.onBeforeShadow(e,w,I,y,O,vt,tt),e.renderBufferDirect(y,null,O,vt,w,tt),w.onAfterShadow(e,w,I,y,O,vt,tt)}}}else if(G.visible){let V=b(w,G,S,D);w.onBeforeShadow(e,w,I,y,O,V,null),e.renderBufferDirect(y,null,O,V,w,null),w.onAfterShadow(e,w,I,y,O,V,null)}}let N=w.children;for(let O=0,G=N.length;O<G;O++)M(N[O],I,y,S,D)}function E(w){w.target.removeEventListener("dispose",E);for(let y in c){let S=c[y],D=w.target.uuid;D in S&&(S[D].dispose(),delete S[D])}}}function fA(e,t){function n(){let U=!1,dt=new Le,rt=null,_t=new Le(0,0,0,0);return{setMask:function(it){rt!==it&&!U&&(e.colorMask(it,it,it,it),rt=it)},setLocked:function(it){U=it},setClear:function(it,Y,Et,Zt,ye){ye===!0&&(it*=Zt,Y*=Zt,Et*=Zt),dt.set(it,Y,Et,Zt),_t.equals(dt)===!1&&(e.clearColor(it,Y,Et,Zt),_t.copy(dt))},reset:function(){U=!1,rt=null,_t.set(-1,0,0,0)}}}function i(){let U=!1,dt=!1,rt=null,_t=null,it=null;return{setReversed:function(Y){if(dt!==Y){let Et=t.get("EXT_clip_control");Y?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),dt=Y;let Zt=it;it=null,this.setClear(Zt)}},getReversed:function(){return dt},setTest:function(Y){Y?lt(e.DEPTH_TEST):ht(e.DEPTH_TEST)},setMask:function(Y){rt!==Y&&!U&&(e.depthMask(Y),rt=Y)},setFunc:function(Y){if(dt&&(Y=Yv[Y]),_t!==Y){switch(Y){case Kc:e.depthFunc(e.NEVER);break;case th:e.depthFunc(e.ALWAYS);break;case eh:e.depthFunc(e.LESS);break;case Sr:e.depthFunc(e.LEQUAL);break;case nh:e.depthFunc(e.EQUAL);break;case ih:e.depthFunc(e.GEQUAL);break;case sh:e.depthFunc(e.GREATER);break;case rh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_t=Y}},setLocked:function(Y){U=Y},setClear:function(Y){it!==Y&&(it=Y,dt&&(Y=1-Y),e.clearDepth(Y))},reset:function(){U=!1,rt=null,_t=null,it=null,dt=!1}}}function s(){let U=!1,dt=null,rt=null,_t=null,it=null,Y=null,Et=null,Zt=null,ye=null;return{setTest:function(fe){U||(fe?lt(e.STENCIL_TEST):ht(e.STENCIL_TEST))},setMask:function(fe){dt!==fe&&!U&&(e.stencilMask(fe),dt=fe)},setFunc:function(fe,fi,L){(rt!==fe||_t!==fi||it!==L)&&(e.stencilFunc(fe,fi,L),rt=fe,_t=fi,it=L)},setOp:function(fe,fi,L){(Y!==fe||Et!==fi||Zt!==L)&&(e.stencilOp(fe,fi,L),Y=fe,Et=fi,Zt=L)},setLocked:function(fe){U=fe},setClear:function(fe){ye!==fe&&(e.clearStencil(fe),ye=fe)},reset:function(){U=!1,dt=null,rt=null,_t=null,it=null,Y=null,Et=null,Zt=null,ye=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,b=null,M=null,E=null,w=null,I=new Qt(0,0,0),y=0,S=!1,D=null,C=null,N=null,O=null,G=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,tt=e.getParameter(e.VERSION);tt.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(tt)[1]),z=B>=1):tt.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),z=B>=2);let j=null,vt={},ft=e.getParameter(e.SCISSOR_BOX),mt=e.getParameter(e.VIEWPORT),Gt=new Le().fromArray(ft),re=new Le().fromArray(mt);function oe(U,dt,rt,_t){let it=new Uint8Array(4),Y=e.createTexture();e.bindTexture(U,Y),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Et=0;Et<rt;Et++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(dt,0,e.RGBA,1,1,_t,0,e.RGBA,e.UNSIGNED_BYTE,it):e.texImage2D(dt+Et,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,it);return Y}let Z={};Z[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),Z[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Z[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(e.DEPTH_TEST),o.setFunc(Sr),K(!1),pt(rp),lt(e.CULL_FACE),J(oi);function lt(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function ht(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function kt(U,dt){return f[U]!==dt?(e.bindFramebuffer(U,dt),f[U]=dt,U===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=dt),U===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=dt),!0):!1}function Dt(U,dt){let rt=d,_t=!1;if(U){rt=u.get(dt),rt===void 0&&(rt=[],u.set(dt,rt));let it=U.textures;if(rt.length!==it.length||rt[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,Et=it.length;Y<Et;Y++)rt[Y]=e.COLOR_ATTACHMENT0+Y;rt.length=it.length,_t=!0}}else rt[0]!==e.BACK&&(rt[0]=e.BACK,_t=!0);_t&&e.drawBuffers(rt)}function Xt(U){return p!==U?(e.useProgram(U),p=U,!0):!1}let de={[Gs]:e.FUNC_ADD,[gv]:e.FUNC_SUBTRACT,[vv]:e.FUNC_REVERSE_SUBTRACT};de[_v]=e.MIN,de[xv]=e.MAX;let Jt={[yv]:e.ZERO,[Mv]:e.ONE,[bv]:e.SRC_COLOR,[Jc]:e.SRC_ALPHA,[Cv]:e.SRC_ALPHA_SATURATE,[Tv]:e.DST_COLOR,[wv]:e.DST_ALPHA,[Sv]:e.ONE_MINUS_SRC_COLOR,[jc]:e.ONE_MINUS_SRC_ALPHA,[Ev]:e.ONE_MINUS_DST_COLOR,[Av]:e.ONE_MINUS_DST_ALPHA,[Rv]:e.CONSTANT_COLOR,[Iv]:e.ONE_MINUS_CONSTANT_COLOR,[Pv]:e.CONSTANT_ALPHA,[Lv]:e.ONE_MINUS_CONSTANT_ALPHA};function J(U,dt,rt,_t,it,Y,Et,Zt,ye,fe){if(U===oi){v===!0&&(ht(e.BLEND),v=!1);return}if(v===!1&&(lt(e.BLEND),v=!0),U!==mv){if(U!==g||fe!==S){if((m!==Gs||M!==Gs)&&(e.blendEquation(e.FUNC_ADD),m=Gs,M=Gs),fe)switch(U){case br:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tn:e.blendFunc(e.ONE,e.ONE);break;case op:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ap:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Yt("WebGLState: Invalid blending: ",U);break}else switch(U){case br:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Tn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case op:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ap:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",U);break}_=null,b=null,E=null,w=null,I.set(0,0,0),y=0,g=U,S=fe}return}it=it||dt,Y=Y||rt,Et=Et||_t,(dt!==m||it!==M)&&(e.blendEquationSeparate(de[dt],de[it]),m=dt,M=it),(rt!==_||_t!==b||Y!==E||Et!==w)&&(e.blendFuncSeparate(Jt[rt],Jt[_t],Jt[Y],Jt[Et]),_=rt,b=_t,E=Y,w=Et),(Zt.equals(I)===!1||ye!==y)&&(e.blendColor(Zt.r,Zt.g,Zt.b,ye),I.copy(Zt),y=ye),g=U,S=!1}function nt(U,dt){U.side===Ln?ht(e.CULL_FACE):lt(e.CULL_FACE);let rt=U.side===fn;dt&&(rt=!rt),K(rt),U.blending===br&&U.transparent===!1?J(oi):J(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let _t=U.stencilWrite;a.setTest(_t),_t&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(e.SAMPLE_ALPHA_TO_COVERAGE):ht(e.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){D!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),D=U)}function pt(U){U!==dv?(lt(e.CULL_FACE),U!==C&&(U===rp?e.cullFace(e.BACK):U===fv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ht(e.CULL_FACE),C=U}function R(U){U!==N&&(z&&e.lineWidth(U),N=U)}function Ft(U,dt,rt){U?(lt(e.POLYGON_OFFSET_FILL),(O!==dt||G!==rt)&&(O=dt,G=rt,o.getReversed()&&(dt=-dt),e.polygonOffset(dt,rt))):ht(e.POLYGON_OFFSET_FILL)}function gt(U){U?lt(e.SCISSOR_TEST):ht(e.SCISSOR_TEST)}function Ht(U){U===void 0&&(U=e.TEXTURE0+V-1),j!==U&&(e.activeTexture(U),j=U)}function ct(U,dt,rt){rt===void 0&&(j===null?rt=e.TEXTURE0+V-1:rt=j);let _t=vt[rt];_t===void 0&&(_t={type:void 0,texture:void 0},vt[rt]=_t),(_t.type!==U||_t.texture!==dt)&&(j!==rt&&(e.activeTexture(rt),j=rt),e.bindTexture(U,dt||Z[U]),_t.type=U,_t.texture=dt)}function T(){let U=vt[j];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{e.compressedTexImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function F(){try{e.compressedTexImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function q(){try{e.texSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Q(){try{e.texSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function wt(){try{e.compressedTexSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function ut(){try{e.texStorage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Pt(){try{e.texStorage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Rt(){try{e.texImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function et(){try{e.texImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function ot(U){Gt.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),Gt.copy(U))}function Tt(U){re.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),re.copy(U))}function St(U,dt){let rt=c.get(dt);rt===void 0&&(rt=new WeakMap,c.set(dt,rt));let _t=rt.get(U);_t===void 0&&(_t=e.getUniformBlockIndex(dt,U.name),rt.set(U,_t))}function bt(U,dt){let _t=c.get(dt).get(U);l.get(dt)!==_t&&(e.uniformBlockBinding(dt,_t,U.__bindingPointIndex),l.set(dt,_t))}function jt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},j=null,vt={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,b=null,M=null,E=null,w=null,I=new Qt(0,0,0),y=0,S=!1,D=null,C=null,N=null,O=null,G=null,Gt.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:ht,bindFramebuffer:kt,drawBuffers:Dt,useProgram:Xt,setBlending:J,setMaterial:nt,setFlipSided:K,setCullFace:pt,setLineWidth:R,setPolygonOffset:Ft,setScissorTest:gt,activeTexture:Ht,bindTexture:ct,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:F,texImage2D:Rt,texImage3D:et,updateUBOMapping:St,uniformBlockBinding:bt,texStorage2D:ut,texStorage3D:Pt,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:wt,scissor:ot,viewport:Tt,reset:jt}}function pA(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return d?new OffscreenCanvas(T,x):$a("canvas")}function v(T,x,F){let q=1,Q=ct(T);if((Q.width>F||Q.height>F)&&(q=F/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(q*Q.width),wt=Math.floor(q*Q.height);f===void 0&&(f=p($,wt));let ut=x?p($,wt):f;return ut.width=$,ut.height=wt,ut.getContext("2d").drawImage(T,0,0,$,wt),$t("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+wt+")."),ut}else return"data"in T&&$t("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){e.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(T,x,F,q,Q=!1){if(T!==null){if(e[T]!==void 0)return e[T];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===e.RED&&(F===e.FLOAT&&($=e.R32F),F===e.HALF_FLOAT&&($=e.R16F),F===e.UNSIGNED_BYTE&&($=e.R8)),x===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.R8UI),F===e.UNSIGNED_SHORT&&($=e.R16UI),F===e.UNSIGNED_INT&&($=e.R32UI),F===e.BYTE&&($=e.R8I),F===e.SHORT&&($=e.R16I),F===e.INT&&($=e.R32I)),x===e.RG&&(F===e.FLOAT&&($=e.RG32F),F===e.HALF_FLOAT&&($=e.RG16F),F===e.UNSIGNED_BYTE&&($=e.RG8)),x===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.RG8UI),F===e.UNSIGNED_SHORT&&($=e.RG16UI),F===e.UNSIGNED_INT&&($=e.RG32UI),F===e.BYTE&&($=e.RG8I),F===e.SHORT&&($=e.RG16I),F===e.INT&&($=e.RG32I)),x===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.RGB8UI),F===e.UNSIGNED_SHORT&&($=e.RGB16UI),F===e.UNSIGNED_INT&&($=e.RGB32UI),F===e.BYTE&&($=e.RGB8I),F===e.SHORT&&($=e.RGB16I),F===e.INT&&($=e.RGB32I)),x===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&($=e.RGBA8UI),F===e.UNSIGNED_SHORT&&($=e.RGBA16UI),F===e.UNSIGNED_INT&&($=e.RGBA32UI),F===e.BYTE&&($=e.RGBA8I),F===e.SHORT&&($=e.RGBA16I),F===e.INT&&($=e.RGBA32I)),x===e.RGB&&(F===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),x===e.RGBA){let wt=Q?qa:ce.getTransfer(q);F===e.FLOAT&&($=e.RGBA32F),F===e.HALF_FLOAT&&($=e.RGBA16F),F===e.UNSIGNED_BYTE&&($=wt===ve?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(T,x){let F;return T?x===null||x===Ti||x===Jo?F=e.DEPTH24_STENCIL8:x===ai?F=e.DEPTH32F_STENCIL8:x===Qo&&(F=e.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ti||x===Jo?F=e.DEPTH_COMPONENT24:x===ai?F=e.DEPTH_COMPONENT32F:x===Qo&&(F=e.DEPTH_COMPONENT16),F}function E(T,x){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==We&&T.minFilter!==dn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){let x=T.target;x.removeEventListener("dispose",w),y(x),x.isVideoTexture&&h.delete(x)}function I(T){let x=T.target;x.removeEventListener("dispose",I),D(x)}function y(T){let x=i.get(T);if(x.__webglInit===void 0)return;let F=T.source,q=u.get(F);if(q){let Q=q[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(T),Object.keys(q).length===0&&u.delete(F)}i.remove(T)}function S(T){let x=i.get(T);e.deleteTexture(x.__webglTexture);let F=T.source,q=u.get(F);delete q[x.__cacheKey],o.memory.textures--}function D(T){let x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let Q=0;Q<x.__webglFramebuffer[q].length;Q++)e.deleteFramebuffer(x.__webglFramebuffer[q][Q]);else e.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)e.deleteFramebuffer(x.__webglFramebuffer[q]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=T.textures;for(let q=0,Q=F.length;q<Q;q++){let $=i.get(F[q]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(F[q])}i.remove(T)}let C=0;function N(){C=0}function O(){let T=C;return T>=s.maxTextures&&$t("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function G(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function V(T,x){let F=i.get(T);if(T.isVideoTexture&&gt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let q=T.image;if(q===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,T,x);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+x)}function z(T,x){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Z(F,T,x);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+x)}function B(T,x){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Z(F,T,x);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+x)}function tt(T,x){let F=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&F.__version!==T.version){lt(F,T,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+x)}let j={[oh]:e.REPEAT,[Gi]:e.CLAMP_TO_EDGE,[ah]:e.MIRRORED_REPEAT},vt={[We]:e.NEAREST,[Uv]:e.NEAREST_MIPMAP_NEAREST,[yl]:e.NEAREST_MIPMAP_LINEAR,[dn]:e.LINEAR,[Bh]:e.LINEAR_MIPMAP_NEAREST,[Qs]:e.LINEAR_MIPMAP_LINEAR},ft={[Bv]:e.NEVER,[Hv]:e.ALWAYS,[kv]:e.LESS,[wu]:e.LEQUAL,[zv]:e.EQUAL,[Au]:e.GEQUAL,[Vv]:e.GREATER,[Gv]:e.NOTEQUAL};function mt(T,x){if(x.type===ai&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===dn||x.magFilter===Bh||x.magFilter===yl||x.magFilter===Qs||x.minFilter===dn||x.minFilter===Bh||x.minFilter===yl||x.minFilter===Qs)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,j[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,j[x.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,j[x.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,vt[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,vt[x.minFilter]),x.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===We||x.minFilter!==yl&&x.minFilter!==Qs||x.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Gt(T,x){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));let q=x.source,Q=u.get(q);Q===void 0&&(Q={},u.set(q,Q));let $=G(x);if($!==T.__cacheKey){Q[$]===void 0&&(Q[$]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Q[$].usedTimes++;let wt=Q[T.__cacheKey];wt!==void 0&&(Q[T.__cacheKey].usedTimes--,wt.usedTimes===0&&S(x)),T.__cacheKey=$,T.__webglTexture=Q[$].texture}return F}function re(T,x,F){return Math.floor(Math.floor(T/F)/x)}function oe(T,x,F,q){let $=T.updateRanges;if($.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,F,q,x.data);else{$.sort((et,ot)=>et.start-ot.start);let wt=0;for(let et=1;et<$.length;et++){let ot=$[wt],Tt=$[et],St=ot.start+ot.count,bt=re(Tt.start,x.width,4),jt=re(ot.start,x.width,4);Tt.start<=St+1&&bt===jt&&re(Tt.start+Tt.count-1,x.width,4)===bt?ot.count=Math.max(ot.count,Tt.start+Tt.count-ot.start):(++wt,$[wt]=Tt)}$.length=wt+1;let ut=e.getParameter(e.UNPACK_ROW_LENGTH),Pt=e.getParameter(e.UNPACK_SKIP_PIXELS),Rt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let et=0,ot=$.length;et<ot;et++){let Tt=$[et],St=Math.floor(Tt.start/4),bt=Math.ceil(Tt.count/4),jt=St%x.width,U=Math.floor(St/x.width),dt=bt,rt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(e.UNPACK_SKIP_ROWS,U),n.texSubImage2D(e.TEXTURE_2D,0,jt,U,dt,rt,F,q,x.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ut),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(e.UNPACK_SKIP_ROWS,Rt)}}function Z(T,x,F){let q=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=e.TEXTURE_3D);let Q=Gt(T,x),$=x.source;n.bindTexture(q,T.__webglTexture,e.TEXTURE0+F);let wt=i.get($);if($.version!==wt.__version||Q===!0){n.activeTexture(e.TEXTURE0+F);let ut=ce.getPrimaries(ce.workingColorSpace),Pt=x.colorSpace===xs?null:ce.getPrimaries(x.colorSpace),Rt=x.colorSpace===xs||ut===Pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let et=v(x.image,!1,s.maxTextureSize);et=Ht(x,et);let ot=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),St=b(x.internalFormat,ot,Tt,x.colorSpace,x.isVideoTexture);mt(q,x);let bt,jt=x.mipmaps,U=x.isVideoTexture!==!0,dt=wt.__version===void 0||Q===!0,rt=$.dataReady,_t=E(x,et);if(x.isDepthTexture)St=M(x.format===Js,x.type),dt&&(U?n.texStorage2D(e.TEXTURE_2D,1,St,et.width,et.height):n.texImage2D(e.TEXTURE_2D,0,St,et.width,et.height,0,ot,Tt,null));else if(x.isDataTexture)if(jt.length>0){U&&dt&&n.texStorage2D(e.TEXTURE_2D,_t,St,jt[0].width,jt[0].height);for(let it=0,Y=jt.length;it<Y;it++)bt=jt[it],U?rt&&n.texSubImage2D(e.TEXTURE_2D,it,0,0,bt.width,bt.height,ot,Tt,bt.data):n.texImage2D(e.TEXTURE_2D,it,St,bt.width,bt.height,0,ot,Tt,bt.data);x.generateMipmaps=!1}else U?(dt&&n.texStorage2D(e.TEXTURE_2D,_t,St,et.width,et.height),rt&&oe(x,et,ot,Tt)):n.texImage2D(e.TEXTURE_2D,0,St,et.width,et.height,0,ot,Tt,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,_t,St,jt[0].width,jt[0].height,et.depth);for(let it=0,Y=jt.length;it<Y;it++)if(bt=jt[it],x.format!==ci)if(ot!==null)if(U){if(rt)if(x.layerUpdates.size>0){let Et=Ip(bt.width,bt.height,x.format,x.type);for(let Zt of x.layerUpdates){let ye=bt.data.subarray(Zt*Et/bt.data.BYTES_PER_ELEMENT,(Zt+1)*Et/bt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,it,0,0,Zt,bt.width,bt.height,1,ot,ye)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,it,0,0,0,bt.width,bt.height,et.depth,ot,bt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,it,St,bt.width,bt.height,et.depth,0,bt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,it,0,0,0,bt.width,bt.height,et.depth,ot,Tt,bt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,it,St,bt.width,bt.height,et.depth,0,ot,Tt,bt.data)}else{U&&dt&&n.texStorage2D(e.TEXTURE_2D,_t,St,jt[0].width,jt[0].height);for(let it=0,Y=jt.length;it<Y;it++)bt=jt[it],x.format!==ci?ot!==null?U?rt&&n.compressedTexSubImage2D(e.TEXTURE_2D,it,0,0,bt.width,bt.height,ot,bt.data):n.compressedTexImage2D(e.TEXTURE_2D,it,St,bt.width,bt.height,0,bt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&n.texSubImage2D(e.TEXTURE_2D,it,0,0,bt.width,bt.height,ot,Tt,bt.data):n.texImage2D(e.TEXTURE_2D,it,St,bt.width,bt.height,0,ot,Tt,bt.data)}else if(x.isDataArrayTexture)if(U){if(dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,_t,St,et.width,et.height,et.depth),rt)if(x.layerUpdates.size>0){let it=Ip(et.width,et.height,x.format,x.type);for(let Y of x.layerUpdates){let Et=et.data.subarray(Y*it/et.data.BYTES_PER_ELEMENT,(Y+1)*it/et.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,et.width,et.height,1,ot,Tt,Et)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ot,Tt,et.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,St,et.width,et.height,et.depth,0,ot,Tt,et.data);else if(x.isData3DTexture)U?(dt&&n.texStorage3D(e.TEXTURE_3D,_t,St,et.width,et.height,et.depth),rt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ot,Tt,et.data)):n.texImage3D(e.TEXTURE_3D,0,St,et.width,et.height,et.depth,0,ot,Tt,et.data);else if(x.isFramebufferTexture){if(dt)if(U)n.texStorage2D(e.TEXTURE_2D,_t,St,et.width,et.height);else{let it=et.width,Y=et.height;for(let Et=0;Et<_t;Et++)n.texImage2D(e.TEXTURE_2D,Et,St,it,Y,0,ot,Tt,null),it>>=1,Y>>=1}}else if(jt.length>0){if(U&&dt){let it=ct(jt[0]);n.texStorage2D(e.TEXTURE_2D,_t,St,it.width,it.height)}for(let it=0,Y=jt.length;it<Y;it++)bt=jt[it],U?rt&&n.texSubImage2D(e.TEXTURE_2D,it,0,0,ot,Tt,bt):n.texImage2D(e.TEXTURE_2D,it,St,ot,Tt,bt);x.generateMipmaps=!1}else if(U){if(dt){let it=ct(et);n.texStorage2D(e.TEXTURE_2D,_t,St,it.width,it.height)}rt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ot,Tt,et)}else n.texImage2D(e.TEXTURE_2D,0,St,ot,Tt,et);g(x)&&m(q),wt.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function lt(T,x,F){if(x.image.length!==6)return;let q=Gt(T,x),Q=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+F);let $=i.get(Q);if(Q.version!==$.__version||q===!0){n.activeTexture(e.TEXTURE0+F);let wt=ce.getPrimaries(ce.workingColorSpace),ut=x.colorSpace===xs?null:ce.getPrimaries(x.colorSpace),Pt=x.colorSpace===xs||wt===ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Rt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,ot=[];for(let Y=0;Y<6;Y++)!Rt&&!et?ot[Y]=v(x.image[Y],!0,s.maxCubemapSize):ot[Y]=et?x.image[Y].image:x.image[Y],ot[Y]=Ht(x,ot[Y]);let Tt=ot[0],St=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),jt=b(x.internalFormat,St,bt,x.colorSpace),U=x.isVideoTexture!==!0,dt=$.__version===void 0||q===!0,rt=Q.dataReady,_t=E(x,Tt);mt(e.TEXTURE_CUBE_MAP,x);let it;if(Rt){U&&dt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,jt,Tt.width,Tt.height);for(let Y=0;Y<6;Y++){it=ot[Y].mipmaps;for(let Et=0;Et<it.length;Et++){let Zt=it[Et];x.format!==ci?St!==null?U?rt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et,0,0,Zt.width,Zt.height,St,Zt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et,jt,Zt.width,Zt.height,0,Zt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et,0,0,Zt.width,Zt.height,St,bt,Zt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et,jt,Zt.width,Zt.height,0,St,bt,Zt.data)}}}else{if(it=x.mipmaps,U&&dt){it.length>0&&_t++;let Y=ct(ot[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,jt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(et){U?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ot[Y].width,ot[Y].height,St,bt,ot[Y].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,jt,ot[Y].width,ot[Y].height,0,St,bt,ot[Y].data);for(let Et=0;Et<it.length;Et++){let ye=it[Et].image[Y].image;U?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et+1,0,0,ye.width,ye.height,St,bt,ye.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et+1,jt,ye.width,ye.height,0,St,bt,ye.data)}}else{U?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,St,bt,ot[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,jt,St,bt,ot[Y]);for(let Et=0;Et<it.length;Et++){let Zt=it[Et];U?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et+1,0,0,St,bt,Zt.image[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Et+1,jt,St,bt,Zt.image[Y])}}}g(x)&&m(e.TEXTURE_CUBE_MAP),$.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ht(T,x,F,q,Q,$){let wt=r.convert(F.format,F.colorSpace),ut=r.convert(F.type),Pt=b(F.internalFormat,wt,ut,F.colorSpace),Rt=i.get(x),et=i.get(F);if(et.__renderTarget=x,!Rt.__hasExternalTextures){let ot=Math.max(1,x.width>>$),Tt=Math.max(1,x.height>>$);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,$,Pt,ot,Tt,x.depth,0,wt,ut,null):n.texImage2D(Q,$,Pt,ot,Tt,0,wt,ut,null)}n.bindFramebuffer(e.FRAMEBUFFER,T),Ft(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,Q,et.__webglTexture,0,R(x)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,Q,et.__webglTexture,$),n.bindFramebuffer(e.FRAMEBUFFER,null)}function kt(T,x,F){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){let q=x.depthTexture,Q=q&&q.isDepthTexture?q.type:null,$=M(x.stencilBuffer,Q),wt=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ft(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(x),$,x.width,x.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(x),$,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,$,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,wt,e.RENDERBUFFER,T)}else{let q=x.textures;for(let Q=0;Q<q.length;Q++){let $=q[Q],wt=r.convert($.format,$.colorSpace),ut=r.convert($.type),Pt=b($.internalFormat,wt,ut,$.colorSpace);Ft(x)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(x),Pt,x.width,x.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(x),Pt,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Pt,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Dt(T,x,F){let q=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(x.depthTexture);if(Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,x.depthTexture.addEventListener("dispose",w)),Q.__webglTexture===void 0){Q.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),mt(e.TEXTURE_CUBE_MAP,x.depthTexture);let Rt=r.convert(x.depthTexture.format),et=r.convert(x.depthTexture.type),ot;x.depthTexture.format===Hi?ot=e.DEPTH_COMPONENT24:x.depthTexture.format===Js&&(ot=e.DEPTH24_STENCIL8);for(let Tt=0;Tt<6;Tt++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ot,x.width,x.height,0,Rt,et,null)}}else V(x.depthTexture,0);let $=Q.__webglTexture,wt=R(x),ut=q?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,Pt=x.depthTexture.format===Js?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===Hi)Ft(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pt,ut,$,0,wt):e.framebufferTexture2D(e.FRAMEBUFFER,Pt,ut,$,0);else if(x.depthTexture.format===Js)Ft(x)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pt,ut,$,0,wt):e.framebufferTexture2D(e.FRAMEBUFFER,Pt,ut,$,0);else throw new Error("Unknown depthTexture format")}function Xt(T){let x=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let q=0;q<6;q++)Dt(x.__webglFramebuffer[q],T,q);else{let q=T.texture.mipmaps;q&&q.length>0?Dt(x.__webglFramebuffer[0],T,0):Dt(x.__webglFramebuffer,T,0)}else if(F){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=e.createRenderbuffer(),kt(x.__webglDepthbuffer[q],T,!1);else{let Q=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,$)}}else{let q=T.texture.mipmaps;if(q&&q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),kt(x.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,$)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(T,x,F){let q=i.get(T);x!==void 0&&ht(q.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Xt(T)}function Jt(T){let x=T.texture,F=i.get(T),q=i.get(x);T.addEventListener("dispose",I);let Q=T.textures,$=T.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=x.version,o.memory.textures++),$){F.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ut]=[];for(let Pt=0;Pt<x.mipmaps.length;Pt++)F.__webglFramebuffer[ut][Pt]=e.createFramebuffer()}else F.__webglFramebuffer[ut]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ut=0;ut<x.mipmaps.length;ut++)F.__webglFramebuffer[ut]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(wt)for(let ut=0,Pt=Q.length;ut<Pt;ut++){let Rt=i.get(Q[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=e.createTexture(),o.memory.textures++)}if(T.samples>0&&Ft(T)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ut=0;ut<Q.length;ut++){let Pt=Q[ut];F.__webglColorRenderbuffer[ut]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[ut]);let Rt=r.convert(Pt.format,Pt.colorSpace),et=r.convert(Pt.type),ot=b(Pt.internalFormat,Rt,et,Pt.colorSpace,T.isXRRenderTarget===!0),Tt=R(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Tt,ot,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,F.__webglColorRenderbuffer[ut])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),kt(F.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),mt(e.TEXTURE_CUBE_MAP,x);for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0)for(let Pt=0;Pt<x.mipmaps.length;Pt++)ht(F.__webglFramebuffer[ut][Pt],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt);else ht(F.__webglFramebuffer[ut],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(x)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(wt){for(let ut=0,Pt=Q.length;ut<Pt;ut++){let Rt=Q[ut],et=i.get(Rt),ot=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ot,et.__webglTexture),mt(ot,Rt),ht(F.__webglFramebuffer,T,Rt,e.COLOR_ATTACHMENT0+ut,ot,0),g(Rt)&&m(ot)}n.unbindTexture()}else{let ut=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ut=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ut,q.__webglTexture),mt(ut,x),x.mipmaps&&x.mipmaps.length>0)for(let Pt=0;Pt<x.mipmaps.length;Pt++)ht(F.__webglFramebuffer[Pt],T,x,e.COLOR_ATTACHMENT0,ut,Pt);else ht(F.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,ut,0);g(x)&&m(ut),n.unbindTexture()}T.depthBuffer&&Xt(T)}function J(T){let x=T.textures;for(let F=0,q=x.length;F<q;F++){let Q=x[F];if(g(Q)){let $=_(T),wt=i.get(Q).__webglTexture;n.bindTexture($,wt),m($),n.unbindTexture()}}}let nt=[],K=[];function pt(T){if(T.samples>0){if(Ft(T)===!1){let x=T.textures,F=T.width,q=T.height,Q=e.COLOR_BUFFER_BIT,$=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=i.get(T),ut=x.length>1;if(ut)for(let Rt=0;Rt<x.length;Rt++)n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Pt=T.texture.mipmaps;Pt&&Pt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Rt=0;Rt<x.length;Rt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),ut){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let et=i.get(x[Rt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,et,0)}e.blitFramebuffer(0,0,F,q,0,0,F,q,Q,e.NEAREST),l===!0&&(nt.length=0,K.length=0,nt.push(e.COLOR_ATTACHMENT0+Rt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(nt.push($),K.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,K)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<x.length;Rt++){n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let et=i.get(x[Rt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.TEXTURE_2D,et,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function R(T){return Math.min(s.maxSamples,T.samples)}function Ft(T){let x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function gt(T){let x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Ht(T,x){let F=T.colorSpace,q=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==wr&&F!==xs&&(ce.getTransfer(F)===ve?(q!==ci||Q!==jn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",F)),x}function ct(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=tt,this.rebindTextures=de,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Ft,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function mA(e,t){function n(i,s=xs){let r,o=ce.getTransfer(s);if(i===jn)return e.UNSIGNED_BYTE;if(i===zh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Vh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===xp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===yp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===vp)return e.BYTE;if(i===_p)return e.SHORT;if(i===Qo)return e.UNSIGNED_SHORT;if(i===kh)return e.INT;if(i===Ti)return e.UNSIGNED_INT;if(i===ai)return e.FLOAT;if(i===li)return e.HALF_FLOAT;if(i===Mp)return e.ALPHA;if(i===bp)return e.RGB;if(i===ci)return e.RGBA;if(i===Hi)return e.DEPTH_COMPONENT;if(i===Js)return e.DEPTH_STENCIL;if(i===Gh)return e.RED;if(i===Hh)return e.RED_INTEGER;if(i===Ir)return e.RG;if(i===Wh)return e.RG_INTEGER;if(i===Xh)return e.RGBA_INTEGER;if(i===Ml||i===bl||i===Sl||i===wl)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qh||i===Yh||i===$h||i===Zh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qh||i===Jh||i===jh||i===Kh||i===tu||i===eu||i===nu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qh||i===Jh)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kh)return r.COMPRESSED_R11_EAC;if(i===tu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===eu)return r.COMPRESSED_RG11_EAC;if(i===nu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===du||i===fu||i===pu||i===mu||i===gu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===iu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===su)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===du)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vu||i===_u||i===xu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vu)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yu||i===Mu||i===bu||i===Su)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var gA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vA=`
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

}`,Wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new sl(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new xe({vertexShader:gA,fragmentShader:vA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ne(new vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xp=class extends fs{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Wp,m={},_=n.getContextAttributes(),b=null,M=null,E=[],w=[],I=new at,y=null,S=new _n;S.viewport=new Le;let D=new _n;D.viewport=new Le;let C=[S,D],N=new Uh,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=E[Z];return lt===void 0&&(lt=new Ho,E[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=E[Z];return lt===void 0&&(lt=new Ho,E[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=E[Z];return lt===void 0&&(lt=new Ho,E[Z]=lt),lt.getHandSpace()};function V(Z){let lt=w.indexOf(Z.inputSource);if(lt===-1)return;let ht=E[lt];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,c||o),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<E.length;Z++){let lt=w[Z];lt!==null&&(w[Z]=null,E[Z].disconnect(lt))}O=null,G=null,g.reset();for(let Z in m)delete m[Z];t.setRenderTarget(b),d=null,u=null,f=null,s=null,M=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await n.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,kt=null,Dt=null;_.depth&&(Dt=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ht=_.stencil?Js:Hi,kt=_.stencil?Jo:Ti);let Xt={colorFormat:n.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new wn(u.textureWidth,u.textureHeight,{format:ci,type:jn,depthTexture:new Ws(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new wn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Z){for(let lt=0;lt<Z.removed.length;lt++){let ht=Z.removed[lt],kt=w.indexOf(ht);kt>=0&&(w[kt]=null,E[kt].disconnect(ht))}for(let lt=0;lt<Z.added.length;lt++){let ht=Z.added[lt],kt=w.indexOf(ht);if(kt===-1){for(let Xt=0;Xt<E.length;Xt++)if(Xt>=w.length){w.push(ht),kt=Xt;break}else if(w[Xt]===null){w[Xt]=ht,kt=Xt;break}if(kt===-1)break}let Dt=E[kt];Dt&&Dt.connect(ht)}}let tt=new P,j=new P;function vt(Z,lt,ht){tt.setFromMatrixPosition(lt.matrixWorld),j.setFromMatrixPosition(ht.matrixWorld);let kt=tt.distanceTo(j),Dt=lt.projectionMatrix.elements,Xt=ht.projectionMatrix.elements,de=Dt[14]/(Dt[10]-1),Jt=Dt[14]/(Dt[10]+1),J=(Dt[9]+1)/Dt[5],nt=(Dt[9]-1)/Dt[5],K=(Dt[8]-1)/Dt[0],pt=(Xt[8]+1)/Xt[0],R=de*K,Ft=de*pt,gt=kt/(-K+pt),Ht=gt*-K;if(lt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ht),Z.translateZ(gt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let ct=de+gt,T=Jt+gt,x=R-Ht,F=Ft+(kt-Ht),q=J*Jt/T*ct,Q=nt*Jt/T*ct;Z.projectionMatrix.makePerspective(x,F,q,Q,ct,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ft(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let lt=Z.near,ht=Z.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),N.near=D.near=S.near=lt,N.far=D.far=S.far=ht,(O!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,G=N.far),N.layers.mask=Z.layers.mask|6,S.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let kt=Z.parent,Dt=N.cameras;ft(N,kt);for(let Xt=0;Xt<Dt.length;Xt++)ft(Dt[Xt],kt);Dt.length===2?vt(N,S,D):N.projectionMatrix.copy(S.projectionMatrix),mt(Z,N,kt)};function mt(Z,lt,ht){ht===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(ht.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return m[Z]};let Gt=null;function re(Z,lt){if(h=lt.getViewerPose(c||o),p=lt,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let kt=!1;ht.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let Jt=0;Jt<ht.length;Jt++){let J=ht[Jt],nt=null;if(d!==null)nt=d.getViewport(J);else{let pt=f.getViewSubImage(u,J);nt=pt.viewport,Jt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let K=C[Jt];K===void 0&&(K=new _n,K.layers.enable(Jt),K.viewport=new Le,C[Jt]=K),K.matrix.fromArray(J.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(J.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(nt.x,nt.y,nt.width,nt.height),Jt===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(K)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Jt=f.getDepthInformation(ht[0]);Jt&&Jt.isValid&&Jt.texture&&g.init(Jt,s.renderState)}if(Dt&&Dt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Jt=0;Jt<ht.length;Jt++){let J=ht[Jt].camera;if(J){let nt=m[J];nt||(nt=new sl,m[J]=nt);let K=f.getCameraImage(J);nt.sourceTexture=K}}}}for(let ht=0;ht<E.length;ht++){let kt=w[ht],Dt=E[ht];kt!==null&&Dt!==void 0&&Dt.update(kt,lt,c||o)}Gt&&Gt(Z,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let oe=new S_;oe.setAnimationLoop(re),this.setAnimationLoop=function(Z){Gt=Z},this.dispose=function(){}}},Ur=new Si,_A=new Ce;function xA(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ep(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,M){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,M=_.envMapRotation;b&&(g.envMap.value=b,Ur.copy(M),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),g.envMapRotation.value.setFromMatrix4(_A.makeRotationFromEuler(Ur)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yA(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let M=b.program;i.uniformBlockBinding(_,M)}function c(_,b){let M=s[_.id];M===void 0&&(p(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));let E=b.program;i.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(u(_),r[_.id]=w)}function h(_){let b=f();_.__bindingPointIndex=b;let M=e.createBuffer(),E=_.__size,w=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,E,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=s[_.id],M=_.uniforms,E=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let w=0,I=M.length;w<I;w++){let y=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,D=y.length;S<D;S++){let C=y[S];if(d(C,w,S,E)===!0){let N=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],G=0;for(let V=0;V<O.length;V++){let z=O[V],B=v(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,N+G,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,G),G+=B.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(_,b,M,E){let w=_.value,I=b+"_"+M;if(E[I]===void 0)return typeof w=="number"||typeof w=="boolean"?E[I]=w:E[I]=w.clone(),!0;{let y=E[I];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return E[I]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function p(_){let b=_.uniforms,M=0,E=16;for(let I=0,y=b.length;I<y;I++){let S=Array.isArray(b[I])?b[I]:[b[I]];for(let D=0,C=S.length;D<C;D++){let N=S[D],O=Array.isArray(N.value)?N.value:[N.value];for(let G=0,V=O.length;G<V;G++){let z=O[G],B=v(z),tt=M%E,j=tt%B.boundary,vt=tt+j;M+=j,vt!==0&&E-vt<B.storage&&(M+=E-vt),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=B.storage}}}let w=M%E;return w>0&&(M+=E-w),_.__size=M,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$t("WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)e.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var MA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function bA(){return Yi===null&&(Yi=new el(MA,16,16,Ir,li),Yi.name="DFG_LUT",Yi.minFilter=dn,Yi.magFilter=dn,Yi.wrapS=Gi,Yi.wrapT=Gi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Ru=class{constructor(t={}){let{canvas:n=Wv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=jn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,g=new Set([Xh,Wh,Hh]),m=new Set([jn,Ti,Qo,Jo,zh,Vh]),_=new Uint32Array(4),b=new Int32Array(4),M=null,E=null,w=[],I=[],y=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,D=!1;this._outputColorSpace=Yn;let C=0,N=0,O=null,G=-1,V=null,z=new Le,B=new Le,tt=null,j=new Qt(0),vt=0,ft=n.width,mt=n.height,Gt=1,re=null,oe=null,Z=new Le(0,0,ft,mt),lt=new Le(0,0,ft,mt),ht=!1,kt=new nl,Dt=!1,Xt=!1,de=new Ce,Jt=new P,J=new Le,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function pt(){return O===null?Gt:1}let R=i;function Ft(A,k){return n.getContext(A,k)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"183"}`),n.addEventListener("webglcontextlost",Et,!1),n.addEventListener("webglcontextrestored",Zt,!1),n.addEventListener("webglcontextcreationerror",ye,!1),R===null){let k="webgl2";if(R=Ft(k,A),R===null)throw Ft(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Yt("WebGLRenderer: "+A.message),A}let gt,Ht,ct,T,x,F,q,Q,$,wt,ut,Pt,Rt,et,ot,Tt,St,bt,jt,U,dt,rt,_t;function it(){gt=new IS(R),gt.init(),dt=new mA(R,gt),Ht=new bS(R,gt,t,dt),ct=new fA(R,gt),Ht.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),T=new DS(R),x=new Kw,F=new pA(R,gt,ct,x,Ht,dt,T),q=new RS(S),Q=new B3(R),rt=new yS(R,Q),$=new PS(R,Q,T,rt),wt=new US(R,$,Q,rt,T),bt=new FS(R,Ht,F),ot=new SS(x),ut=new jw(S,q,gt,Ht,rt,ot),Pt=new xA(S,x),Rt=new eA,et=new aA(gt),St=new xS(S,q,ct,wt,p,l),Tt=new dA(S,wt,Ht),_t=new yA(R,T,Ht,ct),jt=new MS(R,gt,T),U=new LS(R,gt,T),T.programs=ut.programs,S.capabilities=Ht,S.extensions=gt,S.properties=x,S.renderLists=Rt,S.shadowMap=Tt,S.state=ct,S.info=T}it(),v!==jn&&(y=new OS(v,n.width,n.height,s,r));let Y=new Xp(S,R);this.xr=Y,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Gt},this.setPixelRatio=function(A){A!==void 0&&(Gt=A,this.setSize(ft,mt,!1))},this.getSize=function(A){return A.set(ft,mt)},this.setSize=function(A,k,X=!0){if(Y.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=A,mt=k,n.width=Math.floor(A*Gt),n.height=Math.floor(k*Gt),X===!0&&(n.style.width=A+"px",n.style.height=k+"px"),y!==null&&y.setSize(n.width,n.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ft*Gt,mt*Gt).floor()},this.setDrawingBufferSize=function(A,k,X){ft=A,mt=k,Gt=X,n.width=Math.floor(A*X),n.height=Math.floor(k*X),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(v===jn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,k,X,W){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,k,X,W),ct.viewport(z.copy(Z).multiplyScalar(Gt).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,k,X,W){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,k,X,W),ct.scissor(B.copy(lt).multiplyScalar(Gt).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){ct.setScissorTest(ht=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,X=!0){let W=0;if(A){let H=!1;if(O!==null){let yt=O.texture.format;H=g.has(yt)}if(H){let yt=O.texture.type,At=m.has(yt),Mt=St.getClearColor(),It=St.getClearAlpha(),Ot=Mt.r,te=Mt.g,se=Mt.b;At?(_[0]=Ot,_[1]=te,_[2]=se,_[3]=It,R.clearBufferuiv(R.COLOR,0,_)):(b[0]=Ot,b[1]=te,b[2]=se,b[3]=It,R.clearBufferiv(R.COLOR,0,b))}else W|=R.COLOR_BUFFER_BIT}k&&(W|=R.DEPTH_BUFFER_BIT),X&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Et,!1),n.removeEventListener("webglcontextrestored",Zt,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),St.dispose(),Rt.dispose(),et.dispose(),x.dispose(),q.dispose(),wt.dispose(),rt.dispose(),_t.dispose(),ut.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ae),Y.removeEventListener("sessionend",En),ln.stop()};function Et(A){A.preventDefault(),wp("WebGLRenderer: Context Lost."),D=!0}function Zt(){wp("WebGLRenderer: Context Restored."),D=!1;let A=T.autoReset,k=Tt.enabled,X=Tt.autoUpdate,W=Tt.needsUpdate,H=Tt.type;it(),T.autoReset=A,Tt.enabled=k,Tt.autoUpdate=X,Tt.needsUpdate=W,Tt.type=H}function ye(A){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fe(A){let k=A.target;k.removeEventListener("dispose",fe),fi(k)}function fi(A){L(A),x.remove(A)}function L(A){let k=x.get(A).programs;k!==void 0&&(k.forEach(function(X){ut.releaseProgram(X)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,X,W,H,yt){k===null&&(k=nt);let At=H.isMesh&&H.matrixWorld.determinant()<0,Mt=dx(A,k,X,W,H);ct.setMaterial(W,At);let It=X.index,Ot=1;if(W.wireframe===!0){if(It=$.getWireframeAttribute(X),It===void 0)return;Ot=2}let te=X.drawRange,se=X.attributes.position,zt=te.start*Ot,Me=(te.start+te.count)*Ot;yt!==null&&(zt=Math.max(zt,yt.start*Ot),Me=Math.min(Me,(yt.start+yt.count)*Ot)),It!==null?(zt=Math.max(zt,0),Me=Math.min(Me,It.count)):se!=null&&(zt=Math.max(zt,0),Me=Math.min(Me,se.count));let ze=Me-zt;if(ze<0||ze===1/0)return;rt.setup(H,W,Mt,X,It);let Oe,be=jt;if(It!==null&&(Oe=Q.get(It),be=U,be.setIndex(Oe)),H.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*pt()),be.setMode(R.LINES)):be.setMode(R.TRIANGLES);else if(H.isLine){let pn=W.linewidth;pn===void 0&&(pn=1),ct.setLineWidth(pn*pt()),H.isLineSegments?be.setMode(R.LINES):H.isLineLoop?be.setMode(R.LINE_LOOP):be.setMode(R.LINE_STRIP)}else H.isPoints?be.setMode(R.POINTS):H.isSprite&&be.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Za("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let pn=H._multiDrawStarts,Lt=H._multiDrawCounts,Dn=H._multiDrawCount,pe=It?Q.get(It).bytesPerElement:1,pi=x.get(W).currentProgram.getUniforms();for(let Ri=0;Ri<Dn;Ri++)pi.setValue(R,"_gl_DrawID",Ri),be.render(pn[Ri]/pe,Lt[Ri])}else if(H.isInstancedMesh)be.renderInstances(zt,ze,H.count);else if(X.isInstancedBufferGeometry){let pn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,pn);be.renderInstances(zt,ze,Lt)}else be.render(zt,ze)};function st(A,k,X){A.transparent===!0&&A.side===Ln&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Fl(A,k,X),A.side=ds,A.needsUpdate=!0,Fl(A,k,X),A.side=Ln):Fl(A,k,X)}this.compile=function(A,k,X=null){X===null&&(X=A),E=et.get(X),E.init(k),I.push(E),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights();let W=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let yt=H.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){let Mt=yt[At];st(Mt,X,H),W.add(Mt)}else st(yt,X,H),W.add(yt)}),E=I.pop(),W},this.compileAsync=function(A,k,X=null){let W=this.compile(A,k,X);return new Promise(H=>{function yt(){if(W.forEach(function(At){x.get(At).currentProgram.isReady()&&W.delete(At)}),W.size===0){H(A);return}setTimeout(yt,10)}gt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let qt=null;function ae(A){qt&&qt(A)}function Ae(){ln.stop()}function En(){ln.start()}let ln=new S_;ln.setAnimationLoop(ae),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(A){qt=A,Y.setAnimationLoop(A),A===null?ln.stop():ln.start()},Y.addEventListener("sessionstart",Ae),Y.addEventListener("sessionend",En),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;let X=Y.enabled===!0&&Y.isPresenting===!0,W=y!==null&&(O===null||X)&&y.begin(S,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,k,O),E=et.get(A,I.length),E.init(k),I.push(E),de.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),kt.setFromProjectionMatrix(de,bi,k.reversedDepth),Xt=this.localClippingEnabled,Dt=ot.init(this.clippingPlanes,Xt),M=Rt.get(A,w.length),M.init(),w.push(M),Y.enabled===!0&&Y.isPresenting===!0){let At=S.xr.getDepthSensingMesh();At!==null&&Ks(At,k,-1/0,S.sortObjects)}Ks(A,k,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(re,oe),K=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,K&&St.addToRenderList(M,A),this.info.render.frame++,Dt===!0&&ot.beginShadows();let H=E.state.shadowsArray;if(Tt.render(H,A,k),Dt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&y.hasRenderPass())===!1){let At=M.opaque,Mt=M.transmissive;if(E.setupLights(),k.isArrayCamera){let It=k.cameras;if(Mt.length>0)for(let Ot=0,te=It.length;Ot<te;Ot++){let se=It[Ot];vm(At,Mt,A,se)}K&&St.render(A);for(let Ot=0,te=It.length;Ot<te;Ot++){let se=It[Ot];gm(M,A,se,se.viewport)}}else Mt.length>0&&vm(At,Mt,A,k),K&&St.render(A),gm(M,A,k)}O!==null&&N===0&&(F.updateMultisampleRenderTarget(O),F.updateRenderTargetMipmap(O)),W&&y.end(S),A.isScene===!0&&A.onAfterRender(S,A,k),rt.resetDefaultState(),G=-1,V=null,I.pop(),I.length>0?(E=I[I.length-1],Dt===!0&&ot.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?M=w[w.length-1]:M=null};function Ks(A,k,X,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||kt.intersectsSprite(A)){W&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let At=wt.update(A),Mt=A.material;Mt.visible&&M.push(A,At,Mt,X,J.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||kt.intersectsObject(A))){let At=wt.update(A),Mt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),J.copy(At.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Mt)){let It=At.groups;for(let Ot=0,te=It.length;Ot<te;Ot++){let se=It[Ot],zt=Mt[se.materialIndex];zt&&zt.visible&&M.push(A,At,zt,X,J.z,se)}}else Mt.visible&&M.push(A,At,Mt,X,J.z,null)}}let yt=A.children;for(let At=0,Mt=yt.length;At<Mt;At++)Ks(yt[At],k,X,W)}function gm(A,k,X,W){let{opaque:H,transmissive:yt,transparent:At}=A;E.setupLightsView(X),Dt===!0&&ot.setGlobalState(S.clippingPlanes,X),W&&ct.viewport(z.copy(W)),H.length>0&&Dl(H,k,X),yt.length>0&&Dl(yt,k,X),At.length>0&&Dl(At,k,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function vm(A,k,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let zt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new wn(1,1,{generateMipmaps:!0,type:zt?li:jn,minFilter:Qs,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let yt=E.state.transmissionRenderTarget[W.id],At=W.viewport||z;yt.setSize(At.z*S.transmissionResolutionScale,At.w*S.transmissionResolutionScale);let Mt=S.getRenderTarget(),It=S.getActiveCubeFace(),Ot=S.getActiveMipmapLevel();S.setRenderTarget(yt),S.getClearColor(j),vt=S.getClearAlpha(),vt<1&&S.setClearColor(16777215,.5),S.clear(),K&&St.render(X);let te=S.toneMapping;S.toneMapping=Ai;let se=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Dt===!0&&ot.setGlobalState(S.clippingPlanes,W),Dl(A,X,W),F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Me=0,ze=k.length;Me<ze;Me++){let Oe=k[Me],{object:be,geometry:pn,material:Lt,group:Dn}=Oe;if(Lt.side===Ln&&be.layers.test(W.layers)){let pe=Lt.side;Lt.side=fn,Lt.needsUpdate=!0,_m(be,X,W,pn,Lt,Dn),Lt.side=pe,Lt.needsUpdate=!0,zt=!0}}zt===!0&&(F.updateMultisampleRenderTarget(yt),F.updateRenderTargetMipmap(yt))}S.setRenderTarget(Mt,It,Ot),S.setClearColor(j,vt),se!==void 0&&(W.viewport=se),S.toneMapping=te}function Dl(A,k,X){let W=k.isScene===!0?k.overrideMaterial:null;for(let H=0,yt=A.length;H<yt;H++){let At=A[H],{object:Mt,geometry:It,group:Ot}=At,te=At.material;te.allowOverride===!0&&W!==null&&(te=W),Mt.layers.test(X.layers)&&_m(Mt,k,X,It,te,Ot)}}function _m(A,k,X,W,H,yt){A.onBeforeRender(S,k,X,W,H,yt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(S,k,X,W,A,yt),H.transparent===!0&&H.side===Ln&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,S.renderBufferDirect(X,k,W,H,A,yt),H.side=ds,H.needsUpdate=!0,S.renderBufferDirect(X,k,W,H,A,yt),H.side=Ln):S.renderBufferDirect(X,k,W,H,A,yt),A.onAfterRender(S,k,X,W,H,yt)}function Fl(A,k,X){k.isScene!==!0&&(k=nt);let W=x.get(A),H=E.state.lights,yt=E.state.shadowsArray,At=H.state.version,Mt=ut.getParameters(A,H.state,yt,k,X),It=ut.getProgramCacheKey(Mt),Ot=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=q.get(A.envMap||W.environment,te),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",fe),Ot=new Map,W.programs=Ot);let se=Ot.get(It);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===At)return ym(A,Mt),se}else Mt.uniforms=ut.getUniforms(A),A.onBeforeCompile(Mt,S),se=ut.acquireProgram(Mt,It),Ot.set(It,se),W.uniforms=Mt.uniforms;let zt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=ot.uniform),ym(A,Mt),W.needsLights=px(A),W.lightsStateVersion=At,W.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.lightProbe.value=H.state.probe,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=se,W.uniformsList=null,se}function xm(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=ta.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ym(A,k){let X=x.get(A);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function dx(A,k,X,W,H){k.isScene!==!0&&(k=nt),F.resetTextureUnits();let yt=k.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,Mt=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:wr,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=q.get(W.envMap||At,It),te=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),zt=!!X.morphAttributes.position,Me=!!X.morphAttributes.normal,ze=!!X.morphAttributes.color,Oe=Ai;W.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Oe=S.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pn=be!==void 0?be.length:0,Lt=x.get(W),Dn=E.state.lights;if(Dt===!0&&(Xt===!0||A!==V)){let en=A===V&&W.id===G;ot.setState(W,A,en)}let pe=!1;W.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Dn.state.version||Lt.outputColorSpace!==Mt||H.isBatchedMesh&&Lt.batching===!1||!H.isBatchedMesh&&Lt.batching===!0||H.isBatchedMesh&&Lt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Lt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Lt.instancing===!1||!H.isInstancedMesh&&Lt.instancing===!0||H.isSkinnedMesh&&Lt.skinning===!1||!H.isSkinnedMesh&&Lt.skinning===!0||H.isInstancedMesh&&Lt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Lt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Lt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Lt.instancingMorph===!1&&H.morphTexture!==null||Lt.envMap!==Ot||W.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ot.numPlanes||Lt.numIntersection!==ot.numIntersection)||Lt.vertexAlphas!==te||Lt.vertexTangents!==se||Lt.morphTargets!==zt||Lt.morphNormals!==Me||Lt.morphColors!==ze||Lt.toneMapping!==Oe||Lt.morphTargetsCount!==pn)&&(pe=!0):(pe=!0,Lt.__version=W.version);let pi=Lt.currentProgram;pe===!0&&(pi=Fl(W,k,H));let Ri=!1,tr=!1,Gr=!1,we=pi.getUniforms(),cn=Lt.uniforms;if(ct.useProgram(pi.program)&&(Ri=!0,tr=!0,Gr=!0),W.id!==G&&(G=W.id,tr=!0),Ri||V!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),we.setValue(R,"projectionMatrix",A.projectionMatrix),we.setValue(R,"viewMatrix",A.matrixWorldInverse);let Ts=we.map.cameraPosition;Ts!==void 0&&Ts.setValue(R,Jt.setFromMatrixPosition(A.matrixWorld)),Ht.logarithmicDepthBuffer&&we.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&we.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,tr=!0,Gr=!0)}if(Lt.needsLights&&(Dn.state.directionalShadowMap.length>0&&we.setValue(R,"directionalShadowMap",Dn.state.directionalShadowMap,F),Dn.state.spotShadowMap.length>0&&we.setValue(R,"spotShadowMap",Dn.state.spotShadowMap,F),Dn.state.pointShadowMap.length>0&&we.setValue(R,"pointShadowMap",Dn.state.pointShadowMap,F)),H.isSkinnedMesh){we.setOptional(R,H,"bindMatrix"),we.setOptional(R,H,"bindMatrixInverse");let en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),we.setValue(R,"boneTexture",en.boneTexture,F))}H.isBatchedMesh&&(we.setOptional(R,H,"batchingTexture"),we.setValue(R,"batchingTexture",H._matricesTexture,F),we.setOptional(R,H,"batchingIdTexture"),we.setValue(R,"batchingIdTexture",H._indirectTexture,F),we.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&we.setValue(R,"batchingColorTexture",H._colorsTexture,F));let As=X.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&bt.update(H,X,pi),(tr||Lt.receiveShadow!==H.receiveShadow)&&(Lt.receiveShadow=H.receiveShadow,we.setValue(R,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=bA()),tr&&(we.setValue(R,"toneMappingExposure",S.toneMappingExposure),Lt.needsLights&&fx(cn,Gr),yt&&W.fog===!0&&Pt.refreshFogUniforms(cn,yt),Pt.refreshMaterialUniforms(cn,W,Gt,mt,E.state.transmissionRenderTarget[A.id]),ta.upload(R,xm(Lt),cn,F)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ta.upload(R,xm(Lt),cn,F),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&we.setValue(R,"center",H.center),we.setValue(R,"modelViewMatrix",H.modelViewMatrix),we.setValue(R,"normalMatrix",H.normalMatrix),we.setValue(R,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let en=W.uniformsGroups;for(let Ts=0,Hr=en.length;Ts<Hr;Ts++){let Mm=en[Ts];_t.update(Mm,pi),_t.bind(Mm,pi)}}return pi}function fx(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function px(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,k,X){let W=x.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),x.get(A.texture).__webglTexture=k,x.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let X=x.get(A);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let mx=R.createFramebuffer();this.setRenderTarget=function(A,k=0,X=0){O=A,C=k,N=X;let W=null,H=!1,yt=!1;if(A){let Mt=x.get(A);if(Mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(R.FRAMEBUFFER,Mt.__webglFramebuffer),z.copy(A.viewport),B.copy(A.scissor),tt=A.scissorTest,ct.viewport(z),ct.scissor(B),ct.setScissorTest(tt),G=-1;return}else if(Mt.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(Mt.__hasExternalTextures)F.rebindTextures(A,x.get(A.texture).__webglTexture,x.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let te=A.depthTexture;if(Mt.__boundDepthTexture!==te){if(te!==null&&x.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let It=A.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(yt=!0);let Ot=x.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?W=Ot[k][X]:W=Ot[k],H=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?W=x.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[X]:W=Ot,z.copy(A.viewport),B.copy(A.scissor),tt=A.scissorTest}else z.copy(Z).multiplyScalar(Gt).floor(),B.copy(lt).multiplyScalar(Gt).floor(),tt=ht;if(X!==0&&(W=mx),ct.bindFramebuffer(R.FRAMEBUFFER,W)&&ct.drawBuffers(A,W),ct.viewport(z),ct.scissor(B),ct.setScissorTest(tt),H){let Mt=x.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,X)}else if(yt){let Mt=k;for(let It=0;It<A.textures.length;It++){let Ot=x.get(A.textures[It]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+It,Ot.__webglTexture,X,Mt)}}else if(A!==null&&X!==0){let Mt=x.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Mt.__webglTexture,X)}G=-1},this.readRenderTargetPixels=function(A,k,X,W,H,yt,At,Mt=0){if(!(A&&A.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=x.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){ct.bindFramebuffer(R.FRAMEBUFFER,It);try{let Ot=A.textures[Mt],te=Ot.format,se=Ot.type;if(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Mt),!Ht.textureFormatReadable(te)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(se)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&X>=0&&X<=A.height-H&&R.readPixels(k,X,W,H,dt.convert(te),dt.convert(se),yt)}finally{let Ot=O!==null?x.get(O).__webglFramebuffer:null;ct.bindFramebuffer(R.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,k,X,W,H,yt,At,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=x.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(k>=0&&k<=A.width-W&&X>=0&&X<=A.height-H){ct.bindFramebuffer(R.FRAMEBUFFER,It);let Ot=A.textures[Mt],te=Ot.format,se=Ot.type;if(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Mt),!Ht.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,zt),R.bufferData(R.PIXEL_PACK_BUFFER,yt.byteLength,R.STREAM_READ),R.readPixels(k,X,W,H,dt.convert(te),dt.convert(se),0);let Me=O!==null?x.get(O).__webglFramebuffer:null;ct.bindFramebuffer(R.FRAMEBUFFER,Me);let ze=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await qv(R,ze,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,zt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,yt),R.deleteBuffer(zt),R.deleteSync(ze),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,X=0){let W=Math.pow(2,-X),H=Math.floor(A.image.width*W),yt=Math.floor(A.image.height*W),At=k!==null?k.x:0,Mt=k!==null?k.y:0;F.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,At,Mt,H,yt),ct.unbindTexture()};let gx=R.createFramebuffer(),vx=R.createFramebuffer();this.copyTextureToTexture=function(A,k,X=null,W=null,H=0,yt=0){let At,Mt,It,Ot,te,se,zt,Me,ze,Oe=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(X!==null)At=X.max.x-X.min.x,Mt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,te=X.min.y,se=X.isBox3?X.min.z:0;else{let cn=Math.pow(2,-H);At=Math.floor(Oe.width*cn),Mt=Math.floor(Oe.height*cn),A.isDataArrayTexture?It=Oe.depth:A.isData3DTexture?It=Math.floor(Oe.depth*cn):It=1,Ot=0,te=0,se=0}W!==null?(zt=W.x,Me=W.y,ze=W.z):(zt=0,Me=0,ze=0);let be=dt.convert(k.format),pn=dt.convert(k.type),Lt;k.isData3DTexture?(F.setTexture3D(k,0),Lt=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(F.setTexture2DArray(k,0),Lt=R.TEXTURE_2D_ARRAY):(F.setTexture2D(k,0),Lt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let Dn=R.getParameter(R.UNPACK_ROW_LENGTH),pe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pi=R.getParameter(R.UNPACK_SKIP_PIXELS),Ri=R.getParameter(R.UNPACK_SKIP_ROWS),tr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Oe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Oe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ot),R.pixelStorei(R.UNPACK_SKIP_ROWS,te),R.pixelStorei(R.UNPACK_SKIP_IMAGES,se);let Gr=A.isDataArrayTexture||A.isData3DTexture,we=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let cn=x.get(A),As=x.get(k),en=x.get(cn.__renderTarget),Ts=x.get(As.__renderTarget);ct.bindFramebuffer(R.READ_FRAMEBUFFER,en.__webglFramebuffer),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ts.__webglFramebuffer);for(let Hr=0;Hr<It;Hr++)Gr&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,x.get(A).__webglTexture,H,se+Hr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,x.get(k).__webglTexture,yt,ze+Hr)),R.blitFramebuffer(Ot,te,At,Mt,zt,Me,At,Mt,R.DEPTH_BUFFER_BIT,R.NEAREST);ct.bindFramebuffer(R.READ_FRAMEBUFFER,null),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||x.has(A)){let cn=x.get(A),As=x.get(k);ct.bindFramebuffer(R.READ_FRAMEBUFFER,gx),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,vx);for(let en=0;en<It;en++)Gr?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,cn.__webglTexture,H,se+en):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,cn.__webglTexture,H),we?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,As.__webglTexture,yt,ze+en):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,As.__webglTexture,yt),H!==0?R.blitFramebuffer(Ot,te,At,Mt,zt,Me,At,Mt,R.COLOR_BUFFER_BIT,R.NEAREST):we?R.copyTexSubImage3D(Lt,yt,zt,Me,ze+en,Ot,te,At,Mt):R.copyTexSubImage2D(Lt,yt,zt,Me,Ot,te,At,Mt);ct.bindFramebuffer(R.READ_FRAMEBUFFER,null),ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else we?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Lt,yt,zt,Me,ze,At,Mt,It,be,pn,Oe.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(Lt,yt,zt,Me,ze,At,Mt,It,be,Oe.data):R.texSubImage3D(Lt,yt,zt,Me,ze,At,Mt,It,be,pn,Oe):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,yt,zt,Me,At,Mt,be,pn,Oe.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,yt,zt,Me,Oe.width,Oe.height,be,Oe.data):R.texSubImage2D(R.TEXTURE_2D,yt,zt,Me,At,Mt,be,pn,Oe);R.pixelStorei(R.UNPACK_ROW_LENGTH,Dn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ri),R.pixelStorei(R.UNPACK_SKIP_IMAGES,tr),yt===0&&k.generateMipmaps&&R.generateMipmap(Lt),ct.unbindTexture()},this.initRenderTarget=function(A){x.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){C=0,N=0,O=null,ct.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}};function Lu(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},o={},a=e[0].morphTargetsRelative,l=new he,c=0;for(let h=0;h<e.length;++h){let f=e[h],u=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(n)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(n){let h=0,f=[];for(let u=0;u<e.length;++u){let d=e[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=C_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=C_(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function C_(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let o=new t(r),a=new Kt(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let f=l/n;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<n;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*n}return s!==void 0&&(a.gpuType=s),a}function Or(e,t,n=new Float32Array(e.length)){let i=new he;i.setAttribute("position",new Kt(n,3).setUsage(ys)),i.setAttribute("style",new Kt(e,3)),i.setAttribute("hue",new Kt(t,3)),i.setAttribute("visibility",new Kt(new Float32Array(e.length/3).fill(1),1).setUsage(ys));let s=new xe({transparent:!0,depthWrite:!1,depthTest:!0,blending:Tn,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new P(1,1,1)},uFloor:{value:.18}},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor;
      varying float vLight;
      varying vec3 vHue;
      void main() {
        float c = cos(uSpin), s = sin(uSpin);
        vec3 p = position;
        p.xz = mat2(c, s, -s, c) * p.xz;
        vec4 eye = modelViewMatrix * vec4(p, 1.);
        float wave = .5 + .5 * sin(uTime * style.z + style.x);
        float pulse = pow(wave, 3.4);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = uDpr * style.y * (.58 + .44 * pulse) * clamp(15.5 / -eye.z, .57, 1.42);
        vLight = (uFloor + (1. - uFloor) * pulse) * visibility * uAlpha;
        vHue = hue;
      }`,fragmentShader:`
      varying float vLight;
      varying vec3 vHue;
      uniform vec3 uTint;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        // Thin four-point star: two long tapered beams, a hot core and a faint halo.
        float beam = exp(-abs(p.x) * 16. - abs(p.y) * 3.1) + exp(-abs(p.y) * 16. - abs(p.x) * 3.1);
        float diagonal = exp(-abs(p.x + p.y) * 22. - abs(p.x - p.y) * 7.) + exp(-abs(p.x - p.y) * 22. - abs(p.x + p.y) * 7.);
        float halo = exp(-r * r * 14.) * .22;
        float core = exp(-r * r * 70.);
        vec3 color = mix(vHue * uTint, vec3(1., .975, .92), min(1., core * 1.2));
        gl_FragColor = vec4(color * 1.25, (core + halo + beam * .85 + diagonal * .16) * vLight * (1. - smoothstep(.7, 1., r)));
      }`}),r=new An(i,s);return r.frustumCulled=!1,r.renderOrder=2,r}function SA(e){let t=e/8,n=2.56*(1-e/9)**1.04+.12;return{attach:-2.12+5.16*t**.96,reach:n,droop:.34+.14*n,branches:15-e}}function Du(e,t,n){let{attach:i,reach:s,droop:r}=SA(e),o=Math.max(0,(t-.78)/.22),a=s*t*(1+.05*o*o),l=i+s*.13*t-(r+s*.13)*t**2.4;return[Math.cos(n)*a,l,Math.sin(n)*a]}var Fu=`
  const float TIERS = 9.;
  vec3 tierShape(float i) {
    float t = i / (TIERS - 1.);
    float reach = 2.56 * pow(1. - i / TIERS, 1.04) + .12;
    return vec3(-2.12 + 5.16 * pow(t, .96), reach, .34 + .14 * reach);
  }
  // Returns radius and height of point u along a bough of tier i.
  vec2 bough(float i, float u) {
    vec3 s = tierShape(i);
    float curl = max(0., (u - .78) / .22);
    return vec2(s.y * u * (1. + .05 * curl * curl), s.x + s.y * .13 * u - (s.z + s.y * .13) * pow(u, 2.4));
  }`;var R_="iceCrystal",qp={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function Uu(e,{phone:t=!1,core:n=null,rim:i="#cfe6ff"}={}){let s={...e.glass};t&&Object.assign(s,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:.34});let r=new pl({...s,flatShading:!0,depthWrite:!1}),o=new Qt(i),a=new Qt(e.spark.color).multiplyScalar(n?e.spark.intensity:0);return r.onBeforeCompile=l=>{l.uniforms.uRim={value:o},l.uniforms.uCore={value:a},l.uniforms.uCoreY={value:n??0},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uCoreY;
varying vec4 vCore;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCore = vec4((modelViewMatrix * instanceMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(instanceMatrix[0].xyz));
        #else
          vCore = vec4((modelViewMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(modelMatrix[0].xyz));
        #endif`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim, uCore;
varying vec4 vCore;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 eyeDir = normalize(vViewPosition);
        // Flat-shaded normals from derivatives can face away; orient them toward the eye.
        vec3 surface = dot(normal, eyeDir) < 0. ? -normal : normal;
        float facing = saturate(dot(surface, eyeDir));
        float fresnel = pow(1. - facing, 3.2);
        totalEmissiveRadiance += uRim * (fresnel * .85 + pow(1. - facing, 9.) * 1.6);
        // Bend the view ray into the glass and measure how close it passes the spark core.
        vec3 ray = refract(-eyeDir, surface, .62);
        vec3 toCore = vCore.xyz + vViewPosition;
        float along = max(0., dot(toCore, ray));
        float miss = length(toCore - ray * along) / max(.001, vCore.w);
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),l.fragmentShader=l.fragmentShader.replace("#include <transmission_fragment>",ne.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},r.customProgramCacheKey=()=>`crystal-${t}-${!!n}`,r}var $p=Math.PI*2,{lerp:Cl,smoothstep:Yp}=Lr,Nu=.224,wA=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],Br=[7,6,6,5,5,4,3,2,1].flatMap((e,t)=>Array.from({length:e},(n,i)=>{let s=(i+.5+.3*Math.sin(t*2.1+i))*$p/e+t*1.31+.4,[r,o,a]=Du(t,.8+.08*(i%2),s),l=(.56+.07*((i+t*2)%4))*(1-t*.035);return{height:(o+3.4)/6.6,angle:s,size:l,radius:Math.hypot(r,a)+.02,y:o,kind:(i+t)%4,color:(i+t*2)%3}}));function I_(e,t,n){for(let i=0;i<10;i++){let s=(i%2?.056:.113)*t,r=i*$p/10*(n?-1:1)+Math.PI/2;i===0?e.moveTo(Math.cos(r)*s,Math.sin(r)*s):e.lineTo(Math.cos(r)*s,Math.sin(r)*s)}return e.closePath(),e}function P_(e=!1){let t=I_(new qo,e?1.12:.92);return e&&t.holes.push(I_(new Ar,.86,!0)),new dl(t,{depth:e?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:e?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function AA(){let e=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Er(e.map(([t,n])=>new at(t,n)),20)}function TA(e){let t=new Xs(.024,.028,.027,9).translate(0,.106,0),n=new Xs(.0038,.0038,Nu-.113,5).translate(0,(Nu+.113)/2,0),i=new $o(.02,.0036,5,12).translate(0,.136,0),s=[t,n,i];e===2&&s.push(P_(!0)),e===3&&s.push(new $o(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new wi(.023,10,7).translate(0,-.093,0));let r=s.map(a=>a.index?a.toNonIndexed():a),o=Lu(r);for(let a of new Set([...s,...r]))a.dispose();return o}var Ou=class extends $n{constructor(t,n=!1){super(),this.pose=new an,this.anchors=new Float32Array(Br.length*3),this.flares=Or(Float32Array.from(Br.flatMap(({size:a},l)=>[l*1.873,62*a+18,.9+l%9*.17])),Float32Array.from(Br.flatMap(({color:a})=>wA[a])));let i=new _s({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),s=Uu({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:n}),r=new _s({...t.ribbon,color:t.ornament.rim,side:Ln}),o=[new fl(.106,1),new wi(.098,18,14),P_(),AA()];this.batches=o.map((a,l)=>{let c=Br.flatMap((u,d)=>u.kind===l?[d]:[]),h=new Hs(a,l===1?i:s,c.length),f=new Hs(TA(l),r,c.length);return h.frustumCulled=!1,f.frustumCulled=!1,h.instanceMatrix.setUsage(ys),f.instanceMatrix.setUsage(ys),l!==1&&c.forEach((u,d)=>h.setColorAt(d,new Qt(t.ornament.crystal[Br[u].color]))),this.add(h,f),{indices:c,mesh:h,trim:f}}),this.flares.material.depthTest=!1,this.flares.material.uniforms.uFloor.value=.42,this.add(this.flares)}update(t,n,i,s,r){let o=Yp(s.z,.012,.988),a=Yp(s.x,.012,.988);if(this.visible=r>.11&&a>0||o>0,!this.visible)return;this.flares.material.uniforms.uTime.value=t,this.flares.material.uniforms.uAlpha.value=1;let l=this.flares.geometry.attributes.position,c=this.flares.geometry.attributes.visibility,{spin:h,sin:f,cos:u,radiusX:d,radiusZ:p}=i;for(let{indices:v,mesh:g,trim:m}of this.batches)v.forEach((_,b)=>{let{angle:M,radius:E,y:w,height:I,size:y}=Br[_],S=M+n,D=h+_*$p/Br.length+.75,C=_%2?.88:1.02,N=Math.sin(D)*d*C,O=Math.cos(D)*p*C,G=.36+Math.sin(_*2.4)*1.25+Math.sin(t*.76+_)*.12,V=Math.sin(t*(1.17+_%5*.11)+_*1.873)*Cl(.17,.38,o),z=Math.max(Yp(r,I+.075,I+.2)*a,o),B=y*z;this.pose.position.set(Cl(Math.cos(S)*E,N*u+O*f,o),Cl(w,G,o)+Math.sin(Math.PI*o)*.28,Cl(Math.sin(S)*E,O*u-N*f,o)),this.pose.position.toArray(this.anchors,_*3);let tt=-S+.42+o*t*.24,j=Math.sin(V)*Nu*B;this.pose.position.x+=Math.cos(tt)*j,this.pose.position.y-=Math.cos(V)*Nu*B,this.pose.position.z-=Math.sin(tt)*j,this.pose.rotation.set(0,tt,V,"YXZ"),this.pose.scale.setScalar(B),this.pose.updateMatrix(),g.setMatrixAt(b,this.pose.matrix),m.setMatrixAt(b,this.pose.matrix),l.setXYZ(_,this.pose.position.x+f*.125*B,this.pose.position.y+.013,this.pose.position.z+u*.125*B),c.setX(_,z*Cl(1,.59+.41*(1+Math.cos(D))/2,o))}),g.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0;l.needsUpdate=c.needsUpdate=!0}};var D_=1e6,kr=1e3,EA=new vs(2,2),Zp=new Cr,CA=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,L_=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${Fu}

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
  float firLevel(uint id) { return min(TIERS - 1., floor(TIERS * (1. - pow(random(id + 11u), .6)))); }
  uint firBranch(uint id) {
    float level = firLevel(id);
    return uint(level * 37. + floor(random(id + 23u) * (15. - level)));
  }
  // Every bough is a feathery frond: a curved spine with needle sprays on both sides that taper to the tip.
  // Each spray has its own place, length and angle, so no regular pattern repeats from bough to bough.
  // Returns (position along the bough, distance out along the spray, side, spray variation).
  vec4 firFrond(uint id) {
    float stem = pow(random(id + 53101u), .7);
    if (random(id + 61u) < .1) return vec4(stem, 0., 1., .5);
    float k = floor(stem * 18.);
    uint spray = firBranch(id) * 31u + uint(k);
    float variation = random(spray + 5u);
    stem = clamp((k + .5) / 18. + (random(spray + 9u) - .5) * .045 + (random(id + 73u) - .5) * .02, 0., 1.);
    float t = pow(random(id + 71u), .8);
    float side = random(id + 67u) < .5 ? -1. : 1.;
    // Sprays shorten towards the tip so every bough tapers.
    float sprayLength = (.1 + .2 * variation) * (1.15 - .55 * stem);
    return vec4(min(1.04, stem + t * sprayLength), t, side, variation);
  }
  // Brightness comes from the needle tips and the spine ends, with a soft random falloff into the interior.
  float firEdge(uint id, vec3 noise) {
    if (noise.x > .72) return 0.;
    vec4 f = firFrond(id);
    float tip = pow(f.y, 4.) * smoothstep(.2, .85, f.x);
    float end = smoothstep(.9, 1.04, f.x) * .75;
    return max(tip, end) * (.45 + .55 * random(id + 991u));
  }
  vec4 target(uint id, vec3 noise) {
    float kind = noise.x;
    float lane = float(id % 5u);
    float level = firLevel(id);
    float count = 15. - level;
    uint branch = firBranch(id);
    float limb = float(branch) - level * 37.;
    float jitter = random(branch + 400u) * .45;
    // Each bough has its own reach, droop and spread, so tier edges break into drooping tips.
    float reach = .80 + .32 * random(branch + 900u);
    float sag = .68 + .16 * random(branch + 1300u);
    float fan = .38 + .22 * random(branch + 1700u);
    float angle = (limb + jitter) / count * TAU + level * 1.31;
    float y, r, contrast;
    vec3 whorl = tierShape(level);
    if (kind <= .72) {
      vec4 f = firFrond(id);
      float u = f.x;
      vec2 p = bough(level, u);
      // The spine curves sideways a little; sprays fan out at their own angle.
      float curve = (random(branch + 2100u) - .5) * .5;
      angle += f.z * f.y * TAU / count * fan * (.6 + .8 * f.w) * pow(u, .6) + curve * u * u;
      r = p.x * reach * (1. + (random(id + 79u) - .5) * .04);
      y = whorl.x + (p.y - whorl.x) * sag - f.y * f.y * (.08 + .1 * f.w) * whorl.y + (random(id + 8443u) - .5) * .025;
      y = max(y, -3.36 + random(id + 8449u) * .06);
      contrast = 1.15 + 1.2 * pow(firEdge(id, noise), 1.3);
    } else {
      // A thin glittering layer just under each tier's fronds gives the surface body; below it stays dark,
      // so every tier casts a shadow band over the one beneath.
      float u = pow(random(id + 53101u), .6);
      vec2 p = bough(level, u);
      angle += (random(id + 67u) - .5) * TAU / count;
      r = p.x * reach * (.92 + .08 * random(id + 79u));
      y = whorl.x + (p.y - whorl.x) * sag - random(id + 8443u) * .09 * whorl.y;
      y = max(y, -3.36 + random(id + 8449u) * .06);
      contrast = .5 + .25 * u;
    }
    float h = clamp((y + 3.4) / 6.6, 0., 1.);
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
    float orbit = (.8 + 7.2 * spread) * blast * mix(1., uWide, smoothstep(.3, 1., spread));
    float height = (random(id + 13221u) - .5) * 11. * (1.08 - .38 * spread * spread);
    vec3 cloud = vec3(cos(swirl) * orbit, height * (1. + (blast - 1.) * .6), sin(swirl) * orbit);
    cloud += vec3(sin(uTime*.56 + a*11.), cos(uTime*.72 + a*3.), sin(uTime*.62 + a*4.)) * .17;
    return vec4(tree * uWeights.x + heart * uWeights.y + cloud * uWeights.z,
      mix(1., appeared * contrast, uWeights.x));
  }`;function Qp(e,t,n=!1){let i=new Xi,s=new xe({glslVersion:jo,uniforms:t,vertexShader:CA,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:n?Tn:oi,transparent:n}),r=new Ne(EA,s);return r.frustumCulled=!1,i.add(r),i}function Jp(e,t,n){return new wn(e,t,{depthBuffer:!1,...n})}var Bu=class{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new P(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new P(.69,.11,.34)},uHigh:{value:new P(1,.73,.4)},uPositions:{value:null}};let n=t.getContext();this.gpu=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>Jp(kr,kr,{type:li,minFilter:We,magFilter:We})),t.setRenderTarget(this.buffers[0]),this.gpu=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(s=>s.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=Qp(`${L_}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${kr} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Xi,this.glowScene.add(this.glow),this.glowBuffer=Jp(1,1),this.blurBuffer=Jp(1,1);let i=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new at}},this.spread=Qp(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new at}},this.composite=Qp(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength * 1.55 / (1. + .30 * strength))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(t){let n=new vl;n.setAttribute("position",new Kt(new Float32Array(3),3)),n.instanceCount=0;let i={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},s=new xe({uniforms:i,glslVersion:jo,transparent:!0,blending:Tn,depthTest:!t,depthWrite:!1,vertexShader:`${L_}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr, uRim, uScreen;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          bool sparse = (id & 7u) != 0u;
          if (sparse && uWeights.z > .995) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec3 noise = noiseFor(id);
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${kr}, index / ${kr}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          float edge = firEdge(id, noise) * uWeights.x;
          // Phones (uRim < 1) and sparse fields draw fewer, larger points; damp the rims there so they never fuse into white blobs.
          // Smaller budgets draw fewer, larger points, so the rims are damped there too.
          float calm = uRim * clamp(.4 + .6 * sqrt(uCount / 600000.), .4, 1.) / max(1., density * density);
          bool rim = uWeights.x > .5 ? edge > .3 : noise.x < .37;
          bool jewel = random(id + 777u) < .012;
          float sparkling = pow(.54 + .46 * sin(uTime * (1.8 + noise.z * 4.) + noise.x * 91.), 4.);
          float size = jewel ? (2.2 + 2.6 * sparkling) : 1.25 + (.7 * edge + (rim ? .3 : 0.)) * calm + noise.z * .6;
          float opacity = (jewel ? 1. : .62 + .38 * edge) * (.68 + .55 * sparkling);
          if (uGlow) {
            size = (jewel ? 28. : 7. + 9. * edge * calm) * uGlowDpr;
            opacity = (jewel ? .4 : .1 + .26 * edge * calm) * mix(max(.19, density), clamp(density * density * 5., .1, 1.), uWeights.x);
          } else {
            size *= uDpr * max(.61, density);
            // A smaller render packs the same points into fewer pixels; dim them so the colour holds.
            float packed = clamp(pow(uScreen / 1000., 2.), .45, 1.);
            opacity *= mix(max(.38, density), clamp(density * density * 8., .1, 1.4) * packed, uWeights.x);
          }
          // Give the orbit room to read against a softer field of scattered light.
          float burst = uWeights.z;
          if (sparse) opacity *= 1. - burst;
          else {
            size *= 1. + burst * (uGlow ? .85 : 1.85);
            opacity *= 1. + burst * .65;
          }
          gl_PointSize = max(1., size * clamp(15. / -eye.z, .6, 1.8));
          vec3 color = mix(uLow, uHigh, clamp(noise.y * .38 + noise.z * .25 + (rim ? .38 : .04), 0., 1.));
          // Three stops: a deep core, the mid colour on the boughs and a near-white rim on every drooping tip,
          // with the rims about twice as bright as the core.
          vec3 rimColor = mix(uHigh, vec3(1., .97, .97), .6);
          vec3 fir = mix(uLow, uHigh, clamp(.15 + .9 * edge + .3 * noise.z, 0., 1.));
          fir = mix(fir, rimColor, smoothstep(.55, .95, edge));
          fir *= 1. + 1.8 * edge * calm;
          // Additive stacking washes colour out, so lift saturation; the bloom carries the pure palette.
          fir = max(vec3(0.), mix(vec3(dot(fir, vec3(.3333))), fir, 1.7));
          // Warm palettes (rose, gold) lean towards rose-gold like the design; cool ones stay as set.
          float warm = clamp((uLow.r - uLow.b) * 3., 0., 1.);
          fir *= mix(vec3(1.), vec3(1.07, .95, .86), warm);
          if (uGlow) fir = mix(uLow, uHigh, .35 + .4 * edge) * 1.3 * mix(vec3(1.), vec3(1.1, .9, .8), warm);
          color = mix(color, fir, uWeights.x);
          if (jewel) color = mix(color, vec3(1., .93, .78), .64);
          else if (!uGlow) opacity *= 1. + uWeights.x * .13;
          light = vec4(color, opacity * p.w);
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),r=new An(n,s);return r.frustumCulled=!1,r}resize(t,n,i,s){this.uniforms.uDpr.value=i,this.uniforms.uScreen.value=n*i,this.glow.material.uniforms.uGlowDpr.value=s*i,this.glowBuffer.setSize(Math.ceil(t*i*s),Math.ceil(n*i*s)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,n,i,s,r){let o=this.renderer;if(this.gpu){let a=this.buffers[this.index];a.scissor.set(0,0,kr,Math.ceil(i/kr)),a.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(a),o.render(this.simulation,Zp),this.uniforms.uPositions.value=a.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(s),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,n),o.setRenderTarget(this.blurBuffer),o.render(this.spread,Zp),o.setRenderTarget(null),o.render(t,n),o.autoClear=!1,o.render(this.composite,Zp),o.autoClear=!0}};var Rl=new P;function hi(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Rl.copy(t),Rl[i]=0,Rl.normalize();let c=.5*o/(o+a),h=1-Rl.angleTo(e)/l;return Math.sign(Rl[n])===1?h*c:a/(o+a)+c+c*(1-h)}var ku=class e extends Zn{constructor(t=1,n=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,n/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new P,g=.5/o;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[_+0]=hi(v,c,"z","y",r,i),d[_+1]=1-hi(v,c,"y","z",r,n);break;case 1:v.set(-1,0,0),d[_+0]=1-hi(v,c,"z","y",r,i),d[_+1]=1-hi(v,c,"y","z",r,n);break;case 2:v.set(0,1,0),d[_+0]=1-hi(v,c,"x","z",r,t),d[_+1]=hi(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[_+0]=1-hi(v,c,"x","z",r,t),d[_+1]=1-hi(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[_+0]=1-hi(v,c,"x","y",r,t),d[_+1]=1-hi(v,c,"y","x",r,n);break;case 5:v.set(0,0,-1),d[_+0]=hi(v,c,"x","y",r,t),d[_+1]=1-hi(v,c,"y","x",r,n);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};var RA=Math.PI*2,{lerp:jp,smoothstep:F_}=Lr,Kp=[[.82,.66,.78,!1],[.62,.92,.62,!1],[.84,.48,.84,!0]],Ei=[{style:0,angle:.3,radius:3.08,scale:.66,turn:.53},{style:2,angle:1.36,radius:3.62,scale:.72,turn:1.04},{style:1,angle:2.46,radius:3.12,scale:.63,turn:-.31},{style:0,angle:3.48,radius:3.58,scale:.7,turn:.91},{style:1,angle:4.56,radius:3.1,scale:.69,turn:-.38},{style:2,angle:5.52,radius:3.56,scale:.65,turn:1.12}];function U_(e,t){return new Er([[0,0],[e-.039,0],[e-.013,.01],[e,.036],[e,t-.031],[e-.009,t-.011],[e-.027,t],[0,t]].map(([n,i])=>new at(n,i)),28)}function N_(e,t,n){let i=[],s=[],r=[];for(let a=0;a<=e;a++){let l=a/e,[c,h,f,u]=t(l);for(let d of[-1,1]){let p=n(l)*d;i.push(c,h+Math.sin(u)*p,f+Math.cos(u)*p),s.push(d*.5+.5,l)}if(a){let d=(a-1)*2;r.push(d,d+1,d+2,d+2,d+1,d+3)}}let o=new he;return o.setAttribute("position",new Kt(new Float32Array(i),3)),o.setAttribute("uv",new Kt(new Float32Array(s),2)),o.setIndex(r),o.computeVertexNormals(),o}function tm(e){let t=Lu(e.map(n=>n.index?n.toNonIndexed():n));for(let n of e)n.dispose();return t}function IA([e,t,n,i]){let r=Math.min(e,n)*.132,o=(c,h,f,u)=>new ku(c,h,f,2,u),a=i?[U_(e/2,t-.083),U_(e/2+.025,.083).translate(0,t-.083,0)]:[o(e,t-.083,n,.064).translate(0,(t-.083)/2,0),o(e+.048,.083,n+.048,.028).translate(0,t-.083/2,0)],l=[new Zn(e+.037,.009,r).translate(0,t+.01,0),new Zn(r,.009,n+.037).translate(0,t+.014,0),o(r*1.03,.079,r*.84,.028).translate(0,t+.052,0)];for(let c of[-1,1]){l.push(new Zn(.01,t-.024,r).translate(c*(e/2+.006),t*.5,0)),l.push(new Zn(r,t-.028,.01).translate(0,t*.5,c*(n/2+.006)));let h=e*(c===1?.39:.34);l.push(N_(26,f=>{let u=Math.sin(Math.PI*f),d=Math.sin(RA*f);return[c*(.025+h*u),t+.038+u*(.125+.124*Math.cos(Math.PI*f)),d*(.058+r*.48)+c*.022*u,c*(.22+d*.91+(.54-f)*.89)]},f=>r*(.29+.61*Math.sin(Math.PI*f)))),l.push(N_(16,f=>[c*f*h*.93,t+.045+.05*Math.sin(Math.PI*f)-f*f*.044,f*(c>0?n*.33:n*.25),c*(.37+f*.68)],f=>r*(f>.9?.27:.54)))}return[tm(a),tm(l)]}function PA({color:e,intensity:t,nebula:n}){let i=[],s=new Qt(e),r=new an,o=new P(0,1,0),a=new P;function l(c,h){let f=c.attributes.position.count,u=new Float32Array(f*3);for(let d=0;d<f;d++)s.toArray(u,d*3);for(let d=0;d<u.length;d++)u[d]*=t*h;c.setAttribute("color",new Kt(u,3)),i.push(c)}l(new wi(.021,8,6).translate(0,.24,0),1);for(let c=0;c<34;c++){let h=c/34,f=c*2.399963,u=.065+.138*(c*11%29)/27,d=n?Math.sin(f*.45)*.081:1-h*2,p=n?u*(.48+h*.52):u;a.set(Math.cos(f)*Math.sqrt(1-d*d),d,Math.sin(f)*Math.sqrt(1-d*d)),r.position.copy(a).multiplyScalar(p*.6),r.position.y+=.24,r.quaternion.setFromUnitVectors(o,a),r.updateMatrix();let v=.007+.007*(c*9%13)/12;!n&&c%3!==0&&l(new Xs(.0014,.0046,p*.79,4).applyMatrix4(r.matrix),.36+.34*(1-h)),l(new wi(v,5,4).translate(a.x*p,.24+d*p*(n?1.3:.84),a.z*p),.42+h*.47)}return tm(i)}function LA(e,t){let n=[],i=[],s=[];for(let l=0;l<Ei.length;l++){let{style:c,scale:h}=Ei[l],[f,,u]=Kp[c];for(let[d,p]of[[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]])n.push(d*f*h*1.18,0,p*u*h*1.28),i.push(d,p),s.push(l)}let r=new he;r.setAttribute("position",new Kt(new Float32Array(n),3)),r.setAttribute("corner",new Kt(new Float32Array(i),2)),r.setAttribute("box",new Kt(new Float32Array(s),1));let o=new xe({transparent:!0,depthWrite:!1,uniforms:{poses:{value:e},grounded:t},vertexShader:`
      attribute vec2 corner;
      attribute float box;
      uniform vec4 poses[${Ei.length}];
      varying vec2 vCorner;
      varying float vBox;
      void main() {
        vec4 pose = poses[int(box + .5)];
        mat2 turn = mat2(cos(pose.w), -sin(pose.w), sin(pose.w), cos(pose.w));
        vec2 p = turn * position.xz + pose.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, -3.429, p.y, 1.);
        vCorner = corner;
        vBox = box;
      }`,fragmentShader:`
      uniform float grounded;
      varying vec2 vCorner;
      varying float vBox;
      void main() {
        vec2 p = vCorner;
        float shadow = exp(-5.2 * dot(p, p)) * .63;
        float shine = exp(-pow((abs(p.x) - .37) * 9., 2.) - pow((p.y + .16) * 2.6, 2.));
        float spill = exp(-pow((abs(p.y) - .38) * 5.1, 2.) - p.x * p.x * 4.4) * .26;
        float hue = mod(vBox, 3.);
        vec3 tint = hue < .5 ? vec3(.62, .72, .90) : hue < 1.5 ? vec3(.92, .64, .45) : vec3(.51, .63, .92);
        float reflection = (shine * .21 + spill) * (1. - smoothstep(.55, 1., length(p)));
        vec3 color = mix(vec3(.047, .029, .077), tint, reflection / max(.001, shadow + reflection));
        gl_FragColor = vec4(color, min(1., shadow + reflection) * grounded);
      }`}),a=new Ne(r,o);return a.frustumCulled=!1,a.renderOrder=1,a}var zu=class extends $n{constructor(t,n=!1){super(),this.poses=Ei.map(()=>new Le),this.grounded={value:0},this.reflections=LA(this.poses,this.grounded),this.pose=new an,this.glass=Uu(t,{phone:n,core:.26}),this.ribbonColor=t.ribbon.color,this.gold=new _s({...t.ribbon,side:Ln}),this.batches=Kp.map((s,r)=>{let o=Ei.flatMap((f,u)=>f.style===r?[u]:[]),[a,l]=IA(s),c=this.batch(a,this.glass,o.length),h=this.batch(l,this.gold,o.length);return{glass:c,gold:h,indices:o}}),this.beads=this.batch(PA(t.spark),new gs({vertexColors:!0,toneMapped:!1}),Ei.length),this.sparks=Or(Float32Array.from(Ei.flatMap((s,r)=>[r*1.7,24+3*(r%3),.96+.21*(r%5)])),Float32Array.from(Ei.flatMap(()=>[1,.87,.68])));let i=new Qt(t.spark.color);this.cores=Or(Float32Array.from(Ei.flatMap((s,r)=>[r*2.3,78+14*(r%3),1.7+.3*(r%4)])),Float32Array.from(Ei.flatMap(()=>i.toArray()))),this.cores.material.uniforms.uFloor.value=.62,this.add(this.sparks,this.cores)}batch(t,n,i){let s=new Hs(t,n,i);return s.instanceMatrix.setUsage(ys),s.frustumCulled=!1,this.add(s),s}update(t,n,i,s,r){let{x:o,y:a}=s,l=F_(1-o,.012,.988),c=Math.max(r,l);if(this.visible=c>.015,this.grounded.value=r*F_(o,.77,.99),this.reflections.visible=this.grounded.value>.01,!this.visible)return;let{spin:h,sin:f,cos:u,radiusX:d,radiusZ:p}=i,v=this.sparks.geometry.attributes.position,g=this.pose.rotation,m=this.pose.position,_=this.pose.scale;this.sparks.material.uniforms.uTime.value=t,this.sparks.material.uniforms.uAlpha.value=c*.67;let b=this.cores.geometry.attributes.position;this.cores.material.uniforms.uTime.value=t,this.cores.material.uniforms.uAlpha.value=c*.8;for(let{glass:M,gold:E,indices:w}of this.batches)w.forEach((I,y)=>{let{angle:S,radius:D,scale:C,turn:N,style:O}=Ei[I],G=S+h*(1-a),V=Math.sin(G)*d*.88,z=Math.cos(G)*p*.84,B=(I===0?Math.atan2(f,u)+.38:N-n*o)+l*(t*.24+I),tt=I===0,j=C*c*jp(1,.86,l)*(tt?1.18:l),vt=tt?f*2.95:Math.sin(S-n)*D,ft=tt?u*2.95:Math.cos(S-n)*D;m.set(jp(vt,V*u+z*f,l),-3.4+l*(1.96+Math.sin(I*1.7)*.87+Math.sin(t*.8+I)*.12),jp(ft,z*u-V*f,l)),j<.005&&(m.y=-60),g.y=B,_.setScalar(j),this.pose.updateMatrix(),M.setMatrixAt(y,this.pose.matrix),E.setMatrixAt(y,this.pose.matrix),this.beads.setMatrixAt(I,this.pose.matrix),this.poses[I].set(j<.005?999:m.x,m.y,m.z,B),b.setXYZ(I,m.x,m.y+.26*j,m.z);let[mt,Gt,re]=Kp[O],oe=mt*j*.46,Z=re*j*.46;v.setXYZ(I,m.x+oe*Math.cos(B)+Z*Math.sin(B),m.y+(Gt+.016)*j,m.z-oe*Math.sin(B)+Z*Math.cos(B))}),M.instanceMatrix.needsUpdate=E.instanceMatrix.needsUpdate=!0;this.beads.instanceMatrix.needsUpdate=v.needsUpdate=b.needsUpdate=!0}};function O_(e,t=!1){let n=new Xi,i=new Ne(new wi(20,32,16),new xe({side:fn,depthWrite:!1,vertexShader:`varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 vDir;
      void main() {
        float y = vDir.y;
        vec3 zenith = vec3(.085, .095, .16);
        vec3 horizon = vec3(.46, .36, .30);
        vec3 floorGlow = vec3(.30, .20, .16);
        vec3 c = mix(horizon, zenith, smoothstep(.02, .62, y));
        c = mix(c, floorGlow, smoothstep(.0, -.35, y));
        c += vec3(.95, .70, .42) * exp(-pow(y * 7.5, 2.)) * .55;
        gl_FragColor = vec4(c, 1.);
      }`}));n.add(i);let s=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(let[p,v,g]of s){let m=new Ne(new vs(...v),new gs({color:new Qt(...g),side:2}));m.position.fromArray(p),m.lookAt(0,0,0),n.add(m)}let r=t?140:260,o=new Float32Array(r*3),a=new Float32Array(r*3),l=4127,c=()=>(l=l*1664525+1013904223>>>0)/4294967296;for(let p=0;p<r;p++){let v=c()*1.4-.45,g=c()*Math.PI*2,m=Math.sqrt(1-v*v)*9;o.set([Math.cos(g)*m,v*9,Math.sin(g)*m],p*3);let _=c()<.7,b=3+c()*9;a.set(_?[b,b*.82,b*.55]:[b*.6,b*.82,b],p*3)}let h=new he;h.setAttribute("position",new Kt(o,3)),h.setAttribute("color",new Kt(a,3));let f=new An(h,new xe({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));n.add(f);let u=new ea(e),d=u.fromScene(n,0,.1,30,{size:t?128:256});return u.dispose(),n.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()}),d}var DA=Math.PI*2;function em(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function FA(e){let t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}var Il=Array.from({length:257},(e,t)=>FA(t/256*DA)),zr=[0];for(let e=1;e<Il.length;e++){let[t,n]=Il[e],[i,s]=Il[e-1];zr.push(zr[e-1]+Math.hypot(t-i,n-s))}function B_(e){let t=e*zr[256],n=0,i=256;for(;i-n>1;){let r=n+i>>>1;zr[r]<t?n=r:i=r}let s=(t-zr[n])/(zr[i]-zr[n]);return Il[n].map((r,o)=>r+(Il[i][o]-r)*s)}function k_(){let e=em(2736),t=520,n=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)n.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],a*3),i[a]=e()**4;let s=new he;s.setAttribute("position",new Kt(n,3)),s.setAttribute("aSize",new Kt(i,1));let r=new xe({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:Tn,vertexShader:`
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
    `}),o=new An(s,r);return o.frustumCulled=!1,o}var nm=2*Math.PI,z_=Array.from({length:10},(e,t)=>{let n=t*nm/10,i=t%2?.39:1;return[Math.sin(n)*i,Math.cos(n)*i]});function UA(e){let t=e()*10,n=z_[Math.floor(t)],i=z_[(Math.floor(t)+1)%10],s=t%1,r=e()<.55?.87+e()*.13:Math.sqrt(e());return[(n[0]+(i[0]-n[0])*s)*r,(n[1]+(i[1]-n[1])*s)*r]}function NA(e){let t=e()*nm,n=Math.sqrt(e());return[Math.sin(t)**3*n,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2)/16*n]}function OA(e){let t=Math.floor(e()*6)*nm/6,n=0,i=e();if(e()<.65){let s=e()*.32;i=(e()<.52?.42:.65)+s*.65,n=s*(e()<.5?1:-1)}return n+=(e()-.5)*.06,[Math.sin(t)*i+Math.cos(t)*n,Math.cos(t)*i-Math.sin(t)*n]}function im(e,t,n=1450){let i=em(937153),s=new Float32Array((n+1)*3),r=new Float32Array(n+1),o=e==="heart"?NA:e==="snowflake"?OA:UA;r[0]=-1;for(let l=1;l<=n;l++){let[c,h]=e==="custom"&&t?.length?t[Math.floor(i()*t.length)]:o(i);s.set([c,h,(i()-.5)*.012],l*3),r[l]=i()}let a=new he;return a.setAttribute("position",new Kt(s,3)),a.setAttribute("seed",new Kt(r,1)),a}function sm(e,t){let n=new xe({transparent:!0,depthWrite:!1,depthTest:!1,blending:Tn,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new P(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),i=new An(im(e,null,t),n);return i.frustumCulled=!1,i}function Zi(e,t,n){let i=9241,s=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(e*t);for(let a=0;a<e;a++)r.set(n(s,a),a*t);let o=new he;return o.setAttribute("position",new Kt(new Float32Array(e*3),3)),o.setAttribute("seed",new Kt(r,t)),o}function Qi(e,t,n,i){let s=new An(e,new xe({uniforms:t,vertexShader:n,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:Tn}));return s.frustumCulled=!1,s}var om=96e3,rm=6;function G_(){let e=Qi(Zi(om,3,(t,n)=>[n%rm,t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uBurst:{value:-1},uReach:{value:22},uTint:{value:new P(1,.8,.85)}},`
    attribute vec3 seed;
    uniform float uTime, uDpr, uAlpha, uBurst, uReach;
    varying float vLight;
    varying float vWhite;
    void main() {
      float phase = fract(uTime * .045 + seed.x / ${rm}.);
      float travel = pow(phase, 1.3);
      float a = seed.y * 6.283185 + uTime * .02 + seed.x * 1.7;
      float r = 2.9 + travel * uReach;
      // Each band is a few percent of its radius thick with a soft, roughly Gaussian falloff;
      // a sixth of the particles scatter between the bands as faint glitter.
      float spread = fract(seed.y * 7919.);
      float across = (seed.z + fract(seed.y * 4099.) + fract(seed.y * 1543.) - 1.5) / 1.5;
      bool glitter = spread < .16;
      r += glitter ? (seed.z - .5) * uReach / ${rm}. : across * (.12 + r * .055);
      vec3 p = vec3(cos(a) * r, -3.43, sin(a) * r);
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      float wave = uBurst < 0. ? 0. : exp(-pow((r - 2.9 - uBurst * 7.5) * .9, 2.)) * exp(-uBurst * .35);
      float shimmer = .6 + .4 * sin(uTime * 3.1 + seed.y * 211.);
      gl_PointSize = uDpr * (1.0 + seed.z * .9 + wave * 1.6) * clamp(15. / -eye.z, .5, 1.6);
      float band = (1. - abs(across) * .55) * (glitter ? .35 : 1.);
      float fade = smoothstep(0., .06, phase) * exp(-travel * 2.3);
      vLight = (fade * band * shimmer * 2.4 + wave * 1.2) * uAlpha;
      vWhite = 1. - travel;
    }`,`
    uniform vec3 uTint;
    varying float vLight;
    varying float vWhite;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(mix(uTint, vec3(1., .97, .95), vWhite * .35), vLight * exp(-d * 2.6) * (1. - smoothstep(.6, 1., d)));
    }`);return e.material.depthTest=!0,e}var ia=6,am=4200;function Vu(){let e=Zi(am*ia,4,(t,n)=>{n%ia===0&&(Vu.seed=[t(),t(),t(),t()]);let[i,s,r,o]=Vu.seed;return[i,s,r,n%ia+o*.5]});return Qi(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new P(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${Fu}
    void main() {
      float level = min(TIERS - 1., floor(TIERS * (1. - pow(seed.x, .62))));
      float k = floor(seed.w);
      float run = fract(uTime * (.16 + .12 * seed.z) + seed.y * 7.);
      float u = .18 + run * .86 - k * .022;
      vec2 b = bough(level, clamp(u, 0., 1.02));
      float a = seed.y * 6.283185 + uSpin + (seed.z - .5) * .18 * u;
      vec3 p = vec3(cos(a) * b.x, b.y - (seed.z - .5) * .05, sin(a) * b.x);
      // A third of the beads drip: they leave a tier's drooping tip and fall in a fine thread towards the tier below.
      bool drip = seed.z < .22 && level > 0.;
      if (drip) {
        vec2 tip = bough(level, .98 + seed.y * .04);
        float fall = run * (bough(level, .5).y - bough(level - 1., .9).y + .25) * .9 - k * .035;
        p = vec3(cos(a) * tip.x * (1. + run * .05), tip.y - max(0., fall), sin(a) * tip.x * (1. + run * .05));
      }
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      float trail = 1. - k / ${ia}.;
      gl_PointSize = uDpr * (1.1 + 1.9 * trail * trail) * clamp(15. / -eye.z, .6, 1.6);
      vLight = uAlpha * trail * trail * smoothstep(.0, .12, run) * (1. - smoothstep(.82, 1., run)) * (drip ? 1.25 : step(.0, u));
      vHead = step(k, .5);
    }`,`
    uniform vec3 uTint;
    varying float vLight;
    varying float vHead;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(mix(uTint, vec3(1., .98, .96), .35 + .5 * vHead), vLight * exp(-d * 2.8) * (1. - smoothstep(.6, 1., d)));
    }`)}function H_(){let t=71312,n=()=>(t=t*1664525+1013904223>>>0)/4294967296,i=new Float32Array(540*3),s=new Float32Array(540*3),r=new Float32Array(540*3);for(let o=0;o<540;o++){let a=Math.min(8,Math.floor(9*(1-n()**.7))),l=Du(a,.62+.4*n()**.5,n()*Math.PI*2);i.set(l,o*3),s.set(o%3?[1,.93,.9]:[1,.86,.72],o*3),r.set([n()*32,13+n()**3*30,.5+n()*2.2],o*3)}return Or(r,s,i)}function W_(){return Qi(Zi(2048,3,(t,n)=>[n%4,Math.floor(n/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
    attribute vec3 seed;
    uniform float uBuild, uDpr, uAlpha, uTime;
    varying vec3 tint;
    varying float light, core;
    void main() {
      float tail = seed.y;
      float lane = seed.x;
      float lead = uBuild - lane * .067 + .028;
      float h = lead - tail * (.25 + lane * .031);
      float a = h * (19.3 + lane * .72) + lane * 1.57 + uTime * .31;
      float soft = seed.z - .5;
      float r = 2.97 * pow(max(0., 1. - h), .89) + .30 + lane * .063;
      r += soft * (.042 + tail * .36);
      vec3 p = vec3(cos(a) * r, -3.32 + 6.49 * h + soft * (.055 + tail * .32), sin(a) * r);
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      core = 1. - step(.001, tail);
      gl_PointSize = uDpr * (1.6 + pow(1. - tail, 3.) * 3.8 + core * 22.) * clamp(15. / -eye.z, .65, 1.55);
      light = (core * .87 + .49 * pow(1. - tail, 2.1)) * smoothstep(-.02, .075, h)
        * (1. - smoothstep(.98, 1.085, h)) * (1. - smoothstep(1.02, 1.21, lead)) * uAlpha;
      tint = mod(lane, 2.) < .5 ? vec3(1., .77, .37) : vec3(.47, .76, 1.);
    }`,`
    varying vec3 tint;
    varying float light, core;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      float profile = exp(-d * mix(2.8, 7.5, core));
      profile += core * exp(-min(abs(p.x), abs(p.y)) * 53. - sqrt(d) * 3.8) * .53;
      vec3 color = mix(tint, vec3(1., .96, .82), core * exp(-d * 31.));
      gl_FragColor = vec4(color, light * profile * (1. - smoothstep(.53, 1., d)));
    }`)}function X_(){return Qi(Zi(100,4,e=>[e(),e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float light;
    void main() {
      float a = seed.x * 6.283185;
      float r = (1. - exp(-uTime * 2.)) * (.46 + seed.y * 1.04);
      vec3 p = vec3(cos(a) * r, sin(a) * r - uTime * uTime * .12, (seed.z - .5) * r * .66);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      gl_PointSize = uDpr * (1.0 + seed.w * 1.5);
      light = uAlpha * (.42 + seed.w * .58) * smoothstep(.0, .18, uTime)
        * (1. - smoothstep(.55, 1.85, uTime));
    }`,`
    varying float light;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(.79, .71, .92, light * exp(-d * 3.) * (1. - smoothstep(.4, 1., d)));
    }`)}var lm=1100;function q_(){let e=Zi(lm,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return Qi(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function Y_(){let e=Zi(64,4,t=>[t()*6.2832,.35+t()*.55,t(),t()]);return Qi(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new P(1,.5,.6)},uHigh:{value:new P(1,.85,.6)}},`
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
    }`)}function $_(){let e=Zi(900,4,t=>{let n=t()*1.7-.7,i=t()*6.2832,s=Math.sqrt(1-n*n);return[Math.cos(i)*s,n,Math.sin(i)*s,t()]});return Qi(e,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new P(0,3.5,0)}},`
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
    }`)}var BA="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",cm=7e3;function Z_(){let e=Zi(cm,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return Qi(e,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new P(1,.5,.6)},uHigh:{value:new P(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${BA}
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
    }`)}function Q_(){let e=Zi(7200,3,(t,n)=>[Math.floor(n/2)/3600,n%2,t()]);return Qi(e,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1}},`
    attribute vec3 seed;
    uniform float uBuild, uDpr, uTime, uAlpha;
    varying float vLight, vSide;
    void main() {
      float h = .047 + seed.x * .925;
      float a = h * mix(26.9, 25.35, seed.y) + seed.y * 2.84 + uTime * mix(.28, -.20, seed.y);
      float r = 2.99 * pow(1. - h, .85) + .14 + (seed.z - .5) * .07;
      vec4 view = modelViewMatrix * vec4(cos(a) * r, -3.42 + 6.56 * h + (seed.z - .5) * .070, sin(a) * r, 1.);
      gl_Position = projectionMatrix * view;
      float pulse = pow(.5 + .5 * sin(h * 51. - uTime * mix(.78, 1.05, seed.y)), 3.);
      gl_PointSize = uDpr * (2.9 + pulse * 1.9 + seed.z * .7) * clamp(14.9 / -view.z, .61, 1.43);
      vSide = seed.y;
      vLight = uAlpha * smoothstep(.045, .23, uBuild - h) * (.50 + .50 * pulse)
        * smoothstep(.04, .13, h) * (1. - smoothstep(.88, .98, h));
    }`,`
    varying float vLight, vSide;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      vec3 c = vSide > .5 ? vec3(.38, .76, 1.) : vec3(1., .79, .39);
      float radius = dot(p, p);
      gl_FragColor = vec4(mix(c, vec3(1., .97, .89), exp(-radius * 8.) * .38),
        vLight * exp(-radius * 2.3) * (1. - smoothstep(.55, 1., radius)));
    }`)}function J_(){let e=Zi(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return Qi(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function hm(e,t,n,i){let s=new he;s.setAttribute("position",new Kt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));let r=new Ne(s,new xe({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!1,blending:Tn,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${e.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:i}));return r.frustumCulled=!1,r}function j_(){return hm(3.6,2.2,{uAlpha:{value:0},uLow:{value:new P},uHigh:{value:new P}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float depth = .5 - vPos.y * .5;
      float x = vPos.x;
      float skirt = exp(-x * x * 3.2) * exp(-depth * 3.4);
      float streak = exp(-x * x * 160.) * exp(-depth * 2.2) * .9;
      float sheen = 0.;
      vec3 tint = mix(uLow, uHigh, .55);
      float edges = (1. - smoothstep(.55, 1., abs(x))) * (1. - smoothstep(.7, 1., depth)) * smoothstep(0., .08, depth);
      gl_FragColor = vec4(mix(tint, vec3(1., .93, .9), streak * .5), (skirt * .55 + streak + sheen) * edges * uAlpha * .16);
    }`)}function K_(){let e=hm(3.4,3.7,{uAlpha:{value:0},uLow:{value:new P},uHigh:{value:new P}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float h = vPos.y * .5 + .5;
      float width = max(.04, (1. - h) * .85);
      float d = abs(vPos.x) / width;
      float glow = exp(-d * d * 2.6) * smoothstep(0., .12, h) * (1. - smoothstep(.85, 1., h));
      // A warm ambient glow inside the tree; warm palettes lean further towards amber.
      float warm = clamp((uLow.r - uLow.b) * 3., 0., 1.);
      vec3 tint = mix(uLow, uHigh, .45) * mix(vec3(1.), vec3(1.08, .9, .78), warm);
      gl_FragColor = vec4(tint, glow * uAlpha * .26);
    }`);return e.position.y=-.1,e}function tx(){return hm(3.6,3.6,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uTint:{value:new P(1,.9,.82)}},`
    uniform float uAge, uTime, uAlpha;
    uniform vec3 uTint;
    varying vec2 vPos;
    void main() {
      vec2 p = vPos * 3.6;
      float r = length(p);
      float ignite = uAge < 0. ? 0. : smoothstep(0., .1, uAge) * exp(-uAge * .9);
      float rest = .62 + .05 * sin(uTime * 1.25);
      float k = ignite * .8 + rest;
      float core = exp(-r * r * 9.) * 1.6 + exp(-r * r * 2.2) * .45;
      // A four-point starburst: long thin vertical and horizontal rays, short soft diagonals.
      float breathe = .9 + .1 * sin(uTime * 1.7);
      float cross = exp(-abs(p.y) * 34.) * exp(-abs(p.x) * 1.15 / breathe) + exp(-abs(p.x) * 34.) * exp(-abs(p.y) * 1.0 / breathe);
      float diagonal = (exp(-abs(p.x - p.y) * 30.) + exp(-abs(p.x + p.y) * 30.)) * exp(-r * 2.6) * .55;
      float rays = pow(abs(cos(atan(p.y, p.x) * 8. + uTime * .10)), 40.) * exp(-r * 2.4) * (ignite * 1.12 + .3);
      vec3 color = mix(uTint, vec3(1.), .55) * (core + cross * 1.15 + diagonal + rays);
      // Alpha follows brightness so the quad never darkens the backdrop behind the canvas.
      float light = max(color.r, max(color.g, color.b));
      gl_FragColor = vec4(color / max(light, .001), clamp(light * k * uAlpha, 0., 1.) * (1. - smoothstep(2.6, 3.6, r)));
    }`)}var ex=new P(1,1,1),Pl=2300,ix=3850,Ll=Pl+ix+450,kA={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},nx=15.6,um=Math.tan(Math.PI*35/360),{clamp:Ci,damp:Vr,lerp:Ms,smoothstep:ui}=Lr,Gu=class{constructor(t,n,i={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.phone=!!i.phone;let s=qp[i.materialPreset]??qp[R_];if(this.renderer=new Ru({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.42:.67,this.renderer.setClearColor(0,0),this.world=new Xi,this.environment=O_(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new _n(35,1,.1,75),this.field=new Bu(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new P(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new $n,this.world.add(this.display),this.air=k_(),this.world.add(this.air),this.wakes=W_(),this.stars=Array.from({length:5},()=>sm("star",350)),this.topper=sm("heart"),this.swirl=q_(),this.streaks=Y_(),this.burst=$_(),this.galaxy=Z_(),this.ribbons=Q_(),this.ribbons.material.depthTest=!0,this.ornaments=new Ou(s,this.phone),this.boughs=H_(),this.streams=Vu(),this.rings=G_(),this.firework=X_(),this.flies=J_(),this.glow=K_(),this.mirror=j_(),this.flare=tx(),this.gifts=new zu(s,this.phone),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.streams,this.ornaments.flares,this.gifts.sparks,this.gifts.cores],this.display.add(this.rings,this.firework,this.glow,this.mirror,this.swirl,this.galaxy,this.field.points,this.ribbons,this.streams,this.boughs,this.ornaments,this.gifts,this.gifts.reflections,this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.orbit=new at,this.orbitGoal=new at,this.cameraDistance=nx,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=i.fixedCount||(this.phone?24e3:56e3),this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new P,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),i.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(o=>this.frame(o))}setTopper(t,n){this.topper.geometry.dispose(),this.topper.geometry=im(t,n),this.topperKind=t}setColors(t,n=!1){for(let[s,r]of[this.low,this.high].entries()){let o=Number.parseInt(t[s].slice(1),16);r.set((o>>16)/255,(o>>8&255)/255,(o&255)/255)}let i=this.low.x-this.low.z>.15&&this.low.x>this.low.y*1.35;this.gifts.gold.color.set(i?"#d99a7e":this.gifts.ribbonColor),n&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(kA[t])}setBackground(t){this.snow=+(t==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,n){if(this.state==="cloud"){this.spinVelocity=Ci(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=Ci(this.orbitGoal.y+n*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=Ci(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=Ci(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(n=>({button:n,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,n){let i;for(let s of this.orbs)s.active&&Math.hypot(t-s.x,n-s.y)<=s.radius+11&&(!i||s.depth<i.depth)&&(i=s);return i?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();let t=Math.min(devicePixelRatio,this.phone?1.3:1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(t*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.air.material.uniforms.uDpr.value=this.dpr;for(let n of[...this.stars,this.topper])n.material.uniforms.dpr.value=this.dpr;for(let n of this.fx)n.material.uniforms.uDpr.value=this.dpr}adapt(t,n){if(this.settings.fixedCount||t<=0||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||n-(this.lastQuality??this.started)<275))return;this.lastQuality=n,this.intervals.sort((a,l)=>a-l);let i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;let s=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?D_:3e5,this.phone?14e4:1/0);i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=n+950):i<17.65&&n>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(s!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(t){if(document.hidden&&!this.settings.still)return;let n=t-this.previous,i=Ci(n/1e3,0,.05);this.previous=t;let s=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,o=this.reduced?2:Ci((r-Pl)/ix*1.1,-.07,2);this.adapt(n,t);let a=this.burstAt===void 0?0:ui(s-this.burstAt,0,4.2),l=this.showStart!==void 0,c=l?Ms(.95,1,a):1,h=l?Ms(Ms(-.32,.14,Ci(o,0,1)),0,a):0;this.orbit.x=Vr(this.orbit.x,this.orbitGoal.x,9,i),this.orbit.y=Vr(this.orbit.y,this.orbitGoal.y,9,i),this.sweep=Vr(this.sweep??0,h,3,i),this.gestureScale=Vr(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);let f=.1+this.orbit.y,u=this.phone?-.46:-.22,d=Math.sin(f),p=Math.cos(f),v=3.95*this.gestureScale,g=-3.4*this.gestureScale-u,m=Ci(2*((this.dockTop??this.height-65)-12)/this.height-1,.4,.9),_=v*p+g*d+(v*d-g*p)/(um*m),b=nx*c*this.zoom*Math.max(1,(this.phone?.65:.8)/this.camera.aspect);this.cameraDistance=Vr(this.cameraDistance,b,l?2.2:7,i),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,_));let M=this.cameraDistance*p,E=this.orbit.x+this.sweep;this.camera.position.set(Math.sin(E)*M,u+d*this.cameraDistance,Math.cos(E)*M),this.camera.lookAt(0,u,0),this.camera.updateMatrixWorld();let w=this.reduced?1:1-Math.exp(-4.5*i);this.weights.lerp(this.targetWeights,w),this.turn=Vr(this.turn,s*.068+this.pointer*.33,3.1,i);let I=this.field.uniforms;I.uBuild.value=o,I.uTime.value=s,I.uTurn.value=this.turn,I.uWide.value=Math.max(1,this.camera.aspect/1.6),I.uRim.value=this.phone?.45:1,I.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,s-this.waveAt),this.spinVelocity*=Math.exp(-i*1.1),this.spin+=(.2+this.spinVelocity)*i,this.carousel.spin=this.spin,this.carousel.sin=Math.sin(E),this.carousel.cos=Math.cos(E),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*um*this.camera.aspect*(this.phone?.74:.76)),I.uLow.value.lerp(this.low,w),I.uHigh.value.lerp(this.high,w),this.air.material.uniforms.uTime.value=s,this.air.material.uniforms.uSnow.value=Vr(this.air.material.uniforms.uSnow.value,this.snow,2,i),this.updateStars(s,o),this.updateEffects(s,o,r,i),this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(s),this.onFrame?.(t,i,r)}updateStars(t,n){let i=n>-.046&&n<1.15,s=ui(n,-.045,.03)*(1-ui(n,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.uBuild.value=n,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=s;for(let[a,l]of this.stars.entries()){let c=Ci(n-a*.034,0,1),h=n*Math.PI*6.5+a*Math.PI*.4+.6,f=(2.9*(1-c)**.84+.07)*(1-ui(n,1.05,1.14)),u=ui(n,-.045,.034);l.visible=i,l.position.set(Ms((a-2)*.32,Math.cos(h)*f,u),Ms(-.8,-3.42+6.56*c,u),Math.sin(h)*f*u),l.scale.setScalar(.25+(1-c)*.075),l.rotation.set(l.position.z*-.017,this.orbit.x,t*.6+a*2.1);let d=l.material.uniforms;d.opacity.value=s,d.time.value=t,d.flare.value=.83,d.tint.value.set(1,.85-a*.053,.49+a*.065)}let r=ui(n,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.51-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.5:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.2;let o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=1.65*this.weights.x*r,o.flare.value=.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(ex,.45)}updateEffects(t,n,i,s){let r=this.weights.x,o=ui(n,1,1.3)*r,a=Ci(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(lm*a));let l=this.swirl.material.uniforms;l.uTime.value=t,l.uAlpha.value=ui(n,.15,.9),l.uFocus.value=this.cameraDistance;let c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=o,c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&n>=1.07&&this.burstAt===void 0&&(this.burstAt=t);let h=this.burst.material.uniforms,f=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=f>=0&&f<4.5,h.uTime.value=f,h.uClock.value=t,h.uOrigin.value.set(0,3.5,0);let u=this.field.uniforms.uLow.value,d=this.field.uniforms.uHigh.value,p=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&n>-.07&&n<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(cm*a)),p.uBuild.value=n,p.uTime.value=t;let v=this.ribbons.material.uniforms;v.uBuild.value=n,v.uTime.value=t,v.uAlpha.value=0,this.ribbons.visible=!1,this.ornaments.update(t,this.turn,this.carousel,this.weights,n);let g=this.boughs.material.uniforms;g.uTime.value=t,g.uSpin.value=this.turn,g.uAlpha.value=o,this.boughs.visible=g.uAlpha.value>.01;let m=this.streams.material.uniforms;m.uTime.value=t,m.uSpin.value=this.turn,m.uAlpha.value=o*.85,m.uTint.value.copy(d).lerp(u,.25),this.streams.visible=m.uAlpha.value>.01&&!this.reduced,this.streams.geometry.setDrawRange(0,Math.round(am*(this.phone?.45:.6+.4*a))*ia);let _=this.flies.material.uniforms;_.uTime.value=t,_.uAlpha.value=o,p.uLow.value.copy(u),p.uHigh.value.copy(d);let b=this.glow.material.uniforms;b.uAlpha.value=ui(n,.2,1.1)*r,b.uLow.value.copy(u),b.uHigh.value.copy(d),this.glow.quaternion.copy(this.camera.quaternion);let M=this.mirror.material.uniforms;M.uAlpha.value=o,M.uLow.value.copy(u),M.uHigh.value.copy(d),this.mirror.visible=!this.phone&&o>.01,this.mirror.position.set(0,-3.43-2.2,0),this.mirror.quaternion.copy(this.camera.quaternion);let E=this.flare.material.uniforms;this.flare.position.set(0,3.52,0),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,E.uAge.value=f,E.uTime.value=t,E.uAlpha.value=r,E.uTint.value.copy(d).lerp(ex,.3),this.gifts.update(t,this.turn,this.carousel,this.weights,o);let w=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(om*(this.phone?.48:.72+.28*a))),w.uTime.value=t,w.uAlpha.value=ui(n,-.06,.57)*(.15+.85*r),w.uBurst.value=this.waveAt===void 0||this.reduced?-1:t-this.waveAt,w.uTint.value.copy(u).lerp(d,.55),w.uReach.value=16+7*Math.max(1,this.camera.aspect);let I=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&n>1.05&&r>.96&&I<1.85,this.firework.visible){let y=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:S,cos:D}=this.carousel,C=y*(this.phone?2.75:5.2);this.firework.position.set(C*D-5.3*S,1.6+y*.55,-5.3*D-C*S),this.firework.material.uniforms.uTime.value=I,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){let n=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(let u of this.orbs)u.active=!1,u.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;let s=this.weights.y/Math.max(i,.001),r=this.height/(2*um),{spin:o,sin:a,cos:l,radiusX:c,radiusZ:h}=this.carousel,f=Math.min(1,4/Math.sqrt(n));for(let u=0;u<n;u++){let d=this.orbs[u],p=u*2.39996,[v,g]=B_((u+.53)/n),m=o+u*Math.PI*2/n+.38,_=Math.sin(m),b=Math.cos(m),M=_*c,E=b*h,w=(u%3-1)*.5+Math.sin(t*.7+p)*.13,I=Ms(E*l-M*a,1.5+Math.cos(p+t*.42)*.33,s),y=Ms(M*l+E*a,v*.91,s),S=Ms(w,g*.9+.13,s);this.photoPosition.set(y*i,S*i,I).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);let D=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);let C=Ci(r*.48*this.gestureScale/D*f,13,this.phone?46:76);d.x=(this.photoPosition.x*.5+.5)*this.width,d.y=(-this.photoPosition.y*.5+.5)*this.height,d.radius=C,d.depth=this.photoPosition.z,d.active=i>.62&&this.state!=="tree";let N=C/45*(.28+i*.72),O=ui(i,.14,.72)*Ms(.58+.42*ui(b,-1,.78),1,s),G=_*-25*(1-s);d.button.style.transform=`translate3d(${d.x-45}px,${d.y-45}px,0) perspective(450px) rotateY(${G}deg) scale(${N})`,d.button.style.opacity=O.toFixed(3),d.button.style.zIndex=Math.round((1-d.depth)*1e4)}}};var zA="http://www.w3.org/2000/svg",rx=/[，。！？；、：,.!?;:—…]/u,Ss=/\p{Script=Han}/u,VA=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),GA=new Intl.Segmenter("zh",{granularity:"word"}),Xu=e=>Array.from(VA.segment(e),({segment:t})=>t),Hu=document.createElement("canvas").getContext("2d"),ox='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',pm=.3,HA=/^[，。、！？；：…）》」』】,.!?;:]+$/u,WA=/^[（《「『【]+$/u,XA={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},qA={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function bs(e,t={},n){let i=document.createElementNS(zA,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n!==void 0&&(i.textContent=n),i}function YA(e){let t=[],n="";for(let{segment:i}of GA.segment(e))WA.test(i)?n+=i:HA.test(i)&&t.length?t[t.length-1]+=i:(t.push(n+i),n="");return n&&t.push(n),t}var $A=e=>e.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function ZA(e,t,n,i,s){Hu.font=`${n}px ${ox}`;let r=a=>{let l=Array.from(a),c=s?l.slice(0,-1).filter(h=>Ss.test(h)).length*n*pm:0;return Hu.measureText(a).width+i*l.length-c},o=[];for(let a of e.split(`
`)){let l="",c=h=>{for(let f of h){l&&r(l+f)>t&&f.trim()&&(o.push(l.trimEnd()),l="");for(let u of r(f)>t?Xu(f):[f])l&&r(l+u)>t&&(o.push(l.trimEnd()),l=""),(l||u.trim())&&(l+=u)}};if(!s)c(a.match(/\s+|\S+/gu)??[]);else for(let h of $A(a))r(l+h)<=t?l+=h:r(h)<=t?(o.push(l.trimEnd()),l=h):c(YA(h));o.push(l.trimEnd())}return o}function QA(e,t){let n=!1;return Xu(e).flatMap(i=>{let s=n?-t*pm:0;return n=Ss.test(i),[s,...Array(i.length-1).fill(0)]}).join(" ")}var dm=1.08,fm=.11;function JA(e,t,n){e.textContent="";let i=Xu(t),s=null,r=!1;for(let o of i){let a=Ss.test(o);if(!s||s.han!==a){let c=a?{"font-size":n*dm,"letter-spacing":0}:{"font-size":n};s={han:a,node:bs("tspan",c),dx:[],text:""},e.append(s.node)}let l=r?-n*dm*(a?pm+.08:.26):a&&!s.text?-n*.12:0;s.dx.push(l,...Array(o.length-1).fill(0)),s.text+=o,s.node.textContent=s.text,s.node.setAttribute("dx",s.dx.join(" ")),r=a}for(let o of e.querySelectorAll("tspan"))if(Ss.test(o.textContent)){o.setAttribute("dy",n*fm);let a=o.nextSibling;a&&a.setAttribute("dy",-n*fm)}}function jA(e,t){let n=t?.[e];if(n)return n.map(r=>r.map(([o,a],l)=>`${l?"L":"M"}${(o/1024).toFixed(3)} ${((900-a)/1024).toFixed(3)}`).join(" "));let i=e.normalize("NFD")[0],s=qA[i]||XA[i?.toLowerCase()];return s?s.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}var sx=e=>rx.test(e)?255:Ss.test(e)?155:/^\s+$/u.test(e)?32:71,KA=0,Wu=class{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++KA,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,n){this.content=t,this.medians=n,this.accessible.textContent=t.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(t=!1){let n=this.viewport.clientWidth-3;if(!this.content||n<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&n===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=n,this.lines=[],this.container.replaceChildren(),this.current=null;let i=bs("svg",{width:n,"aria-hidden":"true"}),s=bs("defs");i.append(s);let r=bs("g");i.append(r),this.container.append(i);let o=(h,f,u)=>{let d=f==="title",p=Ss.test(h)&&/\p{Script=Latin}/u.test(h),v=Ss.test(h)&&!p,g=ox,m=0,_=Math.min(v?39:40,n*(v?.105:.14))+(f==="from"?2:0);if(d){Hu.font=`66px ${g}`;let w=Hu.measureText(h);_=66*Math.min(1,(n-22)/(Math.max(w.width,w.actualBoundingBoxRight)+66*m*h.length))}_*=u;let b=d?_*m:v?_*.02:0,M=Math.round(_*(d?1.24:v?1.32:1.25));return{title:d,family:g,size:_,height:M,spacing:b,chinese:v,mixed:p,lines:d?[h]:ZA(h,n-16,_,b,v)}},a=1;for(;a>.5;a*=.94){let h=8;for(let{text:f,role:u}of this.content){if(!f)continue;let{title:d,height:p,lines:v}=o(f,u,a);u==="from"&&(h+=11*a);for(let g of v)h+=g?p:p*.65;d&&(h+=7*a),u==="to"&&(h+=6*a)}if(h<=this.viewportHeight)break}let l=0,c=0;for(let{text:h,role:f}of this.content){if(!h)continue;let{title:u,family:d,size:p,height:v,spacing:g,chinese:m,mixed:_,lines:b}=o(h,f,a);f==="from"&&(l+=11*a);for(let M of b){if(!M){l+=v*.65,c+=225;continue}let E=`ink-${this.id}-${this.lines.length}`,w=bs("mask",{id:E,x:0,y:l-5,width:n,height:v+15,maskUnits:"userSpaceOnUse"}),I=bs("rect",{x:0,y:l-5,width:0,height:v+15,fill:"white"}),y=bs("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});w.append(I,y),s.append(w);let S=l+p*.9,D=bs("text",{x:8,y:S,"font-family":d,"font-size":p,"letter-spacing":g,class:`ink-${f}`,mask:`url(#${E})`,"xml:space":"preserve"},M);m&&D.setAttribute("dx",QA(M,p)),_&&JA(D,M,p),r.append(D);let C=[],N=0;for(let O of Xu(M)){let G=D.getNumberOfChars(),V=D.getStartPositionOfChar(Math.min(N,G-1))?.x??8,z=D.getEndPositionOfChar(Math.min(N+O.length-1,G-1))?.x??V+p*.55,B=_&&Ss.test(O)?p*dm:p;C.push({glyph:O,offset:N,start:V,end:z,size:B,shift:B===p?0:p*fm,from:c,duration:sx(O)}),c+=sx(O),N+=O.length}this.lines.push({label:D,completed:I,animated:y,letters:C,y:l,size:p,baseline:S,height:v,end:c,visible:-1}),l+=v,c+=140}u&&(l+=7*a),f==="to"&&(l+=6*a)}i.setAttribute("height",Math.max(18,l+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,n){if(t.animated.replaceChildren(),this.current=n,this.paths=[],this.length=0,!n.glyph.trim())return;let i=Ss.test(n.glyph),s=Math.max(3,n.end-n.start),r=n.size??t.size,o=n.start-(i?0:r*.1),a=s+(i?0:r*.24),l=t.baseline+(n.shift??0)-r*(i?.88:.74),c=r*(i?1:.8);this.strokeBox={x:o,top:l,width:a,height:c};let h=jA(n.glyph,this.medians);rx.test(n.glyph)&&(h=["M.27 .71Q.68 .68 .64 .94"]);for(let f of h){let u=bs("path",{d:f,transform:`translate(${o} ${l}) scale(${a} ${c})`,"stroke-width":i?.22:.31,visibility:"hidden"});t.animated.append(u);let d=Math.max(.01,u.getTotalLength());u.setAttribute("stroke-dasharray",`${d} ${d+.02}`),this.paths.push({path:u,length:d}),this.length+=d}}setElapsed(t){this.elapsed=t;let n;for(let d of this.lines){if(t>=d.end){d.visible!==d.letters.length&&(d.completed.setAttribute("width",this.width),d.animated.replaceChildren(),d.visible=d.letters.length);continue}let p=d.letters.findIndex(m=>t<m.from+m.duration),v=d.letters[p];if(!v)continue;let g=t>=v.from?p:-1;g!==d.visible&&(d.completed.setAttribute("width",g>0?v.start+d.size*.035:0),d.animated.replaceChildren(),d.visible=g),g>=0&&!n&&(n={line:d,letter:v})}if(!n)return;let{line:i,letter:s}=n;this.current!==s&&this.prepareGlyph(i,s);let r=this.length*Math.min(1,(t-s.from)/s.duration*1.08),o;for(let{path:d,length:p}of this.paths)d.setAttribute("visibility",r>.001?"visible":"hidden"),d.setAttribute("stroke-dashoffset",Math.max(0,p-r)),r>0&&(o={path:d,distance:Math.min(p,r)}),r-=p;if(!o)return;let a=o.path.getPointAtLength(o.distance),{x:l,top:c,width:h,height:f}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:l+a.x*h,y:c+a.y*f};let u=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));u>this.scrollTop&&(this.scrollTop=u,this.viewport.scrollTop=u),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}};var tT={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function Ji(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${tT[e]}</svg>`}var ax=780,lx={star:["Star","\u7ECF\u5178\u661F\u661F","sparkle"],heart:["Heart topper","\u7231\u5FC3\u6811\u9876","heart"],snowflake:["Snowflake","\u96EA\u82B1","snow"],custom:["My shape","\u81EA\u5B9A\u4E49\u5F62\u72B6","image"]};function mm(e){return e.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function di(e,t,n=e){return`<button class="round-action" type="button" id="${e}" data-label="${n}">${Ji(t)}</button>`}function eT(e){return`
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
          ${di("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Ji("sparkle")}
              <select id="gift-palette" data-label="color">${mm([...Object.keys(aa),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Ji("moon")}
              <select id="gift-background" data-label="background">${mm([...Object.keys(Wr),"custom"])}</select>
            </label>
            <label data-label="music">${Ji("volume")}
              <select id="gift-track" data-label="music">${mm([...Object.keys(ra),"custom"])}</select>
            </label>
            <label data-label="ink">${Ji("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(er).map(t=>`<option value="${t}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${Ji("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(lx).map(t=>`<option value="${t}"></option>`).join("")}</select>
            </label>
          </div>
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${di("dock-toggle","sliders","settings")}
            ${di("play-audio","play","play")}
            ${di("gesture-toggle","hand","camera")}
            ${di("meteor-toggle","meteor","meteor")}
            ${di("shape-heart","heart","heart")}
            ${di("shape-burst","burst","burst")}
            ${di("view-reset","refresh","reset")}
            ${di("replay-show","replay","replay")}
          </div>
          <div class="mouse-instructions" data-text="hints"></div>
          <div class="touch-instructions" data-text="touchHints"></div>
          <span id="input-status" role="status" hidden></span>
        </div>
      </section>
      <aside class="letter-slot">
        <article class="gift-letter" id="gift-letter" aria-labelledby="letter-heading">
          <div class="letter-content">
            <h2 class="sr-only" id="letter-heading" data-text="edition"></h2>
            <div class="letter-writing">
              <div class="letter-scroll" id="letter-scroll" tabindex="0" aria-label="Letter">
                <div class="ink" aria-hidden="true"></div>
              </div>
              <span class="ink-quill" aria-hidden="true"></span>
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
        ${di("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${di("memory-next","right","next")}
        ${di("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function cx(e,t,n,i={}){let s=!!i.creator,r=!s&&matchMedia("(pointer: coarse) and (max-width: 900px)").matches;e.classList.add("everlight"),e.dataset.device=r?"phone":"desktop",r&&(e.dataset.card="hidden"),e.dataset.view=s?"studio":"gift",e.dataset.phase=s?"complete":"credit",e.innerHTML=eT(s);let o=L=>e.querySelector(`#${L}`),a=o("gift-stage"),l=e.querySelector(".gift-backdrop"),c=new Wu(o("gift-letter")),h=o("memory-dialog"),f=o("gesture-dialog");n.offline&&location.protocol==="file:"&&(f.querySelector('[data-text="cameraFile"]').hidden=!1,f.querySelector('[data-text="cameraNote"]').hidden=!0,f.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(r||i.hosted)&&(o("gesture-toggle").hidden=!0);let u=o("gift-orbs"),d=o("gift-audio"),p=o("dock-settings"),v=o("swipe-hint"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,m=o("meteor-toggle"),_=e.querySelector(".shooting-star"),b=!g,M,E,w=Xr(t),I={...i.custom},y=i.medians,S,D,C,N,O="tree",G=[],V=-1,z=null,B=0,tt=0,j=0,vt,ft=L=>L==="topper"?w.language==="zh"?"\u6811\u9876\u88C5\u9970":"Tree topper":oa(w.language,L);function mt(L,st){let qt=ft(st);L.dataset.label=st,L.setAttribute("aria-label",qt),L.closest(".dock-actions")?L.dataset.tooltip=qt:L.tagName!=="LABEL"&&(L.title=qt)}function Gt(){clearTimeout(M),E?.cancel()}function re(){Gt(),m.setAttribute("aria-pressed",String(b)),!(!b||document.hidden)&&(M=setTimeout(()=>{re();let L=14+Math.random()*42,st=Math.random()<.5?L:180-L,qt=22+Math.random()*20,ae=Math.cos(st*Math.PI/180)*qt,Ae=Math.sin(st*Math.PI/180)*qt,En=st+180;_.style.left=`${8+Math.random()*84}%`,_.style.top=`${4+Math.random()*42}%`,_.style.width=`${70+Math.random()*150}px`,E=_.animate([{transform:`translate3d(0, 0, 0) rotate(${En}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${ae}vw, ${Ae}vw, 0) rotate(${En}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}m.addEventListener("click",()=>{b=!b,re()}),document.addEventListener("visibilitychange",re),window.addEventListener("pagehide",Gt),window.addEventListener("pageshow",re),re();function oe(){document.documentElement.lang=w.language==="zh"?"zh-CN":"en",e.querySelectorAll("[data-text]").forEach(st=>{st.textContent=ft(st.dataset.text)}),e.querySelectorAll("[data-label]").forEach(st=>mt(st,st.dataset.label));for(let st of u.children)st.setAttribute("aria-label",bt(Number(st.dataset.index)));let L={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(let st of o("gift-ink").options)L[st.value]&&(st.textContent=ft(L[st.value]));r&&(o("credit-open").textContent=ft("tapGift"));for(let st of o("gift-topper").options)st.textContent=lx[st.value][w.language==="zh"?1:0];nt(),s||(document.title=w.language==="zh"?"Everlight \xB7 \u5723\u8BDE\u6765\u4FE1":"Everlight \xB7 A Christmas letter")}let Z;function lt(){c.update(Tm(w),y),N==="awaiting-letter"?c.start():C===void 0&&c.finish()}async function ht(L){let st=++B,qt=await(L==="custom"?I.background:n.url(Wr[L]));st===B&&(e.dataset.background=L,qt&&l.style.setProperty("--scenery",`url("${qt}")`),S?.setBackground(L))}async function kt(L,st=!1){let qt=++j,ae=await(L==="custom"?I.music:n.url(ra[L]));if(!(qt!==j||!ae)){if(d.getAttribute("src")!==ae&&(d.src=ae),!st)return!1;try{return await d.play(),!0}catch(Ae){return Ae.name!=="NotAllowedError"&&J("muteError"),!1}}}let Dt;async function Xt(){cancelAnimationFrame(Dt),d.volume=0;let L=await kt(w.track,!0),st=performance.now(),qt=ae=>{d.volume=Math.max(0,Math.min(1,(ae-st)/2e3)),d.volume<1&&(Dt=requestAnimationFrame(qt))};return L?Dt=requestAnimationFrame(qt):d.volume=1,L}let de=!1;async function Jt(){if(await Xt()||g){et();return}et(),de=!0,e.dataset.gate="waiting",o("credit-open").hidden=!1;let L=st=>{st.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(st.key)||(window.removeEventListener("pointerdown",L,!0),window.removeEventListener("keydown",L,!0),de=!1,delete e.dataset.gate,o("credit-open").hidden=!0,Xt(),et())};window.addEventListener("pointerdown",L,!0),window.addEventListener("keydown",L,!0)}function J(L){let st=o("input-status");st.textContent=L?ft(L):"",st.hidden=!L}function nt(){let L=o("play-audio"),st=d.paused?"play":"pause";L.innerHTML=Ji(st),L.toggleAttribute("data-playing",!d.paused),mt(L,st)}function K(){e.style.setProperty("--ink",w.ink),o("gift-ink").value=Object.keys(er).find(L=>er[L]===w.ink)??"custom",o("gift-ink-color").value=w.ink}function pt(){K(),o("gift-palette").value=w.palette,o("gift-low").value=w.colors[0],o("gift-high").value=w.colors[1],o("gift-colors").hidden=w.palette!=="custom";for(let[L,st,qt]of[["gift-background","background",w.background],["gift-track","music",w.track],["gift-topper","shape",w.topper]]){let ae=o(L);ae.querySelector('option[value="custom"]').hidden=st==="shape"?!w.shape.length&&!I.shape?.length:!I[st],ae.value=qt}}let R=w.shape,Ft=()=>I.shape?.length?I.shape:R;function gt(L){w=Xr({...w,...L,shape:Ft()}),pt(),i.onSettings?.(w)}function Ht(){g||C!==void 0||N==="awaiting-letter"||(Z=void 0,c.start(),C=performance.now()-Ll-ax,Rt("writing"))}function ct(L){let st=O==="cloud"&&L==="tree";O=L,st&&Ht(),e.dataset.shape=L,S?.setState(L),u.inert=L==="tree",o("shape-heart").setAttribute("aria-pressed",String(L==="heart")),o("shape-burst").setAttribute("aria-pressed",String(L==="cloud"));let qt=L==="cloud"?"gather":"burst";mt(o("shape-burst"),qt),ut(),T(null)}function T(L){z!==L&&(z?.classList.remove("targeted"),z=L,z?.classList.add("targeted"))}let x=new Da(T),F=new Sc({onPose(L){if(!f.open){if(h.open){L==="fist"&&h.close();return}L==="palm"&&O==="cloud"&&z?jt(Number(z.dataset.index)):L==="palm"?St("cloud"):L==="fist"?St("tree"):L==="peace"&&St("heart")}},onOrbit(L,st){S?.orbitBy(L,st)},onScale(L){S?.scaleBy(L)},onLost(){x.reset(),T(null)}});function q(L){if(L==="ready"){e.dataset.camera="ready",o("gesture-status").textContent=ft("ready");return}Q(),J(L)}function Q(){D?.stop(),D=void 0,e.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,F.lose()}function $(){Q(),J(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=ft("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),e.dataset.camera="starting",D=new bc(o("gesture-video"),async()=>{let[L,st,qt,ae]=await Promise.all([n.url(n.offline?sa.worker:Sm),n.url(sa.loader),n.url(sa.wasm),n.url(sa.model)]);return{worker:L,settings:{loader:st,wasm:qt,model:ae}}},q,(L,st)=>F.receive(L,st,O==="cloud",h.open)),D.start()}function wt(L,st){if(!D||!S)return;let qt=F.frame(L,st),ae=o("gesture-cursor");if(ae.hidden=!qt||O!=="cloud"||h.open,ae.hidden){x.reset();return}let Ae=qt.x*S.width,En=qt.y*S.height;ae.style.transform=`translate(${Ae}px, ${En}px)`;let ln=S.findOrb(Ae,En);x.update(ln??null,L)}function ut(){v.hidden=!r||e.dataset.card!=="hidden"||O!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(N)}function Pt(L){e.dataset.card=L?"shown":"hidden",L&&N==="awaiting-letter"&&(C=performance.now()-Ll,Rt("letter-in")),ut()}function Rt(L){N!==L&&(N=L,e.dataset.phase=L,o("show-credit").hidden=L!=="credit"&&L!=="dissolve",o("skip-show").hidden=L==="complete"||L==="awaiting-letter",ut(),L==="complete"&&(Z=void 0,c.finish(),o("letter-scroll").scrollTop=0))}function et(){if(J(),ct("tree"),g){ot();return}C=performance.now(),S?.replay(C),Z=void 0,c.start(),Rt("credit")}function ot(){C=void 0,S?.skip(),Rt("complete")}function Tt(L){let st=Math.min(.05,(L-(vt??L))/1e3);if(vt=L,de&&C!==void 0&&(C=L,S&&(S.showStart=L)),C!==void 0&&!document.hidden){let qt=L-C;if(qt<Pl-200)Rt("credit");else if(qt<Pl+100)Rt("dissolve");else if(qt<Ll)Rt("climb");else if(r&&e.dataset.card==="hidden"&&!["letter-in","writing"].includes(N))C=void 0,Rt("awaiting-letter");else if(qt<Ll+ax)Rt("letter-in");else{Rt("writing"),Z??=L;let ae=L-Z;c.setElapsed(ae),ae>=(c.total??2e3)&&ot()}}wt(L,st),requestAnimationFrame(Tt)}function St(L){(C!==void 0||N==="awaiting-letter")&&ot(),ct(L)}let bt=L=>`${ft("photo")} ${L+1}`;function jt(L){if(!G[L])return;V=L;let st=o("memory-image");st.src=G[L],st.alt=bt(L),o("memory-counter").value=`${L+1} / ${G.length}`,o("memory-previous").hidden=o("memory-next").hidden=G.length<2,h.open||h.showModal()}async function U(L){let st=++tt,qt=(await Promise.all(L.map(Ae=>typeof Ae=="object"?Ae.url:n.url(Ae)))).filter(Boolean);if(st!==tt)return;G=qt;let ae=G.map((Ae,En)=>{let ln=document.createElement("button");ln.type="button",ln.className="memory-orb",ln.dataset.index=En,ln.setAttribute("aria-label",bt(En));let Ks=new Image;return Ks.src=Ae,Ks.alt="",ln.append(Ks),ln.addEventListener("click",()=>jt(En)),ln});u.replaceChildren(...ae),S?.setOrbs(ae)}function dt(L,st,qt={}){let ae=w,Ae=I;I={...I,...qt},w=Xr(L),w.shape.length&&(R=w.shape),ae.language!==w.language&&oe(),(ae.topper!==w.topper||w.topper==="custom"&&Ae.shape!==I.shape)&&S?.setTopper(w.topper,Ft()),S?.setColors(w.colors),pt(),lt(),(ae.background!==w.background||Ae.background!==I.background)&&ht(w.background),(ae.track!==w.track||Ae.music!==I.music)&&d.hasAttribute("src")&&kt(w.track,!d.paused),st&&U(st)}o("gift-palette").addEventListener("change",L=>{let st=L.target.value,qt=aa[st]??w.colors;gt({palette:st,colors:qt}),S?.setColors(qt)});for(let L of["gift-low","gift-high"])o(L).addEventListener("input",()=>{let st=[o("gift-low").value,o("gift-high").value];gt({colors:st,palette:"custom"}),S?.setColors(st)});o("gift-ink").addEventListener("change",L=>{er[L.target.value]?gt({ink:er[L.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",L=>gt({ink:L.target.value})),o("gift-background").addEventListener("change",L=>{gt({background:L.target.value}),ht(w.background)}),o("gift-track").addEventListener("change",L=>{gt({track:L.target.value}),kt(w.track,!d.paused)}),o("gift-topper").addEventListener("change",L=>{gt({topper:L.target.value}),S?.setTopper(w.topper,Ft())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{p.hidden=!p.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!p.hidden))}),o("play-audio").addEventListener("click",()=>{J(),d.paused?kt(w.track,!0):d.pause()}),d.addEventListener("play",nt),d.addEventListener("pause",nt),d.addEventListener("error",()=>J("muteError")),o("skip-show").addEventListener("click",ot),o("replay-show").addEventListener("click",et),o("shape-heart").addEventListener("click",()=>St(O==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>St(O==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>S?.resetView()),o("gesture-toggle").addEventListener("click",()=>D?Q():f.showModal()),o("start-camera").addEventListener("click",()=>{f.close(),$()}),o("stop-camera").addEventListener("click",Q),e.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>f.close()),o("memory-close").addEventListener("click",()=>h.close()),o("memory-previous").addEventListener("click",()=>jt((V+G.length-1)%G.length)),o("memory-next").addEventListener("click",()=>jt((V+1)%G.length)),h.addEventListener("click",L=>{L.target===h&&h.close()}),h.addEventListener("keydown",L=>{L.key==="ArrowLeft"&&o("memory-previous").click(),L.key==="ArrowRight"&&o("memory-next").click()}),h.addEventListener("close",()=>T(null));let rt=o("gift-world"),_t=new Map,it,Y,Et=-1/0,Zt=()=>{let[L,st]=[..._t.values()];return Math.hypot(L.x-st.x,L.y-st.y)};rt.addEventListener("pointerdown",L=>{D||L.button!==0||(rt.setPointerCapture(L.pointerId),_t.set(L.pointerId,{x:L.clientX,y:L.clientY,x0:L.clientX,y0:L.clientY,t0:L.timeStamp}),it=_t.size===2?Zt():void 0)}),rt.addEventListener("pointermove",L=>{if(!S||D)return;let st=_t.get(L.pointerId);if(!st){S.pointer=(L.offsetX/a.clientWidth-.5)*2;return}let[qt,ae]=[L.clientX-st.x,L.clientY-st.y];if(st.x=L.clientX,st.y=L.clientY,_t.size===2&&it){let Ae=Zt();S.zoomBy(-Math.log(Ae/it)/85e-5),it=Ae}else _t.size===1&&(r?Math.abs(st.x-st.x0)>Math.abs(st.y-st.y0)&&S.orbitBy(qt/a.clientWidth,0):S.orbitBy(qt/a.clientWidth,ae/a.clientHeight))});let ye=L=>{let st=_t.get(L.pointerId);if(!st||(_t.delete(L.pointerId),it=void 0,L.type!=="pointerup"||L.pointerType!=="touch"||_t.size))return;let qt=Math.hypot(L.clientX-st.x0,L.clientY-st.y0);L.timeStamp-st.t0<280&&qt<14&&(Y&&L.timeStamp-Y.t<340&&Math.hypot(L.clientX-Y.x,L.clientY-Y.y)<40?(Y=void 0,Et=L.timeStamp,St(O==="cloud"?"tree":"cloud")):Y={t:L.timeStamp,x:L.clientX,y:L.clientY})};for(let L of["pointerup","pointercancel","lostpointercapture"])rt.addEventListener(L,ye);if(r){let L;v.addEventListener("click",()=>Pt(!0)),e.addEventListener("touchstart",st=>{L=st.touches.length===1?{x:st.touches[0].clientX,y:st.touches[0].clientY,t:st.timeStamp}:void 0},{passive:!0}),e.addEventListener("touchend",st=>{let qt=st.changedTouches[0];if(!L||!qt||st.touches.length)return;let ae=qt.clientX-L.x,Ae=qt.clientY-L.y,En=st.timeStamp-L.t>900;L=void 0,!(En||Math.abs(Ae)<56||Math.abs(Ae)<Math.abs(ae)*1.6)&&(["credit","dissolve","climb"].includes(N)||h.open||Pt(Ae<0))},{passive:!0})}a.addEventListener("wheel",L=>{!S||L.ctrlKey||L.target.closest(".gift-dock")||(L.preventDefault(),S.zoomBy(L.deltaY*(L.deltaMode?18:1)))},{passive:!1}),a.addEventListener("dblclick",L=>{L.timeStamp-Et<800||!D&&!L.target.closest("button, .gift-dock")&&St(O==="cloud"?"tree":"cloud")}),rt.addEventListener("contextmenu",L=>{D||(L.preventDefault(),St(O==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Q);function fe(L){e.dataset.view=L?"preview":"studio",o("leave-preview").hidden=!L,L?Jt():(ot(),Q(),ct("tree"),d.pause())}o("leave-preview")?.addEventListener("click",()=>fe(!1)),oe(),pt(),lt(),ct("tree"),ht(w.background),U(w.photos),s||Jt();let fi=wm(n).then(()=>lt());return requestAnimationFrame(Tt),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{let L=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0;S=new Gu(a,rt,{...i.performance,phone:r,materialPreset:L}),S.setTopper(w.topper,Ft()),S.setColors(w.colors,!0),S.setBackground(w.background),S.setState(O),S.setOrbs([...u.children]),C!==void 0&&S.replay(C),i.profile&&i.profile(S)}catch(L){console.warn(L),o("stage-error").hidden=!1}})),{preview:fe,setData:dt,setMedians(L){y=L,lt()},fontsReady:fi,get data(){return w}}}var ws=window.everlightGift;delete window.everlightGift;var hx=window.everlightStrokeMedians;delete window.everlightStrokeMedians;var ux=document.getElementById("app");if(ws?.card&&ws.folderPaths&&hx&&document.getElementById("gift-css").sheet&&Object.values(qu).every(e=>ws.fonts?.[e])){let e=Am(ws.fonts,ws.folderPaths),t=Xr(ws.card),n=ws.folderPaths["custom-background"]?e.url("custom-background"):void 0,i=ws.folderPaths["custom-music"]?e.url("custom-music"):void 0;cx(ux,t,e,{custom:{background:n,music:i},medians:hx,autoplay:!0,hosted:!!ws.hosted}),ux.setAttribute("data-gift-ready","");let s=t.background==="custom"?n:e.url(Wr[t.background]);for(let r of[s,...t.photos.map(o=>e.url(o))])Promise.resolve(r).then(o=>{let a=new Image;a.onerror=()=>window.dispatchEvent(new Event("everlight:incomplete")),a.src=o});if(location.protocol==="http:"&&location.hostname==="127.0.0.1"){let r=()=>fetch("./_keepalive",{method:"HEAD",cache:"no-store"}).catch(()=>{}),o,a=()=>{clearInterval(o),r(),o=setInterval(r,25e3)};window.addEventListener("pageshow",a),window.addEventListener("pagehide",()=>clearInterval(o)),document.addEventListener("visibilitychange",()=>{document.hidden||r()}),a()}}})();
