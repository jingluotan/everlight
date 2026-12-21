(()=>{var x_=Object.defineProperty;var P0=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var v_=(e,t)=>{for(var n in t)x_(e,n,{get:t[n],enumerable:!0})};function il(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=Eo,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function Sr(){throw Error("Invalid UTF8")}function k0(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}function Xg(e){if(T_)e=(A_||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){let r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function qg(e){Eo.setTimeout((()=>{throw e}),0)}function O0(){var e=Eo.navigator;return e&&(e=e.userAgent)?e:""}function zc(e){return zc[" "](e),e}function C_(e){let t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);let i=new Uint8Array(n),s=0;return(function(r,o){function a(c){for(;l<r.length;){let h=r.charAt(l++),f=ja[h];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}$g();let l=0;for(;;){let c=a(-1),h=a(0),f=a(64),u=a(64);if(u===64&&c===-1)break;o(c<<2|h>>4),f!=64&&(o(h<<4&240|f>>2),u!=64&&o(f<<6&192|u))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function $g(){if(!ja){ja={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=e.concat(t[n].split(""));Yg[n]=i;for(let s=0;s<i.length;s++){let r=i[s];ja[r]===void 0&&(ja[r]=s)}}}}function P_(e){return L_[e]||""}function jg(e){if(!Zg)return C_(e);e=G0.test(e)?e.replace(G0,P_):e,e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Pf(e){return R_&&e!=null&&e instanceof Uint8Array}function Ir(){return I_||=new Hi(null,Co)}function If(e){Qg(Co);var t=e.g;return(t=t==null||Pf(t)?t:typeof t=="string"?jg(t):null)==null?t:e.g=t}function Qg(e){if(e!==Co)throw Error("illegal external caller")}function Jg(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function cf(e){return Jg(e=Error(e),"warning"),e}function Ro(e,t){if(e!=null){var n=D_??={},i=n[e]||0;i>=t||(n[e]=i+1,Jg(e=Error(),"incident"),qg(e))}}function zo(){return typeof BigInt=="function"}function Wi(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}function cl(e,t){Go||Ft in e||t1(e,Kg),e[Ft]|=t}function Je(e,t){Go||Ft in e||t1(e,Kg),e[Ft]=t}function hl(e){return cl(e,34),e}function sl(e){return cl(e,8192),e}function Hn(e,t){return t===void 0?e.h!==Dr&&!!(2&(0|e.v[Ft])):!!(2&t)&&e.h!==Dr}function Df(e,t){if(e!=null){if(typeof e=="string")e=e?new Hi(e,Co):Ir();else if(e.constructor!==Hi)if(Pf(e))e=e.length?new Hi(new Uint8Array(e),Co):Ir();else{if(!t)throw Error();e=void 0}}return e}function e1(e,t,n){let i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(let a in e)!isNaN(a)&&n(+a,e[a])}}function Vo(e){return 128&e?n1:void 0}function Gc(e){return e.Na=!0,e}function Vn(e){var t=e;if(X0(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(O_(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Vc?BigInt(e):e=z_(e)?e?"1":"0":X0(e)?e.trim()||"0":String(e)}function q0(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}function Y0(e){let t=e>>>0;Re=t,Xe=(e-t)/4294967296>>>0}function Io(e){if(e<0){Y0(-e);let[t,n]=kf(Re,Xe);Re=t>>>0,Xe=n>>>0}else Y0(e)}function Ff(e){let t=q_||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),Xe=0,Re=t.getUint32(0,!0)}function df(e,t){let n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:rl(e,t)}function Y_(e,t){return Vn(zo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):rl(e,t))}function Uf(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=df(e,t))=="number"?n?-e:e:n?"-"+e:e}function i1(e,t){return zo()?Vn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Vn(Nf(e,t))}function rl(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else zo()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+$0(n)+$0(e));return n}function $0(e){return e=String(e),"0000000".slice(e.length)+e}function Nf(e,t){if(2147483648&t)if(zo())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=kf(e,t);e="-"+rl(n,i)}else e=rl(e,t);return e}function Hc(e){if(e.length<16)Io(Number(e));else if(zo())e=BigInt(e),Re=Number(e&BigInt(4294967295))>>>0,Xe=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Xe=Re=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Xe*=1e6,Re=1e6*Re+r,Re>=4294967296&&(Xe+=Math.trunc(Re/4294967296),Xe>>>=0,Re>>>=0)}if(t){let[i,s]=kf(Re,Xe);Re=i,Xe=s}}}function kf(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function wi(e){return Array.prototype.slice.call(e)}function Qa(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Vi(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function ol(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function s1(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}function dl(e){switch(typeof e){case"bigint":return!0;case"number":return Wc(e);case"string":return j_.test(e);default:return!1}}function Ho(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Wc(e)?0|e:void 0}function r1(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Wc(e)?e>>>0:void 0}function o1(e){let t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(Hc(e),Nf(Re,Xe))}function Bf(e){return e=Do(e),Fr(e)||(Io(e),e=Uf(Re,Xe)),e}function a1(e){var t=Do(Number(e));return Fr(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),o1(e))}function l1(e){var t=Do(Number(e));return Fr(t)?Vn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),zo()?Vn(ul(64,BigInt(e))):Vn(o1(e)))}function c1(e){return Fr(e)?e=Vn(Bf(e)):(e=Do(e),Fr(e)?e=String(e):(Io(e),e=Nf(Re,Xe)),e=Vn(e)),e}function Q_(e){return e==null?e:typeof e=="bigint"?(uf(e)?e=Number(e):(e=ul(64,e),e=uf(e)?Number(e):String(e)),e):dl(e)?typeof e=="number"?Bf(e):a1(e):void 0}function Dc(e){let t=typeof e;return e==null?e:t==="bigint"?Vn(ul(64,e)):dl(e)?t==="string"?l1(e):c1(e):void 0}function h1(e){if(typeof e!="string")throw Error();return e}function fl(e){if(e!=null&&typeof e!="string")throw Error();return e}function cn(e){return e==null||typeof e=="string"?e:void 0}function Of(e,t,n,i){return e!=null&&e[Lo]===Po?e:Array.isArray(e)?((i=(n=0|e[Ft])|32&i|2&i)!==n&&Je(e,i),new t(e)):(n?2&i?((e=t[V0])||(hl((e=new t).v),e=t[V0]=e),t=e):t=new t:t=void 0,t)}function J_(e,t,n){if(t)t:{if(!dl(t=e))throw cf("int64");switch(typeof t){case"string":t=l1(t);break t;case"bigint":t=Vn(ul(64,t));break t;default:t=c1(t)}}else t=Dc(e);return(e=t)==null?n?Z_:void 0:e}function Z0(e){return e}function Kd(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}function n3(e,t,n,i,s,r){return e=Of(e,i,n,r),s&&(e=Gf(e)),e}function i3(e){return[e,this.get(e)]}function j0(){return s3||=new gs(hl([]),void 0,void 0,void 0,K_)}function Xc(e){return Gn?e[Gn]:void 0}function Fc(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}function o3(e,t){t<100||Ro(N_,1)}function qc(e,t,n,i){let s=i!==void 0;i=!!i;var r,o=Gn;!s&&Go&&o&&(r=e[o])&&Fc(r,o3),o=[];var a=e.length;let l;r=4294967295;let c=!1,h=!!(64&t),f=h?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-f+f)),t=void 0;for(var u=0;u<a;u++){let d=e[u];if(d!=null&&(d=n(d,i))!=null)if(h&&u>=r){let p=u-f;(t??={})[p]=d}else o[u]=d}if(l)for(let d in l){if((a=l[d])==null||(a=n(a,i))==null)continue;let p;u=+d,h&&!Number.isNaN(u)&&(p=u+f)<r?o[p]=a:(t??={})[d]=a}return t&&(c?o.push(t):o[r]=t),s&&Gn&&(e=Xc(e))&&e instanceof ff&&(o[Gn]=(function(d){let p=new ff;return Fc(d,((v,g,m)=>{p[g]=wi(m)})),p.da=d.da,p})(e)),o}function a3(e){return e[0]=al(e[0]),e[1]=al(e[1]),e}function al(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return uf(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[Ft];return e.length===0&&1&t?void 0:qc(e,t,al)}if(e!=null&&e[Lo]===Po)return u1(e);if(e instanceof Hi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Zg){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),$g(),n=Yg[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof gs?e=e.size!==0?e.V(a3):void 0:void 0}return e}function u1(e){return qc(e=e.v,0|e[Ft],al)}function Er(e,t){return d1(e,t[0],t[1])}function d1(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[Ft],B0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(B0)throw Error("carr");Ro(k_,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Je(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;let l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Je(e,64|s|i),e}function h3(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[Ft];return e.length===0&&1&n?void 0:Q0(e,n,t)}if(e!=null&&e[Lo]===Po)return J0(e);if(e instanceof gs){if(2&(t=e.J))return e;if(!e.size)return;if(n=hl(e.V()),e.K)for(e=0;e<n.length;e++){let i=n[e],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Lo]===Po?J0(s):Array.isArray(s)?Q0(s,0|s[Ft],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Hi?e:void 0}function Q0(e,t,n){return 2&t||(!n||4096&t||16&t?e=Wo(e,t,!1,n&&!(16&t)):(cl(e,34),4&t&&Object.freeze(e))),e}function zf(e,t,n){return e=new e.constructor(t),n&&(e.h=Dr),e.m=Dr,e}function J0(e){let t=e.v,n=0|t[Ft];return Hn(e,n)?e:Vf(e,t,n)?zf(e,t):Wo(t,n)}function Wo(e,t,n,i){return i??=!!(34&t),e=qc(e,t,h3,i),i=32,n&&(i|=2),Je(e,t=16769217&t|i),e}function Gf(e){let t=e.v,n=0|t[Ft];return Hn(e,n)?Vf(e,t,n)?zf(e,t,!0):new e.constructor(Wo(t,n,!1)):e}function Xo(e){if(e.h!==Dr)return!1;var t=e.v;return cl(t=Wo(t,0|t[Ft]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function qo(e){if(!Xo(e)&&Hn(e,0|e.v[Ft]))throw Error()}function Nr(e,t){t===void 0&&(t=0|e[Ft]),32&t&&!(4096&t)&&Je(e,4096|t)}function Vf(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Je(t,2|n),e.h=Dr,!0)}function Ee(e,t,n,i,s){if((t=xs(e.v,t,n,s))!==null||i&&e.m!==Dr)return t}function xs(e,t,n,i){if(t===-1)return null;let s=t+(n?0:-1),r=e.length-1,o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function Me(e,t,n,i){qo(e),je(e=e.v,0|e[Ft],t,n,i)}function je(e,t,n,i,s){let r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??=0|e[Ft])>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Ar(){return B_===void 0?2:4}function Tr(e,t,n,i,s){let r=e.v,o=0|r[Ft];i=Hn(e,o)?1:i,s=!!s||i===3,i===2&&Xo(e)&&(r=e.v,o=0|r[Ft]);let a=(e=Hf(r,t))===Ur?7:0|e[Ft],l=Wf(a,o);var c=!(4&l);if(c){4&l&&(e=wi(e),a=0,l=Rr(l,o),o=je(r,o,t,e));let h=0,f=0;for(;h<e.length;h++){let u=n(e[h]);u!=null&&(e[f++]=u)}f<h&&(e.length=f),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(Je(e,l),2&l&&Object.freeze(e)),f1(e,l,r,o,t,i,c,s)}function f1(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Cr(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Je(e,t),Object.freeze(e)):(r===2&&Cr(t)&&(e=wi(e),l=0,t=Rr(t,i),i=je(n,i,s,e)),Cr(t)||(a||(t|=16),t!==l&&Je(e,t))),2&t||!(4096&t||16&t)||Nr(n,i),e}function Hf(e,t,n){return e=xs(e,t,n),Array.isArray(e)?e:Ur}function Wf(e,t){return 2&t&&(e|=2),1|e}function Cr(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function p1(e){return Df(e,!0)}function m1(e){e=wi(e);for(let t=0;t<e.length;t++){let n=e[t]=wi(e[t]);Array.isArray(n[1])&&(n[1]=hl(n[1]))}return sl(e)}function Hs(e,t,n,i){qo(e),je(e=e.v,0|e[Ft],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Yo(e,t,n){if(2&t)throw Error();let i=Vo(t),s=Hf(e,n,i),r=s===Ur?7:0|s[Ft],o=Wf(r,t);return(2&o||Cr(o)||16&o)&&(o===r||Cr(o)||Je(s,o),s=wi(s),r=0,o=Rr(o,t),je(e,t,n,s,i)),o&=-13,o!==r&&Je(s,o),s}function tf(e,t){var n=ax;return qf(Xf(e=e.v),e,void 0,n)===t?t:-1}function Xf(e){if(Go)return e[Ya]??(e[Ya]=new Map);if(Ya in e)return e[Ya];let t=new Map;return Object.defineProperty(e,Ya,{value:t}),t}function g1(e,t,n,i,s){let r=Xf(e),o=qf(r,e,t,n,s);return o!==i&&(o&&(t=je(e,t,o,void 0,s)),r.set(n,i)),t}function qf(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];xs(t,a,s)!=null&&(r!==0&&(n=je(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Yf(e,t,n){let i=0|e[Ft],s=Vo(i),r=xs(e,n,s),o;if(r!=null&&r[Lo]===Po){if(!Hn(r))return Xo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[Ft];2&a&&(o=Wo(o,a))}return o=Er(o,t),o!==r&&je(e,i,n,o,s),o}function x1(e,t,n,i,s){let r=!1;if((i=xs(e,i,s,(o=>{let a=Of(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Hn(i)&&Nr(e,t),i}function de(e,t,n,i){let s=e.v,r=0|s[Ft];if((t=x1(s,r,t,n,i))==null)return t;if(r=0|s[Ft],!Hn(e,r)){let o=Gf(t);o!==t&&(Xo(e)&&(s=e.v,r=0|s[Ft]),r=je(s,r,n,t=o,i),Nr(s,r))}return t}function v1(e,t,n,i,s,r,o,a){var l=Hn(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&Xo(e)&&(n=0|(t=e.v)[Ft]);var c=(e=Hf(t,s))===Ur?7:0|e[Ft],h=Wf(c,n);if(a=!(4&h)){var f=e,u=n;let d=!!(2&h);d&&(u|=2);let p=!d,v=!0,g=0,m=0;for(;g<f.length;g++){let x=Of(f[g],i,!1,u);if(x instanceof i){if(!d){let _=Hn(x);p&&=!_,v&&=_}f[m++]=x}}m<g&&(f.length=m),h|=4,h=v?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(Je(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Cr(h)&&(e=wi(e),h=Rr(h,n),n=je(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(f=i[c])!==(h=Gf(f))&&(i[c]=h);l|=8,Je(e,h=l=i.length?4096|l:-4097&l)}return f1(e,h,t,n,s,r,a,o)}function vs(e,t,n){let i=e.v;return v1(e,i,0|i[Ft],t,n,Ar(),!1,!0)}function y1(e){return e==null&&(e=void 0),e}function Ht(e,t,n,i,s){return Me(e,n,i=y1(i),s),i&&!Hn(i)&&Nr(e.v),e}function tl(e,t,n,i){t:{var s=i=y1(i);qo(e);let r=e.v,o=0|r[Ft];if(s==null){let a=Xf(r);if(qf(a,r,o,n)!==t)break t;a.set(n,0)}else o=g1(r,o,n,t);je(r,o,t,s)}i&&!Hn(i)&&Nr(e.v)}function Rr(e,t){return-273&(2&t?2|e:-3&e)}function $f(e,t,n,i){var s=i;qo(e),e=v1(e,i=e.v,0|i[Ft],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Ur?7:0|e[Ft],(s=Hn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&Je(e,n),s||Nr(i)}function ui(e,t,n){return Ho(Ee(e,t,void 0,n))}function _1(e){return(Lf?Ee(e,2,void 0,void 0,Dc):Dc(Ee(e,2)))??u3}function Ge(e,t){return Ee(e,t,void 0,void 0,Vi)??0}function ys(e,t,n){if(n!=null){if(typeof n!="number"||!Wc(n))throw cf("int32");n|=0}Me(e,t,n)}function zt(e,t,n){Me(e,t,Qa(n))}function Wn(e,t,n){Hs(e,t,fl(n),"")}function Uc(e,t,n){{qo(e);let o=e.v,a=0|o[Ft];if(n==null)je(o,a,t);else{var i=e=n===Ur?7:0|n[Ft],s=Cr(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=wi(n),i=0,e=Rr(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??(Lf?1024:0),s=0;s<n.length;s++){let l=n[s],c=h1(l);Object.is(l,c)||(r&&(n=wi(n),i=0,e=Rr(e,a),r=!1),n[s]=c)}e!==i&&(r&&(n=wi(n),e=Rr(e,a)),Je(n,e)),je(o,a,t,n)}}}function Yc(e,t,n){qo(e),Tr(e,t,cn,2,!0).push(h1(n))}function Zf(e,t){if(typeof e=="string")return new Mo(jg(e),t);if(Array.isArray(e))return new Mo(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Mo(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Mo(e,!1);if(e.constructor===Hi)return t=If(e)||new Uint8Array(0),new Mo(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Mo(e,!1);throw Error()}function Fo(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Lr(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function jf(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return Lr(e,n),!!(127&t)}throw Error()}function Xs(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Lr(e,n),s}function _s(e){return Xs(e)>>>0}function Nc(e){var t=e.h;let n=e.g;var i=t[n],s=t[n+1];let r=t[n+2];return t=t[n+3],Lr(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function d3(e){return Xs(e)}function Lr(e,t){if(e.g=t,t>e.l)throw Error()}function M1(e,t){if(t<0)throw Error();let n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function b1(e,t){if(t==0)return Ir();var n=M1(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):X_?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Ir():new Hi(n,Co)}function w1(e,t,n,i){if(kc.length){let s=kc.pop();return s.o(i),s.g.init(e,t,n,i),s}return new f3(e,t,n,i)}function S1(e){e.g.clear(),e.l=-1,e.h=-1,kc.length<100&&kc.push(e)}function A1(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=_s(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Cc(e){switch(e.h){case 0:e.h!=0?Cc(e):jf(e.g);break;case 1:Lr(e=e.g,e.g+8);break;case 2:if(e.h!=2)Cc(e);else{var t=_s(e.g);Lr(e=e.g,e.g+t)}break;case 5:Lr(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!A1(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Cc(e)}break;default:throw Error()}}function pl(e,t,n){let i=e.g.l;var s=_s(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function Qf(e){var t=_s(e.g),n=M1(e=e.g,t);if(e=e.h,S_){var i,s=e;(i=Jd)||(i=Jd=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Sc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Sc=!0}catch{Sc=!1}}throw!Sc&&(Jd=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?Sr():(a=e[r++],o<194||(192&a)!=128?(r--,Sr()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?Sr():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,Sr()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Sr():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Sr()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Sr(),n.length>=8192&&(l=k0(l,n),n.length=0)}r=k0(l,n)}return r}function T1(e){let t=_s(e.g);return b1(e.g,t)}function $c(e,t,n){var i=_s(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}function tg(e){return e?/^\d+$/.test(e)?(Hc(e),new pf(Re,Xe)):null:p3||=new pf(0,0)}function eg(e){return e?/^-?\d+$/.test(e)?(Hc(e),new mf(Re,Xe)):null:m3||=new mf(0,0)}function Ao(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function $o(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Zc(e,t){if(t>=0)$o(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Jf(e){var t=Re;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Uo(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function di(e,t,n){$o(e.g,8*t+n)}function Kf(e,t){return di(e,t,2),t=e.g.end(),Uo(e,t),t.push(e.h),t}function tp(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function jc(e,t,n){di(e,t,2),$o(e.g,n.length),Uo(e,e.g.end()),Uo(e,n)}function Bc(e,t,n,i){n!=null&&(t=Kf(e,t),i(n,e),tp(e,t))}function Xi(){let e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}function qi(e,t,n){var i=e.v;Gn&&Gn in i&&(i=i[Gn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}function Jc(e,t){return new Zo(e,t,ep)}function I1(e,t,n,i,s){Bc(e,n,N1(t,i),s)}function kr(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(f){switch(typeof f){case"boolean":return l3||=[0,void 0,!0];case"number":return f>0?void 0:f===0?c3||=[0,void 0]:[-f,void 0];case"string":return[0,f];case"object":return f}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,D1??=r,F1??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let f;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Zo?f=r:(f=x3,o--),f?.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){let u=a[l];c?n(s,l,f,c,u):t(s,l,f,u)}}return i[e]=s}function U1(e){return Array.isArray(e)?e[0]instanceof Zo?e:[v3,e]:[e,void 0]}function N1(e,t){return e instanceof Ut?e.v:Array.isArray(e)?Er(e,t):void 0}function sp(e,t,n,i){let s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function rp(e,t,n,i,s){let r=n.g,o,a;e[t]=(l,c,h)=>r(l,c,h,a||=kr(th,sp,rp,i).T,o||=op(i),s)}function op(e){let t=e[gf];if(t!=null)return t;let n=kr(th,sp,rp,e);return t=n.ma?(i,s)=>D1(i,s,n):(i,s)=>{for(;A1(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=_3(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Cc(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=b1(a.g,l);o=void 0,a=i,l&&((o=a[Gn]??(a[Gn]=new ff))[r]??(o[r]=[])).push(l)}}return(i=Xc(i))&&(i.da=n.qa[ig]),!0},e[gf]=t,e[ig]=y3.bind(e),t}function y3(e,t,n,i){var s=this[th];let r=this[gf],o=Er(void 0,s.T),a=Xc(e);if(a){var l=!1,c=s.ba;if(c){if(s=(h,f,u)=>{if(u.length!==0)if(c[f])for(let d of u){h=w1(d);try{l=!0,r(o,h)}finally{S1(h)}}else i?.(e,f,u)},t==null)Fc(a,s);else if(a!=null){let h=a[t];h&&s(a,t,h)}if(l){let h=0|e[Ft];if(2&h&&2048&h&&!n?.Ka)throw Error();let f=Vo(h),u=(d,p)=>{if(xs(e,d,f)!=null){if(n?.Qa===1)return;throw Error()}p!=null&&(h=je(e,h,d,p,f)),delete a[d]};t==null?e1(o,0|o[Ft],((d,p)=>{u(d,p)})):u(t,xs(o,t,f))}}}}function _3(e){let t=(e=U1(e))[0].g;if(e=e[1]){let n=op(e),i=kr(th,sp,rp,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function eh(e,t,n){e[t]=n.h}function nh(e,t,n,i){let s,r,o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||=kr(Kc,eh,nh,i).T,s||=k1(i))}function k1(e){let t=e[ng];if(!t){let n=kr(Kc,eh,nh,e);t=(i,s)=>B1(i,s,n),e[ng]=t}return t}function B1(e,t,n){e1(e,0|e[Ft],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=U1(l))[0].h;if(l=l[1]){let h=k1(l),f=kr(Kc,eh,nh,l).T;l=o.ma?F1(f,h):(u,d,p)=>c(u,d,p,f,h)}else l=c;return o[a]=l}})(n,i);r?r(t,s,i):i<500||Ro(hf,3)}})),(e=Xc(e))&&Fc(e,((i,s,r)=>{for(Uo(t,t.g.end()),i=0;i<r.length;i++)Uo(t,If(r[i])||new Uint8Array(0))}))}function jo(e,t){if(Array.isArray(t)){var n=0|t[Ft];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&Je(t,e),2&e&&Object.freeze(t),t}}function An(e,t,n){return new Zo(e,t,n)}function Qo(e,t,n){return new Zo(e,t,n)}function rn(e,t,n){je(e,0|e[Ft],t,n,Vo(0|e[Ft]))}function O1(e,t,n){(t=Vi(t))!=null&&(di(e,n,5),e=e.g,Ff(t),Jf(e))}function z1(e,t,n){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(ul(64,i));if(dl(i)){if(s==="string")return a1(i);if(s==="number")return Bf(i)}})(t),t!=null&&(typeof t=="string"&&eg(t),t!=null))switch(di(e,n,0),typeof t){case"number":e=e.g,Io(t),Ao(e,Re,Xe);break;case"bigint":n=BigInt.asUintN(64,t),n=new mf(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Ao(e.g,n.h,n.g);break;default:n=eg(t),Ao(e.g,n.h,n.g)}}function G1(e,t,n){(t=Ho(t))!=null&&t!=null&&(di(e,n,0),Zc(e.g,t))}function V1(e,t,n){(t=s1(t))!=null&&(di(e,n,0),e.g.g.push(t?1:0))}function H1(e,t,n){(t=cn(t))!=null&&jc(e,n,Xg(t))}function W1(e,t,n,i,s){Bc(e,n,N1(t,i),s)}function X1(e,t,n){(t=t==null||typeof t=="string"||t instanceof Hi?t:void 0)!=null&&jc(e,n,Zf(t,!0).buffer)}function q1(e,t,n){return(e.h===5||e.h===2)&&(t=Yo(t,0|t[Ft],n),e.h==2?$c(e,Nc,t):t.push(Nc(e.g)),!0)}function Yi(e,t){return new xf(e,t)}function $s(e,t){return(n,i)=>{{let r={ea:!0};i&&Object.assign(r,i),n=w1(n,void 0,void 0,r);try{let o=new e,a=o.v;op(t)(a,n);var s=o}finally{S1(n)}}return s}}function ih(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};B1(this.v,t,kr(Kc,eh,nh,e)),Uo(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}function ag(e){var t;return nf===void 0&&(nf=(function(){let n=null;if(!og)return n;try{let i=s=>s;n=og.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=nf)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function C3(e,...t){if(t.length===0)return ag(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return ag(n)}function Ce(e,t){Yc(e,3,t)}function oe(e,t){Yc(e,4,t)}function fi(e,t){$f(e,1,Dn,t)}function Le(e,t){Yc(e,10,t)}function me(e,t){Yc(e,15,t)}function Mf(e,t){return t=t?t.clone():new lp,e.displayNamesLocale!==void 0?Me(t,1,fl(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Me(t,1),e.maxResults!==void 0?ys(t,2,e.maxResults):"maxResults"in e&&Me(t,2),e.scoreThreshold!==void 0?zt(t,3,e.scoreThreshold):"scoreThreshold"in e&&Me(t,3),e.categoryAllowlist!==void 0?Uc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Me(t,4),e.categoryDenylist!==void 0?Uc(t,5,e.categoryDenylist):"categoryDenylist"in e&&Me(t,5),t}function Cx(e){let t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function mp(e,t=-1,n=""){return{categories:e.map((i=>({index:ui(i,1)??0??-1,score:Ge(i,2)??0,categoryName:cn(Ee(i,3))??""??"",displayName:cn(Ee(i,4))??""??""}))),headIndex:t,headName:n}}function eM(e){let t={classifications:vs(e,N3,1).map((n=>mp(de(n,ex,4)?.g()??[],ui(n,2)??0,cn(Ee(n,3))??"")))};return(function(n){return Q_(Lf?Ee(n,2,void 0,void 0,Dc):Ee(n,2))})(e)!=null&&(t.timestampMs=Cx(_1(e))),t}function Rx(e){var t=Tr(e,3,Vi,Ar()),n=Tr(e,2,Ho,Ar()),i=Tr(e,1,cn,Ar()),s=Tr(e,9,cn,Ar());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=de(e,sf,4)?.l())&&(r.boundingBox={originX:ui(t,1,Gs)??0,originY:ui(t,2,Gs)??0,width:ui(t,3,Gs)??0,height:ui(t,4,Gs)??0,angle:0}),de(e,sf,4)?.g().length)for(let o of de(e,sf,4).g())r.keypoints.push({x:Ee(o,1,void 0,Gs,Vi)??0,y:Ee(o,2,void 0,Gs,Vi)??0,score:Ee(o,4,void 0,Gs,Vi)??0,label:cn(Ee(o,3,void 0,Gs))??""});return r}function oh(e){let t=[];for(let n of vs(e,rx,1))t.push({x:Ge(n,1)??0,y:Ge(n,2)??0,z:Ge(n,3)??0,visibility:Ge(n,4)??0});return t}function nl(e){let t=[];for(let n of vs(e,sx,1))t.push({x:Ge(n,1)??0,y:Ge(n,2)??0,z:Ge(n,3)??0,visibility:Ge(n,4)??0});return t}function vg(e){return Array.from(e,(t=>t>127?t-256:t))}function yg(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}async function Lx(){if(Ac===void 0)try{await WebAssembly.instantiate(nM),Ac=!0}catch{Ac=!1}return Ac}async function $a(e,t=C3``){let n=await Lx()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}function Px(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function _g(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;await self.import(e.toString())}}function Ix(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function kt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Mg(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=Ix(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function bg(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function Oi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Vs(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}async function iM(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await _g(r),!self.ModuleFactory||o&&(await _g(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function of(e,t){let n=de(e.baseOptions,Oc,1)||new Oc;typeof t=="string"?(Me(n,2,fl(t)),Me(n,1)):t instanceof Uint8Array&&(Me(n,1,Df(t,!1)),Me(n,2)),Ht(e.baseOptions,0,1,n)}function wg(e){try{let t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function Ct(e,t){e.C=Math.max(e.C,t)}function ah(e,t){e.B=new Dn,Wn(e.B,2,"PassThroughCalculator"),Ce(e.B,"free_memory"),oe(e.B,"free_memory_unused_out"),Le(t,"free_memory"),fi(t,e.B)}function No(e,t){Ce(e.B,t),oe(e.B,t+"_unused_out")}function lh(e){e.g.addBoolToStream(!0,"free_memory",e.C)}function Sn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}function Sg(e,t,n){let i=e.g;if(n=Sn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Ag(e,t){let n=e.g,i=Sn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=Sn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=Sn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new wf(n,i,s,r)}function gp(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function xl(e,t,n,i){return gp(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Ag(e,!0)),n=e.u):(e.A||(e.A=Ag(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Ys(e,t,n){return gp(e,t),e=Sn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function ch(e,t,n){gp(e,t),e.B||(e.B=Sn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function xp(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}function ms(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Sf(e){var t=ms(e,1);if(!t){if(t=ms(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=ko(e);var n=vp(e);if(ch(n,i,Dx(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Dx(e){let t=ms(e,2);if(!t){let n=ko(e);t=Ux(e);let i=Sf(e),s=Fx(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Af(e)}return t}function ko(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Sn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Fx(e){if(e=ko(e),!Tc)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Tc=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Tc=e.R16F}return Tc}function vp(e){return e.l||(e.l=new Jo),e.l}function Ux(e){let t=ko(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=ms(e,2);return n||(n=Ys(vp(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Af(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function af(e){return{...oM,fillColor:(e=e||{}).color,...e}}function ps(e,t){return e instanceof Function?e(t):e}function Eg(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Za(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function ll(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Cg(e,t,n){if(t.R())n(t.N());else{let i=t.ka()?t.ia():t.ja();e.m=e.m??new Jo;let s=ll(e);n((e=new Ze([i],t.m,!1,s.canvas,e.m,t.width,t.height)).N()),e.close()}}function Rg(e,t,n,i){let s=(function(a){return a.g||(a.g=new sM),a.g})(e),r=ll(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;xl(s,r,!0,(()=>{(function(l,c,h,f){let u=l.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.I&&(function(d,p){if(d!==p)return!1;d=d.entries(),p=p.entries();for(let[g,m]of d){d=g;let x=m;var v=p.next();if(v.done)return!1;let[_,M]=v.value;if(v=M,d!==_||x[0]!==v[0]||x[1]!==v[1]||x[2]!==v[2]||x[3]!==v[3])return!1}return!!p.next().done})(l.I,f))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j);else{l.I=f;let d=Array(1024).fill(0);f.forEach(((p,v)=>{if(p.length!==4)throw Error(`Color at index ${v} is not a four-channel value.`);d[4*v]=p[0],d[4*v+1]=p[1],d[4*v+2]=p[2],d[4*v+3]=p[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(d))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function Lg(e,t,n,i){let s=ll(e),r=(function(l){return l.h||(l.h=new rM),l.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;xl(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.C),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}function Gi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Nx(e){var t=Gi(e,0);if(!t){t=Bo(e);let n=hh(e),i=new Uint8Array(e.width*e.height*4);ch(n,t,Lc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),xp(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Lc(e){let t=Gi(e,2);if(!t){let n=Bo(e);t=Pc(e);let i=Gi(e,1)||Nx(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Ja(e)}return t}function Bo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Sn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function hh(e){return e.l||(e.l=new Jo),e.l}function Pc(e){let t=Bo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Gi(e,2);return n||(n=Ys(hh(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Ja(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Pg(e){let t=Bo(e);return xl(hh(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}function Si(...e){return e.map((([t,n])=>({start:t,end:n})))}async function ce(e,t,n){return(async function(i,s,r,o){return iM(i,s,r,o)})(e,n.canvas??(Px()?void 0:document.createElement("canvas")),t,n)}function kx(e,t,n,i){if(e.U){let r=new ox;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");zt(r,1,(s.left+s.right)/2),zt(r,2,(s.top+s.bottom)/2),zt(r,4,s.right-s.left),zt(r,3,s.bottom-s.top)}else zt(r,1,.5),zt(r,2,.5),zt(r,4,1),zt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(zt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=Ix(t);n=Ge(r,3)*a/o,s=Ge(r,4)*o/a,zt(r,4,n),zt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function Ti(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");kx(e,t,n,e.C+1)}function $i(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");kx(e,t,n,i)}function Oo(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Ze([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}function Fg(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function Ug(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Ng(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function kg(e,t=!0){let n=[];for(let s of e){var i=sh(s);e=[];for(let r of i.g())i=t&&ui(r,1)!=null?ui(r,1)??0:-1,e.push({score:Ge(r,2)??0,index:i,categoryName:cn(Ee(r,3))??""??"",displayName:cn(Ee(r,4))??""??""});n.push(e)}return n}function Bg(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}function Og(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function zg(e){try{if(!e.D)return e.h;e.D(e.h)}finally{lh(e)}}function Ec(e,t){e=gl(e),t.push(oh(e))}function lM(e){let t=(function(n){return vs(n,Dn,1)})(e.ca()).filter((n=>(cn(Ee(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(de(t[0],Yn,7)?.j()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=cn(Ee(n,1))??""}))}function Gg(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Vg(e){try{let t=new Tf(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{lh(e)}}function Hg(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Wg(e){try{let t=new Cf(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{lh(e)}}var Eo,Sc,Jd,S_,A_,T_,lf,E_,B0,Rf,Lf,z0,Yg,ja,R_,Zg,G0,L_,Co,Hi,I_,D_,Go,F_,V0,Ya,Gn,U_,N_,hf,k_,Lo,H0,Kg,t1,Ft,Ur,W0,Po,Dr,Ic,B_,n1,O_,X0,z_,Vc,uf,G_,V_,H_,W_,X_,q_,Re,Xe,ul,$_,Fr,Wc,Do,Z_,j_,K_,t3,Ka,e3,gs,s3,ff,r3,l3,c3,u3,Gs,Mo,K0,f3,kc,pf,p3,mf,m3,ep,E1,np,ip,C1,R1,g3,Qc,L1,P1,Ut,Zo,x3,v3,Kc,th,gf,ng,ig,D1,F1,M3,b3,qe,w3,ap,S3,qs,ef,A3,sn,ml,So,Ve,Pr,gn,Ws,we,nn,ze,Y1,T3,E3,Xn,xf,sg,rg,nf,og,$1,R3,Z1,j1,Q1,lg,J1,K1,Yn,Qe,cg,Dn,el,hg,ug,$n,tx,L3,P3,ex,nx,sh,I3,D3,sf,ix,sx,To,rx,gl,F3,U3,ox,N3,k3,dg,B3,O3,ax,z3,lp,lx,fg,G3,pg,Rc,Oc,Ue,cx,Ye,rh,cp,V3,H3,hx,ux,vf,W3,bo,dx,X3,fx,hp,up,px,mg,mx,dp,gx,q3,Y3,$3,xx,vx,yx,fp,yf,_x,Z3,Mx,j3,bx,gg,wx,Q3,pp,Sx,rf,xg,J3,Ax,_f,Tx,K3,Ex,tM,Ac,nM,wo,bf,wf,Jo,sM,rM,Tc,Ze,Tg,oM,Pn,ln,Ig,aM,Dg,Ai,qn,li,yp,_p,Mp,Bx,bp,wp,Ox,Sp,zx,Gx,Fe,Ap,Bn,wn,Vx,Te,ci,On,Tf,In,Ef,zi,hi,Cf,zn,Hx=P0(()=>{Eo=typeof self<"u"?self:{};S_=typeof TextDecoder<"u",T_=typeof TextEncoder<"u";E_=il(610401301,!1),B0=il(748402147,!0),Rf=il(824648567,!0),Lf=il(824656860,il(1,!0));z0=Eo.navigator;lf=z0&&z0.userAgentData||null,zc[" "]=function(){};Yg={},ja=null;R_=typeof Uint8Array<"u",Zg=!(!(E_&&lf&&lf.brands.length>0)&&(O0().indexOf("Trident")!=-1||O0().indexOf("MSIE")!=-1))&&typeof btoa=="function",G0=/[-_.]/g,L_={"-":"+",_:"/",".":"="};Co={};Hi=class{h(){return new Uint8Array(If(this)||0)}constructor(e,t){if(Qg(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};Go=typeof Symbol=="function"&&typeof Symbol()=="symbol";F_=Wi("jas",void 0,!0),V0=Wi(void 0,"0di"),Ya=Wi(void 0,"1oa"),Gn=Wi(void 0,Symbol()),U_=Wi(void 0,"0ub"),N_=Wi(void 0,"0ubs"),hf=Wi(void 0,"0ubsb"),k_=Wi(void 0,"0actk"),Lo=Wi("m_m","Pa",!0),H0=Wi(),Kg={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},t1=Object.defineProperties,Ft=Go?F_:"Ga",W0=[];Je(W0,7),Ur=Object.freeze(W0);Po={};Dr={};Ic=class{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},B_=Object.freeze({});n1={};O_=Gc((e=>typeof e=="number")),X0=Gc((e=>typeof e=="string")),z_=Gc((e=>typeof e=="boolean")),Vc=typeof Eo.BigInt=="function"&&typeof Eo.BigInt(0)=="bigint";uf=Gc((e=>Vc?e>=V_&&e<=W_:e[0]==="-"?q0(e,G_):q0(e,H_))),G_=Number.MIN_SAFE_INTEGER.toString(),V_=Vc?BigInt(Number.MIN_SAFE_INTEGER):void 0,H_=Number.MAX_SAFE_INTEGER.toString(),W_=Vc?BigInt(Number.MAX_SAFE_INTEGER):void 0;X_=typeof Uint8Array.prototype.slice=="function",Re=0,Xe=0;ul=typeof BigInt=="function"?BigInt.asIntN:void 0,$_=typeof BigInt=="function"?BigInt.asUintN:void 0,Fr=Number.isSafeInteger,Wc=Number.isFinite,Do=Math.trunc,Z_=Vn(0);j_=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;K_={},t3=(function(){try{return zc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Ka=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},e3=t3?(Object.setPrototypeOf(Ka.prototype,Map.prototype),Object.defineProperties(Ka.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ka):class extends Map{constructor(){super()}};gs=class extends e3{constructor(e,t,n=Z0,i=Z0){super(),this.J=0|e[Ft],this.K=t,this.S=n,this.fa=this.K?n3:i;for(let s=0;s<e.length;s++){let r=e[s],o=n(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return sl(Array.from(super.entries(),e))}clear(){Kd(this),super.clear()}delete(e){return Kd(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new Ic(e,i3,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new Ic(e,gs.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return Kd(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};gs.prototype.toJSON=void 0;ff=class{},r3={Ka:!0};u3=Vn(0),Gs={};Mo=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};K0=[];f3=class{constructor(e,t,n,i){if(K0.length){let s=K0.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Zf(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},kc=[];pf=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};mf=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};ep=Xi(),E1=Xi(),np=Xi(),ip=Xi(),C1=Xi(),R1=Xi(),g3=Xi(),Qc=Xi(),L1=Xi(),P1=Xi();Ut=class{constructor(e,t){this.v=d1(e,t,void 0,2048)}toJSON(){return u1(this)}j(){var e=Q3,t=this.v,n=e.g,i=Gn;if(Go&&i&&t[i]?.[n]!=null&&Ro(U_,3),t=e.g,H0&&Gn&&H0===void 0&&(i=(n=this.v)[Gn])&&(i=i.da))try{i(n,t,r3)}catch(s){qg(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){let e=this.v,t=0|e[Ft];return Vf(this,e,t)?zf(this,e,!0):new this.constructor(Wo(e,t,!1))}};Ut.prototype[Lo]=Po,Ut.prototype.toString=function(){return this.v.toString()};Zo=class{constructor(e,t,n){this.g=e,this.h=t,e=ep,this.l=!!e&&n===e||!1}};x3=Jc((function(e,t,n,i,s){return e.h===2&&(pl(e,Yf(t,i,n),s),!0)}),I1),v3=Jc((function(e,t,n,i,s){return e.h===2&&(pl(e,Yf(t,i,n),s),!0)}),I1),Kc=Symbol(),th=Symbol(),gf=Symbol(),ng=Symbol(),ig=Symbol();M3=Vn(0);b3=Jc((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=wi(e=pl(e,Er([void 0,void 0],i),s)),s=Vo(i=0|t[Ft]),2&i)throw Error();let r=xs(t,n,s);if(r instanceof gs)(2&r.J)!=0?(r=r.V(),r.push(e),je(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[Ft];8192&o||Je(r,o|=8192),2&o&&(r=m1(r),je(t,i,n,r,s)),r.push(e)}else je(t,i,n,sl([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof gs)t.forEach(((r,o)=>{Bc(e,n,Er([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Bc(e,n,Er(o,i),s)}sl(t)}}));qe=An((function(e,t,n){return e.h===5&&(rn(t,n,Nc(e.g)),!0)}),O1,Qc),w3=Qo(q1,(function(e,t,n){if((t=jo(Vi,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(di(i,s,5),i=i.g,Ff(r),Jf(i))}}),Qc),ap=Qo(q1,(function(e,t,n){if((t=jo(Vi,t))!=null&&t.length){di(e,n,2),$o(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Ff(t[i]),Jf(n)}}),Qc),S3=An((function(e,t,n){return e.h===5&&(rn(t,n,(e=Nc(e.g))===0?void 0:e),!0)}),O1,Qc),qs=An((function(e,t,n){return Rf?(e.h!==0?e=!1:(rn(t,n,Fo(e.g,i1)),e=!0),e):e.h===0&&(rn(t,n,Fo(e.g,Uf)),!0)}),z1,R1),ef=An((function(e,t,n){return Rf?(e.h!==0?t=!1:(rn(t,n,(e=Fo(e.g,i1))===M3?void 0:e),t=!0),t):e.h===0&&(rn(t,n,(e=Fo(e.g,Uf))===0?void 0:e),!0)}),z1,R1),A3=An((function(e,t,n){return Rf?(e.h!==0?e=!1:(rn(t,n,Fo(e.g,Y_)),e=!0),e):e.h===0&&(rn(t,n,Fo(e.g,df)),!0)}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String($_(64,i));if(dl(i)){if(s==="string")return s=Do(Number(i)),Fr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Hc(i),i=rl(Re,Xe))),i;if(s==="number")return(i=Do(i))>=0&&Fr(i)||(Io(i),i=df(Re,Xe)),i}})(t),t!=null&&(typeof t=="string"&&tg(t),t!=null))switch(di(e,n,0),typeof t){case"number":e=e.g,Io(t),Ao(e,Re,Xe);break;case"bigint":n=BigInt.asUintN(64,t),n=new pf(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Ao(e.g,n.h,n.g);break;default:n=tg(t),Ao(e.g,n.h,n.g)}}),g3),sn=An((function(e,t,n){return e.h===0&&(rn(t,n,Xs(e.g)),!0)}),G1,ip),ml=Qo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Yo(t,0|t[Ft],n),e.h==2?$c(e,Xs,t):t.push(Xs(e.g)),!0)}),(function(e,t,n){if((t=jo(Ho,t))!=null&&t.length){n=Kf(e,n);for(let i=0;i<t.length;i++)Zc(e.g,t[i]);tp(e,n)}}),ip),So=An((function(e,t,n){return e.h===0&&(rn(t,n,(e=Xs(e.g))===0?void 0:e),!0)}),G1,ip),Ve=An((function(e,t,n){return e.h===0&&(rn(t,n,jf(e.g)),!0)}),V1,E1),Pr=An((function(e,t,n){return e.h===0&&(rn(t,n,(e=jf(e.g))===!1?void 0:e),!0)}),V1,E1),gn=Qo((function(e,t,n){return e.h===2&&(e=Qf(e),Yo(t,0|t[Ft],n).push(e),!0)}),(function(e,t,n){if((t=jo(cn,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&jc(i,s,Xg(r))}}),np),Ws=An((function(e,t,n){return e.h===2&&(rn(t,n,(e=Qf(e))===""?void 0:e),!0)}),H1,np),we=An((function(e,t,n){return e.h===2&&(rn(t,n,Qf(e)),!0)}),H1,np),nn=(function(e,t,n=ep){return new Zo(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Er(void 0,i),Yo(t,0|t[Ft],n).push(i),pl(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)W1(e,t[r],n,i,s);1&(e=0|t[Ft])||Je(t,1|e)}})),ze=Jc((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[Ft];return g1(t,o,r,n,Vo(o)),pl(e,t=Yf(t,i,n),s),!0}),W1),Y1=An((function(e,t,n){return e.h===2&&(rn(t,n,T1(e)),!0)}),X1,L1),T3=Qo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Yo(t,0|t[Ft],n),e.h==2?$c(e,_s,t):t.push(_s(e.g)),!0)}),(function(e,t,n){if((t=jo(r1,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(di(i,s,0),$o(i.g,r))}}),C1),E3=An((function(e,t,n){return e.h===0&&(rn(t,n,(e=_s(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=r1(t))!=null&&t!=null&&(di(e,n,0),$o(e.g,t))}),C1),Xn=An((function(e,t,n){return e.h===0&&(rn(t,n,Xs(e.g)),!0)}),(function(e,t,n){(t=Ho(t))!=null&&(t=parseInt(t,10),di(e,n,0),Zc(e.g,t))}),P1),xf=class{constructor(t,n){var i=Yn;this.g=t,this.h=n,this.m=de,this.j=Ht,this.defaultValue=void 0,this.l=i.Oa!=null?n1:void 0}register(){zc(this)}};sg=class extends Ut{constructor(e){super(e)}},rg=[0,Ws,An((function(e,t,n){return e.h===2&&(rn(t,n,(e=T1(e))===Ir()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Ut){let i=t.Ra;return void(i?(t=i(t),t!=null&&jc(e,n,Zf(t,!0).buffer)):Ro(hf,3))}if(Array.isArray(t))return void Ro(hf,3)}X1(e,t,n)}),L1)],og=globalThis.trustedTypes;$1=[0,sn,Xn,Ve,-1,ml,Xn,-1,Ve],R3=class extends Ut{constructor(e){super(e)}},Z1=[0,Ve,we,Ve,Xn,-1,Qo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Yo(t,0|t[Ft],n),e.h==2?$c(e,d3,t):t.push(Xs(e.g)),!0)}),(function(e,t,n){if((t=jo(Ho,t))!=null&&t.length){n=Kf(e,n);for(let i=0;i<t.length;i++)Zc(e.g,t[i]);tp(e,n)}}),P1),we,-1,[0,Ve,-1],Xn,Ve,-1],j1=[0,3,Ve,-1,2,[0,sn],[0,Xn,Ve],[0,we,-1],[0]],Q1=[0,we,-2],lg=class extends Ut{constructor(e){super(e)}},J1=[0],K1=[0,sn,Ve,1,Ve,-4],Yn=class extends Ut{constructor(e){super(e,2)}},Qe={};Qe[336783863]=[0,we,Ve,-1,sn,[0,[1,2,3,4,5,6,7,8,9],ze,J1,ze,Z1,ze,Q1,ze,K1,ze,$1,ze,[0,we,-2],ze,[0,we,Xn],ze,j1,ze,[0,Xn,-1,Ve]],[0,we],Ve,[0,[1,3],[2,4],ze,[0,ml],-1,ze,[0,gn],-1,nn,[0,we,-1]],we];cg=[0,ef,-1,Pr,-3,ef,ml,Ws,So,ef,-1,Pr,So,Pr,-2,Ws];Dn=class extends Ut{constructor(e){super(e,500)}o(e){return Ht(this,0,7,e)}},el=[-1,{}],hg=[0,we,1,el],ug=[0,we,gn,el];$n=class extends Ut{constructor(e){super(e,500)}o(e){return Ht(this,0,1001,e)}},tx=[-500,nn,[-500,Ws,-1,gn,-3,[-2,Qe,Ve],nn,rg,So,-1,hg,ug,nn,[0,Ws,Pr],Ws,cg,So,gn,987,gn],4,nn,[-500,we,-1,[-1,{}],998,we],nn,[-500,we,gn,-1,[-2,{},Ve],997,gn,-1],So,nn,[-500,we,gn,el,998,gn],gn,So,hg,ug,nn,[0,Ws,-1,el],gn,-2,cg,Ws,-1,Pr,[0,Pr,E3],978,el,nn,rg];$n.prototype.g=ih(tx);L3=$s($n,tx),P3=class extends Ut{constructor(e){super(e)}},ex=class extends Ut{constructor(e){super(e)}g(){return vs(this,P3,1)}},nx=[0,nn,[0,sn,qe,we,-1]],sh=$s(ex,nx),I3=class extends Ut{constructor(e){super(e)}},D3=class extends Ut{constructor(e){super(e)}},sf=class extends Ut{constructor(e){super(e)}l(){return de(this,I3,2)}g(){return vs(this,D3,5)}},ix=$s(class extends Ut{constructor(e){super(e)}},[0,gn,ml,ap,[0,Xn,[0,sn,-3],[0,qe,-3],[0,sn,-1,[0,nn,[0,sn,-2]]],nn,[0,qe,-1,we,qe]],we,-1,qs,nn,[0,sn,qe],gn,qs]),sx=class extends Ut{constructor(e){super(e)}},To=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,qe,-4]]),rx=class extends Ut{constructor(e){super(e)}},gl=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,qe,-4]]),F3=class extends Ut{constructor(e){super(e)}},U3=[0,sn,-1,ap,Xn],ox=class extends Ut{constructor(e){super(e)}};ox.prototype.g=ih([0,qe,-4,qs]);N3=class extends Ut{constructor(e){super(e)}},k3=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,1,sn,we,nx],qs]),dg=class extends Ut{constructor(e){super(e)}},B3=class extends Ut{constructor(e){super(e)}na(){let e=Ee(this,1,void 0,void 0,p1);return e??Ir()}},O3=class extends Ut{constructor(e){super(e)}},ax=[1,2],z3=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,ax,ze,[0,ap],ze,[0,Y1],sn,we],qs]),lp=class extends Ut{constructor(e){super(e)}},lx=[0,we,sn,qe,gn,-1],fg=class extends Ut{constructor(e){super(e)}},G3=[0,Ve,-1],pg=class extends Ut{constructor(e){super(e)}},Rc=[1,2,3,4,5,6],Oc=class extends Ut{constructor(e){super(e)}g(){return Ee(this,1,void 0,void 0,p1)!=null}l(){return cn(Ee(this,2))!=null}},Ue=class extends Ut{constructor(e){super(e)}g(){return s1(Ee(this,2))??!1}},cx=[0,Y1,we,[0,sn,qs,-1],[0,A3,qs]],Ye=[0,cx,Ve,[0,Rc,ze,K1,ze,Z1,ze,$1,ze,J1,ze,Q1,ze,j1],Xn],rh=class extends Ut{constructor(e){super(e)}},cp=[0,Ye,qe,-1,sn],V3=Yi(502141897,rh);Qe[502141897]=cp;H3=$s(class extends Ut{constructor(e){super(e)}},[0,[0,Xn,-1,w3,T3],U3]),hx=class extends Ut{constructor(e){super(e)}},ux=class extends Ut{constructor(e){super(e)}},vf=[0,Ye,qe,[0,Ye],Ve],W3=Yi(508968150,ux);Qe[508968150]=[0,Ye,cp,vf,qe,[0,[0,cx]]],Qe[508968149]=vf;bo=class extends Ut{constructor(e){super(e)}l(){return de(this,lp,2)}g(){Me(this,2)}},dx=[0,Ye,lx];Qe[478825465]=dx;X3=class extends Ut{constructor(e){super(e)}},fx=class extends Ut{constructor(e){super(e)}},hp=class extends Ut{constructor(e){super(e)}},up=class extends Ut{constructor(e){super(e)}},px=class extends Ut{constructor(e){super(e)}},mg=[0,Ye,[0,Ye],dx,-1],mx=[0,Ye,qe,sn],dp=[0,Ye,qe],gx=[0,Ye,mx,dp,qe],q3=Yi(479097054,px);Qe[479097054]=[0,Ye,gx,mg],Qe[463370452]=mg,Qe[464864288]=mx;Y3=Yi(462713202,up);Qe[462713202]=gx,Qe[474472470]=dp;$3=class extends Ut{constructor(e){super(e)}},xx=class extends Ut{constructor(e){super(e)}},vx=class extends Ut{constructor(e){super(e)}},yx=class extends Ut{constructor(e){super(e)}},fp=[0,Ye,qe,-1,sn],yf=[0,Ye,qe,Ve];yx.prototype.g=ih([0,Ye,dp,[0,Ye],cp,vf,fp,yf]);_x=class extends Ut{constructor(e){super(e)}},Z3=Yi(456383383,_x);Qe[456383383]=[0,Ye,lx];Mx=class extends Ut{constructor(e){super(e)}},j3=Yi(476348187,Mx);Qe[476348187]=[0,Ye,G3];bx=class extends Ut{constructor(e){super(e)}},gg=class extends Ut{constructor(e){super(e)}},wx=[0,Xn,-1],Q3=Yi(458105876,class extends Ut{constructor(e){super(e)}g(){let e;var t=this.v;let n=0|t[Ft];return e=Hn(this,n),t=(function(i,s,r,o){var a=gg;!o&&Xo(i)&&(r=0|(s=i.v)[Ft]);var l=xs(s,2);if(i=!1,l==null){if(o)return j0();l=[]}else if(l.constructor===gs){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Ft])):l=[];if(o){if(!l.length)return j0();i||(i=!0,hl(l))}else i&&(i=!1,sl(l),l=m1(l));return!i&&32&r&&cl(l,32),r=je(s,r,2,o=new gs(l,a,J_,void 0)),i||Nr(s,r),o})(this,t,n,e),!e&&gg&&(t.ra=!0),t}});Qe[458105876]=[0,wx,b3,[!0,qs,[0,we,-1,gn]],[0,ml,Ve,Xn]];pp=class extends Ut{constructor(e){super(e)}},Sx=Yi(458105758,pp);Qe[458105758]=[0,Ye,we,wx];rf=class extends Ut{constructor(e){super(e)}},xg=[0,S3,-1,Pr],J3=class extends Ut{constructor(e){super(e)}},Ax=class extends Ut{constructor(e){super(e)}},_f=[1,2];Ax.prototype.g=ih([0,_f,ze,xg,ze,[0,nn,xg]]);Tx=class extends Ut{constructor(e){super(e)}},K3=Yi(443442058,Tx);Qe[443442058]=[0,Ye,we,sn,qe,gn,-1,Ve,qe],Qe[514774813]=fp;Ex=class extends Ut{constructor(e){super(e)}},tM=Yi(516587230,Ex);Qe[516587230]=[0,Ye,fp,yf,qe],Qe[518928384]=yf;nM=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);wo=class{};wo.forVisionTasks=function(e){return $a("vision",e)},wo.forTextTasks=function(e){return $a("text",e)},wo.forGenAiExperimentalTasks=function(e){return $a("genai_experimental",e)},wo.forGenAiTasks=function(e){return $a("genai",e)},wo.forAudioTasks=function(e){return $a("audio",e)},wo.isSimdSupported=function(){return Lx()};bf=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(de(this.baseOptions,Oc,1)?.g()||de(this.baseOptions,Oc,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=de(i.baseOptions,pg,3);if(!r){var o=r=new pg,a=new lg;tl(o,4,Rc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new R3,tl(s,2,Rc,o)):(s=r,o=new lg,tl(s,4,Rc,o))),Ht(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),of(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)of(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{of(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=L3(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,wg(this)}finishProcessing(){this.g.finishProcessing(),wg(this)}close(){this.B=void 0,this.g.closeGraph()}};bf.prototype.close=bf.prototype.close;wf=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};Jo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=Sn(e.createProgram(),"Failed to create WebGL program"),this.X=Sg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Sg(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},sM=class extends Jo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=Ys(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=Ys(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.P=Sn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Sn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Sn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.M,0),e.uniform1i(this.P,1),e.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},rM=class extends Jo{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=Ys(this,e),e.activeTexture(e.TEXTURE2),this.C=Ys(this,e)}m(){super.m();let e=this.g;this.M=Sn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Sn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Sn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.M,1),e.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};Ze=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Tg===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!ms(this,0)}ka(){return!!ms(this,1)}R(){return!!ms(this,2)}ja(){return(t=ms(e=this,0))||(t=Sf(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return Sf(this)}N(){return Dx(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=ko(this),s=vp(this);i.activeTexture(i.TEXTURE1),n=Ys(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Fx(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ch(s,i,n),xl(s,i,!1,(()=>{Ux(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Af(this)})),xp(s),Af(this)}}e.push(n)}return new Ze(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&ko(this).deleteTexture(ms(this,2)),Tg=-1}};Ze.prototype.close=Ze.prototype.close,Ze.prototype.clone=Ze.prototype.clone,Ze.prototype.getAsWebGLTexture=Ze.prototype.N,Ze.prototype.getAsFloat32Array=Ze.prototype.ia,Ze.prototype.getAsUint8Array=Ze.prototype.ja,Ze.prototype.hasWebGLTexture=Ze.prototype.R,Ze.prototype.hasFloat32Array=Ze.prototype.ka,Ze.prototype.hasUint8Array=Ze.prototype.Fa;Tg=250,oM={color:"white",lineWidth:4,radius:6};Pn=class{constructor(e,t){typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}ya(e,t){if(e){var n=Za(this);t=af(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=ps(t.fillColor,{index:s,from:r}),n.strokeStyle=ps(t.color,{index:s,from:r}),n.lineWidth=ps(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,ps(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}xa(e,t,n){if(e&&t){var i=Za(this);n=af(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=ps(n.color,{index:r,from:t,to:a}),i.lineWidth=ps(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(e,t){let n=Za(this);t=af(t),n.save(),n.beginPath(),n.lineWidth=ps(t.lineWidth,{}),n.strokeStyle=ps(t.color,{}),n.fillStyle=ps(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}va(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=ll(i);Cg(i,s,(l=>{Rg(i,l,r,o),(l=Za(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,n,t):Rg(this,e.N(),n,t)}wa(e,t,n){this.l?(function(i,s,r,o){let a=ll(i);Cg(i,s,(l=>{Lg(i,l,r,o),(l=Za(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,t,n):Lg(this,e.N(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};Pn.prototype.close=Pn.prototype.close,Pn.prototype.drawConfidenceMask=Pn.prototype.wa,Pn.prototype.drawCategoryMask=Pn.prototype.va,Pn.prototype.drawBoundingBox=Pn.prototype.ua,Pn.prototype.drawConnectors=Pn.prototype.xa,Pn.prototype.drawLandmarks=Pn.prototype.ya,Pn.lerp=function(e,t,n,i,s){return Eg(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},Pn.clamp=Eg;ln=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--Ig===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Gi(this,0)}la(){return!!Gi(this,1)}R(){return!!Gi(this,2)}Ca(){return Nx(this)}Ba(){var e=Gi(this,1);return e||(Lc(this),Pc(this),e=Pg(this),Ja(this),this.g.push(e),this.j=!0),e}N(){return Lc(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Bo(this),s=hh(this);i.activeTexture(i.TEXTURE1),n=Ys(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ch(s,i,n),xl(s,i,!1,(()=>{Pc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ja(this)})),xp(s),Ja(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Lc(this),Pc(this),n=Pg(this),Ja(this)}e.push(n)}return new ln(e,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Gi(this,1).close(),this.m&&Bo(this).deleteTexture(Gi(this,2)),Ig=-1}};ln.prototype.close=ln.prototype.close,ln.prototype.clone=ln.prototype.clone,ln.prototype.getAsWebGLTexture=ln.prototype.N,ln.prototype.getAsImageBitmap=ln.prototype.Ba,ln.prototype.getAsImageData=ln.prototype.Ca,ln.prototype.hasWebGLTexture=ln.prototype.R,ln.prototype.hasImageBitmap=ln.prototype.la,ln.prototype.hasImageData=ln.prototype.Ea;Ig=250;aM=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Dg=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Px()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),kt(this,i||"input_audio",(r=>{kt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){Oi(this,"__graph_config__",(t=>{e(t)})),kt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),kt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){kt(this,t,(i=>{let[s,r]=Mg(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){kt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){kt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){kt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){kt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){kt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){kt(this,t,(i=>{kt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){kt(this,t,(i=>{bg(this,Object.keys(e),(s=>{bg(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){kt(this,n,(s=>{kt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){kt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){kt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)kt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){kt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){kt(this,t,(n=>{kt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){kt(this,n,(i=>{kt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){kt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)kt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Oi(this,e,t),kt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Vs(this,e,t),kt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Oi(this,e,t),kt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Vs(this,e,t),kt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Oi(this,e,t),kt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Vs(this,e,t),kt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Oi(this,e,t),kt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Vs(this,e,t),kt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Oi(this,e,t),kt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Vs(this,e,t),kt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Oi(this,e,t),kt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Vs(this,e,t),kt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Oi(this,e,t),kt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Vs(this,e,t),kt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Oi(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),kt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Dg{get ga(){return this.i}pa(e,t,n){kt(this,t,(i=>{let[s,r]=Mg(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){Oi(this,e,t),kt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Vs(this,e,t),kt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}})),Ai=class extends aM{};qn=class extends bf{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new Jo}l(e,t=!0){if("runningMode"in e&&Me(this.baseOptions,2,ol(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};qn.prototype.close=qn.prototype.close;li=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ht(e=this.h=new rh,0,1,t=new Ue),zt(this.h,2,.5),zt(this.h,3,.3)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&zt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&zt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Ti(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},$i(this,e,n,t),this.j}m(){var e=new $n;Le(e,"image_in"),Le(e,"norm_rect_in"),me(e,"detections");let t=new Yn;qi(t,V3,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect_in"),oe(n,"DETECTIONS:detections"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=ix(r),this.j.detections.push(Rx(i));Ct(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};li.prototype.detectForVideo=li.prototype.G,li.prototype.detect=li.prototype.F,li.prototype.setOptions=li.prototype.o,li.createFromModelPath=async function(e,t){return ce(li,e,{baseOptions:{modelAssetPath:t}})},li.createFromModelBuffer=function(e,t){return ce(li,e,{baseOptions:{modelAssetBuffer:t}})},li.createFromOptions=function(e,t){return ce(li,e,t)};yp=Si([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),_p=Si([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Mp=Si([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Bx=Si([474,475],[475,476],[476,477],[477,474]),bp=Si([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),wp=Si([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Ox=Si([469,470],[470,471],[471,472],[472,469]),Sp=Si([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),zx=[...yp,..._p,...Mp,...bp,...wp,...Sp],Gx=Si([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Fe=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ht(e=this.h=new ux,0,1,t=new Ue),this.A=new hx,Ht(this.h,0,3,this.A),this.u=new rh,Ht(this.h,0,2,this.u),ys(this.u,4,1),zt(this.u,2,.5),zt(this.A,2,.5),zt(this.h,4,.5)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"numFaces"in e&&ys(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&zt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&zt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Fg(this),Ti(this,e,t),this.j}G(e,t,n){return Fg(this),$i(this,e,n,t),this.j}m(){var e=new $n;Le(e,"image_in"),Le(e,"norm_rect"),me(e,"face_landmarks");let t=new Yn;qi(t,W3,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),oe(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=gl(r),this.j.faceLandmarks.push(oh(i));Ct(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Ct(this,i)})),this.outputFaceBlendshapes&&(me(e,"blendshapes"),oe(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=sh(r),this.j.faceBlendshapes.push(mp(i.g()??[]));Ct(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Ct(this,i)}))),this.outputFacialTransformationMatrixes&&(me(e,"face_geometry"),oe(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=de(i=H3(r),F3,2))&&this.j.facialTransformationMatrixes.push({rows:ui(i,1)??0??0,columns:ui(i,2)??0??0,data:Tr(i,3,Vi,Ar()).slice()??[]});Ct(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Ct(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fe.prototype.detectForVideo=Fe.prototype.G,Fe.prototype.detect=Fe.prototype.F,Fe.prototype.setOptions=Fe.prototype.o,Fe.createFromModelPath=function(e,t){return ce(Fe,e,{baseOptions:{modelAssetPath:t}})},Fe.createFromModelBuffer=function(e,t){return ce(Fe,e,{baseOptions:{modelAssetBuffer:t}})},Fe.createFromOptions=function(e,t){return ce(Fe,e,t)},Fe.FACE_LANDMARKS_LIPS=yp,Fe.FACE_LANDMARKS_LEFT_EYE=_p,Fe.FACE_LANDMARKS_LEFT_EYEBROW=Mp,Fe.FACE_LANDMARKS_LEFT_IRIS=Bx,Fe.FACE_LANDMARKS_RIGHT_EYE=bp,Fe.FACE_LANDMARKS_RIGHT_EYEBROW=wp,Fe.FACE_LANDMARKS_RIGHT_IRIS=Ox,Fe.FACE_LANDMARKS_FACE_OVAL=Sp,Fe.FACE_LANDMARKS_CONTOURS=zx,Fe.FACE_LANDMARKS_TESSELATION=Gx;Ap=Si([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Bn=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ht(e=this.j=new px,0,1,t=new Ue),this.u=new up,Ht(this.j,0,2,this.u),this.D=new hp,Ht(this.u,0,3,this.D),this.A=new fx,Ht(this.u,0,2,this.A),this.h=new X3,Ht(this.j,0,3,this.h),zt(this.A,2,.5),zt(this.u,4,.5),zt(this.D,2,.5)}get baseOptions(){return de(this.j,Ue,1)}set baseOptions(e){Ht(this.j,0,1,e)}o(e){if(ys(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&zt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&zt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new bo,n=t,i=Mf(e.cannedGesturesClassifierOptions,de(this.h,bo,3)?.l());Ht(n,0,2,i),Ht(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&de(this.h,bo,3)?.g();return e.customGesturesClassifierOptions?(Ht(n=t=new bo,0,2,i=Mf(e.customGesturesClassifierOptions,de(this.h,bo,4)?.l())),Ht(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&de(this.h,bo,4)?.g(),this.l(e)}Ha(e,t){return Ug(this),Ti(this,e,t),Ng(this)}Ia(e,t,n){return Ug(this),$i(this,e,n,t),Ng(this)}m(){var e=new $n;Le(e,"image_in"),Le(e,"norm_rect"),me(e,"hand_gestures"),me(e,"hand_landmarks"),me(e,"world_hand_landmarks"),me(e,"handedness");let t=new Yn;qi(t,q3,this.j);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),oe(n,"HAND_GESTURES:hand_gestures"),oe(n,"LANDMARKS:hand_landmarks"),oe(n,"WORLD_LANDMARKS:world_hand_landmarks"),oe(n,"HANDEDNESS:handedness"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=gl(r);let o=[];for(let a of vs(i,rx,1))o.push({x:Ge(a,1)??0,y:Ge(a,2)??0,z:Ge(a,3)??0,visibility:Ge(a,4)??0});this.landmarks.push(o)}Ct(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=To(r);let o=[];for(let a of vs(i,sx,1))o.push({x:Ge(a,1)??0,y:Ge(a,2)??0,z:Ge(a,3)??0,visibility:Ge(a,4)??0});this.worldLandmarks.push(o)}Ct(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...kg(i,!1)),Ct(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...kg(i)),Ct(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Bn.prototype.recognizeForVideo=Bn.prototype.Ia,Bn.prototype.recognize=Bn.prototype.Ha,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=function(e,t){return ce(Bn,e,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(e,t){return ce(Bn,e,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(e,t){return ce(Bn,e,t)},Bn.HAND_CONNECTIONS=Ap;wn=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ht(e=this.h=new up,0,1,t=new Ue),this.u=new hp,Ht(this.h,0,3,this.u),this.j=new fx,Ht(this.h,0,2,this.j),ys(this.j,3,1),zt(this.j,2,.5),zt(this.u,2,.5),zt(this.h,4,.5)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"numHands"in e&&ys(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&zt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&zt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ti(this,e,t),Bg(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],$i(this,e,n,t),Bg(this)}m(){var e=new $n;Le(e,"image_in"),Le(e,"norm_rect"),me(e,"hand_landmarks"),me(e,"world_hand_landmarks"),me(e,"handedness");let t=new Yn;qi(t,Y3,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),oe(n,"LANDMARKS:hand_landmarks"),oe(n,"WORLD_LANDMARKS:world_hand_landmarks"),oe(n,"HANDEDNESS:handedness"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=gl(r),this.landmarks.push(oh(i));Ct(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=To(r),this.worldLandmarks.push(nl(i));Ct(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Ct(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let l of i){i=sh(l);let c=[];for(let h of i.g())c.push({score:Ge(h,2)??0,index:ui(h,1)??0??-1,categoryName:cn(Ee(h,3))??""??"",displayName:cn(Ee(h,4))??""??""});a.push(c)}o.call(r,...a),Ct(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wn.prototype.detectForVideo=wn.prototype.G,wn.prototype.detect=wn.prototype.F,wn.prototype.setOptions=wn.prototype.o,wn.createFromModelPath=function(e,t){return ce(wn,e,{baseOptions:{modelAssetPath:t}})},wn.createFromModelBuffer=function(e,t){return ce(wn,e,{baseOptions:{modelAssetBuffer:t}})},wn.createFromOptions=function(e,t){return ce(wn,e,t)},wn.HAND_CONNECTIONS=Ap;Vx=Si([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Te=class extends qn{constructor(e,t){super(new Ai(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ht(e=this.j=new yx,0,1,t=new Ue),this.I=new hp,Ht(this.j,0,2,this.I),this.W=new $3,Ht(this.j,0,3,this.W),this.u=new rh,Ht(this.j,0,4,this.u),this.O=new hx,Ht(this.j,0,5,this.O),this.A=new xx,Ht(this.j,0,6,this.A),this.M=new vx,Ht(this.j,0,7,this.M),zt(this.u,2,.5),zt(this.u,3,.3),zt(this.O,2,.5),zt(this.A,2,.5),zt(this.A,3,.3),zt(this.M,2,.5),zt(this.I,2,.5)}get baseOptions(){return de(this.j,Ue,1)}set baseOptions(e){Ht(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&zt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&zt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&zt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&zt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&zt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&zt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&zt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,Og(this),Ti(this,e,i),zg(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,Og(this),$i(this,e,s,t),zg(this)}m(){var e=new $n;Le(e,"input_frames_image"),me(e,"pose_landmarks"),me(e,"pose_world_landmarks"),me(e,"face_landmarks"),me(e,"left_hand_landmarks"),me(e,"left_hand_world_landmarks"),me(e,"right_hand_landmarks"),me(e,"right_hand_world_landmarks");let t=new Yn,n=new sg;Wn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))Me(s,2,qc(r,0,al));else{if(!(typeof r=="string"||r instanceof Hi||Pf(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Hs(s,2,Df(r,!1),Ir())}})(n,this.j.g());let i=new Dn;Wn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),$f(i,8,sg,n),Ce(i,"IMAGE:input_frames_image"),oe(i,"POSE_LANDMARKS:pose_landmarks"),oe(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),oe(i,"FACE_LANDMARKS:face_landmarks"),oe(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),oe(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),oe(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),oe(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),fi(e,i),ah(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ec(s,this.h.poseLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=To(s),o.push(nl(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Ct(this,s)})),this.outputPoseSegmentationMasks&&(oe(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),No(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Oo(this,s,!0,!this.D)],Ct(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Ct(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ec(s,this.h.faceLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Ct(this,s)})),this.outputFaceBlendshapes&&(me(e,"extra_blendshapes"),oe(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=sh(s),o.push(mp(s.g()??[]))),Ct(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Ct(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ec(s,this.h.leftHandLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=To(s),o.push(nl(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ec(s,this.h.rightHandLandmarks),Ct(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Ct(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=To(s),o.push(nl(s)),Ct(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Ct(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Te.prototype.detectForVideo=Te.prototype.G,Te.prototype.detect=Te.prototype.F,Te.prototype.setOptions=Te.prototype.o,Te.createFromModelPath=function(e,t){return ce(Te,e,{baseOptions:{modelAssetPath:t}})},Te.createFromModelBuffer=function(e,t){return ce(Te,e,{baseOptions:{modelAssetBuffer:t}})},Te.createFromOptions=function(e,t){return ce(Te,e,t)},Te.HAND_CONNECTIONS=Ap,Te.POSE_CONNECTIONS=Vx,Te.FACE_LANDMARKS_LIPS=yp,Te.FACE_LANDMARKS_LEFT_EYE=_p,Te.FACE_LANDMARKS_LEFT_EYEBROW=Mp,Te.FACE_LANDMARKS_LEFT_IRIS=Bx,Te.FACE_LANDMARKS_RIGHT_EYE=bp,Te.FACE_LANDMARKS_RIGHT_EYEBROW=wp,Te.FACE_LANDMARKS_RIGHT_IRIS=Ox,Te.FACE_LANDMARKS_FACE_OVAL=Sp,Te.FACE_LANDMARKS_CONTOURS=zx,Te.FACE_LANDMARKS_TESSELATION=Gx;ci=class extends qn{constructor(e,t){super(new Ai(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ht(e=this.h=new _x,0,1,t=new Ue)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return Ht(this.h,0,2,Mf(e,de(this.h,lp,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},Ti(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},$i(this,e,n,t),this.j}m(){var e=new $n;Le(e,"input_image"),Le(e,"norm_rect"),me(e,"classifications");let t=new Yn;qi(t,Z3,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ce(n,"IMAGE:input_image"),Ce(n,"NORM_RECT:norm_rect"),oe(n,"CLASSIFICATIONS:classifications"),n.o(t),fi(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=eM(k3(i)),Ct(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ci.prototype.classifyForVideo=ci.prototype.ta,ci.prototype.classify=ci.prototype.sa,ci.prototype.setOptions=ci.prototype.o,ci.createFromModelPath=function(e,t){return ce(ci,e,{baseOptions:{modelAssetPath:t}})},ci.createFromModelBuffer=function(e,t){return ce(ci,e,{baseOptions:{modelAssetBuffer:t}})},ci.createFromOptions=function(e,t){return ce(ci,e,t)};On=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect",!0),this.h=new Mx,this.embeddings={embeddings:[]},Ht(e=this.h,0,1,t=new Ue)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){var t=this.h,n=de(this.h,fg,2);return n=n?n.clone():new fg,e.l2Normalize!==void 0?Me(n,1,ol(e.l2Normalize)):"l2Normalize"in e&&Me(n,1),e.quantize!==void 0?Me(n,2,ol(e.quantize)):"quantize"in e&&Me(n,2),Ht(t,0,2,n),this.l(e)}za(e,t){return Ti(this,e,t),this.embeddings}Aa(e,t,n){return $i(this,e,n,t),this.embeddings}m(){var e=new $n;Le(e,"image_in"),Le(e,"norm_rect"),me(e,"embeddings_out");let t=new Yn;qi(t,j3,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),oe(n,"EMBEDDINGS:embeddings_out"),n.o(t),fi(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=z3(i),this.embeddings=(function(r){return{embeddings:vs(r,O3,1).map((o=>{let a={headIndex:ui(o,3)??0??-1,headName:cn(Ee(o,4))??""??""};var l=o.v;return x1(l,0|l[Ft],dg,tf(o,1))!==void 0?(o=Tr(o=de(o,dg,tf(o,1),void 0),1,Vi,Ar()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=de(o,B3,tf(o,2),void 0)?.na()?.h()??l),a})),timestampMs:Cx(_1(r))}})(i),Ct(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};On.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=yg(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=yg(vg(e.quantizedEmbedding),vg(t.quantizedEmbedding))}return e},On.prototype.embedForVideo=On.prototype.Aa,On.prototype.embed=On.prototype.za,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=function(e,t){return ce(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return ce(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return ce(On,e,t)};Tf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Tf.prototype.close=Tf.prototype.close;In=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new pp,this.A=new bx,Ht(this.h,0,3,this.A),Ht(e=this.h,0,1,t=new Ue)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Me(this.h,2,fl(e.displayNamesLocale)):"displayNamesLocale"in e&&Me(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){lM(this)}segment(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Gg(this),Ti(this,e,i),Vg(this)}La(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Gg(this),$i(this,e,s,t),Vg(this)}Da(){return this.u}m(){var e=new $n;Le(e,"image_in"),Le(e,"norm_rect");let t=new Yn;qi(t,Sx,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),n.o(t),fi(e,n),ah(this,e),this.outputConfidenceMasks&&(me(e,"confidence_masks"),oe(n,"CONFIDENCE_MASKS:confidence_masks"),No(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Oo(this,r,!0,!this.j))),Ct(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ct(this,i)}))),this.outputCategoryMask&&(me(e,"category_mask"),oe(n,"CATEGORY_MASK:category_mask"),No(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Oo(this,i,!1,!this.j),Ct(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ct(this,i)}))),me(e,"quality_scores"),oe(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ct(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};In.prototype.getLabels=In.prototype.Da,In.prototype.segmentForVideo=In.prototype.La,In.prototype.segment=In.prototype.segment,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(e,t){return ce(In,e,{baseOptions:{modelAssetPath:t}})},In.createFromModelBuffer=function(e,t){return ce(In,e,{baseOptions:{modelAssetBuffer:t}})},In.createFromOptions=function(e,t){return ce(In,e,t)};Ef=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Ef.prototype.close=Ef.prototype.close;zi=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new pp,this.u=new bx,Ht(this.h,0,3,this.u),Ht(e=this.h,0,1,t=new Ue)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){let s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new Ax,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new rf;Hs(r,3,ol(!0),!1),Hs(r,1,Qa(t.keypoint.x),0),Hs(r,2,Qa(t.keypoint.y),0),tl(i,1,_f,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new J3;for(r of t.scribble)Hs(t=new rf,3,ol(!0),!1),Hs(t,1,Qa(r.x),0),Hs(t,2,Qa(r.y),0),$f(a,1,rf,t);tl(i,2,_f,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Ti(this,e,s);t:{try{let a=new Ef(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{lh(this)}o=void 0}return o}m(){var e=new $n;Le(e,"image_in"),Le(e,"roi_in"),Le(e,"norm_rect_in");let t=new Yn;qi(t,Sx,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ce(n,"IMAGE:image_in"),Ce(n,"ROI:roi_in"),Ce(n,"NORM_RECT:norm_rect_in"),n.o(t),fi(e,n),ah(this,e),this.outputConfidenceMasks&&(me(e,"confidence_masks"),oe(n,"CONFIDENCE_MASKS:confidence_masks"),No(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Oo(this,r,!0,!this.j))),Ct(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Ct(this,i)}))),this.outputCategoryMask&&(me(e,"category_mask"),oe(n,"CATEGORY_MASK:category_mask"),No(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Oo(this,i,!1,!this.j),Ct(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Ct(this,i)}))),me(e,"quality_scores"),oe(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Ct(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};zi.prototype.segment=zi.prototype.segment,zi.prototype.setOptions=zi.prototype.o,zi.createFromModelPath=function(e,t){return ce(zi,e,{baseOptions:{modelAssetPath:t}})},zi.createFromModelBuffer=function(e,t){return ce(zi,e,{baseOptions:{modelAssetBuffer:t}})},zi.createFromOptions=function(e,t){return ce(zi,e,t)};hi=class extends qn{constructor(e,t){super(new Ai(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ht(e=this.h=new Tx,0,1,t=new Ue)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Me(this.h,2,fl(e.displayNamesLocale)):"displayNamesLocale"in e&&Me(this.h,2),e.maxResults!==void 0?ys(this.h,3,e.maxResults):"maxResults"in e&&Me(this.h,3),e.scoreThreshold!==void 0?zt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Me(this.h,4),e.categoryAllowlist!==void 0?Uc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Me(this.h,5),e.categoryDenylist!==void 0?Uc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Me(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Ti(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},$i(this,e,n,t),this.j}m(){var e=new $n;Le(e,"input_frame_gpu"),Le(e,"norm_rect"),me(e,"detections");let t=new Yn;qi(t,K3,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ce(n,"IMAGE:input_frame_gpu"),Ce(n,"NORM_RECT:norm_rect"),oe(n,"DETECTIONS:detections"),n.o(t),fi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=ix(r),this.j.detections.push(Rx(i));Ct(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Ct(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};hi.prototype.detectForVideo=hi.prototype.G,hi.prototype.detect=hi.prototype.F,hi.prototype.setOptions=hi.prototype.o,hi.createFromModelPath=async function(e,t){return ce(hi,e,{baseOptions:{modelAssetPath:t}})},hi.createFromModelBuffer=function(e,t){return ce(hi,e,{baseOptions:{modelAssetBuffer:t}})},hi.createFromOptions=function(e,t){return ce(hi,e,t)};Cf=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};Cf.prototype.close=Cf.prototype.close;zn=class extends qn{constructor(e,t){super(new Ai(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ht(e=this.h=new Ex,0,1,t=new Ue),this.A=new vx,Ht(this.h,0,3,this.A),this.j=new xx,Ht(this.h,0,2,this.j),ys(this.j,4,1),zt(this.j,2,.5),zt(this.A,2,.5),zt(this.h,4,.5)}get baseOptions(){return de(this.h,Ue,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"numPoses"in e&&ys(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&zt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&zt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&zt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,Hg(this),Ti(this,e,i),Wg(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Hg(this),$i(this,e,s,t),Wg(this)}m(){var e=new $n;Le(e,"image_in"),Le(e,"norm_rect"),me(e,"normalized_landmarks"),me(e,"world_landmarks"),me(e,"segmentation_masks");let t=new Yn;qi(t,tM,this.h);let n=new Dn;Wn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),oe(n,"NORM_LANDMARKS:normalized_landmarks"),oe(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),fi(e,n),ah(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=gl(r),this.landmarks.push(oh(i));Ct(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Ct(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=To(r),this.worldLandmarks.push(nl(i));Ct(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Ct(this,i)})),this.outputSegmentationMasks&&(oe(n,"SEGMENTATION_MASK:segmentation_masks"),No(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Oo(this,r,!0,!this.u))),Ct(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Ct(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};zn.prototype.detectForVideo=zn.prototype.G,zn.prototype.detect=zn.prototype.F,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return ce(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return ce(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return ce(zn,e,t)},zn.POSE_CONNECTIONS=Vx});var Wx={};v_(Wx,{createHandDetector:()=>cM});function cM({loader:e,wasm:t,model:n},i){return wn.createFromOptions({wasmLoaderPath:e,wasmBinaryPath:t},{baseOptions:{modelAssetPath:n,delegate:"CPU"},canvas:i,runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}var Xx=P0(()=>{Hx()});var Zd={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"};var xo={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task",simdLoader:"vision/vision_wasm_internal.js",simdWasm:"vision/vision_wasm_internal.wasm"},y_=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);function I0(){try{return WebAssembly.validate(y_)}catch{return!1}}async function D0(e,t){let n=await e.url(xo.worker),i=await e.url(xo.model),s=await Promise.all((t?[!0,!1]:[!1]).map(async r=>({simd:r,model:i,loader:await e.url(r?xo.simdLoader:xo.loader),wasm:await e.url(r?xo.simdWasm:xo.wasm)})));return{worker:n,models:s}}async function F0(e){return Promise.allSettled(Object.entries(Zd).map(async([t,n])=>{let i=await e.url(n);if(!i)return;let s=new FontFace(t,`url("${i}")`);document.fonts.add(await s.load())}))}function U0(e,t){let n=new Map;async function i(s){if(!e[s])return new URL(t[s]??s,document.baseURI).href;if(!n.has(s)){let{data:r,mime:o}=e[s],a=Uint8Array.fromBase64?.(r)??Uint8Array.from(atob(r),l=>l.charCodeAt(0));n.set(s,URL.createObjectURL(new Blob([a],{type:o})))}return n.get(s)}return{url:i,offline:!0}}var Wa={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"};var vo={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},wr={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},yo={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"};var __={subtitle:["Gift studio","\u8D3A\u5361\u5DE5\u4F5C\u5BA4"],dedication:["For someone special","\u9001\u7ED9\u7279\u522B\u7684\u4F60"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","\u613F\u5723\u8BDE\u7684\u6696\u5149\u957F\u4F34\u4F60\u5DE6\u53F3\uFF0C\u5373\u4F7F\u51AC\u96EA\u878D\u5316\uFF0C\u5FC3\u4E2D\u4F9D\u7136\u6E29\u67D4\u660E\u4EAE\u3002"],signature:["With love","\u5E26\u7740\u7231"],address:["Dear","\u4EB2\u7231\u7684"],friend:["friend","\u670B\u53CB"],edition:["A Christmas letter","\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1"],card:["Card","\u8D3A\u5361"],settings:["Settings","\u8BBE\u7F6E"],color:["Tree colour","\u5723\u8BDE\u6811\u989C\u8272"],background:["Background","\u80CC\u666F"],music:["Music","\u97F3\u4E50"],rose:["Rose","\u73AB\u7470"],gold:["Gold","\u9999\u69DF\u91D1"],ice:["Ice","\u51B0\u84DD"],aurora:["Aurora","\u6781\u5149"],custom:["Custom","\u81EA\u5B9A\u4E49"],night:["Starlight","\u661F\u591C"],snow:["Snow","\u96EA\u666F"],cabin:["Cabin","\u6728\u5C4B"],track1:["Jingle Bells","\u94C3\u513F\u54CD\u53EE\u5F53"],track2:["Silent Night","\u5E73\u5B89\u591C"],track3:["Away in a Manger","\u9A6C\u69FD\u5723\u5A74"],track4:["O Christmas Tree","\u5723\u8BDE\u6811"],customMusic:["Choose audio\u2026","\u9009\u62E9\u97F3\u9891\u2026"],customBackground:["Choose image\u2026","\u9009\u62E9\u56FE\u7247\u2026"],low:["First colour","\u8D77\u59CB\u989C\u8272"],high:["Second colour","\u672B\u7AEF\u989C\u8272"],camera:["Hand gestures","\u624B\u52BF\u63A7\u5236"],meteor:["Shooting stars","\u6D41\u661F"],openGift:["Click to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],tapGift:["Tap to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],ink:["Text colour","\u6587\u5B57\u989C\u8272"],champagne:["Champagne","\u9999\u69DF"],inkGold:["Warm gold","\u6696\u91D1"],inkRose:["Rose","\u73AB\u7470"],inkIce:["Ice white","\u51B0\u767D"],swipeUp:["Swipe up for your letter","\u4E0A\u6ED1\u67E5\u770B\u795D\u798F"],swipeDown:["Swipe down to hide the letter","\u4E0B\u6ED1\u6536\u8D77\u795D\u798F"],posesShort:["Ready: palm scatters \xB7 fist gathers \xB7 peace makes a heart","\u5DF2\u5C31\u7EEA\uFF1A\u5F20\u624B\u6563\u5F00 \xB7 \u63E1\u62F3\u805A\u62E2 \xB7 \u6BD4\u8036\u7231\u5FC3"],cameraTouchOnly:["Camera gestures are unavailable here; touch still works.","\u6B64\u5904\u65E0\u6CD5\u4F7F\u7528\u6444\u50CF\u5934\u624B\u52BF\uFF0C\u89E6\u6478\u64CD\u4F5C\u4ECD\u53EF\u4F7F\u7528\u3002"],wechatIos:['Tap \xB7\xB7\xB7 in the top-right corner and choose "Open in Safari" for the full experience (music and gestures).',"\u70B9\u51FB\u53F3\u4E0A\u89D2 \xB7\xB7\xB7 \uFF0C\u9009\u62E9\u300C\u5728 Safari \u4E2D\u6253\u5F00\u300D\uFF0C\u4F53\u9A8C\u5B8C\u6574\u6548\u679C\uFF08\u97F3\u4E50\u4E0E\u624B\u52BF\uFF09"],wechatAndroid:['Tap \xB7\xB7\xB7 in the top-right corner and choose "Open in Browser" for the full experience (music and gestures).',"\u70B9\u51FB\u53F3\u4E0A\u89D2 \xB7\xB7\xB7 \uFF0C\u9009\u62E9\u300C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u300D\uFF0C\u4F53\u9A8C\u5B8C\u6574\u6548\u679C\uFF08\u97F3\u4E50\u4E0E\u624B\u52BF\uFF09"],wechatStay:["Keep watching in WeChat","\u7EE7\u7EED\u5728\u5FAE\u4FE1\u4E2D\u89C2\u770B"],motionPause:["Pause motion","\u6682\u505C\u52A8\u753B"],motionPlay:["Resume motion","\u7EE7\u7EED\u52A8\u753B"],touchHints:["Drag to turn \xB7 Pinch to zoom \xB7 Double-tap to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],cameraTitle:["Turn on hand gestures?","\u542F\u7528\u624B\u52BF\u63A7\u5236\uFF1F"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","\u89C6\u9891\u4EC5\u5728\u672C\u673A\u5904\u7406\u3002\u79FB\u52A8\u4E00\u53EA\u624B\u53EF\u65CB\u8F6C\uFF0C\u53CC\u624B\u5F00\u5408\u53EF\u7F29\u653E\u3002"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","\u5F20\u624B\u6563\u5F00\uFF0C\u63E1\u62F3\u805A\u62E2\uFF0C\u6BD4\u8036\u53D8\u6210\u7231\u5FC3\uFF0C\u4F38\u51FA\u98DF\u6307\u9009\u62E9\u7167\u7247\u3002"],enable:["Enable camera","\u542F\u7528\u6444\u50CF\u5934"],stop:["Stop camera","\u5173\u95ED\u6444\u50CF\u5934"],starting:["Starting camera\u2026","\u6B63\u5728\u542F\u52A8\u6444\u50CF\u5934\u2026"],ready:["Hand gestures active","\u624B\u52BF\u63A7\u5236\u5DF2\u5F00\u542F"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","\u8981\u4F7F\u7528\u624B\u52BF\uFF0C\u8BF7\u6253\u5F00\u89E3\u538B\u6587\u4EF6\u5939\u4E2D\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF08Everlight.exe \u6216 Everlight.app\uFF09\u3002\u5F53\u524D\u9875\u9762\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],cameraDenied:["Camera blocked. Allow access in browser and system settings, then tap the hand to retry.","\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u548C\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u8BBF\u95EE\uFF0C\u518D\u70B9\u624B\u5F62\u6309\u94AE\u91CD\u8BD5\u3002"],cameraPhoneError:["Gestures unavailable. Open this link in Safari or Chrome and tap the hand to retry. Touch still works.","\u624B\u52BF\u6682\u4E0D\u53EF\u7528\u3002\u8BF7\u7528 Safari \u6216 Chrome \u6253\u5F00\u94FE\u63A5\uFF0C\u70B9\u624B\u5F62\u6309\u94AE\u91CD\u8BD5\u3002\u4ECD\u53EF\u89E6\u6478\u64CD\u4F5C\u3002"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\u3002\u8BF7\u68C0\u67E5\u662F\u5426\u5DF2\u8FDE\u63A5\u6216\u88AB\u5360\u7528\uFF0C\u4E5F\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5728\u6B64\u7533\u8BF7\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u4F7F\u7528\u89E3\u538B\u540E\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraModelError:["Hand gesture model failed to load. Check that the entire gift is extracted, then reopen the tree launcher. You can keep using your mouse.","\u624B\u52BF\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u89E3\u538B\u793C\u7269\uFF0C\u7136\u540E\u91CD\u65B0\u6253\u5F00\u5723\u8BDE\u6811\u542F\u52A8\u5668\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],play:["Play music","\u64AD\u653E\u97F3\u4E50"],pause:["Pause music","\u6682\u505C\u97F3\u4E50"],muteError:["Audio could not be played.","\u65E0\u6CD5\u64AD\u653E\u8BE5\u97F3\u9891\u3002"],heart:["Heart","\u7231\u5FC3"],burst:["Scatter","\u6563\u5F00"],gather:["Gather","\u805A\u62E2"],reset:["Reset view","\u91CD\u7F6E\u89C6\u89D2"],close:["Close","\u5173\u95ED"],previous:["Previous photo","\u4E0A\u4E00\u5F20\u7167\u7247"],next:["Next photo","\u4E0B\u4E00\u5F20\u7167\u7247"],photo:["Photo","\u7167\u7247"],hints:["Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],replay:["Replay","\u91CD\u64AD"],skip:["Skip animation","\u8DF3\u8FC7\u52A8\u753B"],webgl:["The tree needs WebGL 2. Your letter is still here.","\u5723\u8BDE\u6811\u9700\u8981 WebGL 2\uFF0C\u4ECD\u53EF\u9605\u8BFB\u8D3A\u5361\u3002"],credit:["Made by Jingluoyun","Jingluoyun \u51FA\u54C1"],brandCredit:["Everlight by jingluoyun. Original work, all rights reserved. Non-commercial use only.","Everlight \xB7 \u9CB8\u843D\u4E91 jingluoyun \u539F\u521B\u4F5C\u54C1\uFF0C\u4FDD\u7559\u6240\u6709\u6743\u5229\uFF0C\u4EC5\u9650\u975E\u5546\u4E1A\u7528\u9014\u3002"],gestureHint:["Tap {hand} to control with hand gestures","\u70B9\u51FB {hand} \u5F00\u542F\u624B\u52BF\u63A7\u5236"],back:["Back to studio","\u8FD4\u56DE\u5DE5\u4F5C\u5BA4"],licenses:["Licences","\u8BB8\u53EF\u534F\u8BAE"]};function Xa(e,t){return __[t]?.[e==="zh"?1:0]??""}function N0(e){let t=e.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${e.to||Xa(t,"friend")},`},{role:"message",text:e.message||Xa(t,"blessing")},{role:"from",text:e.signature||Xa(t,"signature")}]}var M_=20,jd=(e,t)=>typeof e=="string"?e.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function b_(e){return typeof e!="string"?"":Array.from(e.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,M_).join("")}var qa=e=>b_(e).trim(),Qd=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t),w_=["star","heart","snowflake","custom"];function _o(e={}){let t=Array.isArray(e.shape)?e.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(a=>Number.isFinite(a)&&Math.abs(a)<=1)):[],n=w_.includes(e.topper)&&(e.topper!=="custom"||t.length)?e.topper:"star",i=Array.isArray(e.colors)&&e.colors.length===2&&e.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...e.colors]:vo.rose,s=Array.isArray(e.photos)?e.photos.filter(o=>/^photo-\d+$/u.test(o)):[],r=Array.isArray(e.captions)?e.captions.slice(0,Math.max(s.length,e.captions.length)).map(o=>qa(o)):[];return{version:1,language:e.language==="zh"?"zh":"en",to:jd(e.to,64),message:jd(e.message,600),signature:jd(e.signature,64),topper:n,shape:t,colors:i,palette:Qd(vo,e.palette)?e.palette:e.palette==="custom"?"custom":"rose",background:Qd(yo,e.background)||e.background==="custom"?e.background:"night",track:Qd(Wa,e.track)||e.track==="custom"?e.track:"track1",ink:typeof e.ink=="string"&&/^#[0-9a-f]{6}$/i.test(e.ink)?e.ink.toLowerCase():wr.gold,photos:s,captions:r}}var Ko=e=>globalThis.everlightLog?.(`camera: ${e}`),qx=e=>e?.getTracks().forEach(t=>t.stop()),uh=class{constructor(t,n,i,s,r=!1){Object.assign(this,{video:t,resolveSource:n,onState:i,onHands:s,lite:r}),this.backend="permission",this.generation=0,this.lastFrame=-1/0,this.closed=!1,this.pending=!1}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t=this.video;t.defaultMuted=t.muted=t.playsInline=!0,t.setAttribute("playsinline",""),t.setAttribute("muted","");let n;try{n=await navigator.mediaDevices.getUserMedia({audio:!1,video:this.lite?{width:{ideal:320},height:{ideal:240},frameRate:{ideal:15},facingMode:"user"}:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(s){let r=s.name==="NotAllowedError"||s.name==="SecurityError";return Ko(r?"permission denied":"capture unavailable"),this.fail(r?"cameraDenied":"cameraUnavailable")}if(this.closed)return qx(n);if(this.stream=n,this.track=n.getVideoTracks()[0],!this.track||this.track.readyState==="ended")return this.fail("cameraUnavailable");this.ended=()=>this.fail("cameraUnavailable"),this.track.addEventListener("ended",this.ended,{once:!0}),this.backend="playback",this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{t.srcObject=n,await t.play()}catch{return this.fail("cameraUnavailable")}if(this.closed)return;Ko("video playing"),this.backend="assets";try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}if(this.closed)return;let i=this.source.models;if(this.attempts=[],typeof OffscreenCanvas=="function"&&typeof createImageBitmap=="function")for(let s of i)this.attempts.push({thread:"worker",model:s});for(let s of i)this.attempts.push({thread:"main",model:s});this.nextBackend()}releaseBackend(){if(++this.generation,clearTimeout(this.timer),clearInterval(this.watch),this.visibility&&document.removeEventListener("visibilitychange",this.visibility),this.visibility=void 0,this.callback!=null)try{this.video.cancelVideoFrameCallback?.(this.callback)}catch{}this.callback=null,this.worker?.terminate(),this.worker=void 0;try{this.detector?.close()}catch{}this.detector=void 0,this.pending=!1}async nextBackend(t){if(this.closed)return;this.releaseBackend(),t&&(this.recovery=t,Ko(`retry after ${t}`),this.ready=!1,this.onReset?.());let n=this.attempts.shift();if(!n)return this.fail("cameraModelError");let{thread:i,model:s}=n,r=this.generation,o=()=>this.generation===r,a=h=>{o()&&this.nextBackend(h)},l=`${i}/${s.simd?"SIMD":"nosimd"}`;this.backend="loading "+l,this.timer=setTimeout(()=>a("model timeout"),i==="worker"?12e3:2e4);let c=()=>{clearTimeout(this.timer),this.backend=l,Ko(`model ready ${l}`),this.startFrames()};try{if(i==="main"){let{createHandDetector:f}=await Promise.resolve().then(()=>(Xx(),Wx));if(!o())return;let u=await f(s,document.createElement("canvas"));if(!o())return u.close();this.detector=u,c();return}let h=this.worker=new Worker(this.source.worker);h.addEventListener("error",()=>a("worker error")),h.addEventListener("messageerror",()=>a("worker message")),h.addEventListener("message",({data:f})=>{o()&&(f.type==="ready"?c():f.type==="frame"&&this.pending&&f.time===this.lastFrame?(clearTimeout(this.timer),this.pending=!1,this.deliver(f.hands,f.time,f.ms)):f.type==="error"&&a(f.phase==="init"?"worker init":"worker frame"))}),h.postMessage({type:"init",assets:s})}catch{a(`${i} init`)}}deliver(t,n,i){let s=performance.now(),r=s-n,o=r>=900||document.hidden||n<this.resumeAt;if(this.onStats?.({hands:t,ms:i,latency:r,stale:o}),o){!document.hidden&&++this.staleCount>=3&&this.nextBackend("late frames");return}this.staleCount=0,this.ready||(this.ready=!0,Ko("first inference result"),this.onState("ready")),this.onHands(t,s)}startFrames(){let t=this.video,n=this.generation,i=()=>n===this.generation,s=performance.now(),r=s,o=!1,a=-1,l=-1;this.staleCount=0,this.resumeAt=0;let c=this.lite||this.detector||this.backend.endsWith("nosimd")?80:32,h=(p,v)=>{if(document.hidden){r=this.resumeAt=p;return}let g=t.currentTime;if(t.readyState<2||!t.videoWidth||!t.videoHeight||t.paused||this.track.muted||!Number.isFinite(g)||g===a)return;let m;try{m=t.getVideoPlaybackQuality?.()?.totalVideoFrames}catch{}!v&&m&&l===m||(a=g,l=m,r=p,o=!1,this.onCapture?.(this.pending,v),!this.pending&&p-this.lastFrame>=c&&this.processFrame(p))},f=typeof t.requestVideoFrameCallback=="function",u=()=>{try{this.callback=t.requestVideoFrameCallback(d)}catch{f=!1}},d=()=>{i()&&(s=performance.now(),h(s,!0),i()&&u())};f&&u(),this.visibility=()=>{r=this.resumeAt=performance.now(),this.onPause?.()},document.addEventListener("visibilitychange",this.visibility),this.watch=setInterval(()=>{if(!i())return;let p=performance.now();if((document.hidden||!f||p-s>600)&&h(p,!1),!(!i()||document.hidden||this.pending)){if(p-r>6e3)return this.fail("cameraUnavailable");p-r>1800&&!o&&(o=!0,Ko("playback stalled, retrying play"),t.play().catch(()=>{i()&&this.fail("cameraUnavailable")}))}},f?100:Math.min(c,50))}processFrame(t){if(this.lastFrame=t,this.detector){try{let{landmarks:n}=this.detector.detectForVideo(this.video,t);this.deliver(n,t,performance.now()-t)}catch{this.nextBackend("main frame")}return}this.pending=!0,this.timer=setTimeout(()=>this.nextBackend("frame timeout"),5e3),this.sendFrame(this.worker,t)}async sendFrame(t,n){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:i,time:n},[i]),i=void 0}catch{this.worker===t&&(this.attempts=this.attempts.filter(({thread:s})=>s==="main"),this.nextBackend("bitmap transfer"))}finally{i?.close()}}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,this.releaseBackend(),this.track?.removeEventListener("ended",this.ended),qx(this.stream),this.stream&&this.video.srcObject===this.stream&&(this.video.pause(),this.video.srcObject=null),this.stream=this.track=void 0)}};var Fn=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function Yx(e,t,n){let i=t.x-e.x,s=t.y-e.y,r=(t.z??0)-(e.z??0),o=n.x-t.x,a=n.y-t.y,l=(n.z??0)-(t.z??0),c=Math.hypot(i,s,r)*Math.hypot(o,a,l);return c?(i*o+s*a+r*l)/c:-1}var hM=.5,uM=.3;function Jx(e,t){let n=e[0];return[5,9,13,17].map(i=>{let[s,r,o,a]=e.slice(i,i+4);return Math.min(Yx(s,r,a)-.54,Yx(r,o,a)-.36,(Fn(n,a)-Fn(n,r))/t-.12)})}function Tp(e){if(!e||e.length!==21)return null;let t=Fn(e[5],e[17]),n=Fn(e[0],e[9]);if(n<.025)return null;let i=Jx(e,n),[s,r,o,a]=i,l=Fn(e[8],e[12])/Math.max(t,1e-6)-.29,c=Fn(e[4],e[5])/n-hM,h=[8,12,16,20].map(d=>.9-Fn(e[d],e[9])/n),f={palm:Math.min(s,r,o,a),three:Math.min(s,r,o,-a),peace:Math.min(s,r,-o,-a,l),point:Math.min(s,-r,-o,-a,-c),pinch:Math.min(s,-r,-o,-a,c),fist:Math.min(-Math.max(...i),...h)},u={};for(let[d,p]of Object.entries(f))u[d]=tv(.5+p);return u}function Ep(e){let t=Tp(e);if(!t)return null;let[n,i]=Object.entries(t).sort((s,r)=>r[1]-s[1])[0];return i>.5?{pose:n,score:i}:null}function dM(e){let t=Fn(e[0],e[9]);if(t<.025)return!1;let[,n,i,s]=Jx(e,t);return Math.max(n,i,s)<.08&&Fn(e[4],e[5])/t>uM}function dh(e){return Fn(e[4],e[8])/Math.max(Fn(e[0],e[9]),1e-6)}var $x=[.67,1.3],fM=.06,pM=.5;function mM(e,t){let n=Math.log(Math.max(t,.001)/Math.max(e,.001)),i=Math.max(0,Math.abs(n)-fM);return Math.exp(Math.sign(n)*i*pM)}var Kx=e=>Math.max($x[0],Math.min($x[1],e));function gM(e){return Ep(e)?.pose??null}var fh=class{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null,this.interval=0}get holdMs(){return this.interval>110?180:300}update(t,n,i){if(this.previous!==null&&n-this.previous>650&&this.reset(),this.previous!==null){let s=n-this.previous;this.interval=this.interval?this.interval*.8+s*.2:s}this.previous=n,t!==this.pose&&(this.pose=t,this.since=n,this.sent=!1),t&&!this.sent&&n-this.since>=(i??this.holdMs)&&(this.sent=!0,this.trigger(t))}},ph=class{constructor(t){this.onChange=t,this.target=null,this.hold=new fh(n=>this.select(n))}select(t){if(this.target===t)return;let n=this.target;this.target=t,this.onChange(t,n)}update(t,n){this.hold.update(t,n,this.target?void 0:100)}suspend(){this.hold.reset()}clear(){this.suspend(),this.select(null)}consume(){let t=this.target;return this.clear(),t}},Zx=650,xM=.035,tv=e=>Math.max(0,Math.min(1,e));function jx(e,t,n){let i=t-e,s=i<0?e:1-e,r=Math.min(n,Math.max(.08,s*.8));return tv(.5+.5*i/r)}function Qx(e){let t=[0,5,9,13,17];return{x:1-t.reduce((n,i)=>n+e[i].x,0)/t.length,y:t.reduce((n,i)=>n+e[i].y,0)/t.length}}var vM=90,mh=class{constructor({onPose:t,onOrbit:n,onScale:i,onLost:s,onPinch:r,onRelease:o,pinch:a=!1}){this.hold=new fh(t),this.onOrbit=n,this.onScale=i,this.onLost=s,this.onPinch=r,this.onRelease=o,this.pinchEnabled=a,this.pinch=null,this.latched=this.releaseSince=null,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.releaseSince=null,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointOrigin=this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.endPinch(),this.hold.reset()}endPinch(){this.pinchSeen=0,this.pinch&&(this.pinch=null,this.onPinch?.(null))}trackPinch(t,n,i){if(!this.pinch){if(this.pinchSeen=n==="pinch"?this.pinchSeen+1:0,this.pinchSeen<2)return;let o=dh(t);this.pinch={start:o,span:o,time:i,factor:1,misses:0},this.onPinch?.(1,!0);return}if(!dM(t)){++this.pinch.misses>=2&&this.endPinch();return}let s=this.pinch;s.misses=0,s.span+=(dh(t)-s.span)*(1-Math.exp(-(i-s.time)/vM)),s.time=i;let r=mM(s.start,s.span);Math.abs(Math.log(r/s.factor))>.004&&(s.factor=r,this.onPinch?.(r,!1))}get pinching(){return!!this.pinch}receive(t,n,i,s){this.lastSample!==null&&n-this.lastSample>Zx&&this.lose();let r=t.filter(u=>u.length===21),o=Math.min(r.length,2);if(this.lastSample=n,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=n,o||this.onLost()),!o||n-this.topologySince<65)return;let a=Qx(r[0]);if(o===2){let u=Math.max(.1,Fn(a,Qx(r[1])));!s&&this.span&&Math.abs(Math.log(u/this.span))>.025&&(this.onScale(u/this.span),this.span=u),this.span??=u;return}let l=gM(r[0]);l==="pinch"&&!this.pinchEnabled&&(l="point"),this.pinchEnabled&&!s?this.trackPinch(r[0],l,n):this.endPinch();let c=this.pinching||l==="pinch",h=i&&!s&&l==="point";if(l!==this.lastPose&&(this.firedPose=null),this.lastPose=l,this.anchor??=a,this.center??=a,c)this.anchor=a,this.movingUntil=0;else if(Fn(a,this.anchor)>xM){let u=n<this.movingUntil?this.center:this.anchor;!h&&!s&&this.onOrbit(a.x-u.x,a.y-u.y),this.anchor=a,this.movingUntil=n+110}else n<this.movingUntil&&Fn(a,this.center)>.009&&(!h&&!s&&this.onOrbit(a.x-this.center.x,a.y-this.center.y),this.anchor=a,this.movingUntil=n+110);this.center=a;let f=!c&&(l==="fist"||n>=this.movingUntil)&&l!=="point"&&l!==this.firedPose;if(this.hold.update(f?l:null,n),this.hold.sent&&(this.firedPose=l),this.watchRelease(l,n),h){let u=r[0][8];this.pointOrigin??={x:u.x,y:u.y},this.pointTarget={x:1-jx(this.pointOrigin.x,u.x,.25),y:jx(this.pointOrigin.y,u.y,1/3)}}else this.pointOrigin=this.pointTarget=this.cursor=null}watchRelease(t,n){if(t&&this.hold.sent&&this.hold.pose===t)this.latched&&this.latched!==t&&this.onRelease?.(this.latched),this.latched=t,this.releaseSince=null;else if(this.latched){if(t===this.latched){this.releaseSince=null;return}if(this.releaseSince??=n,n-this.releaseSince>=this.hold.holdMs){let i=this.latched;this.latched=this.releaseSince=null,this.onRelease?.(i)}}}lose(){this.reset(),this.onLost()}stop(){this.latched=null,this.lose()}frame(t,n){if(this.lastSample!==null&&t-this.lastSample>Zx&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};let i=1-Math.exp(-n*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}};function ta(e,t){let n=e==="shown"?"shown":"hidden";return t==="show"||t==="edit"?"shown":t==="hide"||t==="intro"?"hidden":n}var Zn=(e,t,n)=>e*(1-n)+t*n,yM=(e,t,n)=>({x:Zn(e.x,t.x,n),y:Zn(e.y,t.y,n),scale:Zn(e.scale,t.scale,n),tilt:Zn(e.tilt,t.tilt,n),opacity:Zn(e.opacity,t.opacity,n)}),gh=class{constructor(t=!1){this.reduced=t,this.phase="closed",this.amount=0}open(t,n){this.origin={...t},this.start=n,this.amount=0,this.phase="opening"}close(t){this.phase!=="open"&&this.phase!=="opening"||(this.start=t,this.departure=this.amount,this.phase="closing")}sample(t,n){let i=this.origin;if(this.phase==="opening"){let s=this.progress(t,700);this.amount=1-(1-s)**3,s===1&&(this.phase="open")}else if(this.phase==="closing"){let s=this.progress(t,700*this.departure),r=s*s*(3-2*s);i=this.departure===1?n:yM(this.origin,n,r),this.amount=this.departure*(1-r),s===1&&(this.phase="closed")}return{orb:i,amount:this.amount}}progress(t,n){return this.reduced||!n?1:Math.min(1,Math.max(0,(t-this.start)/n))}};function ev(e,t,n){let i=Math.min(t*.66,Math.max(1,t-154),Math.min(e-44,920)/n);return{width:i*n,height:i,x:e/2,y:Math.min(t/2,t-124-i/2)}}function nv({orb:e,amount:t},n){let i=Zn(74*e.scale,n.width,t),s=Zn(74*e.scale,n.height,t);return{x:Zn(e.x,n.x,t),y:Zn(e.y,n.y,t),tilt:Zn(e.tilt,0,t),opacity:Zn(e.opacity,1,Math.min(1,t*4)),outerWidth:Zn(90*e.scale,n.width+16,t),outerHeight:Zn(90*e.scale,n.height+16,t),innerWidth:i,innerHeight:s}}function iv(e,t,n){let i=new gh(n),s=e.querySelector("figure"),r=e.querySelector(".memory-mat"),o=e.querySelector(".memory-crop"),a=e.querySelector(".memory-shade"),l=e.querySelector(".memory-footer"),c,h,f,u;function d(){e.open&&(u=t.getBoundingClientRect(),f=ev(e.clientWidth,e.clientHeight,h.naturalWidth/h.naturalHeight),s.style.width=f.width+"px",s.style.height=f.height+"px",l.style.top=f.y+f.height/2+8+"px")}function p(){return{x:u.left+c.x,y:u.top+c.y,tilt:c.tilt,scale:c.scale,opacity:c.opacity}}function v(A){let T=nv(A,f),{width:C,height:y}=f,S=T.innerWidth/C,N=T.innerHeight/y,R=Math.max(S,N);s.style.transform=`translate3d(${T.x-C/2}px,${T.y-y/2}px,0) perspective(450px) rotateY(${T.tilt}deg)`,r.style.transform=`scale(${T.outerWidth/(C+16)},${T.outerHeight/(y+16)})`,o.style.transform=`scale(${S},${N})`,h.style.transform=`scale(${R/S},${R/N})`,s.style.opacity=T.opacity,a.style.opacity=A.amount}function g(){c?.button.classList.remove("in-flight"),c=h=null,delete e.dataset.flight,e.close()}function m(){v({orb:{...f,tilt:0,opacity:1,scale:1},amount:1})}function x(A){if(!c||i.phase==="open"||i.phase==="closed")return;let T=i.sample(A,p());if(i.phase==="closed")return g();v(T),i.phase==="open"&&(e.dataset.flight="open")}function _(A,T,C){let y=e.open;c?.button.classList.remove("in-flight"),c=A,h=T;let S=C||c?.button.matches(":hover, :focus-visible, .targeted");if(y||e.showModal(),d(),c?.button.classList.add("in-flight"),!c?.scale||y){m(),e.dataset.flight="open";return}let N=p();S&&(N.opacity=1);let R=performance.now();i.open(N,R),e.dataset.flight="opening",x(R)}function M(){if(!e.open||i.phase==="closing")return;if(!c?.scale||i.phase==="closed")return g();let A=performance.now();i.close(A),e.dataset.flight="closing",x(A)}return window.addEventListener("resize",()=>{e.open&&(d(),e.dataset.flight==="open"&&m())}),window.addEventListener("scroll",()=>{e.open&&(u=t.getBoundingClientRect())},{passive:!0}),{show:_,close:M,dismiss:g,frame:x,get settled(){return e.dataset.flight==="open"},get flying(){return e.dataset.flight==="opening"||e.dataset.flight==="closing"}}}var Lv=0,cm=1,Pv=2;var ic=1,Iv=2,Ca=3,Es=0,dn=1,Mn=2,mi=0,Wr=1,Ie=2,hm=3,um=4,Dv=5;var nr=100,Fv=101,Uv=102,Nv=103,kv=104,Bv=200,Ov=201,zv=202,Gv=203,Wh=204,Xh=205,Vv=206,Hv=207,Wv=208,Xv=209,qv=210,Yv=211,$v=212,Zv=213,jv=214,qh=0,Yh=1,$h=2,Xr=3,Zh=4,jh=5,Qh=6,Jh=7,dm=0,Qv=1,Jv=2,Di=0,fm=1,pm=2,mm=3,gm=4,xm=5,vm=6,ym=7;var _m=300,cr=301,Kr=302,Ru=303,Lu=304,sc=306,Kh=1e3,Qi=1001,tu=1002,He=1003,Kv=1004;var rc=1005;var un=1006,Pu=1007;var hr=1008;var ei=1009,Mm=1010,bm=1011,Ra=1012,Iu=1013,Fi=1014,gi=1015,xi=1016,Du=1017,Fu=1018,La=1020,wm=35902,Sm=35899,Am=1021,Tm=1022,vi=1023,Ki=1026,ur=1027,Uu=1028,Nu=1029,to=1030,ku=1031;var Bu=1033,oc=33776,ac=33777,lc=33778,cc=33779,Ou=35840,zu=35841,Gu=35842,Vu=35843,Hu=36196,Wu=37492,Xu=37496,qu=37488,Yu=37489,$u=37490,Zu=37491,ju=37808,Qu=37809,Ju=37810,Ku=37811,td=37812,ed=37813,nd=37814,id=37815,sd=37816,rd=37817,od=37818,ad=37819,ld=37820,cd=37821,hd=36492,ud=36494,dd=36495,fd=36283,pd=36284,md=36285,gd=36286;var Rl=2300,eu=2301,Hh=2302,Jp=2303,Kp=2400,tm=2401,em=2402;var ty=3200;var Em=0,ey=1,Is="",Jn="srgb",qr="srgb-linear",Ll="linear",xe="srgb";var Vr=7680;var nm=519,ny=512,iy=513,sy=514,xd=515,ry=516,oy=517,vd=518,ay=519,nu=35044,Ds=35048;var eo="300 es",Pi=2e3,Pl=2001;function _M(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function MM(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Il(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ly(){let e=Il("canvas");return e.style.display="block",e}var sv={},ma=null;function Dl(...e){let t="THREE."+e.shift();ma?ma("log",t,...e):console.log(t,...e)}function cy(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Yt(...e){e=cy(e);let t="THREE."+e.shift();if(ma)ma("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function qt(...e){e=cy(e);let t="THREE."+e.shift();if(ma)ma("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Fl(...e){let t=e.join(" ");t in sv||(sv[t]=!0,Yt(...e))}function hy(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var uy={[qh]:Yh,[$h]:Qh,[Zh]:Jh,[Xr]:jh,[Yh]:qh,[Qh]:$h,[Jh]:Zh,[jh]:Xr},Cs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rv=1234567,Al=Math.PI/180,ga=180/Math.PI;function Ji(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[e&255]+xn[e>>8&255]+xn[e>>16&255]+xn[e>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ne(e,t,n){return Math.max(t,Math.min(n,e))}function Cm(e,t){return(e%t+t)%t}function bM(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function wM(e,t,n){return e!==t?(n-e)/(t-e):0}function Tl(e,t,n){return(1-n)*e+n*t}function SM(e,t,n,i){return Tl(e,t,1-Math.exp(-n*i))}function AM(e,t=1){return t-Math.abs(Cm(e,t*2)-t)}function TM(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function EM(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function CM(e,t){return e+Math.floor(Math.random()*(t-e+1))}function RM(e,t){return e+Math.random()*(t-e)}function LM(e){return e*(.5-Math.random())}function PM(e){e!==void 0&&(rv=e);let t=rv+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function IM(e){return e*Al}function DM(e){return e*ga}function FM(e){return(e&e-1)===0&&e!==0}function UM(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function NM(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function kM(e,t,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*p,l*d,a*c);break;case"YXY":e.set(l*d,a*h,l*p,a*c);break;case"ZYZ":e.set(l*p,l*d,a*h,a*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ve(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var no={DEG2RAD:Al,RAD2DEG:ga,generateUUID:Ji,clamp:ne,euclideanModulo:Cm,mapLinear:bM,inverseLerp:wM,lerp:Tl,damp:SM,pingpong:AM,smoothstep:TM,smootherstep:EM,randInt:CM,randFloat:RM,randFloatSpread:LM,seededRandom:PM,degToRad:IM,radToDeg:DM,isPowerOfTwo:FM,ceilPowerOfTwo:UM,floorPowerOfTwo:NM,setQuaternionFromProperEuler:kM,normalize:ve,denormalize:Li},ct=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ts=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,a=Math.sin(a*x)/_,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[n]=a*p+h*f+l*d-c*u,t[n+1]=l*p+h*u+c*f-a*d,t[n+2]=c*p+h*d+a*u-l*f,t[n+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-n;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ov.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ov.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cp.copy(this).projectOnVector(t),this.sub(Cp)}reflect(t){return this.sub(Cp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cp=new F,ov=new ts,Kt=class e{constructor(t,n,i,s,r,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],x=s[1],_=s[4],M=s[7],A=s[2],T=s[5],C=s[8];return r[0]=o*v+a*x+l*A,r[3]=o*g+a*_+l*T,r[6]=o*m+a*M+l*C,r[1]=c*v+h*x+f*A,r[4]=c*g+h*_+f*T,r[7]=c*m+h*M+f*C,r[2]=u*v+d*x+p*A,r[5]=u*g+d*_+p*T,r[8]=u*m+d*M+p*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=n*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*n-s*l)*v,t[5]=(s*r-a*n)*v,t[6]=d*v,t[7]=(i*l-c*n)*v,t[8]=(o*n-i*r)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Rp.makeScale(t,n)),this}rotate(t){return this.premultiply(Rp.makeRotation(-t)),this}translate(t,n){return this.premultiply(Rp.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rp=new Kt,av=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lv=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function BM(){let e={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=pa(s.r),s.g=pa(s.g),s.b=pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Ll:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[qr]:{primaries:t,whitePoint:i,transfer:Ll,toXYZ:av,fromXYZ:lv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:av,fromXYZ:lv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),e}var ae=BM();function Ts(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function pa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ea,iu=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ea===void 0&&(ea=Il("canvas")),ea.width=t.width,ea.height=t.height;let s=ea.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ea}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Il("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ts(n[i]/255)*255):n[i]=Ts(n[i]);return{data:n,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},OM=0,xa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lp(s[o].image)):r.push(Lp(s[o]))}else r=Lp(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Lp(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?iu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var zM=0,Pp=new F,Un=class e extends Cs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Qi,s=Qi,r=un,o=hr,a=vi,l=ei,c=e.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=Ji(),this.name="",this.source=new xa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pp).x}get height(){return this.source.getSize(Pp).y}get depth(){return this.source.getSize(Pp).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Yt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Yt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_m)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kh:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case tu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kh:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case tu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=_m;Un.DEFAULT_ANISOTROPY=1;var Ne=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,M=(d+1)/2,A=(m+1)/2,T=(h+u)/4,C=(f+v)/4,y=(p+g)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=C/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=y/r),this.set(i,s,r,n),this}let x=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this.w=ne(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this.w=ne(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},su=class extends Cs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ne(0,0,t,n),this.scissorTest=!1,this.viewport=new Ne(0,0,t,n),this.textures=[];let s={width:t,height:n,depth:i.depth},r=new Un(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new xa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends su{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ul=class extends Un{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ru=class extends Un{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class e{constructor(t,n,i,s,r,o,a,l,c,h,f,u,d,p,v,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,f,u,d,p,v,g)}set(t,n,i,s,r,o,a,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let n=this.elements,i=t.elements,s=1/na.setFromMatrixColumn(t,0).length(),r=1/na.setFromMatrixColumn(t,1).length(),o=1/na.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=d+p*c,n[5]=u-v*c,n[9]=-a*l,n[2]=v-u*c,n[6]=p+d*c,n[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;n[0]=u+v*a,n[4]=p*a-d,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=d*a-p,n[6]=v+u*a,n[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;n[0]=u-v*a,n[4]=-o*f,n[8]=p+d*a,n[1]=d+p*a,n[5]=o*h,n[9]=v-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;n[0]=l*h,n[4]=p*c-d,n[8]=u*c+v,n[1]=l*f,n[5]=v*c+u,n[9]=d*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;n[0]=l*h,n[4]=v-u*f,n[8]=p*f+d,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*f+p,n[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=u*f+v,n[5]=o*h,n[9]=d*f-p,n[2]=p*f-d,n[6]=a*h,n[10]=v*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(GM,t,VM)}lookAt(t,n,i){let s=this.elements;return jn.subVectors(t,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Zs.crossVectors(i,jn),Zs.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Zs.crossVectors(i,jn)),Zs.normalize(),xh.crossVectors(jn,Zs),s[0]=Zs.x,s[4]=xh.x,s[8]=jn.x,s[1]=Zs.y,s[5]=xh.y,s[9]=jn.y,s[2]=Zs.z,s[6]=xh.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],M=i[11],A=i[15],T=s[0],C=s[4],y=s[8],S=s[12],N=s[1],R=s[5],B=s[9],z=s[13],U=s[2],G=s[6],V=s[10],D=s[14],$=s[3],Z=s[7],at=s[11],lt=s[15];return r[0]=o*T+a*N+l*U+c*$,r[4]=o*C+a*R+l*G+c*Z,r[8]=o*y+a*B+l*V+c*at,r[12]=o*S+a*z+l*D+c*lt,r[1]=h*T+f*N+u*U+d*$,r[5]=h*C+f*R+u*G+d*Z,r[9]=h*y+f*B+u*V+d*at,r[13]=h*S+f*z+u*D+d*lt,r[2]=p*T+v*N+g*U+m*$,r[6]=p*C+v*R+g*G+m*Z,r[10]=p*y+v*B+g*V+m*at,r[14]=p*S+v*z+g*D+m*lt,r[3]=x*T+_*N+M*U+A*$,r[7]=x*C+_*R+M*G+A*Z,r[11]=x*y+_*B+M*V+A*at,r[15]=x*S+_*z+M*D+A*lt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*d-c*u,_=a*d-c*f,M=a*u-l*f,A=o*d-c*h,T=o*u-l*h,C=o*f-a*h;return n*(v*x-g*_+m*M)-i*(p*x-g*A+m*T)+s*(p*_-v*A+m*C)-r*(p*M-v*T+g*C)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=n*a-i*o,_=n*l-s*o,M=n*c-r*o,A=i*l-s*a,T=i*c-r*a,C=s*c-r*l,y=h*v-f*p,S=h*g-u*p,N=h*m-d*p,R=f*g-u*v,B=f*m-d*v,z=u*m-d*g,U=x*z-_*B+M*R+A*N-T*S+C*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(a*z-l*B+c*R)*G,t[1]=(s*B-i*z-r*R)*G,t[2]=(v*C-g*T+m*A)*G,t[3]=(u*T-f*C-d*A)*G,t[4]=(l*N-o*z-c*S)*G,t[5]=(n*z-s*N+r*S)*G,t[6]=(g*M-p*C-m*_)*G,t[7]=(h*C-u*M+d*_)*G,t[8]=(o*B-a*N+c*y)*G,t[9]=(i*N-n*B-r*y)*G,t[10]=(p*T-v*M+m*x)*G,t[11]=(f*M-h*T-d*x)*G,t[12]=(a*S-o*R-l*y)*G,t[13]=(n*R-i*S+s*y)*G,t[14]=(v*_-p*A-g*x)*G,t[15]=(h*A-f*_+u*x)*G,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,g=o*f,m=a*f,x=l*c,_=l*h,M=l*f,A=i.x,T=i.y,C=i.z;return s[0]=(1-(v+m))*A,s[1]=(d+M)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(u+m))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(p+_)*C,s[9]=(g-x)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),n.identity(),this;let o=na.set(s[0],s[1],s[2]).length(),a=na.set(s[4],s[5],s[6]).length(),l=na.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,f=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,n.setFromRotationMatrix(Ei),i.x=o,i.y=a,i.z=l,this}makePerspective(t,n,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2*r/(n-t),f=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Pi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Pl)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2/(n-t),f=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Pi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Pl)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},na=new F,Ei=new Ae,GM=new F(0,0,0),VM=new F(1,1,1),Zs=new F,xh=new F,jn=new F,cv=new Ae,hv=new ts,Ii=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return cv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cv,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return hv.setFromEuler(this),this.setFromQuaternion(hv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Nl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},HM=0,uv=new F,ia=new ts,Ms=new Ae,vh=new F,vl=new F,WM=new F,XM=new ts,dv=new F(1,0,0),fv=new F(0,1,0),pv=new F(0,0,1),mv={type:"added"},qM={type:"removed"},sa={type:"childadded",child:null},Ip={type:"childremoved",child:null},Cn=class e extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new Ii,i=new ts,s=new F(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Kt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return ia.setFromAxisAngle(t,n),this.quaternion.multiply(ia),this}rotateOnWorldAxis(t,n){return ia.setFromAxisAngle(t,n),this.quaternion.premultiply(ia),this}rotateX(t){return this.rotateOnAxis(dv,t)}rotateY(t){return this.rotateOnAxis(fv,t)}rotateZ(t){return this.rotateOnAxis(pv,t)}translateOnAxis(t,n){return uv.copy(t).applyQuaternion(this.quaternion),this.position.add(uv.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(dv,t)}translateY(t){return this.translateOnAxis(fv,t)}translateZ(t){return this.translateOnAxis(pv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?vh.copy(t):vh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(vl,vh,this.up):Ms.lookAt(vh,vl,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),ia.setFromRotationMatrix(Ms),this.quaternion.premultiply(ia.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mv),sa.child=t,this.dispatchEvent(sa),sa.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(qM),Ip.child=t,this.dispatchEvent(Ip),Ip.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mv),sa.child=t,this.dispatchEvent(sa),sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,t,WM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,XM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new F(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},YM={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(YM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},dy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},js={h:0,s:0,l:0},yh={h:0,s:0,l:0};function Dp(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Zt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ae.workingColorSpace){return this.r=t,this.g=n,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ae.workingColorSpace){if(t=Cm(t,1),n=ne(n,0,1),i=ne(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Dp(o,r,t+1/3),this.g=Dp(o,r,t),this.b=Dp(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,n=Jn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Jn){let i=dy[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return ae.workingToColorSpace(vn.copy(this),t),Math.round(ne(vn.r*255,0,255))*65536+Math.round(ne(vn.g*255,0,255))*256+Math.round(ne(vn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ae.workingColorSpace){ae.workingToColorSpace(vn.copy(this),n);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ae.workingColorSpace){return ae.workingToColorSpace(vn.copy(this),n),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Jn){ae.workingToColorSpace(vn.copy(this),t);let n=vn.r,i=vn.g,s=vn.b;return t!==Jn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(js),this.setHSL(js.h+t,js.s+n,js.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(js),t.getHSL(yh);let i=Tl(js.h,yh.h,n),s=Tl(js.s,yh.s,n),r=Tl(js.l,yh.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Zt;Zt.NAMES=dy;var es=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ci=new F,bs=new F,Fp=new F,ws=new F,ra=new F,oa=new F,gv=new F,Up=new F,Np=new F,kp=new F,Bp=new Ne,Op=new Ne,zp=new Ne,er=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ci.subVectors(t,n),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Ci.subVectors(s,n),bs.subVectors(i,n),Fp.subVectors(t,n);let o=Ci.dot(Ci),a=Ci.dot(bs),l=Ci.dot(Fp),c=bs.dot(bs),h=bs.dot(Fp),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return Bp.setScalar(0),Op.setScalar(0),zp.setScalar(0),Bp.fromBufferAttribute(t,n),Op.fromBufferAttribute(t,i),zp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bp,r.x),o.addScaledVector(Op,r.y),o.addScaledVector(zp,r.z),o}static isFrontFacing(t,n,i,s){return Ci.subVectors(i,n),bs.subVectors(t,n),Ci.cross(bs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Ci.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;ra.subVectors(s,i),oa.subVectors(r,i),Up.subVectors(t,i);let l=ra.dot(Up),c=oa.dot(Up);if(l<=0&&c<=0)return n.copy(i);Np.subVectors(t,s);let h=ra.dot(Np),f=oa.dot(Np);if(h>=0&&f<=h)return n.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(ra,o);kp.subVectors(t,r);let d=ra.dot(kp),p=oa.dot(kp);if(p>=0&&d<=p)return n.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(oa,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return gv.subVectors(r,s),a=(f-h)/(f-h+(d-p)),n.copy(s).addScaledVector(gv,a);let m=1/(g+v+u);return o=v*m,a=u*m,n.copy(i).addScaledVector(ra,o).addScaledVector(oa,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ns=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ri.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ri.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Ri.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_h.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_h.copy(i.boundingBox)),_h.applyMatrix4(t.matrixWorld),this.union(_h)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yl),Mh.subVectors(this.max,yl),aa.subVectors(t.a,yl),la.subVectors(t.b,yl),ca.subVectors(t.c,yl),Qs.subVectors(la,aa),Js.subVectors(ca,la),Br.subVectors(aa,ca);let n=[0,-Qs.z,Qs.y,0,-Js.z,Js.y,0,-Br.z,Br.y,Qs.z,0,-Qs.x,Js.z,0,-Js.x,Br.z,0,-Br.x,-Qs.y,Qs.x,0,-Js.y,Js.x,0,-Br.y,Br.x,0];return!Gp(n,aa,la,ca,Mh)||(n=[1,0,0,0,1,0,0,0,1],!Gp(n,aa,la,ca,Mh))?!1:(bh.crossVectors(Qs,Js),n=[bh.x,bh.y,bh.z],Gp(n,aa,la,ca,Mh))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ss=[new F,new F,new F,new F,new F,new F,new F,new F],Ri=new F,_h=new ns,aa=new F,la=new F,ca=new F,Qs=new F,Js=new F,Br=new F,yl=new F,Mh=new F,bh=new F,Or=new F;function Gp(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Or.fromArray(e,r);let a=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),l=t.dot(Or),c=n.dot(Or),h=i.dot(Or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new F,wh=new ct,$M=0,Wt=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$M++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=nu,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)wh.fromBufferAttribute(this,n),wh.applyMatrix3(t),this.setXY(n,wh.x,wh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix3(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix4(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyNormalMatrix(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.transformDirection(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Li(n,this.array)),n}setX(t,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Li(n,this.array)),n}setY(t,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Li(n,this.array)),n}setZ(t,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Li(n,this.array)),n}setW(t,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=ve(n,this.array),i=ve(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=ve(n,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=ve(n,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nu&&(t.usage=this.usage),t}};var kl=class extends Wt{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Bl=class extends Wt{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var fe=class extends Wt{constructor(t,n,i){super(new Float32Array(t),n,i)}},ZM=new ns,_l=new F,Vp=new F,Rs=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):ZM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_l.subVectors(t,this.center);let n=_l.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(_l,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_l.copy(t.center).add(Vp)),this.expandByPoint(_l.copy(t.center).sub(Vp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jM=0,pi=new Ae,Hp=new Cn,ha=new F,Qn=new ns,Ml=new ns,on=new F,ie=class e extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_M(t)?Bl:kl)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,n,i){return pi.makeTranslation(t,n,i),this.applyMatrix4(pi),this}scale(t,n,i){return pi.makeScale(t,n,i),this.applyMatrix4(pi),this}lookAt(t){return Hp.lookAt(t),Hp.updateMatrix(),this.applyMatrix4(Hp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];Ml.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Qn.min,Ml.min),Qn.expandByPoint(on),on.addVectors(Qn.max,Ml.max),Qn.expandByPoint(on)):(Qn.expandByPoint(Ml.min),Qn.expandByPoint(Ml.max))}Qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(ha.fromBufferAttribute(t,c),on.add(ha)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new F,l[y]=new F;let c=new F,h=new F,f=new F,u=new ct,d=new ct,p=new ct,v=new F,g=new F;function m(y,S,N){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,N),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,N),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[y].add(v),a[S].add(v),a[N].add(v),l[y].add(g),l[S].add(g),l[N].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,S=x.length;y<S;++y){let N=x[y],R=N.start,B=N.count;for(let z=R,U=R+B;z<U;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new F,M=new F,A=new F,T=new F;function C(y){A.fromBufferAttribute(s,y),T.copy(A);let S=a[y];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),M.crossVectors(T,S);let R=M.dot(l[y])<0?-1:1;o.setXYZW(y,_.x,_.y,_.z,R)}for(let y=0,S=x.length;y<S;++y){let N=x[y],R=N.start,B=N.count;for(let z=R,U=R+B;z<U;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,v),o.fromBufferAttribute(n,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Wt(u,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new F,ya=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.applyMatrix4(t),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.applyNormalMatrix(t),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Tn.fromBufferAttribute(this,n),Tn.transformDirection(t),this.setXYZ(n,Tn.x,Tn.y,Tn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Li(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Li(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Li(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Li(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=ve(n,this.array),i=ve(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=ve(n,this.array),i=ve(i,this.array),s=ve(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=ve(n,this.array),i=ve(i,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Dl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Wt(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Dl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},QM=0,Ls=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Wr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Yt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Yt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wh&&(i.blendSrc=this.blendSrc),this.blendDst!==Xh&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var As=new F,Wp=new F,Sh=new F,Ks=new F,Xp=new F,Ah=new F,qp=new F,Ol=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=As.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,n),As.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Wp.copy(t).add(n).multiplyScalar(.5),Sh.copy(n).sub(t).normalize(),Ks.copy(this.origin).sub(Wp);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Sh),a=Ks.dot(this.direction),l=-Ks.dot(Sh),c=Ks.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wp).addScaledVector(Sh,u),d}intersectSphere(t,n){As.subVectors(t.center,this.origin);let i=As.dot(this.direction),s=As.dot(As)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,n,i,s,r){Xp.subVectors(n,t),Ah.subVectors(i,t),qp.crossVectors(Xp,Ah);let o=this.direction.dot(qp),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ks.subVectors(this.origin,t);let l=a*this.direction.dot(Ah.crossVectors(Ks,Ah));if(l<0)return null;let c=a*this.direction.dot(Xp.cross(Ks));if(c<0||l+c>o)return null;let h=-a*Ks.dot(qp);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ps=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=dm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xv=new Ae,zr=new Ol,Th=new Rs,vv=new F,Eh=new F,Ch=new F,Rh=new F,Yp=new F,Lh=new F,yv=new F,Ph=new F,le=class extends Cn{constructor(t=new ie,n=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Yp.fromBufferAttribute(f,t),o?Lh.addScaledVector(Yp,h):Lh.addScaledVector(Yp.sub(n),h))}n.add(Lh)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Th.copy(i.boundingSphere),Th.applyMatrix4(r),zr.copy(t.ray).recast(t.near),!(Th.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Th,vv)===null||zr.origin.distanceToSquared(vv)>(t.far-t.near)**2))&&(xv.copy(r).invert(),zr.copy(t.ray).applyMatrix4(xv),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,zr)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=_;M<A;M+=3){let T=a.getX(M),C=a.getX(M+1),y=a.getX(M+2);s=Ih(this,m,t,i,c,h,f,T,C,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);s=Ih(this,o,t,i,c,h,f,x,_,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=_;M<A;M+=3){let T=M,C=M+1,y=M+2;s=Ih(this,m,t,i,c,h,f,T,C,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=g,_=g+1,M=g+2;s=Ih(this,o,t,i,c,h,f,x,_,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function JM(e,t,n,i,s,r,o,a){let l;if(t.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Es,a),l===null)return null;Ph.copy(a),Ph.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ph);return c<n.near||c>n.far?null:{distance:c,point:Ph.clone(),object:e}}function Ih(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,Eh),e.getVertexPosition(l,Ch),e.getVertexPosition(c,Rh);let h=JM(e,t,n,i,Eh,Ch,Rh,yv);if(h){let f=new F;er.getBarycoord(yv,Eh,Ch,Rh,f),s&&(h.uv=er.getInterpolatedAttribute(s,a,l,c,f,new ct)),r&&(h.uv1=er.getInterpolatedAttribute(r,a,l,c,f,new ct)),o&&(h.normal=er.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};er.getNormal(Eh,Ch,Rh,u.normal),h.face=u,h.barycoord=f}return h}var zl=class extends Un{constructor(t=null,n=1,i=1,s,r,o,a,l,c=He,h=He,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _a=class extends Wt{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ua=new Ae,_v=new Ae,Dh=[],Mv=new ns,KM=new Ae,bl=new le,wl=new Rs,Ma=class extends le{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,KM)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ua),Mv.copy(t.boundingBox).applyMatrix4(ua),this.boundingBox.union(Mv)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ua),wl.copy(t.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(wl)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(bl.geometry=this.geometry,bl.material=this.material,bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),t.ray.intersectsSphere(wl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ua),_v.multiplyMatrices(i,ua),bl.matrixWorld=_v,bl.raycast(t,Dh);for(let o=0,a=Dh.length;o<a;o++){let l=Dh[o];l.instanceId=r,l.object=this,n.push(l)}Dh.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zl(new Float32Array(s*this.count),s,this.count,Uu,gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$p=new F,tb=new F,eb=new Kt,ji=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=$p.subVectors(i,n).cross(tb.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta($p),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||eb.getNormalMatrix(t),s=this.coplanarPoint($p).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gr=new Rs,nb=new ct(.5,.5),Fh=new F,Gl=class{constructor(t=new ji,n=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Pi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,m-p,A-x).normalize(),s[1].setComponents(c+o,d+h,m+p,A+x).normalize(),s[2].setComponents(c+a,d+f,m+v,A+_).normalize(),s[3].setComponents(c-a,d-f,m-v,A-_).normalize(),i)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,A-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,A-M).normalize(),n===Pi)s[5].setComponents(c+l,d+u,m+g,A+M).normalize();else if(n===Pl)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(t){Gr.center.set(0,0,0);let n=nb.distanceTo(t.center);return Gr.radius=.7071067811865476+n,Gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Fh.x=s.normal.x>0?t.max.x:t.min.x,Fh.y=s.normal.y>0?t.max.y:t.min.y,Fh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ou=class extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bv=new Ae,im=new Ol,Uh=new Rs,Nh=new F,We=class extends Cn{constructor(t=new ie,n=new ou){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uh.copy(i.boundingSphere),Uh.applyMatrix4(s),Uh.radius+=r,t.ray.intersectsSphere(Uh)===!1)return;bv.copy(s).invert(),im.copy(t.ray).applyMatrix4(bv);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);Nh.fromBufferAttribute(f,g),wv(Nh,g,l,s,t,n,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Nh.fromBufferAttribute(f,p),wv(Nh,p,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wv(e,t,n,i,s,r,o){let a=im.distanceSqToPoint(e);if(a<n){let l=new F;im.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vl=class extends Un{constructor(t=[],n=cr,i,s,r,o,a,l,c,h){super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ir=class extends Un{constructor(t,n,i=Fi,s,r,o,a=He,l=He,c,h=Ki,f=1){if(h!==Ki&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},au=class extends ir{constructor(t,n=Fi,i=cr,s,r,o=He,a=He,l,c=Ki){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,n,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hl=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},is=class e extends ie{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,n,t,o,r,0),p("z","y","x",1,-1,i,n,-t,o,r,1),p("x","z","y",1,1,t,i,n,s,o,2),p("x","z","y",1,-1,t,i,-n,s,o,3),p("x","y","z",1,-1,t,n,i,s,r,4),p("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function p(v,g,m,x,_,M,A,T,C,y,S){let N=M/C,R=A/y,B=M/2,z=A/2,U=T/2,G=C+1,V=y+1,D=0,$=0,Z=new F;for(let at=0;at<V;at++){let lt=at*R-z;for(let it=0;it<G;it++){let Tt=it*N-B;Z[v]=Tt*x,Z[g]=lt*_,Z[m]=U,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[m]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(it/C),f.push(1-at/y),D+=1}}for(let at=0;at<y;at++)for(let lt=0;lt<C;lt++){let it=u+lt+G*at,Tt=u+lt+G*(at+1),re=u+(lt+1)+G*(at+1),Qt=u+(lt+1)+G*at;l.push(it,Tt,Qt),l.push(Tt,re,Qt),$+=6}a.addGroup(d,$,S),d+=$,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ba=class e extends ie{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=i/2,m=0;x(),o===!1&&(t>0&&_(!0),n>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function x(){let M=new F,A=new F,T=0,C=(n-t)/i;for(let y=0;y<=r;y++){let S=[],N=y/r,R=N*(n-t)+t;for(let B=0;B<=s;B++){let z=B/s,U=z*l+a,G=Math.sin(U),V=Math.cos(U);A.x=R*G,A.y=-N*i+g,A.z=R*V,f.push(A.x,A.y,A.z),M.set(G,C,V).normalize(),u.push(M.x,M.y,M.z),d.push(z,1-N),S.push(p++)}v.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){let N=v[S][y],R=v[S+1][y],B=v[S+1][y+1],z=v[S][y+1];(t>0||S!==0)&&(h.push(N,R,z),T+=3),(n>0||S!==r-1)&&(h.push(R,B,z),T+=3)}c.addGroup(m,T,0),m+=T}function _(M){let A=p,T=new ct,C=new F,y=0,S=M===!0?t:n,N=M===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*N,0),u.push(0,N,0),d.push(.5,.5),p++;let R=p;for(let B=0;B<=s;B++){let U=B/s*l+a,G=Math.cos(U),V=Math.sin(U);C.x=S*V,C.y=g*N,C.z=S*G,f.push(C.x,C.y,C.z),u.push(0,N,0),T.x=G*.5+.5,T.y=V*.5*N+.5,d.push(T.x,T.y),p++}for(let B=0;B<s;B++){let z=A+B,U=R+B;M===!0?h.push(U,U+1,z):h.push(U+1,U,z),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lu=class e extends ie{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new F,M=new F,A=new F;for(let T=0;T<n.length;T+=3)d(n[T+0],_),d(n[T+1],M),d(n[T+2],A),l(_,M,A,x)}function l(x,_,M,A){let T=A+1,C=[];for(let y=0;y<=T;y++){C[y]=[];let S=x.clone().lerp(M,y/T),N=_.clone().lerp(M,y/T),R=T-y;for(let B=0;B<=R;B++)B===0&&y===T?C[y][B]=S:C[y][B]=S.clone().lerp(N,B/R)}for(let y=0;y<T;y++)for(let S=0;S<2*(T-y)-1;S++){let N=Math.floor(S/2);S%2===0?(u(C[y][N+1]),u(C[y+1][N]),u(C[y][N])):(u(C[y][N+1]),u(C[y+1][N+1]),u(C[y+1][N]))}}function c(x){let _=new F;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let x=new F;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let M=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(M,1-A)}p(),f()}function f(){for(let x=0;x<o.length;x+=6){let _=o[x+0],M=o[x+2],A=o[x+4],T=Math.max(_,M,A),C=Math.min(_,M,A);T>.9&&C<.1&&(_<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let x=new F,_=new F,M=new F,A=new F,T=new ct,C=new ct,y=new ct;for(let S=0,N=0;S<r.length;S+=9,N+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[N+0],o[N+1]),C.set(o[N+2],o[N+3]),y.set(o[N+4],o[N+5]),A.copy(x).add(_).add(M).divideScalar(3);let R=g(A);v(T,N+0,x,R),v(C,N+2,_,R),v(y,N+4,M,R)}}function v(x,_,M,A){A<0&&x.x===1&&(o[_]=x.x-1),M.x===0&&M.z===0&&(o[_]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new ct:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new Ae;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wa=class extends Kn{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new ct){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cu=class extends wa{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rm(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var kh=new F,Zp=new Rm,jp=new Rm,Qp=new Rm,Sa=class extends Kn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new F){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(kh.subVectors(s[0],s[1]).add(s[0]),c=kh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Zp.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),jp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),Qp.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Zp.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),jp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Qp.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Zp.calc(l),jp.calc(l),Qp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sv(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function ib(e,t){let n=1-e;return n*n*t}function sb(e,t){return 2*(1-e)*e*t}function rb(e,t){return e*e*t}function El(e,t,n,i){return ib(e,t)+sb(e,n)+rb(e,i)}function ob(e,t){let n=1-e;return n*n*n*t}function ab(e,t){let n=1-e;return 3*n*n*e*t}function lb(e,t){return 3*(1-e)*e*e*t}function cb(e,t){return e*e*e*t}function Cl(e,t,n,i,s){return ob(e,t)+ab(e,n)+lb(e,i)+cb(e,s)}var Wl=class extends Kn{constructor(t=new ct,n=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new ct){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Cl(t,s.x,r.x,o.x,a.x),Cl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hu=class extends Kn{constructor(t=new F,n=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new F){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Cl(t,s.x,r.x,o.x,a.x),Cl(t,s.y,r.y,o.y,a.y),Cl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends Kn{constructor(t=new ct,n=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ct){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ct){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uu=class extends Kn{constructor(t=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new F){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Kn{constructor(t=new ct,n=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new ct){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(El(t,s.x,r.x,o.x),El(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},du=class extends Kn{constructor(t=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new F){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(El(t,s.x,r.x,o.x),El(t,s.y,r.y,o.y),El(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ct){let i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Sv(a,l.x,c.x,h.x,f.x),Sv(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new ct().fromArray(s))}return this}},sm=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:Sa,CubicBezierCurve:Wl,CubicBezierCurve3:hu,EllipseCurve:wa,LineCurve:Xl,LineCurve3:uu,QuadraticBezierCurve:ql,QuadraticBezierCurve3:du,SplineCurve:Yl}),fu=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sm[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new sm[s.type]().fromJSON(s))}return this}},$r=class extends fu{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Xl(this.currentPoint.clone(),new ct(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new ql(this.currentPoint.clone(),new ct(t,n),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,o){let a=new Wl(this.currentPoint.clone(),new ct(t,n),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Yl(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,n+l,i,s,r,o),this}absarc(t,n,i,s,r,o){return this.absellipse(t,n,i,i,s,r,o),this}ellipse(t,n,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,s,r,o,a,l),this}absellipse(t,n,i,s,r,o,a,l){let c=new wa(t,n,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Aa=class extends $r{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new $r().fromJSON(s))}return this}};function hb(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=fy(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=mb(e,t,r,n)),e.length>80*n){a=e[0],l=e[1];let h=a,f=l;for(let u=n;u<s;u+=n){let d=e[u],p=e[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return $l(r,o,n,a,l,c,0),o}function fy(e,t,n,i,s){let r;if(s===Tb(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=Av(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=Av(o/i|0,e[o],e[o+1],r);return r&&Ta(r,r.next)&&(jl(r),r=r.next),r}function Zr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Ta(n,n.next)||Pe(n.prev,n,n.next)===0)){if(jl(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function $l(e,t,n,i,s,r,o){if(!e)return;!o&&r&&_b(e,i,s,r);let a=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(r?db(e,i,s,r):ub(e)){t.push(l.i,e.i,c.i),jl(e),e=c.next,a=c.next;continue}if(e=c,e===a){o?o===1?(e=fb(Zr(e),t),$l(e,t,n,i,s,r,2)):o===2&&pb(e,t,n,i,s,r):$l(Zr(e),t,n,i,s,r,1);break}}}function ub(e){let t=e.prev,n=e,i=e.next;if(Pe(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Sl(s,a,r,l,o,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function db(e,t,n,i){let s=e.prev,r=e,o=e.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),v=Math.max(a,l,c),g=Math.max(h,f,u),m=rm(d,p,t,n,i),x=rm(v,g,t,n,i),_=e.prevZ,M=e.nextZ;for(;_&&_.z>=m&&M&&M.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Sl(a,h,l,f,c,u,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Sl(a,h,l,f,c,u,M.x,M.y)&&Pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Sl(a,h,l,f,c,u,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&Sl(a,h,l,f,c,u,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fb(e,t){let n=e;do{let i=n.prev,s=n.next.next;!Ta(i,s)&&my(i,n,n.next,s)&&Zl(i,s)&&Zl(s,i)&&(t.push(i.i,n.i,s.i),jl(n),jl(n.next),n=e=s),n=n.next}while(n!==e);return Zr(n)}function pb(e,t,n,i,s,r){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wb(o,a)){let l=gy(o,a);o=Zr(o,o.next),l=Zr(l,l.next),$l(o,t,n,i,s,r,0),$l(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function mb(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,c=fy(e,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(bb(c))}s.sort(gb);for(let r=0;r<s.length;r++)n=xb(s[r],n);return n}function gb(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function xb(e,t){let n=vb(e,t);if(!n)return t;let i=gy(n,e);return Zr(i,i.next),Zr(n,n.next)}function vb(e,t){let n=t,i=e.x,s=e.y,r=-1/0,o;if(Ta(e,n))return n;do{if(Ta(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r&&(r=f,o=n.x<n.next.x?n:n.next,f===i))return o}n=n.next}while(n!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&py(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);Zl(n,e)&&(f<h||f===h&&(n.x>o.x||n.x===o.x&&yb(o,n)))&&(o=n,h=f)}n=n.next}while(n!==a);return o}function yb(e,t){return Pe(e.prev,e,t.prev)<0&&Pe(t.next,e,e.next)<0}function _b(e,t,n,i){let s=e;do s.z===0&&(s.z=rm(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Mb(s)}function Mb(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(t>1);return e}function rm(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function bb(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function py(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Sl(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&py(e,t,n,i,s,r,o,a)}function wb(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Sb(e,t)&&(Zl(e,t)&&Zl(t,e)&&Ab(e,t)&&(Pe(e.prev,e,t.prev)||Pe(e,t.prev,t))||Ta(e,t)&&Pe(e.prev,e,e.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ta(e,t){return e.x===t.x&&e.y===t.y}function my(e,t,n,i){let s=Oh(Pe(e,t,n)),r=Oh(Pe(e,t,i)),o=Oh(Pe(n,i,e)),a=Oh(Pe(n,i,t));return!!(s!==r&&o!==a||s===0&&Bh(e,n,t)||r===0&&Bh(e,i,t)||o===0&&Bh(n,e,i)||a===0&&Bh(n,t,i))}function Bh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Oh(e){return e>0?1:e<0?-1:0}function Sb(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&my(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Zl(e,t){return Pe(e.prev,e,e.next)<0?Pe(e,t,e.next)>=0&&Pe(e,e.prev,t)>=0:Pe(e,t,e.prev)<0||Pe(e,e.next,t)<0}function Ab(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function gy(e,t){let n=om(e.i,e.x,e.y),i=om(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Av(e,t,n,i){let s=om(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jl(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function om(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tb(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}var am=class{static triangulate(t,n,i=2){return hb(t,n,i)}},Hr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];Tv(t),Ev(i,t);let o=t.length;n.forEach(Tv);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,Ev(i,n[l]);let a=am.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tv(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ev(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ql=class e extends ie{constructor(t=new Aa([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:Eb,_,M=!1,A,T,C,y;if(m){_=m.getSpacedPoints(h),M=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,K),T=new F,C=new F,y=new F}u||(g=0,d=0,p=0,v=0);let S=a.extractPoints(c),N=S.shape,R=S.holes;if(!Hr.isClockWise(N)){N=N.reverse();for(let K=0,nt=R.length;K<nt;K++){let tt=R[K];Hr.isClockWise(tt)&&(R[K]=tt.reverse())}}function z(K){let tt=10000000000000001e-36,vt=K[0];for(let I=1;I<=K.length;I++){let Lt=I%K.length,yt=K[Lt],Ot=yt.x-vt.x,ht=yt.y-vt.y,L=Ot*Ot+ht*ht,w=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(vt.x),Math.abs(vt.y)),W=tt*w*w;if(L<=W){K.splice(Lt,1),I--;continue}vt=yt}}z(N),R.forEach(z);let U=R.length,G=N;for(let K=0;K<U;K++){let nt=R[K];N=N.concat(nt)}function V(K,nt,tt){return nt||qt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(nt,tt)}let D=N.length;function $(K,nt,tt){let vt,I,Lt,yt=K.x-nt.x,Ot=K.y-nt.y,ht=tt.x-K.x,L=tt.y-K.y,w=yt*yt+Ot*Ot,W=yt*L-Ot*ht;if(Math.abs(W)>Number.EPSILON){let X=Math.sqrt(w),J=Math.sqrt(ht*ht+L*L),q=nt.x-Ot/X,bt=nt.y+yt/X,pt=tt.x-L/J,Pt=tt.y+ht/J,Vt=((pt-q)*L-(Pt-bt)*ht)/(yt*L-Ot*ht);vt=q+yt*Vt-K.x,I=bt+Ot*Vt-K.y;let et=vt*vt+I*I;if(et<=2)return new ct(vt,I);Lt=Math.sqrt(et/2)}else{let X=!1;yt>Number.EPSILON?ht>Number.EPSILON&&(X=!0):yt<-Number.EPSILON?ht<-Number.EPSILON&&(X=!0):Math.sign(Ot)===Math.sign(L)&&(X=!0),X?(vt=-Ot,I=yt,Lt=Math.sqrt(w)):(vt=yt,I=Ot,Lt=Math.sqrt(w/2))}return new ct(vt/Lt,I/Lt)}let Z=[];for(let K=0,nt=G.length,tt=nt-1,vt=K+1;K<nt;K++,tt++,vt++)tt===nt&&(tt=0),vt===nt&&(vt=0),Z[K]=$(G[K],G[tt],G[vt]);let at=[],lt,it=Z.concat();for(let K=0,nt=U;K<nt;K++){let tt=R[K];lt=[];for(let vt=0,I=tt.length,Lt=I-1,yt=vt+1;vt<I;vt++,Lt++,yt++)Lt===I&&(Lt=0),yt===I&&(yt=0),lt[vt]=$(tt[vt],tt[Lt],tt[yt]);at.push(lt),it=it.concat(lt)}let Tt;if(g===0)Tt=Hr.triangulateShape(G,R);else{let K=[],nt=[];for(let tt=0;tt<g;tt++){let vt=tt/g,I=d*Math.cos(vt*Math.PI/2),Lt=p*Math.sin(vt*Math.PI/2)+v;for(let yt=0,Ot=G.length;yt<Ot;yt++){let ht=V(G[yt],Z[yt],Lt);Gt(ht.x,ht.y,-I),vt===0&&K.push(ht)}for(let yt=0,Ot=U;yt<Ot;yt++){let ht=R[yt];lt=at[yt];let L=[];for(let w=0,W=ht.length;w<W;w++){let X=V(ht[w],lt[w],Lt);Gt(X.x,X.y,-I),vt===0&&L.push(X)}vt===0&&nt.push(L)}}Tt=Hr.triangulateShape(K,nt)}let re=Tt.length,Qt=p+v;for(let K=0;K<D;K++){let nt=u?V(N[K],it[K],Qt):N[K];M?(C.copy(A.normals[0]).multiplyScalar(nt.x),T.copy(A.binormals[0]).multiplyScalar(nt.y),y.copy(_[0]).add(C).add(T),Gt(y.x,y.y,y.z)):Gt(nt.x,nt.y,0)}for(let K=1;K<=h;K++)for(let nt=0;nt<D;nt++){let tt=u?V(N[nt],it[nt],Qt):N[nt];M?(C.copy(A.normals[K]).multiplyScalar(tt.x),T.copy(A.binormals[K]).multiplyScalar(tt.y),y.copy(_[K]).add(C).add(T),Gt(y.x,y.y,y.z)):Gt(tt.x,tt.y,f/h*K)}for(let K=g-1;K>=0;K--){let nt=K/g,tt=d*Math.cos(nt*Math.PI/2),vt=p*Math.sin(nt*Math.PI/2)+v;for(let I=0,Lt=G.length;I<Lt;I++){let yt=V(G[I],Z[I],vt);Gt(yt.x,yt.y,f+tt)}for(let I=0,Lt=R.length;I<Lt;I++){let yt=R[I];lt=at[I];for(let Ot=0,ht=yt.length;Ot<ht;Ot++){let L=V(yt[Ot],lt[Ot],vt);M?Gt(L.x,L.y+_[h-1].y,_[h-1].x+tt):Gt(L.x,L.y,f+tt)}}}j(),ut();function j(){let K=s.length/3;if(u){let nt=0,tt=D*nt;for(let vt=0;vt<re;vt++){let I=Tt[vt];Dt(I[2]+tt,I[1]+tt,I[0]+tt)}nt=h+g*2,tt=D*nt;for(let vt=0;vt<re;vt++){let I=Tt[vt];Dt(I[0]+tt,I[1]+tt,I[2]+tt)}}else{for(let nt=0;nt<re;nt++){let tt=Tt[nt];Dt(tt[2],tt[1],tt[0])}for(let nt=0;nt<re;nt++){let tt=Tt[nt];Dt(tt[0]+D*h,tt[1]+D*h,tt[2]+D*h)}}i.addGroup(K,s.length/3-K,0)}function ut(){let K=s.length/3,nt=0;ft(G,nt),nt+=G.length;for(let tt=0,vt=R.length;tt<vt;tt++){let I=R[tt];ft(I,nt),nt+=I.length}i.addGroup(K,s.length/3-K,1)}function ft(K,nt){let tt=K.length;for(;--tt>=0;){let vt=tt,I=tt-1;I<0&&(I=K.length-1);for(let Lt=0,yt=h+g*2;Lt<yt;Lt++){let Ot=D*Lt,ht=D*(Lt+1),L=nt+vt+Ot,w=nt+I+Ot,W=nt+I+ht,X=nt+vt+ht;Rt(L,w,W,X)}}}function Gt(K,nt,tt){l.push(K),l.push(nt),l.push(tt)}function Dt(K,nt,tt){he(K),he(nt),he(tt);let vt=s.length/3,I=x.generateTopUV(i,s,vt-3,vt-2,vt-1);jt(I[0]),jt(I[1]),jt(I[2])}function Rt(K,nt,tt,vt){he(K),he(nt),he(vt),he(nt),he(tt),he(vt);let I=s.length/3,Lt=x.generateSideWallUV(i,s,I-6,I-3,I-2,I-1);jt(Lt[0]),jt(Lt[1]),jt(Lt[3]),jt(Lt[1]),jt(Lt[2]),jt(Lt[3])}function he(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function jt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Cb(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sm[s.type]().fromJSON(s)),new e(i,t.options)}},Eb={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-f),new ct(u,1-p),new ct(v,1-m)]:[new ct(a,1-l),new ct(h,1-f),new ct(d,1-p),new ct(g,1-m)]}};function Cb(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Jl=class e extends lu{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Kl=class e extends ie{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/n,f=new F,u=new ct,d=new F,p=new F,v=new F,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=n;x++){let _=i+x*h*s,M=Math.sin(_),A=Math.cos(_);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*M,f.y=t[T].y,f.z=t[T].x*A,o.push(f.x,f.y,f.z),u.x=x/n,u.y=T/(t.length-1),a.push(u.x,u.y);let C=l[3*T+0]*M,y=l[3*T+1],S=l[3*T+0]*A;c.push(C,y,S)}}for(let x=0;x<n;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,A=M,T=M+t.length,C=M+t.length+1,y=M+1;r.push(A,T,y),r.push(C,y,T)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var _n=class e extends ie{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=n/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*u-o;for(let _=0;_<c;_++){let M=_*f-r;p.push(M,-x,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let _=x+c*m,M=x+c*(m+1),A=x+1+c*(m+1),T=x+1+c*m;d.push(_,M,T),d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var sr=class e extends ie{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new F,u=new F,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,M=0;m===0&&o===0?M=.5/n:m===i&&l===Math.PI&&(M=-.5/n);for(let A=0;A<=n;A++){let T=A/n;f.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(T+M,1-_),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<n;x++){let _=h[m][x+1],M=h[m][x],A=h[m+1][x],T=h[m+1][x+1];(m!==0||o>0)&&d.push(_,M,T),(m!==i-1||l<Math.PI)&&d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ea=class e extends ie{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,d=new F,p=new F;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+n*Math.cos(g))*Math.cos(x),d.y=(t+n*Math.cos(g))*Math.sin(x),d.z=n*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,_=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(m,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function io(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function bn(e){let t={};for(let n=0;n<e.length;n++){let i=io(e[n]);for(let s in i)t[s]=i[s]}return t}function Rb(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Lm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var xy={clone:io,merge:bn},Lb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ee=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lb,this.fragmentShader=Pb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=Rb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},pu=class extends ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jr=class extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Em,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qr=class extends jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var mu=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ty,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gu=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var rr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xu=class extends rr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kp,endingEnd:Kp}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tm:r=t,a=2*n-i;break;case em:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tm:o=t,l=2*i-n;break;case em:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,x=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,M=d*g-d*v;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+x*o[c+A]+_*o[l+A]+M*o[f+A];return r}},vu=class extends rr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(s-n),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},yu=class extends rr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_u=class extends rr{interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let v=(i-n)/(s-n),g=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*v;return r}let d=a*2,p=t-1;for(let v=0;v!==a;++v){let g=o[c+v],m=o[l+v],x=p*d+v*2,_=u[x],M=u[x+1],A=t*d+v*2,T=f[A],C=f[A+1],y=(i-n)/(s-n),S,N,R,B,z;for(let U=0;U<8;U++){S=y*y,N=S*y,R=1-y,B=R*R,z=B*R;let V=z*n+3*B*y*_+3*R*S*T+N*s-i;if(Math.abs(V)<1e-10)break;let D=3*B*(_-n)+6*R*y*(T-_)+3*S*(s-T);if(Math.abs(D)<1e-10)break;y=y-V/D,y=Math.max(0,Math.min(1,y))}r[v]=z*g+3*B*y*M+3*R*S*C+N*m}return r}},ti=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zh(n,this.TimeBufferType),this.values=zh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:zh(t.times,Array),values:zh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new _u(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.settings=this.settings),n}setInterpolation(t){let n;switch(t){case Rl:n=this.InterpolantFactoryMethodDiscrete;break;case eu:n=this.InterpolantFactoryMethodLinear;break;case Hh:n=this.InterpolantFactoryMethodSmooth;break;case Jp:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rl;case this.InterpolantFactoryMethodLinear:return eu;case this.InterpolantFactoryMethodSmooth:return Hh;case this.InterpolantFactoryMethodBezier:return Jp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&MM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=n[f+p];if(v!==n[u+p]||v!==n[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)n[u+d]=n[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=eu;var or=class extends ti{constructor(t,n,i){super(t,n,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Rl;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Mu=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Mu.prototype.ValueTypeName="color";var bu=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};bu.prototype.ValueTypeName="number";var wu=class extends rr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=t*a;for(let h=c+a;c!==h;c+=4)ts.slerpFlat(r,0,o,c-a,o,c,l);return r}},tc=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new wu(this.times,this.values,this.getValueSize(),t)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends ti{constructor(t,n,i){super(t,n,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Rl;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Su.prototype.ValueTypeName="vector";var Au=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vy=new Au,Tu=class{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Tu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gh=new F,Vh=new ts,Zi=new F,Jr=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gh,Vh,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gh,Vh,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorld.decompose(Gh,Vh,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gh,Vh,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tr=new F,Cv=new ct,Rv=new ct,yn=class extends Jr{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,n){return this.getViewBounds(t,Cv,Rv),n.subVectors(Rv,Cv)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Al*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var ec=class extends Jr{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var lr=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var da=-90,fa=1,Eu=class extends Cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(da,fa,t,n);s.layers=this.layers,this.add(s);let r=new yn(da,fa,t,n);r.layers=this.layers,this.add(r);let o=new yn(da,fa,t,n);o.layers=this.layers,this.add(o);let a=new yn(da,fa,t,n);a.layers=this.layers,this.add(a);let l=new yn(da,fa,t,n);l.layers=this.layers,this.add(l);let c=new yn(da,fa,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Cu=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pm="\\[\\]\\.:\\/",Ib=new RegExp("["+Pm+"]","g"),Im="[^"+Pm+"]",Db="[^"+Pm.replace("\\.","")+"]",Fb=/((?:WC+[\/:])*)/.source.replace("WC",Im),Ub=/(WCOD+)?/.source.replace("WCOD",Db),Nb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Im),kb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Im),Bb=new RegExp("^"+Fb+Ub+Nb+kb+"$"),Ob=["material","materials","bones","map"],lm=class{constructor(t,n,i){let s=i||Se.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Se=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ib,"")}static parseTrackName(t){let n=Bb.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ob.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=n.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=lm;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GC=new Float32Array(1);var nc=class extends Yr{constructor(t,n,i=1){super(t,n),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let n=super.clone(t);return n.meshPerAttribute=this.meshPerAttribute,n}toJSON(t){let n=super.toJSON(t);return n.isInstancedInterleavedBuffer=!0,n.meshPerAttribute=this.meshPerAttribute,n}};function Dm(e,t,n,i){let s=zb(i);switch(n){case Am:return e*t;case Uu:return e*t/s.components*s.byteLength;case Nu:return e*t/s.components*s.byteLength;case to:return e*t*2/s.components*s.byteLength;case ku:return e*t*2/s.components*s.byteLength;case Tm:return e*t*3/s.components*s.byteLength;case vi:return e*t*4/s.components*s.byteLength;case Bu:return e*t*4/s.components*s.byteLength;case oc:case ac:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lc:case cc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zu:case Vu:return Math.max(e,16)*Math.max(t,8)/4;case Ou:case Gu:return Math.max(e,8)*Math.max(t,8)/2;case Hu:case Wu:case qu:case Yu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xu:case $u:case Zu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ju:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ju:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ku:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case td:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ed:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case id:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case sd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case od:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ad:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ld:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case cd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hd:case ud:case dd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fd:case pd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case md:case gd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function zb(e){switch(e){case ei:case Mm:return{byteLength:1,components:1};case Ra:case bm:case xi:return{byteLength:2,components:1};case Du:case Fu:return{byteLength:2,components:4};case Fi:case Iu:case gi:return{byteLength:4,components:1};case wm:case Sm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Gy(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Xb(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,a),f.length===0)e.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yb=`#ifdef USE_ALPHAHASH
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
#endif`,$b=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jb=`#ifdef USE_AOMAP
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
#endif`,Kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tw=`#ifdef USE_BATCHING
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
#endif`,ew=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rw=`#ifdef USE_IRIDESCENCE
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
#endif`,ow=`#ifdef USE_BUMPMAP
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
#endif`,aw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mw=`#define PI 3.141592653589793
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
} // validated`,gw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xw=`vec3 transformedNormal = objectNormal;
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
#endif`,vw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_w=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bw="gl_FragColor = linearToOutputTexel( gl_FragColor );",ww=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sw=`#ifdef USE_ENVMAP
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
#endif`,Aw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Tw=`#ifdef USE_ENVMAP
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
#endif`,Ew=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cw=`#ifdef USE_ENVMAP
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
#endif`,Rw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dw=`#ifdef USE_GRADIENTMAP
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
}`,Fw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kw=`uniform bool receiveShadow;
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
#endif`,Bw=`#ifdef USE_ENVMAP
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
#endif`,Ow=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hw=`PhysicalMaterial material;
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
#endif`,Ww=`uniform sampler2D dfgLUT;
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
}`,Xw=`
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
#endif`,qw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eS=`#if defined( USE_POINTS_UV )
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
#endif`,nS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aS=`#ifdef USE_MORPHTARGETS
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
#endif`,lS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pS=`#ifdef USE_NORMALMAP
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
#endif`,mS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ES=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LS=`float getShadowMask() {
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
}`,PS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IS=`#ifdef USE_SKINNING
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
#endif`,DS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FS=`#ifdef USE_SKINNING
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
#endif`,US=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OS=`#ifdef USE_TRANSMISSION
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
#endif`,zS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qS=`uniform sampler2D t2D;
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
}`,YS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$S=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QS=`#include <common>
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
}`,JS=`#if DEPTH_PACKING == 3200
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
}`,KS=`#define DISTANCE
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
}`,t4=`#define DISTANCE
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
}`,e4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i4=`uniform float scale;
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
}`,s4=`uniform vec3 diffuse;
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
}`,r4=`#include <common>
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
}`,o4=`uniform vec3 diffuse;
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
}`,a4=`#define LAMBERT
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
}`,l4=`#define LAMBERT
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
}`,c4=`#define MATCAP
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
}`,h4=`#define MATCAP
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
}`,u4=`#define NORMAL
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
}`,d4=`#define NORMAL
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
}`,f4=`#define PHONG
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
}`,p4=`#define PHONG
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
}`,m4=`#define STANDARD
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
}`,g4=`#define STANDARD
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
}`,x4=`#define TOON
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
}`,v4=`#define TOON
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
}`,y4=`uniform float size;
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
}`,_4=`uniform vec3 diffuse;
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
}`,M4=`#include <common>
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
}`,b4=`uniform vec3 color;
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
}`,w4=`uniform float rotation;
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
}`,S4=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:qb,alphahash_pars_fragment:Yb,alphamap_fragment:$b,alphamap_pars_fragment:Zb,alphatest_fragment:jb,alphatest_pars_fragment:Qb,aomap_fragment:Jb,aomap_pars_fragment:Kb,batching_pars_vertex:tw,batching_vertex:ew,begin_vertex:nw,beginnormal_vertex:iw,bsdfs:sw,iridescence_fragment:rw,bumpmap_pars_fragment:ow,clipping_planes_fragment:aw,clipping_planes_pars_fragment:lw,clipping_planes_pars_vertex:cw,clipping_planes_vertex:hw,color_fragment:uw,color_pars_fragment:dw,color_pars_vertex:fw,color_vertex:pw,common:mw,cube_uv_reflection_fragment:gw,defaultnormal_vertex:xw,displacementmap_pars_vertex:vw,displacementmap_vertex:yw,emissivemap_fragment:_w,emissivemap_pars_fragment:Mw,colorspace_fragment:bw,colorspace_pars_fragment:ww,envmap_fragment:Sw,envmap_common_pars_fragment:Aw,envmap_pars_fragment:Tw,envmap_pars_vertex:Ew,envmap_physical_pars_fragment:Bw,envmap_vertex:Cw,fog_vertex:Rw,fog_pars_vertex:Lw,fog_fragment:Pw,fog_pars_fragment:Iw,gradientmap_pars_fragment:Dw,lightmap_pars_fragment:Fw,lights_lambert_fragment:Uw,lights_lambert_pars_fragment:Nw,lights_pars_begin:kw,lights_toon_fragment:Ow,lights_toon_pars_fragment:zw,lights_phong_fragment:Gw,lights_phong_pars_fragment:Vw,lights_physical_fragment:Hw,lights_physical_pars_fragment:Ww,lights_fragment_begin:Xw,lights_fragment_maps:qw,lights_fragment_end:Yw,logdepthbuf_fragment:$w,logdepthbuf_pars_fragment:Zw,logdepthbuf_pars_vertex:jw,logdepthbuf_vertex:Qw,map_fragment:Jw,map_pars_fragment:Kw,map_particle_fragment:tS,map_particle_pars_fragment:eS,metalnessmap_fragment:nS,metalnessmap_pars_fragment:iS,morphinstance_vertex:sS,morphcolor_vertex:rS,morphnormal_vertex:oS,morphtarget_pars_vertex:aS,morphtarget_vertex:lS,normal_fragment_begin:cS,normal_fragment_maps:hS,normal_pars_fragment:uS,normal_pars_vertex:dS,normal_vertex:fS,normalmap_pars_fragment:pS,clearcoat_normal_fragment_begin:mS,clearcoat_normal_fragment_maps:gS,clearcoat_pars_fragment:xS,iridescence_pars_fragment:vS,opaque_fragment:yS,packing:_S,premultiplied_alpha_fragment:MS,project_vertex:bS,dithering_fragment:wS,dithering_pars_fragment:SS,roughnessmap_fragment:AS,roughnessmap_pars_fragment:TS,shadowmap_pars_fragment:ES,shadowmap_pars_vertex:CS,shadowmap_vertex:RS,shadowmask_pars_fragment:LS,skinbase_vertex:PS,skinning_pars_vertex:IS,skinning_vertex:DS,skinnormal_vertex:FS,specularmap_fragment:US,specularmap_pars_fragment:NS,tonemapping_fragment:kS,tonemapping_pars_fragment:BS,transmission_fragment:OS,transmission_pars_fragment:zS,uv_pars_fragment:GS,uv_pars_vertex:VS,uv_vertex:HS,worldpos_vertex:WS,background_vert:XS,background_frag:qS,backgroundCube_vert:YS,backgroundCube_frag:$S,cube_vert:ZS,cube_frag:jS,depth_vert:QS,depth_frag:JS,distance_vert:KS,distance_frag:t4,equirect_vert:e4,equirect_frag:n4,linedashed_vert:i4,linedashed_frag:s4,meshbasic_vert:r4,meshbasic_frag:o4,meshlambert_vert:a4,meshlambert_frag:l4,meshmatcap_vert:c4,meshmatcap_frag:h4,meshnormal_vert:u4,meshnormal_frag:d4,meshphong_vert:f4,meshphong_frag:p4,meshphysical_vert:m4,meshphysical_frag:g4,meshtoon_vert:x4,meshtoon_frag:v4,points_vert:y4,points_frag:_4,shadow_vert:M4,shadow_frag:b4,sprite_vert:w4,sprite_frag:S4},_t={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},rs={basic:{uniforms:bn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:bn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:bn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:bn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:bn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:bn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:bn([_t.points,_t.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:bn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:bn([_t.common,_t.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:bn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:bn([_t.sprite,_t.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:bn([_t.common,_t.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:bn([_t.lights,_t.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};rs.physical={uniforms:bn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var yd={r:0,b:0,g:0},so=new Ii,A4=new Ae;function T4(e,t,n,i,s,r){let o=new Zt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let M=x.backgroundBlurriness>0;_=t.get(_,M)}return _}function p(x){let _=!1,M=d(x);M===null?g(o,a):M&&M.isColor&&(g(M,1),_=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(x,_){let M=d(_);M&&(M.isCubeTexture||M.mapping===sc)?(c===void 0&&(c=new le(new is(1,1,1),new ee({name:"BackgroundCubeMaterial",uniforms:io(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),so.copy(_.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A4.makeRotationFromEuler(so)),c.material.toneMapped=ae.getTransfer(M.colorSpace)!==xe,(h!==M||f!==M.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new le(new _n(2,2),new ee({name:"BackgroundMaterial",uniforms:io(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(M.colorSpace)!==xe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(yd,Lm(e)),n.buffers.color.setClear(yd.r,yd.g,yd.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:v,dispose:m}}function E4(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(R,B,z,U,G){let V=!1,D=f(R,U,z,B);r!==D&&(r=D,c(r.object)),V=d(R,U,z,G),V&&p(R,U,z,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(R,B,z,U),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(R){return e.bindVertexArray(R)}function h(R){return e.deleteVertexArray(R)}function f(R,B,z,U){let G=U.wireframe===!0,V=i[B.id];V===void 0&&(V={},i[B.id]=V);let D=R.isInstancedMesh===!0?R.id:0,$=V[D];$===void 0&&($={},V[D]=$);let Z=$[z.id];Z===void 0&&(Z={},$[z.id]=Z);let at=Z[G];return at===void 0&&(at=u(l()),Z[G]=at),at}function u(R){let B=[],z=[],U=[];for(let G=0;G<n;G++)B[G]=0,z[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:U,object:R,attributes:{},index:null}}function d(R,B,z,U){let G=r.attributes,V=B.attributes,D=0,$=z.getAttributes();for(let Z in $)if($[Z].location>=0){let lt=G[Z],it=V[Z];if(it===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(it=R.instanceColor)),lt===void 0||lt.attribute!==it||it&&lt.data!==it.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function p(R,B,z,U){let G={},V=B.attributes,D=0,$=z.getAttributes();for(let Z in $)if($[Z].location>=0){let lt=V[Z];lt===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor));let it={};it.attribute=lt,lt&&lt.data&&(it.data=lt.data),G[Z]=it,D++}r.attributes=G,r.attributesNum=D,r.index=U}function v(){let R=r.newAttributes;for(let B=0,z=R.length;B<z;B++)R[B]=0}function g(R){m(R,0)}function m(R,B){let z=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;z[R]=1,U[R]===0&&(e.enableVertexAttribArray(R),U[R]=1),G[R]!==B&&(e.vertexAttribDivisor(R,B),G[R]=B)}function x(){let R=r.newAttributes,B=r.enabledAttributes;for(let z=0,U=B.length;z<U;z++)B[z]!==R[z]&&(e.disableVertexAttribArray(z),B[z]=0)}function _(R,B,z,U,G,V,D){D===!0?e.vertexAttribIPointer(R,B,z,G,V):e.vertexAttribPointer(R,B,z,U,G,V)}function M(R,B,z,U){v();let G=U.attributes,V=z.getAttributes(),D=B.defaultAttributeValues;for(let $ in V){let Z=V[$];if(Z.location>=0){let at=G[$];if(at===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),at!==void 0){let lt=at.normalized,it=at.itemSize,Tt=t.get(at);if(Tt===void 0)continue;let re=Tt.buffer,Qt=Tt.type,j=Tt.bytesPerElement,ut=Qt===e.INT||Qt===e.UNSIGNED_INT||at.gpuType===Iu;if(at.isInterleavedBufferAttribute){let ft=at.data,Gt=ft.stride,Dt=at.offset;if(ft.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Z.locationSize;Rt++)m(Z.location+Rt,ft.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Rt=0;Rt<Z.locationSize;Rt++)g(Z.location+Rt);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Rt=0;Rt<Z.locationSize;Rt++)_(Z.location+Rt,it/Z.locationSize,Qt,lt,Gt*j,(Dt+it/Z.locationSize*Rt)*j,ut)}else{if(at.isInstancedBufferAttribute){for(let ft=0;ft<Z.locationSize;ft++)m(Z.location+ft,at.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ft=0;ft<Z.locationSize;ft++)g(Z.location+ft);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ft=0;ft<Z.locationSize;ft++)_(Z.location+ft,it/Z.locationSize,Qt,lt,it*j,it/Z.locationSize*ft*j,ut)}}else if(D!==void 0){let lt=D[$];if(lt!==void 0)switch(lt.length){case 2:e.vertexAttrib2fv(Z.location,lt);break;case 3:e.vertexAttrib3fv(Z.location,lt);break;case 4:e.vertexAttrib4fv(Z.location,lt);break;default:e.vertexAttrib1fv(Z.location,lt)}}}}x()}function A(){S();for(let R in i){let B=i[R];for(let z in B){let U=B[z];for(let G in U){let V=U[G];for(let D in V)h(V[D].object),delete V[D];delete U[G]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;let B=i[R.id];for(let z in B){let U=B[z];for(let G in U){let V=U[G];for(let D in V)h(V[D].object),delete V[D];delete U[G]}}delete i[R.id]}function C(R){for(let B in i){let z=i[B];for(let U in z){let G=z[U];if(G[R.id]===void 0)continue;let V=G[R.id];for(let D in V)h(V[D].object),delete V[D];delete G[R.id]}}}function y(R){for(let B in i){let z=i[B],U=R.isInstancedMesh===!0?R.id:0,G=z[U];if(G!==void 0){for(let V in G){let D=G[V];for(let $ in D)h(D[$].object),delete D[$];delete G[V]}delete z[U],Object.keys(z).length===0&&delete i[B]}}}function S(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function C4(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];n.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R4(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==vi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let y=C===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ei&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gi&&!y)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:A,samples:T}}function L4(e){let t=this,n=null,i=0,s=!1,r=!1,o=new ji,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=e.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,_=x*4,M=m.clippingState||null;l.value=M,M=h(p,u,_,d);for(let A=0;A!==_;++A)M[A]=n[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=d;_!==v;++_,M+=4)o.copy(f[_]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var dr=4,yy=[.125,.215,.35,.446,.526,.582],oo=20,P4=256,hc=new ec,_y=new Zt,Fm=null,Um=0,Nm=0,km=!1,I4=new F,Da=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=I4}=r;Fm=this._renderer.getRenderTarget(),Um=this._renderer.getActiveCubeFace(),Nm=this._renderer.getActiveMipmapLevel(),km=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=by(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Fm,Um,Nm),this._renderer.xr.enabled=km,t.scissorTest=!1,Pa(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===cr||t.mapping===Kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fm=this._renderer.getRenderTarget(),Um=this._renderer.getActiveCubeFace(),Nm=this._renderer.getActiveMipmapLevel(),km=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:xi,format:vi,colorSpace:qr,depthBuffer:!1},s=My(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=My(t,n,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=D4(r)),this._blurMaterial=U4(r,t,n),this._ggxMaterial=F4(r,t,n)}return s}_compileMaterial(t){let n=new le(new ie,t);this._renderer.compile(n,hc)}_sceneToCubeUV(t,n,i,s,r){let l=new yn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(_y),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new le(new is,new Ps({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,m=!0):(g.color.copy(_y),m=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;Pa(s,M*A,_>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(v,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=x}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===cr||t.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wy()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=by());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Pa(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,hc)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);n.autoClear=i}_applyGGXFilter(t,n,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:p}=this,v=this._sizeLods[i],g=3*v*(i>p-dr?i-p+dr:0),m=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-n,Pa(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(a,hc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Pa(t,g,m,3*v,2*v),s.setRenderTarget(t),s.render(a,hc)}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&qt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*oo-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):oo;g>oo&&Yt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${oo}`);let m=[],x=0;for(let C=0;C<oo;++C){let y=C/v,S=Math.exp(-y*y/2);m.push(S),C===0?x+=S:C<g&&(x+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let M=this._sizeLods[s],A=3*M*(s>_-dr?s-_+dr:0),T=4*(this._cubeSize-M);Pa(n,A,T,3*M,2*M),l.setRenderTarget(n),l.render(f,hc)}};function D4(e){let t=[],n=[],i=[],s=e,r=e-dr+1+yy.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>e-dr?l=yy[o-e+dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*d),_=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,y=T>2?0:-1,S=[C,y,0,C+2/3,y,0,C+2/3,y+1,0,C,y,0,C+2/3,y+1,0,C,y+1,0];x.set(S,v*p*T),_.set(u,g*p*T);let N=[T,T,T,T,T,T];M.set(N,m*p*T)}let A=new ie;A.setAttribute("position",new Wt(x,v)),A.setAttribute("uv",new Wt(_,g)),A.setAttribute("faceIndex",new Wt(M,m)),i.push(new le(A,null)),s>dr&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function My(e,t,n){let i=new En(e,t,n);return i.texture.mapping=sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pa(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function F4(e,t,n){return new ee({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:P4,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wd(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function U4(e,t,n){let i=new Float32Array(oo),s=new F(0,1,0);return new ee({name:"SphericalGaussianBlur",defines:{n:oo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wd(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function by(){return new ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wd(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function wy(){return new ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function wd(){return`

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
	`}var Md=class extends En{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vl(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new ee({name:"CubemapFromEquirect",uniforms:io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:mi});r.uniforms.tEquirect.value=n;let o=new le(s,r),a=n.minFilter;return n.minFilter===hr&&(n.minFilter=un),new Eu(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}};function N4(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ru||d===Lu)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Md(p.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,p=d===Ru||d===Lu,v=d===cr||d===Kr;if(p||v){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Da(e)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Da(e)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Ru?u.mapping=cr:d===Lu&&(u.mapping=Kr),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function f(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function k4(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Fl("WebGLRenderer: "+i+" extension not supported."),s}}}function B4(e,t,n,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],e.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(p===void 0)return;if(d!==null){let x=d.array;v=d.version;for(let _=0,M=x.length;_<M;_+=3){let A=x[_+0],T=x[_+1],C=x[_+2];u.push(A,T,T,C,C,A)}}else{let x=p.array;v=p.version;for(let _=0,M=x.length/3-1;_<M;_+=3){let A=_+0,T=_+1,C=_+2;u.push(A,T,T,C,C,A)}}let g=new(p.count>=65535?Bl:kl)(u,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function O4(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,p){p!==0&&(e.drawElementsInstanced(i,d,r,u*o,p),n.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];n.update(g,i,1)}function f(u,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*v[x];n.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function z4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function G4(e,t,n){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*A*4*f),C=new Ul(T,M,A,f);C.type=gi,C.needsUpdate=!0;let y=_*4;for(let N=0;N<f;N++){let R=g[N],B=m[N],z=x[N],U=M*A*4*N;for(let G=0;G<R.count;G++){let V=G*y;d===!0&&(s.fromBufferAttribute(R,G),T[U+V+0]=s.x,T[U+V+1]=s.y,T[U+V+2]=s.z,T[U+V+3]=0),p===!0&&(s.fromBufferAttribute(B,G),T[U+V+4]=s.x,T[U+V+5]=s.y,T[U+V+6]=s.z,T[U+V+7]=0),v===!0&&(s.fromBufferAttribute(z,G),T[U+V+8]=s.x,T[U+V+9]=s.y,T[U+V+10]=s.z,T[U+V+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ct(M,A)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function V4(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var H4={[fm]:"LINEAR_TONE_MAPPING",[pm]:"REINHARD_TONE_MAPPING",[mm]:"CINEON_TONE_MAPPING",[gm]:"ACES_FILMIC_TONE_MAPPING",[vm]:"AGX_TONE_MAPPING",[ym]:"NEUTRAL_TONE_MAPPING",[xm]:"CUSTOM_TONE_MAPPING"};function W4(e,t,n,i,s){let r=new En(t,n,{type:e,depthBuffer:i,stencilBuffer:s}),o=new En(t,n,{type:xi,depthBuffer:!1,stencilBuffer:!1}),a=new ie;a.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new fe([0,2,0,0,2,0],2));let l=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new le(a,l),h=new ec(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,v=null,g=[],m=!1;this.setSize=function(x,_){r.setSize(x,_),o.setSize(x,_);for(let M=0;M<g.length;M++){let A=g[M];A.setSize&&A.setSize(x,_)}},this.setEffects=function(x){g=x,m=g.length>0&&g[0].isRenderPass===!0;let _=r.width,M=r.height;for(let A=0;A<g.length;A++){let T=g[A];T.setSize&&T.setSize(_,M)}},this.begin=function(x,_){if(d||x.toneMapping===Di&&g.length===0)return!1;if(v=_,_!==null){let M=_.width,A=_.height;(r.width!==M||r.height!==A)&&this.setSize(M,A)}return m===!1&&x.setRenderTarget(r),p=x.toneMapping,x.toneMapping=Di,!0},this.hasRenderPass=function(){return m},this.end=function(x,_){x.toneMapping=p,d=!0;let M=r,A=o;for(let T=0;T<g.length;T++){let C=g[T];if(C.enabled!==!1&&(C.render(x,A,M,_),C.needsSwap!==!1)){let y=M;M=A,A=y}}if(f!==x.outputColorSpace||u!==x.toneMapping){f=x.outputColorSpace,u=x.toneMapping,l.defines={},ae.getTransfer(f)===xe&&(l.defines.SRGB_TRANSFER="");let T=H4[u];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(v),x.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var Vy=new Un,zm=new ir(1,1),Hy=new Ul,Wy=new ru,Xy=new Vl,Sy=[],Ay=[],Ty=new Float32Array(16),Ey=new Float32Array(9),Cy=new Float32Array(4);function Fa(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Sy[s];if(r===void 0&&(r=new Float32Array(s),Sy[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ke(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Sd(e,t){let n=Ay[t];n===void 0&&(n=new Int32Array(t),Ay[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function X4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function q4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2fv(this.addr,t),tn(n,t)}}function Y4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ke(n,t))return;e.uniform3fv(this.addr,t),tn(n,t)}}function $4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4fv(this.addr,t),tn(n,t)}}function Z4(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tn(n,t)}else{if(Ke(n,i))return;Cy.set(i),e.uniformMatrix2fv(this.addr,!1,Cy),tn(n,i)}}function j4(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tn(n,t)}else{if(Ke(n,i))return;Ey.set(i),e.uniformMatrix3fv(this.addr,!1,Ey),tn(n,i)}}function Q4(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tn(n,t)}else{if(Ke(n,i))return;Ty.set(i),e.uniformMatrix4fv(this.addr,!1,Ty),tn(n,i)}}function J4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function K4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2iv(this.addr,t),tn(n,t)}}function tA(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ke(n,t))return;e.uniform3iv(this.addr,t),tn(n,t)}}function eA(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4iv(this.addr,t),tn(n,t)}}function nA(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function iA(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2uiv(this.addr,t),tn(n,t)}}function sA(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ke(n,t))return;e.uniform3uiv(this.addr,t),tn(n,t)}}function rA(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4uiv(this.addr,t),tn(n,t)}}function oA(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(zm.compareFunction=n.isReversedDepthBuffer()?vd:xd,r=zm):r=Vy,n.setTexture2D(t||r,s)}function aA(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Wy,s)}function lA(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Xy,s)}function cA(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Hy,s)}function hA(e){switch(e){case 5126:return X4;case 35664:return q4;case 35665:return Y4;case 35666:return $4;case 35674:return Z4;case 35675:return j4;case 35676:return Q4;case 5124:case 35670:return J4;case 35667:case 35671:return K4;case 35668:case 35672:return tA;case 35669:case 35673:return eA;case 5125:return nA;case 36294:return iA;case 36295:return sA;case 36296:return rA;case 35678:case 36198:case 36298:case 36306:case 35682:return oA;case 35679:case 36299:case 36307:return aA;case 35680:case 36300:case 36308:case 36293:return lA;case 36289:case 36303:case 36311:case 36292:return cA}}function uA(e,t){e.uniform1fv(this.addr,t)}function dA(e,t){let n=Fa(t,this.size,2);e.uniform2fv(this.addr,n)}function fA(e,t){let n=Fa(t,this.size,3);e.uniform3fv(this.addr,n)}function pA(e,t){let n=Fa(t,this.size,4);e.uniform4fv(this.addr,n)}function mA(e,t){let n=Fa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gA(e,t){let n=Fa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xA(e,t){let n=Fa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vA(e,t){e.uniform1iv(this.addr,t)}function yA(e,t){e.uniform2iv(this.addr,t)}function _A(e,t){e.uniform3iv(this.addr,t)}function MA(e,t){e.uniform4iv(this.addr,t)}function bA(e,t){e.uniform1uiv(this.addr,t)}function wA(e,t){e.uniform2uiv(this.addr,t)}function SA(e,t){e.uniform3uiv(this.addr,t)}function AA(e,t){e.uniform4uiv(this.addr,t)}function TA(e,t,n){let i=this.cache,s=t.length,r=Sd(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=zm:o=Vy;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function EA(e,t,n){let i=this.cache,s=t.length,r=Sd(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Wy,r[o])}function CA(e,t,n){let i=this.cache,s=t.length,r=Sd(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Xy,r[o])}function RA(e,t,n){let i=this.cache,s=t.length,r=Sd(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Hy,r[o])}function LA(e){switch(e){case 5126:return uA;case 35664:return dA;case 35665:return fA;case 35666:return pA;case 35674:return mA;case 35675:return gA;case 35676:return xA;case 5124:case 35670:return vA;case 35667:case 35671:return yA;case 35668:case 35672:return _A;case 35669:case 35673:return MA;case 5125:return bA;case 36294:return wA;case 36295:return SA;case 36296:return AA;case 35678:case 36198:case 36298:case 36306:case 35682:return TA;case 35679:case 36299:case 36307:return EA;case 35680:case 36300:case 36308:case 36293:return CA;case 36289:case 36303:case 36311:case 36292:return RA}}var Gm=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=hA(n.type)}},Vm=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=LA(n.type)}},Hm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},Bm=/(\w+)(\])?(\[|\.)?/g;function Ry(e,t){e.seq.push(t),e.map[t.id]=t}function PA(e,t,n){let i=e.name,s=i.length;for(Bm.lastIndex=0;;){let r=Bm.exec(i),o=Bm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ry(n,c===void 0?new Gm(a,e,t):new Vm(a,e,t));break}else{let f=n.map[a];f===void 0&&(f=new Hm(a),Ry(n,f)),n=f}}}var Ia=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);PA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function Ly(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var IA=37297,DA=0;function FA(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Py=new Kt;function UA(e){ae._getMatrix(Py,ae.workingColorSpace,e);let t=`mat3( ${Py.elements.map(n=>n.toFixed(4))} )`;switch(ae.getTransfer(e)){case Ll:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Iy(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+FA(e.getShaderSource(t),a)}else return r}function NA(e,t){let n=UA(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var kA={[fm]:"Linear",[pm]:"Reinhard",[mm]:"Cineon",[gm]:"ACESFilmic",[vm]:"AgX",[ym]:"Neutral",[xm]:"Custom"};function BA(e,t){let n=kA[t];return n===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var _d=new F;function OA(){ae.getLuminanceCoefficients(_d);let e=_d.x.toFixed(4),t=_d.y.toFixed(4),n=_d.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zA(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function GA(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function VA(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function dc(e){return e!==""}function Dy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var HA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wm(e){return e.replace(HA,XA)}var WA=new Map;function XA(e,t){let n=te[t];if(n===void 0){let i=WA.get(t);if(i!==void 0)n=te[i],Yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wm(n)}var qA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uy(e){return e.replace(qA,YA)}function YA(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ny(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var $A={[ic]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function ZA(e){return $A[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jA={[cr]:"ENVMAP_TYPE_CUBE",[Kr]:"ENVMAP_TYPE_CUBE",[sc]:"ENVMAP_TYPE_CUBE_UV"};function QA(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":jA[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var JA={[Kr]:"ENVMAP_MODE_REFRACTION"};function KA(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":JA[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tT={[dm]:"ENVMAP_BLENDING_MULTIPLY",[Qv]:"ENVMAP_BLENDING_MIX",[Jv]:"ENVMAP_BLENDING_ADD"};function eT(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":tT[e.combine]||"ENVMAP_BLENDING_NONE"}function nT(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function iT(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=ZA(n),c=QA(n),h=KA(n),f=eT(n),u=nT(n),d=zA(n),p=GA(r),v=s.createProgram(),g,m,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(dc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(dc).join(`
`),m.length>0&&(m+=`
`)):(g=[Ny(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),m=[Ny(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Di?"#define TONE_MAPPING":"",n.toneMapping!==Di?te.tonemapping_pars_fragment:"",n.toneMapping!==Di?BA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,NA("linearToOutputTexel",n.outputColorSpace),OA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),o=Wm(o),o=Dy(o,n),o=Fy(o,n),a=Wm(a),a=Dy(a,n),a=Fy(a,n),o=Uy(o),a=Uy(a),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+g+o,M=x+m+a,A=Ly(s,s.VERTEX_SHADER,_),T=Ly(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,T),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(R){if(e.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(T)||"",G=B.trim(),V=z.trim(),D=U.trim(),$=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,A,T);else{let at=Iy(s,A,"vertex"),lt=Iy(s,T,"fragment");qt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+at+`
`+lt)}else G!==""?Yt("WebGLProgram: Program Info Log:",G):(V===""||D==="")&&(Z=!1);Z&&(R.diagnostics={runnable:$,programLog:G,vertexShader:{log:V,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(A),s.deleteShader(T),y=new Ia(s,v),S=VA(s,v)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(v,IA)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=DA++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}var sT=0,Xm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new qm(t),n.set(t,i)),i}},qm=class{constructor(t){this.id=sT++,this.code=t,this.usedTimes=0}};function rT(e,t,n,i,s,r){let o=new Nl,a=new Xm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,S,N,R,B){let z=R.fog,U=B.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=t.get(y.envMap||G,V),$=D&&D.mapping===sc?D.image.height:null,Z=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Yt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let at=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,lt=at!==void 0?at.length:0,it=0;U.morphAttributes.position!==void 0&&(it=1),U.morphAttributes.normal!==void 0&&(it=2),U.morphAttributes.color!==void 0&&(it=3);let Tt,re,Qt,j;if(Z){let pe=rs[Z];Tt=pe.vertexShader,re=pe.fragmentShader}else Tt=y.vertexShader,re=y.fragmentShader,a.update(y),Qt=a.getVertexShaderID(y),j=a.getFragmentShaderID(y);let ut=e.getRenderTarget(),ft=e.state.buffers.depth.getReversed(),Gt=B.isInstancedMesh===!0,Dt=B.isBatchedMesh===!0,Rt=!!y.map,he=!!y.matcap,jt=!!D,K=!!y.aoMap,nt=!!y.lightMap,tt=!!y.bumpMap,vt=!!y.normalMap,I=!!y.displacementMap,Lt=!!y.emissiveMap,yt=!!y.metalnessMap,Ot=!!y.roughnessMap,ht=y.anisotropy>0,L=y.clearcoat>0,w=y.dispersion>0,W=y.iridescence>0,X=y.sheen>0,J=y.transmission>0,q=ht&&!!y.anisotropyMap,bt=L&&!!y.clearcoatMap,pt=L&&!!y.clearcoatNormalMap,Pt=L&&!!y.clearcoatRoughnessMap,Vt=W&&!!y.iridescenceMap,et=W&&!!y.iridescenceThicknessMap,st=X&&!!y.sheenColorMap,At=X&&!!y.sheenRoughnessMap,Et=!!y.specularMap,xt=!!y.specularColorMap,Xt=!!y.specularIntensityMap,H=J&&!!y.transmissionMap,mt=J&&!!y.thicknessMap,ot=!!y.gradientMap,wt=!!y.alphaMap,rt=y.alphaTest>0,Y=!!y.alphaHash,Mt=!!y.extensions,$t=Di;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&($t=e.toneMapping);let ge={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Tt,fragmentShader:re,defines:y.defines,customVertexShaderID:Qt,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,outputColorSpace:ut===null?e.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:qr,alphaToCoverage:!!y.alphaToCoverage,map:Rt,matcap:he,envMap:jt,envMapMode:jt&&D.mapping,envMapCubeUVHeight:$,aoMap:K,lightMap:nt,bumpMap:tt,normalMap:vt,displacementMap:I,emissiveMap:Lt,normalMapObjectSpace:vt&&y.normalMapType===ey,normalMapTangentSpace:vt&&y.normalMapType===Em,metalnessMap:yt,roughnessMap:Ot,anisotropy:ht,anisotropyMap:q,clearcoat:L,clearcoatMap:bt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Pt,dispersion:w,iridescence:W,iridescenceMap:Vt,iridescenceThicknessMap:et,sheen:X,sheenColorMap:st,sheenRoughnessMap:At,specularMap:Et,specularColorMap:xt,specularIntensityMap:Xt,transmission:J,transmissionMap:H,thicknessMap:mt,gradientMap:ot,opaque:y.transparent===!1&&y.blending===Wr&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:rt,alphaHash:Y,combine:y.combine,mapUv:Rt&&p(y.map.channel),aoMapUv:K&&p(y.aoMap.channel),lightMapUv:nt&&p(y.lightMap.channel),bumpMapUv:tt&&p(y.bumpMap.channel),normalMapUv:vt&&p(y.normalMap.channel),displacementMapUv:I&&p(y.displacementMap.channel),emissiveMapUv:Lt&&p(y.emissiveMap.channel),metalnessMapUv:yt&&p(y.metalnessMap.channel),roughnessMapUv:Ot&&p(y.roughnessMap.channel),anisotropyMapUv:q&&p(y.anisotropyMap.channel),clearcoatMapUv:bt&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:st&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:At&&p(y.sheenRoughnessMap.channel),specularMapUv:Et&&p(y.specularMap.channel),specularColorMapUv:xt&&p(y.specularColorMap.channel),specularIntensityMapUv:Xt&&p(y.specularIntensityMap.channel),transmissionMapUv:H&&p(y.transmissionMap.channel),thicknessMapUv:mt&&p(y.thicknessMap.channel),alphaMapUv:wt&&p(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||ht),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(Rt||wt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:it,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:$t,decodeVideoTexture:Rt&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===xe,decodeVideoTextureEmissive:Lt&&y.emissiveMap.isVideoTexture===!0&&ae.getTransfer(y.emissiveMap.colorSpace)===xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Mn,flipSided:y.side===dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Mt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&y.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function g(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(S,y),x(S,y),S.push(e.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let S=d[y.type],N;if(S){let R=rs[S];N=xy.clone(R.uniforms)}else N=y.uniforms;return N}function M(y,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new iT(e,S,y,s),c.push(N),h.set(S,N)),N}function A(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function C(){a.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:_,acquireProgram:M,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:C}}function oT(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function aT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function ky(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function By(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,v,g,m){let x=e[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},e[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,d,p,v,g,m){let x=a(u,d,p,v,g,m);p.transmission>0?i.push(x):p.transparent===!0?s.push(x):n.push(x)}function c(u,d,p,v,g,m){let x=a(u,d,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):n.unshift(x)}function h(u,d){n.length>1&&n.sort(u||aT),i.length>1&&i.sort(d||ky),s.length>1&&s.sort(d||ky)}function f(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function lT(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new By,e.set(i,[o])):s>=r.length?(o=new By,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function cT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new Zt};break;case"SpotLight":n={position:new F,direction:new F,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":n={color:new Zt,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function hT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var uT=0;function dT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function fT(e){let t=new cT,n=hT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Ae,o=new Ae;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,x=0,_=0,M=0,A=0,T=0,C=0;c.sort(dT);for(let S=0,N=c.length;S<N;S++){let R=c[S],B=R.color,z=R.intensity,U=R.distance,G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===to?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=B.r*z,f+=B.g*z,u+=B.b*z;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],z);C++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,$=n.get(R);$.shadowIntensity=D.intensity,$.shadowBias=D.bias,$.shadowNormalBias=D.normalBias,$.shadowRadius=D.radius,$.shadowMapSize=D.mapSize,i.directionalShadow[d]=$,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=R.shadow.matrix,x++}i.directional[d]=V,d++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(B).multiplyScalar(z),V.distance=U,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[v]=V;let D=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,D.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=D.matrix,R.castShadow){let $=n.get(R);$.shadowIntensity=D.intensity,$.shadowBias=D.bias,$.shadowNormalBias=D.normalBias,$.shadowRadius=D.radius,$.shadowMapSize=D.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=G,M++}v++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(B).multiplyScalar(z),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=V,g++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let D=R.shadow,$=n.get(R);$.shadowIntensity=D.intensity,$.shadowBias=D.bias,$.shadowNormalBias=D.normalBias,$.shadowRadius=D.radius,$.shadowMapSize=D.mapSize,$.shadowCameraNear=D.camera.near,$.shadowCameraFar=D.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=R.shadow.matrix,_++}i.point[p]=V,p++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(z),V.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[m]=V,m++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let y=i.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==v||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==x||y.numPointShadows!==_||y.numSpotShadows!==M||y.numSpotMaps!==A||y.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,y.directionalLength=d,y.pointLength=p,y.spotLength=v,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=x,y.numPointShadows=_,y.numSpotShadows=M,y.numSpotMaps=A,y.numLightProbes=C,i.version=uT++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let _=c[m];if(_.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(_.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function Oy(e){let t=new fT(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function pT(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Oy(e),t.set(s,[a])):r>=o.length?(a=new Oy(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var mT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gT=`uniform sampler2D shadow_pass;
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
}`,xT=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],vT=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zy=new Ae,uc=new F,Om=new F;function yT(e,t,n){let i=new Gl,s=new ct,r=new ct,o=new Ne,a=new mu,l=new gu,c={},h=n.maxTextureSize,f={[Es]:dn,[dn]:Es,[Mn]:Mn},u=new ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:mT,fragmentShader:gT}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let m=this.type;this.render=function(T,C,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Iv&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ic);let S=e.getRenderTarget(),N=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),B=e.state;B.setBlending(mi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=m!==this.type;z&&C.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=T.length;U<G;U++){let V=T[U],D=V.shadow;if(D===void 0){Yt("WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let $=D.getFrameExtents();s.multiply($),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,D.mapSize.y=r.y));let Z=e.state.buffers.depth.getReversed();if(D.camera._reversedDepth=Z,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ca){if(V.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new En(s.x,s.y,{format:to,type:xi,minFilter:un,magFilter:un,generateMipmaps:!1}),D.map.texture.name=V.name+".shadowMap",D.map.depthTexture=new ir(s.x,s.y,gi),D.map.depthTexture.name=V.name+".shadowMapDepth",D.map.depthTexture.format=Ki,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=He,D.map.depthTexture.magFilter=He}else V.isPointLight?(D.map=new Md(s.x),D.map.depthTexture=new au(s.x,Fi)):(D.map=new En(s.x,s.y),D.map.depthTexture=new ir(s.x,s.y,Fi)),D.map.depthTexture.name=V.name+".shadowMap",D.map.depthTexture.format=Ki,this.type===ic?(D.map.depthTexture.compareFunction=Z?vd:xd,D.map.depthTexture.minFilter=un,D.map.depthTexture.magFilter=un):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=He,D.map.depthTexture.magFilter=He);D.camera.updateProjectionMatrix()}let at=D.map.isWebGLCubeRenderTarget?6:1;for(let lt=0;lt<at;lt++){if(D.map.isWebGLCubeRenderTarget)e.setRenderTarget(D.map,lt),e.clear();else{lt===0&&(e.setRenderTarget(D.map),e.clear());let it=D.getViewport(lt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),B.viewport(o)}if(V.isPointLight){let it=D.camera,Tt=D.matrix,re=V.distance||it.far;re!==it.far&&(it.far=re,it.updateProjectionMatrix()),uc.setFromMatrixPosition(V.matrixWorld),it.position.copy(uc),Om.copy(it.position),Om.add(xT[lt]),it.up.copy(vT[lt]),it.lookAt(Om),it.updateMatrixWorld(),Tt.makeTranslation(-uc.x,-uc.y,-uc.z),zy.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),D._frustum.setFromProjectionMatrix(zy,it.coordinateSystem,it.reversedDepth)}else D.updateMatrices(V);i=D.getFrustum(),M(C,y,D.camera,V,this.type)}D.isPointLightShadow!==!0&&this.type===Ca&&x(D,y),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(S,N,R)};function x(T,C){let y=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new En(s.x,s.y,{format:to,type:xi})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(C,null,y,u,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(C,null,y,d,v,null)}function _(T,C,y,S){let N=null,R=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)N=R;else if(N=y.isPointLight===!0?l:a,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=N.uuid,z=C.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let G=U[z];G===void 0&&(G=N.clone(),U[z]=G,C.addEventListener("dispose",A)),N=G}if(N.visible=C.visible,N.wireframe=C.wireframe,S===Ca?N.side=C.shadowSide!==null?C.shadowSide:C.side:N.side=C.shadowSide!==null?C.shadowSide:f[C.side],N.alphaMap=C.alphaMap,N.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,N.map=C.map,N.clipShadows=C.clipShadows,N.clippingPlanes=C.clippingPlanes,N.clipIntersection=C.clipIntersection,N.displacementMap=C.displacementMap,N.displacementScale=C.displacementScale,N.displacementBias=C.displacementBias,N.wireframeLinewidth=C.wireframeLinewidth,N.linewidth=C.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let B=e.properties.get(N);B.light=y}return N}function M(T,C,y,S,N){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Ca)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let z=t.update(T),U=T.material;if(Array.isArray(U)){let G=z.groups;for(let V=0,D=G.length;V<D;V++){let $=G[V],Z=U[$.materialIndex];if(Z&&Z.visible){let at=_(T,Z,S,N);T.onBeforeShadow(e,T,C,y,z,at,$),e.renderBufferDirect(y,null,z,at,T,$),T.onAfterShadow(e,T,C,y,z,at,$)}}}else if(U.visible){let G=_(T,U,S,N);T.onBeforeShadow(e,T,C,y,z,G,null),e.renderBufferDirect(y,null,z,G,T,null),T.onAfterShadow(e,T,C,y,z,G,null)}}let B=T.children;for(let z=0,U=B.length;z<U;z++)M(B[z],C,y,S,N)}function A(T){T.target.removeEventListener("dispose",A);for(let y in c){let S=c[y],N=T.target.uuid;N in S&&(S[N].dispose(),delete S[N])}}}function _T(e,t){function n(){let H=!1,mt=new Ne,ot=null,wt=new Ne(0,0,0,0);return{setMask:function(rt){ot!==rt&&!H&&(e.colorMask(rt,rt,rt,rt),ot=rt)},setLocked:function(rt){H=rt},setClear:function(rt,Y,Mt,$t,ge){ge===!0&&(rt*=$t,Y*=$t,Mt*=$t),mt.set(rt,Y,Mt,$t),wt.equals(mt)===!1&&(e.clearColor(rt,Y,Mt,$t),wt.copy(mt))},reset:function(){H=!1,ot=null,wt.set(-1,0,0,0)}}}function i(){let H=!1,mt=!1,ot=null,wt=null,rt=null;return{setReversed:function(Y){if(mt!==Y){let Mt=t.get("EXT_clip_control");Y?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),mt=Y;let $t=rt;rt=null,this.setClear($t)}},getReversed:function(){return mt},setTest:function(Y){Y?ut(e.DEPTH_TEST):ft(e.DEPTH_TEST)},setMask:function(Y){ot!==Y&&!H&&(e.depthMask(Y),ot=Y)},setFunc:function(Y){if(mt&&(Y=uy[Y]),wt!==Y){switch(Y){case qh:e.depthFunc(e.NEVER);break;case Yh:e.depthFunc(e.ALWAYS);break;case $h:e.depthFunc(e.LESS);break;case Xr:e.depthFunc(e.LEQUAL);break;case Zh:e.depthFunc(e.EQUAL);break;case jh:e.depthFunc(e.GEQUAL);break;case Qh:e.depthFunc(e.GREATER);break;case Jh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}wt=Y}},setLocked:function(Y){H=Y},setClear:function(Y){rt!==Y&&(rt=Y,mt&&(Y=1-Y),e.clearDepth(Y))},reset:function(){H=!1,ot=null,wt=null,rt=null,mt=!1}}}function s(){let H=!1,mt=null,ot=null,wt=null,rt=null,Y=null,Mt=null,$t=null,ge=null;return{setTest:function(pe){H||(pe?ut(e.STENCIL_TEST):ft(e.STENCIL_TEST))},setMask:function(pe){mt!==pe&&!H&&(e.stencilMask(pe),mt=pe)},setFunc:function(pe,si,ri){(ot!==pe||wt!==si||rt!==ri)&&(e.stencilFunc(pe,si,ri),ot=pe,wt=si,rt=ri)},setOp:function(pe,si,ri){(Y!==pe||Mt!==si||$t!==ri)&&(e.stencilOp(pe,si,ri),Y=pe,Mt=si,$t=ri)},setLocked:function(pe){H=pe},setClear:function(pe){ge!==pe&&(e.clearStencil(pe),ge=pe)},reset:function(){H=!1,mt=null,ot=null,wt=null,rt=null,Y=null,Mt=null,$t=null,ge=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,_=null,M=null,A=null,T=null,C=new Zt(0,0,0),y=0,S=!1,N=null,R=null,B=null,z=null,U=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,D=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec($)[1]),V=D>=1):$.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=D>=2);let Z=null,at={},lt=e.getParameter(e.SCISSOR_BOX),it=e.getParameter(e.VIEWPORT),Tt=new Ne().fromArray(lt),re=new Ne().fromArray(it);function Qt(H,mt,ot,wt){let rt=new Uint8Array(4),Y=e.createTexture();e.bindTexture(H,Y),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(H,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Mt=0;Mt<ot;Mt++)H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY?e.texImage3D(mt,0,e.RGBA,1,1,wt,0,e.RGBA,e.UNSIGNED_BYTE,rt):e.texImage2D(mt+Mt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,rt);return Y}let j={};j[e.TEXTURE_2D]=Qt(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=Qt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=Qt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=Qt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(e.DEPTH_TEST),o.setFunc(Xr),tt(!1),vt(cm),ut(e.CULL_FACE),K(mi);function ut(H){h[H]!==!0&&(e.enable(H),h[H]=!0)}function ft(H){h[H]!==!1&&(e.disable(H),h[H]=!1)}function Gt(H,mt){return f[H]!==mt?(e.bindFramebuffer(H,mt),f[H]=mt,H===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=mt),H===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=mt),!0):!1}function Dt(H,mt){let ot=d,wt=!1;if(H){ot=u.get(mt),ot===void 0&&(ot=[],u.set(mt,ot));let rt=H.textures;if(ot.length!==rt.length||ot[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,Mt=rt.length;Y<Mt;Y++)ot[Y]=e.COLOR_ATTACHMENT0+Y;ot.length=rt.length,wt=!0}}else ot[0]!==e.BACK&&(ot[0]=e.BACK,wt=!0);wt&&e.drawBuffers(ot)}function Rt(H){return p!==H?(e.useProgram(H),p=H,!0):!1}let he={[nr]:e.FUNC_ADD,[Fv]:e.FUNC_SUBTRACT,[Uv]:e.FUNC_REVERSE_SUBTRACT};he[Nv]=e.MIN,he[kv]=e.MAX;let jt={[Bv]:e.ZERO,[Ov]:e.ONE,[zv]:e.SRC_COLOR,[Wh]:e.SRC_ALPHA,[qv]:e.SRC_ALPHA_SATURATE,[Wv]:e.DST_COLOR,[Vv]:e.DST_ALPHA,[Gv]:e.ONE_MINUS_SRC_COLOR,[Xh]:e.ONE_MINUS_SRC_ALPHA,[Xv]:e.ONE_MINUS_DST_COLOR,[Hv]:e.ONE_MINUS_DST_ALPHA,[Yv]:e.CONSTANT_COLOR,[$v]:e.ONE_MINUS_CONSTANT_COLOR,[Zv]:e.CONSTANT_ALPHA,[jv]:e.ONE_MINUS_CONSTANT_ALPHA};function K(H,mt,ot,wt,rt,Y,Mt,$t,ge,pe){if(H===mi){v===!0&&(ft(e.BLEND),v=!1);return}if(v===!1&&(ut(e.BLEND),v=!0),H!==Dv){if(H!==g||pe!==S){if((m!==nr||M!==nr)&&(e.blendEquation(e.FUNC_ADD),m=nr,M=nr),pe)switch(H){case Wr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ie:e.blendFunc(e.ONE,e.ONE);break;case hm:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case um:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:qt("WebGLState: Invalid blending: ",H);break}else switch(H){case Wr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ie:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case hm:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case um:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",H);break}x=null,_=null,A=null,T=null,C.set(0,0,0),y=0,g=H,S=pe}return}rt=rt||mt,Y=Y||ot,Mt=Mt||wt,(mt!==m||rt!==M)&&(e.blendEquationSeparate(he[mt],he[rt]),m=mt,M=rt),(ot!==x||wt!==_||Y!==A||Mt!==T)&&(e.blendFuncSeparate(jt[ot],jt[wt],jt[Y],jt[Mt]),x=ot,_=wt,A=Y,T=Mt),($t.equals(C)===!1||ge!==y)&&(e.blendColor($t.r,$t.g,$t.b,ge),C.copy($t),y=ge),g=H,S=!1}function nt(H,mt){H.side===Mn?ft(e.CULL_FACE):ut(e.CULL_FACE);let ot=H.side===dn;mt&&(ot=!ot),tt(ot),H.blending===Wr&&H.transparent===!1?K(mi):K(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let wt=H.stencilWrite;a.setTest(wt),wt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(e.SAMPLE_ALPHA_TO_COVERAGE):ft(e.SAMPLE_ALPHA_TO_COVERAGE)}function tt(H){N!==H&&(H?e.frontFace(e.CW):e.frontFace(e.CCW),N=H)}function vt(H){H!==Lv?(ut(e.CULL_FACE),H!==R&&(H===cm?e.cullFace(e.BACK):H===Pv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ft(e.CULL_FACE),R=H}function I(H){H!==B&&(V&&e.lineWidth(H),B=H)}function Lt(H,mt,ot){H?(ut(e.POLYGON_OFFSET_FILL),(z!==mt||U!==ot)&&(z=mt,U=ot,o.getReversed()&&(mt=-mt),e.polygonOffset(mt,ot))):ft(e.POLYGON_OFFSET_FILL)}function yt(H){H?ut(e.SCISSOR_TEST):ft(e.SCISSOR_TEST)}function Ot(H){H===void 0&&(H=e.TEXTURE0+G-1),Z!==H&&(e.activeTexture(H),Z=H)}function ht(H,mt,ot){ot===void 0&&(Z===null?ot=e.TEXTURE0+G-1:ot=Z);let wt=at[ot];wt===void 0&&(wt={type:void 0,texture:void 0},at[ot]=wt),(wt.type!==H||wt.texture!==mt)&&(Z!==ot&&(e.activeTexture(ot),Z=ot),e.bindTexture(H,mt||j[H]),wt.type=H,wt.texture=mt)}function L(){let H=at[Z];H!==void 0&&H.type!==void 0&&(e.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{e.compressedTexImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function W(){try{e.compressedTexImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function X(){try{e.texSubImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function J(){try{e.texSubImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function bt(){try{e.compressedTexSubImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function pt(){try{e.texStorage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function Pt(){try{e.texStorage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function Vt(){try{e.texImage2D(...arguments)}catch(H){qt("WebGLState:",H)}}function et(){try{e.texImage3D(...arguments)}catch(H){qt("WebGLState:",H)}}function st(H){Tt.equals(H)===!1&&(e.scissor(H.x,H.y,H.z,H.w),Tt.copy(H))}function At(H){re.equals(H)===!1&&(e.viewport(H.x,H.y,H.z,H.w),re.copy(H))}function Et(H,mt){let ot=c.get(mt);ot===void 0&&(ot=new WeakMap,c.set(mt,ot));let wt=ot.get(H);wt===void 0&&(wt=e.getUniformBlockIndex(mt,H.name),ot.set(H,wt))}function xt(H,mt){let wt=c.get(mt).get(H);l.get(mt)!==wt&&(e.uniformBlockBinding(mt,wt,H.__bindingPointIndex),l.set(mt,wt))}function Xt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Z=null,at={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,_=null,M=null,A=null,T=null,C=new Zt(0,0,0),y=0,S=!1,N=null,R=null,B=null,z=null,U=null,Tt.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:ft,bindFramebuffer:Gt,drawBuffers:Dt,useProgram:Rt,setBlending:K,setMaterial:nt,setFlipSided:tt,setCullFace:vt,setLineWidth:I,setPolygonOffset:Lt,setScissorTest:yt,activeTexture:Ot,bindTexture:ht,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:Vt,texImage3D:et,updateUBOMapping:Et,uniformBlockBinding:xt,texStorage2D:pt,texStorage3D:Pt,texSubImage2D:X,texSubImage3D:J,compressedTexSubImage2D:q,compressedTexSubImage3D:bt,scissor:st,viewport:At,reset:Xt}}function MT(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return d?new OffscreenCanvas(L,w):Il("canvas")}function v(L,w,W){let X=1,J=ht(L);if((J.width>W||J.height>W)&&(X=W/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let q=Math.floor(X*J.width),bt=Math.floor(X*J.height);f===void 0&&(f=p(q,bt));let pt=w?p(q,bt):f;return pt.width=q,pt.height=bt,pt.getContext("2d").drawImage(L,0,0,q,bt),Yt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+bt+")."),pt}else return"data"in L&&Yt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){e.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(L,w,W,X,J=!1){if(L!==null){if(e[L]!==void 0)return e[L];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let q=w;if(w===e.RED&&(W===e.FLOAT&&(q=e.R32F),W===e.HALF_FLOAT&&(q=e.R16F),W===e.UNSIGNED_BYTE&&(q=e.R8)),w===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(q=e.R8UI),W===e.UNSIGNED_SHORT&&(q=e.R16UI),W===e.UNSIGNED_INT&&(q=e.R32UI),W===e.BYTE&&(q=e.R8I),W===e.SHORT&&(q=e.R16I),W===e.INT&&(q=e.R32I)),w===e.RG&&(W===e.FLOAT&&(q=e.RG32F),W===e.HALF_FLOAT&&(q=e.RG16F),W===e.UNSIGNED_BYTE&&(q=e.RG8)),w===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(q=e.RG8UI),W===e.UNSIGNED_SHORT&&(q=e.RG16UI),W===e.UNSIGNED_INT&&(q=e.RG32UI),W===e.BYTE&&(q=e.RG8I),W===e.SHORT&&(q=e.RG16I),W===e.INT&&(q=e.RG32I)),w===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(q=e.RGB8UI),W===e.UNSIGNED_SHORT&&(q=e.RGB16UI),W===e.UNSIGNED_INT&&(q=e.RGB32UI),W===e.BYTE&&(q=e.RGB8I),W===e.SHORT&&(q=e.RGB16I),W===e.INT&&(q=e.RGB32I)),w===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),W===e.UNSIGNED_INT&&(q=e.RGBA32UI),W===e.BYTE&&(q=e.RGBA8I),W===e.SHORT&&(q=e.RGBA16I),W===e.INT&&(q=e.RGBA32I)),w===e.RGB&&(W===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(q=e.R11F_G11F_B10F)),w===e.RGBA){let bt=J?Ll:ae.getTransfer(X);W===e.FLOAT&&(q=e.RGBA32F),W===e.HALF_FLOAT&&(q=e.RGBA16F),W===e.UNSIGNED_BYTE&&(q=bt===xe?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(L,w){let W;return L?w===null||w===Fi||w===La?W=e.DEPTH24_STENCIL8:w===gi?W=e.DEPTH32F_STENCIL8:w===Ra&&(W=e.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fi||w===La?W=e.DEPTH_COMPONENT24:w===gi?W=e.DEPTH_COMPONENT32F:w===Ra&&(W=e.DEPTH_COMPONENT16),W}function A(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==He&&L.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){let w=L.target;w.removeEventListener("dispose",T),y(w),w.isVideoTexture&&h.delete(w)}function C(L){let w=L.target;w.removeEventListener("dispose",C),N(w)}function y(L){let w=i.get(L);if(w.__webglInit===void 0)return;let W=L.source,X=u.get(W);if(X){let J=X[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(L),Object.keys(X).length===0&&u.delete(W)}i.remove(L)}function S(L){let w=i.get(L);e.deleteTexture(w.__webglTexture);let W=L.source,X=u.get(W);delete X[w.__cacheKey],o.memory.textures--}function N(L){let w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let J=0;J<w.__webglFramebuffer[X].length;J++)e.deleteFramebuffer(w.__webglFramebuffer[X][J]);else e.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)e.deleteFramebuffer(w.__webglFramebuffer[X]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=L.textures;for(let X=0,J=W.length;X<J;X++){let q=i.get(W[X]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(W[X])}i.remove(L)}let R=0;function B(){R=0}function z(){let L=R;return L>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function U(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function G(L,w){let W=i.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let X=L.image;if(X===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,L,w);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+w)}function V(L,w){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){j(W,L,w);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+w)}function D(L,w){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){j(W,L,w);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+w)}function $(L,w){let W=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&W.__version!==L.version){ut(W,L,w);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+w)}let Z={[Kh]:e.REPEAT,[Qi]:e.CLAMP_TO_EDGE,[tu]:e.MIRRORED_REPEAT},at={[He]:e.NEAREST,[Kv]:e.NEAREST_MIPMAP_NEAREST,[rc]:e.NEAREST_MIPMAP_LINEAR,[un]:e.LINEAR,[Pu]:e.LINEAR_MIPMAP_NEAREST,[hr]:e.LINEAR_MIPMAP_LINEAR},lt={[ny]:e.NEVER,[ay]:e.ALWAYS,[iy]:e.LESS,[xd]:e.LEQUAL,[sy]:e.EQUAL,[vd]:e.GEQUAL,[ry]:e.GREATER,[oy]:e.NOTEQUAL};function it(L,w){if(w.type===gi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===un||w.magFilter===Pu||w.magFilter===rc||w.magFilter===hr||w.minFilter===un||w.minFilter===Pu||w.minFilter===rc||w.minFilter===hr)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,Z[w.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Z[w.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Z[w.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,at[w.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==rc&&w.minFilter!==hr||w.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Tt(L,w){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));let X=w.source,J=u.get(X);J===void 0&&(J={},u.set(X,J));let q=U(w);if(q!==L.__cacheKey){J[q]===void 0&&(J[q]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,W=!0),J[q].usedTimes++;let bt=J[L.__cacheKey];bt!==void 0&&(J[L.__cacheKey].usedTimes--,bt.usedTimes===0&&S(w)),L.__cacheKey=q,L.__webglTexture=J[q].texture}return W}function re(L,w,W){return Math.floor(Math.floor(L/W)/w)}function Qt(L,w,W,X){let q=L.updateRanges;if(q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,w.width,w.height,W,X,w.data);else{q.sort((et,st)=>et.start-st.start);let bt=0;for(let et=1;et<q.length;et++){let st=q[bt],At=q[et],Et=st.start+st.count,xt=re(At.start,w.width,4),Xt=re(st.start,w.width,4);At.start<=Et+1&&xt===Xt&&re(At.start+At.count-1,w.width,4)===xt?st.count=Math.max(st.count,At.start+At.count-st.start):(++bt,q[bt]=At)}q.length=bt+1;let pt=e.getParameter(e.UNPACK_ROW_LENGTH),Pt=e.getParameter(e.UNPACK_SKIP_PIXELS),Vt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,w.width);for(let et=0,st=q.length;et<st;et++){let At=q[et],Et=Math.floor(At.start/4),xt=Math.ceil(At.count/4),Xt=Et%w.width,H=Math.floor(Et/w.width),mt=xt,ot=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(e.UNPACK_SKIP_ROWS,H),n.texSubImage2D(e.TEXTURE_2D,0,Xt,H,mt,ot,W,X,w.data)}L.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,pt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(e.UNPACK_SKIP_ROWS,Vt)}}function j(L,w,W){let X=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(X=e.TEXTURE_3D);let J=Tt(L,w),q=w.source;n.bindTexture(X,L.__webglTexture,e.TEXTURE0+W);let bt=i.get(q);if(q.version!==bt.__version||J===!0){n.activeTexture(e.TEXTURE0+W);let pt=ae.getPrimaries(ae.workingColorSpace),Pt=w.colorSpace===Is?null:ae.getPrimaries(w.colorSpace),Vt=w.colorSpace===Is||pt===Pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let et=v(w.image,!1,s.maxTextureSize);et=Ot(w,et);let st=r.convert(w.format,w.colorSpace),At=r.convert(w.type),Et=_(w.internalFormat,st,At,w.colorSpace,w.isVideoTexture);it(X,w);let xt,Xt=w.mipmaps,H=w.isVideoTexture!==!0,mt=bt.__version===void 0||J===!0,ot=q.dataReady,wt=A(w,et);if(w.isDepthTexture)Et=M(w.format===ur,w.type),mt&&(H?n.texStorage2D(e.TEXTURE_2D,1,Et,et.width,et.height):n.texImage2D(e.TEXTURE_2D,0,Et,et.width,et.height,0,st,At,null));else if(w.isDataTexture)if(Xt.length>0){H&&mt&&n.texStorage2D(e.TEXTURE_2D,wt,Et,Xt[0].width,Xt[0].height);for(let rt=0,Y=Xt.length;rt<Y;rt++)xt=Xt[rt],H?ot&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,xt.width,xt.height,st,At,xt.data):n.texImage2D(e.TEXTURE_2D,rt,Et,xt.width,xt.height,0,st,At,xt.data);w.generateMipmaps=!1}else H?(mt&&n.texStorage2D(e.TEXTURE_2D,wt,Et,et.width,et.height),ot&&Qt(w,et,st,At)):n.texImage2D(e.TEXTURE_2D,0,Et,et.width,et.height,0,st,At,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&mt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,wt,Et,Xt[0].width,Xt[0].height,et.depth);for(let rt=0,Y=Xt.length;rt<Y;rt++)if(xt=Xt[rt],w.format!==vi)if(st!==null)if(H){if(ot)if(w.layerUpdates.size>0){let Mt=Dm(xt.width,xt.height,w.format,w.type);for(let $t of w.layerUpdates){let ge=xt.data.subarray($t*Mt/xt.data.BYTES_PER_ELEMENT,($t+1)*Mt/xt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,$t,xt.width,xt.height,1,st,ge)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,xt.width,xt.height,et.depth,st,xt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,Et,xt.width,xt.height,et.depth,0,xt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ot&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,xt.width,xt.height,et.depth,st,At,xt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,Et,xt.width,xt.height,et.depth,0,st,At,xt.data)}else{H&&mt&&n.texStorage2D(e.TEXTURE_2D,wt,Et,Xt[0].width,Xt[0].height);for(let rt=0,Y=Xt.length;rt<Y;rt++)xt=Xt[rt],w.format!==vi?st!==null?H?ot&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,xt.width,xt.height,st,xt.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,Et,xt.width,xt.height,0,xt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ot&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,xt.width,xt.height,st,At,xt.data):n.texImage2D(e.TEXTURE_2D,rt,Et,xt.width,xt.height,0,st,At,xt.data)}else if(w.isDataArrayTexture)if(H){if(mt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,wt,Et,et.width,et.height,et.depth),ot)if(w.layerUpdates.size>0){let rt=Dm(et.width,et.height,w.format,w.type);for(let Y of w.layerUpdates){let Mt=et.data.subarray(Y*rt/et.data.BYTES_PER_ELEMENT,(Y+1)*rt/et.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,et.width,et.height,1,st,At,Mt)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,st,At,et.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Et,et.width,et.height,et.depth,0,st,At,et.data);else if(w.isData3DTexture)H?(mt&&n.texStorage3D(e.TEXTURE_3D,wt,Et,et.width,et.height,et.depth),ot&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,st,At,et.data)):n.texImage3D(e.TEXTURE_3D,0,Et,et.width,et.height,et.depth,0,st,At,et.data);else if(w.isFramebufferTexture){if(mt)if(H)n.texStorage2D(e.TEXTURE_2D,wt,Et,et.width,et.height);else{let rt=et.width,Y=et.height;for(let Mt=0;Mt<wt;Mt++)n.texImage2D(e.TEXTURE_2D,Mt,Et,rt,Y,0,st,At,null),rt>>=1,Y>>=1}}else if(Xt.length>0){if(H&&mt){let rt=ht(Xt[0]);n.texStorage2D(e.TEXTURE_2D,wt,Et,rt.width,rt.height)}for(let rt=0,Y=Xt.length;rt<Y;rt++)xt=Xt[rt],H?ot&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,st,At,xt):n.texImage2D(e.TEXTURE_2D,rt,Et,st,At,xt);w.generateMipmaps=!1}else if(H){if(mt){let rt=ht(et);n.texStorage2D(e.TEXTURE_2D,wt,Et,rt.width,rt.height)}ot&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,st,At,et)}else n.texImage2D(e.TEXTURE_2D,0,Et,st,At,et);g(w)&&m(X),bt.__version=q.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ut(L,w,W){if(w.image.length!==6)return;let X=Tt(L,w),J=w.source;n.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+W);let q=i.get(J);if(J.version!==q.__version||X===!0){n.activeTexture(e.TEXTURE0+W);let bt=ae.getPrimaries(ae.workingColorSpace),pt=w.colorSpace===Is?null:ae.getPrimaries(w.colorSpace),Pt=w.colorSpace===Is||bt===pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Vt=w.isCompressedTexture||w.image[0].isCompressedTexture,et=w.image[0]&&w.image[0].isDataTexture,st=[];for(let Y=0;Y<6;Y++)!Vt&&!et?st[Y]=v(w.image[Y],!0,s.maxCubemapSize):st[Y]=et?w.image[Y].image:w.image[Y],st[Y]=Ot(w,st[Y]);let At=st[0],Et=r.convert(w.format,w.colorSpace),xt=r.convert(w.type),Xt=_(w.internalFormat,Et,xt,w.colorSpace),H=w.isVideoTexture!==!0,mt=q.__version===void 0||X===!0,ot=J.dataReady,wt=A(w,At);it(e.TEXTURE_CUBE_MAP,w);let rt;if(Vt){H&&mt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,wt,Xt,At.width,At.height);for(let Y=0;Y<6;Y++){rt=st[Y].mipmaps;for(let Mt=0;Mt<rt.length;Mt++){let $t=rt[Mt];w.format!==vi?Et!==null?H?ot&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,0,0,$t.width,$t.height,Et,$t.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,Xt,$t.width,$t.height,0,$t.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,0,0,$t.width,$t.height,Et,xt,$t.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,Xt,$t.width,$t.height,0,Et,xt,$t.data)}}}else{if(rt=w.mipmaps,H&&mt){rt.length>0&&wt++;let Y=ht(st[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,wt,Xt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(et){H?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,st[Y].width,st[Y].height,Et,xt,st[Y].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,st[Y].width,st[Y].height,0,Et,xt,st[Y].data);for(let Mt=0;Mt<rt.length;Mt++){let ge=rt[Mt].image[Y].image;H?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,0,0,ge.width,ge.height,Et,xt,ge.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,Xt,ge.width,ge.height,0,Et,xt,ge.data)}}else{H?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Et,xt,st[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,Et,xt,st[Y]);for(let Mt=0;Mt<rt.length;Mt++){let $t=rt[Mt];H?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,0,0,Et,xt,$t.image[Y]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,Xt,Et,xt,$t.image[Y])}}}g(w)&&m(e.TEXTURE_CUBE_MAP),q.__version=J.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ft(L,w,W,X,J,q){let bt=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),Pt=_(W.internalFormat,bt,pt,W.colorSpace),Vt=i.get(w),et=i.get(W);if(et.__renderTarget=w,!Vt.__hasExternalTextures){let st=Math.max(1,w.width>>q),At=Math.max(1,w.height>>q);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?n.texImage3D(J,q,Pt,st,At,w.depth,0,bt,pt,null):n.texImage2D(J,q,Pt,st,At,0,bt,pt,null)}n.bindFramebuffer(e.FRAMEBUFFER,L),Lt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,J,et.__webglTexture,0,I(w)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,J,et.__webglTexture,q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Gt(L,w,W){if(e.bindRenderbuffer(e.RENDERBUFFER,L),w.depthBuffer){let X=w.depthTexture,J=X&&X.isDepthTexture?X.type:null,q=M(w.stencilBuffer,J),bt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Lt(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(w),q,w.width,w.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(w),q,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,q,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,L)}else{let X=w.textures;for(let J=0;J<X.length;J++){let q=X[J],bt=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),Pt=_(q.internalFormat,bt,pt,q.colorSpace);Lt(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(w),Pt,w.width,w.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(w),Pt,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,Pt,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Dt(L,w,W){let X=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(w.depthTexture);if(J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X){if(J.__webglInit===void 0&&(J.__webglInit=!0,w.depthTexture.addEventListener("dispose",T)),J.__webglTexture===void 0){J.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),it(e.TEXTURE_CUBE_MAP,w.depthTexture);let Vt=r.convert(w.depthTexture.format),et=r.convert(w.depthTexture.type),st;w.depthTexture.format===Ki?st=e.DEPTH_COMPONENT24:w.depthTexture.format===ur&&(st=e.DEPTH24_STENCIL8);for(let At=0;At<6;At++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,st,w.width,w.height,0,Vt,et,null)}}else G(w.depthTexture,0);let q=J.__webglTexture,bt=I(w),pt=X?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Pt=w.depthTexture.format===ur?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ki)Lt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pt,pt,q,0,bt):e.framebufferTexture2D(e.FRAMEBUFFER,Pt,pt,q,0);else if(w.depthTexture.format===ur)Lt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Pt,pt,q,0,bt):e.framebufferTexture2D(e.FRAMEBUFFER,Pt,pt,q,0);else throw new Error("Unknown depthTexture format")}function Rt(L){let w=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let X=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),X){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=X}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let X=0;X<6;X++)Dt(w.__webglFramebuffer[X],L,X);else{let X=L.texture.mipmaps;X&&X.length>0?Dt(w.__webglFramebuffer[0],L,0):Dt(w.__webglFramebuffer,L,0)}else if(W){w.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[X]),w.__webglDepthbuffer[X]===void 0)w.__webglDepthbuffer[X]=e.createRenderbuffer(),Gt(w.__webglDepthbuffer[X],L,!1);else{let J=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,q)}}else{let X=L.texture.mipmaps;if(X&&X.length>0?n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),Gt(w.__webglDepthbuffer,L,!1);else{let J=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(L,w,W){let X=i.get(L);w!==void 0&&ft(X.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&Rt(L)}function jt(L){let w=L.texture,W=i.get(L),X=i.get(w);L.addEventListener("dispose",C);let J=L.textures,q=L.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=w.version,o.memory.textures++),q){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let Pt=0;Pt<w.mipmaps.length;Pt++)W.__webglFramebuffer[pt][Pt]=e.createFramebuffer()}else W.__webglFramebuffer[pt]=e.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)W.__webglFramebuffer[pt]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(bt)for(let pt=0,Pt=J.length;pt<Pt;pt++){let Vt=i.get(J[pt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=e.createTexture(),o.memory.textures++)}if(L.samples>0&&Lt(L)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<J.length;pt++){let Pt=J[pt];W.__webglColorRenderbuffer[pt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);let Vt=r.convert(Pt.format,Pt.colorSpace),et=r.convert(Pt.type),st=_(Pt.internalFormat,Vt,et,Pt.colorSpace,L.isXRRenderTarget===!0),At=I(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,At,st,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),Gt(W.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),it(e.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)ft(W.__webglFramebuffer[pt][Pt],L,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt);else ft(W.__webglFramebuffer[pt],L,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(w)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(bt){for(let pt=0,Pt=J.length;pt<Pt;pt++){let Vt=J[pt],et=i.get(Vt),st=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(st,et.__webglTexture),it(st,Vt),ft(W.__webglFramebuffer,L,Vt,e.COLOR_ATTACHMENT0+pt,st,0),g(Vt)&&m(st)}n.unbindTexture()}else{let pt=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pt,X.__webglTexture),it(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)ft(W.__webglFramebuffer[Pt],L,w,e.COLOR_ATTACHMENT0,pt,Pt);else ft(W.__webglFramebuffer,L,w,e.COLOR_ATTACHMENT0,pt,0);g(w)&&m(pt),n.unbindTexture()}L.depthBuffer&&Rt(L)}function K(L){let w=L.textures;for(let W=0,X=w.length;W<X;W++){let J=w[W];if(g(J)){let q=x(L),bt=i.get(J).__webglTexture;n.bindTexture(q,bt),m(q),n.unbindTexture()}}}let nt=[],tt=[];function vt(L){if(L.samples>0){if(Lt(L)===!1){let w=L.textures,W=L.width,X=L.height,J=e.COLOR_BUFFER_BIT,q=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=i.get(L),pt=w.length>1;if(pt)for(let Vt=0;Vt<w.length;Vt++)n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);let Pt=L.texture.mipmaps;Pt&&Pt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Vt=0;Vt<w.length;Vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),pt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,bt.__webglColorRenderbuffer[Vt]);let et=i.get(w[Vt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,et,0)}e.blitFramebuffer(0,0,W,X,0,0,W,X,J,e.NEAREST),l===!0&&(nt.length=0,tt.length=0,nt.push(e.COLOR_ATTACHMENT0+Vt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(nt.push(q),tt.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,tt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),pt)for(let Vt=0;Vt<w.length;Vt++){n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.RENDERBUFFER,bt.__webglColorRenderbuffer[Vt]);let et=i.get(w[Vt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.TEXTURE_2D,et,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function I(L){return Math.min(s.maxSamples,L.samples)}function Lt(L){let w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Ot(L,w){let W=L.colorSpace,X=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==qr&&W!==Is&&(ae.getTransfer(W)===xe?(X!==vi||J!==ei)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",W)),w}function ht(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=D,this.setTextureCube=$,this.rebindTextures=he,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function bT(e,t){function n(i,s=Is){let r,o=ae.getTransfer(s);if(i===ei)return e.UNSIGNED_BYTE;if(i===Du)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Fu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===wm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Sm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mm)return e.BYTE;if(i===bm)return e.SHORT;if(i===Ra)return e.UNSIGNED_SHORT;if(i===Iu)return e.INT;if(i===Fi)return e.UNSIGNED_INT;if(i===gi)return e.FLOAT;if(i===xi)return e.HALF_FLOAT;if(i===Am)return e.ALPHA;if(i===Tm)return e.RGB;if(i===vi)return e.RGBA;if(i===Ki)return e.DEPTH_COMPONENT;if(i===ur)return e.DEPTH_STENCIL;if(i===Uu)return e.RED;if(i===Nu)return e.RED_INTEGER;if(i===to)return e.RG;if(i===ku)return e.RG_INTEGER;if(i===Bu)return e.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===cc)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ou||i===zu||i===Gu||i===Vu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ou)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hu||i===Wu||i===Xu||i===qu||i===Yu||i===$u||i===Zu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hu||i===Wu)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qu)return r.COMPRESSED_R11_EAC;if(i===Yu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$u)return r.COMPRESSED_RG11_EAC;if(i===Zu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ju||i===Qu||i===Ju||i===Ku||i===td||i===ed||i===nd||i===id||i===sd||i===rd||i===od||i===ad||i===ld||i===cd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ju)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qu)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ju)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ku)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===td)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ed)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nd)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===id)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sd)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rd)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===od)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ad)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ld)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cd)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hd||i===ud||i===dd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hd)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ud)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fd||i===pd||i===md||i===gd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===md)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===La?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var wT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ST=`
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

}`,Ym=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Hl(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ee({vertexShader:wT,fragmentShader:ST,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new le(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$m=class extends Cs{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Ym,m={},x=n.getContextAttributes(),_=null,M=null,A=[],T=[],C=new ct,y=null,S=new yn;S.viewport=new Ne;let N=new yn;N.viewport=new Ne;let R=[S,N],B=new Cu,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=A[j];return ut===void 0&&(ut=new va,A[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=A[j];return ut===void 0&&(ut=new va,A[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=A[j];return ut===void 0&&(ut=new va,A[j]=ut),ut.getHandSpace()};function G(j){let ut=T.indexOf(j.inputSource);if(ut===-1)return;let ft=A[ut];ft!==void 0&&(ft.update(j.inputSource,j.frame,c||o),ft.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",D);for(let j=0;j<A.length;j++){let ut=T[j];ut!==null&&(T[j]=null,A[j].disconnect(ut))}z=null,U=null,g.reset();for(let j in m)delete m[j];t.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await n.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Gt=null,Dt=null;x.depth&&(Dt=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ft=x.stencil?ur:Ki,Gt=x.stencil?La:Fi);let Rt={colorFormat:n.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new En(u.textureWidth,u.textureHeight,{format:vi,type:ei,depthTexture:new ir(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new En(d.framebufferWidth,d.framebufferHeight,{format:vi,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(j){for(let ut=0;ut<j.removed.length;ut++){let ft=j.removed[ut],Gt=T.indexOf(ft);Gt>=0&&(T[Gt]=null,A[Gt].disconnect(ft))}for(let ut=0;ut<j.added.length;ut++){let ft=j.added[ut],Gt=T.indexOf(ft);if(Gt===-1){for(let Rt=0;Rt<A.length;Rt++)if(Rt>=T.length){T.push(ft),Gt=Rt;break}else if(T[Rt]===null){T[Rt]=ft,Gt=Rt;break}if(Gt===-1)break}let Dt=A[Gt];Dt&&Dt.connect(ft)}}let $=new F,Z=new F;function at(j,ut,ft){$.setFromMatrixPosition(ut.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);let Gt=$.distanceTo(Z),Dt=ut.projectionMatrix.elements,Rt=ft.projectionMatrix.elements,he=Dt[14]/(Dt[10]-1),jt=Dt[14]/(Dt[10]+1),K=(Dt[9]+1)/Dt[5],nt=(Dt[9]-1)/Dt[5],tt=(Dt[8]-1)/Dt[0],vt=(Rt[8]+1)/Rt[0],I=he*tt,Lt=he*vt,yt=Gt/(-tt+vt),Ot=yt*-tt;if(ut.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ot),j.translateZ(yt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Dt[10]===-1)j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let ht=he+yt,L=jt+yt,w=I-Ot,W=Lt+(Gt-Ot),X=K*jt/L*ht,J=nt*jt/L*ht;j.projectionMatrix.makePerspective(w,W,X,J,ht,L),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function lt(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ut=j.near,ft=j.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),B.near=N.near=S.near=ut,B.far=N.far=S.far=ft,(z!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,U=B.far),B.layers.mask=j.layers.mask|6,S.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;let Gt=j.parent,Dt=B.cameras;lt(B,Gt);for(let Rt=0;Rt<Dt.length;Rt++)lt(Dt[Rt],Gt);Dt.length===2?at(B,S,N):B.projectionMatrix.copy(S.projectionMatrix),it(j,B,Gt)};function it(j,ut,ft){ft===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(ft.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ga*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(j){return m[j]};let Tt=null;function re(j,ut){if(h=ut.getViewerPose(c||o),p=ut,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Gt=!1;ft.length!==B.cameras.length&&(B.cameras.length=0,Gt=!0);for(let jt=0;jt<ft.length;jt++){let K=ft[jt],nt=null;if(d!==null)nt=d.getViewport(K);else{let vt=f.getViewSubImage(u,K);nt=vt.viewport,jt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let tt=R[jt];tt===void 0&&(tt=new yn,tt.layers.enable(jt),tt.viewport=new Ne,R[jt]=tt),tt.matrix.fromArray(K.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(K.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(nt.x,nt.y,nt.width,nt.height),jt===0&&(B.matrix.copy(tt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Gt===!0&&B.cameras.push(tt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let jt=f.getDepthInformation(ft[0]);jt&&jt.isValid&&jt.texture&&g.init(jt,s.renderState)}if(Dt&&Dt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let jt=0;jt<ft.length;jt++){let K=ft[jt].camera;if(K){let nt=m[K];nt||(nt=new Hl,m[K]=nt);let tt=f.getCameraImage(K);nt.sourceTexture=tt}}}}for(let ft=0;ft<A.length;ft++){let Gt=T[ft],Dt=A[ft];Gt!==null&&Dt!==void 0&&Dt.update(Gt,ut,c||o)}Tt&&Tt(j,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Qt=new Gy;Qt.setAnimationLoop(re),this.setAnimationLoop=function(j){Tt=j},this.dispose=function(){}}},ro=new Ii,AT=new Ae;function TT(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Lm(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,M){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,ro.copy(M),ro.x*=-1,ro.y*=-1,ro.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),g.envMapRotation.value.setFromMatrix4(AT.makeRotationFromEuler(ro)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ET(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let M=_.program;i.uniformBlockBinding(x,M)}function c(x,_){let M=s[x.id];M===void 0&&(p(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));let A=_.program;i.updateUBOMapping(x,A);let T=t.render.frame;r[x.id]!==T&&(u(x),r[x.id]=T)}function h(x){let _=f();x.__bindingPointIndex=_;let M=e.createBuffer(),A=x.__size,T=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,A,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=s[x.id],M=x.uniforms,A=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let T=0,C=M.length;T<C;T++){let y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,N=y.length;S<N;S++){let R=y[S];if(d(R,T,S,A)===!0){let B=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],U=0;for(let G=0;G<z.length;G++){let V=z[G],D=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,B+U,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,U),U+=D.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,B,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(x,_,M,A){let T=x.value,C=_+"_"+M;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{let y=A[C];if(typeof T=="number"||typeof T=="boolean"){if(y!==T)return A[C]=T,!0}else if(y.equals(T)===!1)return y.copy(T),!0}return!1}function p(x){let _=x.uniforms,M=0,A=16;for(let C=0,y=_.length;C<y;C++){let S=Array.isArray(_[C])?_[C]:[_[C]];for(let N=0,R=S.length;N<R;N++){let B=S[N],z=Array.isArray(B.value)?B.value:[B.value];for(let U=0,G=z.length;U<G;U++){let V=z[U],D=v(V),$=M%A,Z=$%D.boundary,at=$+Z;M+=Z,at!==0&&A-at<D.storage&&(M+=A-at),B.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=D.storage}}}let T=M%A;return T>0&&(M+=A-T),x.__size=M,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Yt("WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),e.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)e.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var CT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function RT(){return ss===null&&(ss=new zl(CT,16,16,to,xi),ss.name="DFG_LUT",ss.minFilter=un,ss.magFilter=un,ss.wrapS=Qi,ss.wrapT=Qi,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var bd=class{constructor(t={}){let{canvas:n=ly(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,g=new Set([Bu,ku,Nu]),m=new Set([ei,Fi,Ra,La,Du,Fu]),x=new Uint32Array(4),_=new Int32Array(4),M=null,A=null,T=[],C=[],y=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,N=!1;this._outputColorSpace=Jn;let R=0,B=0,z=null,U=-1,G=null,V=new Ne,D=new Ne,$=null,Z=new Zt(0),at=0,lt=n.width,it=n.height,Tt=1,re=null,Qt=null,j=new Ne(0,0,lt,it),ut=new Ne(0,0,lt,it),ft=!1,Gt=new Gl,Dt=!1,Rt=!1,he=new Ae,jt=new F,K=new Ne,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function vt(){return z===null?Tt:1}let I=i;function Lt(E,b){return n.getContext(E,b)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"183"}`),n.addEventListener("webglcontextlost",Mt,!1),n.addEventListener("webglcontextrestored",$t,!1),n.addEventListener("webglcontextcreationerror",ge,!1),I===null){let b="webgl2";if(I=Lt(b,E),I===null)throw Lt(b)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw qt("WebGLRenderer: "+E.message),E}let yt,Ot,ht,L,w,W,X,J,q,bt,pt,Pt,Vt,et,st,At,Et,xt,Xt,H,mt,ot,wt;function rt(){yt=new k4(I),yt.init(),mt=new bT(I,yt),Ot=new R4(I,yt,t,mt),ht=new _T(I,yt),Ot.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),L=new z4(I),w=new oT,W=new MT(I,yt,ht,w,Ot,mt,L),X=new N4(S),J=new Xb(I),ot=new E4(I,J),q=new B4(I,J,L,ot),bt=new V4(I,q,J,ot,L),xt=new G4(I,Ot,W),st=new L4(w),pt=new rT(S,X,yt,Ot,ot,st),Pt=new TT(S,w),Vt=new lT,et=new pT(yt),Et=new T4(S,X,ht,bt,p,l),At=new yT(S,bt,Ot),wt=new ET(I,L,Ot,ht),Xt=new C4(I,yt,L),H=new O4(I,yt,L),L.programs=pt.programs,S.capabilities=Ot,S.extensions=yt,S.properties=w,S.renderLists=Vt,S.shadowMap=At,S.state=ht,S.info=L}rt(),v!==ei&&(y=new W4(v,n.width,n.height,s,r));let Y=new $m(S,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(E){E!==void 0&&(Tt=E,this.setSize(lt,it,!1))},this.getSize=function(E){return E.set(lt,it)},this.setSize=function(E,b,P=!0){if(Y.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=E,it=b,n.width=Math.floor(E*Tt),n.height=Math.floor(b*Tt),P===!0&&(n.style.width=E+"px",n.style.height=b+"px"),y!==null&&y.setSize(n.width,n.height),this.setViewport(0,0,E,b)},this.getDrawingBufferSize=function(E){return E.set(lt*Tt,it*Tt).floor()},this.setDrawingBufferSize=function(E,b,P){lt=E,it=b,Tt=P,n.width=Math.floor(E*P),n.height=Math.floor(b*P),this.setViewport(0,0,E,b)},this.setEffects=function(E){if(v===ei){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let b=0;b<E.length;b++)if(E[b].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(V)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,b,P,k){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,b,P,k),ht.viewport(V.copy(j).multiplyScalar(Tt).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,b,P,k){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,b,P,k),ht.scissor(D.copy(ut).multiplyScalar(Tt).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){ht.setScissorTest(ft=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){Qt=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,b=!0,P=!0){let k=0;if(E){let O=!1;if(z!==null){let Q=z.texture.format;O=g.has(Q)}if(O){let Q=z.texture.type,gt=m.has(Q),dt=Et.getClearColor(),St=Et.getClearAlpha(),Nt=dt.r,Jt=dt.g,se=dt.b;gt?(x[0]=Nt,x[1]=Jt,x[2]=se,x[3]=St,I.clearBufferuiv(I.COLOR,0,x)):(_[0]=Nt,_[1]=Jt,_[2]=se,_[3]=St,I.clearBufferiv(I.COLOR,0,_))}else k|=I.COLOR_BUFFER_BIT}b&&(k|=I.DEPTH_BUFFER_BIT),P&&(k|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&I.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Mt,!1),n.removeEventListener("webglcontextrestored",$t,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),Et.dispose(),Vt.dispose(),et.dispose(),w.dispose(),X.dispose(),bt.dispose(),ot.dispose(),wt.dispose(),pt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Va),Y.removeEventListener("sessionend",ds),oi.stop()};function Mt(E){E.preventDefault(),Dl("WebGLRenderer: Context Lost."),N=!0}function $t(){Dl("WebGLRenderer: Context Restored."),N=!1;let E=L.autoReset,b=At.enabled,P=At.autoUpdate,k=At.needsUpdate,O=At.type;rt(),L.autoReset=E,At.enabled=b,At.autoUpdate=P,At.needsUpdate=k,At.type=O}function ge(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let b=E.target;b.removeEventListener("dispose",pe),si(b)}function si(E){ri(E),w.remove(E)}function ri(E){let b=w.get(E).programs;b!==void 0&&(b.forEach(function(P){pt.releaseProgram(P)}),E.isShaderMaterial&&pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,b,P,k,O,Q){b===null&&(b=nt);let gt=O.isMesh&&O.matrixWorld.determinant()<0,dt=Mr(E,b,P,k,O);ht.setMaterial(k,gt);let St=P.index,Nt=1;if(k.wireframe===!0){if(St=q.getWireframeAttribute(P),St===void 0)return;Nt=2}let Jt=P.drawRange,se=P.attributes.position,Bt=Jt.start*Nt,ye=(Jt.start+Jt.count)*Nt;Q!==null&&(Bt=Math.max(Bt,Q.start*Nt),ye=Math.min(ye,(Q.start+Q.count)*Nt)),St!==null?(Bt=Math.max(Bt,0),ye=Math.min(ye,St.count)):se!=null&&(Bt=Math.max(Bt,0),ye=Math.min(ye,se.count));let Oe=ye-Bt;if(Oe<0||Oe===1/0)return;ot.setup(O,k,dt,P,St);let De,_e=Xt;if(St!==null&&(De=J.get(St),_e=H,_e.setIndex(De)),O.isMesh)k.wireframe===!0?(ht.setLineWidth(k.wireframeLinewidth*vt()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(O.isLine){let mn=k.linewidth;mn===void 0&&(mn=1),ht.setLineWidth(mn*vt()),O.isLineSegments?_e.setMode(I.LINES):O.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else O.isPoints?_e.setMode(I.POINTS):O.isSprite&&_e.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Fl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))_e.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let mn=O._multiDrawStarts,It=O._multiDrawCounts,kn=O._multiDrawCount,ue=St?J.get(St).bytesPerElement:1,bi=w.get(k).currentProgram.getUniforms();for(let Bi=0;Bi<kn;Bi++)bi.setValue(I,"_gl_DrawID",Bi),_e.render(mn[Bi]/ue,It[Bi])}else if(O.isInstancedMesh)_e.renderInstances(Bt,Oe,O.count);else if(P.isInstancedBufferGeometry){let mn=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,It=Math.min(P.instanceCount,mn);_e.renderInstances(Bt,Oe,It)}else _e.render(Bt,Oe)};function ks(E,b,P){E.transparent===!0&&E.side===Mn&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,po(E,b,P),E.side=Es,E.needsUpdate=!0,po(E,b,P),E.side=Mn):po(E,b,P)}this.compile=function(E,b,P=null){P===null&&(P=E),A=et.get(P),A.init(b),C.push(A),P.traverseVisible(function(O){O.isLight&&O.layers.test(b.layers)&&(A.pushLight(O),O.castShadow&&A.pushShadow(O))}),E!==P&&E.traverseVisible(function(O){O.isLight&&O.layers.test(b.layers)&&(A.pushLight(O),O.castShadow&&A.pushShadow(O))}),A.setupLights();let k=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let Q=O.material;if(Q)if(Array.isArray(Q))for(let gt=0;gt<Q.length;gt++){let dt=Q[gt];ks(dt,P,O),k.add(dt)}else ks(Q,P,O),k.add(Q)}),A=C.pop(),k},this.compileAsync=function(E,b,P=null){let k=this.compile(E,b,P);return new Promise(O=>{function Q(){if(k.forEach(function(gt){w.get(gt).currentProgram.isReady()&&k.delete(gt)}),k.size===0){O(E);return}setTimeout(Q,10)}yt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let us=null;function xr(E){us&&us(E)}function Va(){oi.stop()}function ds(){oi.start()}let oi=new Gy;oi.setAnimationLoop(xr),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(E){us=E,Y.setAnimationLoop(E),E===null?oi.stop():oi.start()},Y.addEventListener("sessionstart",Va),Y.addEventListener("sessionend",ds),this.render=function(E,b){if(b!==void 0&&b.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;let P=Y.enabled===!0&&Y.isPresenting===!0,k=y!==null&&(z===null||P)&&y.begin(S,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(b),b=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,b,z),A=et.get(E,C.length),A.init(b),C.push(A),he.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Gt.setFromProjectionMatrix(he,Pi,b.reversedDepth),Rt=this.localClippingEnabled,Dt=st.init(this.clippingPlanes,Rt),M=Vt.get(E,T.length),M.init(),T.push(M),Y.enabled===!0&&Y.isPresenting===!0){let gt=S.xr.getDepthSensingMesh();gt!==null&&vr(gt,b,-1/0,S.sortObjects)}vr(E,b,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(re,Qt),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Et.addToRenderList(M,E),this.info.render.frame++,Dt===!0&&st.beginShadows();let O=A.state.shadowsArray;if(At.render(O,E,b),Dt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset(),(k&&y.hasRenderPass())===!1){let gt=M.opaque,dt=M.transmissive;if(A.setupLights(),b.isArrayCamera){let St=b.cameras;if(dt.length>0)for(let Nt=0,Jt=St.length;Nt<Jt;Nt++){let se=St[Nt];_r(gt,dt,E,se)}tt&&Et.render(E);for(let Nt=0,Jt=St.length;Nt<Jt;Nt++){let se=St[Nt];yr(M,E,se,se.viewport)}}else dt.length>0&&_r(gt,dt,E,b),tt&&Et.render(E),yr(M,E,b)}z!==null&&B===0&&(W.updateMultisampleRenderTarget(z),W.updateRenderTargetMipmap(z)),k&&y.end(S),E.isScene===!0&&E.onAfterRender(S,E,b),ot.resetDefaultState(),U=-1,G=null,C.pop(),C.length>0?(A=C[C.length-1],Dt===!0&&st.setGlobalState(S.clippingPlanes,A.state.camera)):A=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function vr(E,b,P,k){if(E.visible===!1)return;if(E.layers.test(b.layers)){if(E.isGroup)P=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(b);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Gt.intersectsSprite(E)){k&&K.setFromMatrixPosition(E.matrixWorld).applyMatrix4(he);let gt=bt.update(E),dt=E.material;dt.visible&&M.push(E,gt,dt,P,K.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Gt.intersectsObject(E))){let gt=bt.update(E),dt=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),K.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),K.copy(gt.boundingSphere.center)),K.applyMatrix4(E.matrixWorld).applyMatrix4(he)),Array.isArray(dt)){let St=gt.groups;for(let Nt=0,Jt=St.length;Nt<Jt;Nt++){let se=St[Nt],Bt=dt[se.materialIndex];Bt&&Bt.visible&&M.push(E,gt,Bt,P,K.z,se)}}else dt.visible&&M.push(E,gt,dt,P,K.z,null)}}let Q=E.children;for(let gt=0,dt=Q.length;gt<dt;gt++)vr(Q[gt],b,P,k)}function yr(E,b,P,k){let{opaque:O,transmissive:Q,transparent:gt}=E;A.setupLightsView(P),Dt===!0&&st.setGlobalState(S.clippingPlanes,P),k&&ht.viewport(V.copy(k)),O.length>0&&fo(O,b,P),Q.length>0&&fo(Q,b,P),gt.length>0&&fo(gt,b,P),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function _r(E,b,P,k){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Bt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new En(1,1,{generateMipmaps:!0,type:Bt?xi:ei,minFilter:hr,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Q=A.state.transmissionRenderTarget[k.id],gt=k.viewport||V;Q.setSize(gt.z*S.transmissionResolutionScale,gt.w*S.transmissionResolutionScale);let dt=S.getRenderTarget(),St=S.getActiveCubeFace(),Nt=S.getActiveMipmapLevel();S.setRenderTarget(Q),S.getClearColor(Z),at=S.getClearAlpha(),at<1&&S.setClearColor(16777215,.5),S.clear(),tt&&Et.render(P);let Jt=S.toneMapping;S.toneMapping=Di;let se=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),Dt===!0&&st.setGlobalState(S.clippingPlanes,k),fo(E,P,k),W.updateMultisampleRenderTarget(Q),W.updateRenderTargetMipmap(Q),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ye=0,Oe=b.length;ye<Oe;ye++){let De=b[ye],{object:_e,geometry:mn,material:It,group:kn}=De;if(It.side===Mn&&_e.layers.test(k.layers)){let ue=It.side;It.side=dn,It.needsUpdate=!0,Ha(_e,P,k,mn,It,kn),It.side=ue,It.needsUpdate=!0,Bt=!0}}Bt===!0&&(W.updateMultisampleRenderTarget(Q),W.updateRenderTargetMipmap(Q))}S.setRenderTarget(dt,St,Nt),S.setClearColor(Z,at),se!==void 0&&(k.viewport=se),S.toneMapping=Jt}function fo(E,b,P){let k=b.isScene===!0?b.overrideMaterial:null;for(let O=0,Q=E.length;O<Q;O++){let gt=E[O],{object:dt,geometry:St,group:Nt}=gt,Jt=gt.material;Jt.allowOverride===!0&&k!==null&&(Jt=k),dt.layers.test(P.layers)&&Ha(dt,b,P,St,Jt,Nt)}}function Ha(E,b,P,k,O,Q){E.onBeforeRender(S,b,P,k,O,Q),E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(S,b,P,k,E,Q),O.transparent===!0&&O.side===Mn&&O.forceSinglePass===!1?(O.side=dn,O.needsUpdate=!0,S.renderBufferDirect(P,b,k,O,E,Q),O.side=Es,O.needsUpdate=!0,S.renderBufferDirect(P,b,k,O,E,Q),O.side=Mn):S.renderBufferDirect(P,b,k,O,E,Q),E.onAfterRender(S,b,P,k,O,Q)}function po(E,b,P){b.isScene!==!0&&(b=nt);let k=w.get(E),O=A.state.lights,Q=A.state.shadowsArray,gt=O.state.version,dt=pt.getParameters(E,O.state,Q,b,P),St=pt.getProgramCacheKey(dt),Nt=k.programs;k.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?b.environment:null,k.fog=b.fog;let Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;k.envMap=X.get(E.envMap||k.environment,Jt),k.envMapRotation=k.environment!==null&&E.envMap===null?b.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",pe),Nt=new Map,k.programs=Nt);let se=Nt.get(St);if(se!==void 0){if(k.currentProgram===se&&k.lightsStateVersion===gt)return ai(E,dt),se}else dt.uniforms=pt.getUniforms(E),E.onBeforeCompile(dt,S),se=pt.acquireProgram(dt,St),Nt.set(St,se),k.uniforms=dt.uniforms;let Bt=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=st.uniform),ai(E,dt),k.needsLights=Mc(E),k.lightsStateVersion=gt,k.needsLights&&(Bt.ambientLightColor.value=O.state.ambient,Bt.lightProbe.value=O.state.probe,Bt.directionalLights.value=O.state.directional,Bt.directionalLightShadows.value=O.state.directionalShadow,Bt.spotLights.value=O.state.spot,Bt.spotLightShadows.value=O.state.spotShadow,Bt.rectAreaLights.value=O.state.rectArea,Bt.ltc_1.value=O.state.rectAreaLTC1,Bt.ltc_2.value=O.state.rectAreaLTC2,Bt.pointLights.value=O.state.point,Bt.pointLightShadows.value=O.state.pointShadow,Bt.hemisphereLights.value=O.state.hemi,Bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Bt.spotLightMatrix.value=O.state.spotLightMatrix,Bt.spotLightMap.value=O.state.spotLightMap,Bt.pointShadowMatrix.value=O.state.pointShadowMatrix),k.currentProgram=se,k.uniformsList=null,se}function fs(E){if(E.uniformsList===null){let b=E.currentProgram.getUniforms();E.uniformsList=Ia.seqWithValue(b.seq,E.uniforms)}return E.uniformsList}function ai(E,b){let P=w.get(E);P.outputColorSpace=b.outputColorSpace,P.batching=b.batching,P.batchingColor=b.batchingColor,P.instancing=b.instancing,P.instancingColor=b.instancingColor,P.instancingMorph=b.instancingMorph,P.skinning=b.skinning,P.morphTargets=b.morphTargets,P.morphNormals=b.morphNormals,P.morphColors=b.morphColors,P.morphTargetsCount=b.morphTargetsCount,P.numClippingPlanes=b.numClippingPlanes,P.numIntersection=b.numClipIntersection,P.vertexAlphas=b.vertexAlphas,P.vertexTangents=b.vertexTangents,P.toneMapping=b.toneMapping}function Mr(E,b,P,k,O){b.isScene!==!0&&(b=nt),W.resetTextureUnits();let Q=b.fog,gt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?b.environment:null,dt=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:qr,St=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Nt=X.get(k.envMap||gt,St),Jt=k.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,se=!!P.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Bt=!!P.morphAttributes.position,ye=!!P.morphAttributes.normal,Oe=!!P.morphAttributes.color,De=Di;k.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(De=S.toneMapping);let _e=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,mn=_e!==void 0?_e.length:0,It=w.get(k),kn=A.state.lights;if(Dt===!0&&(Rt===!0||E!==G)){let en=E===G&&k.id===U;st.setState(k,E,en)}let ue=!1;k.version===It.__version?(It.needsLights&&It.lightsStateVersion!==kn.state.version||It.outputColorSpace!==dt||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==Nt||k.fog===!0&&It.fog!==Q||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==Jt||It.vertexTangents!==se||It.morphTargets!==Bt||It.morphNormals!==ye||It.morphColors!==Oe||It.toneMapping!==De||It.morphTargetsCount!==mn)&&(ue=!0):(ue=!0,It.__version=k.version);let bi=It.currentProgram;ue===!0&&(bi=po(k,b,O));let Bi=!1,br=!1,mo=!1,be=bi.getUniforms(),an=It.uniforms;if(ht.useProgram(bi.program)&&(Bi=!0,br=!0,mo=!0),k.id!==U&&(U=k.id,br=!0),Bi||G!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),be.setValue(I,"projectionMatrix",E.projectionMatrix),be.setValue(I,"viewMatrix",E.matrixWorldInverse);let zs=be.map.cameraPosition;zs!==void 0&&zs.setValue(I,jt.setFromMatrixPosition(E.matrixWorld)),Ot.logarithmicDepthBuffer&&be.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&be.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,br=!0,mo=!0)}if(It.needsLights&&(kn.state.directionalShadowMap.length>0&&be.setValue(I,"directionalShadowMap",kn.state.directionalShadowMap,W),kn.state.spotShadowMap.length>0&&be.setValue(I,"spotShadowMap",kn.state.spotShadowMap,W),kn.state.pointShadowMap.length>0&&be.setValue(I,"pointShadowMap",kn.state.pointShadowMap,W)),O.isSkinnedMesh){be.setOptional(I,O,"bindMatrix"),be.setOptional(I,O,"bindMatrixInverse");let en=O.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),be.setValue(I,"boneTexture",en.boneTexture,W))}O.isBatchedMesh&&(be.setOptional(I,O,"batchingTexture"),be.setValue(I,"batchingTexture",O._matricesTexture,W),be.setOptional(I,O,"batchingIdTexture"),be.setValue(I,"batchingIdTexture",O._indirectTexture,W),be.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&be.setValue(I,"batchingColorTexture",O._colorsTexture,W));let Os=P.morphAttributes;if((Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0)&&xt.update(O,P,bi),(br||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,be.setValue(I,"receiveShadow",O.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&b.environment!==null&&(an.envMapIntensity.value=b.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=RT()),br&&(be.setValue(I,"toneMappingExposure",S.toneMappingExposure),It.needsLights&&Bs(an,mo),Q&&k.fog===!0&&Pt.refreshFogUniforms(an,Q),Pt.refreshMaterialUniforms(an,k,Tt,it,A.state.transmissionRenderTarget[E.id]),Ia.upload(I,fs(It),an,W)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ia.upload(I,fs(It),an,W),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&be.setValue(I,"center",O.center),be.setValue(I,"modelViewMatrix",O.modelViewMatrix),be.setValue(I,"normalMatrix",O.normalMatrix),be.setValue(I,"modelMatrix",O.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let en=k.uniformsGroups;for(let zs=0,go=en.length;zs<go;zs++){let L0=en[zs];wt.update(L0,bi),wt.bind(L0,bi)}}return bi}function Bs(E,b){E.ambientLightColor.needsUpdate=b,E.lightProbe.needsUpdate=b,E.directionalLights.needsUpdate=b,E.directionalLightShadows.needsUpdate=b,E.pointLights.needsUpdate=b,E.pointLightShadows.needsUpdate=b,E.spotLights.needsUpdate=b,E.spotLightShadows.needsUpdate=b,E.rectAreaLights.needsUpdate=b,E.hemisphereLights.needsUpdate=b}function Mc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,b,P){let k=w.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),w.get(E.texture).__webglTexture=b,w.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:P,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,b){let P=w.get(E);P.__webglFramebuffer=b,P.__useDefaultFramebuffer=b===void 0};let bc=I.createFramebuffer();this.setRenderTarget=function(E,b=0,P=0){z=E,R=b,B=P;let k=null,O=!1,Q=!1;if(E){let dt=w.get(E);if(dt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(I.FRAMEBUFFER,dt.__webglFramebuffer),V.copy(E.viewport),D.copy(E.scissor),$=E.scissorTest,ht.viewport(V),ht.scissor(D),ht.setScissorTest($),U=-1;return}else if(dt.__webglFramebuffer===void 0)W.setupRenderTarget(E);else if(dt.__hasExternalTextures)W.rebindTextures(E,w.get(E.texture).__webglTexture,w.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(dt.__boundDepthTexture!==Jt){if(Jt!==null&&w.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(Q=!0);let Nt=w.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[b])?k=Nt[b][P]:k=Nt[b],O=!0):E.samples>0&&W.useMultisampledRTT(E)===!1?k=w.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?k=Nt[P]:k=Nt,V.copy(E.viewport),D.copy(E.scissor),$=E.scissorTest}else V.copy(j).multiplyScalar(Tt).floor(),D.copy(ut).multiplyScalar(Tt).floor(),$=ft;if(P!==0&&(k=bc),ht.bindFramebuffer(I.FRAMEBUFFER,k)&&ht.drawBuffers(E,k),ht.viewport(V),ht.scissor(D),ht.setScissorTest($),O){let dt=w.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+b,dt.__webglTexture,P)}else if(Q){let dt=b;for(let St=0;St<E.textures.length;St++){let Nt=w.get(E.textures[St]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+St,Nt.__webglTexture,P,dt)}}else if(E!==null&&P!==0){let dt=w.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dt.__webglTexture,P)}U=-1},this.readRenderTargetPixels=function(E,b,P,k,O,Q,gt,dt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=w.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){ht.bindFramebuffer(I.FRAMEBUFFER,St);try{let Nt=E.textures[dt],Jt=Nt.format,se=Nt.type;if(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+dt),!Ot.textureFormatReadable(Jt)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(se)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=E.width-k&&P>=0&&P<=E.height-O&&I.readPixels(b,P,k,O,mt.convert(Jt),mt.convert(se),Q)}finally{let Nt=z!==null?w.get(z).__webglFramebuffer:null;ht.bindFramebuffer(I.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,b,P,k,O,Q,gt,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=w.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St)if(b>=0&&b<=E.width-k&&P>=0&&P<=E.height-O){ht.bindFramebuffer(I.FRAMEBUFFER,St);let Nt=E.textures[dt],Jt=Nt.format,se=Nt.type;if(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+dt),!Ot.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Bt),I.bufferData(I.PIXEL_PACK_BUFFER,Q.byteLength,I.STREAM_READ),I.readPixels(b,P,k,O,mt.convert(Jt),mt.convert(se),0);let ye=z!==null?w.get(z).__webglFramebuffer:null;ht.bindFramebuffer(I.FRAMEBUFFER,ye);let Oe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hy(I,Oe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Q),I.deleteBuffer(Bt),I.deleteSync(Oe),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,b=null,P=0){let k=Math.pow(2,-P),O=Math.floor(E.image.width*k),Q=Math.floor(E.image.height*k),gt=b!==null?b.x:0,dt=b!==null?b.y:0;W.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,P,0,0,gt,dt,O,Q),ht.unbindTexture()};let $d=I.createFramebuffer(),wc=I.createFramebuffer();this.copyTextureToTexture=function(E,b,P=null,k=null,O=0,Q=0){let gt,dt,St,Nt,Jt,se,Bt,ye,Oe,De=E.isCompressedTexture?E.mipmaps[Q]:E.image;if(P!==null)gt=P.max.x-P.min.x,dt=P.max.y-P.min.y,St=P.isBox3?P.max.z-P.min.z:1,Nt=P.min.x,Jt=P.min.y,se=P.isBox3?P.min.z:0;else{let an=Math.pow(2,-O);gt=Math.floor(De.width*an),dt=Math.floor(De.height*an),E.isDataArrayTexture?St=De.depth:E.isData3DTexture?St=Math.floor(De.depth*an):St=1,Nt=0,Jt=0,se=0}k!==null?(Bt=k.x,ye=k.y,Oe=k.z):(Bt=0,ye=0,Oe=0);let _e=mt.convert(b.format),mn=mt.convert(b.type),It;b.isData3DTexture?(W.setTexture3D(b,0),It=I.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(W.setTexture2DArray(b,0),It=I.TEXTURE_2D_ARRAY):(W.setTexture2D(b,0),It=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,b.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,b.unpackAlignment);let kn=I.getParameter(I.UNPACK_ROW_LENGTH),ue=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bi=I.getParameter(I.UNPACK_SKIP_PIXELS),Bi=I.getParameter(I.UNPACK_SKIP_ROWS),br=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,De.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,De.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,se);let mo=E.isDataArrayTexture||E.isData3DTexture,be=b.isDataArrayTexture||b.isData3DTexture;if(E.isDepthTexture){let an=w.get(E),Os=w.get(b),en=w.get(an.__renderTarget),zs=w.get(Os.__renderTarget);ht.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let go=0;go<St;go++)mo&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,w.get(E).__webglTexture,O,se+go),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,w.get(b).__webglTexture,Q,Oe+go)),I.blitFramebuffer(Nt,Jt,gt,dt,Bt,ye,gt,dt,I.DEPTH_BUFFER_BIT,I.NEAREST);ht.bindFramebuffer(I.READ_FRAMEBUFFER,null),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||w.has(E)){let an=w.get(E),Os=w.get(b);ht.bindFramebuffer(I.READ_FRAMEBUFFER,$d),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,wc);for(let en=0;en<St;en++)mo?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,O,se+en):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,O),be?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Os.__webglTexture,Q,Oe+en):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Os.__webglTexture,Q),O!==0?I.blitFramebuffer(Nt,Jt,gt,dt,Bt,ye,gt,dt,I.COLOR_BUFFER_BIT,I.NEAREST):be?I.copyTexSubImage3D(It,Q,Bt,ye,Oe+en,Nt,Jt,gt,dt):I.copyTexSubImage2D(It,Q,Bt,ye,Nt,Jt,gt,dt);ht.bindFramebuffer(I.READ_FRAMEBUFFER,null),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else be?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(It,Q,Bt,ye,Oe,gt,dt,St,_e,mn,De.data):b.isCompressedArrayTexture?I.compressedTexSubImage3D(It,Q,Bt,ye,Oe,gt,dt,St,_e,De.data):I.texSubImage3D(It,Q,Bt,ye,Oe,gt,dt,St,_e,mn,De):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Q,Bt,ye,gt,dt,_e,mn,De.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Q,Bt,ye,De.width,De.height,_e,De.data):I.texSubImage2D(I.TEXTURE_2D,Q,Bt,ye,gt,dt,_e,mn,De);I.pixelStorei(I.UNPACK_ROW_LENGTH,kn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,br),Q===0&&b.generateMipmaps&&I.generateMipmap(It),ht.unbindTexture()},this.initRenderTarget=function(E){w.get(E).__webglFramebuffer===void 0&&W.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?W.setTextureCube(E,0):E.isData3DTexture?W.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?W.setTexture2DArray(E,0):W.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){R=0,B=0,z=null,ht.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=ae._getUnpackColorSpace()}};function Ad(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},o={},a=e[0].morphTargetsRelative,l=new ie,c=0;for(let h=0;h<e.length;++h){let f=e[h],u=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(n)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(n){let h=0,f=[];for(let u=0;u<e.length;++u){let d=e[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=qy(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=qy(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function qy(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let o=new t(r),a=new Wt(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let f=l/n;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<n;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*n}return s!==void 0&&(a.gpuType=s),a}function LT(e){let t=Math.min(1,Math.max(0,e/9)),n=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:n,droop:.09+.165*n,branches:13-Math.floor(e*.7)}}function Yy(e,t,n){let{attach:i,reach:s,droop:r}=LT(e),o=Math.max(0,(t-.68)/.32),a=s*t,l=i-r*(.08*t+.58*t**1.95+.34*o*o);return[Math.cos(n)*a,l,Math.sin(n)*a]}var Td=`
  const float TIERS = 10.;
  vec3 tierShape(float i) {
    float t = clamp(i / (TIERS - 1.), 0., 1.);
    float reach = 2.98 * pow(1. - t, 1.04) + .09;
    return vec3(-2.02 + 5.10 * pow(t, .97) + .13 * pow(1. - t, 4.), reach, .09 + .165 * reach);
  }
  // Radius and height of point u along a branch at continuous level i:
  // wide gentle outward sweep with delicate downward-drooping feathered tip.
  vec2 bough(float i, float u) {
    vec3 s = tierShape(i);
    float curl = max(0., (u - .68) / .32);
    return vec2(s.y * u, s.x - s.z * (.08 * u + .58 * pow(max(u, 0.), 1.95) + .34 * curl * curl));
  }`;var Ui=`
  uniform vec3 uWeights;
  uniform float uFlightWidth, uFlightTime;

  float flightHash(float seed, float lane) {
    return fract(sin(seed * 917.17 + lane * 43.31) * 15431.713);
  }

  vec3 flyFromTree(vec3 home, float seed, float reach) {
    float cloud = uWeights.z;
    float heart = uWeights.y;
    if (cloud + heart < .0001) return home;

    vec3 p = home;
    if (cloud > .0001) {
      float angle = flightHash(seed, 1.) * 6.2831853;
      vec2 axis = vec2(cos(angle), sin(angle));
      vec2 outward = normalize(home.xz + axis * .27 + vec2(.0001));
      float force = flightHash(seed, 2.);
      float fan = flightHash(seed, 3.) - .5;
      float lift = flightHash(seed, 4.);
      vec2 side = vec2(-outward.y, outward.x);
      // The short ballistic arc gives the launch its strongest outward impulse;
      // independent destinations break up each whorl as the sparks spread.
      float kick = cloud * (1. - cloud) * (1. - cloud);
      vec2 launch = outward * (4.2 + 9.4 * force * force) + side * (7.4 * fan);
      float radius = (.35 + 7.3 * sqrt(force)) * uFlightWidth * reach;
      vec3 farPoint = vec3(axis.x * radius, mix(-3.30, 5.7, lift), axis.y * radius);
      farPoint += .15 * sin(uFlightTime * vec3(.49, .61, .42) + seed * 290. + vec3(0., 4., 2.));
      // Front-loaded travel: pieces leave their branches at once instead of
      // lingering as a fading silhouette.
      float settle = 1. - pow(1. - cloud, 2.3);
      p += settle * (farPoint - home);
      float rise = max(.9 + home.y * .73 + lift * 4.2, -2.5 * (home.y - ${-3.43}));
      p += kick * vec3(launch.x, rise, launch.y);
    }
    if (heart > .0001) {
      float a = flightHash(seed, 5.) * 6.2831853;
      float fill = .30 + .70 * sqrt(flightHash(seed, 6.));
      float s = sin(a), c = cos(a);
      vec3 shape = vec3(2.88 * s*s*s,
        (13.*c - 5.*cos(2.*a) - 2.*cos(3.*a) - cos(4.*a)) / 5.55 + .52,
        (flightHash(seed, 7.) - .5) * (.30 + 1.26 * (1. - fill))) * fill;
      p += heart * (shape - home);
    }
    p.y = max(p.y, min(home.y, ${-3.43+.012}));
    return p;
  }
`;function Ed(e,t,n=new Float32Array(e.length),i){let s=new ie;s.setAttribute("position",new Wt(n,3).setUsage(Ds)),s.setAttribute("style",new Wt(e,3)),s.setAttribute("hue",new Wt(t,3)),s.setAttribute("visibility",new Wt(new Float32Array(e.length/3).fill(1),1).setUsage(Ds));let r=new ee({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ie,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new F(1,1,1)},uFloor:{value:.18},uSize:{value:1},...i},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
      varying float vLight;
      varying vec3 vHue;
      ${i?Ui:""}
      void main() {
        float c = cos(uSpin), s = sin(uSpin);
        vec3 p = position;
        p.xz = mat2(c, s, -s, c) * p.xz;
        ${i?"p = flyFromTree(p, fract(style.x * .381966), 1.);":""}
        vec4 eye = modelViewMatrix * vec4(p, 1.);
        float wave = .5 + .5 * sin(uTime * style.z + style.x);
        float pulse = pow(wave, 3.4);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = uDpr * uSize * style.y * (.58 + .44 * pulse) * clamp(15.5 / -eye.z, .57, 1.42);
        vLight = (uFloor + (1. - uFloor) * pulse) * visibility * uAlpha;
        vHue = hue;
      }`,fragmentShader:`
      varying float vLight;
      varying vec3 vHue;
      uniform vec3 uTint;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        // Crisp four-point diamond starburst: sharp slender beams, bright pinpoint core, subtle halo.
        float beam = exp(-abs(p.x) * 26. - abs(p.y) * 3.1) + exp(-abs(p.y) * 26. - abs(p.x) * 3.1);
        float diagonal = exp(-abs(p.x + p.y) * 32. - abs(p.x - p.y) * 9.5) + exp(-abs(p.x - p.y) * 32. - abs(p.x + p.y) * 9.5);
        float halo = exp(-r * r * 24.) * .16;
        float core = exp(-r * r * 74.) * 1.38;
        vec3 color = mix(vHue * uTint, vec3(1., .98, .96), min(1., core * 1.12));
        gl_FragColor = vec4(color * 1.52, (core + halo + beam * 1.12 + diagonal * .22) * vLight * (1. - smoothstep(.76, 1., r)));
      }`}),o=new We(s,r);return o.frustumCulled=!1,o.renderOrder=2,o}function Zm(){let e=URL.createObjectURL(new Blob([`(()=>{var K=0,J=1,$=2,v=3,tt=4,et=5,ot=6,nt=7;var ct=null;function ut(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function ht(...c){c=ut(c);let t="THREE."+c.shift();if(ct)ct("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}var ft={[K]:J,[$]:ot,[tt]:nt,[v]:et,[J]:K,[ot]:$,[nt]:tt,[et]:v};var gt=Math.PI/180,zt=180/Math.PI;function P(c,t,e){return Math.max(t,Math.min(e,c))}var j=class{constructor(t=0,e=0,o=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=o,this._w=s}static slerpFlat(t,e,o,s,n,u,l){let p=o[s+0],r=o[s+1],i=o[s+2],h=o[s+3],_=n[u+0],a=n[u+1],d=n[u+2],I=n[u+3];if(h!==I||p!==_||r!==a||i!==d){let x=p*_+r*a+i*d+h*I;x<0&&(_=-_,a=-a,d=-d,I=-I,x=-x);let f=1-l;if(x<.9995){let m=Math.acos(x),y=Math.sin(m);f=Math.sin(f*m)/y,l=Math.sin(l*m)/y,p=p*f+_*l,r=r*f+a*l,i=i*f+d*l,h=h*f+I*l}else{p=p*f+_*l,r=r*f+a*l,i=i*f+d*l,h=h*f+I*l;let m=1/Math.sqrt(p*p+r*r+i*i+h*h);p*=m,r*=m,i*=m,h*=m}}t[e]=p,t[e+1]=r,t[e+2]=i,t[e+3]=h}static multiplyQuaternionsFlat(t,e,o,s,n,u){let l=o[s],p=o[s+1],r=o[s+2],i=o[s+3],h=n[u],_=n[u+1],a=n[u+2],d=n[u+3];return t[e]=l*d+i*h+p*a-r*_,t[e+1]=p*d+i*_+r*h-l*a,t[e+2]=r*d+i*a+l*_-p*h,t[e+3]=i*d-l*h-p*_-r*a,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,o,s){return this._x=t,this._y=e,this._z=o,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let o=t._x,s=t._y,n=t._z,u=t._order,l=Math.cos,p=Math.sin,r=l(o/2),i=l(s/2),h=l(n/2),_=p(o/2),a=p(s/2),d=p(n/2);switch(u){case"XYZ":this._x=_*i*h+r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h-_*a*d;break;case"YXZ":this._x=_*i*h+r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h+_*a*d;break;case"ZXY":this._x=_*i*h-r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h-_*a*d;break;case"ZYX":this._x=_*i*h-r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h+_*a*d;break;case"YZX":this._x=_*i*h+r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h-_*a*d;break;case"XZY":this._x=_*i*h-r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h+_*a*d;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let o=e/2,s=Math.sin(o);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,o=e[0],s=e[4],n=e[8],u=e[1],l=e[5],p=e[9],r=e[2],i=e[6],h=e[10],_=o+l+h;if(_>0){let a=.5/Math.sqrt(_+1);this._w=.25/a,this._x=(i-p)*a,this._y=(n-r)*a,this._z=(u-s)*a}else if(o>l&&o>h){let a=2*Math.sqrt(1+o-l-h);this._w=(i-p)/a,this._x=.25*a,this._y=(s+u)/a,this._z=(n+r)/a}else if(l>h){let a=2*Math.sqrt(1+l-o-h);this._w=(n-r)/a,this._x=(s+u)/a,this._y=.25*a,this._z=(p+i)/a}else{let a=2*Math.sqrt(1+h-o-l);this._w=(u-s)/a,this._x=(n+r)/a,this._y=(p+i)/a,this._z=.25*a}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let o=t.dot(e)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(P(this.dot(t),-1,1)))}rotateTowards(t,e){let o=this.angleTo(t);if(o===0)return this;let s=Math.min(1,e/o);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let o=t._x,s=t._y,n=t._z,u=t._w,l=e._x,p=e._y,r=e._z,i=e._w;return this._x=o*i+u*l+s*r-n*p,this._y=s*i+u*p+n*l-o*r,this._z=n*i+u*r+o*p-s*l,this._w=u*i-o*l-s*p-n*r,this._onChangeCallback(),this}slerp(t,e){let o=t._x,s=t._y,n=t._z,u=t._w,l=this.dot(t);l<0&&(o=-o,s=-s,n=-n,u=-u,l=-l);let p=1-e;if(l<.9995){let r=Math.acos(l),i=Math.sin(r);p=Math.sin(p*r)/i,e=Math.sin(e*r)/i,this._x=this._x*p+o*e,this._y=this._y*p+s*e,this._z=this._z*p+n*e,this._w=this._w*p+u*e,this._onChangeCallback()}else this._x=this._x*p+o*e,this._y=this._y*p+s*e,this._z=this._z*p+n*e,this._w=this._w*p+u*e,this.normalize();return this}slerpQuaternions(t,e,o){return this.copy(t).slerp(e,o)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),o=Math.random(),s=Math.sqrt(1-o),n=Math.sqrt(o);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var b=class c{constructor(t=0,e=0,o=0){c.prototype.isVector3=!0,this.x=t,this.y=e,this.z=o}set(t,e,o){return o===void 0&&(o=this.z),this.x=t,this.y=e,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lt.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lt.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,o=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*o+n[6]*s,this.y=n[1]*e+n[4]*o+n[7]*s,this.z=n[2]*e+n[5]*o+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,o=this.y,s=this.z,n=t.elements,u=1/(n[3]*e+n[7]*o+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*o+n[8]*s+n[12])*u,this.y=(n[1]*e+n[5]*o+n[9]*s+n[13])*u,this.z=(n[2]*e+n[6]*o+n[10]*s+n[14])*u,this}applyQuaternion(t){let e=this.x,o=this.y,s=this.z,n=t.x,u=t.y,l=t.z,p=t.w,r=2*(u*s-l*o),i=2*(l*e-n*s),h=2*(n*o-u*e);return this.x=e+p*r+u*h-l*i,this.y=o+p*i+l*r-n*h,this.z=s+p*h+n*i-u*r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,o=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*o+n[8]*s,this.y=n[1]*e+n[5]*o+n[9]*s,this.z=n[2]*e+n[6]*o+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=P(this.x,t.x,e.x),this.y=P(this.y,t.y,e.y),this.z=P(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=P(this.x,t,e),this.y=P(this.y,t,e),this.z=P(this.z,t,e),this}clampLength(t,e){let o=this.length();return this.divideScalar(o||1).multiplyScalar(P(o,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,o){return this.x=t.x+(e.x-t.x)*o,this.y=t.y+(e.y-t.y)*o,this.z=t.z+(e.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let o=t.x,s=t.y,n=t.z,u=e.x,l=e.y,p=e.z;return this.x=s*p-n*l,this.y=n*u-o*p,this.z=o*l-s*u,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let o=t.dot(this)/e;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return st.copy(this).projectOnVector(t),this.sub(st)}reflect(t){return this.sub(st.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let o=this.dot(t)/e;return Math.acos(P(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,o=this.y-t.y,s=this.z-t.z;return e*e+o*o+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,o){let s=Math.sin(e)*t;return this.x=s*Math.sin(o),this.y=Math.cos(e)*t,this.z=s*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,o){return this.x=t*Math.sin(e),this.y=o,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=o,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,o=Math.sqrt(1-e*e);return this.x=o*Math.cos(t),this.y=e,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},st=new b,lt=new j;var U=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]];var V=2*Math.PI,_t=new b(0,1,0),W=[.04,.53,.16,.66,.36],pt=c=>(W[c]??(c-W.length)*.382+.13)*V/U[c][2];function Y(c){return new b(.052*Math.sin(c*8)*c,-3.43+c*6.54,.065*Math.sin(c*11)*c)}function yt(c,t){let[e,o,s]=U[c],n=Y((e- -3.43)/6.54),u=o*(c<2?.132:c<W.length?.179:.2),l=t*V/s+pt(c),p=new b(Math.cos(l),0,Math.sin(l)),r=n.clone().addScaledVector(p,o);return r.y-=u,{angle:l,direction:p,at:i=>Q(n,r,u*.19,i)}}function Q(c,t,e,o){let s=c.clone().lerp(t,o);return s.y+=e*Math.sin(Math.PI*o),s}var X=class{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){let e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}};function rt(c){return()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296}function xt(c){let t=rt(27199),e=rt(10871),o=rt(32801),s=new X(c?186e3:255e3,12),n=new X(c?77e3:11e4,12),u=new X(c?88e3:25e4,6),l=new X(c?14e3:26e3,6),p=c?.86:.91,r=new b,i=new b,h=new b;function _(x,f,m,y,z,M){r.subVectors(f,x).cross(i.subVectors(m,x)).normalize();for(let g of[x,f,m])s.push(g.x,g.y,g.z,r.x,r.y,r.z,M,0,y.x,y.y,y.z,z)}function a(x,f,m,y){let z=Array.from({length:y},(g,C)=>.98+.1*Math.cos(C*V*3/y+.19)),M;for(let g=0;g<=m;g++){let C=g/m,D=x(C),T=x(Math.min(1,C+.02)).sub(x(Math.max(0,C-.02))).normalize(),G=(Math.abs(T.y)>.9?new b(1,0,0):_t).clone().cross(T).normalize(),B=T.clone().cross(G),w=z.map((A,R)=>{let E=R*V/y,F=f(C)*A*(1+.08*Math.sin(C*31+R*2.1));return D.clone().addScaledVector(G,Math.cos(E)*F).addScaledVector(B,Math.sin(E)*F)});if(M)for(let A=0;A<y;A++){let R=(A+1)%y,E=.3+.48*z[A]+.16*e();h.copy(M[A]).lerp(w[R],.5);let F=o();_(M[A],w[A],w[R],h,F,E),_(M[A],w[R],M[R],h,F,E)}M=w}}function d(x,f,m,y,z,M){let g=x.clone().add(f),C=g.y- -3.43;C<.083&&(g.y=-3.43+Math.max(0,.093*Math.exp((C-.083)/.083)-.01));let D=m.clone().multiplyScalar(y);if(n.push(x.x,x.y,x.z,g.x-x.x,g.y-x.y,g.z-x.z,D.x,D.y,D.z,z,M,o()),M>.18){let T=c?2:4;for(let G=0;G<T;G++){let B=.18+.8*e()**.65,w=x.clone().lerp(g,B).addScaledVector(D,(e()-.5)*Math.sin(B*Math.PI)*1.7),A=w.y+.008+e()*.014,R=.28+.72*M*(.43+.57*e())*(.57+.43*B),E=e(),F=o();(F>=p?l:u).push(w.x,A,w.z,R,E,F)}}}function I(x,f,m,y,z,M,g=1,C=!1){let D=w=>Q(x,f,m,w),T=f.clone().sub(x).normalize(),G=new b(-T.z,0,T.x).normalize(),B=Math.min(y,x.distanceTo(f)*1.67);a(D,w=>B*(.025*(1-w)**1.5+.003),c?2:3,5);for(let w=0;w<M;w++){let A=(w+.5)/M,R=D(A+Math.sin(w*2.39996)*.11/M),E=(.27-.17*A)*B*(.62+.38*Math.sin(Math.PI*A)**.62);for(let F of[-1,1])for(let S=0;S<3;S++){let L=T.clone().multiplyScalar(E*(.62+.075*((w+S)%3))).addScaledVector(G,F*E*(.89-.16*S));L.y+=E*(.38-.37*S),C&&S===2&&(L.y-=.205*A**5),L.applyAxisAngle(T,Math.sin(w*2.39996+S*1.53+F*1.91)*.14);let H=new b(-L.z,.16*F*E,L.x).normalize(),q=z*(.73+.27*e()),k=q*(S===0?.98:S===1?.58:.19)*(.45+.55*A)*g;d(R,L,H,E*(.081-.011*S),q,k)}}}a(Y,x=>.092*(1-x)**.78+.008+.039*Math.exp(-x*38),42,15),U.forEach(([,x,f],m)=>{let y=m<W.length,z=m<2,M=m+1;for(let g=0;g<f;g++){let{angle:C,direction:D,at:T}=yt(m,g),G=new b(-D.z,0,D.x),B=M<U.length?.5-.5*Math.cos((C-pt(M))*U[M][2]):1,w=(y?.43:.57)+.17*(.5+.5*Math.cos(C+.65))+(y?.44:.34)*B+.08*e();a(T,R=>x*((y?.018:.033)*(1-R)**1.4+.003),8,7),I(T(y?.43:.54),T(1),x*.012,x*(y?.76:.92),w,y?c?9:12:c?11:15,1,m===0);let A=4;for(let R=0;R<A;R++)for(let E of[-1,1]){let F=R%2===1,S=R/(A-1),L=y?.044:.025,H=.21+.61*S+E*L*(1-S),q=T(H),k=x*(.43-.23*S),O=q.clone().addScaledVector(D,k*(.61+.12*S)).addScaledVector(G,E*k*.76);O.y-=k*(z?.202+.11*S:y?.31+.13*S:.44+.14*S),z&&(O.y=Math.max(O.y,-3.43+.112+.09*(1-S)));let it=w*(.74+.26*e());I(q,O,k*.046,x*((y?.74:.84)-.38*S),it*(F?1:y?.68:.8),y?c?5:7:c?7:10);let at=Q(q,O,k*.046,.58),Z=at.clone().lerp(O,F?.71:.43).addScaledVector(G,-E*k*(F?.28:.2));Z.y-=k*(z?F?.25:.15:F?.38:.22),z&&(Z.y=Math.max(Z.y,-3.43+(F?.047:.13))),I(at,Z,k*.025,x*((y?.49:.56)-.22*S),it*(F?1.07:.77),y?c?3:4:c?4:6,F?1.23:.89)}}});for(let x=0;x<U.length;x++){let[f,m]=U[x];for(let y=0;y<3;y++){let z=y*V/3+x*1.618,M=Y((f- -3.43)/6.54);M.y+=.1;let g=m*(.24+.16*t()),C=M.clone().add(new b(Math.cos(z)*g,-.21-g*.15,Math.sin(z)*g));I(M,C,.034,m*.6,.59+.26*t(),c?8:12,.86)}}for(let x=0;x<5;x++){let f=2.93+.12*t(),m=Y((f- -3.43)/6.54),y=x*2.39996,z=.16+.13*t(),M=m.clone().add(new b(Math.cos(y)*z,-.08-.13*t(),Math.sin(y)*z));I(m,M,.012,.34,.81+.15*t(),c?6:9)}for(let[x,f,m]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let y=0;y<7;y++){let z=m+y*V/7+(t()-.5)*.28,M=Y((x- -3.43)/6.54);M.y+=(t()-.5)*.16;let g=f*(.76+.34*t()),C=M.clone().add(new b(Math.cos(z)*g,-.14-g*.22,Math.sin(z)*g)),D=.62+.28*t();I(M,C,.026,f*1.09,D,c?8:12,.9);let T=Q(M,C,.026,.54),G=T.clone().lerp(C,.68);G.x+=Math.sin(z)*g*.21,G.z-=Math.cos(z)*g*.21,G.y-=.063,I(T,G,.012,f*.58,D*.9,c?5:8,.9)}return{bark:s.finish(),needles:n.finish(),sparks:l.finish(),frost:u.finish()}}self.onmessage=({data:c})=>{let t=xt(c);self.postMessage(t,Object.values(t).map(e=>e.buffer))};})();
`],{type:"text/javascript"}));try{return new Worker(e)}finally{URL.revokeObjectURL(e)}}var jm=0,Qm=1,Jm=2,Km=3,t0=4,e0=5,n0=6,i0=7;var $y=null;function PT(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Zy(...e){e=PT(e);let t="THREE."+e.shift();if($y)$y("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}var s8={[jm]:Qm,[Jm]:n0,[t0]:i0,[Km]:e0,[Qm]:jm,[n0]:Jm,[i0]:t0,[e0]:Km};var o8=Math.PI/180,a8=180/Math.PI;function Ni(e,t,n){return Math.max(t,Math.min(n,e))}var Cd=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,a=Math.sin(a*x)/_,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[n]=a*p+h*f+l*d-c*u,t[n+1]=l*p+h*u+c*f-a*d,t[n+2]=c*p+h*d+a*u-l*f,t[n+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Zy("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ni(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-n;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var fn=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(jy.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(jy.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Ni(this.x,t.x,n.x),this.y=Ni(this.y,t.y,n.y),this.z=Ni(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Ni(this.x,t,n),this.y=Ni(this.y,t,n),this.z=Ni(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ni(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return s0.copy(this).projectOnVector(t),this.sub(s0)}reflect(t){return this.sub(s0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Ni(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},s0=new fn,jy=new Cd;var Fs=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],pc=Fs,Ua=2*Math.PI,IT=new fn(0,1,0),Ld=[.04,.53,.16,.66,.36],o0=e=>(Ld[e]??(e-Ld.length)*.382+.13)*Ua/Fs[e][2];function fc(e){return new fn(.052*Math.sin(e*8)*e,-3.43+e*6.54,.065*Math.sin(e*11)*e)}function Qy(e,t){let[n,i,s]=Fs[e],r=fc((n- -3.43)/6.54),o=i*(e<2?.132:e<Ld.length?.179:.2),a=t*Ua/s+o0(e),l=new fn(Math.cos(a),0,Math.sin(a)),c=r.clone().addScaledVector(l,i);return c.y-=o,{angle:a,direction:l,at:h=>Rd(r,c,o*.19,h)}}function mc(e,t,n=1,i=.06){let{direction:s,at:r}=Qy(e,t),o=r(Math.min(1.06,n));return n>1&&o.addScaledVector(s,Fs[e][1]*(n-1)),o.y+=i,o}function Rd(e,t,n,i){let s=e.clone().lerp(t,i);return s.y+=n*Math.sin(Math.PI*i),s}var Na=class{constructor(t,n){this.values=new Float32Array(t*n),this.stride=n,this.length=0}push(...t){if(this.length+t.length>this.values.length){let n=new Float32Array(this.values.length*2);n.set(this.values),this.values=n}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}};function r0(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Pd(e){let t=r0(27199),n=r0(10871),i=r0(32801),s=new Na(e?186e3:255e3,12),r=new Na(e?77e3:11e4,12),o=new Na(e?88e3:25e4,6),a=new Na(e?14e3:26e3,6),l=e?.86:.91,c=new fn,h=new fn,f=new fn;function u(g,m,x,_,M,A){c.subVectors(m,g).cross(h.subVectors(x,g)).normalize();for(let T of[g,m,x])s.push(T.x,T.y,T.z,c.x,c.y,c.z,A,0,_.x,_.y,_.z,M)}function d(g,m,x,_){let M=Array.from({length:_},(T,C)=>.98+.1*Math.cos(C*Ua*3/_+.19)),A;for(let T=0;T<=x;T++){let C=T/x,y=g(C),S=g(Math.min(1,C+.02)).sub(g(Math.max(0,C-.02))).normalize(),N=(Math.abs(S.y)>.9?new fn(1,0,0):IT).clone().cross(S).normalize(),R=S.clone().cross(N),B=M.map((z,U)=>{let G=U*Ua/_,V=m(C)*z*(1+.08*Math.sin(C*31+U*2.1));return y.clone().addScaledVector(N,Math.cos(G)*V).addScaledVector(R,Math.sin(G)*V)});if(A)for(let z=0;z<_;z++){let U=(z+1)%_,G=.3+.48*M[z]+.16*n();f.copy(A[z]).lerp(B[U],.5);let V=i();u(A[z],B[z],B[U],f,V,G),u(A[z],B[U],A[U],f,V,G)}A=B}}function p(g,m,x,_,M,A){let T=g.clone().add(m),C=T.y- -3.43;C<.083&&(T.y=-3.43+Math.max(0,.093*Math.exp((C-.083)/.083)-.01));let y=x.clone().multiplyScalar(_);if(r.push(g.x,g.y,g.z,T.x-g.x,T.y-g.y,T.z-g.z,y.x,y.y,y.z,M,A,i()),A>.18){let S=e?2:4;for(let N=0;N<S;N++){let R=.18+.8*n()**.65,B=g.clone().lerp(T,R).addScaledVector(y,(n()-.5)*Math.sin(R*Math.PI)*1.7),z=B.y+.008+n()*.014,U=.28+.72*A*(.43+.57*n())*(.57+.43*R),G=n(),V=i();(V>=l?a:o).push(B.x,z,B.z,U,G,V)}}}function v(g,m,x,_,M,A,T=1,C=!1){let y=B=>Rd(g,m,x,B),S=m.clone().sub(g).normalize(),N=new fn(-S.z,0,S.x).normalize(),R=Math.min(_,g.distanceTo(m)*1.67);d(y,B=>R*(.025*(1-B)**1.5+.003),e?2:3,5);for(let B=0;B<A;B++){let z=(B+.5)/A,U=y(z+Math.sin(B*2.39996)*.11/A),G=(.27-.17*z)*R*(.62+.38*Math.sin(Math.PI*z)**.62);for(let V of[-1,1])for(let D=0;D<3;D++){let $=S.clone().multiplyScalar(G*(.62+.075*((B+D)%3))).addScaledVector(N,V*G*(.89-.16*D));$.y+=G*(.38-.37*D),C&&D===2&&($.y-=.205*z**5),$.applyAxisAngle(S,Math.sin(B*2.39996+D*1.53+V*1.91)*.14);let Z=new fn(-$.z,.16*V*G,$.x).normalize(),at=M*(.73+.27*n()),lt=at*(D===0?.98:D===1?.58:.19)*(.45+.55*z)*T;p(U,$,Z,G*(.081-.011*D),at,lt)}}}d(fc,g=>.092*(1-g)**.78+.008+.039*Math.exp(-g*38),42,15),Fs.forEach(([,g,m],x)=>{let _=x<Ld.length,M=x<2,A=x+1;for(let T=0;T<m;T++){let{angle:C,direction:y,at:S}=Qy(x,T),N=new fn(-y.z,0,y.x),R=A<Fs.length?.5-.5*Math.cos((C-o0(A))*Fs[A][2]):1,B=(_?.43:.57)+.17*(.5+.5*Math.cos(C+.65))+(_?.44:.34)*R+.08*n();d(S,U=>g*((_?.018:.033)*(1-U)**1.4+.003),8,7),v(S(_?.43:.54),S(1),g*.012,g*(_?.76:.92),B,_?e?9:12:e?11:15,1,x===0);let z=4;for(let U=0;U<z;U++)for(let G of[-1,1]){let V=U%2===1,D=U/(z-1),$=_?.044:.025,Z=.21+.61*D+G*$*(1-D),at=S(Z),lt=g*(.43-.23*D),it=at.clone().addScaledVector(y,lt*(.61+.12*D)).addScaledVector(N,G*lt*.76);it.y-=lt*(M?.202+.11*D:_?.31+.13*D:.44+.14*D),M&&(it.y=Math.max(it.y,-3.43+.112+.09*(1-D)));let Tt=B*(.74+.26*n());v(at,it,lt*.046,g*((_?.74:.84)-.38*D),Tt*(V?1:_?.68:.8),_?e?5:7:e?7:10);let re=Rd(at,it,lt*.046,.58),Qt=re.clone().lerp(it,V?.71:.43).addScaledVector(N,-G*lt*(V?.28:.2));Qt.y-=lt*(M?V?.25:.15:V?.38:.22),M&&(Qt.y=Math.max(Qt.y,-3.43+(V?.047:.13))),v(re,Qt,lt*.025,g*((_?.49:.56)-.22*D),Tt*(V?1.07:.77),_?e?3:4:e?4:6,V?1.23:.89)}}});for(let g=0;g<Fs.length;g++){let[m,x]=Fs[g];for(let _=0;_<3;_++){let M=_*Ua/3+g*1.618,A=fc((m- -3.43)/6.54);A.y+=.1;let T=x*(.24+.16*t()),C=A.clone().add(new fn(Math.cos(M)*T,-.21-T*.15,Math.sin(M)*T));v(A,C,.034,x*.6,.59+.26*t(),e?8:12,.86)}}for(let g=0;g<5;g++){let m=2.93+.12*t(),x=fc((m- -3.43)/6.54),_=g*2.39996,M=.16+.13*t(),A=x.clone().add(new fn(Math.cos(_)*M,-.08-.13*t(),Math.sin(_)*M));v(x,A,.012,.34,.81+.15*t(),e?6:9)}for(let[g,m,x]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let _=0;_<7;_++){let M=x+_*Ua/7+(t()-.5)*.28,A=fc((g- -3.43)/6.54);A.y+=(t()-.5)*.16;let T=m*(.76+.34*t()),C=A.clone().add(new fn(Math.cos(M)*T,-.14-T*.22,Math.sin(M)*T)),y=.62+.28*t();v(A,C,.026,m*1.09,y,e?8:12,.9);let S=Rd(A,C,.026,.54),N=S.clone().lerp(C,.68);N.x+=Math.sin(M)*T*.21,N.z-=Math.cos(M)*T*.21,N.y-=.063,v(S,N,.012,m*.58,y*.9,e?5:8,.9)}return{bark:s.finish(),needles:r.finish(),sparks:a.finish(),frost:o.finish()}}function Id(e,t,n,i=!1){let s=n.reduce((a,[,l])=>a+l,0),r=i?new nc(t,s):new Yr(t,s),o=0;for(let[a,l]of n)e.setAttribute(a,new ya(r,l,o)),o+=l;return e}function DT({bark:e,needles:t,sparks:n,frost:i},s){let r=Id(new ie,e,[["position",3],["normal",3],["style",2],["piece",4]]),o=Id(new lr,t,[["root",3],["aim",3],["edge",3],["needleStyle",3]],!0);o.setAttribute("position",new fe([0,0,0,.28,-1,0,.28,1,0,1,0,0],3)),o.setIndex([0,1,2,1,3,2]),o.instanceCount=t.length/12;let a=[["position",3],["style",2],["piece",1]];return[Jy(r,s,!0),Jy(o,s,!1),Ky(Id(new ie,n,a),s,!0),Ky(Id(new ie,i,a),s,!1),FT(s)]}var a0=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function Jy(e,t,n){let i=new le(e,new ee({side:Mn,uniforms:t,vertexShader:`
      ${n?"attribute vec2 style; attribute vec4 piece;":`
        attribute vec3 root, aim, edge, needleStyle;
        varying float vBlade;
      `}
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      ${Ui}
      void main() {
        ${n?`
          vec3 home = position;
          vec3 n = normal;
          vec4 fragment = piece;
          vec2 pigment = style;
        `:`
          vec3 home = root + aim * position.x + edge * position.y;
          vec3 n = normalize(cross(aim, edge));
          vec4 fragment = vec4(root + .28 * aim, needleStyle.z);
          vec2 pigment = needleStyle.xy;
          vBlade = position.x;
        `}
        vec3 p = home;
        float spread = uWeights.y + uWeights.z;
        if (spread > .0001) {
          float angle = spread * (fragment.w - .5) * 9.;
          mat2 tumble = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
          vec3 offset = home - fragment.xyz;
          offset.xy = tumble * offset.xy;
          n.xy = tumble * n.xy;
          // Pieces keep their full size while they leave, then break into sparks.
          float size = 1. - smoothstep(.22, .74, spread);
          p = flyFromTree(fragment.xyz, fragment.w, 1.) + offset * size;
        }
        vec4 eye = modelViewMatrix * vec4(p, 1.);
        vPosition = home;
        vNormal = n;
        vShade = pigment.x;
        vSnow = pigment.y;
        vNear = eye.z - modelViewMatrix[3].z;
        gl_Position = projectionMatrix * eye;
      }`,fragmentShader:`
      uniform float uCover, uBuild;
      uniform vec3 uLow, uHigh;
      varying vec3 vNormal, vPosition;
      varying float vShade, vSnow, vNear;
      ${n?"":"varying float vBlade;"}
      ${a0}
      void main() {
        float visibility = reveal(vPosition.y);
        if (visibility < 1. && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > visibility) discard;
        vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
        float key = max(0., dot(n, normalize(vec3(-.44, .81, .38))));
        float near = smoothstep(-.95, 1.17, vNear);
        ${n?`
          float rill = .84 + .16 * sin(atan(vPosition.z, vPosition.x) * 26. + vPosition.y * 6.);
          float grain = rill * (.92 + .08 * sin(vPosition.y * 62. + vPosition.x * 93.));
          float water = .56 + .44 * smoothstep(-3.43, -3.17, vPosition.y);
          vec3 color = mix(vec3(.126, .068, .092), vec3(.28, .139, .173), key * .52 + vShade * .26);
          color = mix(color, uLow * vec3(.69, .57, .63), .49 * smoothstep(.22, .62, length(vPosition.xz)));
          gl_FragColor = vec4(color * grain * water, 1.);
        `:`
          float tip = step(.28, vBlade);
          float snow = vSnow * mix(.59, 1., tip);
          float shade = vShade * mix(.79, 1., tip);
          vec3 tone = mix(uLow * vec3(.49, .34, .44), uHigh, clamp(snow * .78 + key * .20, 0., 1.));
          tone += vec3(1., .85, .81) * (.34 * snow * snow + .13 * key * snow);
          float lower = 1. - smoothstep(.75, 1.65, vPosition.y);
          float exposed = smoothstep(.23, .80, .55 * shade + .32 * key + .13 * near);
          // The same sprig carries frosted tips above its shaded base and underside.
          vec3 shadow = mix(vec3(.72, .47, .61), vec3(1.06, 1., 1.), exposed);
          float span = mix(2.20, .23, smoothstep(-2.25, 3.04, vPosition.y));
          float inside = 1. - smoothstep(span * .15, span * .61, length(vPosition.xz));
          vec3 occlusion = mix(vec3(1.), vec3(.86, .71, .81), inside * (1. - .58 * exposed));
          gl_FragColor = vec4(tone * mix(vec3(1.), shadow, lower) * occlusion * (.53 + .43 * near), 1.);
        `}
      }`}));return i.frustumCulled=!1,i}function Ky(e,t,n){return new We(e,new ee({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      attribute float piece;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      ${Ui}
      ${a0}
      void main() {
        float cloud = uWeights.z;
        float heart = uWeights.y;
        vec4 home = modelViewMatrix * vec4(position, 1.);
        vec4 eye = modelViewMatrix * vec4(flyFromTree(position, piece, 1.), 1.);
        float near = smoothstep(-1.54, 1.1, home.z - modelViewMatrix[3].z);
        vShade = style.x * (.54 + .46 * near);
        vSpark = ${n?"smoothstep(.996, .9996, piece)":"0."};
        vOpen = smoothstep(.015, .48, cloud);
        vec2 streak = eye.xy - home.xy;
        vAngle = atan(streak.y, streak.x + .0001);
        float twinkle = .72 + .28 * sin(uFlightTime * (2.1 + style.y * 3.) + piece * 163.);
        float pop = 4. * cloud * (1. - cloud);
        float size = .68 + 1.05 * pow(style.y, 2.2);
        ${n?`
          float mote = smoothstep(.972, .993, piece);
          vMote = mote;
          // Every launched spark reads as a bold grain; a fifth become star flares.
          size += (cloud + heart * .6) * (1.7 + 2.2 * style.y + 6.2 * mote + vSpark * (6.5 + 4.1 * twinkle));
          size += pop * (vSpark * 7.4 + 2.6 * mote + .9);
          vShow = reveal(position.y) * mix(1., .70 + .18 * style.x + .22 * twinkle, vOpen);
        `:`
          vMote = 0.;
          size += pop * .21 * style.y;
          vShow = reveal(position.y) * (1. - smoothstep(.035 + .10 * piece, .32 + .20 * piece, cloud + heart));
        `}
        gl_Position = projectionMatrix * eye;
        float perspective = mix(clamp(14.5 / -eye.z, .58, 1.22), clamp(15. / -eye.z, .49, 1.83), vOpen);
        gl_PointSize = max(1., uDpr * size * perspective);
      }`,fragmentShader:`
      uniform vec3 uLow, uHigh;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      void main() {
        vec2 p = 2. * gl_PointCoord - 1.;
        float d = dot(p, p);
        vec3 tint = mix(uLow * .90, mix(uHigh, vec3(1., .91, .89), .68), clamp((vShade - .08) * 1.94, 0., 1.));
        tint = mix(tint, vec3(1., .93, .90), .34 * smoothstep(.50, .92, vShade));
        float grain = exp(-3.4 * d) * (1. - smoothstep(.38, .90, d));
        float c = cos(vAngle), s = sin(vAngle);
        vec2 q = abs(mat2(c, -s, s, c) * p);
        float rays = max(exp(-28. * q.y - 4.8 * q.x), .48 * exp(-37. * q.x - 6. * q.y));
        float star = (exp(-24. * d) + .95 * rays + .06 * exp(-6.3 * d)) * (1. - smoothstep(.43, 1., d));
        float spark = vOpen * max(vSpark, .75 * vMote);
        tint = mix(tint, mix(uHigh, vec3(1., .91, .77), .64), spark * .50);
        float alpha = vShow * mix(.22 + .78 * smoothstep(.12, .75, vShade), 1., vOpen * .65) * mix(grain, star * 2.8, spark);
        gl_FragColor = vec4(tint, alpha);
      }`}))}function FT(e){let t=new _n(1.45,1.3).rotateX(-Math.PI/2).translate(0,-3.43+.003,0);return new le(t,new ee({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      uniform vec3 uWeights;
      ${a0}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * smoothstep(.73, 1., uWeights.x)
          * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}var Dd=class extends hn{constructor(t,n,i,s=!1,r){super(),this.uniforms={uCover:{value:1},uBuild:n.uBuild,uDpr:n.uDpr,uLow:n.uLow,uHigh:n.uHigh,...i};let o=l=>{this.add(...l),this.update(this.uniforms.uCover.value,i.uWeights.value.y+i.uWeights.value.z)},a=l=>{let c=DT(l,this.uniforms);if(s||!r)return o(c);let h=new hn().add(...c);r(h).finally(()=>o(c))};if(s){a(Pd(t));return}try{let l=new Zm;l.onmessage=({data:c})=>{l.terminate(),a(c)},l.onerror=c=>{c.preventDefault(),l.terminate(),a(Pd(t))},l.postMessage(t)}catch{a(Pd(t))}}update(t,n){this.visible=t>.001,this.uniforms.uCover.value=t,this.children.length&&(this.children[0].visible=this.children[1].visible=n<.74,this.children[3].visible=n<.52,this.children[4].visible=n<.27)}};var t2="iceCrystal",l0={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function gc(e,{phone:t=!1,phoneOpacity:n=.34,core:i=null,coreStrength:s=1,rim:r="#cfe6ff",rimStrength:o=1}={}){let a={...e.glass};t&&Object.assign(a,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:n});let l=new Qr({...a,flatShading:!0,depthWrite:!1}),c=new Zt(r),h=new Zt(e.spark.color).multiplyScalar(i?e.spark.intensity*s:0);return l.userData.rimColor=c,l.userData.coreColor=h,l.onBeforeCompile=f=>{f.uniforms.uRim={value:c},f.uniforms.uCore={value:h},f.uniforms.uCoreY={value:i??0},f.uniforms.uRimStrength={value:o},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uCoreY;
varying vec4 vCore;`).replace("#include <project_vertex>",`#include <project_vertex>
        #ifdef USE_INSTANCING
          vCore = vec4((modelViewMatrix * instanceMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(instanceMatrix[0].xyz));
        #else
          vCore = vec4((modelViewMatrix * vec4(0., uCoreY, 0., 1.)).xyz, length(modelMatrix[0].xyz));
        #endif`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim, uCore;
uniform float uRimStrength;
varying vec4 vCore;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 eyeDir = normalize(vViewPosition);
        // Flat-shaded normals from derivatives can face away; orient them toward the eye.
        vec3 surface = dot(normal, eyeDir) < 0. ? -normal : normal;
        float facing = saturate(dot(surface, eyeDir));
        float fresnel = pow(1. - facing, 3.2);
        totalEmissiveRadiance += uRim * uRimStrength * (fresnel * .85 + pow(1. - facing, 9.) * 1.6);
        // Bend the view ray into the glass and measure how close it passes the spark core.
        vec3 ray = refract(-eyeDir, surface, .62);
        vec3 toCore = vCore.xyz + vViewPosition;
        float along = max(0., dot(toCore, ray));
        float miss = length(toCore - ray * along) / max(.001, vCore.w);
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),f.fragmentShader=f.fragmentShader.replace("#include <transmission_fragment>",te.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},l.customProgramCacheKey=()=>`crystal-${t}-${!!i}`,l}var s2=Math.PI*2,{lerp:ki,smoothstep:e2}=no,c0=.288,UT=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],n2=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],NT=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],ao=[...n2,...NT].map(([e,t,n],i)=>{let s=mc(e,t,.985,0),r=i>=n2.length,o=(.96-e*.012+.045*(i%3))*(r?.72:1),a=.58+.055*(i%4);return{point:s,size:o,flightSize:a,kind:n,color:i%3,yaw:-Math.atan2(s.z,s.x)+.42}});function i2(e,t,n){for(let i=0;i<10;i++){let s=(i%2?.056:.113)*t,r=i*s2/10*(n?-1:1)+Math.PI/2;i===0?e.moveTo(Math.cos(r)*s,Math.sin(r)*s):e.lineTo(Math.cos(r)*s,Math.sin(r)*s)}return e.closePath(),e}function r2(e=!1){let t=i2(new Aa,e?1.12:.92);return e&&t.holes.push(i2(new $r,.86,!0)),new Ql(t,{depth:e?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:e?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function kT(){let e=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Kl(e.map(([t,n])=>new ct(t,n)),20)}function BT(e){let t=new ba(.024,.028,.027,9).translate(0,.106,0),n=new ba(.0038,.0038,c0-.113,5).translate(0,(c0+.113)/2,0),i=new Ea(.02,.0036,5,12).translate(0,.136,0),s=[t,n,i];e===2&&s.push(r2(!0)),e===3&&s.push(new Ea(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new sr(.023,10,7).translate(0,-.093,0));let r=s.map(a=>a.index?a.toNonIndexed():a),o=Ad(r);for(let a of new Set([...s,...r]))a.dispose();return o}var Fd=class extends hn{constructor(t,n=!1){super(),this.pose=new Cn,this.anchors=new Float32Array(ao.length*3),this.scatterGlintSize=n?2.85:2.65,this.flares=Ed(Float32Array.from(ao.flatMap(({size:a},l)=>[l*1.873,18*a+6,.9+l%9*.17])),Float32Array.from(ao.flatMap(({color:a})=>UT[a])));let i=new jr({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),s=gc({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:n}),r=new jr({...t.ribbon,color:t.ornament.rim,side:Mn}),o=[new Jl(.106,1),new sr(.098,18,14),r2(),kT()];this.batches=o.map((a,l)=>{let c=ao.flatMap((u,d)=>u.kind===l?[d]:[]),h=new Ma(a,[s,i,s,r][l],c.length),f=new Ma(BT(l),r,c.length);return h.frustumCulled=!1,f.frustumCulled=!1,h.instanceMatrix.setUsage(Ds),f.instanceMatrix.setUsage(Ds),h.material===s&&c.forEach((u,d)=>h.setColorAt(d,new Zt(t.ornament.crystal[ao[u].color]))),this.add(h,f),{indices:c,mesh:h,trim:f}}),this.add(this.flares)}update(t,n,i,s,r){let o=i.z,a=1-e2(i.y,.04,.66);if(this.visible=(r+o)*a>.001,!this.visible)return;let l=this.flares.material.uniforms;l.uTime.value=t,l.uAlpha.value=ki(.24,.94,o),l.uFloor.value=ki(.18,.42,o),l.uSize.value=ki(1,this.scatterGlintSize,o);let c=this.flares.geometry.attributes.position,h=this.flares.geometry.attributes.visibility,{spin:f,sin:u,cos:d,radiusX:p,radiusZ:v}=n;for(let{indices:g,mesh:m,trim:x}of this.batches)g.forEach((_,M)=>{let{point:A,size:T,flightSize:C,yaw:y}=ao[_],S=f+_*s2/ao.length+.75,N=_%2?.88:1.02,R=Math.sin(S)*p*N,B=Math.cos(S)*v*N,z=.36+Math.sin(_*2.4)*1.25+Math.sin(t*.76+_)*.12,U=Math.sin(t*(1.17+_%5*.11)+_*1.873)*ki(.095,.38,o),G=e2(s-(A.y+3.43)/6.64,-.05,.17),V=ki(G,1,o)*a,D=ki(T,C,o)*V,$=o*(1-o)*(1-o),at=($*(2.6+_%5*.55)+i.y*a*1.5)/Math.max(.35,Math.hypot(A.x,A.z));this.pose.position.set(ki(A.x,R*d+B*u,o)+A.x*at,ki(A.y,z,o)+$*(1.3+A.y*.66),ki(A.z,B*d-R*u,o)+A.z*at),this.pose.position.toArray(this.anchors,_*3),this.pose.rotation.set(0,y+o*Math.sin(t*.62+_)*1.2,U,"YXZ"),this.pose.translateY(-c0*D),this.pose.scale.setScalar(D),this.pose.updateMatrix(),m.setMatrixAt(M,this.pose.matrix),x.setMatrixAt(M,this.pose.matrix),c.setXYZ(_,this.pose.position.x+u*.125*D,this.pose.position.y+ki(.013,.13*D,o),this.pose.position.z+d*.125*D),h.setX(_,V*ki(1,.59+.41*(1+Math.cos(S))/2,o))}),m.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=!0;c.needsUpdate=h.needsUpdate=!0}};var o2=1e6,lo=1e3,a2=6,ka=12,OT=new _n(2,2),h0=new Jr,zT=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,u0=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${Td}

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
  const float GOLDEN = 2.3999632;
  const float FROND = .527;
  const float TRUNK = .562;
  const float INNER = .9936;

  struct Bough {
    float attach;
    float reach;
    float droop;
    float angle;
    float height;
    uint seed;
  };
  struct Spray {
    vec2 axis;
    vec2 crossAxis;
    float root;
    float width;
    float variation;
    bool center;
  };
  float branchCount(float level) {
    return ${a2}. - floor(level / (TIERS - 1.) * 2.);
  }
  Bough boughPose(float level, float branch) {
    float h = level / (TIERS - 1.);
    uint seed = uint(level * 16. + branch);
    vec3 whorl = tierShape(level);
    // Stagger the whorls while keeping neighbouring lower limbs close in reach.
    float base = pow(1. - h, 4.);
    float azimuth = branch / branchCount(level) * TAU;
    float stagger = fract(branch * .618034 + level * .371) - .5;
    stagger = mix(stagger, .34 * cos(2. * azimuth + .65 * level - .80), .84 * base);
    float lift = (.17 + .10 * cos(azimuth + 1.07)) * base
      + stagger * (.56 + .31 * h - .16 * base) + (random(seed + 1301u) - .5) * .23;
    float reach = .94 + .18 * random(seed + 901u) + .59 * h * h - .13 * base;
    float phase = level * GOLDEN + .19 * (1. - h);
    return Bough(
      whorl.x + lift, whorl.y * reach, whorl.z,
      azimuth + phase + (random(seed + 163u) - .5) * (.27 + .21 * h) + uTurn,
      h, seed);
  }
  Spray boughSpray(Bough bough, float sprig, bool center) {
    float side = mod(sprig, 2.) * 2. - 1.;
    float rank = clamp((floor((sprig - 1.) * .5) + .42) / 5., 0., 1.);
    uint twig = bough.seed * 13u + uint(sprig);
    float variation = random(twig + 3321u);
    float length = center ? .88 : (.45 - .17 * rank) * (.71 + .49 * random(twig + 437u));
    float wing = center ? (random(bough.seed + 1789u) - .5) * .20 : side * (.37 - .15 * rank) * (.68 + .70 * variation);
    return Spray(vec2(length, wing), normalize(vec2(-wing, length)),
      center ? .028 : .15 + rank * .59 + (variation - .5) * .15,
      center ? .191 : .121 - .035 * rank, variation, center);
  }
  Bough interiorShoot(Bough bough) {
    bough.attach += .24 + .15 * random(bough.seed + 478u);
    bough.reach *= .75;
    bough.angle += .39;
    return bough;
  }
  // The fleecy surface and the projected light samples use the same swept lobe.
  vec3 sprayPoint(Bough bough, Spray spray, float t, vec2 across, vec3 fork) {
    float shape = pow(max(0., sin(3.14159265 * t)), .72);
    float longitude = spray.root + t * spray.axis.x + fork.x * .72;
    vec2 offset = vec2(spray.root, 0.) + t * spray.axis + fork.x * normalize(spray.axis)
      + fork.y * spray.crossAxis
      + spray.crossAxis * (across.x * shape * spray.width);
    offset.y += (random(bough.seed + 2101u) - .5) * .108 * longitude * longitude;
    float curtain = max(0., (longitude - .66) / .42);
    float pitch = .25 + .30 * random(bough.seed + 1917u);
    float fall = bough.droop * (pitch * longitude + .12 * curtain * curtain);
    float droop = (spray.center ? .14 : .115 + .68 * spray.variation) * bough.droop * t * t;
    float thickness = (.138 + bough.reach * .095) * shape * (spray.center ? 1.27 + .81 * bough.height : .83 + .24 * spray.variation);
    float y = bough.attach - fall - droop + across.y * thickness - fork.z * bough.droop;
    // Narrow the last sprays into the leader as they approach the topper.
    float crown = max(0., y - 2.75);
    y -= crown * crown / (.62 + crown);
    y += .16 * smoothstep(1.70, 3.02, y);
    offset *= .868 * (1. - .39 * smoothstep(0., .55, crown));
    float c = cos(bough.angle), sn = sin(bough.angle);
    return vec3((c * offset.x - sn * offset.y) * bough.reach, y, (sn * offset.x + c * offset.y) * bough.reach);
  }

  vec4 canopy(uint id, bool frost) {
    // Lobe area falls quadratically toward the apex, giving larger lower whorls enough samples.
    float area = frost ? .53 : .67;
    float level = floor((1. - pow(random(id + 11u), area)) * (TIERS - 1.));
    float branch = floor(random(id + 407u) * branchCount(level));
    Bough bough = boughPose(level, branch);
    if (frost && level < 1. && random(id + 4229u) < .087) {
      // A few short inner tips hang under the lowest whorl above the bow.
      float t = random(id + 71u);
      float spread = sin(t * 3.14159265);
      float finger = random(id + 727u) - .5;
      float radius = .22 + t * (.46 + .14 * random(bough.seed + 513u));
      float angle = bough.angle + finger * (.28 + .28 * t);
      float y = -2.00 - t * (.41 + .17 * random(bough.seed + 773u)) + (random(id + 834u) - .5) * .16 * spread;
      return vec4(cos(angle) * radius, y, sin(angle) * radius, .60 + .39 * spread * random(id + 732u));
    }
    float pick = random(id + 61u);
    float sprig = floor(pick * ${ka-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${ka-1}.;
      center = true;
    }
    Spray spray = boughSpray(bough, sprig, center);
    float t = random(id + 71u);
    if (!frost) t = mix(t, sqrt(t), .24);
    bool comb = frost && random(id + 806u) < (center ? .76 : .87);
    float end = mix(t, .34 + .62 * t, .46);
    float tooth = floor(random(id + 704u) * 5.);
    float finger = tooth - 2.;
    uint forkSeed = bough.seed * 61u + uint(sprig * 5. + tooth);
    float twig = random(forkSeed + 5291u);
    if (comb) t = .71 - abs(finger) * .107 + (twig - .5) * .21;

    float needle = random(id + 1429u), turn = random(id + 8443u);
    float theta = turn * TAU;
    if (frost && needle > .38) theta = (.09 + turn * .82) * 3.14159265;
    float shell = frost ? .73 + .24 * needle : sqrt(needle) * .86;
    float fluted = frost ? .79 + .23 * (sin(t * 59. + spray.variation * TAU) * .5 + .5) : 1.;
    vec2 across = vec2(cos(theta) * fluted, sin(theta)) * shell;
    float upper = smoothstep(-.78, .70, across.y);
    vec3 tips = vec3(0.);
    float tip = .40 * smoothstep(.50, 1., t);
    if (comb) {
      // Five irregular short ends share a spray. Each stays broad at its root and thins into frost.
      float cap = sin(3.14159265 * pow(end, .82));
      float tipTaper = .08 + .75 * cap;
      across *= vec2(tipTaper, tipTaper * .71);
      float length = .077 + .074 * twig + .023 * (1. - abs(finger) * .5);
      float fan = finger * (.058 + .027 * twig);
      tips = vec3(length * end, fan * end, (.24 + .27 * twig) * end * end);
      // Each fork wears a cap of frost, visible as a compact bright cluster above its shaded root.
      float coat = random(bough.seed * 13u + uint(sprig) + 907u);
      float snow = .46 + .20 * random(forkSeed + 401u) + .34 * smoothstep(.22, .79, coat);
      tip = smoothstep(.28, .61, end) * (.35 + .65 * cap) * (.56 + .44 * upper) * snow;
    }
    float shine = tip * upper * (.48 + .52 * spray.variation);
    float contrast = frost ? .34 + .33 * upper + .54 * tip + .67 * shine : .54 + .28 * upper;
    return vec4(sprayPoint(bough, spray, t, across, tips), contrast);
  }
  vec4 target(uint id, vec3 noise) {
    float kind = noise.x;
    float lane = float(id % 5u);
    float angle = random(id + 67u) * TAU;
    vec3 tree;
    float contrast;
    if (kind <= FROND || (kind > TRUNK && kind <= INNER)) {
      vec4 samplePoint = canopy(id, kind <= FROND);
      tree = samplePoint.xyz;
      contrast = samplePoint.w;
    } else if (kind <= TRUNK) {
      float rise = random(id + 53101u);
      float flare = pow(1. - rise, 5.) * .13;
      float r = (.14 - .07 * rise + flare) * (.30 + .70 * sqrt(random(id + 79u)));
      tree = vec3(cos(angle + uTurn) * r, -2.45 + rise * 2.82, sin(angle + uTurn) * r);
      contrast = .27 + .23 * rise;
    } else if (kind < .996) {
      float level = (1. - pow(random(id + 53101u), .55)) * (TIERS - 1.);
      vec3 whorl = tierShape(level);
      float r = whorl.y * (.87 + .14 * random(id + 79u));
      float y = whorl.x - whorl.z * .44 + (random(id + 8443u) - .5) * .49;
      tree = vec3(cos(angle + uTurn) * r, y, sin(angle + uTurn) * r);
      contrast = .47;
    } else {
      // Short leader joins the last whorl to the topper without a concentrated knot of light.
      float rise = random(id + 53101u);
      float r = (.26 * (1. - rise) + .02) * sqrt(random(id + 79u));
      tree = vec3(cos(angle + uTurn) * r, 2.42 + rise * .86, sin(angle + uTurn) * r);
      contrast = .44 + .22 * rise;
    }
    float h = clamp((tree.y + 3.4) / 6.6, 0., 1.);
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
  }`;function d0(e,t,n=!1){let i=new es,s=new ee({glslVersion:eo,uniforms:t,vertexShader:zT,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:n?Ie:mi,transparent:n}),r=new le(OT,s);return r.frustumCulled=!1,i.add(r),i}function f0(e,t,n){return new En(e,t,{depthBuffer:!1,...n})}var Ud=class{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new F(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new F(.69,.11,.34)},uHigh:{value:new F(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};let n=t.getContext();this.gpu=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>f0(lo,lo,{type:xi,minFilter:He,magFilter:He})),t.setRenderTarget(this.buffers[0]),this.gpu=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(s=>s.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=d0(`${u0}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${lo} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new es,this.glowScene.add(this.glow),this.glowBuffer=f0(1,1),this.blurBuffer=f0(1,1);let i=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new ct}},this.spread=d0(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new ct}},this.composite=d0(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){let t=new lr,n=[],i=[],s=6,r=7;for(let l=0;l<=r;l++)for(let c=0;c<=s;c++){if(n.push(l/r,c/s*2*Math.PI,0),l===r||c===s)continue;let h=l*(s+1)+c,f=h+s+1;i.push(h,f,h+1,h+1,f,f+1)}t.setAttribute("position",new Wt(new Float32Array(n),3)),t.setIndex(i);let o=a2*ka;t.instanceCount=9*o;let a=new le(t,new ee({uniforms:this.uniforms,glslVersion:eo,vertexShader:`${u0}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${ka}.);
          float sprig = mod(index, ${ka}.);
          bool interior = sprig == ${ka-1}.;
          if (branch >= branchCount(level) || (interior && level < 3.) || sprig == 2. || sprig == 8. || sprig == 10.) {
            gl_Position = vec4(2., 2., 2., 1.);
            coverage = 0.;
            return;
          }
          Bough bough = boughPose(level, branch);
          if (interior) bough = interiorShoot(bough);
          Spray spray = boughSpray(bough, sprig, sprig < 1. || interior);
          float t = mix(.04, .94, position.x);
          vec2 ring = vec2(cos(position.y), sin(position.y));
          vec3 p = sprayPoint(bough, spray, t, ring * vec2(.56, .57), vec3(0.));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
          float heading = bough.angle + atan(spray.axis.y, spray.axis.x);
          vec3 normal = normalize(normalMatrix * vec3(-sin(heading) * ring.x, ring.y, cos(heading) * ring.x));
          crest = smoothstep(-.35, .83, dot(normal, vec3(-.31, .79, .53)));
          surface = vec3(t, ring.x, ring.y);
          lobe = uint(gl_InstanceID);
          float fade = smoothstep(.11, .29, uBuild - (p.y + 3.4) / 6.6);
          float end = smoothstep(.01, .18, t) * (1. - smoothstep(.77, .94, t));
          coverage = fade * end * uWeights.x * uWeights.x * (.17 + .30 * abs(normal.z)) * (1. + bough.height * .30);
        }`,fragmentShader:`
        in vec3 surface;
        in float coverage, crest;
        flat in uint lobe;
        uniform vec3 uLow, uHigh;
        uniform float uFrontDesign;
        out vec4 pixel;
        void main() {
          // Hash pixel coordinates so the feathered depth mask has no visible screen-door bands.
          uint seed = uint(gl_FragCoord.x) + 131071u * uint(gl_FragCoord.y) + lobe * 16381u;
          seed = (seed ^ (seed >> 16u)) * 0x45d9f3bu;
          seed = (seed ^ (seed >> 16u)) * 0x45d9f3bu;
          float dither = float(seed ^ (seed >> 16u)) / 4294967296.;
          if (dither > coverage) discard;
          float grain = .90 + .10 * sin(surface.x * 74. + surface.y * 6.) * sin(surface.z * 33. + surface.x * 26.);
          float frosting = smoothstep(.41, .91, crest) * (.59 + .41 * sin(surface.x * 23.) * sin(surface.x * 23.));
          float rose = clamp((uLow.r - uLow.g) * 4.5, 0., 1.) * clamp(1. - (uLow.r - uLow.b) * 3.0, 0., 1.);
          vec3 mid = mix(uLow * .71, uHigh * .66, crest * .25 + frosting * .30);
          mid *= mix(vec3(1.), vec3(1.12, .92, .93), rose);
          mid *= mix(vec3(1.), vec3(1.14, 1.21, 1.19), uFrontDesign);
          pixel = vec4(mid * grain, 1.);
        }`}));return a.frustumCulled=!1,a}createPoints(t){let n=new lr;n.setAttribute("position",new Wt(new Float32Array(3),3)),n.instanceCount=0;let i={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},s=new ee({uniforms:i,glslVersion:eo,transparent:!0,blending:Ie,depthTest:!t,depthWrite:!1,vertexShader:`${u0}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr, uRim, uScreen, uFrontDesign, uCanopyBlend;
        uniform vec3 uLow, uHigh;
        out vec4 light;
        void main() {
          uint id = uint(gl_InstanceID) * (uGlow ? 13u : 1u);
          vec3 noise = noiseFor(id);
          bool interior = noise.x > TRUNK && noise.x <= INNER;
          bool sparse = (id & 7u) != 0u;
          if (sparse && uWeights.z > .995) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          int index = int(id);
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${lo}, index / ${lo}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          bool needles = noise.x <= FROND;
          float edge = needles ? smoothstep(.75, 1.18, p.w) * uWeights.x : 0.;
          float crest = needles ? smoothstep(.24, .83, noise.y) * uWeights.x : 0.;
          float phone = 1. - smoothstep(.45, 1., uRim);
          float sparsePhone = phone * (1. - smoothstep(18000., 105000., uCount));
          float frost = edge * (.61 + .39 * crest);
          // Damp the rims when a sparse budget draws fewer, larger points.
          float calm = uRim * clamp(.4 + .6 * sqrt(uCount / 600000.), .4, 1.) / max(1., density * density);
          bool rim = uWeights.x > .5 ? edge > .38 : noise.x < .37;
          bool jewel = random(id + 777u) < .007;
          float sparkling = pow(.52 + .48 * sin(uTime * (1.6 + noise.z * 3.8) + noise.x * 91.), 4.);
          float icyTip = needles ? smoothstep(.96, 1.26, p.w) * smoothstep(.57, .91, noise.z) * uWeights.x : 0.;
          // Ultra-fine silky fairy-dust particle sizes (never crunchy white blobs).
          float size = jewel ? (1.65 + 1.8 * sparkling) : .92 + (.48 * edge + (rim ? .18 : 0.)) * calm + noise.z * .38;
          float opacity = (jewel ? .82 : .52 + .36 * edge + .18 * crest) * (.78 + .40 * sparkling);
          float roseFinish = uFrontDesign * uWeights.x;
          if (jewel) size *= mix(1., .80, roseFinish);
          if (uGlow) {
            float glowMask = smoothstep(.24, .92, edge) * (.50 + .50 * crest) + (jewel ? .80 : .14);
            size = (jewel ? 15. : 5.5 + 7.0 * edge * calm) * uGlowDpr;
            opacity = (jewel ? .22 : .21 * glowMask * calm) * mix(max(.19, density), clamp(density * density * 5.0, .09, .82), uWeights.x);
          } else {
            size *= uDpr * max(.54, density);
            // A smaller render (or narrow portrait phone) packs the same points into fewer pixels; dim them so the colour holds.
            float packed = clamp(pow(uScreen / 900., 1.65), .26, 1.);
            opacity *= mix(max(.38, density), clamp(density * density * 9.8, .09, 1.32) * packed, uWeights.x);
            // The bough pads get first claim on the lower mobile budget.
            opacity *= 1. + phone * (.59 * uWeights.x + .75 * frost) + sparsePhone * .58 * frost;
          }
          // Give the orbit room to read against a softer field of scattered light.
          float burst = uWeights.z;
          if (sparse) opacity *= 1. - burst;
          else {
            size *= 1. + burst * (uGlow ? .85 : 1.85);
            if (!uGlow) size *= 1. + mix(.17, .12, phone) * smoothstep(.16, 1., burst);
            opacity *= 1. + burst * .65;
          }
          float needleFloor = 1.;
          if (!uGlow) {
            if (needles) needleFloor += (.29 + .50 * phone + .84 * sparsePhone) * frost + mix(.71, .32, roseFinish) * icyTip;
            if (interior) needleFloor += (.20 + .31 * phone + .41 * sparsePhone) * uWeights.x;
          }
          gl_PointSize = max(needleFloor, size * clamp(15. / -eye.z, .52, 1.55));
          vec3 color = mix(uLow, uHigh, clamp(noise.y * .38 + noise.z * .25 + (rim ? .38 : .04), 0., 1.));
          // Reserve the palest tone for the ends of the frosted sprays.
          vec3 tipColor = mix(uHigh, vec3(1., .91, .90), .47);
          tipColor = mix(tipColor, vec3(.90, .76, .75), uFrontDesign);
          float rosePalette = clamp((uLow.r - uLow.g) * 4.5, 0., 1.) * clamp(1. - (uLow.r - uLow.b) * 3.0, 0., 1.);
          vec3 fir;
          float strayLight = .24 + .58 * sparkling;
          float treeShade = 1.;
          float previousShade = noise.x > .955 ? strayLight : noise.x > .765 ? .74 : noise.x > .73 ? .95 : 1.;
          if (noise.x > FROND && noise.x <= TRUNK) {
            // Grounded slender trunk: soft warm dark mauve-bark.
            fir = uLow * vec3(.66, .56, .58);
            treeShade = .95;
          } else if (noise.x > TRUNK && noise.x <= INNER) {
            // Lower-contrast sprays between each tier's bright needles.
            fir = mix(uLow * .87, uHigh * .75, .13 + .36 * smoothstep(.53, .86, p.w));
            treeShade = .80;
          } else if (noise.x > INNER) {
            // Airy stray fairy-dust motes around the feathered silhouette.
            fir = mix(uHigh, vec3(1., .92, .93), .38);
            treeShade = strayLight;
          } else {
            float midTone = .21 + .44 * smoothstep(.54, 1.12, p.w) * (.64 + .36 * crest);
            fir = mix(uLow * .92, uHigh * 1.02, clamp(midTone, 0., 1.));
            float tipMask = smoothstep(.36, .88, edge) * (.54 + .46 * crest);
            fir = mix(fir, tipColor, tipMask * .75);
            float luma = dot(fir, vec3(.299, .587, .114));
            float sat = mix(1.06, 1.08, rosePalette);
            fir = max(vec3(0.), mix(vec3(luma), fir, sat));
            fir *= mix(vec3(1.), vec3(1.08, .91, .94), rosePalette);
            fir *= .92 + .19 * tipMask * calm;
            // Separate each pale cap from the darker needles under it.
            float frosted = smoothstep(.68, 1.16, p.w);
            treeShade = mix(.63 + .88 * frosted, .85 + .19 * frosted, uFrontDesign);
          }
          if (needles || interior) {
            float radius = mix(2.65, .39, smoothstep(-2.7, 2.9, p.y));
            float nearBough = smoothstep(-.61, .66, (eye.z - modelViewMatrix[3].z) / radius);
            float crown = smoothstep(.55, 2.3, p.y);
            treeShade *= mix(needles ? .43 : .63, 1.00, nearBough) * (.86 + crown * .26);
          }
          treeShade += icyTip * mix(.30, .085, uFrontDesign);
          opacity *= mix(previousShade, treeShade, uWeights.x);
          if (uGlow) fir = mix(uHigh, tipColor, smoothstep(.48, .96, edge)) * mix(vec3(1.), vec3(1.07, .91, .94), rosePalette);
          color = mix(color, fir, uWeights.x);
          if (jewel) {
            color = mix(color, mix(vec3(1., .95, .93), vec3(1., .83, .77), roseFinish), .68);
            opacity *= mix(1., .56, roseFinish);
          }
          light = vec4(color, opacity * p.w * (1. - uCanopyBlend));
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),r=new We(n,s);return r.frustumCulled=!1,r}resize(t,n,i,s){this.uniforms.uDpr.value=i,this.uniforms.uScreen.value=Math.min(t,n)*i,this.glow.material.uniforms.uGlowDpr.value=s*i,this.glowBuffer.setSize(Math.ceil(t*i*s),Math.ceil(n*i*s)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,n,i,s,r){let o=this.renderer,a=this.uniforms.uCanopyBlend.value;if(this.points.visible=a<1,this.boughCores.visible=a<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,a>=1){this.previousCount=0,o.render(t,n);return}if(this.gpu){let l=this.buffers[this.index];l.scissor.set(0,0,lo,Math.ceil(i/lo)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(l),o.render(this.simulation,h0),this.uniforms.uPositions.value=l.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(s),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,n),o.setRenderTarget(this.blurBuffer),o.render(this.spread,h0),o.setRenderTarget(null),o.render(t,n),o.autoClear=!1,o.render(this.composite,h0),o.autoClear=!0}};var xc=new F;function yi(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xc.copy(t),xc[i]=0,xc.normalize();let c=.5*o/(o+a),h=1-xc.angleTo(e)/l;return Math.sign(xc[n])===1?h*c:a/(o+a)+c+c*(1-h)}var kd=class e extends is{constructor(t=1,n=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,n/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new F,g=.5/o;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[x+0]=yi(v,c,"z","y",r,i),d[x+1]=1-yi(v,c,"y","z",r,n);break;case 1:v.set(-1,0,0),d[x+0]=1-yi(v,c,"z","y",r,i),d[x+1]=1-yi(v,c,"y","z",r,n);break;case 2:v.set(0,1,0),d[x+0]=1-yi(v,c,"x","z",r,t),d[x+1]=yi(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-yi(v,c,"x","z",r,t),d[x+1]=1-yi(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-yi(v,c,"x","y",r,t),d[x+1]=1-yi(v,c,"y","x",r,n);break;case 5:v.set(0,0,-1),d[x+0]=yi(v,c,"x","y",r,t),d[x+1]=1-yi(v,c,"y","x",r,n);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};var Us=.642,Nn=.647,_i=.155,os=.085,l2=Math.PI/4,{lerp:Bd,smoothstep:c2}=no,Ns=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(e=>({...e,footprint:.346*Math.hypot(e.size[0],e.size[2])+.042}));function d2(e,t){return Ns.reduce((n,{x:i,z:s,footprint:r})=>Math.max(n,i*e+s*t+r),0)}var f2=Math.max(...Ns.map(({x:e,z:t,footprint:n})=>Math.hypot(e,t)+n));function h2(e,t,n){let i=[],s=[],r=[],o=[];for(let c=0;c<=e;c++){let h=c/e,[f,u,d,p,v=[0,Math.sin(p),Math.cos(p)]]=t(h);for(let g=0;g<=4;g++){let m=2*g/4-1,x=n(h)*m,_=(1-m*m)*.014*Math.sin(Math.PI*h);i.push(f+v[0]*x,u+v[1]*x+Math.cos(p)*_,d+v[2]*x-Math.sin(p)*_),s.push(m*.5+.5,h);let M=.74+.43*m*m+.15*Math.sin(h*17+m*2.4);if(r.push(M,M*.99,M*.96),c===0||g===4)continue;let A=(c-1)*5+g,T=A+4+1;o.push(A,A+1,T,T,A+1,T+1)}}let l=new ie;return l.setAttribute("position",new Wt(new Float32Array(i),3)),l.setAttribute("uv",new Wt(new Float32Array(s),2)),l.setAttribute("color",new Wt(new Float32Array(r),3)),l.setIndex(o),l.computeVertexNormals(),l}function u2(e){let t=e.map(i=>i.index?i.toNonIndexed():i),n=Ad(t);for(let i of t)i.dispose();for(let i of e)i.index&&i.dispose();return n}function GT(){let e=(l,c,h,f,u,d,p)=>new kd(l,c,h,2,f).translate(u,d,p),t=Us+.045,n=e(Us,Nn-_i,Us,.022,0,(Nn-_i)/2,0),i=n.groups.find(({materialIndex:l})=>l===2),s=[];for(let l=0;l<n.attributes.position.count;l++)(l<i.start||l>=i.start+i.count)&&s.push(l);n.setIndex(s),n.clearGroups();let r=e(t,_i,t,.023,0,Nn-_i/2+.003,0),o=[e(t,.009,os,.003,0,Nn+.005,0),e(os,.009,t,.003,0,Nn+.008,0),e(os,.052,os*.78,.017,0,Nn+.03,0)],a=[];for(let l of[-1,1]){let c=l*(Us/2+.004),h=l*(t/2+.003),f=Nn-_i;o.push(e(.011,f,os,.004,c,f/2,0),e(os,f,.011,.004,0,f/2,c),e(.01,_i,os,.004,h,Nn-_i/2,0),e(os,_i,.01,.004,0,Nn-_i/2,h));for(let d of[.014,f,Nn-.012]){let p=d>=f?t:Us,v=l*(p/2-.004);a.push(e(p,.009,.009,.003,0,d,v),e(.009,.009,p,.003,v,d,0))}for(let d of[-1,1])a.push(e(.011,f-.018,.011,.003,l*(Us/2-.005),f/2,d*(Us/2-.005))),a.push(e(.008,_i-.027,.008,.003,l*(t/2-.009),Nn-_i/2,d*(t/2-.009)));let u=l>0?.298:.28;o.push(h2(42,d=>{let p=d*2*Math.PI,v=Math.cos(p),g=Math.sin(p),m=.36,x=Math.cos(m),_=Math.sin(m),M=u*.48,A=.056,T=-M*v,C=A*g,y=new F(l*(-v*A*x-g*M*_),-v*A*_+g*M*x,.062+.024*Math.cos(p*2)).normalize().toArray();return[l*(.159+T*x-C*_),Nn+.079+T*_+C*x,.064*g+l*.023*(1-v),l*(.35+.71*g),y]},d=>os*(.28+.14*Math.sin(Math.PI*d))).rotateY(-l2)),o.push(h2(18,d=>[l*d*(u+.014),Nn+.024+.03*Math.sin(Math.PI*d)-d*d*.019,d*(l>0?.146:.11),l*(.29+d*.53)],d=>os*(d>.9?.22:.37)).rotateY(-l2))}for(let l of o)l.attributes.color||l.setAttribute("color",new Wt(new Float32Array(l.attributes.position.count*3).fill(1),3));return{shell:n,lid:r,bands:u2(o),frame:u2(a)}}function VT(e,t){let n=Math.round(215*t**1.4),i=[],s=[],r=new Zt(e);for(let l=0;l<n;l++){let c=l%3-1,h=l>=n*.8,f=l%2?-1:1,u=l*47%223/223,d=l*61%223/223,p=h?f*(.177+u*.119):(u-.5)*.519+.033*c,v=h?f*(.18+d*.113):(d-.5)*.528+.012*c,g=l*97%223/223,m=h?.068+g*.369:.042+Math.pow(g,1.24)*.435;i.push(p,m,v);let x=l%14===0?10.8:4+l%13*.44;s.push(x*(1-.32*g),l*1.43,.53+.46*(l*11%17)/16,Number(h))}let o=new ie;o.setAttribute("position",new Wt(new Float32Array(i),3)),o.setAttribute("aStar",new Wt(new Float32Array(s),4));let a=new We(o,new ee({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new F(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
      attribute vec4 aStar;
      uniform float uAlpha, uTime, uDpr;
      varying float vLight, vFlash, vRose;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * eye;
        float pulse = pow(.5 + .5 * sin(aStar.y + uTime * aStar.z), 2.);
        float layer = .72 + .28 * sin(8. * position.z + aStar.y);
        vFlash = smoothstep(7.9, 10.7, aStar.x);
        vRose = aStar.w;
        float baseFade = mix(.48, 1., smoothstep(.015, .24, position.y));
        vLight = uAlpha * (.45 + .55 * pulse) * layer * baseFade * (1. - .39 * smoothstep(.18, .49, position.y))
          * mix(1., .84, vRose);
        gl_PointSize = aStar.x * (.79 + .27 * pulse) * uDpr * clamp(14.5 / -eye.z, .62, 1.32);
      }`,fragmentShader:`
      uniform vec3 uTint;
      varying float vLight, vFlash, vRose;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p, p);
        float bloom = exp(-d * 7.8) * .40;
        float pin = exp(-d * 32.) * .46;
        float rays = vFlash * .18 * (exp(-22. * abs(p.x) - 6. * abs(p.y)) + exp(-22. * abs(p.y) - 6. * abs(p.x)));
        vec3 color = mix(uTint, vec3(1., .66, .66), vRose * .36);
        gl_FragColor = vec4(mix(color, vec3(1., .97, .91), pin * .65), (bloom + pin + rays) * vLight * (1. - smoothstep(.56, 1., d)));
      }`}));return a.renderOrder=3,a}function HT(){let e=Us/2-.015,t=Nn-_i-.001,n=new is(e*2,t,e*2).translate(0,t/2,0),i=new le(n,new ee({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{uAlpha:{value:0},uTint:{value:new F(1,.77,.69)},uEye:{value:new F}},vertexShader:`varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uTint, uEye;
      varying vec3 vLocal;
      void main() {
        const vec3 boxMin = vec3(-${e.toFixed(4)}, 0., -${e.toFixed(4)});
        const vec3 boxMax = vec3(${e.toFixed(4)}, ${t.toFixed(4)}, ${e.toFixed(4)});
        vec3 ray = normalize(vLocal - uEye);
        vec3 farSide = mix(boxMin, boxMax, step(vec3(0.), ray));
        vec3 distance = abs(farSide - vLocal) / max(vec3(.0001), abs(ray));
        float lengthInGlass = min(distance.x, min(distance.y, distance.z));
        float radiance = 0., coreLight = 0.;
        for (int i = 0; i < 6; i++) {
          vec3 p = vLocal + ray * (lengthInGlass * (float(i) + .5) / 6.);
          float lateral = 1. - smoothstep(.245, ${e.toFixed(4)}, max(abs(p.x), abs(p.z)));
          float headroom = 1. - smoothstep(.27, .50, p.y);
          float center = exp(-5.7 * dot(p.xz, p.xz));
          float fold = .82 + .18 * sin(25. * p.x + 11. * p.y) * sin(23. * p.z - 8. * p.y);
          radiance += center * lateral * headroom * fold;
          coreLight += exp(-19. * p.y) * center * lateral;
        }
        float volume = 1. - exp(-lengthInGlass * (.67 * radiance + .47 * coreLight) / 6.);
        float hot = min(.62, coreLight * lengthInGlass * .26);
        gl_FragColor = vec4(mix(uTint, vec3(1., .94, .84), hot), volume * uAlpha * 1.38);
      }`}));return i.renderOrder=2,i}function WT(e){let t=new _n(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),n=new le(t,new ee({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{uAlpha:e,uTint:{value:new F(.91,.66,.61)},uRibbon:{value:new F(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
      void main() {
        vLocal = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uTime, uAlpha;
      uniform vec3 uTint, uRibbon;
      varying vec2 vLocal;
      float streak(float x, float center, float width) {
        float q = (x - center) / width;
        return exp(-q * q);
      }
      void main() {
        float x = vLocal.x, z = vLocal.y;
        float reach = max(0., z - .31);
        float contact = exp(-5.4 * x * x - 13. * (z - .24) * (z - .24)) * .42;
        float phase = uTime * .18;
        float drift = sin(reach * 8.6 + phase) * .014 + sin(reach * 19. - x * 38. + phase) * .009;
        float blur = .018 + reach * .024;
        float s = x + drift * smoothstep(0., .46, reach);
        // The streaks soften and merge with travel, mirroring the base, satin and stars.
        float diffuse = exp(-5.7 * s * s / (1. + reach * .28)) * .29;
        float glass = streak(s, -.076, blur * 1.05) * .74 + streak(s, .049, blur * .77) * .88
          + (streak(s, -.34, blur * .95) + streak(s, .33, blur * 1.05)) * .42;
        float satin = streak(s, -.189, blur * 1.37) * .57 + streak(s, .202, blur * 1.52) * .67;
        float fade = smoothstep(.28, .86, z) * exp(-reach * .39) * (1. - smoothstep(4.25, 6.7, reach));
        float ripple = .83 + .17 * cos(reach * 7.1 - phase + x * 3.);
        float farSheen = .095 * exp(-pow((abs(s) - 1.03) * 2.15, 2.) - pow((reach - 3.5) * .56, 2.));
        float shimmer = fade * ripple * (glass * .32 + satin * .34 + diffuse);
        float alpha = contact + shimmer + farSheen * smoothstep(.75, 1.9, reach);
        vec3 color = mix(uTint, uRibbon, satin / max(.40, 2.8 * (glass + satin)));
        gl_FragColor = vec4(color, min(.72, alpha) * uAlpha);
      }`}));return n.renderOrder=1,n}function XT(e){let n=new _n(2.3,1.15).translate(0,-.575,.2),i=new le(n,new ee({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{uAlpha:e,uTint:{value:new F(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
      void main() {
        vLocal = vec2(position.x, 1. - uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha, uTime, uFrontDesign;
      uniform vec3 uTint;
      varying vec2 vLocal;
      float streak(float x, float center, float width) {
        float d = (x - center) / width;
        return exp(-d * d);
      }
      void main() {
        float drop = vLocal.y;
        float drift = sin(drop * 42. - uTime * .37) * .012 + sin(drop * 68. + vLocal.x * 18.) * .008;
        float x = vLocal.x + drift * smoothstep(.02, .24, drop);
        float w = .022 + .079 * drop;
        float rays = .82 * streak(x, -.073, w * .83) + .78 * streak(x, .052, w * .82)
          + .54 * streak(x, -.19, w * 1.36) + .49 * streak(x, .193, w * 1.36)
          + .34 * streak(x, -.34, w * .68) + .34 * streak(x, .33, w * .68);
        float overcast = .48 * exp(-mix(8.3, 6.8, uFrontDesign) * x * x / (1. + 1.4 * drop));
        float pool = .115 * exp(-18. * drop) * exp(-18. * x * x);
        float fall = smoothstep(0., .037, drop) * exp(-drop * mix(2.38, 1.78, uFrontDesign)) * (1. - smoothstep(.62, 1., drop));
        float alpha = pool + (mix(.35, .23, uFrontDesign) * rays + overcast * mix(.75, .99, uFrontDesign)) * fall;
        vec3 warm = mix(uTint, vec3(1., .91, .83), .41 * (1. - drop));
        gl_FragColor = vec4(warm, alpha * uAlpha);
      }`}));return i.renderOrder=1,i}var qT=GT(),Od=class extends hn{constructor(t,n,i,s){super(),this.layout=i,this.restAngle=Math.atan2(i.x,i.z),this.restRadius=Math.hypot(i.x,i.z),this.phone=n,this.phase=s*2.4,this.satin=new Zt,this.grounded={value:0},this.contact=WT(this.grounded),this.longLight=XT(this.grounded),this.reflection=new hn,this.reflection.position.set(i.x,-3.43,i.z),this.reflection.add(this.contact,this.longLight);let[r,o,a]=i.size,l=Math.sqrt(r*a);this.contact.scale.set(l,1,.66+.34*i.glow),this.longLight.scale.set(l,o,1),this.glass=gc({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:n,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=gc({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:n,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new Qr({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:Mn,vertexColors:!0}),this.frame=new Ps({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});let{shell:c,lid:h,bands:f,frame:u}=qT;this.shell=new le(c,this.glass),this.lid=new le(h,this.lidGlass),this.ribbon=new le(f,this.gold),this.edges=new le(u,this.frame),this.edges.renderOrder=1,this.sparks=VT(t.spark.color,i.glow),this.lantern=HT(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,n,i){this.gold.color.set(this.layout.ribbon[t?0:n?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":n?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":n?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":n?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(i).lerp(new F(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(i,.22),this.longLight.material.uniforms.uTint.value.copy(i).lerp(new F(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(i).lerp(new F(1,.84,.72),.72)}update(t,n,i,s,r,o,a){let{x:l,z:c,yaw:h,lean:f,glow:u,rise:d,inner:p,size:[v,g,m]}=this.layout,x=c2(1-s,.012,.988),_=Math.max(r,x),M=this.restAngle+x*i,A=Math.sin(M),T=Math.cos(M),{sin:C,cos:y,radiusX:S,radiusZ:N}=n,R=A*y-T*C,B=T*y+A*C,z=Bd(this.restRadius,S*(p?.73:.99),x),U=Bd(this.restRadius,N*(p?.62:.78),x),G=_*Bd(1,this.phone?.69:.84,x),V=p?x*Bd(1.29,1,x):x,D=f*(1-x),$=h+x*(2*Math.sin(i+this.phase)),Z=Math.abs(Math.sin(D))*Us/2*(v*Math.abs(Math.sin($))+m*Math.abs(Math.cos($)))*G;this.position.set(R*z*y+B*U*C,-3.43+Z+V*(d+Math.sin(t*.81+this.phase)*.11),B*U*y-R*z*C),this.rotation.set(D,$,0),this.scale.set(v*G,g*G,m*G),this.visible=_>.015,this.grounded.value=u*r*c2(s,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=_*.82,this.lantern.material.uniforms.uAlpha.value=_*(.37+.63*u),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(o.x-l*a,o.z-c*a)}};function p2(e,t=!1){let n=new es,i=new le(new sr(20,32,16),new ee({side:dn,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));n.add(i);let s=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(let[p,v,g]of s){let m=new le(new _n(...v),new Ps({color:new Zt(...g),side:2}));m.position.fromArray(p),m.lookAt(0,0,0),n.add(m)}let r=t?140:260,o=new Float32Array(r*3),a=new Float32Array(r*3),l=4127,c=()=>(l=l*1664525+1013904223>>>0)/4294967296;for(let p=0;p<r;p++){let v=c()*1.4-.45,g=c()*Math.PI*2,m=Math.sqrt(1-v*v)*9;o.set([Math.cos(g)*m,v*9,Math.sin(g)*m],p*3);let x=c()<.7,_=3+c()*9;a.set(x?[_,_*.82,_*.55]:[_*.6,_*.82,_],p*3)}let h=new ie;h.setAttribute("position",new Wt(o,3)),h.setAttribute("color",new Wt(a,3));let f=new We(h,new ee({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));n.add(f);let u=new Da(e),d=u.fromScene(n,0,.1,30,{size:t?128:256});return u.dispose(),n.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()}),d}var YT=Math.PI*2;function p0(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function $T(e){let t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}var vc=Array.from({length:257},(e,t)=>$T(t/256*YT)),co=[0];for(let e=1;e<vc.length;e++){let[t,n]=vc[e],[i,s]=vc[e-1];co.push(co[e-1]+Math.hypot(t-i,n-s))}function zd(e){let t=e*co[256],n=0,i=256;for(;i-n>1;){let r=n+i>>>1;co[r]<t?n=r:i=r}let s=(t-co[n])/(co[i]-co[n]);return vc[n].map((r,o)=>r+(vc[i][o]-r)*s)}function m2(){let e=p0(2736),t=520,n=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)n.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],a*3),i[a]=e()**4;let s=new ie;s.setAttribute("position",new Wt(n,3)),s.setAttribute("aSize",new Wt(i,1));let r=new ee({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:Ie,vertexShader:`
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
    `}),o=new We(s,r);return o.frustumCulled=!1,o}var Ba=2*Math.PI,K8=Array.from({length:10},(e,t)=>{let n=t*Ba/10,i=t%2?.39:1;return[Math.sin(n)*i,Math.cos(n)*i]});function g0(e){let t=e();if(t<.22){let u=e()*Ba,d=Math.pow(e(),1.3)*.24;return[Math.cos(u)*d,Math.sin(u)*d]}let n=Math.floor(e()*8),i=n%2===0,s=i?n===0||n===4?1.15:1.02:.78,r=i?.17:.125,o=n*Ba/8,a=Math.sin(o),l=Math.cos(o);if(t<.56){let u=e()<.5?-1:1,d=Math.pow(e(),.92),p=.12+d*(s-.12),v=(1-d)*r,g=(e()-.5)*.014;return[a*p+l*(u*v+g),l*p-a*(u*v+g)]}if(t<.76){let u=e()<.5?-1:1,d=Math.pow(e(),.95),p=.12+d*(s-.12),v=(1-d)*r*Math.pow(e(),.7);return[a*p+l*u*v,l*p-a*u*v]}if(t<.89){let u=(n+1)*Ba/8,d=e(),p=i?.36:.29,v=i?.29:.36,g=Math.sin(o)*p*(1-d)+Math.sin(u)*v*d,m=Math.cos(o)*p*(1-d)+Math.cos(u)*v*d;return[g+(e()-.5)*.012,m+(e()-.5)*.012]}let c=(n+.5)*Ba/8,f=.16+Math.pow(e(),.95)*.3;return[Math.sin(c)*f+(e()-.5)*.008,Math.cos(c)*f+(e()-.5)*.008]}function x0(e,t,n=!1){let[i,s]=zd((e+.5)/t),r=e*.61803398875%1,o=Math.abs(Math.sin(e*12.9898)*43758.5453)%1,a=n?.67+.33*r:e%5?.78+.22*r:.3+.48*Math.sqrt(o);return[i*.35*a,((s-.46)*(5.55/16)+.125)*a]}function ZT(e,t){let n=e%6,i=n*Ba/6,s=Math.floor(e/6),r=(s*.61803398875+n*.133)%1-.5,o=s%6,a=(Math.floor(s/6)+.5)/Math.ceil(t/36),l=r*.1,c=.035+.97*a;if(o>=2){let h=o>=4;l=(o%2?1:-1)*(h?.225:.27)*a+r*.068,c=(h?.64:.36)+(h?.19:.215)*a}return[Math.sin(i)*c+Math.cos(i)*l,Math.cos(i)*c-Math.sin(i)*l]}var m0=e=>e==="heart"||e==="snowflake";function v0(e,t,n=e==="star"?2400:m0(e)?2880:1450){let i=p0(937153),s=new Float32Array((n+1)*3),r=new Float32Array(n+1),o=e==="heart"?x0:ZT,a=m0(e);r[0]=-1;for(let c=1;c<=n;c++){let[h,f]=e==="custom"&&t?.length?t[Math.floor(i()*t.length)]:a?o(c-1,n):g0(i);s.set([h,f,(i()-.5)*(a?.004:.012)],c*3),r[c]=i()}let l=new ie;return l.setAttribute("position",new Wt(s,3)),l.setAttribute("seed",new Wt(r,1)),l}function y0(e,t,n){let i=new ee({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ie,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new F(1,.72,.44)},flare:{value:1},bold:{value:m0(e)?1:0},...n},vertexShader:`attribute float seed;
      uniform float time, dpr, flare, bold;
      varying float vSeed, vLight;
      ${n?`${Ui}
        uniform float uFlightScale;`:""}
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        float spread = 0.;
        ${n?`
          spread = uWeights.y + uWeights.z;
          if (spread > .0001) {
            vec3 home = (modelMatrix * vec4(position, 1.)).xyz / uFlightScale;
            eye = viewMatrix * vec4(flyFromTree(home, abs(seed), .91) * uFlightScale, 1.);
          }`:""}
        gl_Position = projectionMatrix * eye;
        float s = .5 + .5 * sin(seed * 291. + time * (3. + seed * 4.));
        float spark = smoothstep(.94, .998, seed);
        // Heart and snowflake outlines use thicker, brighter grains so the motif reads at a glance.
        float size = (.9 + s * 1.15) * (1. + .62 * bold) * mix(1., clamp(15. / -eye.z, .55, 1.60), spread);
        gl_PointSize = (seed < 0. ? 34. * flare : size * (1. + spread * (.42 + 2.2 * spark))) * dpr;
        vSeed = seed;
        vLight = (.32 + s * .42) * (1. + .22 * bold) * mix(1., .42 + .32 * spark, spread);
      }`,fragmentShader:`uniform float opacity, flare;
      uniform vec3 tint;
      varying float vSeed, vLight;
      ${n?"uniform vec3 uWeights;":""}
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p,p);
        float a = vLight * exp(-d*2.) * (1.-smoothstep(.45,1.,d));
        if (vSeed < 0.) {
          float halo = exp(-d * 5.);
          float cross = exp(-min(abs(p.x), abs(p.y))*91. - sqrt(d)*5.);
          a = (halo * .25 + cross * .55) * flare * (1.-smoothstep(.45,1.,d));
          ${n?"a *= 1. - smoothstep(0., .24, uWeights.y + uWeights.z);":""}
        }
        gl_FragColor = vec4(tint, a * opacity);
      }`}),s=new We(v0(e,null,t),i);return s.frustumCulled=!1,s}function as(e,t,n){let i=9241,s=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(e*t);for(let a=0;a<e;a++)r.set(n(s,a),a*t);let o=new ie;return o.setAttribute("position",new Wt(new Float32Array(e*3),3)),o.setAttribute("seed",new Wt(r,t)),o}function ls(e,t,n,i){let s=new We(e,new ee({uniforms:t,vertexShader:n,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ie}));return s.frustumCulled=!1,s}var _0=132e3,g2=6,jT=7.8,QT=Ns.map(({x:e,z:t,size:n,footprint:i})=>`vec4(${e.toFixed(3)}, ${t.toFixed(3)}, ${(i-.08).toFixed(3)}, ${(.647*n[1]).toFixed(3)})`).join(", "),JT=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Ns.length}] = vec4[${Ns.length}](${QT});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Ns.length}; i++) {
      vec4 box = boxes[i];
      vec2 toBox = box.xy - p.xz;
      float along = dot(toBox, direction);
      float across = abs(dot(toBox, vec2(-direction.y, direction.x)));
      if (along <= .04 || across >= box.z) continue;
      float height = along * (eye.y - p.y) / rayLength;
      float glass = smoothstep(.04, .24, along) * (1. - smoothstep(box.z * .76, box.z, across));
      glass *= 1. - smoothstep(box.w - .10, box.w, height);
      strongest = max(strongest, glass);
    }
    return 1. - .87 * gift * strongest;
  }`;function _2(){let e=ls(as(_0,4,(t,n)=>[n%g2,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new F},uReach:{value:0},uGain:{value:0},uTint:{value:new F(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${JT}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${jT.toFixed(1)} + seed.x / ${g2.toFixed(1)});
      float radius = .24 + (6.46 + uReach * smoothstep(.17, .73, age)) * age;
      float edge = seed.z + fract(seed.y * 4379.) - 1.;
      float grains = step(.19, fract(seed.z * 127.));
      float angle = seed.y * 6.283185;
      float band = mix(.20, .69, age) * mix(1.8, 1., grains);
      float r = radius + edge * band + .038 * sin(3. * angle + seed.x + age * 2.);
      vec3 p = vec3(cos(angle) * r, ${(-3.43).toFixed(2)}, sin(angle) * r);
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      float life = smoothstep(.025, .20, age) * (1. - smoothstep(.68, .98, age));
      float profile = exp(-edge * edge * 4.2) * mix(.26, 1., grains);
      float shimmer = .94 + .06 * sin(uTime * .95 + angle * 39. + seed.w * 9.);
      gl_PointSize = max(1., uDpr * (.92 + seed.w * .54) * clamp(15.5 / -eye.z, .64, 1.22));
      float emphasis = 1. + uGain * smoothstep(.14, .73, age);
      vLight = uAlpha * life * profile * shimmer * mix(.19, .58, age) * emphasis * glassShade(p, uEye, uGift);
      vPearl = (1. - age * .57) * (1. - abs(edge));
    }`,`
    uniform vec3 uTint;
    uniform float uGain;
    varying float vLight, vPearl;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      float tone = dot(uTint, vec3(.299, .587, .114));
      vec3 color = max(vec3(0.), mix(vec3(tone), uTint, 1. + uGain * .84));
      vec3 tint = mix(color, vec3(1., .74, .61), vPearl * .25);
      gl_FragColor = vec4(tint, vLight * exp(-d * 2.) * (1. - smoothstep(.55, 1., d)));
    }`);return e.material.depthTest=!0,e}var Gd=6,KT=4200;function Hd(){let e=as(KT*Gd,4,(t,n)=>{n%Gd===0&&(Hd.seed=[t(),t(),t(),t()]);let[i,s,r,o]=Hd.seed;return[i,s,r,n%Gd+o*.5]});return ls(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new F(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${Td}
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
      float trail = 1. - k / ${Gd}.;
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
    }`)}function M2(e){let n=71312,i=()=>(n=n*1664525+1013904223>>>0)/4294967296,s=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(555),a=new Float32Array(185);for(let c=0;c<185;c++){let h=Math.min(9,Math.floor(10*(1-i()**.58))),f=i()<.72,u=f?.86+.2*i():.48+.38*i(),d=Yy(h,u,i()*Math.PI*2);s.set(d,c*3),r.set(c%4?[1,.95,.96]:[1,.92,.82],c*3),o.set([i()*32,f?18.6+i()**1.9*20:12+i()**2.2*14,.45+i()*1.8],c*3),a[c]=f?1.07:.96}let l=Ed(o,r,s,e);return l.geometry.attributes.visibility.array.set(a),l.material.depthTest=!1,l.material.uniforms.uFloor.value=.44,l}function b2(){return ls(as(2048,3,(t,n)=>[n%4,Math.floor(n/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function w2(){return ls(as(100,4,e=>[e(),e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}var M0=1100;function S2(){let e=as(M0,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return ls(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function A2(e){let t=as(64,4,n=>[n()*6.2832,.35+n()*.55,n(),n()]);return ls(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)},...e},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    ${Ui}
    void main() {
      float h = fract(seed.z + uTime * seed.y * .16);
      float angle = seed.x + uTime * .1 + h * 1.4;
      float radius = 2.9 * pow(max(0., 1. - h), .84) + .2 + seed.w * .35;
      vec3 p = vec3(cos(angle) * radius, -3.42 + 6.9 * h, sin(angle) * radius);
      vec4 view = modelViewMatrix * vec4(flyFromTree(p, seed.w, 1.), 1.);
      gl_Position = projectionMatrix * view;
      gl_PointSize = uDpr * (9. + seed.w * 9.) * clamp(15. / -view.z, .6, 1.6);
      vMix = seed.w;
      vLight = uAlpha * sin(h * 3.1416) * (.35 + .45 * seed.w) * (1. - .80 * (uWeights.y + uWeights.z));
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vMix;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float core = exp(-abs(p.x) * 7. - max(0., p.y + .55) * 2.6 - max(0., -.55 - p.y) * 14.) * (1. - smoothstep(.9, 1., abs(p.x)));
      vec3 color = mix(mix(uLow, uHigh, vMix), vec3(1.), .55);
      gl_FragColor = vec4(color, vLight * core);
    }`)}function T2(){let e=as(900,4,t=>{let n=t()*1.7-.7,i=t()*6.2832,s=Math.sqrt(1-n*n);return[Math.cos(i)*s,n,Math.sin(i)*s,t()]});return ls(e,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new F(0,3.5,0)}},`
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
    }`)}var tE="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",b0=7e3;function E2(){let e=as(b0,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return ls(e,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${tE}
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
    }`)}var Vd=20,x2=12;function C2(e,t){let n=48271,i=()=>(n=n*1664525+1013904223>>>0)/4294967296,s=[],r=Vd+x2,o=[],a=[],l=2,c=pc.length-3,h=(M,A,T,C)=>{let y=mc(M,A,T,C),S=.78;for(let N of s)if(N.distanceTo(y)<S)return null;return y},f=(M,A,T=i)=>{s.push(M);let C=A?.145+.048*T():.125+.042*T(),y=T()*Math.PI*2,S=(T()-.5)*(A?.35:.28),N=A?t?210:240:t?300:380;o.push({anchor:M,isStar:A,size:C,phase:y,tilt:S,particles:N})};for(let M=0;M<r;M++){let A=M<Vd,T=A?M/Vd:(M-Vd)/x2,C=l+(A?T:(T+.14)%1)*(c-l),y=null;for(let S=0;S<28&&!y;S++){let N=Math.max(l,Math.min(c,Math.round(C+(i()-.5)*1.6))),R=pc[N][2],B=Math.floor((M*1.618034*R+S*.618*R)%R),z=.9+.16*i(),U=.08+.08*i();y=h(N,B,z,U)}y?f(y,A):a.push({isStar:A,tierFloat:C})}for(let{isStar:M,tierFloat:A}of a){let T=Array.from({length:c-l+1},(y,S)=>l+S).sort((y,S)=>Math.abs(y-A)-Math.abs(S-A)),C;for(let y of T){for(let S=0;S<pc[y][2]&&!C;S++)C=h(y,S,1,.12);if(C)break}C&&f(C,M,()=>.5)}let u=o.reduce((M,A)=>M+A.particles,0),d=new Float32Array(u*3),p=new Float32Array(u*3),v=new Float32Array(u*4),g=new Float32Array(u),m=0;for(let M of o)for(let A=0;A<M.particles;A++){let[T,C]=M.isStar?g0(i):x0(A,M.particles,!0);d[m*3]=M.anchor.x,d[m*3+1]=M.anchor.y,d[m*3+2]=M.anchor.z,p[m*3]=T,p[m*3+1]=C,p[m*3+2]=0,v[m*4]=M.size,v[m*4+1]=M.phase,v[m*4+2]=M.tilt,v[m*4+3]=M.isStar?1:0,g[m]=i(),m++}let x=new ie;x.setAttribute("position",new Wt(d,3)),x.setAttribute("localPos",new Wt(p,3)),x.setAttribute("meta",new Wt(v,4)),x.setAttribute("seed",new Wt(g,1));let _=new We(x,new ee({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ie,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new F(1,.86,.88)},...e},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      ${Ui}
      void main() {
        float scale = meta.x;
        float phase = meta.y;
        float breathe = 0.94 + 0.08 * sin(uTime * 1.15 + phase);
        float ang = meta.z + sin(uTime * 0.55 + phase) * 0.06;
        float ca = cos(ang), sa = sin(ang);
        vec2 rotated = mat2(ca, -sa, sa, ca) * (localPos.xy * scale * breathe);
        // Billboard cleanly in view space so every mini star & heart is crisp from any angle.
        float spread = uWeights.y + uWeights.z;
        vec4 eye = modelViewMatrix * vec4(flyFromTree(position, seed, .93), 1.);
        eye.xy += rotated * (1. - spread * .68);
        gl_Position = projectionMatrix * eye;
        float twinkle = .75 + .25 * pow(.5 + .5 * sin(uTime * (2.2 + seed * 2.8) + seed * 91. + phase), 2.5);
        float spark = smoothstep(.91, .99, seed);
        gl_PointSize = max(1., uDpr * (1.05 + .80 * twinkle + spread * 2.9 * spark) * clamp(15. / -eye.z, .56, 1.55));
        vStar = meta.w;
        vLight = uAlpha * (.68 + .32 * twinkle) * (.90 + .10 * sin(uTime * .9 + phase));
        vLight *= mix(1., .20 + .50 * spark, spread);
      }`,fragmentShader:`
      uniform vec3 uTint;
      varying float vLight, vStar;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p, p);
        vec3 starColor = mix(vec3(1., .91, .73), mix(uTint, vec3(1., .97, .93), .62), .38);
        vec3 heartColor = mix(vec3(1., .76, .83), mix(uTint, vec3(1., .92, .94), .48), .32);
        vec3 color = mix(heartColor, starColor, vStar);
        float alpha = vLight * exp(-d * 3.6) * (1. - smoothstep(.42, .95, d));
        gl_FragColor = vec4(color, alpha);
      }`}));return _.frustumCulled=!1,_.renderOrder=1,_}function R2(){let t=as(2e4,4,(n,i)=>[i/2e4,n(),n(),n()]);return ls(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime, uAlpha, uRadiusScale, uFine, uFrontDesign;
    varying float vLight, vCore, vHalo, vPulse;
    void main() {
      bool isCore = seed.y < .54;
      bool isHalo = !isCore && seed.y < .78;
      // Continuous spiral progress from bottom (0) to crown (1), smoothly rotating around the tree.
      float h = seed.x;
      float turns = 4.45;
      float spin = uTime * .14;
      float angle = -h * 6.283185 * turns + 2.02 + spin;
      // Clear envelope outside the wide feathered noble-fir cone so the spiral reads uninterrupted.
      float baseR = 2.51 * pow(max(0., 1. - h * .95), 1.18) + .16;
      baseR -= .18 * smoothstep(.025, .12, h) * (1. - smoothstep(.30, .74, h));
      float breathe = 1. + .04 * sin(h * 12. + .6 + uTime * .45);
      float r = baseR * breathe * mix(uRadiusScale, 1., smoothstep(.03, .65, h));
      float y = -2.17 + pow(h, .84) * 5.25;
      // Start registered to the hero artwork at t=0, then continuously rotate & flow.
      if (uFrontDesign > .5) {
        angle = 4.22 - h * 6.283185 * 4.16 + spin;
        baseR = 2.13 * pow(1. - h * .95, .77) + .064;
        r = baseR + .30 * (1. - h);
        y = -2.23 + 5.30 * pow(h, 1.19) + .30 * sin(h * 3.141593);
      }
      // Crisp razor-silky core thread; tight subtle aura; sparkling comet-dust wake drifting behind.
      float jitter = isCore ? .010 : isHalo ? (.028 + .072 * seed.z) : (.065 + .26 * pow(seed.z, 1.45));
      float wakeBack = isCore ? 0. : isHalo ? -seed.w * .022 : -seed.w * (.11 + .05 * sin(uTime * .7 + seed.z * 21.));
      float aWake = angle + wakeBack;
      float rWake = r + (seed.z - .5) * jitter * (isCore ? 1. : 1.15);
      float yWake = y + (seed.w - .5) * jitter * (isCore ? .65 : 1.0);
      vec3 pos = vec3(cos(aWake) * rWake, yWake, sin(aWake) * rWake * mix(1., .98, uFrontDesign));
      vec4 eye = modelViewMatrix * vec4(pos, 1.);
      vec4 center = modelViewMatrix * vec4(0., yWake, 0., 1.);
      gl_Position = projectionMatrix * eye;
      // Smooth 3D wrap-around occlusion: front arcs gleam, back arcs glide softly behind the tree.
      float relativeDepth = (eye.z - center.z) / baseR;
      float front = smoothstep(-.42, .28, relativeDepth);
      float depthShade = mix(.14, 1.08, front);
      depthShade *= mix(1., mix(.42, 1., smoothstep(.035, .45, abs(relativeDepth))), uFrontDesign);
      // Traveling bright comet/pulse waves climbing upward along the rotating spiral.
      float wave1 = pow(.5 + .5 * sin(h * 12.56637 - uTime * 1.55), 6.);
      float wave2 = pow(.5 + .5 * sin(h * 6.283185 - uTime * .92 + 2.1), 8.);
      float pulse = clamp(wave1 + wave2 * .85, 0., 1.2);
      float flow = (.78 + .22 * sin(h * 22. - uTime * 1.6)) * (1. + 1.05 * pulse);
      float twinkle = isCore ? 1. : isHalo ? .92 : (.36 + .64 * pow(.5 + .5 * sin(uTime * 3.8 + seed.z * 127.), 4.));
      float ends = smoothstep(0., .018, h) * (1. - smoothstep(.95, 1., h));
      vCore = isCore ? 1. : 0.;
      vHalo = isHalo ? 1. : 0.;
      vPulse = pulse;
      bool silkyGlow = isCore && fract(seed.z * 37.3) < .24;
      float size = isCore ? (silkyGlow ? 3.4 : 1.55 + .36 * seed.z) : isHalo ? (2.6 + 1.8 * seed.w) : (0.95 + 1.35 * seed.w);
      size *= (1. + .28 * pulse * vCore);
      size *= mix(1., .70, smoothstep(.31, 1., h));
      gl_PointSize = max(1., uDpr * size * uFine * clamp(15. / -eye.z, .64, 1.62));
      float alpha = isCore ? (silkyGlow ? .20 : .86) : isHalo ? .046 : .44 * (1. - seed.z * .48);
      alpha *= mix(1., isCore ? .56 : .78, uFrontDesign);
      alpha *= mix(1., .84, smoothstep(.40, 1., h));
      vLight = uAlpha * alpha * depthShade * flow * twinkle * ends * smoothstep(.04, .18, uBuild - h);
    }`,`
    varying float vLight, vCore, vHalo, vPulse;
    uniform float uFrontDesign;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      // #FFE8BE silky champagne core + crisp warm-gold highlight on traveling comet crests.
      vec3 c = mix(vec3(.92, .77, .54), vec3(1., .92, .77), vCore * .82 + exp(-d * 8.) * .18);
      c = mix(c, vec3(1., .82, .67), uFrontDesign * .48);
      c = mix(c, vec3(1., .97, .89), min(1., vPulse * .55 * vCore));
      float falloff = exp(-d * mix(3.2, 5.2, vCore)) * (1. - smoothstep(.46, .96, d));
      gl_FragColor = vec4(c, vLight * falloff);
    }`)}var fr=4801,Oa=92,v2=.048,y2=10.6,Wd=class extends We{constructor(t,n){let i=new Sa(Array.from({length:145},(l,c)=>{let h=c/144,f=2.6-h*4.18*2*Math.PI,u=.16+2.84*(1-.95*h**1.15)**1.18;return new F(Math.cos(f)*u,-2.99+6.02*h,Math.sin(f)*u)}));i.arcLengthDivisions=1024;let s=fr+Oa+1,r=new Float32Array(s*3);i.getSpacedPoints(fr-1).forEach((l,c)=>l.toArray(r,c*3));let o=new Float32Array(s*2);for(let l=0;l<fr;l++)o[l*2+1]=l/(fr-1);o[fr*2]=2;for(let l=1;l<=Oa;l++)o.set([1,l/Oa],(fr+l)*2);let a=new ie;a.setAttribute("position",new Wt(r,3).setUsage(Ds)),a.setAttribute("style",new Wt(o,2)),super(a,new ee({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ie,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:t?.89:1},...n},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        ${Ui}
        void main() {
          float spread = uWeights.y + uWeights.z;
          vHead = step(1.5, style.x);
          vTail = step(.5, style.x) - vHead;
          float isRail = 1. - vHead - vTail;
          float piece = fract(floor(style.y * 486.) * .61803399 + style.x * .27);
          vec3 p = flyFromTree(position, piece, .91);
          vec4 eye = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * eye;
          float depth = (eye.z - (modelViewMatrix * vec4(0., position.y, 0., 1.)).z)
            / max(.22, length(position.xz));
          float front = smoothstep(-.33, .55, depth);
          float rail = smoothstep(0., .018, style.y) * (1. - smoothstep(.985, 1., style.y))
            * mix(.11, .46, front);
          // At either end the entire moving highlight is dark before the wrap.
          float cycle = smoothstep(.004, .034, uTravel) * (1. - smoothstep(.947, .992, uTravel));
          float tail = (1. - style.y) * (1. - style.y)
            * smoothstep(0., .016, uTravel - style.y * ${v2});
          // Triple the rail's core diameter. Divide its point intensity by the
          // most of that factor to account for the extra overlap along the curve.
          float core = mix(2.15 * 3., 1.9, smoothstep(0., .78, spread));
          float size = core * isRail + mix(2.15, 15.65, vHead) * vHead
            + mix(2.4, 6., 1. - style.y) * vTail;
          size *= 1. - .58 * spread * vHead;
          gl_PointSize = max(1., uDpr * size * uFine * clamp(15. / -eye.z, .65, 1.5));
          float filigree = .88 + .12 * sin(style.y * 159.);
          float fleck = mix(filigree, mix(.17, .88, piece * piece), spread);
          vLight = uAlpha * (rail * isRail * fleck / 2.1
            + cycle * mix(.45, 1., front) * (vHead * 3.6 + vTail * tail * .77) * (1. - .70 * spread));
        }`,fragmentShader:`
        varying float vLight, vHead, vTail;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          float profile = exp(-d * mix(4.3, 12., vHead)) + vHead * .16 * exp(-d * 3.3);
          vec3 gold = mix(vec3(1., .86, .66), vec3(1., .76, .49), vTail * .33);
          vec3 color = mix(gold, vec3(1., .98, .88), vHead * exp(-d * 9.));
          gl_FragColor = vec4(color, vLight * profile * (1. - smoothstep(.48, 1., d)));
        }`})),this.frustumCulled=!1,this.curve=i,this.sample=new F}update(t,n){if(this.visible=n>.01,!this.visible)return;let i=t%y2/y2;this.material.uniforms.uTravel.value=i,this.material.uniforms.uAlpha.value=n;let s=this.geometry.attributes.position;for(let r=0;r<=Oa;r++)this.curve.getPointAt(Math.max(0,i-r/Oa*v2),this.sample).toArray(s.array,(fr+r)*3);s.clearUpdateRanges(),s.addUpdateRange(fr*3,(Oa+1)*3),s.needsUpdate=!0}};function L2(){let e=as(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return ls(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function P2(e,t,n,i){let s=new ie;s.setAttribute("position",new Wt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));let r=new le(s,new ee({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ie,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${e.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:i}));return r.frustumCulled=!1,r}function I2(){let e=new _n(15,15).rotateX(-Math.PI/2).translate(0,-3.43-.004,0);return new le(e,new ee({transparent:!0,depthWrite:!1,blending:Ie,uniforms:{uAlpha:{value:0},uLow:{value:new F},uHigh:{value:new F}},vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uLow, uHigh;
      varying vec2 vFloor;
      void main() {
        vec2 p = vFloor;
        float spread = exp(-dot(p, p) * .090);
        float sheen = exp(-p.x * p.x * .58 - (p.y - 1.2) * (p.y - 1.2) * .36);
        float fade = 1. - smoothstep(4.8, 7.3, length(p));
        gl_FragColor = vec4(mix(uLow, uHigh, .49), (spread * .13 + sheen * .13) * fade * uAlpha);
      }`}))}function D2(){let e=P2(3.4,3.7,{uAlpha:{value:0},uLow:{value:new F},uHigh:{value:new F}},`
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
      float warmHeart = exp(-d * d * 4.5 - pow((h - .51) * 3.2, 2.)) * smoothstep(.05, .24, h);
      gl_FragColor = vec4(tint, (glow * .09 + warmHeart * .105) * uAlpha);
    }`);return e.position.y=-.1,e}function F2(){return P2(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new F(1,.9,.92)},uFrontDesign:{value:0}},`
    uniform float uAge, uTime, uAlpha, uSoft, uFrontDesign;
    uniform vec3 uTint;
    varying vec2 vPos;
    void main() {
      vec2 p = vPos * 2.0;
      float r = length(p);
      float ignite = uAge < 0. ? 0. : smoothstep(0., .1, uAge) * exp(-uAge * .9);
      float rest = .32 + .03 * sin(uTime * 1.25);
      float k = ignite * .45 + rest;
      float core = exp(-r * r * mix(42., 28., uSoft)) * .95 + exp(-r * r * 6.) * mix(.18, .37, uSoft);
      // Subtle hairline sheen strictly reinforcing the 8 crystalline points without blurring them.
      float cross = (exp(-abs(p.y) * 90.) * exp(-abs(p.x) * 3.2) + exp(-abs(p.x) * 90.) * exp(-abs(p.y) * 2.8)) * .48;
      float diag = (exp(-abs(p.x - p.y) * 85.) + exp(-abs(p.x + p.y) * 85.)) * exp(-r * 3.8) * .36;
      vec3 pearl = mix(vec3(1., .97, .98), vec3(1., .90, .84), uSoft);
      vec3 color = mix(uTint, pearl, .45) * (core + cross + diag);
      if (uFrontDesign > .5) {
        // A luminous core under the filigree keeps the star warm between its rays.
        float filled = 1.90 * exp(-r * r * 11.) + .42 * exp(-r * r * 3.8);
        color = vec3(1., .80, .73) * (filled + (cross + diag) * .85);
      }
      float light = max(color.r, max(color.g, color.b));
      gl_FragColor = vec4(color / max(light, .001), clamp(light * k * uAlpha, 0., 1.) * (1. - smoothstep(1.3, 2.0, r)));
    }`)}var w0=new F(1,1,1),eE=new F(1,.82,.77),yc=2300,N2=3850,k2=yc+N2+450,nE={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},S0=16.62,A0=Math.tan(Math.PI*35/360),U2=.002,iE=1.57,T0=.8,{clamp:Mi,damp:ho,euclideanModulo:sE,lerp:Rn,smoothstep:Be}=no,Xd=class{constructor(t,n,i={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.phone=!!i.phone;let s=l0[i.materialPreset]??l0[t2];if(this.renderer=new bd({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new es,this.environment=p2(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new yn(35,1,.1,75),this.field=new Ud(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.flight={uWeights:this.field.uniforms.uWeights,uFlightTime:this.field.uniforms.uTime,uFlightWidth:{value:1},uFlightScale:{value:1}},this.fir=new Dd(this.phone,this.field.uniforms,this.flight,i.still,o=>this.prepare(o)),this.targetWeights=new F(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new hn,this.world.add(this.display),this.air=m2(),this.world.add(this.air),this.wakes=b2(),this.stars=Array.from({length:5},()=>y0("star",350)),this.topper=y0("heart",void 0,this.flight),this.swirl=S2(),this.streaks=A2(this.flight),this.burst=T2(),this.galaxy=E2(),this.ribbons=R2(),this.ribbons.material.depthTest=!0,this.track=new Wd(this.phone,this.flight),this.ornaments=new Fd(s,this.phone),this.boughs=M2(this.flight),this.motifs=C2(this.flight,this.phone),this.streams=Hd(),this.rings=_2(),this.firework=w2(),this.flies=L2(),this.glow=D2(),this.mirror=I2(),this.flare=F2(),this.gifts=Ns.map((o,a)=>new Od(s,this.phone,o,a)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new ct,this.orbitGoal=new ct,this.cameraDistance=S0,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=i.fixedCount||(this.phone?24e3:14e4),this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new F,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),i.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.prepare(this.world,[this.field.simulation,this.field.glowScene,this.field.spread,this.field.composite]).finally(()=>{this.previous=performance.now(),this.renderer.setAnimationLoop(o=>this.frame(o))})}async prepare(t,n=[]){if(!this.settings.still)try{let i=[t,...n.filter(Boolean)].map(s=>{let r=[];s.traverse(a=>{a.visible||(r.push(a),a.visible=!0)});let o=this.renderer.compileAsync(s,this.camera,s===t||!s.isScene?this.world:s);for(let a of r)a.visible=!1;return o});await Promise.all(i)}catch(i){console.warn("Shader warm-up skipped.",i)}}setTopper(t,n){this.topper.geometry.dispose(),this.topper.geometry=v0(t,n),this.topper.material.uniforms.bold.value=t==="heart"||t==="snowflake"?1:0,this.topperKind=t}setColors(t,n=!1){for(let[r,o]of[this.low,this.high].entries()){let a=Number.parseInt(t[r].slice(1),16);o.set((a>>16)/255,(a>>8&255)/255,(a&255)/255)}let i=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,s=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(let r of this.gifts)r.setPalette(i,s,this.high);n&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(nE[t])}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(let n of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(i=>i.longLight.material.uniforms)])n.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height;let t=this.phone?iE:1;this.camera.zoom=this.frontDesign||this.phone?Math.min(1,this.camera.aspect*1.9/(16/9)*t):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign||this.phone?S0:S0*Math.max(1,.8/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,n){if(this.state==="cloud"){this.spinVelocity=Mi(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=Mi(this.orbitGoal.y+n*4.6,-.23,.35)}scaleBy(t){this.setScale(this.scaleTarget*t)}setScale(t){this.scaleTarget=Kx(t)}zoomBy(t){this.zoom=Mi(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(n=>({button:n,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,n){let i;for(let s of this.orbs)s.active&&Math.hypot(t-s.x,n-s.y)<=s.radius+11&&(!i||s.depth<i.depth)&&(i=s);return i?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(t=!0){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();let n=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height))),i=Math.max(.48,Math.round(n*this.dprScale*100)/100),s=this.weights&&this.targetWeights&&this.weights.distanceTo(this.targetWeights)>.01,r=this.renderer.getDrawingBufferSize(this.bufferSize??=new ct),o=r.x===Math.floor(this.width*(this.dpr??i))&&r.y===Math.floor(this.height*(this.dpr??i));if(!(!t&&o&&(s||Math.abs(i-this.dpr)<.08))){this.dpr=i,this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.resizeGlow(),this.air.material.uniforms.uDpr.value=this.dpr;for(let a of[...this.stars,this.topper])a.material.uniforms.dpr.value=this.dpr;for(let a of this.fx)a.material.uniforms.uDpr.value=this.dpr}}setLowPower(t){this.lowPower=t,t&&(this.count=Math.min(this.count,15e3),this.dprScale>T0&&(this.dprScale=T0,this.resize(!0)))}resizeGlow(){this.field.resize(this.width,this.height,this.dpr,this.bloomScale)}adapt(t,n){if(this.settings.fixedCount||t<=0||!this.fir.children.length||(this.canopyAt??=n,n-this.canopyAt<1200)||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||n-(this.lastQuality??this.started)<275))return;this.lastQuality=n,this.intervals.sort((a,l)=>a-l);let i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;let s=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?o2:3e5,this.phone?14e4:1/0);i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=n+950):i<17.65&&n>(this.slowUntil||0)&&(this.count=Math.min(this.lowPower?4e4:o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(this.lowPower?T0:1,this.dprScale+.028)),r!==this.bloomScale&&this.resizeGlow(),s!==this.dprScale&&this.resize(!1)}frame(t){if(document.hidden&&!this.settings.still)return;let n=t-this.previous,i=Mi(n/1e3,0,.05);this.previous=t;let s=this.photoViewer?.flying;this.holdParticles=s&&(this.holdParticles||t<this.slowUntil||n>33),(this.paused||this.holdParticles)&&(this.started+=n);let r=this.reduced?12:(t-this.started)/1e3,o=this.showStart===void 0?1/0:t-this.showStart,a=this.reduced?2:Mi((o-yc)/N2*1.1,-.07,2);s||this.adapt(n,t);let l=this.burstAt===void 0?0:Be(r-this.burstAt,0,4.2),c=this.showStart!==void 0,h=c?Rn(.95,1,l):1,f=c?Rn(Rn(-.32,.14,Mi(a,0,1)),0,l):0;this.orbit.x=ho(this.orbit.x,this.orbitGoal.x,9,i),this.orbit.y=ho(this.orbit.y,this.orbitGoal.y,9,i),this.sweep=ho(this.sweep??0,f,3,i),this.gestureScale=ho(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);let u=-.098,d=-3.43*this.gestureScale-u,p=this.frameDistance*h*this.zoom;this.cameraDistance=ho(this.cameraDistance,p,c?2.2:7,i);let v=Math.asin(Mi((d+.46)/this.cameraDistance,-.95,.95)),g=Math.asin(Mi(d/this.cameraDistance+.1,-.95,.95)),m=Math.max(v,g+this.orbit.y),x=Math.sin(m),_=Math.cos(m),M=this.orbit.x+this.sweep,T=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?d2(Math.sin(M),Math.cos(M)):f2)*this.gestureScale,C=Mi(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),y=A0/this.camera.zoom;this.clearance=T*_+d*x+(T*x-d*_)/(y*C),this.cameraDistance=Math.max(this.cameraDistance,this.clearance*Be(this.weights.x,.12,.97));let S=this.cameraDistance*_;this.camera.position.set(Math.sin(M)*S,u+x*this.cameraDistance,Math.cos(M)*S),this.camera.lookAt(0,u,0),this.camera.updateMatrixWorld();let N=this.reduced?1:1-Math.exp(-4.5*i);this.fir.children.length&&this.weights.lerp(this.targetWeights,N),this.turn=ho(this.turn,r*.068+this.pointer*.33,3.1,i);let R=this.field.uniforms;R.uBuild.value=a,R.uTime.value=r,R.uTurn.value=this.turn,R.uWide.value=Math.max(1,this.camera.aspect/1.6),this.flight.uFlightWidth.value=this.phone?.82:Math.min(1.5,R.uWide.value),this.flight.uFlightScale.value=this.gestureScale,R.uRim.value=this.phone?.45:1,R.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,r-this.waveAt),this.spinVelocity*=Math.exp(-i*1.1);let B=(.2+this.spinVelocity)*i;this.spin+=B,this.state!=="tree"&&!this.holdParticles?(this.giftTurn+=B,this.weights.x<.012&&(this.giftTurn=sE(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(M),this.carousel.cos=Math.cos(M),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*y*this.camera.aspect*(this.phone?.74:.76)),R.uLow.value.lerp(this.low,N),R.uHigh.value.lerp(this.high,N),this.air.material.uniforms.uTime.value=r,this.air.material.uniforms.uSnow.value=ho(this.air.material.uniforms.uSnow.value,this.snow,2,i);let z=Be(a,.12,1.19);this.fir.update(z,this.weights.y+this.weights.z),R.uCanopyBlend.value=z,this.updateStars(r,a),this.updateEffects(r,a,z),this.holdParticles||this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(r),this.photoViewer?.frame(t),this.onFrame?.(t,i,o)}updateStars(t,n){let i=n>-.046&&n<1.15,s=Be(n,-.045,.03)*(1-Be(n,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.uBuild.value=n,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=s;for(let[a,l]of this.stars.entries()){let c=Mi(n-a*.034,0,1),h=n*Math.PI*6.5+a*Math.PI*.4+.6,f=(2.9*(1-c)**.84+.07)*(1-Be(n,1.05,1.14)),u=Be(n,-.045,.034);l.visible=i,l.position.set(Rn((a-2)*.32,Math.cos(h)*f,u),Rn(-.8,-3.42+6.56*c,u),Math.sin(h)*f*u),l.scale.setScalar(.25+(1-c)*.075),l.rotation.set(l.position.z*-.017,this.orbit.x,t*.6+a*2.1);let d=l.material.uniforms;d.opacity.value=s,d.time.value=t,d.flare.value=.83,d.tint.value.set(1,.85-a*.053,.49+a*.065)}let r=Be(n,1.025,1.25);this.topper.visible=r>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;let o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(w0,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(eE,.78))}updateEffects(t,n,i){let s=this.weights.x,r=1-Be(0,.15,this.weights.y+this.weights.z),o=Be(n,1,1.3)*s,a=Mi(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(M0*a*Rn(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*Rn(.33,1,this.snow)));let l=this.swirl.material.uniforms;l.uTime.value=t,l.uAlpha.value=Be(n,.15,.9)*Rn(.22,1,this.snow),l.uFocus.value=this.cameraDistance;let c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=Be(n,1,1.3),c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&n>=1.07&&this.burstAt===void 0&&(this.burstAt=t);let h=this.burst.material.uniforms,f=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=f>=0&&f<4.5,h.uTime.value=f,h.uClock.value=t,h.uOrigin.value.set(0,3.5,0);let u=this.field.uniforms.uLow.value,d=this.field.uniforms.uHigh.value,p=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&n>-.07&&n<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(b0*a)),p.uBuild.value=n,p.uTime.value=t;let v=this.ribbons.material.uniforms;v.uBuild.value=n,v.uTime.value=t;let g=this.cameraDistance*A0*this.camera.aspect/(this.gestureScale*this.camera.zoom);v.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,g*.89/2.75):1,v.uFine.value=this.phone?.86:1;let m=this.phone?Rn(.43,.57,Be(this.count,24e3,105e3)):.74,x=Be(n,1.1,1.19);x>0&&(this.trackStart??=t);let _=this.reduced||this.settings.still?2.2:t-(this.trackStart??t);v.uAlpha.value=Be(n,.18,.92)*s*m*(1-x),this.ribbons.visible=v.uAlpha.value>.01,this.track.update(_,x*m),this.ornaments.update(t,this.carousel,this.weights,n,i);let M=this.boughs.material.uniforms;M.uTime.value=t,M.uSpin.value=this.turn,M.uAlpha.value=Be(n,1,1.3)*Rn(.15,.05,1-s),this.boughs.visible=M.uAlpha.value>.01;let A=this.motifs.material.uniforms;A.uTime.value=t,A.uTint.value.copy(d).lerp(w0,.32),A.uAlpha.value=Be(n,.38,1.18)*(this.phone?.9:1),this.motifs.visible=A.uAlpha.value>.01,this.streams.visible=!1;let T=this.flies.material.uniforms;T.uTime.value=t,T.uAlpha.value=o*.34,p.uLow.value.copy(u),p.uHigh.value.copy(d);let C=this.glow.material.uniforms;C.uAlpha.value=Be(n,.2,1.1)*r*(this.frontDesign?1.2:1),this.glow.visible=C.uAlpha.value>.001,C.uLow.value.copy(u),C.uHigh.value.copy(d),this.glow.quaternion.copy(this.camera.quaternion);let y=this.mirror.material.uniforms;y.uAlpha.value=o*(this.frontDesign?1.2:1),y.uLow.value.copy(u),y.uHigh.value.copy(d),this.mirror.visible=o>.01;let S=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible&&r>.001,S.uAge.value=f,S.uTime.value=t,S.uAlpha.value=r*(this.topperKind==="star"?.82:1),S.uSoft.value=this.topperKind==="star"?1:0,S.uTint.value.copy(d).lerp(w0,.3);for(let z of this.gifts)z.update(t,this.carousel,this.giftTurn,s,o,this.camera.position,this.gestureScale);let N=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(_0*(this.phone?.48:.72+.28*a))),N.uTime.value=t,N.uAlpha.value=Be(n,-.06,.57)*(.15+.85*s);let R=this.phone?0:Be(this.camera.aspect,1.1,2.36);N.uReach.value=2.65*R,N.uGain.value=Rn(this.phone?.05:.14,.42,R),N.uTint.value.copy(u).lerp(d,this.phone?.81:.68),N.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),N.uGift.value=this.gifts[0].grounded.value;let B=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&n>1.05&&s>.96&&B<1.85,this.firework.visible){let z=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:U,cos:G}=this.carousel,V=z*(this.phone?2.75:5.2);this.firework.position.set(V*G-5.3*U,1.6+z*.55,-5.3*G-V*U),this.firework.material.uniforms.uTime.value=B,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){let n=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(let u of this.orbs)u.active=!1,u.button.style.opacity=U2;this.orbsVisible=!1;return}this.orbsVisible=!0;let s=this.weights.y/Math.max(i,.001),r=this.height*this.camera.zoom/(2*A0),{spin:o,sin:a,cos:l,radiusX:c,radiusZ:h}=this.carousel,f=Math.min(1,4/Math.sqrt(n));for(let u=0;u<n;u++){let d=this.orbs[u],p=u*2.39996,[v,g]=zd((u+.53)/n),m=o+u*Math.PI*2/n+.38,x=Math.sin(m),_=Math.cos(m),M=x*c,A=_*h,T=(u%3-1)*.5+Math.sin(t*.7+p)*.13,C=Rn(A*l-M*a,1.5+Math.cos(p+t*.42)*.33,s),y=Rn(M*l+A*a,v*.91,s),S=Rn(T,g*.9+.13,s);this.photoPosition.set(y*i,S*i,C).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);let N=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);let R=Mi(r*.48*this.gestureScale/N*f,13,this.phone?46:76);d.x=(this.photoPosition.x*.5+.5)*this.width,d.y=(-this.photoPosition.y*.5+.5)*this.height,d.radius=R,d.depth=this.photoPosition.z,d.active=i>.62&&this.state!=="tree";let B=R/45*(.28+i*.72),z=Be(i,.14,.72)*Rn(.58+.42*Be(_,-1,.78),1,s),U=x*-25*(1-s);d.scale=B,d.tilt=U,d.opacity=z,d.button.style.transform=`translate3d(${d.x-45}px,${d.y-45}px,0) perspective(450px) rotateY(${U}deg) scale(${B})`,d.button.style.opacity=Math.max(U2,z).toFixed(3),d.button.style.zIndex=Math.round((1-d.depth)*1e4)}}};var rE="http://www.w3.org/2000/svg",z2=/[，。！？；、：,.!?;:—…]/u,pn=/\p{Script=Han}/u,oE=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),aE=new Intl.Segmenter("zh",{granularity:"word"}),gr=e=>Array.from(oE.segment(e),({segment:t})=>t),cs=document.createElement("canvas").getContext("2d"),za='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',C0=.3,_c=/^[，。、！？；：…）》」』】,.!?;:]+$/u,lE=/^[（《「『【]+$/u,G2=/\p{Script=Latin}/u,uo=document.createElement("canvas");uo.width=256;uo.height=256;var pr=uo.getContext("2d",{willReadFrequently:!0}),qd=new Map,B2=-1;function mr(e,t){if(!e||!e.trim()||!pr||t<=0)return null;let n=document.fonts?[...document.fonts].filter(x=>x.status==="loaded").length:0;n!==B2&&(qd.clear(),B2=n);let i=Math.round(t),s=`${e}@${i}`;if(qd.has(s))return qd.get(s);let r=Math.max(24,Math.ceil(i*.8)),o=Math.ceil(i*2.4+r*2),a=Math.ceil(i*2.8+r*2);uo.width<o&&(uo.width=o),uo.height<a&&(uo.height=a);let l=r,c=Math.ceil(r+i*1.55);pr.clearRect(0,0,o,a),pr.font=`${i}px ${za}`,pr.fillStyle="#fff",pr.textBaseline="alphabetic",pr.fillText(e,l,c);let h=pr.measureText(e).width,f=pr.getImageData(0,0,o,a).data,u=o,d=-1,p=a,v=-1;for(let x=0;x<a;x++){let _=x*o*4;for(let M=0;M<o;M++)f[_+M*4+3]>20&&(M<u&&(u=M),M>d&&(d=M),x<p&&(p=x),x>v&&(v=x))}let g=t/i,m=d>=u?{width:h*g,left:(u-l)*g,right:(d-l)*g,top:(p-c)*g,bottom:(v-c)*g,center:((p+v)*.5-c)*g,height:(v-p)*g}:null;return qd.set(s,m),m}var cE={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},hE={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function ni(e,t={},n){let i=document.createElementNS(rE,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n!==void 0&&(i.textContent=n),i}function uE(e){let t=[],n="";for(let{segment:i}of aE.segment(e))lE.test(i)?n+=i:_c.test(i)&&t.length?t[t.length-1]+=i:(t.push(n+i),n="");return n&&t.push(n),t}var dE=e=>e.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function E0(e,t,n,i,s,r=!1){cs.font=`${n}px ${za}`;let o=l=>{let c=Array.from(l),h=s?c.slice(0,-1).filter(f=>pn.test(f)).length*n*C0:0;return cs.measureText(l).width+i*c.length-h},a=[];for(let l of e.split(`
`)){let c="",h=f=>{for(let u of f){c&&o(c+u)>t&&u.trim()&&(a.push(c.trimEnd()),c="");for(let d of o(u)>t?gr(u):[u])c&&o(c+d)>t&&(a.push(c.trimEnd()),c=""),(c||d.trim())&&(c+=d)}};if(!s)h(l.match(/\s+|\S+/gu)??[]);else for(let f of dE(l))if(o(c+f)<=t)c+=f;else if(o(f)<=t)a.push(c.trimEnd()),c=f;else if(r)h(uE(f));else{c.trim()&&a.push(c.trimEnd());let u=V2(f,t,n,i,s,!0);a.push(...u.slice(0,-1)),c=u.at(-1)??""}a.push(c.trimEnd())}return a}function V2(e,t,n,i,s,r=!1){let o=E0(e,t,n,i,s,r),a=o.at(-1)??"",l=gr(a).length<=3||a.length<(o[0]?.length??0)*.4;if(o.length<2||!l)return o;let c=t*.45,h=t;for(let f=0;f<14;f++){let u=(c+h)/2;E0(e,u,n,i,s,r).length>o.length?c=u:h=u}return E0(e,h,n,i,s,r)}var fE=(e,t,n,i,s)=>e.split(`
`).flatMap(r=>V2(r,t,n,i,s));function pE(e,t){let n=gr(e.trimStart())[0];return n?(cs.font=`${t}px ${za}`,cs.measureText(n).actualBoundingBoxLeft):0}function mE(e,t){let n=!1;return gr(e).flatMap(i=>{let s=n?-t*C0:0;return n=pn.test(i),[s,...Array(i.length-1).fill(0)]}).join(" ")}function H2(e,t,n,i){e.textContent="";let s=gr(t).map((x,_,M)=>{let A=_>0?M[_-1]:"";return x===","&&pn.test(A)?"\uFF0C":x}),r=s.some(x=>G2.test(x)),o=r?mr("ear",n)??mr("ar",n)??mr("a",n):null,a=mr("\u67EF",i),l=r&&o?o.bottom:a?.bottom??-i*.03,c=[],h=0,f=(x,_)=>pn.test(x)?i:_>=0&&pn.test(s[_])&&_c.test(x)?x==="\uFF0C"?i*1.48:i*1.15:n,u=(x,_)=>{if(x<0||_>=s.length)return 0;let M=s[x],A=s[_];if(!M||!A||!M.trim()||!A.trim())return 0;let T=pn.test(M),C=pn.test(A),y=f(M,x-1),S=f(A,x),N=mr(M,y),R=mr(A,S);cs.font=`${n}px ${za}`;let B=cs.measureText(" ").width,z=N?N.right-N.width:0,U=R?R.left:0,G=B-z+U,V=!T&&!C?n*.23:n*.2;return Math.max(0,V-G)},d=null,p=()=>{d=null},v=-1,g=!1,m=n;for(let x=0;x<s.length;x++){let _=s[x],M=/^\s+$/u.test(_),A=pn.test(_),T=g&&_c.test(_);if(M){p();let C=x+1;for(;C<s.length&&/^\s+$/u.test(s[C]);)C++;let y=u(v,C),S={"font-size":n};y>.2&&(S.dx=y.toFixed(2)),h!==0&&(S.dy=(-h).toFixed(2),h=0),e.append(ni("tspan",S,_)),c.push(0),g=!1,m=n;continue}if(A||T){p();let C=T&&_==="\uFF0C"?i*1.48:T?i*1.15:i,y=mr(_,C),S=0;y&&(A&&y.height<i*.26?S=l-i*.3-y.center:S=l-y.bottom,S=Math.max(-i*.2,Math.min(i*.34,S)));let N=0;if(v>=0&&(g||_c.test(s[v]))){let z=mr(s[v],m);if(z&&y){let U=z.width-z.right,G=_c.test(s[v]);N=(T?i*.06:G?i*.24:i*.1)-U-y.left}else N=-i*(T?.24:C0)}else v>=0&&!/^\s+$/u.test(s[x-1])&&(N=i*.06);let R=S-h;h=S;let B={"font-size":C.toFixed(2),"letter-spacing":0};Math.abs(N)>.15&&(B.dx=N.toFixed(2)),Math.abs(R)>.15&&(B.dy=R.toFixed(2)),e.append(ni("tspan",B,_)),c.push(S),v=x,g=A,m=C;continue}if(!d){let C={"font-size":n};h!==0&&(C.dy=(-h).toFixed(2),h=0),d=ni("tspan",C,""),e.append(d)}d.textContent+=_,c.push(0),v=x,g=!1,m=n}return{glyphs:s,shifts:c}}function W2(e,t,n){e.replaceChildren();let i=(t??"").trim();if(!i)return;let s=pn.test(i)&&G2.test(i),r=pn.test(i)&&!s,o=r?28:30,a=ni("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),l=ni("text",{x:0,y:0,"font-family":za,"font-size":o,class:"ink-caption-text","xml:space":"preserve"});a.append(l),e.append(a);let c=r?o:Math.round(o*.94);H2(l,i,o,c);let h=l.getBBox(),f=Math.max(4,Math.ceil(o*.16)),u=Math.max(4,Math.ceil(o*.14)),d=Math.max(10,h.width+f*2),p=Math.max(10,h.height+u*2);a.setAttribute("viewBox",`${(h.x-f).toFixed(1)} ${(h.y-u).toFixed(1)} ${d.toFixed(1)} ${p.toFixed(1)}`);let v=n?Math.min(1,n/d):1;a.setAttribute("width",(d*v).toFixed(1)),a.setAttribute("height",(p*v).toFixed(1))}function gE(e,t){let n=t?.[e];if(n)return n.map(r=>r.map(([o,a],l)=>`${l?"L":"M"}${(o/1024).toFixed(3)} ${((900-a)/1024).toFixed(3)}`).join(" "));let i=e.normalize("NFD")[0],s=hE[i]||cE[i?.toLowerCase()];return s?s.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}var O2=e=>z2.test(e)?255:pn.test(e)?155:/^\s+$/u.test(e)?32:71,xE=0,Yd=class{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++xE,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,n){this.content=t,this.medians=n,this.accessible.textContent=t.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(t=!1){let n=this.viewport.clientWidth-3;if(!this.content||n<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&n===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=n,this.lines=[],this.container.replaceChildren(),this.current=null;let i=ni("svg",{width:n,"aria-hidden":"true"}),s=ni("defs");i.append(s);let r=ni("g");i.append(r),this.container.append(i);let o=(h,f,u)=>{let d=f==="title",p=pn.test(h)&&/\p{Script=Latin}/u.test(h),v=pn.test(h)&&!p,g=za,m=0,x=Math.min(v?39:40,n*(v?.105:.14))+(f==="from"?2:0);if(d){cs.font=`66px ${g}`;let C=cs.measureText(h);x=66*Math.min(1,(n-22)/(Math.max(C.width,C.actualBoundingBoxRight)+66*m*h.length))}x*=u;let _=d?x*m:v?x*.02:0,M=Math.round(x*(d?1.24:v?1.32:1.25)),A=Math.min(39,n*.105)*u;if(f==="to"&&p){cs.font=`${x}px ${g}`;let T=cs.measureText(h.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,C=gr(h).filter(S=>pn.test(S)).length,y=T+C*A*.92+x*.6;if(y>n-16){let S=Math.max(.68,(n-16)/y);x*=S,A*=S}}return{title:d,family:g,size:x,height:M,spacing:_,chinese:v,mixed:p,hanSize:A,lines:d||f==="to"&&p?[h]:fE(h,n-16,x,_,v)}},a=1;for(;a>.5;a*=.94){let h=8;for(let{text:f,role:u}of this.content){if(!f)continue;let{title:d,height:p,lines:v}=o(f,u,a);u==="from"&&(h+=11*a);for(let g of v)h+=g?p:p*.65;d&&(h+=7*a),u==="to"&&(h+=6*a)}if(h<=this.viewportHeight)break}let l=0,c=0;for(let{text:h,role:f}of this.content){if(!h)continue;let{title:u,family:d,size:p,height:v,spacing:g,chinese:m,mixed:x,hanSize:_,lines:M}=o(h,f,a);f==="from"&&(l+=11*a);for(let A of M){if(!A){l+=v*.65,c+=225;continue}let T=`ink-${this.id}-${this.lines.length}`,C=ni("mask",{id:T,x:0,y:l-5,width:n,height:v+15,maskUnits:"userSpaceOnUse"}),y=ni("rect",{x:0,y:l-5,width:0,height:v+15,fill:"white"}),S=ni("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});C.append(y,S),s.append(C);let N=l+p*.9,R=f==="to"||x,B=ni("text",{x:8+pE(A,x&&pn.test(gr(A)[0])?_:p),y:N,"font-family":d,"font-size":p,"letter-spacing":g,class:`ink-${f}`,mask:`url(#${T})`,"xml:space":"preserve"},A),z;R?{shifts:z}=H2(B,A,p,x?_:p):m&&B.setAttribute("dx",mE(A,p)),r.append(B);let U=[],G=0,V=gr(A);for(let D=0;D<V.length;D++){let $=V[D],Z=B.getNumberOfChars(),at=B.getStartPositionOfChar(Math.min(G,Z-1))?.x??8,lt=B.getEndPositionOfChar(Math.min(G+$.length-1,Z-1))?.x??at+p*.55,it=x&&pn.test($)?_:p;U.push({glyph:$,offset:G,start:at,end:lt,size:it,shift:z?z[D]??0:0,from:c,duration:O2($)}),c+=O2($),G+=$.length}this.lines.push({label:B,completed:y,animated:S,letters:U,y:l,size:p,baseline:N,height:v,end:c,visible:-1,mask:T}),l+=v,c+=140}u&&(l+=7*a),f==="to"&&(l+=6*a)}i.setAttribute("height",Math.max(18,l+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,n){if(t.animated.replaceChildren(),this.current=n,this.paths=[],this.length=0,!n.glyph.trim())return;let i=pn.test(n.glyph),s=Math.max(3,n.end-n.start),r=n.size??t.size,o=n.start-(i?0:r*.1),a=s+(i?0:r*.24),l=t.baseline+(n.shift??0)-r*(i?.88:.74),c=r*(i?1:.8);this.strokeBox={x:o,top:l,width:a,height:c};let h=gE(n.glyph,this.medians);z2.test(n.glyph)&&(h=["M.27 .71Q.68 .68 .64 .94"]);for(let f of h){let u=ni("path",{d:f,transform:`translate(${o} ${l}) scale(${a} ${c})`,"stroke-width":i?.22:.31,visibility:"hidden"});t.animated.append(u);let d=Math.max(.01,u.getTotalLength());u.setAttribute("stroke-dasharray",`${d} ${d+.02}`),this.paths.push({path:u,length:d}),this.length+=d}}setElapsed(t){this.elapsed=t;let n;for(let d of this.lines){if(t>=d.end){d.visible!==d.letters.length&&(d.completed.setAttribute("width",this.width),d.animated.replaceChildren(),d.visible=d.letters.length,d.label.removeAttribute("mask"),d.label.removeAttribute("visibility"));continue}let p=d.letters.findIndex(x=>t<x.from+x.duration),v=d.letters[p];if(!v)continue;let g=t>=v.from?p:-1,m=g>=0||p>0;(m!==d.label.hasAttribute("mask")||!m&&!d.label.hasAttribute("visibility"))&&(m?(d.label.setAttribute("mask",`url(#${d.mask})`),d.label.removeAttribute("visibility")):(d.label.removeAttribute("mask"),d.label.setAttribute("visibility","hidden"))),g!==d.visible&&(d.completed.setAttribute("width",g>0?v.start+d.size*.035:0),d.animated.replaceChildren(),d.visible=g),g>=0&&!n&&(n={line:d,letter:v})}if(!n)return;let{line:i,letter:s}=n;this.current!==s&&this.prepareGlyph(i,s);let r=this.length*Math.min(1,(t-s.from)/s.duration*1.08),o;for(let{path:d,length:p}of this.paths)d.setAttribute("visibility",r>.001?"visible":"hidden"),d.setAttribute("stroke-dashoffset",Math.max(0,p-r)),r>0&&(o={path:d,distance:Math.min(p,r)}),r-=p;if(!o)return;let a=o.path.getPointAtLength(o.distance),{x:l,top:c,width:h,height:f}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:l+a.x*h,y:c+a.y*f};let u=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));u>this.scrollTop&&(this.scrollTop=u,this.viewport.scrollTop=u),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}};function X2(e){try{let t=e?.renderer.getContext(),n=t?.getExtension("WEBGL_debug_renderer_info");return t?.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)||"unavailable"}catch{return"unavailable"}}function q2(){return{since:performance.now(),captured:0,busy:0,polled:0,frames:0,stale:0,hands:0,handFrames:0,ms:0,latency:0,poses:new Map,events:new Set,scores:null,span:null}}function Y2(e,t){let n,i,s,r;new URLSearchParams(location.search).get("debug")==="1"&&(n=document.createElement("div"),n.id="gesture-debug",n.textContent=`Camera off \xB7 secure ${window.isSecureContext} \xB7 getUserMedia ${!!navigator.mediaDevices?.getUserMedia}
${navigator.userAgent}`,e.append(n));function o(a){let{scene:l,mode:c}=t(),{video:h,backend:f,pending:u,recovery:d}=r,p=s,v=Math.max(.001,(performance.now()-p.since)/1e3),g=C=>+(C/v).toFixed(1),[m,x]=[...p.poses].sort((C,y)=>y[1].count-C[1].count)[0]||["\u2013",{count:0,score:0}],_={state:a,backend:f,recovery:d,pending:u,mode:c,scene:l?.state||"unavailable",weights:l?.weights.toArray().map(C=>+C.toFixed(2)),captureFps:g(p.captured),fps:g(p.frames),busy:p.busy,polled:p.polled,stale:p.stale,inferMs:Math.round(p.ms/(p.frames||1)),latencyMs:Math.round(p.latency/(p.frames||1)),hands:p.hands,handFrames:p.handFrames,frames:p.frames,top:m,topCount:x.count,score:+(x.score/(x.count||1)).toFixed(2),events:[...p.events],scores:p.scores,pinchSpan:p.span,scale:l?+l.scaleTarget.toFixed(2):null},M=window.everlightGestureStats;M.last=_;let A=M.environment;A.renderer==="unavailable"&&(A.renderer=X2(l));let T=[`${a} \xB7 ${f} \xB7 SIMD ${A.simd}${d?" \xB7 retry "+d:""}`,`video ${h.videoWidth}\xD7${h.videoHeight} t=${h.currentTime.toFixed(1)} ready=${h.readyState} ${h.paused?"paused":""}`,`capture ${_.captureFps} fps (poll ${_.polled}, busy ${_.busy}) \xB7 infer ${_.fps} fps ${u?"pending":""}`,`infer ${_.inferMs} ms \xB7 latency ${_.latencyMs} ms \xB7 stale ${_.stale}`,`hands ${p.hands} \xB7 seen ${p.handFrames}/${p.frames} \xB7 ${m} \xD7${_.topCount} score ${_.score}`,`scores ${_.scores?Object.entries(_.scores).map(([C,y])=>`${C} ${y.toFixed(2)}`).join(" \xB7 "):"\u2013"}`,`pinch gap ${_.pinchSpan??"\u2013"} \xB7 scale ${_.scale??"\u2013"}`,`events [${_.events.join(" ")}] \xB7 ${c} \xB7 scene ${_.scene} [${_.weights||""}]`,`WebGL ${A.renderer}`,`UA ${A.userAgent}`];n&&(n.textContent=T.join(`
`)),window.everlightLog?.("gestures: "+T.join(" | ")),s=q2()}return{enabled:!!n,start(a,l){!n&&!window.everlightLog||(r=a,s=q2(),window.everlightGestureStats={environment:{simd:l,renderer:X2(t().scene),userAgent:navigator.userAgent}},a.onCapture=(c,h)=>{s.captured++,c&&s.busy++,h||s.polled++},a.onStats=({hands:c,ms:h,latency:f,stale:u})=>{s.frames++,s.ms+=h,s.latency+=f,u&&s.stale++,s.hands=c.length,c.length&&s.handFrames++;let d=c.length===1&&Ep(c[0]);c.length===1&&(s.scores=Tp(c[0]),s.span=+dh(c[0]).toFixed(2));let p=d?.pose??(c.length===2?"two-hands":c.length?"none":"no-hand"),v=s.poses.get(p)||{count:0,score:0};v.count++,v.score+=d?.score??0,s.poses.set(p,v)},o("starting"),i=setInterval(()=>o(e.dataset.camera),1e3))},event(a){s?.events.add(a)},stop(a){clearInterval(i),r&&o(a),r=s=void 0}}}var Ga={title:{zh:"\u624B\u52BF\u8BF4\u660E",en:"Gesture guide"},buttonLabel:{zh:"\u624B\u52BF\u8BF4\u660E",en:"Gesture guide"},closeLabel:{zh:"\u5173\u95ED",en:"Close"},hint:{en:"Turn on the camera with the hand button below the tree. Hold each pose still for about 0.3 seconds.",zh:"\u70B9\u6811\u4E0B\u7684\u624B\u5F62\u6309\u94AE\u5F00\u542F\u6444\u50CF\u5934\u3002\u6446\u597D\u624B\u52BF\uFF0C\u505C\u7559\u7EA6 0.3 \u79D2\u3002"},gestures:[{id:1,frames:["gesture-1-a.svg","gesture-1-b.svg"],title:{zh:"\u70B8\u5F00",en:"Burst"},desc:{zh:"\u5F20\u5F00\u624B\u638C\uFF0C\u5723\u8BDE\u6811\u6563\u5F00\u3002\u9009\u4E2D\u7167\u7247\u65F6\uFF0C\u5F20\u638C\u6253\u5F00\u7167\u7247\u3002",en:"Hold an open palm to scatter the tree or open a highlighted photo."}},{id:2,frames:["gesture-2-a.svg","gesture-2-b.svg"],title:{zh:"\u5408\u62E2\u6210\u6811",en:"Gather"},desc:{zh:"\u63E1\u62F3\u805A\u62E2\u6210\u6811\u3002\u67E5\u770B\u5927\u56FE\u65F6\uFF0C\u53EA\u6709\u63E1\u62F3\u751F\u6548\uFF0C\u7528\u6765\u5173\u95ED\u7167\u7247\u3002",en:"Make a fist to gather the tree. In an open photo, only a fist works and closes it."}},{id:3,frames:["gesture-3-a.svg","gesture-3-b.svg"],title:{zh:"\u7231\u5FC3",en:"Heart"},desc:{zh:"\u4F38\u51FA\u98DF\u6307\u548C\u4E2D\u6307\uFF0C\u6BD4 V \u53D8\u6210\u7231\u5FC3\u3002",en:"Hold up two fingers in a V to form a heart."}},{id:4,frames:["gesture-4-a.svg","gesture-4-b.svg"],title:{zh:"\u9009\u4E2D\u7167\u7247",en:"Pick a photo"},desc:{zh:"\u6563\u5F00\u540E\u4F38\u51FA\u98DF\u6307\uFF0C\u5149\u6807\u4ECE\u5C4F\u5E55\u4E2D\u592E\u5F00\u59CB\u3002\u79FB\u5230\u7167\u7247\u4E0A\uFF0C\u7B49\u5B83\u9AD8\u4EAE\u540E\u5F20\u638C\u6253\u5F00\u3002",en:"After a burst, raise one finger. Move the cursor from the centre to a photo. When it lights up, open your palm."}},{id:5,frames:["gesture-5-a.svg","gesture-5-b.svg"],title:{zh:"\u65CB\u8F6C",en:"Rotate"},desc:{zh:"\u5355\u624B\u79FB\u52A8\u53EF\u65CB\u8F6C\u548C\u4FEF\u4EF0\u3002\u6563\u5F00\u540E\u5DE6\u53F3\u79FB\u52A8\u8F6C\u52A8\u76F8\u518C\uFF0C\u4F38\u98DF\u6307\u65F6\u53EA\u9009\u7167\u7247\u3002",en:"Move one hand to turn or tilt. After a burst, move sideways to spin the carousel. Pointing selects instead."}},{id:6,frames:["gesture-6-a.svg","gesture-6-b.svg"],title:{zh:"\u653E\u5927\u3001\u7F29\u5C0F",en:"Zoom"},desc:{zh:"\u7535\u8111\u4E0A\u53CC\u624B\u62C9\u5F00\u653E\u5927\uFF0C\u9760\u62E2\u7F29\u5C0F\u3002",en:"On a computer, move both hands apart to enlarge, together to shrink."}},{id:7,frames:["gesture-7-a.svg","gesture-7-b.svg"],title:{zh:"\u634F\u5408\u7F29\u653E",en:"Pinch to zoom"},desc:{zh:"\u624B\u673A\u4E0A\u4F38\u51FA\u62C7\u6307\u548C\u98DF\u6307\uFF0C\u5176\u4F59\u6536\u8D77\u3002\u5F20\u5F00\u653E\u5927\uFF0C\u634F\u5408\u7F29\u5C0F\u3002",en:"On a phone, hold out thumb and index finger, others curled. Spread to enlarge, close to shrink."}},{id:8,frames:["gesture-8-a.svg","gesture-8-b.svg"],title:{zh:"\u4E09\u6307\uFF1A\u663E\u793A\u8D3A\u5361",en:"Three fingers: show card"},desc:{zh:"\u4F38\u51FA\u98DF\u6307\u3001\u4E2D\u6307\u548C\u65E0\u540D\u6307\uFF0C\u8D3A\u5361\u9010\u5B57\u51FA\u73B0\u3002\u6536\u8D77\u624B\u6307\uFF0C\u8D3A\u5361\u6DE1\u51FA\u3002",en:"Hold up index, middle and ring fingers to write out the card. Curl them to fade it away."}}],unavailable:{en:"Camera unavailable here. Open the link in Safari or Chrome, or use touch controls.",zh:"\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4F7F\u7528\u6444\u50CF\u5934\uFF0C\u8BF7\u7528 Safari \u6216 Chrome \u6253\u5F00\u94FE\u63A5\uFF0C\u4E5F\u53EF\u7EE7\u7EED\u89E6\u6478\u64CD\u4F5C\u3002"},file:{en:"For camera gestures, open the extracted gift with Everlight.app or Everlight.exe.",zh:"\u8981\u4F7F\u7528\u6444\u50CF\u5934\u624B\u52BF\uFF0C\u8BF7\u5148\u5B8C\u6574\u89E3\u538B\uFF0C\u518D\u6253\u5F00 Everlight.app \u6216 Everlight.exe\u3002"}};var yE={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',mute:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12 0 5 6m0-6-5 6"/>'};function Ln(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${yE[e]}</svg>`}var $2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="60" cy="56" r="26" stroke="#EAD09E" stroke-width="1.0" stroke-dasharray="2 4" opacity="0.40"/>
  <circle cx="60" cy="56" r="18" stroke="#EAD09E" stroke-width="0.9" opacity="0.22"/>
  <g transform="translate(0.0 2.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M47 93 L47 82 C41 79 39 72 39 63 L39 54 C39 49 44 47 47 50"/>
    <path d="M73 93 L73 82 C79 78 81 71 81 62 L81 53 C81 48 76 46 73 49"/>
    <!-- 4 curled knuckles (index, middle, ring, pinky) -->
    <path d="M46 53 C46 44 54 43 54 53 L54 61 C54 65 46 65 46 61 Z"/>
    <path d="M54 50 C54 41 63 40 63 50 L63 60 C63 64 54 64 54 60 Z"/>
    <path d="M63 51 C63 43 71 42 71 51 L71 60 C71 64 63 64 63 60 Z"/>
    <path d="M71 55 C71 48 79 48 79 55 L79 62 C79 66 71 66 71 62 Z"/>
    <!-- thumb resting cleanly across lower fingers -->
    <path d="M42 70 C47 64 59 63 65 68 C67 70 66 74 62 74 C56 74 49 74 45 77"/>
    <!-- subtle palm contour -->
    <path d="M50 84 C56 86 64 86 70 84" stroke-width="1.15" opacity="0.45"/>
  </g>
  <path d="M60.0 26.0 L60.7 28.3 L63.0 29.0 L60.7 29.7 L60.0 32.0 L59.3 29.7 L57.0 29.0 L59.3 28.3 Z" fill="#FFF2D6" stroke="none" opacity="0.55"/>
</svg>
`;var Z2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#EAD09E" stroke-width="1.1" opacity="0.55">
    <path d="M60 22 L60 16"/>
    <path d="M40 27 L35 21"/>
    <path d="M80 27 L85 21"/>
    <path d="M24 44 L17 41"/>
    <path d="M96 44 L103 41"/>
    <path d="M21 63 L14 65"/>
    <path d="M99 63 L106 65"/>
  </g>
  <circle cx="60" cy="56" r="40" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="2 5" opacity="0.28"/>
  <g transform="translate(0.0 3.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <path d="M27.0 23.0 L28.0 26.0 L31.0 27.0 L28.0 28.0 L27.0 31.0 L26.0 28.0 L23.0 27.0 L26.0 26.0 Z" fill="#FFF2D6" stroke="none" opacity="0.90"/>
  <path d="M94.0 24.5 L94.8 27.2 L97.5 28.0 L94.8 28.8 L94.0 31.5 L93.2 28.8 L90.5 28.0 L93.2 27.2 Z" fill="#FFF2D6" stroke="none" opacity="0.85"/>
  <path d="M60.0 4.5 L60.8 7.2 L63.5 8.0 L60.8 8.8 L60.0 11.5 L59.2 8.8 L56.5 8.0 L59.2 7.2 Z" fill="#FFF2D6" stroke="none" opacity="0.88"/>
  <circle cx="18.0" cy="52.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.65"/>
  <circle cx="102.0" cy="54.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.65"/>
  <circle cx="46.0" cy="17.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="75.0" cy="16.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`;var j2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g stroke="#EAD09E" stroke-width="1.1" opacity="0.55">
    <path d="M22 25 L31 33"/><path d="M27 33 L31 33 L31 29"/>
    <path d="M98 25 L89 33"/><path d="M93 33 L89 33 L89 29"/>
    <path d="M60 9 L60 19"/><path d="M57 16 L60 19 L63 16"/>
    <path d="M16 58 L25 58"/><path d="M22 55 L25 58 L22 61"/>
    <path d="M104 58 L95 58"/><path d="M98 55 L95 58 L98 61"/>
  </g>
  <g transform="translate(0.0 4.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <circle cx="22.0" cy="25.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.70"/>
  <circle cx="98.0" cy="25.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.70"/>
  <circle cx="60.0" cy="9.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.70"/>
  <circle cx="16.0" cy="58.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="104.0" cy="58.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`;var Q2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="60" cy="59" r="24" stroke="#EAD09E" stroke-width="1.15" opacity="0.55"/>
  <circle cx="60" cy="59" r="30" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="1.5 4.5" opacity="0.32"/>
  <g transform="translate(0.0 2.0) scale(1.000)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M47 93 L47 82 C41 79 39 72 39 63 L39 54 C39 49 44 47 47 50"/>
    <path d="M73 93 L73 82 C79 78 81 71 81 62 L81 53 C81 48 76 46 73 49"/>
    <!-- 4 curled knuckles (index, middle, ring, pinky) -->
    <path d="M46 53 C46 44 54 43 54 53 L54 61 C54 65 46 65 46 61 Z"/>
    <path d="M54 50 C54 41 63 40 63 50 L63 60 C63 64 54 64 54 60 Z"/>
    <path d="M63 51 C63 43 71 42 71 51 L71 60 C71 64 63 64 63 60 Z"/>
    <path d="M71 55 C71 48 79 48 79 55 L79 62 C79 66 71 66 71 62 Z"/>
    <!-- thumb resting cleanly across lower fingers -->
    <path d="M42 70 C47 64 59 63 65 68 C67 70 66 74 62 74 C56 74 49 74 45 77"/>
    <!-- subtle palm contour -->
    <path d="M50 84 C56 86 64 86 70 84" stroke-width="1.15" opacity="0.45"/>
  </g>
  <path d="M60.0 17.4 L61.1 20.9 L64.6 22.0 L61.1 23.1 L60.0 26.6 L58.9 23.1 L55.4 22.0 L58.9 20.9 Z" fill="#FFF2D6" stroke="none" opacity="0.95"/>
  <circle cx="42.0" cy="34.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.65"/>
  <circle cx="79.0" cy="36.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`;var J2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(52.0 20.0) scale(0.680)"><path d="M0 9 C-2 6 -12 0 -12 -6.5 C-12 -11 -8 -13.5 -4.5 -12.5 C-2 -11.8 -0.6 -9.8 0 -8.3 C0.6 -9.8 2 -11.8 4.5 -12.5 C8 -13.5 12 -11 12 -6.5 C12 0 2 6 0 9 Z" stroke="#EAD09E" stroke-width="1.15" stroke-dasharray="2.5 3" opacity="0.45"/></g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & lower palm -->
    <path d="M49 95 L49 82 C44 79 42 73 43 65 L45 58"/>
    <path d="M71 95 L71 82 C75 78 76 72 76 66"/>
    <!-- index finger angled left-up -->
    <path d="M45 64 L36 39 C34 33 41 31 43 37 L53 60"/>
    <!-- middle finger angled right-up -->
    <path d="M53 60 L60 33 C62 27 69 29 67 35 L60 62"/>
    <!-- curled ring & pinky fingers -->
    <path d="M60 62 C61 56 68 56 68 62 L67 69 C67 73 60 73 60 69 Z"/>
    <path d="M68 64 C69 59 76 59 76 64 L75 71 C75 75 68 75 68 71 Z"/>
    <!-- thumb crossing gracefully over folded knuckles -->
    <path d="M45 71 C49 65 58 64 62 67 C64 69 62 73 58 73 C53 73 49 74 46 77"/>
  </g>
  <circle cx="52.0" cy="21.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.55"/>
</svg>
`;var K2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="52" cy="19" r="14" stroke="#EAD09E" stroke-width="0.85" stroke-dasharray="1.5 4" opacity="0.35"/>
  <g transform="translate(52.0 19.0) scale(0.920)"><path d="M0 9 C-2 6 -12 0 -12 -6.5 C-12 -11 -8 -13.5 -4.5 -12.5 C-2 -11.8 -0.6 -9.8 0 -8.3 C0.6 -9.8 2 -11.8 4.5 -12.5 C8 -13.5 12 -11 12 -6.5 C12 0 2 6 0 9 Z" stroke="#EAD09E" stroke-width="1.55" opacity="0.98"/></g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & lower palm -->
    <path d="M49 95 L49 82 C44 79 42 73 43 65 L45 58"/>
    <path d="M71 95 L71 82 C75 78 76 72 76 66"/>
    <!-- index finger angled left-up -->
    <path d="M45 64 L36 39 C34 33 41 31 43 37 L53 60"/>
    <!-- middle finger angled right-up -->
    <path d="M53 60 L60 33 C62 27 69 29 67 35 L60 62"/>
    <!-- curled ring & pinky fingers -->
    <path d="M60 62 C61 56 68 56 68 62 L67 69 C67 73 60 73 60 69 Z"/>
    <path d="M68 64 C69 59 76 59 76 64 L75 71 C75 75 68 75 68 71 Z"/>
    <!-- thumb crossing gracefully over folded knuckles -->
    <path d="M45 71 C49 65 58 64 62 67 C64 69 62 73 58 73 C53 73 49 74 46 77"/>
  </g>
  <path d="M34.0 9.7 L34.8 12.2 L37.3 13.0 L34.8 13.8 L34.0 16.3 L33.2 13.8 L30.7 13.0 L33.2 12.2 Z" fill="#FFF2D6" stroke="none" opacity="0.85"/>
  <path d="M72.0 12.0 L72.7 14.3 L75.0 15.0 L72.7 15.7 L72.0 18.0 L71.3 15.7 L69.0 15.0 L71.3 14.3 Z" fill="#FFF2D6" stroke="none" opacity="0.80"/>
  <circle cx="65.0" cy="9.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`;var t_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(80 24) rotate(6)" stroke="#EAD09E" stroke-width="1.2" opacity="0.52">
    <rect x="-15" y="-12" width="30" height="24" rx="3"/>
    <path d="M-9 6 L-3 -1 L2 4 L6 0 L10 6" stroke-width="1.0" opacity="0.65"/>
    <circle cx="-6" cy="-5" r="2" stroke-width="1.0" opacity="0.65"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M35 95 L35 84 C29 80 28 73 30 65 L35 55"/>
    <path d="M58 95 L58 84 C64 80 67 73 66 64"/>
    <!-- extended index finger pointing toward upper-right -->
    <path d="M40 58 L54 36 C57 31 63 35 60 40 L49 60"/>
    <!-- curled middle, ring, pinky -->
    <path d="M49 60 C52 55 58 56 57 62 L54 67 C52 71 46 69 48 64"/>
    <path d="M55 64 C58 59 64 61 62 66 L60 71 C58 75 52 73 54 68"/>
    <path d="M61 68 C63 64 68 66 66 71 L64 75 C62 78 58 77 59 72"/>
    <!-- thumb tucked gently across palm -->
    <path d="M32 69 C35 62 43 60 46 64 C47 67 44 70 40 71 C37 72 34 74 33 77"/>
  </g>
</svg>
`;var e_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(80 24) rotate(6)">
    <rect x="-19" y="-16" width="38" height="32" rx="5" stroke="#EAD09E" stroke-width="0.95" stroke-dasharray="2 3.5" opacity="0.48"/>
    <rect x="-15" y="-12" width="30" height="24" rx="3" stroke="#EAD09E" stroke-width="1.65" opacity="0.98"/>
    <path d="M-9 6 L-3 -1 L2 4 L6 0 L10 6" stroke="#EAD09E" stroke-width="1.15" opacity="0.80"/>
    <circle cx="-6" cy="-5" r="2" stroke="#EAD09E" stroke-width="1.15" opacity="0.80"/>
  </g>
  <circle cx="59" cy="35" r="5.5" stroke="#FFF2D6" stroke-width="0.95" opacity="0.58"/>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M35 95 L35 84 C29 80 28 73 30 65 L35 55"/>
    <path d="M58 95 L58 84 C64 80 67 73 66 64"/>
    <!-- extended index finger pointing toward upper-right -->
    <path d="M40 58 L54 36 C57 31 63 35 60 40 L49 60"/>
    <!-- curled middle, ring, pinky -->
    <path d="M49 60 C52 55 58 56 57 62 L54 67 C52 71 46 69 48 64"/>
    <path d="M55 64 C58 59 64 61 62 66 L60 71 C58 75 52 73 54 68"/>
    <path d="M61 68 C63 64 68 66 66 71 L64 75 C62 78 58 77 59 72"/>
    <!-- thumb tucked gently across palm -->
    <path d="M32 69 C35 62 43 60 46 64 C47 67 44 70 40 71 C37 72 34 74 33 77"/>
  </g>
  <path d="M98.0 8.0 L99.0 11.0 L102.0 12.0 L99.0 13.0 L98.0 16.0 L97.0 13.0 L94.0 12.0 L97.0 11.0 Z" fill="#FFF2D6" stroke="none" opacity="0.95"/>
  <path d="M61.0 9.2 L61.7 11.3 L63.8 12.0 L61.7 12.7 L61.0 14.8 L60.3 12.7 L58.2 12.0 L60.3 11.3 Z" fill="#FFF2D6" stroke="none" opacity="0.78"/>
</svg>
`;var n_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M16 79 C36 93 84 93 104 79" stroke="#EAD09E" stroke-width="1.0" stroke-dasharray="2 3.5" opacity="0.38"/>
  <path d="M58 86 C73 87 86 84 95 79" stroke="#EAD09E" stroke-width="1.35" opacity="0.82"/>
  <path d="M89 78 L96 78.5 L93 85" stroke="#EAD09E" stroke-width="1.35" opacity="0.82"/>
  <g transform="translate(-8.0 -2.0) scale(0.800)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <circle cx="99.0" cy="77.0" r="1.20" fill="#EAD09E" stroke="none" opacity="0.65"/>
</svg>
`;var i_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M16 79 C36 93 84 93 104 79" stroke="#EAD09E" stroke-width="1.0" stroke-dasharray="2 3.5" opacity="0.38"/>
  <path d="M25 79 C40 86 55 87 67 84" stroke="#EAD09E" stroke-width="1.35" opacity="0.72"/>
  <path d="M31 78 L24 78.5 L27 85" stroke="#EAD09E" stroke-width="1.2" opacity="0.55"/>
  <g transform="translate(28.0 -2.0) scale(0.800)" stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  <path d="M90.0 20.8 L90.8 23.2 L93.2 24.0 L90.8 24.8 L90.0 27.2 L89.2 24.8 L86.8 24.0 L89.2 23.2 Z" fill="#FFF2D6" stroke="none" opacity="0.85"/>
  <circle cx="35.0" cy="83.0" r="1.15" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="48.0" cy="86.0" r="1.15" fill="#EAD09E" stroke="none" opacity="0.68"/>
</svg>
`;var s_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(8 14) scale(0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g transform="translate(112 14) scale(-0.58 0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g stroke="#EAD09E" stroke-width="1.3" opacity="0.82">
    <path d="M51 87 L24 87"/><path d="M29 82.5 L24 87 L29 91.5"/>
    <path d="M69 87 L96 87"/><path d="M91 82.5 L96 87 L91 91.5"/>
  </g>
  <path d="M60.0 18.8 L60.8 21.2 L63.2 22.0 L60.8 22.8 L60.0 25.2 L59.2 22.8 L56.8 22.0 L59.2 21.2 Z" fill="#FFF2D6" stroke="none" opacity="0.72"/>
  <circle cx="60.0" cy="87.0" r="1.40" fill="#EAD09E" stroke="none" opacity="0.70"/>
</svg>
`;var r_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(-8 14) scale(0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g transform="translate(128 14) scale(-0.58 0.58)">
  <g transform="translate(0.0 0.0) scale(1.000)" stroke="#EAD09E" stroke-width="2.75" opacity="0.98">
    <path d="M48 94 L47 81 C42 77 38 71 33 64 C29 59 32 54 36 56 C39 58 43 63 46 66
             L44 43 C43 37 49 36 50 42 L53 59
             L54 34 C54 27 61 27 61 34 L61 57
             L65 36 C66 30 72 31 71 37 L68 59
             L74 44 C76 38 82 40 79 46 L74 68
             C73 75 71 79 69 83 L69 94"/>
    <!-- delicate palm crease lines -->
    <path d="M51 74 C56 70 63 70 67 73" stroke-width="1.05" opacity="0.42"/>
    <path d="M48 67 C51 71 53 76 52 81" stroke-width="1.0" opacity="0.32"/>
  </g>
  </g>
  <g stroke="#EAD09E" stroke-width="1.3" opacity="0.78">
    <path d="M25 87 L50 87"/><path d="M45 82.5 L50 87 L45 91.5"/>
    <path d="M95 87 L70 87"/><path d="M75 82.5 L70 87 L75 91.5"/>
  </g>
  <circle cx="60" cy="46" r="11" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="1.5 3.5" opacity="0.48"/>
  <path d="M60.0 39.8 L61.5 44.5 L66.2 46.0 L61.5 47.5 L60.0 52.2 L58.5 47.5 L53.8 46.0 L58.5 44.5 Z" fill="#FFF2D6" stroke="none" opacity="0.96"/>
  <circle cx="60.0" cy="30.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="60.0" cy="62.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.60"/>
</svg>
`;var o_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(88 30) scale(0.70)"><path d="M0 -6.2 L1.5 -1.5 L6.2 0 L1.5 1.5 L0 6.2 L-1.5 1.5 L-6.2 0 L-1.5 -1.5 Z" fill="#FFF2D6" stroke="none" opacity="0.70"/></g>
  <circle cx="88" cy="30" r="8" stroke="#EAD09E" stroke-width="0.85" stroke-dasharray="1.5 3.5" opacity="0.40"/>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- index tilted toward the thumb, tips close together -->
    <path d="M49 63 L41 45 C39 40 45 37 47 42 L56 61"/>
    <!-- curled middle, ring, pinky -->
    <path d="M56 62 C58 57 64 57 64 63 L62 69 C61 73 55 72 56 67"/>
    <path d="M63 65 C65 60 71 61 70 66 L68 72 C67 76 61 75 62 70"/>
    <path d="M69 69 C71 65 76 67 74 72 L72 76 C71 79 66 78 67 74"/>
    <!-- wrist & palm -->
    <path d="M50 97 L50 86 C46 83 45 80 46 76"/>
    <path d="M72 97 L72 86 C76 82 77 78 75 74"/>
    <!-- thumb reaching up toward the index tip -->
    <path d="M46 77 C41 72 37 66 35 59 C34 54 40 52 41 57 L47 67"/>
  </g>
</svg>
`;var a_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(88 30) scale(1.55)"><path d="M0 -6.2 L1.5 -1.5 L6.2 0 L1.5 1.5 L0 6.2 L-1.5 1.5 L-6.2 0 L-1.5 -1.5 Z" fill="#FFF2D6" stroke="none" opacity="0.95"/></g>
  <circle cx="88" cy="30" r="17" stroke="#EAD09E" stroke-width="0.9" stroke-dasharray="1.5 3.5" opacity="0.45"/>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- index straight up -->
    <path d="M49 63 L46 33 C45 27 52 26 53 32 L57 61"/>
    <!-- curled middle, ring, pinky -->
    <path d="M56 62 C58 57 64 57 64 63 L62 69 C61 73 55 72 56 67"/>
    <path d="M63 65 C65 60 71 61 70 66 L68 72 C67 76 61 75 62 70"/>
    <path d="M69 69 C71 65 76 67 74 72 L72 76 C71 79 66 78 67 74"/>
    <!-- wrist & palm -->
    <path d="M50 97 L50 86 C46 83 45 80 46 76"/>
    <path d="M72 97 L72 86 C76 82 77 78 75 74"/>
    <!-- thumb spread out to the side -->
    <path d="M46 77 C39 73 31 67 24 60 C20 56 24 51 28 54 L44 64"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.2" opacity="0.80">
    <path d="M28 46 C30 38 36 33 42 31"/><path d="M27.5 41.5 L28 46 L32 44"/><path d="M38 29.5 L42 31 L39.5 34.5"/>
  </g>
  <circle cx="70.0" cy="12.0" r="1.10" fill="#EAD09E" stroke="none" opacity="0.60"/>
  <circle cx="106.0" cy="46.0" r="1.00" fill="#EAD09E" stroke="none" opacity="0.55"/>
</svg>
`;var l_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(93 34) rotate(6)" stroke="#EAD09E" stroke-width="1.1" stroke-dasharray="2.5 3" opacity="0.42">
    <rect x="-14" y="-18" width="28" height="36" rx="2.5"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M42 97 L42 85 C37 81 36 74 38 67 L41 62"/>
    <path d="M68 97 L68 85 C72 81 73 76 71 70"/>
    <!-- index, middle and ring fingers raised -->
    <path d="M41 63 L37 37 C36 31 43 30 44 36 L48 60"/>
    <path d="M48 60 L49 31 C49 25 56 25 56 31 L56 59"/>
    <path d="M56 59 L60 37 C61 31 68 32 67 38 L63 62"/>
    <!-- little finger curled -->
    <path d="M63 63 C65 58 71 59 70 65 L68 71 C67 75 61 74 62 69"/>
    <!-- thumb folded across the palm -->
    <path d="M39 73 C43 67 52 66 56 69 C58 71 56 75 52 75 C47 75 43 76 40 79"/>
  </g>
</svg>
`;var c_=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <g transform="translate(93 34) rotate(6)" stroke="#EAD09E" opacity="1.00">
    <rect x="-14" y="-18" width="28" height="36" rx="2.5" stroke-width="1.3"/>
    <g stroke-width="1.05" opacity="0.80">
      <path d="M-9 -10 C-6 -12 -3 -8 0 -10 C3 -12 5 -9 8 -10"/>
      <path d="M-9 -3 C-6 -5 -3 -1 0 -3 C3 -5 5 -2 9 -3"/>
      <path d="M-9 4 C-6 2 -3 6 0 4 C2 3 3 5 5 4"/>
    </g>
    <path d="M2 12 L9 12" stroke-width="1.0" opacity="0.60"/>
  </g>
  <g stroke="#EAD09E" stroke-width="1.7" opacity="1.00">
    <!-- wrist & palm -->
    <path d="M42 97 L42 85 C37 81 36 74 38 67 L41 62"/>
    <path d="M68 97 L68 85 C72 81 73 76 71 70"/>
    <!-- index, middle and ring fingers raised -->
    <path d="M41 63 L37 37 C36 31 43 30 44 36 L48 60"/>
    <path d="M48 60 L49 31 C49 25 56 25 56 31 L56 59"/>
    <path d="M56 59 L60 37 C61 31 68 32 67 38 L63 62"/>
    <!-- little finger curled -->
    <path d="M63 63 C65 58 71 59 70 65 L68 71 C67 75 61 74 62 69"/>
    <!-- thumb folded across the palm -->
    <path d="M39 73 C43 67 52 66 56 69 C58 71 56 75 52 75 C47 75 43 76 40 79"/>
  </g>
  <path d="M77.0 9.0 L77.8 11.4 L80.2 12.2 L77.8 13.0 L77.0 15.4 L76.2 13.0 L73.8 12.2 L76.2 11.4 Z" fill="#FFF2D6" stroke="none" opacity="0.88"/>
  <path d="M110.0 50.0 L110.7 52.2 L112.9 52.9 L110.7 53.6 L110.0 55.8 L109.3 53.6 L107.1 52.9 L109.3 52.2 Z" fill="#FFF2D6" stroke="none" opacity="0.80"/>
</svg>
`;var NE=[[$2,Z2],[j2,Q2],[J2,K2],[t_,e_],[n_,i_],[s_,r_],[o_,a_],[l_,c_]];function h_(e,t,n){let i=e.querySelector("#gesture-help"),s=document.createElement("dialog");s.id="gesture-guide",s.setAttribute("aria-labelledby","guide-title"),e.append(s);let r;function o(l){r=l,i.textContent=Ga.buttonLabel[l],s.open&&a(l)}function a(l){s.lang=l==="zh"?"zh-CN":"en",s.innerHTML=`
      <div class="guide-inner">
        <header>
          <h2 id="guide-title">${Ga.title[l]}</h2>
          <button type="button" id="guide-language">${l==="zh"?"English":"\u4E2D\u6587"}</button>
          <button type="button" autofocus id="guide-close" aria-label="${Ga.closeLabel[l]}">${Ln("close")}</button>
        </header>
        <div class="guide-body" tabindex="0">
          <p>${Ga[t][l]}</p>
          <ul>${Ga.gestures.map(({title:c,desc:h},f)=>`<li>
            <div aria-hidden="true" class="guide-frames">${NE[f].join("")}</div>
            <div><strong>${c[l]}</strong><p>${h[l]}</p></div>
          </li>`).join("")}</ul>
        </div>
      </div>`,s.querySelector("#guide-language").onclick=()=>{a(l==="zh"?"en":"zh"),s.querySelector("#guide-language").focus()},s.querySelector("#guide-close").onclick=()=>s.close()}return i.addEventListener("click",()=>{n(),a(r),s.showModal()}),s.addEventListener("click",l=>{l.target===s&&s.close()}),s.addEventListener("close",()=>{s.replaceChildren(),i.focus({preventScroll:!0})}),{dialog:s,translate:o}}function u_(){return navigator.userAgentData?.mobile===!0||/Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1}var kE=2200,d_={star:["Star","\u7ECF\u5178\u661F\u661F","sparkle"],heart:["Heart topper","\u7231\u5FC3\u6811\u9876","heart"],snowflake:["Snowflake","\u96EA\u82B1","snow"],custom:["My shape","\u81EA\u5B9A\u4E49\u5F62\u72B6","image"]};function R0(e){return e.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function ii(e,t,n=e){return`<button class="round-action" type="button" id="${e}" data-label="${n}">${Ln(t)}</button>`}function BE(e,t=!1){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${Ln("sparkle")}<span>Everlight</span>
        <button type="button" id="gesture-help" aria-haspopup="dialog" aria-controls="gesture-guide"></button>
      </div>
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
          ${ii("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          ${e?`<div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Ln("sparkle")}
              <select id="gift-palette" data-label="color">${R0([...Object.keys(vo),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Ln("moon")}
              <select id="gift-background" data-label="background">${R0([...Object.keys(yo),"custom"])}</select>
            </label>
            <label data-label="music">${Ln("volume")}
              <select id="gift-track" data-label="music">${R0([...Object.keys(Wa),"custom"])}</select>
            </label>
            <label data-label="ink">${Ln("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(wr).map(n=>`<option value="${n}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${Ln("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(d_).map(n=>`<option value="${n}"></option>`).join("")}</select>
            </label>
          </div>`:""}
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${e?ii("dock-toggle","sliders","settings"):""}
            ${t?ii("motion-toggle","pause","motionPause"):""}
            ${ii("play-audio","play","play")}
            ${ii("meteor-toggle","meteor","meteor")}
            ${ii("gesture-toggle","hand","camera")}
            <button class="round-action" type="button" id="letter-toggle" data-label="card" aria-controls="gift-letter" hidden>
              ${Ln("email")}<span data-text="card"></span>
            </button>
            ${ii("shape-heart","heart","heart")}
            ${ii("shape-burst","burst","burst")}
            ${ii("view-reset","refresh","reset")}
            ${ii("replay-show","replay","replay")}
          </div>
          <p class="gesture-hint" id="gesture-hint" hidden></p>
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
      <div class="credit-ornament" aria-hidden="true">${Ln("sparkle")}</div>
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
      <div class="memory-shade" aria-hidden="true"></div>
      <figure>
        <div class="memory-mat"></div>
        <div class="memory-crop"><img id="memory-image" alt="" /></div>
      </figure>
      <div class="memory-footer">
        <div id="memory-caption" class="memory-caption" hidden></div>
        <div class="memory-controls">
          ${ii("memory-previous","left","previous")}
          <output id="memory-counter"></output>
          ${ii("memory-next","right","next")}
          ${ii("memory-close","close","close")}
        </div>
      </div>
    </dialog>
    <p class="brand-credit" data-text="brandCredit"></p>
    <audio id="gift-audio" preload="none" loop></audio>`}function f_(e,t,n,i={}){let s=u_(),r=!!i.creator&&!s;e.classList.add("everlight"),e.dataset.device=s&&!r?"phone":"desktop",e.dataset.card=ta(void 0,r?"edit":"intro"),e.dataset.view=r?"studio":"gift",e.dataset.phase=r?"complete":"credit",e.innerHTML=BE(r,s&&!r);let o=b=>e.querySelector(`#${b}`),a=o("gift-stage"),l=matchMedia("(hover: hover)"),c=e.querySelector(".gift-backdrop"),h=new Yd(o("gift-letter")),f=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,u=o("memory-dialog"),d=o("gesture-dialog");n.offline&&location.protocol==="file:"&&(d.querySelector('[data-text="cameraFile"]').hidden=!1,d.querySelector('[data-text="cameraNote"]').hidden=!0,d.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0);let p=s&&!r,v=p&&window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&location.protocol!=="file:",g=p&&/MicroMessenger/i.test(navigator.userAgent),m=location.protocol==="file:"?"file":p&&!v?"unavailable":"hint",x=h_(e,m,()=>H.lose());g&&_();function _(b=!1){let P="everlight-wechat-stay";try{if(!b&&sessionStorage.getItem(P))return}catch{}let k=/iPhone|iPad|iPod/i.test(navigator.userAgent),O=document.createElement("div");O.className="wechat-guide",O.setAttribute("role","dialog"),O.setAttribute("aria-modal","true"),O.innerHTML=`<svg class="wechat-arrow" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M18 108C40 70 66 44 104 18" /><path d="M76 14l30 3-6 29" /></svg>
      <p data-text="${k?"wechatIos":"wechatAndroid"}"></p>
      <button type="button" data-text="wechatStay"></button>`,b&&O.querySelectorAll("[data-text]").forEach(Q=>{Q.textContent=Rt(Q.dataset.text)}),e.append(O),O.querySelector("button").addEventListener("click",()=>{try{sessionStorage.setItem(P,"1")}catch{}O.remove()})}let M=o("gift-orbs"),A=o("gift-audio"),T=o("dock-settings"),C=o("swipe-hint"),y=matchMedia("(prefers-reduced-motion: reduce)").matches,S=o("meteor-toggle"),N=e.querySelector(".shooting-star"),R=!y,B,z,U=_o(t),G={...i.custom},V=i.medians,D,$,Z,at,lt=iv(u,M,y),it="tree",Tt=[],re=new Map,Qt=-1,j=0,ut=0,ft=0,Gt,Dt=0,Rt=b=>b==="topper"?U.language==="zh"?"\u6811\u9876\u88C5\u9970":"Tree topper":Xa(U.language,b),he=()=>e.dataset.view!=="studio"&&!f&&U.palette==="rose"&&U.background==="night"&&U.topper==="star"&&U.colors.every((b,P)=>b.toLowerCase()===vo.rose[P]);function jt(){Dt=performance.now()+kE,e.dataset.chrome="shown"}function K(b){let P=he();e.toggleAttribute("data-front-design",P),D&&D.setFrontDesign(P);let k=document.activeElement,Q=!P||s||it!=="tree"||at!=="complete"||b<Dt||T&&!T.hidden||u.open||d.open||x.dialog.open||$||e.dataset.card==="shown"||e.dataset.hint==="shown"||e.contains(k)&&k.matches(":focus-visible")||l.matches&&e.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";e.dataset.chrome!==Q&&(e.dataset.chrome=Q)}for(let b of["pointermove","pointerdown","keydown","focusin"])e.addEventListener(b,jt,{capture:!0,passive:!0});function nt(b,P){let k=Rt(P);b.dataset.label=P,b.setAttribute("aria-label",k),b.closest(".dock-actions")?b.dataset.tooltip=k:b.tagName!=="LABEL"&&(b.title=k)}function tt(){clearTimeout(B),z?.cancel()}function vt(){tt(),S.setAttribute("aria-pressed",String(R)),!(!R||document.hidden)&&(B=setTimeout(()=>{vt();let b=14+Math.random()*42,P=Math.random()<.5?b:180-b,k=22+Math.random()*20,O=Math.cos(P*Math.PI/180)*k,Q=Math.sin(P*Math.PI/180)*k,gt=P+180;N.style.left=`${8+Math.random()*84}%`,N.style.top=`${4+Math.random()*42}%`,N.style.width=`${70+Math.random()*150}px`,z=N.animate([{transform:`translate3d(0, 0, 0) rotate(${gt}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${O}vw, ${Q}vw, 0) rotate(${gt}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}S.addEventListener("click",()=>{R=!R,vt()}),document.addEventListener("visibilitychange",vt),window.addEventListener("pagehide",tt),window.addEventListener("pageshow",vt),vt();function I(){document.documentElement.lang=U.language==="zh"?"zh-CN":"en",e.querySelectorAll("[data-text]").forEach(P=>{P.textContent=Rt(P.dataset.text)}),e.querySelectorAll("[data-label]").forEach(P=>nt(P,P.dataset.label));for(let P of M.children)P.setAttribute("aria-label",oi(Number(P.dataset.index)));let b={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};if(r){for(let P of o("gift-ink").options)b[P.value]&&(P.textContent=Rt(b[P.value]));for(let P of o("gift-topper").options)P.textContent=d_[P.value][U.language==="zh"?1:0]}s&&(o("credit-open").textContent=Rt("tapGift")),pe(),bt(),x.translate(U.language),r||(document.title=U.language==="zh"?"Everlight \xB7 \u5723\u8BDE\u6765\u4FE1":"Everlight \xB7 A Christmas letter")}let Lt;function yt(){h.update(N0(U),V),Lt===void 0&&h.finish()}async function Ot(b){let P=++j,k=await(b==="custom"?G.background:n.url(yo[b]));P===j&&(e.dataset.background=b,k&&c.style.setProperty("--scenery",`url("${k}")`),D?.setBackground(b))}async function ht(b,P=!1){let k=++ft,O=await(b==="custom"?G.music:n.url(Wa[b]));if(!(k!==ft||!O)){if(A.getAttribute("src")!==O&&(A.src=O),!P)return!1;try{return await A.play(),!0}catch(Q){return Q.name!=="NotAllowedError"&&q("muteError"),!1}}}let L;async function w(){cancelAnimationFrame(L),A.volume=0;let b=await ht(U.track,!0),P=performance.now(),k=O=>{A.volume=Math.max(0,Math.min(1,(O-P)/2e3)),A.volume<1&&(L=requestAnimationFrame(k))};return b?L=requestAnimationFrame(k):A.volume=1,b}let W=!1,X;async function J(){if(X?.(),he()){us();let P=new AbortController;if(X=()=>P.abort(),await w()||P.signal.aborted)return;let k=O=>{O.target.closest?.("#play-audio, #gesture-help, #gesture-guide")||["Tab","Shift","Control","Alt","Meta"].includes(O.key)||(P.abort(),w())};for(let O of["pointerdown","keydown"])window.addEventListener(O,k,{capture:!0,signal:P.signal});return}if(await w()||y){if(r&&e.dataset.view!=="preview")return;us();return}if(r&&e.dataset.view!=="preview")return;us(),W=!0,e.dataset.gate="waiting",o("credit-open").hidden=!1;let b=P=>{P.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(P.key)||(X(),w(),us())};X=()=>{window.removeEventListener("pointerdown",b,!0),window.removeEventListener("keydown",b,!0),W=!1,delete e.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",b,!0),window.addEventListener("keydown",b,!0)}function q(b){let P=o("input-status");P.textContent=b?Rt(b):"",P.hidden=!b}function bt(){let b=o("play-audio"),P=A.paused?"play":"pause";b.innerHTML=Ln(s&&!r?A.paused?"mute":"volume":P),b.toggleAttribute("data-playing",!A.paused),nt(b,P)}function pt(){e.style.setProperty("--ink",U.ink),r&&(o("gift-ink").value=Object.keys(wr).find(b=>wr[b]===U.ink)??"custom",o("gift-ink-color").value=U.ink)}function Pt(){if(pt(),!!r){o("gift-palette").value=U.palette,o("gift-low").value=U.colors[0],o("gift-high").value=U.colors[1],o("gift-colors").hidden=U.palette!=="custom";for(let[b,P,k]of[["gift-background","background",U.background],["gift-track","music",U.track],["gift-topper","shape",U.topper]]){let O=o(b);O.querySelector('option[value="custom"]').hidden=P==="shape"?!U.shape.length&&!G.shape?.length:!G[P],O.value=k}}}let Vt=U.shape,et=()=>G.shape?.length?G.shape:Vt;function st(b){U=_o({...U,...b,shape:et()}),Pt(),Y(),i.onSettings?.(U)}let At;function Et(b){it=b,e.dataset.card&&(e.dataset.card=ta(e.dataset.card,"reshape")),e.dataset.shape=b,D?.setState(b),M.inert=b==="tree",o("shape-heart").setAttribute("aria-pressed",String(b==="heart")),o("shape-burst").setAttribute("aria-pressed",String(b==="cloud"));let P=b==="cloud"?"gather":"burst";nt(o("shape-burst"),P),Y(),Xt.clear()}let xt=Y2(e,()=>({scene:D,mode:x.dialog.open?"guide":u.open?"photo":$?it==="cloud"?"carousel":"gestures":"manual"})),Xt=new ph((b,P)=>{P?.classList.remove("targeted"),b?.classList.add("targeted"),b&&xt.event("point:highlight")}),H=new mh({onPose(b){if(x.dialog.open||d.open)return;if(u.open){b==="fist"&&(_r(),xt.event("fist:close"));return}if(b==="palm"&&it==="cloud"){let k=Xt.consume();k&&(yr(Number(k.dataset.index),!0),xt.event("palm:photo"));return}if(b==="three"){Mt(!0),xt.event("three:card");return}let P={palm:"cloud",fist:"tree",peace:"heart"}[b];P&&(ds(P),xt.event(b+":"+P))},onRelease(b){b!=="three"||u.open||(Mt(!1),xt.event("card:hide"))},onPinch(b,P){if(D){if(b===null){At=void 0,xt.event("pinch:end");return}(P||At===void 0)&&(At=D.scaleTarget),D.setScale(At*b),xt.event(P?"pinch:start":b>1?"pinch:enlarge":"pinch:shrink")}},pinch:p,onOrbit(b,P){D&&(D.orbitBy(b,P),xt.event(it==="cloud"?"spin":"orbit"))},onScale(b){D&&(D.scaleBy(b),xt.event(b>1?"enlarge":"shrink"))},onLost(){Xt.clear()}});function mt(b){if(window.everlightLog?.(`camera state ${b}`),b==="ready"){e.dataset.camera="ready",o("gesture-status").textContent=Rt(p?"posesShort":"ready");return}ot(b),o("gesture-preview").hidden=!1;let P=p&&b!=="cameraDenied"?"cameraPhoneError":b;o("gesture-status").textContent=Rt(P),e.dataset.camera="error",g&&_(!0)}function ot(b="off"){$?.stop(),$=void 0,xt.stop(typeof b=="string"?b:"off"),e.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,H.stop(),p&&D?.setLowPower(!1)}function wt(){ot(),q(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=Rt("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),e.dataset.camera="starting";let b=I0(),P=(O,Q)=>{!x.dialog.open&&!d.open&&H.receive(O,Q,it==="cloud",u.open)},k=-1/0;$=new uh(o("gesture-video"),()=>D0(n,b),mt,(O,Q)=>{Q-k>1e3&&P(O,Q)},p||!b),xt.enabled&&(window.everlightInjectHands=O=>{k=performance.now(),$?.onStats?.({hands:O,ms:0,latency:0,stale:!1}),P(O,k)}),$.onPause=()=>H.lose(),$.onReset=()=>{H.lose(),e.dataset.camera="recovering",o("gesture-status").textContent=Rt("starting")},xt.start($,b),p&&D?.setLowPower(!0),$.start()}function rt(b,P){if(!$||!D)return;let k=H.frame(b,P),O=o("gesture-cursor");if(O.hidden=!k||it!=="cloud"||u.open,O.hidden){Xt.suspend();return}let Q=k.x*D.width,gt=k.y*D.height;O.style.transform=`translate(${Q}px, ${gt}px)`;let dt=D.findOrb(Q,gt);Xt.update(dt??null,b)}function Y(){C.hidden=!s||it!=="tree"||at!=="complete";let b=e.dataset.card==="shown"?"swipeDown":"swipeUp";C.dataset.text!==b&&(C.dataset.text=b,C.textContent=Rt(b)),C.setAttribute("aria-expanded",String(e.dataset.card==="shown"));let P=o("letter-toggle");P.hidden=s||e.dataset.view==="studio",P.setAttribute("aria-expanded",String(e.dataset.card==="shown"))}function Mt(b){Z===void 0&&(e.dataset.card=ta(e.dataset.card,b?"show":"hide"),b&&!y?(h.start(),Lt=performance.now()):(Lt=void 0,b?h.finish():h.parkQuill()),Y())}let $t=!1,ge;function pe(){let b=o("gesture-hint");b.innerHTML=Rt("gestureHint").replace("{hand}",`<span class="hint-icon" role="img" aria-label="${Rt("camera")}">${Ln("hand")}</span>`)}function si(){$t||p&&!v||($t=!0,o("gesture-hint").hidden=!1,e.dataset.hint="shown",ge=setTimeout(ri,6500))}function ri(){clearTimeout(ge),e.dataset.hint==="shown"&&(e.dataset.hint="fading",ge=setTimeout(()=>{o("gesture-hint").hidden=!0,delete e.dataset.hint},650))}function ks(b){at!==b&&(at=b,b==="complete"&&si(),e.dataset.phase=b,b==="complete"&&p&&!v&&q("cameraTouchOnly"),o("show-credit").hidden=b!=="credit"&&b!=="dissolve",o("skip-show").hidden=b==="complete",Y())}function us(){if(q(),T&&!T.hidden&&o("dock-toggle").click(),e.dataset.card=ta(e.dataset.card,"intro"),Lt=void 0,h.parkQuill(),Et("tree"),D?.resetView(),y){xr();return}Z=performance.now(),D?.replay(Z),ks("credit")}function xr(){Z=void 0,D?.skip(),ks("complete"),he()&&(Dt=0)}function Va(b){let P=Math.min(.05,(b-(Gt??b))/1e3);if(Gt=b,W&&Z!==void 0&&(Z=b,D&&(D.showStart=b)),Z!==void 0&&!document.hidden){let k=b-Z;k<yc-200?ks("credit"):k<yc+100?ks("dissolve"):k<k2?ks("climb"):xr()}if(Lt!==void 0&&!document.hidden){let k=Math.max(0,b-Lt);k<(h.total??2e3)?h.setElapsed(k):(Lt=void 0,h.finish(),o("letter-scroll").scrollTop=0)}K(b),rt(b,P),requestAnimationFrame(Va)}function ds(b){Z!==void 0&&xr(),b==="cloud"&&e.dataset.view!=="studio"&&Mt(!1),Et(b)}let oi=b=>`${Rt("photo")} ${b+1}`;function vr(b){let P=o("memory-caption"),k=qa(b||"");if(!k){P.hidden=!0,P.replaceChildren(),P.removeAttribute("aria-label");return}P.hidden=!1,P.setAttribute("aria-label",k);let O=Math.max(180,Math.min(window.innerWidth*.72,760)-48);W2(P,k,O)}function yr(b,P=!1){let k=Tt[b],O=k&&re.get(k.url);!O||x.dialog.open||u.open&&!lt.settled||u.open&&Qt===b||(Qt=b,O.id="memory-image",O.alt=k.caption||oi(b),o("memory-image").replaceWith(O),o("memory-counter").value=`${b+1} / ${Tt.length}`,o("memory-previous").hidden=o("memory-next").hidden=Tt.length<2,lt.show(D?.orbs[b],O,P),Xt.clear(),vr(k.caption))}function _r(){Xt.clear(),lt.close()}async function fo(b,P){try{let k=re.get(b);if(!k){if(k=new Image,k.decoding="async",k.src=b,await k.decode(),!P.isConnected)return;re.set(b,k)}let O=Math.min(k.naturalWidth,k.naturalHeight);P.getContext("2d").drawImage(k,(k.naturalWidth-O)/2,(k.naturalHeight-O)/2,O,O,0,0,P.width,P.height),P.parentElement.disabled=!1}catch{}}async function Ha(b){let P=++ut,k=(await Promise.all(b.map(async(Q,gt)=>{if(typeof Q=="object"&&Q){let St=Q.url;return St?{url:St,caption:qa(Q.caption||"")}:null}let dt=await n.url(Q);return dt?{url:dt,caption:qa(U.captions?.[gt]||"")}:null}))).filter(Boolean);if(P!==ut)return;Xt.clear(),u.open&&lt.dismiss(),Tt=k;for(let Q of re.keys())Tt.some(gt=>gt.url===Q)||re.delete(Q);let O=Tt.map((Q,gt)=>{let dt=document.createElement("button");dt.type="button",dt.className="memory-orb",dt.dataset.index=gt,dt.setAttribute("aria-label",Q.caption?`${oi(gt)}: ${Q.caption}`:oi(gt));let St=document.createElement("canvas");return St.width=St.height=192,dt.append(St),dt.disabled=!0,fo(Q.url,St),dt.addEventListener("click",()=>yr(gt)),dt});M.replaceChildren(...O),D?.setOrbs(O)}function po(b,P,k={}){let O=U,Q=G;G={...G,...k},U=_o(b),U.shape.length&&(Vt=U.shape),O.language!==U.language&&I(),(O.topper!==U.topper||U.topper==="custom"&&Q.shape!==G.shape)&&D?.setTopper(U.topper,et()),D?.setColors(U.colors),Pt(),Y(),yt(),(O.background!==U.background||Q.background!==G.background)&&Ot(U.background),(O.track!==U.track||Q.music!==G.music)&&A.hasAttribute("src")&&ht(U.track,!A.paused),P&&Ha(P)}if(r){o("gift-palette").addEventListener("change",b=>{let P=b.target.value,k=vo[P]??U.colors;st({palette:P,colors:k}),D?.setColors(k)});for(let b of["gift-low","gift-high"])o(b).addEventListener("input",()=>{let P=[o("gift-low").value,o("gift-high").value];st({colors:P,palette:"custom"}),D?.setColors(P)});o("gift-ink").addEventListener("change",b=>{wr[b.target.value]?st({ink:wr[b.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",b=>st({ink:b.target.value})),o("gift-background").addEventListener("change",b=>{st({background:b.target.value}),Ot(U.background)}),o("gift-track").addEventListener("change",b=>{st({track:b.target.value}),ht(U.track,!A.paused)}),o("gift-topper").addEventListener("change",b=>{st({topper:b.target.value}),D?.setTopper(U.topper,et())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{T.hidden=!T.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!T.hidden))})}o("play-audio").addEventListener("click",()=>{q(),A.paused?ht(U.track,!0):A.pause()}),A.addEventListener("play",bt),A.addEventListener("pause",bt),A.addEventListener("error",()=>q("muteError")),o("skip-show").addEventListener("click",xr),o("motion-toggle")?.addEventListener("click",()=>{let b=!D?.paused;D&&(D.paused=b);let P=o("motion-toggle");P.innerHTML=Ln(b?"play":"pause"),P.setAttribute("aria-pressed",String(b)),nt(P,b?"motionPlay":"motionPause")}),o("letter-toggle").addEventListener("click",()=>Mt(e.dataset.card!=="shown")),e.addEventListener("keydown",b=>{b.key==="Escape"&&e.dataset.view!=="studio"&&!u.open&&!d.open&&!x.dialog.open&&e.dataset.card==="shown"&&(Mt(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",us),o("shape-heart").addEventListener("click",()=>ds(it==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>ds(it==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>D?.resetView()),o("gesture-toggle").addEventListener("click",()=>{$t=!0,ri(),$?ot():s&&location.protocol!=="file:"?wt():d.showModal()}),o("start-camera").addEventListener("click",()=>{d.close(),wt()}),o("stop-camera").addEventListener("click",ot),e.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>d.close()),o("memory-close").addEventListener("click",_r),o("memory-previous").addEventListener("click",()=>yr((Qt+Tt.length-1)%Tt.length)),o("memory-next").addEventListener("click",()=>yr((Qt+1)%Tt.length)),u.addEventListener("click",b=>{b.target===u&&_r()}),u.addEventListener("cancel",b=>{b.preventDefault(),_r()}),u.addEventListener("keydown",b=>{b.key==="ArrowLeft"&&o("memory-previous").click(),b.key==="ArrowRight"&&o("memory-next").click()}),u.addEventListener("close",()=>{u.open||Xt.clear()}),window.addEventListener("resize",()=>{u.open&&Tt[Qt]&&vr(Tt[Qt].caption)});let fs=o("gift-world"),ai=new Map,Mr,Bs,Mc=-1/0,bc=()=>{let[b,P]=[...ai.values()];return Math.hypot(b.x-P.x,b.y-P.y)};fs.addEventListener("pointerdown",b=>{$||b.button!==0||(fs.setPointerCapture(b.pointerId),ai.set(b.pointerId,{x:b.clientX,y:b.clientY,x0:b.clientX,y0:b.clientY,t0:b.timeStamp}),Mr=ai.size===2?bc():void 0)}),fs.addEventListener("pointermove",b=>{if(!D||$)return;let P=ai.get(b.pointerId);if(!P){D.pointer=(b.offsetX/a.clientWidth-.5)*2;return}let[k,O]=[b.clientX-P.x,b.clientY-P.y];if(P.x=b.clientX,P.y=b.clientY,ai.size===2&&Mr){let Q=bc();D.zoomBy(-Math.log(Q/Mr)/85e-5),Mr=Q}else ai.size===1&&(s?Math.abs(P.x-P.x0)>Math.abs(P.y-P.y0)&&D.orbitBy(k/a.clientWidth,0):D.orbitBy(k/a.clientWidth,O/a.clientHeight))});let $d=b=>{let P=ai.get(b.pointerId);if(!P||(ai.delete(b.pointerId),Mr=void 0,b.type!=="pointerup"||b.pointerType!=="touch"||ai.size))return;let k=Math.hypot(b.clientX-P.x0,b.clientY-P.y0);b.timeStamp-P.t0<280&&k<14&&(Bs&&b.timeStamp-Bs.t<340&&Math.hypot(b.clientX-Bs.x,b.clientY-Bs.y)<40?(Bs=void 0,Mc=b.timeStamp,ds(it==="cloud"?"tree":"cloud")):Bs={t:b.timeStamp,x:b.clientX,y:b.clientY})};for(let b of["pointerup","pointercancel","lostpointercapture"])fs.addEventListener(b,$d);if(s){let b;C.addEventListener("click",()=>Mt(e.dataset.card!=="shown")),e.addEventListener("touchstart",P=>{b=!x.dialog.open&&!P.target.closest("dialog, button, .wechat-guide")&&P.touches.length===1?{x:P.touches[0].clientX,y:P.touches[0].clientY,t:P.timeStamp}:void 0},{passive:!0}),e.addEventListener("touchend",P=>{let k=P.changedTouches[0];if(x.dialog.open||!b||!k||P.touches.length)return;let O=k.clientX-b.x,Q=k.clientY-b.y,gt=P.timeStamp-b.t>900;b=void 0,e.dataset.view!=="studio"&&(gt||Math.abs(Q)<56||Math.abs(Q)<Math.abs(O)*1.6||["credit","dissolve","climb"].includes(at)||u.open||Mt(Q<0))},{passive:!0})}a.addEventListener("wheel",b=>{!D||b.ctrlKey||b.target.closest(".gift-dock")||(b.preventDefault(),D.zoomBy(b.deltaY*(b.deltaMode?18:1)))},{passive:!1}),a.addEventListener("dblclick",b=>{b.timeStamp-Mc<800||!$&&!b.target.closest("button, .gift-dock")&&ds(it==="cloud"?"tree":"cloud")}),fs.addEventListener("contextmenu",b=>{$||(b.preventDefault(),ds(it==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",ot);function wc(b){r&&(e.dataset.view=b?"preview":"studio",e.dataset.card=ta(e.dataset.card,b?"intro":"edit"),Lt=void 0,b||h.finish(),o("leave-preview").hidden=!b,Y(),b?J():(X?.(),xr(),ot(),Et("tree"),A.pause()))}o("leave-preview")?.addEventListener("click",()=>wc(!1)),I(),Pt(),yt(),Et("tree"),Ot(U.background),Ha(U.photos),r?setTimeout(()=>{Z===void 0&&si()},1500):J();let E=F0(n).then(()=>{yt(),u.open&&Tt[Qt]&&vr(Tt[Qt].caption)});return requestAnimationFrame(Va),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{D=new Xd(a,fs,{...i.performance,phone:s,materialPreset:f}),D.photoViewer=lt,D.setTopper(U.topper,et()),D.setColors(U.colors,!0),D.setBackground(U.background),D.setState(it),D.setOrbs([...M.children]),Z!==void 0&&D.replay(Z),i.profile&&i.profile(D)}catch(b){console.warn(b),o("stage-error").hidden=!1}})),{preview:wc,setData:po,setMedians(b){V=b,yt()},fontsReady:E,get data(){return U}}}function p_(){let e=new URLSearchParams(location.search);return e.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:e.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:e.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:t=>{window.__everlightScene=t}}}var hs=window.everlightGift;delete window.everlightGift;var m_=window.everlightStrokeMedians;delete window.everlightStrokeMedians;var g_=document.getElementById("app");if(hs?.card&&hs.folderPaths&&m_&&document.getElementById("gift-css").sheet&&Object.values(Zd).every(e=>hs.fonts?.[e])){let e=U0(hs.fonts,hs.folderPaths),t=_o(hs.card),n=hs.folderPaths["custom-background"]?e.url("custom-background"):void 0,i=hs.folderPaths["custom-music"]?e.url("custom-music"):void 0;f_(g_,t,e,{custom:{background:n,music:i},medians:m_,autoplay:!0,hosted:!!hs.hosted,...p_()}),g_.setAttribute("data-gift-ready","");let r=[t.background==="custom"?n:e.url(yo[t.background]),...t.photos.map(o=>e.url(o))];for(let o of r)Promise.resolve(o).then(a=>{let l=new Image;l.onerror=()=>window.dispatchEvent(new Event("everlight:incomplete")),l.src=a});if(!hs.hosted&&location.protocol==="http:"&&location.hostname==="127.0.0.1"){let o=(f,u)=>{navigator.sendBeacon?.(f,u)||fetch(f,{method:"POST",body:u,cache:"no-store",keepalive:!0}).catch(()=>{})};window.everlightLog=f=>o("./_log",String(f).slice(0,2e3)),window.everlightLog(`opened ${navigator.userAgent}`),addEventListener("error",f=>window.everlightLog(`script error at line ${f.lineno}`)),addEventListener("unhandledrejection",()=>window.everlightLog("unhandled promise rejection"));let a,l=!1,c=()=>{l||o("./_alive",document.hidden?"hidden":"visible")},h=()=>{l=!1,clearInterval(a),c(),a=setInterval(c,5e3)};window.addEventListener("pageshow",h),window.addEventListener("pagehide",()=>{clearInterval(a),l=!0,o("./_alive","bye")}),document.addEventListener("visibilitychange",c),h()}}})();
