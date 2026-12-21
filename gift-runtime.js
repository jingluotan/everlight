(()=>{var Uy=Object.defineProperty;var wg=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Ny=(n,t)=>{for(var e in t)Uy(n,e,{get:t[e],enumerable:!0})};function tl(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=Ao,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Ar(){throw Error("Invalid UTF8")}function Rg(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}function B0(n){if(Hy)n=(Gy||=new TextEncoder).encode(n);else{let e=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function O0(n){Ao.setTimeout((()=>{throw n}),0)}function Ig(){var n=Ao.navigator;return n&&(n=n.userAgent)?n:""}function zc(n){return zc[" "](n),n}function Xy(n){let t=n.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);let i=new Uint8Array(e),s=0;return(function(r,o){function a(c){for(;l<r.length;){let h=r.charAt(l++),f=Ya[h];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}z0();let l=0;for(;;){let c=a(-1),h=a(0),f=a(64),u=a(64);if(u===64&&c===-1)break;o(c<<2|h>>4),f!=64&&(o(h<<4&240|f>>2),u!=64&&o(f<<6&192|u))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function z0(){if(!Ya){Ya={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){let i=n.concat(t[e].split(""));k0[e]=i;for(let s=0;s<i.length;s++){let r=i[s];Ya[r]===void 0&&(Ya[r]=s)}}}}function $y(n){return Yy[n]||""}function G0(n){if(!V0)return Xy(n);n=Fg.test(n)?n.replace(Fg,$y):n,n=atob(n);let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Af(n){return qy&&n!=null&&n instanceof Uint8Array}function Dr(){return Zy||=new $i(null,Eo)}function Ef(n){H0(Eo);var t=n.g;return(t=t==null||Af(t)?t:typeof t=="string"?G0(t):null)==null?t:n.g=t}function H0(n){if(n!==Eo)throw Error("illegal external caller")}function W0(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function sf(n){return W0(n=Error(n),"warning"),n}function Co(n,t){if(n!=null){var e=jy??={},i=e[n]||0;i>=t||(e[n]=i+1,W0(n=Error(),"incident"),O0(n))}}function ko(){return typeof BigInt=="function"}function Zi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}function ol(n,t){zo||Ut in n||q0(n,X0),n[Ut]|=t}function sn(n,t){zo||Ut in n||q0(n,X0),n[Ut]=t}function al(n){return ol(n,34),n}function el(n){return ol(n,8192),n}function Jn(n,t){return t===void 0?n.h!==Ur&&!!(2&(0|n.v[Ut])):!!(2&t)&&n.h!==Ur}function Cf(n,t){if(n!=null){if(typeof n=="string")n=n?new $i(n,Eo):Dr();else if(n.constructor!==$i)if(Af(n))n=n.length?new $i(new Uint8Array(n),Eo):Dr();else{if(!t)throw Error();n=void 0}}return n}function Y0(n,t,e){let i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(let a in n)!isNaN(a)&&e(+a,n[a])}}function Vo(n){return 128&n?$0:void 0}function Vc(n){return n.Na=!0,n}function Qn(n){var t=n;if(Bg(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(n2(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Gc?BigInt(n):n=i2(n)?n?"1":"0":Bg(n)?n.trim()||"0":String(n)}function Og(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){let i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}function kg(n){let t=n>>>0;De=t,je=(n-t)/4294967296>>>0}function Io(n){if(n<0){kg(-n);let[t,e]=Lf(De,je);De=t>>>0,je=e>>>0}else kg(n)}function Rf(n){let t=c2||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),je=0,De=t.getUint32(0,!0)}function af(n,t){let e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:nl(n,t)}function h2(n,t){return Qn(ko()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):nl(n,t))}function Pf(n,t){let e=2147483648&t;return e&&(t=~t>>>0,(n=1+~n>>>0)==0&&(t=t+1>>>0)),typeof(n=af(n,t))=="number"?e?-n:n:e?"-"+n:n}function Z0(n,t){return ko()?Qn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Qn(If(n,t))}function nl(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else ko()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+zg(e)+zg(n));return e}function zg(n){return n=String(n),"0000000".slice(n.length)+n}function If(n,t){if(2147483648&t)if(ko())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{let[e,i]=Lf(n,t);n="-"+nl(e,i)}else n=nl(n,t);return n}function Hc(n){if(n.length<16)Io(Number(n));else if(ko())n=BigInt(n),De=Number(n&BigInt(4294967295))>>>0,je=Number(n>>BigInt(32)&BigInt(4294967295));else{let t=+(n[0]==="-");je=De=0;let e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){let r=Number(n.slice(i,s));je*=1e6,De=1e6*De+r,De>=4294967296&&(je+=Math.trunc(De/4294967296),je>>>=0,De>>>=0)}if(t){let[i,s]=Lf(De,je);De=i,je=s}}}function Lf(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function Ei(n){return Array.prototype.slice.call(n)}function $a(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function Yi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function il(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function j0(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}function cl(n){switch(typeof n){case"bigint":return!0;case"number":return Wc(n);case"string":return f2.test(n);default:return!1}}function Go(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Wc(n)?0|n:void 0}function Q0(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Wc(n)?n>>>0:void 0}function J0(n){let t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(Hc(n),If(De,je))}function Ff(n){return n=Lo(n),Nr(n)||(Io(n),n=Pf(De,je)),n}function K0(n){var t=Lo(Number(n));return Nr(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),J0(n))}function t1(n){var t=Lo(Number(n));return Nr(t)?Qn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),ko()?Qn(ll(64,BigInt(n))):Qn(J0(n)))}function e1(n){return Nr(n)?n=Qn(Ff(n)):(n=Lo(n),Nr(n)?n=String(n):(Io(n),n=If(De,je)),n=Qn(n)),n}function p2(n){return n==null?n:typeof n=="bigint"?(of(n)?n=Number(n):(n=ll(64,n),n=of(n)?Number(n):String(n)),n):cl(n)?typeof n=="number"?Ff(n):K0(n):void 0}function Fc(n){let t=typeof n;return n==null?n:t==="bigint"?Qn(ll(64,n)):cl(n)?t==="string"?t1(n):e1(n):void 0}function n1(n){if(typeof n!="string")throw Error();return n}function hl(n){if(n!=null&&typeof n!="string")throw Error();return n}function gn(n){return n==null||typeof n=="string"?n:void 0}function Df(n,t,e,i){return n!=null&&n[Ro]===Po?n:Array.isArray(n)?((i=(e=0|n[Ut])|32&i|2&i)!==e&&sn(n,i),new t(n)):(e?2&i?((n=t[Dg])||(al((n=new t).v),n=t[Dg]=n),t=n):t=new t:t=void 0,t)}function m2(n,t,e){if(t)t:{if(!cl(t=n))throw sf("int64");switch(typeof t){case"string":t=t1(t);break t;case"bigint":t=Qn(ll(64,t));break t;default:t=e1(t)}}else t=Fc(n);return(n=t)==null?e?d2:void 0:n}function Vg(n){return n}function $d(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}function _2(n,t,e,i,s,r){return n=Df(n,i,e,r),s&&(n=Nf(n)),n}function y2(n){return[n,this.get(n)]}function Gg(){return M2||=new Ms(al([]),void 0,void 0,void 0,g2)}function Xc(n){return jn?n[jn]:void 0}function Dc(n,t){for(let e in n)!isNaN(e)&&t(n,+e,n[e])}function S2(n,t){t<100||Co(Ky,1)}function qc(n,t,e,i){let s=i!==void 0;i=!!i;var r,o=jn;!s&&zo&&o&&(r=n[o])&&Dc(r,S2),o=[];var a=n.length;let l;r=4294967295;let c=!1,h=!!(64&t),f=h?128&t?0:-1:void 0;1&t||(l=a&&n[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-f+f)),t=void 0;for(var u=0;u<a;u++){let d=n[u];if(d!=null&&(d=e(d,i))!=null)if(h&&u>=r){let p=u-f;(t??={})[p]=d}else o[u]=d}if(l)for(let d in l){if((a=l[d])==null||(a=e(a,i))==null)continue;let p;u=+d,h&&!Number.isNaN(u)&&(p=u+f)<r?o[p]=a:(t??={})[d]=a}return t&&(c?o.push(t):o[r]=t),s&&jn&&(n=Xc(n))&&n instanceof lf&&(o[jn]=(function(d){let p=new lf;return Dc(d,((v,g,m)=>{p[g]=Ei(m)})),p.da=d.da,p})(n)),o}function w2(n){return n[0]=sl(n[0]),n[1]=sl(n[1]),n}function sl(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return of(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Ut];return n.length===0&&1&t?void 0:qc(n,t,sl)}if(n!=null&&n[Ro]===Po)return i1(n);if(n instanceof $i){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(V0){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),z0(),e=k0[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=e[t>>2]+e[(3&t)<<4|l>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof Ms?n=n.size!==0?n.V(w2):void 0:void 0}return n}function i1(n){return qc(n=n.v,0|n[Ut],sl)}function Rr(n,t){return s1(n,t[0],t[1])}function s1(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Ut],Pg&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Pg)throw Error("carr");Co(t2,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&sn(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;let l=e[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(e[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return sn(n,64|s|i),n}function E2(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Ut];return n.length===0&&1&e?void 0:Hg(n,e,t)}if(n!=null&&n[Ro]===Po)return Wg(n);if(n instanceof Ms){if(2&(t=n.J))return n;if(!n.size)return;if(e=al(n.V()),n.K)for(n=0;n<e.length;n++){let i=e[n],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Ro]===Po?Wg(s):Array.isArray(s)?Hg(s,0|s[Ut],!!(32&t)):void 0,i[1]=s}return e}return n instanceof $i?n:void 0}function Hg(n,t,e){return 2&t||(!e||4096&t||16&t?n=Ho(n,t,!1,e&&!(16&t)):(ol(n,34),4&t&&Object.freeze(n))),n}function Uf(n,t,e){return n=new n.constructor(t),e&&(n.h=Ur),n.m=Ur,n}function Wg(n){let t=n.v,e=0|t[Ut];return Jn(n,e)?n:Bf(n,t,e)?Uf(n,t):Ho(t,e)}function Ho(n,t,e,i){return i??=!!(34&t),n=qc(n,t,E2,i),i=32,e&&(i|=2),sn(n,t=16769217&t|i),n}function Nf(n){let t=n.v,e=0|t[Ut];return Jn(n,e)?Bf(n,t,e)?Uf(n,t,!0):new n.constructor(Ho(t,e,!1)):n}function Wo(n){if(n.h!==Ur)return!1;var t=n.v;return ol(t=Ho(t,0|t[Ut]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function Xo(n){if(!Wo(n)&&Jn(n,0|n.v[Ut]))throw Error()}function Or(n,t){t===void 0&&(t=0|n[Ut]),32&t&&!(4096&t)&&sn(n,4096|t)}function Bf(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(sn(t,2|e),n.h=Ur,!0)}function Le(n,t,e,i,s){if((t=bs(n.v,t,e,s))!==null||i&&n.m!==Ur)return t}function bs(n,t,e,i){if(t===-1)return null;let s=t+(e?0:-1),r=n.length-1,o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function Ae(n,t,e,i){Xo(n),en(n=n.v,0|n[Ut],t,e,i)}function en(n,t,e,i,s){let r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??=0|n[Ut])>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function Er(){return e2===void 0?2:4}function Cr(n,t,e,i,s){let r=n.v,o=0|r[Ut];i=Jn(n,o)?1:i,s=!!s||i===3,i===2&&Wo(n)&&(r=n.v,o=0|r[Ut]);let a=(n=Of(r,t))===Br?7:0|n[Ut],l=kf(a,o);var c=!(4&l);if(c){4&l&&(n=Ei(n),a=0,l=Ir(l,o),o=en(r,o,t,n));let h=0,f=0;for(;h<n.length;h++){let u=e(n[h]);u!=null&&(n[f++]=u)}f<h&&(n.length=f),e=-513&(4|l),l=e&=-1025,l&=-4097}return l!==a&&(sn(n,l),2&l&&Object.freeze(n)),r1(n,l,r,o,t,i,c,s)}function r1(n,t,e,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Pr(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&sn(n,t),Object.freeze(n)):(r===2&&Pr(t)&&(n=Ei(n),l=0,t=Ir(t,i),i=en(e,i,s,n)),Pr(t)||(a||(t|=16),t!==l&&sn(n,t))),2&t||!(4096&t||16&t)||Or(e,i),n}function Of(n,t,e){return n=bs(n,t,e),Array.isArray(n)?n:Br}function kf(n,t){return 2&t&&(n|=2),1|n}function Pr(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function o1(n){return Cf(n,!0)}function a1(n){n=Ei(n);for(let t=0;t<n.length;t++){let e=n[t]=Ei(n[t]);Array.isArray(e[1])&&(e[1]=al(e[1]))}return el(n)}function Ys(n,t,e,i){Xo(n),en(n=n.v,0|n[Ut],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function qo(n,t,e){if(2&t)throw Error();let i=Vo(t),s=Of(n,e,i),r=s===Br?7:0|s[Ut],o=kf(r,t);return(2&o||Pr(o)||16&o)&&(o===r||Pr(o)||sn(s,o),s=Ei(s),r=0,o=Ir(o,t),en(n,t,e,s,i)),o&=-13,o!==r&&sn(s,o),s}function Zd(n,t){var e=K1;return Vf(zf(n=n.v),n,void 0,e)===t?t:-1}function zf(n){if(zo)return n[Wa]??(n[Wa]=new Map);if(Wa in n)return n[Wa];let t=new Map;return Object.defineProperty(n,Wa,{value:t}),t}function l1(n,t,e,i,s){let r=zf(n),o=Vf(r,n,t,e,s);return o!==i&&(o&&(t=en(n,t,o,void 0,s)),r.set(e,i)),t}function Vf(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];bs(t,a,s)!=null&&(r!==0&&(e=en(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function Gf(n,t,e){let i=0|n[Ut],s=Vo(i),r=bs(n,e,s),o;if(r!=null&&r[Ro]===Po){if(!Jn(r))return Wo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[Ut];2&a&&(o=Ho(o,a))}return o=Rr(o,t),o!==r&&en(n,i,e,o,s),o}function c1(n,t,e,i,s){let r=!1;if((i=bs(n,i,s,(o=>{let a=Df(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Jn(i)&&Or(n,t),i}function ve(n,t,e,i){let s=n.v,r=0|s[Ut];if((t=c1(s,r,t,e,i))==null)return t;if(r=0|s[Ut],!Jn(n,r)){let o=Nf(t);o!==t&&(Wo(n)&&(s=n.v,r=0|s[Ut]),r=en(s,r,e,t=o,i),Or(s,r))}return t}function h1(n,t,e,i,s,r,o,a){var l=Jn(n,e);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&Wo(n)&&(e=0|(t=n.v)[Ut]);var c=(n=Of(t,s))===Br?7:0|n[Ut],h=kf(c,e);if(a=!(4&h)){var f=n,u=e;let d=!!(2&h);d&&(u|=2);let p=!d,v=!0,g=0,m=0;for(;g<f.length;g++){let x=Df(f[g],i,!1,u);if(x instanceof i){if(!d){let y=Jn(x);p&&=!y,v&&=y}f[m++]=x}}m<g&&(f.length=m),h|=4,h=v?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(sn(n,h),2&h&&Object.freeze(n)),l&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Pr(h)&&(n=Ei(n),h=Ir(h,e),e=en(t,e,s,n)),i=n,l=h,c=0;c<i.length;c++)(f=i[c])!==(h=Nf(f))&&(i[c]=h);l|=8,sn(n,h=l=i.length?4096|l:-4097&l)}return r1(n,h,t,e,s,r,a,o)}function Ss(n,t,e){let i=n.v;return h1(n,i,0|i[Ut],t,e,Er(),!1,!0)}function u1(n){return n==null&&(n=void 0),n}function Xt(n,t,e,i,s){return Ae(n,e,i=u1(i),s),i&&!Jn(i)&&Or(n.v),n}function Qa(n,t,e,i){t:{var s=i=u1(i);Xo(n);let r=n.v,o=0|r[Ut];if(s==null){let a=zf(r);if(Vf(a,r,o,e)!==t)break t;a.set(e,0)}else o=l1(r,o,e,t);en(r,o,t,s)}i&&!Jn(i)&&Or(n.v)}function Ir(n,t){return-273&(2&t?2|n:-3&n)}function Hf(n,t,e,i){var s=i;Xo(n),n=h1(n,i=n.v,0|i[Ut],e,t,2,!0),s=s??new e,n.push(s),t=e=n===Br?7:0|n[Ut],(s=Jn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&sn(n,e),s||Or(i)}function gi(n,t,e){return Go(Le(n,t,void 0,e))}function d1(n){return(Tf?Le(n,2,void 0,void 0,Fc):Fc(Le(n,2)))??C2}function qe(n,t){return Le(n,t,void 0,void 0,Yi)??0}function ws(n,t,e){if(e!=null){if(typeof e!="number"||!Wc(e))throw sf("int32");e|=0}Ae(n,t,e)}function Gt(n,t,e){Ae(n,t,$a(e))}function Kn(n,t,e){Ys(n,t,hl(e),"")}function Uc(n,t,e){{Xo(n);let o=n.v,a=0|o[Ut];if(e==null)en(o,a,t);else{var i=n=e===Br?7:0|e[Ut],s=Pr(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=Ei(e),i=0,n=Ir(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??(Tf?1024:0),s=0;s<e.length;s++){let l=e[s],c=n1(l);Object.is(l,c)||(r&&(e=Ei(e),i=0,n=Ir(n,a),r=!1),e[s]=c)}n!==i&&(r&&(e=Ei(e),n=Ir(n,a)),sn(e,n)),en(o,a,t,e)}}}function Yc(n,t,e){Xo(n),Cr(n,t,gn,2,!0).push(n1(e))}function Wf(n,t){if(typeof n=="string")return new yo(G0(n),t);if(Array.isArray(n))return new yo(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new yo(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new yo(n,!1);if(n.constructor===$i)return t=Ef(n)||new Uint8Array(0),new yo(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new yo(n,!1);throw Error()}function Fo(n,t){let e,i=0,s=0,r=0,o=n.h,a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Lr(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function Xf(n){let t=0,e=n.g,i=e+10,s=n.h;for(;e<i;){let r=s[e++];if(t|=r,(128&r)==0)return Lr(n,e),!!(127&t)}throw Error()}function Zs(n){let t=n.h,e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Lr(n,e),s}function Ts(n){return Zs(n)>>>0}function Nc(n){var t=n.h;let e=n.g;var i=t[e],s=t[e+1];let r=t[e+2];return t=t[e+3],Lr(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function R2(n){return Zs(n)}function Lr(n,t){if(n.g=t,t>n.l)throw Error()}function f1(n,t){if(t<0)throw Error();let e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function p1(n,t){if(t==0)return Dr();var e=f1(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):l2?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Dr():new $i(e,Eo)}function m1(n,t,e,i){if(Bc.length){let s=Bc.pop();return s.o(i),s.g.init(n,t,e,i),s}return new P2(n,t,e,i)}function g1(n){n.g.clear(),n.l=-1,n.h=-1,Bc.length<100&&Bc.push(n)}function x1(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=Ts(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Cc(n){switch(n.h){case 0:n.h!=0?Cc(n):Xf(n.g);break;case 1:Lr(n=n.g,n.g+8);break;case 2:if(n.h!=2)Cc(n);else{var t=Ts(n.g);Lr(n=n.g,n.g+t)}break;case 5:Lr(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!x1(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Cc(n)}break;default:throw Error()}}function ul(n,t,e){let i=n.g.l;var s=Ts(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function qf(n){var t=Ts(n.g),e=f1(n=n.g,t);if(n=n.h,Vy){var i,s=n;(i=Yd)||(i=Yd=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(wc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),wc=!0}catch{wc=!1}}throw!wc&&(Yd=void 0),a}}else{t=(r=e)+t,e=[];let a,l=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Ar():(a=n[r++],o<194||(192&a)!=128?(r--,Ar()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Ar():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Ar()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Ar():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Ar()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Ar(),e.length>=8192&&(l=Rg(l,e),e.length=0)}r=Rg(l,e)}return r}function v1(n){let t=Ts(n.g);return p1(n.g,t)}function $c(n,t,e){var i=Ts(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}function qg(n){return n?/^\d+$/.test(n)?(Hc(n),new cf(De,je)):null:I2||=new cf(0,0)}function Yg(n){return n?/^-?\d+$/.test(n)?(Hc(n),new hf(De,je)):null:L2||=new hf(0,0)}function wo(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function Yo(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function Zc(n,t){if(t>=0)Yo(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function Yf(n){var t=De;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Do(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function xi(n,t,e){Yo(n.g,8*t+e)}function $f(n,t){return xi(n,t,2),t=n.g.end(),Do(n,t),t.push(n.h),t}function Zf(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function jc(n,t,e){xi(n,t,2),Yo(n.g,e.length),Do(n,n.g.end()),Do(n,e)}function Oc(n,t,e,i){e!=null&&(t=$f(n,t),i(e,n),Zf(n,t))}function ji(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}function Qi(n,t,e){var i=n.v;jn&&jn in i&&(i=i[jn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}function Jc(n,t){return new $o(n,t,jf)}function w1(n,t,e,i,s){Oc(n,e,C1(t,i),s)}function kr(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(f){switch(typeof f){case"boolean":return T2||=[0,void 0,!0];case"number":return f>0?void 0:f===0?A2||=[0,void 0]:[-f,void 0];case"string":return[0,f];case"object":return f}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,T1??=r,A1??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let f;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof $o?f=r:(f=D2,o--),f?.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){let u=a[l];c?e(s,l,f,c,u):t(s,l,f,u)}}return i[n]=s}function E1(n){return Array.isArray(n)?n[0]instanceof $o?n:[U2,n]:[n,void 0]}function C1(n,t){return n instanceof Nt?n.v:Array.isArray(n)?Rr(n,t):void 0}function Kf(n,t,e,i){let s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function tp(n,t,e,i,s){let r=e.g,o,a;n[t]=(l,c,h)=>r(l,c,h,a||=kr(th,Kf,tp,i).T,o||=ep(i),s)}function ep(n){let t=n[uf];if(t!=null)return t;let e=kr(th,Kf,tp,n);return t=e.ma?(i,s)=>T1(i,s,e):(i,s)=>{for(;x1(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=B2(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Cc(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=p1(a.g,l);o=void 0,a=i,l&&((o=a[jn]??(a[jn]=new lf))[r]??(o[r]=[])).push(l)}}return(i=Xc(i))&&(i.da=e.qa[Zg]),!0},n[uf]=t,n[Zg]=N2.bind(n),t}function N2(n,t,e,i){var s=this[th];let r=this[uf],o=Rr(void 0,s.T),a=Xc(n);if(a){var l=!1,c=s.ba;if(c){if(s=(h,f,u)=>{if(u.length!==0)if(c[f])for(let d of u){h=m1(d);try{l=!0,r(o,h)}finally{g1(h)}}else i?.(n,f,u)},t==null)Dc(a,s);else if(a!=null){let h=a[t];h&&s(a,t,h)}if(l){let h=0|n[Ut];if(2&h&&2048&h&&!e?.Ka)throw Error();let f=Vo(h),u=(d,p)=>{if(bs(n,d,f)!=null){if(e?.Qa===1)return;throw Error()}p!=null&&(h=en(n,h,d,p,f)),delete a[d]};t==null?Y0(o,0|o[Ut],((d,p)=>{u(d,p)})):u(t,bs(o,t,f))}}}}function B2(n){let t=(n=E1(n))[0].g;if(n=n[1]){let e=ep(n),i=kr(th,Kf,tp,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function eh(n,t,e){n[t]=e.h}function nh(n,t,e,i){let s,r,o=e.h;n[t]=(a,l,c)=>o(a,l,c,r||=kr(Kc,eh,nh,i).T,s||=R1(i))}function R1(n){let t=n[$g];if(!t){let e=kr(Kc,eh,nh,n);t=(i,s)=>P1(i,s,e),n[$g]=t}return t}function P1(n,t,e){Y0(n,0|n[Ut],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=E1(l))[0].h;if(l=l[1]){let h=R1(l),f=kr(Kc,eh,nh,l).T;l=o.ma?A1(f,h):(u,d,p)=>c(u,d,p,f,h)}else l=c;return o[a]=l}})(e,i);r?r(t,s,i):i<500||Co(rf,3)}})),(n=Xc(n))&&Dc(n,((i,s,r)=>{for(Do(t,t.g.end()),i=0;i<r.length;i++)Do(t,Ef(r[i])||new Uint8Array(0))}))}function Zo(n,t){if(Array.isArray(t)){var e=0|t[Ut];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){let r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&sn(t,n),2&n&&Object.freeze(t),t}}function Ln(n,t,e){return new $o(n,t,e)}function jo(n,t,e){return new $o(n,t,e)}function un(n,t,e){en(n,0|n[Ut],t,e,Vo(0|n[Ut]))}function I1(n,t,e){(t=Yi(t))!=null&&(xi(n,e,5),n=n.g,Rf(t),Yf(n))}function L1(n,t,e){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(ll(64,i));if(cl(i)){if(s==="string")return K0(i);if(s==="number")return Ff(i)}})(t),t!=null&&(typeof t=="string"&&Yg(t),t!=null))switch(xi(n,e,0),typeof t){case"number":n=n.g,Io(t),wo(n,De,je);break;case"bigint":e=BigInt.asUintN(64,t),e=new hf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),wo(n.g,e.h,e.g);break;default:e=Yg(t),wo(n.g,e.h,e.g)}}function F1(n,t,e){(t=Go(t))!=null&&t!=null&&(xi(n,e,0),Zc(n.g,t))}function D1(n,t,e){(t=j0(t))!=null&&(xi(n,e,0),n.g.g.push(t?1:0))}function U1(n,t,e){(t=gn(t))!=null&&jc(n,e,B0(t))}function N1(n,t,e,i,s){Oc(n,e,C1(t,i),s)}function B1(n,t,e){(t=t==null||typeof t=="string"||t instanceof $i?t:void 0)!=null&&jc(n,e,Wf(t,!0).buffer)}function O1(n,t,e){return(n.h===5||n.h===2)&&(t=qo(t,0|t[Ut],e),n.h==2?$c(n,Nc,t):t.push(Nc(n.g)),!0)}function Ji(n,t){return new df(n,t)}function Js(n,t){return(e,i)=>{{let r={ea:!0};i&&Object.assign(r,i),e=m1(e,void 0,void 0,r);try{let o=new n,a=o.v;ep(t)(a,e);var s=o}finally{g1(e)}}return s}}function ih(n){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};P1(this.v,t,kr(Kc,eh,nh,n)),Do(t,t.g.end());let e=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}function Kg(n){var t;return Qd===void 0&&(Qd=(function(){let e=null;if(!Jg)return e;try{let i=s=>s;e=Jg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=Qd)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function X2(n,...t){if(t.length===0)return Kg(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return Kg(e)}function Fe(n,t){Yc(n,3,t)}function de(n,t){Yc(n,4,t)}function vi(n,t){Hf(n,1,Gn,t)}function Ue(n,t){Yc(n,10,t)}function ye(n,t){Yc(n,15,t)}function gf(n,t){return t=t?t.clone():new ip,n.displayNamesLocale!==void 0?Ae(t,1,hl(n.displayNamesLocale)):n.displayNamesLocale===void 0&&Ae(t,1),n.maxResults!==void 0?ws(t,2,n.maxResults):"maxResults"in n&&Ae(t,2),n.scoreThreshold!==void 0?Gt(t,3,n.scoreThreshold):"scoreThreshold"in n&&Ae(t,3),n.categoryAllowlist!==void 0?Uc(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&Ae(t,4),n.categoryDenylist!==void 0?Uc(t,5,n.categoryDenylist):"categoryDenylist"in n&&Ae(t,5),t}function yx(n){let t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function hp(n,t=-1,e=""){return{categories:n.map((i=>({index:gi(i,1)??0??-1,score:qe(i,2)??0,categoryName:gn(Le(i,3))??""??"",displayName:gn(Le(i,4))??""??""}))),headIndex:t,headName:e}}function v3(n){let t={classifications:Ss(n,K2,1).map((e=>hp(ve(e,Y1,4)?.g()??[],gi(e,2)??0,gn(Le(e,3))??"")))};return(function(e){return p2(Tf?Le(e,2,void 0,void 0,Fc):Le(e,2))})(n)!=null&&(t.timestampMs=yx(d1(n))),t}function Mx(n){var t=Cr(n,3,Yi,Er()),e=Cr(n,2,Go,Er()),i=Cr(n,1,gn,Er()),s=Cr(n,9,gn,Er());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:e[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=ve(n,Jd,4)?.l())&&(r.boundingBox={originX:gi(t,1,Xs)??0,originY:gi(t,2,Xs)??0,width:gi(t,3,Xs)??0,height:gi(t,4,Xs)??0,angle:0}),ve(n,Jd,4)?.g().length)for(let o of ve(n,Jd,4).g())r.keypoints.push({x:Le(o,1,void 0,Xs,Yi)??0,y:Le(o,2,void 0,Xs,Yi)??0,score:Le(o,4,void 0,Xs,Yi)??0,label:gn(Le(o,3,void 0,Xs))??""});return r}function oh(n){let t=[];for(let e of Ss(n,Q1,1))t.push({x:qe(e,1)??0,y:qe(e,2)??0,z:qe(e,3)??0,visibility:qe(e,4)??0});return t}function Ka(n){let t=[];for(let e of Ss(n,j1,1))t.push({x:qe(e,1)??0,y:qe(e,2)??0,z:qe(e,3)??0,visibility:qe(e,4)??0});return t}function h0(n){return Array.from(n,(t=>t>127?t-256:t))}function u0(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}async function bx(){if(Tc===void 0)try{await WebAssembly.instantiate(_3),Tc=!0}catch{Tc=!1}return Tc}async function Xa(n,t=X2``){let e=await bx()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${n}_${e}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}function Sx(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function d0(n){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;await self.import(n.toString())}}function wx(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Ot(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function f0(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=wx(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function p0(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(let s of i)n.i._free(s);n.i._free(t)}function Wi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function qs(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}async function y3(n,t,e,i){return n=await(async(s,r,o,a,l)=>{if(r&&await d0(r),!self.ModuleFactory||o&&(await d0(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function tf(n,t){let e=ve(n.baseOptions,kc,1)||new kc;typeof t=="string"?(Ae(e,2,hl(t)),Ae(e,1)):t instanceof Uint8Array&&(Ae(e,1,Cf(t,!1)),Ae(e,2)),Xt(n.baseOptions,0,1,e)}function m0(n){try{let t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function Pt(n,t){n.C=Math.max(n.C,t)}function ah(n,t){n.B=new Gn,Kn(n.B,2,"PassThroughCalculator"),Fe(n.B,"free_memory"),de(n.B,"free_memory_unused_out"),Ue(t,"free_memory"),vi(t,n.B)}function Uo(n,t){Fe(n.B,t),de(n.B,t+"_unused_out")}function lh(n){n.g.addBoolToStream(!0,"free_memory",n.C)}function In(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}function g0(n,t,e){let i=n.g;if(e=In(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function x0(n,t){let e=n.g,i=In(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);let s=In(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);let r=In(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new vf(e,i,s,r)}function up(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function pl(n,t,e,i){return up(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=x0(n,!0)),e=n.u):(n.A||(n.A=x0(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function Qs(n,t,e){return up(n,t),n=In(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function ch(n,t,e){up(n,t),n.B||(n.B=In(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function dp(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}function ys(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function _f(n){var t=ys(n,1);if(!t){if(t=ys(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);let i=No(n);var e=fp(n);if(ch(e,i,Tx(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function Tx(n){let t=ys(n,2);if(!t){let e=No(n);t=Ex(n);let i=_f(n),s=Ax(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),yf(n)}return t}function No(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=In(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function Ax(n){if(n=No(n),!Ac)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Ac=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ac=n.R16F}return Ac}function fp(n){return n.l||(n.l=new Qo),n.l}function Ex(n){let t=No(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=ys(n,2);return e||(e=Qs(fp(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function yf(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function ef(n){return{...S3,fillColor:(n=n||{}).color,...n}}function _s(n,t){return n instanceof Function?n(t):n}function _0(n,t,e){return Math.max(Math.min(t,e),Math.min(Math.max(t,e),n))}function qa(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function rl(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function y0(n,t,e){if(t.R())e(t.N());else{let i=t.ka()?t.ia():t.ja();n.m=n.m??new Qo;let s=rl(n);e((n=new tn([i],t.m,!1,s.canvas,n.m,t.width,t.height)).N()),n.close()}}function M0(n,t,e,i){let s=(function(a){return a.g||(a.g=new M3),a.g})(n),r=rl(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e;pl(s,r,!0,(()=>{(function(l,c,h,f){let u=l.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.I&&(function(d,p){if(d!==p)return!1;d=d.entries(),p=p.entries();for(let[g,m]of d){d=g;let x=m;var v=p.next();if(v.done)return!1;let[y,M]=v.value;if(v=M,d!==y||x[0]!==v[0]||x[1]!==v[1]||x[2]!==v[2]||x[3]!==v[3])return!1}return!!p.next().done})(l.I,f))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j);else{l.I=f;let d=Array(1024).fill(0);f.forEach(((p,v)=>{if(p.length!==4)throw Error(`Color at index ${v} is not a four-channel value.`);d[4*v]=p[0],d[4*v+1]=p[1],d[4*v+2]=p[2],d[4*v+3]=p[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(d))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function b0(n,t,e,i){let s=rl(n),r=(function(l){return l.h||(l.h=new b3),l.h})(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;pl(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.C),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}function qi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof ImageData));case 1:return n.g.find((e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Cx(n){var t=qi(n,0);if(!t){t=Bo(n);let e=hh(n),i=new Uint8Array(n.width*n.height*4);ch(e,t,Pc(n)),t.readPixels(0,0,n.width,n.height,t.RGBA,t.UNSIGNED_BYTE,i),dp(e),t=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(t)}return t}function Pc(n){let t=qi(n,2);if(!t){let e=Bo(n);t=Ic(n);let i=qi(n,1)||Cx(n);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),Za(n)}return t}function Bo(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=In(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function hh(n){return n.l||(n.l=new Qo),n.l}function Ic(n){let t=Bo(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=qi(n,2);return e||(e=Qs(hh(n),t),n.g.push(e),n.m=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Za(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function S0(n){let t=Bo(n);return pl(hh(n),t,!0,(()=>(function(e,i){let s=e.canvas;if(s.width===e.width&&s.height===e.height)return i();let r=s.width,o=s.height;return s.width=e.width,s.height=e.height,e=i(),s.width=r,s.height=o,e})(n,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}function Ci(...n){return n.map((([t,e])=>({start:t,end:e})))}async function ge(n,t,e){return(async function(i,s,r,o){return y3(i,s,r,o)})(n,e.canvas??(Sx()?void 0:document.createElement("canvas")),t,e)}function Rx(n,t,e,i){if(n.U){let r=new J1;if(e?.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Gt(r,1,(s.left+s.right)/2),Gt(r,2,(s.top+s.bottom)/2),Gt(r,4,s.right-s.left),Gt(r,3,s.bottom-s.top)}else Gt(r,1,.5),Gt(r,2,.5),Gt(r,4,1),Gt(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Gt(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){let[o,a]=wx(t);e=qe(r,3)*a/o,s=qe(r,4)*o/a,Gt(r,4,e),Gt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function Pi(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Rx(n,t,e,n.C+1)}function Ki(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Rx(n,t,e,i)}function Oo(n,t,e,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new tn([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}function A0(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function E0(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function C0(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function R0(n,t=!0){let e=[];for(let s of n){var i=sh(s);n=[];for(let r of i.g())i=t&&gi(r,1)!=null?gi(r,1)??0:-1,n.push({score:qe(r,2)??0,index:i,categoryName:gn(Le(r,3))??""??"",displayName:gn(Le(r,4))??""??""});e.push(n)}return e}function P0(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}function I0(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function L0(n){try{if(!n.D)return n.h;n.D(n.h)}finally{lh(n)}}function Ec(n,t){n=fl(n),t.push(oh(n))}function T3(n){let t=(function(e){return Ss(e,Gn,1)})(n.ca()).filter((e=>(gn(Le(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ve(t[0],ni,7)?.j()?.g()??new Map).forEach(((e,i)=>{n.u[Number(i)]=gn(Le(e,1))??""}))}function F0(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function D0(n){try{let t=new Mf(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{lh(n)}}function U0(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function N0(n){try{let t=new Sf(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{lh(n)}}var Ao,wc,Yd,Vy,Gy,Hy,nf,Wy,Pg,wf,Tf,Lg,k0,Ya,qy,V0,Fg,Yy,Eo,$i,Zy,jy,zo,Qy,Dg,Wa,jn,Jy,Ky,rf,t2,Ro,Ug,X0,q0,Ut,Br,Ng,Po,Ur,Lc,e2,$0,n2,Bg,i2,Gc,of,s2,r2,o2,a2,l2,c2,De,je,ll,u2,Nr,Wc,Lo,d2,f2,g2,x2,ja,v2,Ms,M2,lf,b2,T2,A2,C2,Xs,yo,Xg,P2,Bc,cf,I2,hf,L2,jf,_1,Qf,Jf,y1,M1,F2,Qc,b1,S1,Nt,$o,D2,U2,Kc,th,uf,$g,Zg,T1,A1,O2,k2,Qe,z2,np,V2,js,jd,G2,hn,dl,So,Ye,Fr,Sn,$s,Ce,cn,Xe,k1,H2,W2,ti,df,jg,Qg,Qd,Jg,z1,q2,V1,G1,H1,t0,W1,X1,ni,nn,e0,Gn,Ja,n0,i0,ii,q1,Y2,$2,Y1,$1,sh,Z2,j2,Jd,Z1,j1,To,Q1,fl,Q2,J2,J1,K2,t3,s0,e3,n3,K1,i3,ip,tx,r0,s3,o0,Rc,kc,ze,ex,Je,rh,sp,r3,o3,nx,ix,ff,a3,Mo,sx,l3,rx,rp,op,ox,a0,ax,ap,lx,c3,h3,u3,cx,hx,ux,lp,pf,dx,d3,fx,f3,px,l0,mx,p3,cp,gx,Kd,c0,m3,xx,mf,vx,g3,_x,x3,Tc,_3,bo,xf,vf,Qo,M3,b3,Ac,tn,v0,S3,zn,mn,w0,w3,T0,Ri,ei,fi,pp,mp,gp,Px,xp,vp,Ix,_p,Lx,Fx,ke,yp,Yn,Pn,Dx,Ie,pi,$n,Mf,Vn,bf,Xi,mi,Sf,Zn,Ux=wg(()=>{Ao=typeof self<"u"?self:{};Vy=typeof TextDecoder<"u",Hy=typeof TextEncoder<"u";Wy=tl(610401301,!1),Pg=tl(748402147,!0),wf=tl(824648567,!0),Tf=tl(824656860,tl(1,!0));Lg=Ao.navigator;nf=Lg&&Lg.userAgentData||null,zc[" "]=function(){};k0={},Ya=null;qy=typeof Uint8Array<"u",V0=!(!(Wy&&nf&&nf.brands.length>0)&&(Ig().indexOf("Trident")!=-1||Ig().indexOf("MSIE")!=-1))&&typeof btoa=="function",Fg=/[-_.]/g,Yy={"-":"+",_:"/",".":"="};Eo={};$i=class{h(){return new Uint8Array(Ef(this)||0)}constructor(n,t){if(H0(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};zo=typeof Symbol=="function"&&typeof Symbol()=="symbol";Qy=Zi("jas",void 0,!0),Dg=Zi(void 0,"0di"),Wa=Zi(void 0,"1oa"),jn=Zi(void 0,Symbol()),Jy=Zi(void 0,"0ub"),Ky=Zi(void 0,"0ubs"),rf=Zi(void 0,"0ubsb"),t2=Zi(void 0,"0actk"),Ro=Zi("m_m","Pa",!0),Ug=Zi(),X0={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},q0=Object.defineProperties,Ut=zo?Qy:"Ga",Ng=[];sn(Ng,7),Br=Object.freeze(Ng);Po={};Ur={};Lc=class{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},e2=Object.freeze({});$0={};n2=Vc((n=>typeof n=="number")),Bg=Vc((n=>typeof n=="string")),i2=Vc((n=>typeof n=="boolean")),Gc=typeof Ao.BigInt=="function"&&typeof Ao.BigInt(0)=="bigint";of=Vc((n=>Gc?n>=r2&&n<=a2:n[0]==="-"?Og(n,s2):Og(n,o2))),s2=Number.MIN_SAFE_INTEGER.toString(),r2=Gc?BigInt(Number.MIN_SAFE_INTEGER):void 0,o2=Number.MAX_SAFE_INTEGER.toString(),a2=Gc?BigInt(Number.MAX_SAFE_INTEGER):void 0;l2=typeof Uint8Array.prototype.slice=="function",De=0,je=0;ll=typeof BigInt=="function"?BigInt.asIntN:void 0,u2=typeof BigInt=="function"?BigInt.asUintN:void 0,Nr=Number.isSafeInteger,Wc=Number.isFinite,Lo=Math.trunc,d2=Qn(0);f2=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;g2={},x2=(function(){try{return zc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),ja=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}},v2=x2?(Object.setPrototypeOf(ja.prototype,Map.prototype),Object.defineProperties(ja.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ja):class extends Map{constructor(){super()}};Ms=class extends v2{constructor(n,t,e=Vg,i=Vg){super(),this.J=0|n[Ut],this.K=t,this.S=e,this.fa=this.K?_2:i;for(let s=0;s<n.length;s++){let r=n[s],o=e(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return el(Array.from(super.entries(),n))}clear(){$d(this),super.clear()}delete(n){return $d(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new Lc(n,y2,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new Lc(n,Ms.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return $d(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){let t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);let t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};Ms.prototype.toJSON=void 0;lf=class{},b2={Ka:!0};C2=Qn(0),Xs={};yo=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};Xg=[];P2=class{constructor(n,t,e,i){if(Xg.length){let s=Xg.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Wf(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},Bc=[];cf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};hf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};jf=ji(),_1=ji(),Qf=ji(),Jf=ji(),y1=ji(),M1=ji(),F2=ji(),Qc=ji(),b1=ji(),S1=ji();Nt=class{constructor(n,t){this.v=s1(n,t,void 0,2048)}toJSON(){return i1(this)}j(){var n=p3,t=this.v,e=n.g,i=jn;if(zo&&i&&t[i]?.[e]!=null&&Co(Jy,3),t=n.g,Ug&&jn&&Ug===void 0&&(i=(e=this.v)[jn])&&(i=i.da))try{i(e,t,b2)}catch(s){O0(s)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){let n=this.v,t=0|n[Ut];return Bf(this,n,t)?Uf(this,n,!0):new this.constructor(Ho(n,t,!1))}};Nt.prototype[Ro]=Po,Nt.prototype.toString=function(){return this.v.toString()};$o=class{constructor(n,t,e){this.g=n,this.h=t,n=jf,this.l=!!n&&e===n||!1}};D2=Jc((function(n,t,e,i,s){return n.h===2&&(ul(n,Gf(t,i,e),s),!0)}),w1),U2=Jc((function(n,t,e,i,s){return n.h===2&&(ul(n,Gf(t,i,e),s),!0)}),w1),Kc=Symbol(),th=Symbol(),uf=Symbol(),$g=Symbol(),Zg=Symbol();O2=Qn(0);k2=Jc((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=Ei(n=ul(n,Rr([void 0,void 0],i),s)),s=Vo(i=0|t[Ut]),2&i)throw Error();let r=bs(t,e,s);if(r instanceof Ms)(2&r.J)!=0?(r=r.V(),r.push(n),en(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Ut];8192&o||sn(r,o|=8192),2&o&&(r=a1(r),en(t,i,e,r,s)),r.push(n)}else en(t,i,e,el([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Ms)t.forEach(((r,o)=>{Oc(n,e,Rr([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Oc(n,e,Rr(o,i),s)}el(t)}}));Qe=Ln((function(n,t,e){return n.h===5&&(un(t,e,Nc(n.g)),!0)}),I1,Qc),z2=jo(O1,(function(n,t,e){if((t=Zo(Yi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(xi(i,s,5),i=i.g,Rf(r),Yf(i))}}),Qc),np=jo(O1,(function(n,t,e){if((t=Zo(Yi,t))!=null&&t.length){xi(n,e,2),Yo(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Rf(t[i]),Yf(e)}}),Qc),V2=Ln((function(n,t,e){return n.h===5&&(un(t,e,(n=Nc(n.g))===0?void 0:n),!0)}),I1,Qc),js=Ln((function(n,t,e){return wf?(n.h!==0?n=!1:(un(t,e,Fo(n.g,Z0)),n=!0),n):n.h===0&&(un(t,e,Fo(n.g,Pf)),!0)}),L1,M1),jd=Ln((function(n,t,e){return wf?(n.h!==0?t=!1:(un(t,e,(n=Fo(n.g,Z0))===O2?void 0:n),t=!0),t):n.h===0&&(un(t,e,(n=Fo(n.g,Pf))===0?void 0:n),!0)}),L1,M1),G2=Ln((function(n,t,e){return wf?(n.h!==0?n=!1:(un(t,e,Fo(n.g,h2)),n=!0),n):n.h===0&&(un(t,e,Fo(n.g,af)),!0)}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(u2(64,i));if(cl(i)){if(s==="string")return s=Lo(Number(i)),Nr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Hc(i),i=nl(De,je))),i;if(s==="number")return(i=Lo(i))>=0&&Nr(i)||(Io(i),i=af(De,je)),i}})(t),t!=null&&(typeof t=="string"&&qg(t),t!=null))switch(xi(n,e,0),typeof t){case"number":n=n.g,Io(t),wo(n,De,je);break;case"bigint":e=BigInt.asUintN(64,t),e=new cf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),wo(n.g,e.h,e.g);break;default:e=qg(t),wo(n.g,e.h,e.g)}}),F2),hn=Ln((function(n,t,e){return n.h===0&&(un(t,e,Zs(n.g)),!0)}),F1,Jf),dl=jo((function(n,t,e){return(n.h===0||n.h===2)&&(t=qo(t,0|t[Ut],e),n.h==2?$c(n,Zs,t):t.push(Zs(n.g)),!0)}),(function(n,t,e){if((t=Zo(Go,t))!=null&&t.length){e=$f(n,e);for(let i=0;i<t.length;i++)Zc(n.g,t[i]);Zf(n,e)}}),Jf),So=Ln((function(n,t,e){return n.h===0&&(un(t,e,(n=Zs(n.g))===0?void 0:n),!0)}),F1,Jf),Ye=Ln((function(n,t,e){return n.h===0&&(un(t,e,Xf(n.g)),!0)}),D1,_1),Fr=Ln((function(n,t,e){return n.h===0&&(un(t,e,(n=Xf(n.g))===!1?void 0:n),!0)}),D1,_1),Sn=jo((function(n,t,e){return n.h===2&&(n=qf(n),qo(t,0|t[Ut],e).push(n),!0)}),(function(n,t,e){if((t=Zo(gn,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&jc(i,s,B0(r))}}),Qf),$s=Ln((function(n,t,e){return n.h===2&&(un(t,e,(n=qf(n))===""?void 0:n),!0)}),U1,Qf),Ce=Ln((function(n,t,e){return n.h===2&&(un(t,e,qf(n)),!0)}),U1,Qf),cn=(function(n,t,e=jf){return new $o(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Rr(void 0,i),qo(t,0|t[Ut],e).push(i),ul(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)N1(n,t[r],e,i,s);1&(n=0|t[Ut])||sn(t,1|n)}})),Xe=Jc((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Ut];return l1(t,o,r,e,Vo(o)),ul(n,t=Gf(t,i,e),s),!0}),N1),k1=Ln((function(n,t,e){return n.h===2&&(un(t,e,v1(n)),!0)}),B1,b1),H2=jo((function(n,t,e){return(n.h===0||n.h===2)&&(t=qo(t,0|t[Ut],e),n.h==2?$c(n,Ts,t):t.push(Ts(n.g)),!0)}),(function(n,t,e){if((t=Zo(Q0,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(xi(i,s,0),Yo(i.g,r))}}),y1),W2=Ln((function(n,t,e){return n.h===0&&(un(t,e,(n=Ts(n.g))===0?void 0:n),!0)}),(function(n,t,e){(t=Q0(t))!=null&&t!=null&&(xi(n,e,0),Yo(n.g,t))}),y1),ti=Ln((function(n,t,e){return n.h===0&&(un(t,e,Zs(n.g)),!0)}),(function(n,t,e){(t=Go(t))!=null&&(t=parseInt(t,10),xi(n,e,0),Zc(n.g,t))}),S1),df=class{constructor(t,e){var i=ni;this.g=t,this.h=e,this.m=ve,this.j=Xt,this.defaultValue=void 0,this.l=i.Oa!=null?$0:void 0}register(){zc(this)}};jg=class extends Nt{constructor(n){super(n)}},Qg=[0,$s,Ln((function(n,t,e){return n.h===2&&(un(t,e,(n=v1(n))===Dr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof Nt){let i=t.Ra;return void(i?(t=i(t),t!=null&&jc(n,e,Wf(t,!0).buffer)):Co(rf,3))}if(Array.isArray(t))return void Co(rf,3)}B1(n,t,e)}),b1)],Jg=globalThis.trustedTypes;z1=[0,hn,ti,Ye,-1,dl,ti,-1,Ye],q2=class extends Nt{constructor(n){super(n)}},V1=[0,Ye,Ce,Ye,ti,-1,jo((function(n,t,e){return(n.h===0||n.h===2)&&(t=qo(t,0|t[Ut],e),n.h==2?$c(n,R2,t):t.push(Zs(n.g)),!0)}),(function(n,t,e){if((t=Zo(Go,t))!=null&&t.length){e=$f(n,e);for(let i=0;i<t.length;i++)Zc(n.g,t[i]);Zf(n,e)}}),S1),Ce,-1,[0,Ye,-1],ti,Ye,-1],G1=[0,3,Ye,-1,2,[0,hn],[0,ti,Ye],[0,Ce,-1],[0]],H1=[0,Ce,-2],t0=class extends Nt{constructor(n){super(n)}},W1=[0],X1=[0,hn,Ye,1,Ye,-4],ni=class extends Nt{constructor(n){super(n,2)}},nn={};nn[336783863]=[0,Ce,Ye,-1,hn,[0,[1,2,3,4,5,6,7,8,9],Xe,W1,Xe,V1,Xe,H1,Xe,X1,Xe,z1,Xe,[0,Ce,-2],Xe,[0,Ce,ti],Xe,G1,Xe,[0,ti,-1,Ye]],[0,Ce],Ye,[0,[1,3],[2,4],Xe,[0,dl],-1,Xe,[0,Sn],-1,cn,[0,Ce,-1]],Ce];e0=[0,jd,-1,Fr,-3,jd,dl,$s,So,jd,-1,Fr,So,Fr,-2,$s];Gn=class extends Nt{constructor(n){super(n,500)}o(n){return Xt(this,0,7,n)}},Ja=[-1,{}],n0=[0,Ce,1,Ja],i0=[0,Ce,Sn,Ja];ii=class extends Nt{constructor(n){super(n,500)}o(n){return Xt(this,0,1001,n)}},q1=[-500,cn,[-500,$s,-1,Sn,-3,[-2,nn,Ye],cn,Qg,So,-1,n0,i0,cn,[0,$s,Fr],$s,e0,So,Sn,987,Sn],4,cn,[-500,Ce,-1,[-1,{}],998,Ce],cn,[-500,Ce,Sn,-1,[-2,{},Ye],997,Sn,-1],So,cn,[-500,Ce,Sn,Ja,998,Sn],Sn,So,n0,i0,cn,[0,$s,-1,Ja],Sn,-2,e0,$s,-1,Fr,[0,Fr,W2],978,Ja,cn,Qg];ii.prototype.g=ih(q1);Y2=Js(ii,q1),$2=class extends Nt{constructor(n){super(n)}},Y1=class extends Nt{constructor(n){super(n)}g(){return Ss(this,$2,1)}},$1=[0,cn,[0,hn,Qe,Ce,-1]],sh=Js(Y1,$1),Z2=class extends Nt{constructor(n){super(n)}},j2=class extends Nt{constructor(n){super(n)}},Jd=class extends Nt{constructor(n){super(n)}l(){return ve(this,Z2,2)}g(){return Ss(this,j2,5)}},Z1=Js(class extends Nt{constructor(n){super(n)}},[0,Sn,dl,np,[0,ti,[0,hn,-3],[0,Qe,-3],[0,hn,-1,[0,cn,[0,hn,-2]]],cn,[0,Qe,-1,Ce,Qe]],Ce,-1,js,cn,[0,hn,Qe],Sn,js]),j1=class extends Nt{constructor(n){super(n)}},To=Js(class extends Nt{constructor(n){super(n)}},[0,cn,[0,Qe,-4]]),Q1=class extends Nt{constructor(n){super(n)}},fl=Js(class extends Nt{constructor(n){super(n)}},[0,cn,[0,Qe,-4]]),Q2=class extends Nt{constructor(n){super(n)}},J2=[0,hn,-1,np,ti],J1=class extends Nt{constructor(n){super(n)}};J1.prototype.g=ih([0,Qe,-4,js]);K2=class extends Nt{constructor(n){super(n)}},t3=Js(class extends Nt{constructor(n){super(n)}},[0,cn,[0,1,hn,Ce,$1],js]),s0=class extends Nt{constructor(n){super(n)}},e3=class extends Nt{constructor(n){super(n)}na(){let n=Le(this,1,void 0,void 0,o1);return n??Dr()}},n3=class extends Nt{constructor(n){super(n)}},K1=[1,2],i3=Js(class extends Nt{constructor(n){super(n)}},[0,cn,[0,K1,Xe,[0,np],Xe,[0,k1],hn,Ce],js]),ip=class extends Nt{constructor(n){super(n)}},tx=[0,Ce,hn,Qe,Sn,-1],r0=class extends Nt{constructor(n){super(n)}},s3=[0,Ye,-1],o0=class extends Nt{constructor(n){super(n)}},Rc=[1,2,3,4,5,6],kc=class extends Nt{constructor(n){super(n)}g(){return Le(this,1,void 0,void 0,o1)!=null}l(){return gn(Le(this,2))!=null}},ze=class extends Nt{constructor(n){super(n)}g(){return j0(Le(this,2))??!1}},ex=[0,k1,Ce,[0,hn,js,-1],[0,G2,js]],Je=[0,ex,Ye,[0,Rc,Xe,X1,Xe,V1,Xe,z1,Xe,W1,Xe,H1,Xe,G1],ti],rh=class extends Nt{constructor(n){super(n)}},sp=[0,Je,Qe,-1,hn],r3=Ji(502141897,rh);nn[502141897]=sp;o3=Js(class extends Nt{constructor(n){super(n)}},[0,[0,ti,-1,z2,H2],J2]),nx=class extends Nt{constructor(n){super(n)}},ix=class extends Nt{constructor(n){super(n)}},ff=[0,Je,Qe,[0,Je],Ye],a3=Ji(508968150,ix);nn[508968150]=[0,Je,sp,ff,Qe,[0,[0,ex]]],nn[508968149]=ff;Mo=class extends Nt{constructor(n){super(n)}l(){return ve(this,ip,2)}g(){Ae(this,2)}},sx=[0,Je,tx];nn[478825465]=sx;l3=class extends Nt{constructor(n){super(n)}},rx=class extends Nt{constructor(n){super(n)}},rp=class extends Nt{constructor(n){super(n)}},op=class extends Nt{constructor(n){super(n)}},ox=class extends Nt{constructor(n){super(n)}},a0=[0,Je,[0,Je],sx,-1],ax=[0,Je,Qe,hn],ap=[0,Je,Qe],lx=[0,Je,ax,ap,Qe],c3=Ji(479097054,ox);nn[479097054]=[0,Je,lx,a0],nn[463370452]=a0,nn[464864288]=ax;h3=Ji(462713202,op);nn[462713202]=lx,nn[474472470]=ap;u3=class extends Nt{constructor(n){super(n)}},cx=class extends Nt{constructor(n){super(n)}},hx=class extends Nt{constructor(n){super(n)}},ux=class extends Nt{constructor(n){super(n)}},lp=[0,Je,Qe,-1,hn],pf=[0,Je,Qe,Ye];ux.prototype.g=ih([0,Je,ap,[0,Je],sp,ff,lp,pf]);dx=class extends Nt{constructor(n){super(n)}},d3=Ji(456383383,dx);nn[456383383]=[0,Je,tx];fx=class extends Nt{constructor(n){super(n)}},f3=Ji(476348187,fx);nn[476348187]=[0,Je,s3];px=class extends Nt{constructor(n){super(n)}},l0=class extends Nt{constructor(n){super(n)}},mx=[0,ti,-1],p3=Ji(458105876,class extends Nt{constructor(n){super(n)}g(){let n;var t=this.v;let e=0|t[Ut];return n=Jn(this,e),t=(function(i,s,r,o){var a=l0;!o&&Wo(i)&&(r=0|(s=i.v)[Ut]);var l=bs(s,2);if(i=!1,l==null){if(o)return Gg();l=[]}else if(l.constructor===Ms){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Ut])):l=[];if(o){if(!l.length)return Gg();i||(i=!0,al(l))}else i&&(i=!1,el(l),l=a1(l));return!i&&32&r&&ol(l,32),r=en(s,r,2,o=new Ms(l,a,m2,void 0)),i||Or(s,r),o})(this,t,e,n),!n&&l0&&(t.ra=!0),t}});nn[458105876]=[0,mx,k2,[!0,js,[0,Ce,-1,Sn]],[0,dl,Ye,ti]];cp=class extends Nt{constructor(n){super(n)}},gx=Ji(458105758,cp);nn[458105758]=[0,Je,Ce,mx];Kd=class extends Nt{constructor(n){super(n)}},c0=[0,V2,-1,Fr],m3=class extends Nt{constructor(n){super(n)}},xx=class extends Nt{constructor(n){super(n)}},mf=[1,2];xx.prototype.g=ih([0,mf,Xe,c0,Xe,[0,cn,c0]]);vx=class extends Nt{constructor(n){super(n)}},g3=Ji(443442058,vx);nn[443442058]=[0,Je,Ce,hn,Qe,Sn,-1,Ye,Qe],nn[514774813]=lp;_x=class extends Nt{constructor(n){super(n)}},x3=Ji(516587230,_x);nn[516587230]=[0,Je,lp,pf,Qe],nn[518928384]=pf;_3=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);bo=class{};bo.forVisionTasks=function(n){return Xa("vision",n)},bo.forTextTasks=function(n){return Xa("text",n)},bo.forGenAiExperimentalTasks=function(n){return Xa("genai_experimental",n)},bo.forGenAiTasks=function(n){return Xa("genai",n)},bo.forAudioTasks=function(n){return Xa("audio",n)},bo.isSimdSupported=function(){return bx()};xf=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){let e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ve(this.baseOptions,kc,1)?.g()||ve(this.baseOptions,kc,1)?.l()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ve(i.baseOptions,o0,3);if(!r){var o=r=new o0,a=new t0;Qa(o,4,Rc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new q2,Qa(s,2,Rc,o)):(s=r,o=new t0,Qa(s,4,Rc,o))),Xt(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),tf(this,"/model.dat"),this.m(),this.L()}));if(e.modelAssetBuffer instanceof Uint8Array)tf(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(e.modelAssetBuffer).then((i=>{tf(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=Y2(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,m0(this)}finishProcessing(){this.g.finishProcessing(),m0(this)}close(){this.B=void 0,this.g.closeGraph()}};xf.prototype.close=xf.prototype.close;vf=class{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};Qo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=In(n.createProgram(),"Failed to create WebGL program"),this.X=g0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=g0(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},M3=class extends Qo{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.C=Qs(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=Qs(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.P=In(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=In(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=In(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.M,0),n.uniform1i(this.P,1),n.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},b3=class extends Qo{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=Qs(this,n),n.activeTexture(n.TEXTURE2),this.C=Qs(this,n)}m(){super.m();let n=this.g;this.M=In(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=In(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=In(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.I,0),n.uniform1i(this.M,1),n.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};tn=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--v0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!ys(this,0)}ka(){return!!ys(this,1)}R(){return!!ys(this,2)}ja(){return(t=ys(n=this,0))||(t=_f(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return _f(this)}N(){return Tx(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=No(this),s=fp(this);i.activeTexture(i.TEXTURE1),e=Qs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);let r=Ax(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ch(s,i,e),pl(s,i,!1,(()=>{Ex(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),yf(this)})),dp(s),yf(this)}}n.push(e)}return new tn(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&No(this).deleteTexture(ys(this,2)),v0=-1}};tn.prototype.close=tn.prototype.close,tn.prototype.clone=tn.prototype.clone,tn.prototype.getAsWebGLTexture=tn.prototype.N,tn.prototype.getAsFloat32Array=tn.prototype.ia,tn.prototype.getAsUint8Array=tn.prototype.ja,tn.prototype.hasWebGLTexture=tn.prototype.R,tn.prototype.hasFloat32Array=tn.prototype.ka,tn.prototype.hasUint8Array=tn.prototype.Fa;v0=250,S3={color:"white",lineWidth:4,radius:6};zn=class{constructor(n,t){typeof CanvasRenderingContext2D<"u"&&n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=t):this.j=n}ya(n,t){if(n){var e=qa(this);t=ef(t),e.save();var i=e.canvas,s=0;for(let r of n)e.fillStyle=_s(t.fillColor,{index:s,from:r}),e.strokeStyle=_s(t.color,{index:s,from:r}),e.lineWidth=_s(t.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,_s(t.radius,{index:s,from:r}),0,2*Math.PI),e.fill(n),e.stroke(n),++s;e.restore()}}xa(n,t,e){if(n&&t){var i=qa(this);e=ef(e),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=n[o.start];let a=n[o.end];t&&a&&(i.strokeStyle=_s(e.color,{index:r,from:t,to:a}),i.lineWidth=_s(e.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(n,t){let e=qa(this);t=ef(t),e.save(),e.beginPath(),e.lineWidth=_s(t.lineWidth,{}),e.strokeStyle=_s(t.color,{}),e.fillStyle=_s(t.fillColor,{}),e.moveTo(n.originX,n.originY),e.lineTo(n.originX+n.width,n.originY),e.lineTo(n.originX+n.width,n.originY+n.height),e.lineTo(n.originX,n.originY+n.height),e.lineTo(n.originX,n.originY),e.stroke(),e.fill(),e.restore()}va(n,t,e=[0,0,0,255]){this.l?(function(i,s,r,o){let a=rl(i);y0(i,s,(l=>{M0(i,l,r,o),(l=qa(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,e,t):M0(this,n.N(),e,t)}wa(n,t,e){this.l?(function(i,s,r,o){let a=rl(i);y0(i,s,(l=>{b0(i,l,r,o),(l=qa(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,t,e):b0(this,n.N(),t,e)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};zn.prototype.close=zn.prototype.close,zn.prototype.drawConfidenceMask=zn.prototype.wa,zn.prototype.drawCategoryMask=zn.prototype.va,zn.prototype.drawBoundingBox=zn.prototype.ua,zn.prototype.drawConnectors=zn.prototype.xa,zn.prototype.drawLandmarks=zn.prototype.ya,zn.lerp=function(n,t,e,i,s){return _0(i*(1-(n-t)/(e-t))+s*(1-(e-n)/(e-t)),i,s)},zn.clamp=_0;mn=class{constructor(n,t,e,i,s,r,o){this.g=n,this.j=t,this.m=e,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--w0===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!qi(this,0)}la(){return!!qi(this,1)}R(){return!!qi(this,2)}Ca(){return Cx(this)}Ba(){var n=qi(this,1);return n||(Pc(this),Ic(this),n=S0(this),Za(this),this.g.push(n),this.j=!0),n}N(){return Pc(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Bo(this),s=hh(this);i.activeTexture(i.TEXTURE1),e=Qs(s,i),i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ch(s,i,e),pl(s,i,!1,(()=>{Ic(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Za(this)})),dp(s),Za(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Pc(this),Ic(this),e=S0(this),Za(this)}n.push(e)}return new mn(n,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&qi(this,1).close(),this.m&&Bo(this).deleteTexture(qi(this,2)),w0=-1}};mn.prototype.close=mn.prototype.close,mn.prototype.clone=mn.prototype.clone,mn.prototype.getAsWebGLTexture=mn.prototype.N,mn.prototype.getAsImageBitmap=mn.prototype.Ba,mn.prototype.getAsImageData=mn.prototype.Ca,mn.prototype.hasWebGLTexture=mn.prototype.R,mn.prototype.hasImageBitmap=mn.prototype.la,mn.prototype.hasImageData=mn.prototype.Ea;w0=250;w3=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((T0=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Sx()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){let e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ot(this,i||"input_audio",(r=>{Ot(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Wi(this,"__graph_config__",(t=>{n(t)})),Ot(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Ot(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Ot(this,t,(i=>{let[s,r]=f0(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Ot(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Ot(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Ot(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Ot(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Ot(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Ot(this,t,(i=>{Ot(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Ot(this,t,(i=>{p0(this,Object.keys(n),(s=>{p0(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Ot(this,e,(s=>{Ot(this,t,(r=>{let o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Ot(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)Ot(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Ot(this,t,(e=>{Ot(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Ot(this,e,(i=>{Ot(this,t,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)Ot(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){Wi(this,n,t),Ot(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){qs(this,n,t),Ot(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){Wi(this,n,t),Ot(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){qs(this,n,t),Ot(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){Wi(this,n,t),Ot(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){qs(this,n,t),Ot(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){Wi(this,n,t),Ot(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){qs(this,n,t),Ot(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){Wi(this,n,t),Ot(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){qs(this,n,t),Ot(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){Wi(this,n,t),Ot(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){qs(this,n,t),Ot(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){Wi(this,n,t),Ot(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){qs(this,n,t),Ot(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Wi(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Ot(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends T0{get ga(){return this.i}pa(n,t,e){Ot(this,t,(i=>{let[s,r]=f0(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){Wi(this,n,t),Ot(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){qs(this,n,t),Ot(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}})),Ri=class extends w3{};ei=class extends xf{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new Qo}l(n,t=!0){if("runningMode"in n&&Ae(this.baseOptions,2,il(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};ei.prototype.close=ei.prototype.close;fi=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Xt(n=this.h=new rh,0,1,t=new ze),Gt(this.h,2,.5),Gt(this.h,3,.3)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Gt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Gt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},Pi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ki(this,n,e,t),this.j}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"norm_rect_in"),ye(n,"detections");let t=new ni;Qi(t,r3,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect_in"),de(e,"DETECTIONS:detections"),e.o(t),vi(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Z1(r),this.j.detections.push(Mx(i));Pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};fi.prototype.detectForVideo=fi.prototype.G,fi.prototype.detect=fi.prototype.F,fi.prototype.setOptions=fi.prototype.o,fi.createFromModelPath=async function(n,t){return ge(fi,n,{baseOptions:{modelAssetPath:t}})},fi.createFromModelBuffer=function(n,t){return ge(fi,n,{baseOptions:{modelAssetBuffer:t}})},fi.createFromOptions=function(n,t){return ge(fi,n,t)};pp=Ci([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),mp=Ci([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),gp=Ci([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Px=Ci([474,475],[475,476],[476,477],[477,474]),xp=Ci([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),vp=Ci([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Ix=Ci([469,470],[470,471],[471,472],[472,469]),_p=Ci([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Lx=[...pp,...mp,...gp,...xp,...vp,..._p],Fx=Ci([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);ke=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Xt(n=this.h=new ix,0,1,t=new ze),this.A=new nx,Xt(this.h,0,3,this.A),this.u=new rh,Xt(this.h,0,2,this.u),ws(this.u,4,1),Gt(this.u,2,.5),Gt(this.A,2,.5),Gt(this.h,4,.5)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"numFaces"in n&&ws(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Gt(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Gt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Gt(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return A0(this),Pi(this,n,t),this.j}G(n,t,e){return A0(this),Ki(this,n,e,t),this.j}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"norm_rect"),ye(n,"face_landmarks");let t=new ni;Qi(t,a3,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),de(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),vi(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=fl(r),this.j.faceLandmarks.push(oh(i));Pt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Pt(this,i)})),this.outputFaceBlendshapes&&(ye(n,"blendshapes"),de(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=sh(r),this.j.faceBlendshapes.push(hp(i.g()??[]));Pt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Pt(this,i)}))),this.outputFacialTransformationMatrixes&&(ye(n,"face_geometry"),de(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ve(i=o3(r),Q2,2))&&this.j.facialTransformationMatrixes.push({rows:gi(i,1)??0??0,columns:gi(i,2)??0??0,data:Cr(i,3,Yi,Er()).slice()??[]});Pt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Pt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ke.prototype.detectForVideo=ke.prototype.G,ke.prototype.detect=ke.prototype.F,ke.prototype.setOptions=ke.prototype.o,ke.createFromModelPath=function(n,t){return ge(ke,n,{baseOptions:{modelAssetPath:t}})},ke.createFromModelBuffer=function(n,t){return ge(ke,n,{baseOptions:{modelAssetBuffer:t}})},ke.createFromOptions=function(n,t){return ge(ke,n,t)},ke.FACE_LANDMARKS_LIPS=pp,ke.FACE_LANDMARKS_LEFT_EYE=mp,ke.FACE_LANDMARKS_LEFT_EYEBROW=gp,ke.FACE_LANDMARKS_LEFT_IRIS=Px,ke.FACE_LANDMARKS_RIGHT_EYE=xp,ke.FACE_LANDMARKS_RIGHT_EYEBROW=vp,ke.FACE_LANDMARKS_RIGHT_IRIS=Ix,ke.FACE_LANDMARKS_FACE_OVAL=_p,ke.FACE_LANDMARKS_CONTOURS=Lx,ke.FACE_LANDMARKS_TESSELATION=Fx;yp=Ci([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Yn=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Xt(n=this.j=new ox,0,1,t=new ze),this.u=new op,Xt(this.j,0,2,this.u),this.D=new rp,Xt(this.u,0,3,this.D),this.A=new rx,Xt(this.u,0,2,this.A),this.h=new l3,Xt(this.j,0,3,this.h),Gt(this.A,2,.5),Gt(this.u,4,.5),Gt(this.D,2,.5)}get baseOptions(){return ve(this.j,ze,1)}set baseOptions(n){Xt(this.j,0,1,n)}o(n){if(ws(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Gt(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Gt(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Gt(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new Mo,e=t,i=gf(n.cannedGesturesClassifierOptions,ve(this.h,Mo,3)?.l());Xt(e,0,2,i),Xt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&ve(this.h,Mo,3)?.g();return n.customGesturesClassifierOptions?(Xt(e=t=new Mo,0,2,i=gf(n.customGesturesClassifierOptions,ve(this.h,Mo,4)?.l())),Xt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&ve(this.h,Mo,4)?.g(),this.l(n)}Ha(n,t){return E0(this),Pi(this,n,t),C0(this)}Ia(n,t,e){return E0(this),Ki(this,n,e,t),C0(this)}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"norm_rect"),ye(n,"hand_gestures"),ye(n,"hand_landmarks"),ye(n,"world_hand_landmarks"),ye(n,"handedness");let t=new ni;Qi(t,c3,this.j);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),de(e,"HAND_GESTURES:hand_gestures"),de(e,"LANDMARKS:hand_landmarks"),de(e,"WORLD_LANDMARKS:world_hand_landmarks"),de(e,"HANDEDNESS:handedness"),e.o(t),vi(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=fl(r);let o=[];for(let a of Ss(i,Q1,1))o.push({x:qe(a,1)??0,y:qe(a,2)??0,z:qe(a,3)??0,visibility:qe(a,4)??0});this.landmarks.push(o)}Pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=To(r);let o=[];for(let a of Ss(i,j1,1))o.push({x:qe(a,1)??0,y:qe(a,2)??0,z:qe(a,3)??0,visibility:qe(a,4)??0});this.worldLandmarks.push(o)}Pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...R0(i,!1)),Pt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...R0(i)),Pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Yn.prototype.recognizeForVideo=Yn.prototype.Ia,Yn.prototype.recognize=Yn.prototype.Ha,Yn.prototype.setOptions=Yn.prototype.o,Yn.createFromModelPath=function(n,t){return ge(Yn,n,{baseOptions:{modelAssetPath:t}})},Yn.createFromModelBuffer=function(n,t){return ge(Yn,n,{baseOptions:{modelAssetBuffer:t}})},Yn.createFromOptions=function(n,t){return ge(Yn,n,t)},Yn.HAND_CONNECTIONS=yp;Pn=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Xt(n=this.h=new op,0,1,t=new ze),this.u=new rp,Xt(this.h,0,3,this.u),this.j=new rx,Xt(this.h,0,2,this.j),ws(this.j,3,1),Gt(this.j,2,.5),Gt(this.u,2,.5),Gt(this.h,4,.5)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"numHands"in n&&ws(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Gt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Gt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Gt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Pi(this,n,t),P0(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ki(this,n,e,t),P0(this)}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"norm_rect"),ye(n,"hand_landmarks"),ye(n,"world_hand_landmarks"),ye(n,"handedness");let t=new ni;Qi(t,h3,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),de(e,"LANDMARKS:hand_landmarks"),de(e,"WORLD_LANDMARKS:world_hand_landmarks"),de(e,"HANDEDNESS:handedness"),e.o(t),vi(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=fl(r),this.landmarks.push(oh(i));Pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=To(r),this.worldLandmarks.push(Ka(i));Pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let l of i){i=sh(l);let c=[];for(let h of i.g())c.push({score:qe(h,2)??0,index:gi(h,1)??0??-1,categoryName:gn(Le(h,3))??""??"",displayName:gn(Le(h,4))??""??""});a.push(c)}o.call(r,...a),Pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Pn.prototype.detectForVideo=Pn.prototype.G,Pn.prototype.detect=Pn.prototype.F,Pn.prototype.setOptions=Pn.prototype.o,Pn.createFromModelPath=function(n,t){return ge(Pn,n,{baseOptions:{modelAssetPath:t}})},Pn.createFromModelBuffer=function(n,t){return ge(Pn,n,{baseOptions:{modelAssetBuffer:t}})},Pn.createFromOptions=function(n,t){return ge(Pn,n,t)},Pn.HAND_CONNECTIONS=yp;Dx=Ci([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Ie=class extends ei{constructor(n,t){super(new Ri(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Xt(n=this.j=new ux,0,1,t=new ze),this.I=new rp,Xt(this.j,0,2,this.I),this.W=new u3,Xt(this.j,0,3,this.W),this.u=new rh,Xt(this.j,0,4,this.u),this.O=new nx,Xt(this.j,0,5,this.O),this.A=new cx,Xt(this.j,0,6,this.A),this.M=new hx,Xt(this.j,0,7,this.M),Gt(this.u,2,.5),Gt(this.u,3,.3),Gt(this.O,2,.5),Gt(this.A,2,.5),Gt(this.A,3,.3),Gt(this.M,2,.5),Gt(this.I,2,.5)}get baseOptions(){return ve(this.j,ze,1)}set baseOptions(n){Xt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Gt(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Gt(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Gt(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Gt(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Gt(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Gt(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Gt(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,I0(this),Pi(this,n,i),L0(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,I0(this),Ki(this,n,s,t),L0(this)}m(){var n=new ii;Ue(n,"input_frames_image"),ye(n,"pose_landmarks"),ye(n,"pose_world_landmarks"),ye(n,"face_landmarks"),ye(n,"left_hand_landmarks"),ye(n,"left_hand_world_landmarks"),ye(n,"right_hand_landmarks"),ye(n,"right_hand_world_landmarks");let t=new ni,e=new jg;Kn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))Ae(s,2,qc(r,0,sl));else{if(!(typeof r=="string"||r instanceof $i||Af(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Ys(s,2,Cf(r,!1),Dr())}})(e,this.j.g());let i=new Gn;Kn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Hf(i,8,jg,e),Fe(i,"IMAGE:input_frames_image"),de(i,"POSE_LANDMARKS:pose_landmarks"),de(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),de(i,"FACE_LANDMARKS:face_landmarks"),de(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),de(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),de(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),de(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),vi(n,i),ah(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ec(s,this.h.poseLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=To(s),o.push(Ka(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Pt(this,s)})),this.outputPoseSegmentationMasks&&(de(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Uo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Oo(this,s,!0,!this.D)],Pt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Pt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ec(s,this.h.faceLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Pt(this,s)})),this.outputFaceBlendshapes&&(ye(n,"extra_blendshapes"),de(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=sh(s),o.push(hp(s.g()??[]))),Pt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Pt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ec(s,this.h.leftHandLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=To(s),o.push(Ka(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ec(s,this.h.rightHandLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=To(s),o.push(Ka(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Pt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ie.prototype.detectForVideo=Ie.prototype.G,Ie.prototype.detect=Ie.prototype.F,Ie.prototype.setOptions=Ie.prototype.o,Ie.createFromModelPath=function(n,t){return ge(Ie,n,{baseOptions:{modelAssetPath:t}})},Ie.createFromModelBuffer=function(n,t){return ge(Ie,n,{baseOptions:{modelAssetBuffer:t}})},Ie.createFromOptions=function(n,t){return ge(Ie,n,t)},Ie.HAND_CONNECTIONS=yp,Ie.POSE_CONNECTIONS=Dx,Ie.FACE_LANDMARKS_LIPS=pp,Ie.FACE_LANDMARKS_LEFT_EYE=mp,Ie.FACE_LANDMARKS_LEFT_EYEBROW=gp,Ie.FACE_LANDMARKS_LEFT_IRIS=Px,Ie.FACE_LANDMARKS_RIGHT_EYE=xp,Ie.FACE_LANDMARKS_RIGHT_EYEBROW=vp,Ie.FACE_LANDMARKS_RIGHT_IRIS=Ix,Ie.FACE_LANDMARKS_FACE_OVAL=_p,Ie.FACE_LANDMARKS_CONTOURS=Lx,Ie.FACE_LANDMARKS_TESSELATION=Fx;pi=class extends ei{constructor(n,t){super(new Ri(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Xt(n=this.h=new dx,0,1,t=new ze)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return Xt(this.h,0,2,gf(n,ve(this.h,ip,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},Pi(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},Ki(this,n,e,t),this.j}m(){var n=new ii;Ue(n,"input_image"),Ue(n,"norm_rect"),ye(n,"classifications");let t=new ni;Qi(t,d3,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Fe(e,"IMAGE:input_image"),Fe(e,"NORM_RECT:norm_rect"),de(e,"CLASSIFICATIONS:classifications"),e.o(t),vi(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=v3(t3(i)),Pt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};pi.prototype.classifyForVideo=pi.prototype.ta,pi.prototype.classify=pi.prototype.sa,pi.prototype.setOptions=pi.prototype.o,pi.createFromModelPath=function(n,t){return ge(pi,n,{baseOptions:{modelAssetPath:t}})},pi.createFromModelBuffer=function(n,t){return ge(pi,n,{baseOptions:{modelAssetBuffer:t}})},pi.createFromOptions=function(n,t){return ge(pi,n,t)};$n=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect",!0),this.h=new fx,this.embeddings={embeddings:[]},Xt(n=this.h,0,1,t=new ze)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){var t=this.h,e=ve(this.h,r0,2);return e=e?e.clone():new r0,n.l2Normalize!==void 0?Ae(e,1,il(n.l2Normalize)):"l2Normalize"in n&&Ae(e,1),n.quantize!==void 0?Ae(e,2,il(n.quantize)):"quantize"in n&&Ae(e,2),Xt(t,0,2,e),this.l(n)}za(n,t){return Pi(this,n,t),this.embeddings}Aa(n,t,e){return Ki(this,n,e,t),this.embeddings}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"norm_rect"),ye(n,"embeddings_out");let t=new ni;Qi(t,f3,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),de(e,"EMBEDDINGS:embeddings_out"),e.o(t),vi(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=i3(i),this.embeddings=(function(r){return{embeddings:Ss(r,n3,1).map((o=>{let a={headIndex:gi(o,3)??0??-1,headName:gn(Le(o,4))??""??""};var l=o.v;return c1(l,0|l[Ut],s0,Zd(o,1))!==void 0?(o=Cr(o=ve(o,s0,Zd(o,1),void 0),1,Yi,Er()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=ve(o,e3,Zd(o,2),void 0)?.na()?.h()??l),a})),timestampMs:yx(d1(r))}})(i),Pt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};$n.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=u0(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=u0(h0(n.quantizedEmbedding),h0(t.quantizedEmbedding))}return n},$n.prototype.embedForVideo=$n.prototype.Aa,$n.prototype.embed=$n.prototype.za,$n.prototype.setOptions=$n.prototype.o,$n.createFromModelPath=function(n,t){return ge($n,n,{baseOptions:{modelAssetPath:t}})},$n.createFromModelBuffer=function(n,t){return ge($n,n,{baseOptions:{modelAssetBuffer:t}})},$n.createFromOptions=function(n,t){return ge($n,n,t)};Mf=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Mf.prototype.close=Mf.prototype.close;Vn=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new cp,this.A=new px,Xt(this.h,0,3,this.A),Xt(n=this.h,0,1,t=new ze)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?Ae(this.h,2,hl(n.displayNamesLocale)):"displayNamesLocale"in n&&Ae(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){T3(this)}segment(n,t,e){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,F0(this),Pi(this,n,i),D0(this)}La(n,t,e,i){let s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,F0(this),Ki(this,n,s,t),D0(this)}Da(){return this.u}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"norm_rect");let t=new ni;Qi(t,gx,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),e.o(t),vi(n,e),ah(this,n),this.outputConfidenceMasks&&(ye(n,"confidence_masks"),de(e,"CONFIDENCE_MASKS:confidence_masks"),Uo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Oo(this,r,!0,!this.j))),Pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Pt(this,i)}))),this.outputCategoryMask&&(ye(n,"category_mask"),de(e,"CATEGORY_MASK:category_mask"),Uo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Oo(this,i,!1,!this.j),Pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Pt(this,i)}))),ye(n,"quality_scores"),de(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vn.prototype.getLabels=Vn.prototype.Da,Vn.prototype.segmentForVideo=Vn.prototype.La,Vn.prototype.segment=Vn.prototype.segment,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(n,t){return ge(Vn,n,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(n,t){return ge(Vn,n,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(n,t){return ge(Vn,n,t)};bf=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};bf.prototype.close=bf.prototype.close;Xi=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new cp,this.u=new px,Xt(this.h,0,3,this.u),Xt(n=this.h,0,1,t=new ze)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){let s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new xx,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Kd;Ys(r,3,il(!0),!1),Ys(r,1,$a(t.keypoint.x),0),Ys(r,2,$a(t.keypoint.y),0),Qa(i,1,mf,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new m3;for(r of t.scribble)Ys(t=new Kd,3,il(!0),!1),Ys(t,1,$a(r.x),0),Ys(t,2,$a(r.y),0),Hf(a,1,Kd,t);Qa(i,2,mf,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),Pi(this,n,s);t:{try{let a=new bf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{lh(this)}o=void 0}return o}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"roi_in"),Ue(n,"norm_rect_in");let t=new ni;Qi(t,gx,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Fe(e,"IMAGE:image_in"),Fe(e,"ROI:roi_in"),Fe(e,"NORM_RECT:norm_rect_in"),e.o(t),vi(n,e),ah(this,n),this.outputConfidenceMasks&&(ye(n,"confidence_masks"),de(e,"CONFIDENCE_MASKS:confidence_masks"),Uo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Oo(this,r,!0,!this.j))),Pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Pt(this,i)}))),this.outputCategoryMask&&(ye(n,"category_mask"),de(e,"CATEGORY_MASK:category_mask"),Uo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Oo(this,i,!1,!this.j),Pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Pt(this,i)}))),ye(n,"quality_scores"),de(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Xi.prototype.segment=Xi.prototype.segment,Xi.prototype.setOptions=Xi.prototype.o,Xi.createFromModelPath=function(n,t){return ge(Xi,n,{baseOptions:{modelAssetPath:t}})},Xi.createFromModelBuffer=function(n,t){return ge(Xi,n,{baseOptions:{modelAssetBuffer:t}})},Xi.createFromOptions=function(n,t){return ge(Xi,n,t)};mi=class extends ei{constructor(n,t){super(new Ri(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Xt(n=this.h=new vx,0,1,t=new ze)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?Ae(this.h,2,hl(n.displayNamesLocale)):"displayNamesLocale"in n&&Ae(this.h,2),n.maxResults!==void 0?ws(this.h,3,n.maxResults):"maxResults"in n&&Ae(this.h,3),n.scoreThreshold!==void 0?Gt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&Ae(this.h,4),n.categoryAllowlist!==void 0?Uc(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&Ae(this.h,5),n.categoryDenylist!==void 0?Uc(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&Ae(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},Pi(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},Ki(this,n,e,t),this.j}m(){var n=new ii;Ue(n,"input_frame_gpu"),Ue(n,"norm_rect"),ye(n,"detections");let t=new ni;Qi(t,g3,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Fe(e,"IMAGE:input_frame_gpu"),Fe(e,"NORM_RECT:norm_rect"),de(e,"DETECTIONS:detections"),e.o(t),vi(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Z1(r),this.j.detections.push(Mx(i));Pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};mi.prototype.detectForVideo=mi.prototype.G,mi.prototype.detect=mi.prototype.F,mi.prototype.setOptions=mi.prototype.o,mi.createFromModelPath=async function(n,t){return ge(mi,n,{baseOptions:{modelAssetPath:t}})},mi.createFromModelBuffer=function(n,t){return ge(mi,n,{baseOptions:{modelAssetBuffer:t}})},mi.createFromOptions=function(n,t){return ge(mi,n,t)};Sf=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};Sf.prototype.close=Sf.prototype.close;Zn=class extends ei{constructor(n,t){super(new Ri(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Xt(n=this.h=new _x,0,1,t=new ze),this.A=new hx,Xt(this.h,0,3,this.A),this.j=new cx,Xt(this.h,0,2,this.j),ws(this.j,4,1),Gt(this.j,2,.5),Gt(this.A,2,.5),Gt(this.h,4,.5)}get baseOptions(){return ve(this.h,ze,1)}set baseOptions(n){Xt(this.h,0,1,n)}o(n){return"numPoses"in n&&ws(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Gt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Gt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Gt(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,U0(this),Pi(this,n,i),N0(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,U0(this),Ki(this,n,s,t),N0(this)}m(){var n=new ii;Ue(n,"image_in"),Ue(n,"norm_rect"),ye(n,"normalized_landmarks"),ye(n,"world_landmarks"),ye(n,"segmentation_masks");let t=new ni;Qi(t,x3,this.h);let e=new Gn;Kn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Fe(e,"IMAGE:image_in"),Fe(e,"NORM_RECT:norm_rect"),de(e,"NORM_LANDMARKS:normalized_landmarks"),de(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),vi(n,e),ah(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=fl(r),this.landmarks.push(oh(i));Pt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Pt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=To(r),this.worldLandmarks.push(Ka(i));Pt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Pt(this,i)})),this.outputSegmentationMasks&&(de(e,"SEGMENTATION_MASK:segmentation_masks"),Uo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Oo(this,r,!0,!this.u))),Pt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Pt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Zn.prototype.detectForVideo=Zn.prototype.G,Zn.prototype.detect=Zn.prototype.F,Zn.prototype.setOptions=Zn.prototype.o,Zn.createFromModelPath=function(n,t){return ge(Zn,n,{baseOptions:{modelAssetPath:t}})},Zn.createFromModelBuffer=function(n,t){return ge(Zn,n,{baseOptions:{modelAssetBuffer:t}})},Zn.createFromOptions=function(n,t){return ge(Zn,n,t)},Zn.POSE_CONNECTIONS=Dx});var Nx={};Ny(Nx,{createHandDetector:()=>A3});function A3({loader:n,wasm:t,model:e},i){return Pn.createFromOptions({wasmLoaderPath:n,wasmBinaryPath:t},{baseOptions:{modelAssetPath:e,delegate:"CPU"},canvas:i,runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}var Bx=wg(()=>{Ux()});var Wd={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"};var za={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},Tg="vision/hand-worker.mjs";async function Ag(n){return Promise.allSettled(Object.entries(Wd).map(async([t,e])=>{let i=await n.url(e);if(!i)return;let s=new FontFace(t,`url("${i}")`);document.fonts.add(await s.load())}))}function Eg(n,t){let e=new Map;async function i(s){if(!n[s])return new URL(t[s]??s,document.baseURI).href;if(!e.has(s)){let{data:r,mime:o}=n[s],a=Uint8Array.fromBase64?.(r)??Uint8Array.from(atob(r),l=>l.charCodeAt(0));e.set(s,URL.createObjectURL(new Blob([a],{type:o})))}return e.get(s)}return{url:i,offline:!0}}var Va={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"};var xo={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Tr={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},vo={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"};var By={subtitle:["Gift studio","\u8D3A\u5361\u5DE5\u4F5C\u5BA4"],dedication:["For someone special","\u9001\u7ED9\u7279\u522B\u7684\u4F60"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","\u613F\u5723\u8BDE\u7684\u6696\u5149\u957F\u4F34\u4F60\u5DE6\u53F3\uFF0C\u5373\u4F7F\u51AC\u96EA\u878D\u5316\uFF0C\u5FC3\u4E2D\u4F9D\u7136\u6E29\u67D4\u660E\u4EAE\u3002"],signature:["With love","\u5E26\u7740\u7231"],address:["Dear","\u4EB2\u7231\u7684"],friend:["friend","\u670B\u53CB"],edition:["A Christmas letter","\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1"],settings:["Settings","\u8BBE\u7F6E"],color:["Tree colour","\u5723\u8BDE\u6811\u989C\u8272"],background:["Background","\u80CC\u666F"],music:["Music","\u97F3\u4E50"],rose:["Rose","\u73AB\u7470"],gold:["Gold","\u9999\u69DF\u91D1"],ice:["Ice","\u51B0\u84DD"],aurora:["Aurora","\u6781\u5149"],custom:["Custom","\u81EA\u5B9A\u4E49"],night:["Starlight","\u661F\u591C"],snow:["Snow","\u96EA\u666F"],cabin:["Cabin","\u6728\u5C4B"],track1:["Jingle Bells","\u94C3\u513F\u54CD\u53EE\u5F53"],track2:["Silent Night","\u5E73\u5B89\u591C"],track3:["Away in a Manger","\u9A6C\u69FD\u5723\u5A74"],track4:["O Christmas Tree","\u5723\u8BDE\u6811"],customMusic:["Choose audio\u2026","\u9009\u62E9\u97F3\u9891\u2026"],customBackground:["Choose image\u2026","\u9009\u62E9\u56FE\u7247\u2026"],low:["First colour","\u8D77\u59CB\u989C\u8272"],high:["Second colour","\u672B\u7AEF\u989C\u8272"],camera:["Hand gestures","\u624B\u52BF\u63A7\u5236"],meteor:["Shooting stars","\u6D41\u661F"],openGift:["Click to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],tapGift:["Tap to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],ink:["Text colour","\u6587\u5B57\u989C\u8272"],champagne:["Champagne","\u9999\u69DF"],inkGold:["Warm gold","\u6696\u91D1"],inkRose:["Rose","\u73AB\u7470"],inkIce:["Ice white","\u51B0\u767D"],swipeUp:["Swipe up for your letter","\u4E0A\u6ED1\u67E5\u770B\u795D\u798F"],swipeDown:["Swipe down to hide the letter","\u4E0B\u6ED1\u6536\u8D77\u795D\u798F"],posesShort:["Ready: palm scatters \xB7 fist gathers \xB7 peace makes a heart","\u5DF2\u5C31\u7EEA\uFF1A\u5F20\u624B\u6563\u5F00 \xB7 \u63E1\u62F3\u805A\u62E2 \xB7 \u6BD4\u8036\u7231\u5FC3"],cameraTouchOnly:["Camera gestures are unavailable here; touch still works.","\u6B64\u5904\u65E0\u6CD5\u4F7F\u7528\u6444\u50CF\u5934\u624B\u52BF\uFF0C\u89E6\u6478\u64CD\u4F5C\u4ECD\u53EF\u4F7F\u7528\u3002"],wechatIos:['Tap \xB7\xB7\xB7 in the top-right corner and choose "Open in Safari" for the full experience (music and gestures).',"\u70B9\u51FB\u53F3\u4E0A\u89D2 \xB7\xB7\xB7 \uFF0C\u9009\u62E9\u300C\u5728 Safari \u4E2D\u6253\u5F00\u300D\uFF0C\u4F53\u9A8C\u5B8C\u6574\u6548\u679C\uFF08\u97F3\u4E50\u4E0E\u624B\u52BF\uFF09"],wechatAndroid:['Tap \xB7\xB7\xB7 in the top-right corner and choose "Open in Browser" for the full experience (music and gestures).',"\u70B9\u51FB\u53F3\u4E0A\u89D2 \xB7\xB7\xB7 \uFF0C\u9009\u62E9\u300C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u300D\uFF0C\u4F53\u9A8C\u5B8C\u6574\u6548\u679C\uFF08\u97F3\u4E50\u4E0E\u624B\u52BF\uFF09"],wechatStay:["Keep watching in WeChat","\u7EE7\u7EED\u5728\u5FAE\u4FE1\u4E2D\u89C2\u770B"],motionPause:["Pause motion","\u6682\u505C\u52A8\u753B"],motionPlay:["Resume motion","\u7EE7\u7EED\u52A8\u753B"],touchHints:["Drag to turn \xB7 Pinch to zoom \xB7 Double-tap to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],cameraTitle:["Turn on hand gestures?","\u542F\u7528\u624B\u52BF\u63A7\u5236\uFF1F"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","\u89C6\u9891\u4EC5\u5728\u672C\u673A\u5904\u7406\u3002\u79FB\u52A8\u4E00\u53EA\u624B\u53EF\u65CB\u8F6C\uFF0C\u53CC\u624B\u5F00\u5408\u53EF\u7F29\u653E\u3002"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","\u5F20\u624B\u6563\u5F00\uFF0C\u63E1\u62F3\u805A\u62E2\uFF0C\u6BD4\u8036\u53D8\u6210\u7231\u5FC3\uFF0C\u4F38\u51FA\u98DF\u6307\u9009\u62E9\u7167\u7247\u3002"],enable:["Enable camera","\u542F\u7528\u6444\u50CF\u5934"],stop:["Stop camera","\u5173\u95ED\u6444\u50CF\u5934"],starting:["Starting camera\u2026","\u6B63\u5728\u542F\u52A8\u6444\u50CF\u5934\u2026"],ready:["Hand gestures active","\u624B\u52BF\u63A7\u5236\u5DF2\u5F00\u542F"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","\u8981\u4F7F\u7528\u624B\u52BF\uFF0C\u8BF7\u6253\u5F00\u89E3\u538B\u6587\u4EF6\u5939\u4E2D\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF08Everlight.exe \u6216 Everlight.app\uFF09\u3002\u5F53\u524D\u9875\u9762\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u548C\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\u3002\u8BF7\u68C0\u67E5\u662F\u5426\u5DF2\u8FDE\u63A5\u6216\u88AB\u5360\u7528\uFF0C\u4E5F\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5728\u6B64\u7533\u8BF7\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u4F7F\u7528\u89E3\u538B\u540E\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraModelError:["Hand gesture model failed to load. Check that the entire gift is extracted, then reopen the tree launcher. You can keep using your mouse.","\u624B\u52BF\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u89E3\u538B\u793C\u7269\uFF0C\u7136\u540E\u91CD\u65B0\u6253\u5F00\u5723\u8BDE\u6811\u542F\u52A8\u5668\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],play:["Play music","\u64AD\u653E\u97F3\u4E50"],pause:["Pause music","\u6682\u505C\u97F3\u4E50"],muteError:["Audio could not be played.","\u65E0\u6CD5\u64AD\u653E\u8BE5\u97F3\u9891\u3002"],heart:["Heart","\u7231\u5FC3"],burst:["Scatter","\u6563\u5F00"],gather:["Gather","\u805A\u62E2"],reset:["Reset view","\u91CD\u7F6E\u89C6\u89D2"],close:["Close","\u5173\u95ED"],previous:["Previous photo","\u4E0A\u4E00\u5F20\u7167\u7247"],next:["Next photo","\u4E0B\u4E00\u5F20\u7167\u7247"],photo:["Photo","\u7167\u7247"],hints:["Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],replay:["Replay","\u91CD\u64AD"],skip:["Skip animation","\u8DF3\u8FC7\u52A8\u753B"],webgl:["The tree needs WebGL 2. Your letter is still here.","\u5723\u8BDE\u6811\u9700\u8981 WebGL 2\uFF0C\u4ECD\u53EF\u9605\u8BFB\u8D3A\u5361\u3002"],credit:["Made by Jingluoyun","Jingluoyun \u51FA\u54C1"],back:["Back to studio","\u8FD4\u56DE\u5DE5\u4F5C\u5BA4"],licenses:["Licences","\u8BB8\u53EF\u534F\u8BAE"]};function Ga(n,t){return By[t]?.[n==="zh"?1:0]??""}function Cg(n){let t=n.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${n.to||Ga(t,"friend")},`},{role:"message",text:n.message||Ga(t,"blessing")},{role:"from",text:n.signature||Ga(t,"signature")}]}var Oy=20,Xd=(n,t)=>typeof n=="string"?n.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function ky(n){return typeof n!="string"?"":Array.from(n.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,Oy).join("")}var Ha=n=>ky(n).trim(),qd=(n,t)=>typeof t=="string"&&Object.hasOwn(n,t),zy=["star","heart","snowflake","custom"];function _o(n={}){let t=Array.isArray(n.shape)?n.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(a=>Number.isFinite(a)&&Math.abs(a)<=1)):[],e=zy.includes(n.topper)&&(n.topper!=="custom"||t.length)?n.topper:"star",i=Array.isArray(n.colors)&&n.colors.length===2&&n.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...n.colors]:xo.rose,s=Array.isArray(n.photos)?n.photos.filter(o=>/^photo-\d+$/u.test(o)):[],r=Array.isArray(n.captions)?n.captions.slice(0,Math.max(s.length,n.captions.length)).map(o=>Ha(o)):[];return{version:1,language:n.language==="zh"?"zh":"en",to:Xd(n.to,64),message:Xd(n.message,600),signature:Xd(n.signature,64),topper:e,shape:t,colors:i,palette:qd(xo,n.palette)?n.palette:n.palette==="custom"?"custom":"rose",background:qd(vo,n.background)||n.background==="custom"?n.background:"night",track:qd(Va,n.track)||n.track==="custom"?n.track:"track1",ink:typeof n.ink=="string"&&/^#[0-9a-f]{6}$/i.test(n.ink)?n.ink.toLowerCase():Tr.gold,photos:s,captions:r}}var si=n=>globalThis.everlightLog?.(`camera: ${n}`);function Ox(n){n?.getTracks().forEach(t=>t.stop())}var uh=class{constructor(t,e,i,s,r=!1){this.lite=r,this.video=t,this.resolveSource=e,this.onState=i,this.onHands=s,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:this.lite?{width:{ideal:320},height:{ideal:240},frameRate:{ideal:15,max:24},facingMode:"user"}:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(e){let i=e.name==="NotAllowedError"||e.name==="SecurityError";return si(`getUserMedia failed: ${e.name} ${e.message}`),this.fail(i?"cameraDenied":"cameraUnavailable")}if(this.closed)return Ox(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer),si("video playing");try{this.source=await this.resolveSource()}catch(e){return si(`asset paths failed: ${e}`),this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{let t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",e=>{si(`worker error: ${e.message||"could not load"} ${this.source.worker}`),this.useMainThread()}),t.addEventListener("message",({data:e})=>{this.worker!==t||this.closed||(e.type==="ready"?(si("worker model ready"),clearTimeout(this.timer),this.queueFrame()):e.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(e.hands,e.time)):e.type==="error"&&(si(`worker reported ${e.message||"an error"}`),this.useMainThread()))}),t.postMessage({type:"init",assets:this.source.settings}),si(`worker started with ${JSON.stringify(this.source.settings)}`)}catch(t){si(`worker could not start: ${t}`),this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,si("falling back to the main thread"),this.timer=setTimeout(()=>{si("main-thread model timed out"),this.fail("cameraModelError")},2e4);try{let{createHandDetector:t}=await Promise.resolve().then(()=>(Bx(),Nx));if(this.closed)return;let e=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return e.close();this.detector=e,clearTimeout(this.timer),si("main-thread model ready"),this.queueFrame()}catch(t){si(`main-thread model failed: ${t?.stack||t}`),this.fail("cameraModelError")}}}deliver(t,e){this.ready||(si("first hand frame received"),this.ready=!0,this.onState("ready")),performance.now()-e<220&&this.onHands(t,e)}queueFrame(){let t=e=>{if(this.closed)return;let i=this.lite?this.detector?100:80:this.detector?80:32;!this.pending&&this.video.readyState>=2&&e-this.lastFrame>=i&&!document.hidden&&this.processFrame(e),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{let{landmarks:i}=this.detector.detectForVideo(this.video,t);this.deliver(i,t)}catch{this.fail("cameraModelError")}return}let e=this.worker;e&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(e,t))}async sendFrame(t,e){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:i,time:e},[i]),i=void 0}catch{this.worker===t&&this.useMainThread()}finally{i?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),Ox(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}};var As=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y);function kx(n,t,e){let i=t.x-n.x,s=t.y-n.y,r=(t.z??0)-(n.z??0),o=e.x-t.x,a=e.y-t.y,l=(e.z??0)-(t.z??0),c=Math.hypot(i,s,r)*Math.hypot(o,a,l);return c?(i*o+s*a+r*l)/c:-1}function E3(n){if(!n||n.length!==21)return null;let t=n[0],e=As(n[5],n[17]),i=As(t,n[9]);if(i<.025)return null;let[s,r,o,a]=[5,9,13,17].map(c=>{let[h,f,u,d]=n.slice(c,c+4);return kx(h,f,d)>.54&&kx(f,u,d)>.36&&As(t,d)>As(t,f)+i*.12}),l=As(n[8],n[12])>e*.29;return s&&r&&o&&a?"palm":s&&r&&!o&&!a&&l?"peace":s&&!r&&!o&&!a?"point":!s&&!r&&!o&&!a&&[8,12,16,20].every(c=>As(n[c],n[9])<i*.9)?"fist":null}var ml=class{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,e){this.previous!==null&&e-this.previous>200&&this.reset(),this.previous=e,t!==this.pose&&(this.pose=t,this.since=e,this.sent=!1),t&&!this.sent&&e-this.since>=300&&(this.sent=!0,this.trigger(t))}},zx=200,C3=.035,R3=n=>Math.max(0,Math.min(1,n));function Vx(n){let t=[0,5,9,13,17];return{x:1-t.reduce((e,i)=>e+n[i].x,0)/t.length,y:t.reduce((e,i)=>e+n[i].y,0)/t.length}}var dh=class{constructor({onPose:t,onOrbit:e,onScale:i,onLost:s}){this.hold=new ml(t),this.onOrbit=e,this.onScale=i,this.onLost=s,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,e,i,s){this.lastSample!==null&&e-this.lastSample>zx&&this.lose();let r=t.filter(f=>f.length===21),o=Math.min(r.length,2);if(this.lastSample=e,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=e,o||this.onLost()),!o||e-this.topologySince<65)return;let a=Vx(r[0]);if(o===2){let f=Math.max(.1,As(a,Vx(r[1])));!s&&this.span&&Math.abs(Math.log(f/this.span))>.025&&(this.onScale(f/this.span),this.span=f),this.span??=f;return}let l=E3(r[0]),c=i&&l==="point";if(l!==this.lastPose&&(this.firedPose=null),this.lastPose=l,this.anchor??=a,this.center??=a,As(a,this.anchor)>C3){let f=e<this.movingUntil?this.center:this.anchor;!c&&!s&&this.onOrbit(a.x-f.x,a.y-f.y),this.anchor=a,this.movingUntil=e+110}else e<this.movingUntil&&As(a,this.center)>.009&&(!c&&!s&&this.onOrbit(a.x-this.center.x,a.y-this.center.y),this.anchor=a,this.movingUntil=e+110);this.center=a;let h=e>=this.movingUntil&&l!=="point"&&l!==this.firedPose;if(this.hold.update(h?l:null,e),this.hold.sent&&(this.firedPose=l),c){let f=r[0][8],u=d=>R3((d-.12)/.76);this.pointTarget={x:u(1-f.x),y:u(f.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,e){if(this.lastSample!==null&&t-this.lastSample>zx&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};let i=1-Math.exp(-e*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}};var pv=0,nm=1,mv=2;var ec=1,gv=2,Ta=3,Fs=0,_n=1,Cn=2,yi=0,qr=1,Be=2,im=3,sm=4,xv=5;var or=100,vv=101,_v=102,yv=103,Mv=104,bv=200,Sv=201,wv=202,Tv=203,zh=204,Vh=205,Av=206,Ev=207,Cv=208,Rv=209,Pv=210,Iv=211,Lv=212,Fv=213,Dv=214,Gh=0,Hh=1,Wh=2,Yr=3,Xh=4,qh=5,Yh=6,$h=7,rm=0,Uv=1,Nv=2,Bi=0,om=1,am=2,lm=3,cm=4,hm=5,um=6,dm=7;var fm=300,fr=301,eo=302,Tu=303,Au=304,nc=306,Zh=1e3,ns=1001,jh=1002,$e=1003,Bv=1004;var ic=1005;var vn=1006,Eu=1007;var pr=1008;var hi=1009,pm=1010,mm=1011,Aa=1012,Cu=1013,Oi=1014,Mi=1015,bi=1016,Ru=1017,Pu=1018,Ea=1020,gm=35902,xm=35899,vm=1021,_m=1022,Si=1023,ss=1026,mr=1027,Iu=1028,Lu=1029,no=1030,Fu=1031;var Du=1033,sc=33776,rc=33777,oc=33778,ac=33779,Uu=35840,Nu=35841,Bu=35842,Ou=35843,ku=36196,zu=37492,Vu=37496,Gu=37488,Hu=37489,Wu=37490,Xu=37491,qu=37808,Yu=37809,$u=37810,Zu=37811,ju=37812,Qu=37813,Ju=37814,Ku=37815,td=37816,ed=37817,nd=37818,id=37819,sd=37820,rd=37821,od=36492,ad=36494,ld=36495,cd=36283,hd=36284,ud=36285,dd=36286;var El=2300,Qh=2301,kh=2302,Xp=2303,qp=2400,Yp=2401,$p=2402;var Ov=3200;var ym=0,kv=1,Os="",ai="srgb",$r="srgb-linear",Cl="linear",Me="srgb";var Wr=7680;var Zp=519,zv=512,Vv=513,Gv=514,fd=515,Hv=516,Wv=517,pd=518,Xv=519,Jh=35044,ks=35048;var io="300 es",Ui=2e3,Rl=2001;function P3(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function I3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qv(){let n=Pl("canvas");return n.style.display="block",n}var Gx={},da=null;function Il(...n){let t="THREE."+n.shift();da?da("log",t,...n):console.log(t,...n)}function Yv(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=Yv(n);let t="THREE."+n.shift();if(da)da("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=Yv(n);let t="THREE."+n.shift();if(da)da("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ll(...n){let t=n.join(" ");t in Gx||(Gx[t]=!0,Qt(...n))}function $v(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zv={[Gh]:Hh,[Wh]:Yh,[Xh]:$h,[Yr]:qh,[Hh]:Gh,[Yh]:Wh,[$h]:Xh,[qh]:Yr},Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hx=1234567,Sl=Math.PI/180,fa=180/Math.PI;function is(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function Mm(n,t){return(n%t+t)%t}function L3(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F3(n,t,e){return n!==t?(e-n)/(t-n):0}function wl(n,t,e){return(1-e)*n+e*t}function D3(n,t,e,i){return wl(n,t,1-Math.exp(-e*i))}function U3(n,t=1){return t-Math.abs(Mm(n,t*2)-t)}function N3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function B3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function O3(n,t){return n+Math.floor(Math.random()*(t-n+1))}function k3(n,t){return n+Math.random()*(t-n)}function z3(n){return n*(.5-Math.random())}function V3(n){n!==void 0&&(Hx=n);let t=Hx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G3(n){return n*Sl}function H3(n){return n*fa}function W3(n){return(n&n-1)===0&&n!==0}function X3(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function q3(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y3(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var so={DEG2RAD:Sl,RAD2DEG:fa,generateUUID:is,clamp:re,euclideanModulo:Mm,mapLinear:L3,inverseLerp:F3,lerp:wl,damp:D3,pingpong:U3,smoothstep:N3,smootherstep:B3,randInt:O3,randFloat:k3,randFloatSpread:z3,seededRandom:V3,degToRad:G3,radToDeg:H3,isPowerOfTwo:W3,ceilPowerOfTwo:X3,floorPowerOfTwo:q3,setQuaternionFromProperEuler:Y3,normalize:Se,denormalize:Di},ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);m=Math.sin(m*x)/y,a=Math.sin(a*x)/y,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wx.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wx.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mp.copy(this).projectOnVector(t),this.sub(Mp)}reflect(t){return this.sub(Mp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mp=new I,Wx=new rs,ee=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],x=s[1],y=s[4],M=s[7],w=s[2],T=s[5],C=s[8];return r[0]=o*v+a*x+l*w,r[3]=o*g+a*y+l*T,r[6]=o*m+a*M+l*C,r[1]=c*v+h*x+f*w,r[4]=c*g+h*y+f*T,r[7]=c*m+h*M+f*C,r[2]=u*v+d*x+p*w,r[5]=u*g+d*y+p*T,r[8]=u*m+d*M+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bp.makeScale(t,e)),this}rotate(t){return this.premultiply(bp.makeRotation(-t)),this}translate(t,e){return this.premultiply(bp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bp=new ee,Xx=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qx=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $3(){let n={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Cl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ll("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ll("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$r]:{primaries:t,whitePoint:i,transfer:Cl,toXYZ:Xx,fromXYZ:qx,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Xx,fromXYZ:qx,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var fe=$3();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jo,Kh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Jo===void 0&&(Jo=Pl("canvas")),Jo.width=t.width,Jo.height=t.height;let s=Jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Jo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ls(e[i]/255)*255):e[i]=Ls(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z3=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z3++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sp(s[o].image)):r.push(Sp(s[o]))}else r=Sp(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Sp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var j3=0,wp=new I,Hn=class n extends Ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,s=ns,r=vn,o=pr,a=Si,l=hi,c=n.DEFAULT_ANISOTROPY,h=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j3++}),this.uuid=is(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wp).x}get height(){return this.source.getSize(wp).y}get depth(){return this.source.getSize(wp).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zh:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case jh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zh:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case jh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=fm;Hn.DEFAULT_ANISOTROPY=1;var Ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,w=(m+1)/2,T=(h+u)/4,C=(f+v)/4,_=(p+g)/4;return y>M&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=C/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=_/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=C/r,s=_/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tu=class extends Ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Hn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends tu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eu=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,g)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ko.setFromMatrixColumn(t,0).length(),r=1/Ko.setFromMatrixColumn(t,1).length(),o=1/Ko.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q3,t,J3)}lookAt(t,e,i){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ks.crossVectors(i,ri),Ks.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ks.crossVectors(i,ri)),Ks.normalize(),fh.crossVectors(ri,Ks),s[0]=Ks.x,s[4]=fh.x,s[8]=ri.x,s[1]=Ks.y,s[5]=fh.y,s[9]=ri.y,s[2]=Ks.z,s[6]=fh.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],y=i[7],M=i[11],w=i[15],T=s[0],C=s[4],_=s[8],S=s[12],U=s[1],E=s[5],L=s[9],B=s[13],D=s[2],O=s[6],N=s[10],k=s[14],Z=s[3],Q=s[7],lt=s[11],rt=s[15];return r[0]=o*T+a*U+l*D+c*Z,r[4]=o*C+a*E+l*O+c*Q,r[8]=o*_+a*L+l*N+c*lt,r[12]=o*S+a*B+l*k+c*rt,r[1]=h*T+f*U+u*D+d*Z,r[5]=h*C+f*E+u*O+d*Q,r[9]=h*_+f*L+u*N+d*lt,r[13]=h*S+f*B+u*k+d*rt,r[2]=p*T+v*U+g*D+m*Z,r[6]=p*C+v*E+g*O+m*Q,r[10]=p*_+v*L+g*N+m*lt,r[14]=p*S+v*B+g*k+m*rt,r[3]=x*T+y*U+M*D+w*Z,r[7]=x*C+y*E+M*O+w*Q,r[11]=x*_+y*L+M*N+w*lt,r[15]=x*S+y*B+M*k+w*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*d-c*u,y=a*d-c*f,M=a*u-l*f,w=o*d-c*h,T=o*u-l*h,C=o*f-a*h;return e*(v*x-g*y+m*M)-i*(p*x-g*w+m*T)+s*(p*y-v*w+m*C)-r*(p*M-v*T+g*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*a-i*o,y=e*l-s*o,M=e*c-r*o,w=i*l-s*a,T=i*c-r*a,C=s*c-r*l,_=h*v-f*p,S=h*g-u*p,U=h*m-d*p,E=f*g-u*v,L=f*m-d*v,B=u*m-d*g,D=x*B-y*L+M*E+w*U-T*S+C*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(a*B-l*L+c*E)*O,t[1]=(s*L-i*B-r*E)*O,t[2]=(v*C-g*T+m*w)*O,t[3]=(u*T-f*C-d*w)*O,t[4]=(l*U-o*B-c*S)*O,t[5]=(e*B-s*U+r*S)*O,t[6]=(g*M-p*C-m*y)*O,t[7]=(h*C-u*M+d*y)*O,t[8]=(o*L-a*U+c*_)*O,t[9]=(i*U-e*L-r*_)*O,t[10]=(p*T-v*M+m*x)*O,t[11]=(f*M-h*T-d*x)*O,t[12]=(a*S-o*E-l*_)*O,t[13]=(e*E-i*S+s*_)*O,t[14]=(v*y-p*w-g*x)*O,t[15]=(h*w-f*y+u*x)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,g=o*f,m=a*f,x=l*c,y=l*h,M=l*f,w=i.x,T=i.y,C=i.z;return s[0]=(1-(v+m))*w,s[1]=(d+M)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(u+m))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(p+y)*C,s[9]=(g-x)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ko.set(s[0],s[1],s[2]).length(),a=Ko.set(s[4],s[5],s[6]).length(),l=Ko.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ii.copy(this);let c=1/o,h=1/a,f=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ui,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Ui)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Rl)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ui,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Ui)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Rl)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ko=new I,Ii=new Pe,Q3=new I(0,0,0),J3=new I(1,1,1),Ks=new I,fh=new I,ri=new I,Yx=new Pe,$x=new rs,Ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yx,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $x.setFromEuler(this),this.setFromQuaternion($x,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Dl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K3=0,Zx=new I,ta=new rs,Es=new Pe,ph=new I,gl=new I,tM=new I,eM=new rs,jx=new I(1,0,0),Qx=new I(0,1,0),Jx=new I(0,0,1),Kx={type:"added"},nM={type:"removed"},ea={type:"childadded",child:null},Tp={type:"childremoved",child:null},Un=class n extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K3++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new Ni,i=new rs,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ee}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(jx,t)}rotateY(t){return this.rotateOnAxis(Qx,t)}rotateZ(t){return this.rotateOnAxis(Jx,t)}translateOnAxis(t,e){return Zx.copy(t).applyQuaternion(this.quaternion),this.position.add(Zx.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jx,t)}translateY(t){return this.translateOnAxis(Qx,t)}translateZ(t){return this.translateOnAxis(Jx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ph.copy(t):ph.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(gl,ph,this.up):Es.lookAt(ph,gl,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(Es),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kx),ea.child=t,this.dispatchEvent(ea),ea.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nM),Tp.child=t,this.dispatchEvent(Tp),Tp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Es.multiply(t.parent.matrixWorld)),t.applyMatrix4(Es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kx),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,t,tM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,eM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Un.DEFAULT_UP=new I(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},iM={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},jv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},mh={h:0,s:0,l:0};function Ap(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Mm(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ap(o,r,t+1/3),this.g=Ap(o,r,t),this.b=Ap(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=jv[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return fe.workingToColorSpace(Tn.copy(this),t),Math.round(re(Tn.r*255,0,255))*65536+Math.round(re(Tn.g*255,0,255))*256+Math.round(re(Tn.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=ai){fe.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(tr),this.setHSL(tr.h+t,tr.s+e,tr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(tr),t.getHSL(mh);let i=wl(tr.h,mh.h,e),s=wl(tr.s,mh.s,e),r=wl(tr.l,mh.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Jt;Jt.NAMES=jv;var os=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new I,Cs=new I,Ep=new I,Rs=new I,na=new I,ia=new I,tv=new I,Cp=new I,Rp=new I,Pp=new I,Ip=new Ve,Lp=new Ve,Fp=new Ve,rr=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),Cs.subVectors(i,e),Ep.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(Cs),l=Li.dot(Ep),c=Cs.dot(Cs),h=Cs.dot(Ep),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(o,Rs.y),l.addScaledVector(a,Rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ip.setScalar(0),Lp.setScalar(0),Fp.setScalar(0),Ip.fromBufferAttribute(t,e),Lp.fromBufferAttribute(t,i),Fp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ip,r.x),o.addScaledVector(Lp,r.y),o.addScaledVector(Fp,r.z),o}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),Cs.subVectors(t,e),Li.cross(Cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Li.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;na.subVectors(s,i),ia.subVectors(r,i),Cp.subVectors(t,i);let l=na.dot(Cp),c=ia.dot(Cp);if(l<=0&&c<=0)return e.copy(i);Rp.subVectors(t,s);let h=na.dot(Rp),f=ia.dot(Rp);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(na,o);Pp.subVectors(t,r);let d=na.dot(Pp),p=ia.dot(Pp);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ia,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return tv.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(tv,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(i).addScaledVector(na,o).addScaledVector(ia,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},as=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gh.copy(i.boundingBox)),gh.applyMatrix4(t.matrixWorld),this.union(gh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xl),xh.subVectors(this.max,xl),sa.subVectors(t.a,xl),ra.subVectors(t.b,xl),oa.subVectors(t.c,xl),er.subVectors(ra,sa),nr.subVectors(oa,ra),zr.subVectors(sa,oa);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-zr.z,zr.y,er.z,0,-er.x,nr.z,0,-nr.x,zr.z,0,-zr.x,-er.y,er.x,0,-nr.y,nr.x,0,-zr.y,zr.x,0];return!Dp(e,sa,ra,oa,xh)||(e=[1,0,0,0,1,0,0,0,1],!Dp(e,sa,ra,oa,xh))?!1:(vh.crossVectors(er,nr),e=[vh.x,vh.y,vh.z],Dp(e,sa,ra,oa,xh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ps=[new I,new I,new I,new I,new I,new I,new I,new I],Fi=new I,gh=new as,sa=new I,ra=new I,oa=new I,er=new I,nr=new I,zr=new I,xl=new I,xh=new I,vh=new I,Vr=new I;function Dp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vr.fromArray(n,r);let a=s.x*Math.abs(Vr.x)+s.y*Math.abs(Vr.y)+s.z*Math.abs(Vr.z),l=t.dot(Vr),c=e.dot(Vr),h=i.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ke=new I,_h=new ct,sM=0,qt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_h.fromBufferAttribute(this,e),_h.applyMatrix3(t),this.setXY(e,_h.x,_h.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Di(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jh&&(t.usage=this.usage),t}};var Ul=class extends qt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Nl=class extends qt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends qt{constructor(t,e,i){super(new Float32Array(t),e,i)}},rM=new as,vl=new I,Up=new I,Us=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);let e=vl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Up.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(Up)),this.expandByPoint(vl.copy(t.center).sub(Up))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oM=0,_i=new Pe,Np=new Un,aa=new I,oi=new as,_l=new as,dn=new I,oe=class n extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P3(t)?Nl:Ul)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return Np.lookAt(t),Np.updateMatrix(),this.applyMatrix4(Np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_l.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(oi.min,_l.min),oi.expandByPoint(dn),dn.addVectors(oi.max,_l.max),oi.expandByPoint(dn)):(oi.expandByPoint(_l.min),oi.expandByPoint(_l.max))}oi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(aa.fromBufferAttribute(t,c),dn.add(aa)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new I,l[_]=new I;let c=new I,h=new I,f=new I,u=new ct,d=new ct,p=new ct,v=new I,g=new I;function m(_,S,U){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,U),u.fromBufferAttribute(r,_),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,U),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(E),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),a[_].add(v),a[S].add(v),a[U].add(v),l[_].add(g),l[S].add(g),l[U].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let _=0,S=x.length;_<S;++_){let U=x[_],E=U.start,L=U.count;for(let B=E,D=E+L;B<D;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new I,M=new I,w=new I,T=new I;function C(_){w.fromBufferAttribute(s,_),T.copy(w);let S=a[_];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),M.crossVectors(T,S);let E=M.dot(l[_])<0?-1:1;o.setXYZW(_,y.x,y.y,y.z,E)}for(let _=0,S=x.length;_<S;++_){let U=x[_],E=U.start,L=U.count;for(let B=E,D=E+L;B<D;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new qt(u,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new I,ga=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Di(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Di(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Il("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Il("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},aM=0,Ns=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=is(),this.name="",this.type="Material",this.blending=qr,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Vh,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(i.blending=this.blending),this.side!==Fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zh&&(i.blendSrc=this.blendSrc),this.blendDst!==Vh&&(i.blendDst=this.blendDst),this.blendEquation!==or&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Is=new I,Bp=new I,yh=new I,ir=new I,Op=new I,Mh=new I,kp=new I,Bl=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bp.copy(t).add(e).multiplyScalar(.5),yh.copy(e).sub(t).normalize(),ir.copy(this.origin).sub(Bp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yh),a=ir.dot(this.direction),l=-ir.dot(yh),c=ir.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bp).addScaledVector(yh,u),d}intersectSphere(t,e){Is.subVectors(t.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,i,s,r){Op.subVectors(e,t),Mh.subVectors(i,t),kp.crossVectors(Op,Mh);let o=this.direction.dot(kp),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ir.subVectors(this.origin,t);let l=a*this.direction.dot(Mh.crossVectors(ir,Mh));if(l<0)return null;let c=a*this.direction.dot(Op.cross(ir));if(c<0||l+c>o)return null;let h=-a*ir.dot(kp);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bs=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ev=new Pe,Gr=new Bl,bh=new Us,nv=new I,Sh=new I,wh=new I,Th=new I,zp=new I,Ah=new I,iv=new I,Eh=new I,pe=class extends Un{constructor(t=new oe,e=new Bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ah.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(zp.fromBufferAttribute(f,t),o?Ah.addScaledVector(zp,h):Ah.addScaledVector(zp.sub(e),h))}e.add(Ah)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bh.copy(i.boundingSphere),bh.applyMatrix4(r),Gr.copy(t.ray).recast(t.near),!(bh.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(bh,nv)===null||Gr.origin.distanceToSquared(nv)>(t.far-t.near)**2))&&(ev.copy(r).invert(),Gr.copy(t.ray).applyMatrix4(ev),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,w=y;M<w;M+=3){let T=a.getX(M),C=a.getX(M+1),_=a.getX(M+2);s=Ch(this,m,t,i,c,h,f,T,C,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=Ch(this,o,t,i,c,h,f,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,w=y;M<w;M+=3){let T=M,C=M+1,_=M+2;s=Ch(this,m,t,i,c,h,f,T,C,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=g,y=g+1,M=g+2;s=Ch(this,o,t,i,c,h,f,x,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lM(n,t,e,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Fs,a),l===null)return null;Eh.copy(a),Eh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Eh);return c<e.near||c>e.far?null:{distance:c,point:Eh.clone(),object:n}}function Ch(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Sh),n.getVertexPosition(l,wh),n.getVertexPosition(c,Th);let h=lM(n,t,e,i,Sh,wh,Th,iv);if(h){let f=new I;rr.getBarycoord(iv,Sh,wh,Th,f),s&&(h.uv=rr.getInterpolatedAttribute(s,a,l,c,f,new ct)),r&&(h.uv1=rr.getInterpolatedAttribute(r,a,l,c,f,new ct)),o&&(h.normal=rr.getInterpolatedAttribute(o,a,l,c,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};rr.getNormal(Sh,wh,Th,u.normal),h.face=u,h.barycoord=f}return h}var Ol=class extends Hn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$e,h=$e,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xa=class extends qt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},la=new Pe,sv=new Pe,Rh=[],rv=new as,cM=new Pe,yl=new pe,Ml=new Us,va=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xa(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,la),rv.copy(t.boundingBox).applyMatrix4(la),this.boundingBox.union(rv)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,la),Ml.copy(t.boundingSphere).applyMatrix4(la),this.boundingSphere.union(Ml)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(i),t.ray.intersectsSphere(Ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,la),sv.multiplyMatrices(i,la),yl.matrixWorld=sv,yl.raycast(t,Rh);for(let o=0,a=Rh.length;o<a;o++){let l=Rh[o];l.instanceId=r,l.object=this,e.push(l)}Rh.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ol(new Float32Array(s*this.count),s,this.count,Iu,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vp=new I,hM=new I,uM=new ee,es=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vp.subVectors(i,e).cross(hM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Vp),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||uM.getNormalMatrix(t),s=this.coplanarPoint(Vp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hr=new Us,dM=new ct(.5,.5),Ph=new I,kl=class{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-p,w-x).normalize(),s[1].setComponents(c+o,d+h,m+p,w+x).normalize(),s[2].setComponents(c+a,d+f,m+v,w+y).normalize(),s[3].setComponents(c-a,d-f,m-v,w-y).normalize(),i)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,w-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,w-M).normalize(),e===Ui)s[5].setComponents(c+l,d+u,m+g,w+M).normalize();else if(e===Rl)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);let e=dM.distanceTo(t.center);return Hr.radius=.7071067811865476+e,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ph.x=s.normal.x>0?t.max.x:t.min.x,Ph.y=s.normal.y>0?t.max.y:t.min.y,Ph.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ph)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nu=class extends Ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ov=new Pe,jp=new Bl,Ih=new Us,Lh=new I,Ze=class extends Un{constructor(t=new oe,e=new nu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ih.copy(i.boundingSphere),Ih.applyMatrix4(s),Ih.radius+=r,t.ray.intersectsSphere(Ih)===!1)return;ov.copy(s).invert(),jp.copy(t.ray).applyMatrix4(ov);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);Lh.fromBufferAttribute(f,g),av(Lh,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Lh.fromBufferAttribute(f,p),av(Lh,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function av(n,t,e,i,s,r,o){let a=jp.distanceSqToPoint(n);if(a<e){let l=new I;jp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zl=class extends Hn{constructor(t=[],e=fr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ar=class extends Hn{constructor(t,e,i=Oi,s,r,o,a=$e,l=$e,c,h=ss,f=1){if(h!==ss&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},iu=class extends ar{constructor(t,e=Oi,i=fr,s,r,o=$e,a=$e,l,c=ss){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vl=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class n extends oe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2));function p(v,g,m,x,y,M,w,T,C,_,S){let U=M/C,E=w/_,L=M/2,B=w/2,D=T/2,O=C+1,N=_+1,k=0,Z=0,Q=new I;for(let lt=0;lt<N;lt++){let rt=lt*E-B;for(let ht=0;ht<O;ht++){let Ht=ht*U-L;Q[v]=Ht*x,Q[g]=rt*y,Q[m]=D,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(ht/C),f.push(1-lt/_),k+=1}}for(let lt=0;lt<_;lt++)for(let rt=0;rt<C;rt++){let ht=u+rt+O*lt,Ht=u+rt+O*(lt+1),ue=u+(rt+1)+O*(lt+1),he=u+(rt+1)+O*lt;l.push(ht,Ht,he),l.push(Ht,ue,he),Z+=6}a.addGroup(d,Z,S),d+=Z,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _a=class n extends oe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=i/2,m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(d,2));function x(){let M=new I,w=new I,T=0,C=(e-t)/i;for(let _=0;_<=r;_++){let S=[],U=_/r,E=U*(e-t)+t;for(let L=0;L<=s;L++){let B=L/s,D=B*l+a,O=Math.sin(D),N=Math.cos(D);w.x=E*O,w.y=-U*i+g,w.z=E*N,f.push(w.x,w.y,w.z),M.set(O,C,N).normalize(),u.push(M.x,M.y,M.z),d.push(B,1-U),S.push(p++)}v.push(S)}for(let _=0;_<s;_++)for(let S=0;S<r;S++){let U=v[S][_],E=v[S+1][_],L=v[S+1][_+1],B=v[S][_+1];(t>0||S!==0)&&(h.push(U,E,B),T+=3),(e>0||S!==r-1)&&(h.push(E,L,B),T+=3)}c.addGroup(m,T,0),m+=T}function y(M){let w=p,T=new ct,C=new I,_=0,S=M===!0?t:e,U=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*U,0),u.push(0,U,0),d.push(.5,.5),p++;let E=p;for(let L=0;L<=s;L++){let D=L/s*l+a,O=Math.cos(D),N=Math.sin(D);C.x=S*N,C.y=g*U,C.z=S*O,f.push(C.x,C.y,C.z),u.push(0,U,0),T.x=O*.5+.5,T.y=N*.5*U+.5,d.push(T.x,T.y),p++}for(let L=0;L<s;L++){let B=w+L,D=E+L;M===!0?h.push(D,D+1,B):h.push(D+1,D,B),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var su=class n extends oe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new I,M=new I,w=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],M),d(e[T+2],w),l(y,M,w,x)}function l(x,y,M,w){let T=w+1,C=[];for(let _=0;_<=T;_++){C[_]=[];let S=x.clone().lerp(M,_/T),U=y.clone().lerp(M,_/T),E=T-_;for(let L=0;L<=E;L++)L===0&&_===T?C[_][L]=S:C[_][L]=S.clone().lerp(U,L/E)}for(let _=0;_<T;_++)for(let S=0;S<2*(T-_)-1;S++){let U=Math.floor(S/2);S%2===0?(u(C[_][U+1]),u(C[_+1][U]),u(C[_][U])):(u(C[_][U+1]),u(C[_+1][U+1]),u(C[_+1][U]))}}function c(x){let y=new I;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(M,1-w)}p(),f()}function f(){for(let x=0;x<o.length;x+=6){let y=o[x+0],M=o[x+2],w=o[x+4],T=Math.max(y,M,w),C=Math.min(y,M,w);T>.9&&C<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,y){let M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let x=new I,y=new I,M=new I,w=new I,T=new ct,C=new ct,_=new ct;for(let S=0,U=0;S<r.length;S+=9,U+=6){x.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[U+0],o[U+1]),C.set(o[U+2],o[U+3]),_.set(o[U+4],o[U+5]),w.copy(x).add(y).add(M).divideScalar(3);let E=g(w);v(T,U+0,x,E),v(C,U+2,y,E),v(_,U+4,M,E)}}function v(x,y,M,w){w<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],o=[],a=new I,l=new Pe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ya=class extends li{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ru=class extends ya{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Fh=new I,Gp=new bm,Hp=new bm,Wp=new bm,Ma=class extends li{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fh.subVectors(s[0],s[1]).add(s[0]),c=Fh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Gp.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),Hp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),Wp.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Gp.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Hp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Wp.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Gp.calc(l),Hp.calc(l),Wp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lv(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function fM(n,t){let e=1-n;return e*e*t}function pM(n,t){return 2*(1-n)*n*t}function mM(n,t){return n*n*t}function Tl(n,t,e,i){return fM(n,t)+pM(n,e)+mM(n,i)}function gM(n,t){let e=1-n;return e*e*e*t}function xM(n,t){let e=1-n;return 3*e*e*n*t}function vM(n,t){return 3*(1-n)*n*n*t}function _M(n,t){return n*n*n*t}function Al(n,t,e,i,s){return gM(n,t)+xM(n,e)+vM(n,i)+_M(n,s)}var Gl=class extends li{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Al(t,s.x,r.x,o.x,a.x),Al(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ou=class extends li{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Al(t,s.x,r.x,o.x,a.x),Al(t,s.y,r.y,o.y,a.y),Al(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends li{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},au=class extends li{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends li{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(t,s.x,r.x,o.x),Tl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lu=class extends li{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(t,s.x,r.x,o.x),Tl(t,s.y,r.y,o.y),Tl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(lv(a,l.x,c.x,h.x,f.x),lv(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Qp=Object.freeze({__proto__:null,ArcCurve:ru,CatmullRomCurve3:Ma,CubicBezierCurve:Gl,CubicBezierCurve3:ou,EllipseCurve:ya,LineCurve:Hl,LineCurve3:au,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:lu,SplineCurve:Xl}),cu=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Qp[s.type]().fromJSON(s))}return this}},jr=class extends cu{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Hl(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Wl(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Gl(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Xl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ya(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ba=class extends jr{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new jr().fromJSON(s))}return this}};function yM(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Qv(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=TM(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ql(r,o,e,a,l,c,0),o}function Qv(n,t,e,i,s){let r;if(s===NM(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=cv(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=cv(o/i|0,n[o],n[o+1],r);return r&&Sa(r,r.next)&&($l(r),r=r.next),r}function Qr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Sa(e,e.next)||Ne(e.prev,e,e.next)===0)){if($l(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ql(n,t,e,i,s,r,o){if(!n)return;!o&&r&&PM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?bM(n,i,s,r):MM(n)){t.push(l.i,n.i,c.i),$l(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=SM(Qr(n),t),ql(n,t,e,i,s,r,2)):o===2&&wM(n,t,e,i,s,r):ql(Qr(n),t,e,i,s,r,1);break}}}function MM(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&bl(s,a,r,l,o,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),v=Math.max(a,l,c),g=Math.max(h,f,u),m=Jp(d,p,t,e,i),x=Jp(v,g,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=m&&M&&M.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&bl(a,h,l,f,c,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&bl(a,h,l,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&bl(a,h,l,f,c,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&bl(a,h,l,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function SM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Sa(i,s)&&Kv(i,e,e.next,s)&&Yl(i,s)&&Yl(s,i)&&(t.push(i.i,e.i,s.i),$l(e),$l(e.next),e=n=s),e=e.next}while(e!==n);return Qr(e)}function wM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&FM(o,a)){let l=t_(o,a);o=Qr(o,o.next),l=Qr(l,l.next),ql(o,t,e,i,s,r,0),ql(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function TM(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Qv(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(LM(c))}s.sort(AM);for(let r=0;r<s.length;r++)e=EM(s[r],e);return e}function AM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function EM(n,t){let e=CM(n,t);if(!e)return t;let i=t_(e,n);return Qr(i,i.next),Qr(e,e.next)}function CM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Sa(n,e))return e;do{if(Sa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Jv(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Yl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&RM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function RM(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function PM(n,t,e,i){let s=n;do s.z===0&&(s.z=Jp(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,IM(s)}function IM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Jp(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function LM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Jv(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function bl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Jv(n,t,e,i,s,r,o,a)}function FM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!DM(n,t)&&(Yl(n,t)&&Yl(t,n)&&UM(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||Sa(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Sa(n,t){return n.x===t.x&&n.y===t.y}function Kv(n,t,e,i){let s=Uh(Ne(n,t,e)),r=Uh(Ne(n,t,i)),o=Uh(Ne(e,i,n)),a=Uh(Ne(e,i,t));return!!(s!==r&&o!==a||s===0&&Dh(n,e,t)||r===0&&Dh(n,i,t)||o===0&&Dh(e,n,i)||a===0&&Dh(e,t,i))}function Dh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uh(n){return n>0?1:n<0?-1:0}function DM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kv(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Yl(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function UM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function t_(n,t){let e=Kp(n.i,n.x,n.y),i=Kp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function cv(n,t,e,i){let s=Kp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $l(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function NM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var tm=class{static triangulate(t,e,i=2){return yM(t,e,i)}},Xr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];hv(t),uv(i,t);let o=t.length;e.forEach(hv);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,uv(i,e[l]);let a=tm.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function hv(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function uv(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Zl=class n extends oe{constructor(t=new ba([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:BM,y,M=!1,w,T,C,_;if(m){y=m.getSpacedPoints(h),M=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,K),T=new I,C=new I,_=new I}u||(g=0,d=0,p=0,v=0);let S=a.extractPoints(c),U=S.shape,E=S.holes;if(!Xr.isClockWise(U)){U=U.reverse();for(let K=0,st=E.length;K<st;K++){let tt=E[K];Xr.isClockWise(tt)&&(E[K]=tt.reverse())}}function B(K){let tt=10000000000000001e-36,gt=K[0];for(let P=1;P<=K.length;P++){let Dt=P%K.length,_t=K[Dt],zt=_t.x-gt.x,ft=_t.y-gt.y,R=zt*zt+ft*ft,b=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(gt.x),Math.abs(gt.y)),z=tt*b*b;if(R<=z){K.splice(Dt,1),P--;continue}gt=_t}}B(U),E.forEach(B);let D=E.length,O=U;for(let K=0;K<D;K++){let st=E[K];U=U.concat(st)}function N(K,st,tt){return st||jt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(st,tt)}let k=U.length;function Z(K,st,tt){let gt,P,Dt,_t=K.x-st.x,zt=K.y-st.y,ft=tt.x-K.x,R=tt.y-K.y,b=_t*_t+zt*zt,z=_t*R-zt*ft;if(Math.abs(z)>Number.EPSILON){let q=Math.sqrt(b),et=Math.sqrt(ft*ft+R*R),$=st.x-zt/q,wt=st.y+_t/q,dt=tt.x-R/et,Ct=tt.y+ft/et,Wt=((dt-$)*R-(Ct-wt)*ft)/(_t*R-zt*ft);gt=$+_t*Wt-K.x,P=wt+zt*Wt-K.y;let it=gt*gt+P*P;if(it<=2)return new ct(gt,P);Dt=Math.sqrt(it/2)}else{let q=!1;_t>Number.EPSILON?ft>Number.EPSILON&&(q=!0):_t<-Number.EPSILON?ft<-Number.EPSILON&&(q=!0):Math.sign(zt)===Math.sign(R)&&(q=!0),q?(gt=-zt,P=_t,Dt=Math.sqrt(b)):(gt=_t,P=zt,Dt=Math.sqrt(b/2))}return new ct(gt/Dt,P/Dt)}let Q=[];for(let K=0,st=O.length,tt=st-1,gt=K+1;K<st;K++,tt++,gt++)tt===st&&(tt=0),gt===st&&(gt=0),Q[K]=Z(O[K],O[tt],O[gt]);let lt=[],rt,ht=Q.concat();for(let K=0,st=D;K<st;K++){let tt=E[K];rt=[];for(let gt=0,P=tt.length,Dt=P-1,_t=gt+1;gt<P;gt++,Dt++,_t++)Dt===P&&(Dt=0),_t===P&&(_t=0),rt[gt]=Z(tt[gt],tt[Dt],tt[_t]);lt.push(rt),ht=ht.concat(rt)}let Ht;if(g===0)Ht=Xr.triangulateShape(O,E);else{let K=[],st=[];for(let tt=0;tt<g;tt++){let gt=tt/g,P=d*Math.cos(gt*Math.PI/2),Dt=p*Math.sin(gt*Math.PI/2)+v;for(let _t=0,zt=O.length;_t<zt;_t++){let ft=N(O[_t],Q[_t],Dt);It(ft.x,ft.y,-P),gt===0&&K.push(ft)}for(let _t=0,zt=D;_t<zt;_t++){let ft=E[_t];rt=lt[_t];let R=[];for(let b=0,z=ft.length;b<z;b++){let q=N(ft[b],rt[b],Dt);It(q.x,q.y,-P),gt===0&&R.push(q)}gt===0&&st.push(R)}}Ht=Xr.triangulateShape(K,st)}let ue=Ht.length,he=p+v;for(let K=0;K<k;K++){let st=u?N(U[K],ht[K],he):U[K];M?(C.copy(w.normals[0]).multiplyScalar(st.x),T.copy(w.binormals[0]).multiplyScalar(st.y),_.copy(y[0]).add(C).add(T),It(_.x,_.y,_.z)):It(st.x,st.y,0)}for(let K=1;K<=h;K++)for(let st=0;st<k;st++){let tt=u?N(U[st],ht[st],he):U[st];M?(C.copy(w.normals[K]).multiplyScalar(tt.x),T.copy(w.binormals[K]).multiplyScalar(tt.y),_.copy(y[K]).add(C).add(T),It(_.x,_.y,_.z)):It(tt.x,tt.y,f/h*K)}for(let K=g-1;K>=0;K--){let st=K/g,tt=d*Math.cos(st*Math.PI/2),gt=p*Math.sin(st*Math.PI/2)+v;for(let P=0,Dt=O.length;P<Dt;P++){let _t=N(O[P],Q[P],gt);It(_t.x,_t.y,f+tt)}for(let P=0,Dt=E.length;P<Dt;P++){let _t=E[P];rt=lt[P];for(let zt=0,ft=_t.length;zt<ft;zt++){let R=N(_t[zt],rt[zt],gt);M?It(R.x,R.y+y[h-1].y,y[h-1].x+tt):It(R.x,R.y,f+tt)}}}J(),ut();function J(){let K=s.length/3;if(u){let st=0,tt=k*st;for(let gt=0;gt<ue;gt++){let P=Ht[gt];kt(P[2]+tt,P[1]+tt,P[0]+tt)}st=h+g*2,tt=k*st;for(let gt=0;gt<ue;gt++){let P=Ht[gt];kt(P[0]+tt,P[1]+tt,P[2]+tt)}}else{for(let st=0;st<ue;st++){let tt=Ht[st];kt(tt[2],tt[1],tt[0])}for(let st=0;st<ue;st++){let tt=Ht[st];kt(tt[0]+k*h,tt[1]+k*h,tt[2]+k*h)}}i.addGroup(K,s.length/3-K,0)}function ut(){let K=s.length/3,st=0;ot(O,st),st+=O.length;for(let tt=0,gt=E.length;tt<gt;tt++){let P=E[tt];ot(P,st),st+=P.length}i.addGroup(K,s.length/3-K,1)}function ot(K,st){let tt=K.length;for(;--tt>=0;){let gt=tt,P=tt-1;P<0&&(P=K.length-1);for(let Dt=0,_t=h+g*2;Dt<_t;Dt++){let zt=k*Dt,ft=k*(Dt+1),R=st+gt+zt,b=st+P+zt,z=st+P+ft,q=st+gt+ft;Zt(R,b,z,q)}}}function It(K,st,tt){l.push(K),l.push(st),l.push(tt)}function kt(K,st,tt){me(K),me(st),me(tt);let gt=s.length/3,P=x.generateTopUV(i,s,gt-3,gt-2,gt-1);Kt(P[0]),Kt(P[1]),Kt(P[2])}function Zt(K,st,tt,gt){me(K),me(st),me(gt),me(st),me(tt),me(gt);let P=s.length/3,Dt=x.generateSideWallUV(i,s,P-6,P-3,P-2,P-1);Kt(Dt[0]),Kt(Dt[1]),Kt(Dt[3]),Kt(Dt[1]),Kt(Dt[2]),Kt(Dt[3])}function me(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Kt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return OM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qp[s.type]().fromJSON(s)),new n(i,t.options)}},BM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-f),new ct(u,1-p),new ct(v,1-m)]:[new ct(a,1-l),new ct(h,1-f),new ct(d,1-p),new ct(g,1-m)]}};function OM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jl=class n extends su{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ql=class n extends oe{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new I,u=new ct,d=new I,p=new I,v=new I,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=e;x++){let y=i+x*h*s,M=Math.sin(y),w=Math.cos(y);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*M,f.y=t[T].y,f.z=t[T].x*w,o.push(f.x,f.y,f.z),u.x=x/e,u.y=T/(t.length-1),a.push(u.x,u.y);let C=l[3*T+0]*M,_=l[3*T+1],S=l[3*T+0]*w;c.push(C,_,S)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let M=y+x*t.length,w=M,T=M+t.length,C=M+t.length+1,_=M+1;r.push(w,T,_),r.push(C,_,T)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var En=class n extends oe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*u-o;for(let y=0;y<c;y++){let M=y*f-r;p.push(M,-x,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let y=x+c*m,M=x+c*(m+1),w=x+1+c*(m+1),T=x+1+c*m;d.push(y,M,T),d.push(M,w,T)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var lr=class n extends oe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new I,u=new I,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],y=m/i,M=0;m===0&&o===0?M=.5/e:m===i&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let T=w/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(T+M,1-y),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let y=h[m][x+1],M=h[m][x],w=h[m+1][x],T=h[m+1][x+1];(m!==0||o>0)&&d.push(y,M,T),(m!==i-1||l<Math.PI)&&d.push(M,w,T)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class n extends oe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new I,d=new I,p=new I;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,y=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(m,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function ro(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=ro(n[e]);for(let s in i)t[s]=i[s]}return t}function kM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var e_={clone:ro,merge:Rn},zM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,se=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zM,this.fragmentShader=VM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ro(t.uniforms),this.uniformsGroups=kM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},hu=class extends se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends Ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ym,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kr=class extends Jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var uu=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},du=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nh(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fu=class extends cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qp,endingEnd:qp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yp:r=t,a=2*e-i;break;case $p:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yp:o=t,l=2*i-e;break;case $p:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,x=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,y=(-1-d)*g+(1.5+d)*v+.5*p,M=d*g-d*v;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+x*o[c+w]+y*o[l+w]+M*o[f+w];return r}},pu=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},mu=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gu=class extends cr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let v=(i-e)/(s-e),g=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*v;return r}let d=a*2,p=t-1;for(let v=0;v!==a;++v){let g=o[c+v],m=o[l+v],x=p*d+v*2,y=u[x],M=u[x+1],w=t*d+v*2,T=f[w],C=f[w+1],_=(i-e)/(s-e),S,U,E,L,B;for(let D=0;D<8;D++){S=_*_,U=S*_,E=1-_,L=E*E,B=L*E;let N=B*e+3*L*_*y+3*E*S*T+U*s-i;if(Math.abs(N)<1e-10)break;let k=3*L*(y-e)+6*E*_*(T-y)+3*S*(s-T);if(Math.abs(k)<1e-10)break;_=_-N/k,_=Math.max(0,Math.min(1,_))}r[v]=B*g+3*L*_*M+3*E*S*C+U*m}return r}},ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nh(e,this.TimeBufferType),this.values=Nh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nh(t.times,Array),values:Nh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case El:e=this.InterpolantFactoryMethodDiscrete;break;case Qh:e=this.InterpolantFactoryMethodLinear;break;case kh:e=this.InterpolantFactoryMethodSmooth;break;case Xp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return Qh;case this.InterpolantFactoryMethodSmooth:return kh;case this.InterpolantFactoryMethodBezier:return Xp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&I3(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Qh;var hr=class extends ci{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=El;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};xu.prototype.ValueTypeName="color";var vu=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};vu.prototype.ValueTypeName="number";var _u=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)rs.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jl=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _u(this.times,this.values,this.getValueSize(),t)}};Jl.prototype.ValueTypeName="quaternion";Jl.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends ci{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=El;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends ci{constructor(t,e,i,s){super(t,e,i,s)}};yu.prototype.ValueTypeName="vector";var Mu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},n_=new Mu,bu=class{constructor(t){this.manager=t!==void 0?t:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bh=new I,Oh=new rs,ts=new I,to=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bh,Oh,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bh,Oh,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Bh,Oh,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bh,Oh,ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sr=new I,dv=new ct,fv=new ct,An=class extends to{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,dv,fv),e.subVectors(fv,dv)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kl=class extends to{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var dr=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ca=-90,ha=1,Su=class extends Un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(ca,ha,t,e);s.layers=this.layers,this.add(s);let r=new An(ca,ha,t,e);r.layers=this.layers,this.add(r);let o=new An(ca,ha,t,e);o.layers=this.layers,this.add(o);let a=new An(ca,ha,t,e);a.layers=this.layers,this.add(a);let l=new An(ca,ha,t,e);l.layers=this.layers,this.add(l);let c=new An(ca,ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},wu=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wm="\\[\\]\\.:\\/",GM=new RegExp("["+wm+"]","g"),Tm="[^"+wm+"]",HM="[^"+wm.replace("\\.","")+"]",WM=/((?:WC+[\/:])*)/.source.replace("WC",Tm),XM=/(WCOD+)?/.source.replace("WCOD",HM),qM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tm),YM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tm),$M=new RegExp("^"+WM+XM+qM+YM+"$"),ZM=["material","materials","bones","map"],em=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(GM,"")}static parseTrackName(t){let e=$M.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ZM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=em;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RC=new Float32Array(1);var tc=class extends Zr{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function Am(n,t,e,i){let s=jM(i);switch(e){case vm:return n*t;case Iu:return n*t/s.components*s.byteLength;case Lu:return n*t/s.components*s.byteLength;case no:return n*t*2/s.components*s.byteLength;case Fu:return n*t*2/s.components*s.byteLength;case _m:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Du:return n*t*4/s.components*s.byteLength;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nu:case Ou:return Math.max(n,16)*Math.max(t,8)/4;case Uu:case Bu:return Math.max(n,8)*Math.max(t,8)/2;case ku:case zu:case Gu:case Hu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vu:case Wu:case Xu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $u:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ju:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ku:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case td:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ed:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case id:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case od:case ad:case ld:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cd:case hd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ud:case dd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jM(n){switch(n){case hi:case pm:return{byteLength:1,components:1};case Aa:case mm:case bi:return{byteLength:2,components:1};case Ru:case Pu:return{byteLength:2,components:4};case Oi:case Cu:case Mi:return{byteLength:4,components:1};case gm:case xm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function T_(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function eb(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var nb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ib=`#ifdef USE_ALPHAHASH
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
#endif`,sb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ob=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ab=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lb=`#ifdef USE_AOMAP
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
#endif`,cb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hb=`#ifdef USE_BATCHING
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
#endif`,ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,db=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mb=`#ifdef USE_IRIDESCENCE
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
#endif`,gb=`#ifdef USE_BUMPMAP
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
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tb=`#define PI 3.141592653589793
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
} // validated`,Ab=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eb=`vec3 transformedNormal = objectNormal;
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
#endif`,Cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Db=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Bb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ob=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hb=`#ifdef USE_GRADIENTMAP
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
}`,Wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yb=`uniform bool receiveShadow;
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
#endif`,$b=`#ifdef USE_ENVMAP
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
#endif`,Zb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kb=`PhysicalMaterial material;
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
#endif`,tS=`uniform sampler2D dfgLUT;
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
}`,eS=`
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
#endif`,nS=`#if defined( RE_IndirectDiffuse )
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
#endif`,iS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uS=`#if defined( USE_POINTS_UV )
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
#endif`,dS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`#ifdef USE_MORPHTARGETS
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
#endif`,vS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_S=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,MS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wS=`#ifdef USE_NORMALMAP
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
#endif`,TS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ES=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,US=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zS=`float getShadowMask() {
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
}`,VS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GS=`#ifdef USE_SKINNING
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
#endif`,HS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WS=`#ifdef USE_SKINNING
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
#endif`,XS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,jS=`#ifdef USE_TRANSMISSION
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
#endif`,QS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ew=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nw=`uniform sampler2D t2D;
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
}`,iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ow=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aw=`#include <common>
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
}`,lw=`#if DEPTH_PACKING == 3200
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
}`,cw=`#define DISTANCE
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
}`,hw=`#define DISTANCE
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
}`,uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fw=`uniform float scale;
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
}`,pw=`uniform vec3 diffuse;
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
}`,mw=`#include <common>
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
}`,gw=`uniform vec3 diffuse;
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
}`,xw=`#define LAMBERT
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
}`,vw=`#define LAMBERT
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
}`,_w=`#define MATCAP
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
}`,yw=`#define MATCAP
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
}`,Mw=`#define NORMAL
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
}`,bw=`#define NORMAL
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
}`,Sw=`#define PHONG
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
}`,ww=`#define PHONG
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
}`,Tw=`#define STANDARD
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
}`,Aw=`#define STANDARD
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
}`,Ew=`#define TOON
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
}`,Cw=`#define TOON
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
}`,Rw=`uniform float size;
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
}`,Pw=`uniform vec3 diffuse;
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
}`,Iw=`#include <common>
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
}`,Lw=`uniform vec3 color;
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
}`,Fw=`uniform float rotation;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:nb,alphahash_pars_fragment:ib,alphamap_fragment:sb,alphamap_pars_fragment:rb,alphatest_fragment:ob,alphatest_pars_fragment:ab,aomap_fragment:lb,aomap_pars_fragment:cb,batching_pars_vertex:hb,batching_vertex:ub,begin_vertex:db,beginnormal_vertex:fb,bsdfs:pb,iridescence_fragment:mb,bumpmap_pars_fragment:gb,clipping_planes_fragment:xb,clipping_planes_pars_fragment:vb,clipping_planes_pars_vertex:_b,clipping_planes_vertex:yb,color_fragment:Mb,color_pars_fragment:bb,color_pars_vertex:Sb,color_vertex:wb,common:Tb,cube_uv_reflection_fragment:Ab,defaultnormal_vertex:Eb,displacementmap_pars_vertex:Cb,displacementmap_vertex:Rb,emissivemap_fragment:Pb,emissivemap_pars_fragment:Ib,colorspace_fragment:Lb,colorspace_pars_fragment:Fb,envmap_fragment:Db,envmap_common_pars_fragment:Ub,envmap_pars_fragment:Nb,envmap_pars_vertex:Bb,envmap_physical_pars_fragment:$b,envmap_vertex:Ob,fog_vertex:kb,fog_pars_vertex:zb,fog_fragment:Vb,fog_pars_fragment:Gb,gradientmap_pars_fragment:Hb,lightmap_pars_fragment:Wb,lights_lambert_fragment:Xb,lights_lambert_pars_fragment:qb,lights_pars_begin:Yb,lights_toon_fragment:Zb,lights_toon_pars_fragment:jb,lights_phong_fragment:Qb,lights_phong_pars_fragment:Jb,lights_physical_fragment:Kb,lights_physical_pars_fragment:tS,lights_fragment_begin:eS,lights_fragment_maps:nS,lights_fragment_end:iS,logdepthbuf_fragment:sS,logdepthbuf_pars_fragment:rS,logdepthbuf_pars_vertex:oS,logdepthbuf_vertex:aS,map_fragment:lS,map_pars_fragment:cS,map_particle_fragment:hS,map_particle_pars_fragment:uS,metalnessmap_fragment:dS,metalnessmap_pars_fragment:fS,morphinstance_vertex:pS,morphcolor_vertex:mS,morphnormal_vertex:gS,morphtarget_pars_vertex:xS,morphtarget_vertex:vS,normal_fragment_begin:_S,normal_fragment_maps:yS,normal_pars_fragment:MS,normal_pars_vertex:bS,normal_vertex:SS,normalmap_pars_fragment:wS,clearcoat_normal_fragment_begin:TS,clearcoat_normal_fragment_maps:AS,clearcoat_pars_fragment:ES,iridescence_pars_fragment:CS,opaque_fragment:RS,packing:PS,premultiplied_alpha_fragment:IS,project_vertex:LS,dithering_fragment:FS,dithering_pars_fragment:DS,roughnessmap_fragment:US,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:BS,shadowmap_pars_vertex:OS,shadowmap_vertex:kS,shadowmask_pars_fragment:zS,skinbase_vertex:VS,skinning_pars_vertex:GS,skinning_vertex:HS,skinnormal_vertex:WS,specularmap_fragment:XS,specularmap_pars_fragment:qS,tonemapping_fragment:YS,tonemapping_pars_fragment:$S,transmission_fragment:ZS,transmission_pars_fragment:jS,uv_pars_fragment:QS,uv_pars_vertex:JS,uv_vertex:KS,worldpos_vertex:tw,background_vert:ew,background_frag:nw,backgroundCube_vert:iw,backgroundCube_frag:sw,cube_vert:rw,cube_frag:ow,depth_vert:aw,depth_frag:lw,distance_vert:cw,distance_frag:hw,equirect_vert:uw,equirect_frag:dw,linedashed_vert:fw,linedashed_frag:pw,meshbasic_vert:mw,meshbasic_frag:gw,meshlambert_vert:xw,meshlambert_frag:vw,meshmatcap_vert:_w,meshmatcap_frag:yw,meshnormal_vert:Mw,meshnormal_frag:bw,meshphong_vert:Sw,meshphong_frag:ww,meshphysical_vert:Tw,meshphysical_frag:Aw,meshtoon_vert:Ew,meshtoon_frag:Cw,points_vert:Rw,points_frag:Pw,shadow_vert:Iw,shadow_frag:Lw,sprite_vert:Fw,sprite_frag:Dw},vt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},hs={basic:{uniforms:Rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Rn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Rn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Rn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Rn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Rn([vt.points,vt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Rn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Rn([vt.common,vt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Rn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Rn([vt.sprite,vt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Rn([vt.common,vt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Rn([vt.lights,vt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};hs.physical={uniforms:Rn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var md={r:0,b:0,g:0},oo=new Ni,Uw=new Pe;function Nw(n,t,e,i,s,r){let o=new Jt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1,M=d(x);M===null?g(o,a):M&&M.isColor&&(g(M,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,y){let M=d(y);M&&(M.isCubeTexture||M.mapping===nc)?(c===void 0&&(c=new pe(new ls(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:ro(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),oo.copy(y.backgroundRotation),oo.x*=-1,oo.y*=-1,oo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uw.makeRotationFromEuler(oo)),c.material.toneMapped=fe.getTransfer(M.colorSpace)!==Me,(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pe(new En(2,2),new se({name:"BackgroundMaterial",uniforms:ro(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(M.colorSpace)!==Me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,y){x.getRGB(md,Sm(n)),e.buffers.color.setClear(md.r,md.g,md.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:v,dispose:m}}function Bw(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(E,L,B,D,O){let N=!1,k=f(E,D,B,L);r!==k&&(r=k,c(r.object)),N=d(E,D,B,O),N&&p(E,D,B,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(E,L,B,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,L,B,D){let O=D.wireframe===!0,N=i[L.id];N===void 0&&(N={},i[L.id]=N);let k=E.isInstancedMesh===!0?E.id:0,Z=N[k];Z===void 0&&(Z={},N[k]=Z);let Q=Z[B.id];Q===void 0&&(Q={},Z[B.id]=Q);let lt=Q[O];return lt===void 0&&(lt=u(l()),Q[O]=lt),lt}function u(E){let L=[],B=[],D=[];for(let O=0;O<e;O++)L[O]=0,B[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:D,object:E,attributes:{},index:null}}function d(E,L,B,D){let O=r.attributes,N=L.attributes,k=0,Z=B.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let rt=O[Q],ht=N[Q];if(ht===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor)),rt===void 0||rt.attribute!==ht||ht&&rt.data!==ht.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(E,L,B,D){let O={},N=L.attributes,k=0,Z=B.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let rt=N[Q];rt===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(rt=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(rt=E.instanceColor));let ht={};ht.attribute=rt,rt&&rt.data&&(ht.data=rt.data),O[Q]=ht,k++}r.attributes=O,r.attributesNum=k,r.index=D}function v(){let E=r.newAttributes;for(let L=0,B=E.length;L<B;L++)E[L]=0}function g(E){m(E,0)}function m(E,L){let B=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;B[E]=1,D[E]===0&&(n.enableVertexAttribArray(E),D[E]=1),O[E]!==L&&(n.vertexAttribDivisor(E,L),O[E]=L)}function x(){let E=r.newAttributes,L=r.enabledAttributes;for(let B=0,D=L.length;B<D;B++)L[B]!==E[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function y(E,L,B,D,O,N,k){k===!0?n.vertexAttribIPointer(E,L,B,O,N):n.vertexAttribPointer(E,L,B,D,O,N)}function M(E,L,B,D){v();let O=D.attributes,N=B.getAttributes(),k=L.defaultAttributeValues;for(let Z in N){let Q=N[Z];if(Q.location>=0){let lt=O[Z];if(lt===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor)),lt!==void 0){let rt=lt.normalized,ht=lt.itemSize,Ht=t.get(lt);if(Ht===void 0)continue;let ue=Ht.buffer,he=Ht.type,J=Ht.bytesPerElement,ut=he===n.INT||he===n.UNSIGNED_INT||lt.gpuType===Cu;if(lt.isInterleavedBufferAttribute){let ot=lt.data,It=ot.stride,kt=lt.offset;if(ot.isInstancedInterleavedBuffer){for(let Zt=0;Zt<Q.locationSize;Zt++)m(Q.location+Zt,ot.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Zt=0;Zt<Q.locationSize;Zt++)g(Q.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Zt=0;Zt<Q.locationSize;Zt++)y(Q.location+Zt,ht/Q.locationSize,he,rt,It*J,(kt+ht/Q.locationSize*Zt)*J,ut)}else{if(lt.isInstancedBufferAttribute){for(let ot=0;ot<Q.locationSize;ot++)m(Q.location+ot,lt.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ot=0;ot<Q.locationSize;ot++)g(Q.location+ot);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let ot=0;ot<Q.locationSize;ot++)y(Q.location+ot,ht/Q.locationSize,he,rt,ht*J,ht/Q.locationSize*ot*J,ut)}}else if(k!==void 0){let rt=k[Z];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(Q.location,rt);break;case 3:n.vertexAttrib3fv(Q.location,rt);break;case 4:n.vertexAttrib4fv(Q.location,rt);break;default:n.vertexAttrib1fv(Q.location,rt)}}}}x()}function w(){S();for(let E in i){let L=i[E];for(let B in L){let D=L[B];for(let O in D){let N=D[O];for(let k in N)h(N[k].object),delete N[k];delete D[O]}}delete i[E]}}function T(E){if(i[E.id]===void 0)return;let L=i[E.id];for(let B in L){let D=L[B];for(let O in D){let N=D[O];for(let k in N)h(N[k].object),delete N[k];delete D[O]}}delete i[E.id]}function C(E){for(let L in i){let B=i[L];for(let D in B){let O=B[D];if(O[E.id]===void 0)continue;let N=O[E.id];for(let k in N)h(N[k].object),delete N[k];delete O[E.id]}}}function _(E){for(let L in i){let B=i[L],D=E.isInstancedMesh===!0?E.id:0,O=B[D];if(O!==void 0){for(let N in O){let k=O[N];for(let Z in k)h(k[Z].object),delete k[Z];delete O[N]}delete B[D],Object.keys(B).length===0&&delete i[L]}}}function S(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:U,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Ow(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kw(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Si&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let _=C===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==hi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mi&&!_)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:T}}function zw(n){let t=this,e=null,i=0,s=!1,r=!1,o=new es,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,y=x*4,M=m.clippingState||null;l.value=M,M=h(p,u,y,d);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=d;y!==v;++y,M+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var gr=4,i_=[.125,.215,.35,.446,.526,.582],lo=20,Vw=256,lc=new Kl,s_=new Jt,Em=null,Cm=0,Rm=0,Pm=!1,Gw=new I,Pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Gw}=r;Em=this._renderer.getRenderTarget(),Cm=this._renderer.getActiveCubeFace(),Rm=this._renderer.getActiveMipmapLevel(),Pm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Em,Cm,Rm),this._renderer.xr.enabled=Pm,t.scissorTest=!1,Ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fr||t.mapping===eo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Em=this._renderer.getRenderTarget(),Cm=this._renderer.getActiveCubeFace(),Rm=this._renderer.getActiveMipmapLevel(),Pm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:bi,format:Si,colorSpace:$r,depthBuffer:!1},s=r_(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=r_(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Hw(r)),this._blurMaterial=Xw(r,t,e),this._ggxMaterial=Ww(r,t,e)}return s}_compileMaterial(t){let e=new pe(new oe,t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,i,s,r){let l=new An(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(s_),f.toneMapping=Bi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pe(new ls,new Bs({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,m=!0):(g.color.copy(s_),m=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Ca(s,M*w,y>2?w:0,w,w),f.setRenderTarget(s),m&&f.render(v,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===fr||t.mapping===eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=a_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o_());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ca(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,lc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:p}=this,v=this._sizeLods[i],g=3*v*(i>p-gr?i-p+gr:0),m=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,Ca(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(a,lc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Ca(t,g,m,3*v,2*v),s.setRenderTarget(t),s.render(a,lc)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&jt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lo-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):lo;g>lo&&Qt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${lo}`);let m=[],x=0;for(let C=0;C<lo;++C){let _=C/v,S=Math.exp(-_*_/2);m.push(S),C===0?x+=S:C<g&&(x+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let M=this._sizeLods[s],w=3*M*(s>y-gr?s-y+gr:0),T=4*(this._cubeSize-M);Ca(e,w,T,3*M,2*M),l.setRenderTarget(e),l.render(f,lc)}};function Hw(n){let t=[],e=[],i=[],s=n,r=n-gr+1+i_.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-gr?l=i_[o-n+gr-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*d),y=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,_=T>2?0:-1,S=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];x.set(S,v*p*T),y.set(u,g*p*T);let U=[T,T,T,T,T,T];M.set(U,m*p*T)}let w=new oe;w.setAttribute("position",new qt(x,v)),w.setAttribute("uv",new qt(y,g)),w.setAttribute("faceIndex",new qt(M,m)),i.push(new pe(w,null)),s>gr&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function r_(n,t,e){let i=new Dn(n,t,e);return i.texture.mapping=nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ww(n,t,e){return new se({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Vw,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_d(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Xw(n,t,e){let i=new Float32Array(lo),s=new I(0,1,0);return new se({name:"SphericalGaussianBlur",defines:{n:lo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_d(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function o_(){return new se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_d(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function a_(){return new se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function _d(){return`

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
	`}var xd=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new se({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:yi});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===pr&&(e.minFilter=vn),new Su(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function qw(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Tu||d===Au)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new xd(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,p=d===Tu||d===Au,v=d===fr||d===eo;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Pa(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Pa(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Tu?u.mapping=fr:d===Au&&(u.mapping=eo),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Yw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ll("WebGLRenderer: "+i+" extension not supported."),s}}}function $w(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(p===void 0)return;if(d!==null){let x=d.array;v=d.version;for(let y=0,M=x.length;y<M;y+=3){let w=x[y+0],T=x[y+1],C=x[y+2];u.push(w,T,T,C,C,w)}}else{let x=p.array;v=p.version;for(let y=0,M=x.length/3-1;y<M;y+=3){let w=y+0,T=y+1,C=y+2;u.push(w,T,T,C,C,w)}}let g=new(p.count>=65535?Nl:Ul)(u,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Zw(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function f(u,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*v[x];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function jw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Qw(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*w*4*f),C=new Fl(T,M,w,f);C.type=Mi,C.needsUpdate=!0;let _=y*4;for(let U=0;U<f;U++){let E=g[U],L=m[U],B=x[U],D=M*w*4*U;for(let O=0;O<E.count;O++){let N=O*_;d===!0&&(s.fromBufferAttribute(E,O),T[D+N+0]=s.x,T[D+N+1]=s.y,T[D+N+2]=s.z,T[D+N+3]=0),p===!0&&(s.fromBufferAttribute(L,O),T[D+N+4]=s.x,T[D+N+5]=s.y,T[D+N+6]=s.z,T[D+N+7]=0),v===!0&&(s.fromBufferAttribute(B,O),T[D+N+8]=s.x,T[D+N+9]=s.y,T[D+N+10]=s.z,T[D+N+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ct(M,w)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Jw(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Kw={[om]:"LINEAR_TONE_MAPPING",[am]:"REINHARD_TONE_MAPPING",[lm]:"CINEON_TONE_MAPPING",[cm]:"ACES_FILMIC_TONE_MAPPING",[um]:"AGX_TONE_MAPPING",[dm]:"NEUTRAL_TONE_MAPPING",[hm]:"CUSTOM_TONE_MAPPING"};function tT(n,t,e,i,s){let r=new Dn(t,e,{type:n,depthBuffer:i,stencilBuffer:s}),o=new Dn(t,e,{type:bi,depthBuffer:!1,stencilBuffer:!1}),a=new oe;a.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new _e([0,2,0,0,2,0],2));let l=new hu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new pe(a,l),h=new Kl(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,v=null,g=[],m=!1;this.setSize=function(x,y){r.setSize(x,y),o.setSize(x,y);for(let M=0;M<g.length;M++){let w=g[M];w.setSize&&w.setSize(x,y)}},this.setEffects=function(x){g=x,m=g.length>0&&g[0].isRenderPass===!0;let y=r.width,M=r.height;for(let w=0;w<g.length;w++){let T=g[w];T.setSize&&T.setSize(y,M)}},this.begin=function(x,y){if(d||x.toneMapping===Bi&&g.length===0)return!1;if(v=y,y!==null){let M=y.width,w=y.height;(r.width!==M||r.height!==w)&&this.setSize(M,w)}return m===!1&&x.setRenderTarget(r),p=x.toneMapping,x.toneMapping=Bi,!0},this.hasRenderPass=function(){return m},this.end=function(x,y){x.toneMapping=p,d=!0;let M=r,w=o;for(let T=0;T<g.length;T++){let C=g[T];if(C.enabled!==!1&&(C.render(x,w,M,y),C.needsSwap!==!1)){let _=M;M=w,w=_}}if(f!==x.outputColorSpace||u!==x.toneMapping){f=x.outputColorSpace,u=x.toneMapping,l.defines={},fe.getTransfer(f)===Me&&(l.defines.SRGB_TRANSFER="");let T=Kw[u];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(v),x.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var A_=new Hn,Fm=new ar(1,1),E_=new Fl,C_=new eu,R_=new zl,l_=[],c_=[],h_=new Float32Array(16),u_=new Float32Array(9),d_=new Float32Array(4);function Ia(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=l_[s];if(r===void 0&&(r=new Float32Array(s),l_[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yd(n,t){let e=c_[t];e===void 0&&(e=new Int32Array(t),c_[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function eT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function iT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function sT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function rT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;d_.set(i),n.uniformMatrix2fv(this.addr,!1,d_),on(e,i)}}function oT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;u_.set(i),n.uniformMatrix3fv(this.addr,!1,u_),on(e,i)}}function aT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;h_.set(i),n.uniformMatrix4fv(this.addr,!1,h_),on(e,i)}}function lT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function hT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function uT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function dT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function pT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function mT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function gT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fm.compareFunction=e.isReversedDepthBuffer()?pd:fd,r=Fm):r=A_,e.setTexture2D(t||r,s)}function xT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||C_,s)}function vT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||R_,s)}function _T(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||E_,s)}function yT(n){switch(n){case 5126:return eT;case 35664:return nT;case 35665:return iT;case 35666:return sT;case 35674:return rT;case 35675:return oT;case 35676:return aT;case 5124:case 35670:return lT;case 35667:case 35671:return cT;case 35668:case 35672:return hT;case 35669:case 35673:return uT;case 5125:return dT;case 36294:return fT;case 36295:return pT;case 36296:return mT;case 35678:case 36198:case 36298:case 36306:case 35682:return gT;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return vT;case 36289:case 36303:case 36311:case 36292:return _T}}function MT(n,t){n.uniform1fv(this.addr,t)}function bT(n,t){let e=Ia(t,this.size,2);n.uniform2fv(this.addr,e)}function ST(n,t){let e=Ia(t,this.size,3);n.uniform3fv(this.addr,e)}function wT(n,t){let e=Ia(t,this.size,4);n.uniform4fv(this.addr,e)}function TT(n,t){let e=Ia(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function AT(n,t){let e=Ia(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ET(n,t){let e=Ia(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function CT(n,t){n.uniform1iv(this.addr,t)}function RT(n,t){n.uniform2iv(this.addr,t)}function PT(n,t){n.uniform3iv(this.addr,t)}function IT(n,t){n.uniform4iv(this.addr,t)}function LT(n,t){n.uniform1uiv(this.addr,t)}function FT(n,t){n.uniform2uiv(this.addr,t)}function DT(n,t){n.uniform3uiv(this.addr,t)}function UT(n,t){n.uniform4uiv(this.addr,t)}function NT(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Fm:o=A_;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function BT(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||C_,r[o])}function OT(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||R_,r[o])}function kT(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||E_,r[o])}function zT(n){switch(n){case 5126:return MT;case 35664:return bT;case 35665:return ST;case 35666:return wT;case 35674:return TT;case 35675:return AT;case 35676:return ET;case 5124:case 35670:return CT;case 35667:case 35671:return RT;case 35668:case 35672:return PT;case 35669:case 35673:return IT;case 5125:return LT;case 36294:return FT;case 36295:return DT;case 36296:return UT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return BT;case 35680:case 36300:case 36308:case 36293:return OT;case 36289:case 36303:case 36311:case 36292:return kT}}var Dm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yT(e.type)}},Um=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zT(e.type)}},Nm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Im=/(\w+)(\])?(\[|\.)?/g;function f_(n,t){n.seq.push(t),n.map[t.id]=t}function VT(n,t,e){let i=n.name,s=i.length;for(Im.lastIndex=0;;){let r=Im.exec(i),o=Im.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){f_(e,c===void 0?new Dm(a,n,t):new Um(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Nm(a),f_(e,f)),e=f}}}var Ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);VT(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function p_(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var GT=37297,HT=0;function WT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var m_=new ee;function XT(n){fe._getMatrix(m_,fe.workingColorSpace,n);let t=`mat3( ${m_.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Cl:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function g_(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+WT(n.getShaderSource(t),a)}else return r}function qT(n,t){let e=XT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var YT={[om]:"Linear",[am]:"Reinhard",[lm]:"Cineon",[cm]:"ACESFilmic",[um]:"AgX",[dm]:"Neutral",[hm]:"Custom"};function $T(n,t){let e=YT[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gd=new I;function ZT(){fe.getLuminanceCoefficients(gd);let n=gd.x.toFixed(4),t=gd.y.toFixed(4),e=gd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function QT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function JT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function hc(n){return n!==""}function x_(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function v_(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var KT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bm(n){return n.replace(KT,eA)}var tA=new Map;function eA(n,t){let e=ne[t];if(e===void 0){let i=tA.get(t);if(i!==void 0)e=ne[i],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bm(e)}var nA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function __(n){return n.replace(nA,iA)}function iA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function y_(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sA={[ec]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function rA(n){return sA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oA={[fr]:"ENVMAP_TYPE_CUBE",[eo]:"ENVMAP_TYPE_CUBE",[nc]:"ENVMAP_TYPE_CUBE_UV"};function aA(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":oA[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var lA={[eo]:"ENVMAP_MODE_REFRACTION"};function cA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hA={[rm]:"ENVMAP_BLENDING_MULTIPLY",[Uv]:"ENVMAP_BLENDING_MIX",[Nv]:"ENVMAP_BLENDING_ADD"};function uA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hA[n.combine]||"ENVMAP_BLENDING_NONE"}function dA(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function fA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=rA(e),c=aA(e),h=cA(e),f=uA(e),u=dA(e),d=jT(e),p=QT(r),v=s.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hc).join(`
`),m.length>0&&(m+=`
`)):(g=[y_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),m=[y_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?ne.tonemapping_pars_fragment:"",e.toneMapping!==Bi?$T("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,qT("linearToOutputTexel",e.outputColorSpace),ZT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hc).join(`
`)),o=Bm(o),o=x_(o,e),o=v_(o,e),a=Bm(a),a=x_(a,e),a=v_(a,e),o=__(o),a=__(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+o,M=x+m+a,w=p_(s,s.VERTEX_SHADER,y),T=p_(s,s.FRAGMENT_SHADER,M);s.attachShader(v,w),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(T)||"",O=L.trim(),N=B.trim(),k=D.trim(),Z=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,T);else{let lt=g_(s,w,"vertex"),rt=g_(s,T,"fragment");jt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+lt+`
`+rt)}else O!==""?Qt("WebGLProgram: Program Info Log:",O):(N===""||k==="")&&(Q=!1);Q&&(E.diagnostics={runnable:Z,programLog:O,vertexShader:{log:N,prefix:g},fragmentShader:{log:k,prefix:m}})}s.deleteShader(w),s.deleteShader(T),_=new Ra(s,v),S=JT(s,v)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(v,GT)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=HT++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}var pA=0,Om=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new km(t),e.set(t,i)),i}},km=class{constructor(t){this.id=pA++,this.code=t,this.usedTimes=0}};function mA(n,t,e,i,s,r){let o=new Dl,a=new Om,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,S,U,E,L){let B=E.fog,D=L.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||O,N),Z=k&&k.mapping===nc?k.image.height:null,Q=d[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Qt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let lt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,rt=lt!==void 0?lt.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let Ht,ue,he,J;if(Q){let le=hs[Q];Ht=le.vertexShader,ue=le.fragmentShader}else Ht=_.vertexShader,ue=_.fragmentShader,a.update(_),he=a.getVertexShaderID(_),J=a.getFragmentShaderID(_);let ut=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,kt=L.isBatchedMesh===!0,Zt=!!_.map,me=!!_.matcap,Kt=!!k,K=!!_.aoMap,st=!!_.lightMap,tt=!!_.bumpMap,gt=!!_.normalMap,P=!!_.displacementMap,Dt=!!_.emissiveMap,_t=!!_.metalnessMap,zt=!!_.roughnessMap,ft=_.anisotropy>0,R=_.clearcoat>0,b=_.dispersion>0,z=_.iridescence>0,q=_.sheen>0,et=_.transmission>0,$=ft&&!!_.anisotropyMap,wt=R&&!!_.clearcoatMap,dt=R&&!!_.clearcoatNormalMap,Ct=R&&!!_.clearcoatRoughnessMap,Wt=z&&!!_.iridescenceMap,it=z&&!!_.iridescenceThicknessMap,at=q&&!!_.sheenColorMap,At=q&&!!_.sheenRoughnessMap,Rt=!!_.specularMap,bt=!!_.specularColorMap,ie=!!_.specularIntensityMap,V=et&&!!_.transmissionMap,mt=et&&!!_.thicknessMap,pt=!!_.gradientMap,St=!!_.alphaMap,nt=_.alphaTest>0,Y=!!_.alphaHash,Tt=!!_.extensions,Yt=Bi;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let be={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ht,fragmentShader:ue,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:kt,batchingColor:kt&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:$r,alphaToCoverage:!!_.alphaToCoverage,map:Zt,matcap:me,envMap:Kt,envMapMode:Kt&&k.mapping,envMapCubeUVHeight:Z,aoMap:K,lightMap:st,bumpMap:tt,normalMap:gt,displacementMap:P,emissiveMap:Dt,normalMapObjectSpace:gt&&_.normalMapType===kv,normalMapTangentSpace:gt&&_.normalMapType===ym,metalnessMap:_t,roughnessMap:zt,anisotropy:ft,anisotropyMap:$,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ct,dispersion:b,iridescence:z,iridescenceMap:Wt,iridescenceThicknessMap:it,sheen:q,sheenColorMap:at,sheenRoughnessMap:At,specularMap:Rt,specularColorMap:bt,specularIntensityMap:ie,transmission:et,transmissionMap:V,thicknessMap:mt,gradientMap:pt,opaque:_.transparent===!1&&_.blending===qr&&_.alphaToCoverage===!1,alphaMap:St,alphaTest:nt,alphaHash:Y,combine:_.combine,mapUv:Zt&&p(_.map.channel),aoMapUv:K&&p(_.aoMap.channel),lightMapUv:st&&p(_.lightMap.channel),bumpMapUv:tt&&p(_.bumpMap.channel),normalMapUv:gt&&p(_.normalMap.channel),displacementMapUv:P&&p(_.displacementMap.channel),emissiveMapUv:Dt&&p(_.emissiveMap.channel),metalnessMapUv:_t&&p(_.metalnessMap.channel),roughnessMapUv:zt&&p(_.roughnessMap.channel),anisotropyMapUv:$&&p(_.anisotropyMap.channel),clearcoatMapUv:wt&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:dt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:At&&p(_.sheenRoughnessMap.channel),specularMapUv:Rt&&p(_.specularMap.channel),specularColorMapUv:bt&&p(_.specularColorMap.channel),specularIntensityMapUv:ie&&p(_.specularIntensityMap.channel),transmissionMapUv:V&&p(_.transmissionMap.channel),thicknessMapUv:mt&&p(_.thicknessMap.channel),alphaMapUv:St&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||ft),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Zt||St),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Zt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Cn,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Tt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&_.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function g(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)S.push(U),S.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(m(S,_),x(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let S=d[_.type],U;if(S){let E=hs[S];U=e_.clone(E.uniforms)}else U=_.uniforms;return U}function M(_,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new fA(n,S,_,s),c.push(U),h.set(S,U)),U}function w(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function C(){a.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:C}}function gA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function M_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function b_(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,v,g,m){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,d,p,v,g,m){let x=a(u,d,p,v,g,m);p.transmission>0?i.push(x):p.transparent===!0?s.push(x):e.push(x)}function c(u,d,p,v,g,m){let x=a(u,d,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||xA),i.length>1&&i.sort(d||M_),s.length>1&&s.sort(d||M_)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function vA(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new b_,n.set(i,[o])):s>=r.length?(o=new b_,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _A(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Jt};break;case"SpotLight":e={position:new I,direction:new I,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function yA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var MA=0;function bA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function SA(n){let t=new _A,e=yA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new Pe,o=new Pe;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,x=0,y=0,M=0,w=0,T=0,C=0;c.sort(bA);for(let S=0,U=c.length;S<U;S++){let E=c[S],L=E.color,B=E.intensity,D=E.distance,O=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===no?O=E.shadow.map.texture:O=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=L.r*B,f+=L.g*B,u+=L.b*B;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],B);C++}else if(E.isDirectionalLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,Z=e.get(E);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=E.shadow.matrix,x++}i.directional[d]=N,d++}else if(E.isSpotLight){let N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(L).multiplyScalar(B),N.distance=D,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[v]=N;let k=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,k.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[v]=k.matrix,E.castShadow){let Z=e.get(E);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=O,M++}v++}else if(E.isRectAreaLight){let N=t.get(E);N.color.copy(L).multiplyScalar(B),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=N,g++}else if(E.isPointLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let k=E.shadow,Z=e.get(E);Z.shadowIntensity=k.intensity,Z.shadowBias=k.bias,Z.shadowNormalBias=k.normalBias,Z.shadowRadius=k.radius,Z.shadowMapSize=k.mapSize,Z.shadowCameraNear=k.camera.near,Z.shadowCameraFar=k.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=E.shadow.matrix,y++}i.point[p]=N,p++}else if(E.isHemisphereLight){let N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(B),N.groundColor.copy(E.groundColor).multiplyScalar(B),i.hemi[m]=N,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let _=i.hash;(_.directionalLength!==d||_.pointLength!==p||_.spotLength!==v||_.rectAreaLength!==g||_.hemiLength!==m||_.numDirectionalShadows!==x||_.numPointShadows!==y||_.numSpotShadows!==M||_.numSpotMaps!==w||_.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,_.directionalLength=d,_.pointLength=p,_.spotLength=v,_.rectAreaLength=g,_.hemiLength=m,_.numDirectionalShadows=x,_.numPointShadows=y,_.numSpotShadows=M,_.numSpotMaps=w,_.numLightProbes=C,i.version=MA++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let y=c[m];if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function S_(n){let t=new SA(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function wA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new S_(n),t.set(s,[a])):r>=o.length?(a=new S_(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var TA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AA=`uniform sampler2D shadow_pass;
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
}`,EA=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],CA=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],w_=new Pe,cc=new I,Lm=new I;function RA(n,t,e){let i=new kl,s=new ct,r=new ct,o=new Ve,a=new uu,l=new du,c={},h=e.maxTextureSize,f={[Fs]:_n,[_n]:Fs,[Cn]:Cn},u=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:TA,fragmentShader:AA}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new oe;p.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let m=this.type;this.render=function(T,C,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===gv&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ec);let S=n.getRenderTarget(),U=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=m!==this.type;B&&C.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=T.length;D<O;D++){let N=T[D],k=N.shadow;if(k===void 0){Qt("WebGLShadowMap:",N,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Q,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ta){if(N.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Dn(s.x,s.y,{format:no,type:bi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),k.map.texture.name=N.name+".shadowMap",k.map.depthTexture=new ar(s.x,s.y,Mi),k.map.depthTexture.name=N.name+".shadowMapDepth",k.map.depthTexture.format=ss,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e}else N.isPointLight?(k.map=new xd(s.x),k.map.depthTexture=new iu(s.x,Oi)):(k.map=new Dn(s.x,s.y),k.map.depthTexture=new ar(s.x,s.y,Oi)),k.map.depthTexture.name=N.name+".shadowMap",k.map.depthTexture.format=ss,this.type===ec?(k.map.depthTexture.compareFunction=Q?pd:fd,k.map.depthTexture.minFilter=vn,k.map.depthTexture.magFilter=vn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e);k.camera.updateProjectionMatrix()}let lt=k.map.isWebGLCubeRenderTarget?6:1;for(let rt=0;rt<lt;rt++){if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(k.map),n.clear());let ht=k.getViewport(rt);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),L.viewport(o)}if(N.isPointLight){let ht=k.camera,Ht=k.matrix,ue=N.distance||ht.far;ue!==ht.far&&(ht.far=ue,ht.updateProjectionMatrix()),cc.setFromMatrixPosition(N.matrixWorld),ht.position.copy(cc),Lm.copy(ht.position),Lm.add(EA[rt]),ht.up.copy(CA[rt]),ht.lookAt(Lm),ht.updateMatrixWorld(),Ht.makeTranslation(-cc.x,-cc.y,-cc.z),w_.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),k._frustum.setFromProjectionMatrix(w_,ht.coordinateSystem,ht.reversedDepth)}else k.updateMatrices(N);i=k.getFrustum(),M(C,_,k.camera,N,this.type)}k.isPointLightShadow!==!0&&this.type===Ta&&x(k,_),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,U,E)};function x(T,C){let _=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dn(s.x,s.y,{format:no,type:bi})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,_,u,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,_,d,v,null)}function y(T,C,_,S){let U=null,E=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)U=E;else if(U=_.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=U.uuid,B=C.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let O=D[B];O===void 0&&(O=U.clone(),D[B]=O,C.addEventListener("dispose",w)),U=O}if(U.visible=C.visible,U.wireframe=C.wireframe,S===Ta?U.side=C.shadowSide!==null?C.shadowSide:C.side:U.side=C.shadowSide!==null?C.shadowSide:f[C.side],U.alphaMap=C.alphaMap,U.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,U.map=C.map,U.clipShadows=C.clipShadows,U.clippingPlanes=C.clippingPlanes,U.clipIntersection=C.clipIntersection,U.displacementMap=C.displacementMap,U.displacementScale=C.displacementScale,U.displacementBias=C.displacementBias,U.wireframeLinewidth=C.wireframeLinewidth,U.linewidth=C.linewidth,_.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let L=n.properties.get(U);L.light=_}return U}function M(T,C,_,S,U){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Ta)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let B=t.update(T),D=T.material;if(Array.isArray(D)){let O=B.groups;for(let N=0,k=O.length;N<k;N++){let Z=O[N],Q=D[Z.materialIndex];if(Q&&Q.visible){let lt=y(T,Q,S,U);T.onBeforeShadow(n,T,C,_,B,lt,Z),n.renderBufferDirect(_,null,B,lt,T,Z),T.onAfterShadow(n,T,C,_,B,lt,Z)}}}else if(D.visible){let O=y(T,D,S,U);T.onBeforeShadow(n,T,C,_,B,O,null),n.renderBufferDirect(_,null,B,O,T,null),T.onAfterShadow(n,T,C,_,B,O,null)}}let L=T.children;for(let B=0,D=L.length;B<D;B++)M(L[B],C,_,S,U)}function w(T){T.target.removeEventListener("dispose",w);for(let _ in c){let S=c[_],U=T.target.uuid;U in S&&(S[U].dispose(),delete S[U])}}}function PA(n,t){function e(){let V=!1,mt=new Ve,pt=null,St=new Ve(0,0,0,0);return{setMask:function(nt){pt!==nt&&!V&&(n.colorMask(nt,nt,nt,nt),pt=nt)},setLocked:function(nt){V=nt},setClear:function(nt,Y,Tt,Yt,be){be===!0&&(nt*=Yt,Y*=Yt,Tt*=Yt),mt.set(nt,Y,Tt,Yt),St.equals(mt)===!1&&(n.clearColor(nt,Y,Tt,Yt),St.copy(mt))},reset:function(){V=!1,pt=null,St.set(-1,0,0,0)}}}function i(){let V=!1,mt=!1,pt=null,St=null,nt=null;return{setReversed:function(Y){if(mt!==Y){let Tt=t.get("EXT_clip_control");Y?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),mt=Y;let Yt=nt;nt=null,this.setClear(Yt)}},getReversed:function(){return mt},setTest:function(Y){Y?ut(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Y){pt!==Y&&!V&&(n.depthMask(Y),pt=Y)},setFunc:function(Y){if(mt&&(Y=Zv[Y]),St!==Y){switch(Y){case Gh:n.depthFunc(n.NEVER);break;case Hh:n.depthFunc(n.ALWAYS);break;case Wh:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case Xh:n.depthFunc(n.EQUAL);break;case qh:n.depthFunc(n.GEQUAL);break;case Yh:n.depthFunc(n.GREATER);break;case $h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Y}},setLocked:function(Y){V=Y},setClear:function(Y){nt!==Y&&(nt=Y,mt&&(Y=1-Y),n.clearDepth(Y))},reset:function(){V=!1,pt=null,St=null,nt=null,mt=!1}}}function s(){let V=!1,mt=null,pt=null,St=null,nt=null,Y=null,Tt=null,Yt=null,be=null;return{setTest:function(le){V||(le?ut(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(le){mt!==le&&!V&&(n.stencilMask(le),mt=le)},setFunc:function(le,Bn,On){(pt!==le||St!==Bn||nt!==On)&&(n.stencilFunc(le,Bn,On),pt=le,St=Bn,nt=On)},setOp:function(le,Bn,On){(Y!==le||Tt!==Bn||Yt!==On)&&(n.stencilOp(le,Bn,On),Y=le,Tt=Bn,Yt=On)},setLocked:function(le){V=le},setClear:function(le){be!==le&&(n.clearStencil(le),be=le)},reset:function(){V=!1,mt=null,pt=null,St=null,nt=null,Y=null,Tt=null,Yt=null,be=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,y=null,M=null,w=null,T=null,C=new Jt(0,0,0),_=0,S=!1,U=null,E=null,L=null,B=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Z)[1]),N=k>=1):Z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),N=k>=2);let Q=null,lt={},rt=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),Ht=new Ve().fromArray(rt),ue=new Ve().fromArray(ht);function he(V,mt,pt,St){let nt=new Uint8Array(4),Y=n.createTexture();n.bindTexture(V,Y),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<pt;Tt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(mt+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return Y}let J={};J[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Yr),tt(!1),gt(nm),ut(n.CULL_FACE),K(yi);function ut(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function ot(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function It(V,mt){return f[V]!==mt?(n.bindFramebuffer(V,mt),f[V]=mt,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=mt),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function kt(V,mt){let pt=d,St=!1;if(V){pt=u.get(mt),pt===void 0&&(pt=[],u.set(mt,pt));let nt=V.textures;if(pt.length!==nt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,Tt=nt.length;Y<Tt;Y++)pt[Y]=n.COLOR_ATTACHMENT0+Y;pt.length=nt.length,St=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,St=!0);St&&n.drawBuffers(pt)}function Zt(V){return p!==V?(n.useProgram(V),p=V,!0):!1}let me={[or]:n.FUNC_ADD,[vv]:n.FUNC_SUBTRACT,[_v]:n.FUNC_REVERSE_SUBTRACT};me[yv]=n.MIN,me[Mv]=n.MAX;let Kt={[bv]:n.ZERO,[Sv]:n.ONE,[wv]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[Pv]:n.SRC_ALPHA_SATURATE,[Cv]:n.DST_COLOR,[Av]:n.DST_ALPHA,[Tv]:n.ONE_MINUS_SRC_COLOR,[Vh]:n.ONE_MINUS_SRC_ALPHA,[Rv]:n.ONE_MINUS_DST_COLOR,[Ev]:n.ONE_MINUS_DST_ALPHA,[Iv]:n.CONSTANT_COLOR,[Lv]:n.ONE_MINUS_CONSTANT_COLOR,[Fv]:n.CONSTANT_ALPHA,[Dv]:n.ONE_MINUS_CONSTANT_ALPHA};function K(V,mt,pt,St,nt,Y,Tt,Yt,be,le){if(V===yi){v===!0&&(ot(n.BLEND),v=!1);return}if(v===!1&&(ut(n.BLEND),v=!0),V!==xv){if(V!==g||le!==S){if((m!==or||M!==or)&&(n.blendEquation(n.FUNC_ADD),m=or,M=or),le)switch(V){case qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Be:n.blendFunc(n.ONE,n.ONE);break;case im:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",V);break}else switch(V){case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Be:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case im:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sm:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",V);break}x=null,y=null,w=null,T=null,C.set(0,0,0),_=0,g=V,S=le}return}nt=nt||mt,Y=Y||pt,Tt=Tt||St,(mt!==m||nt!==M)&&(n.blendEquationSeparate(me[mt],me[nt]),m=mt,M=nt),(pt!==x||St!==y||Y!==w||Tt!==T)&&(n.blendFuncSeparate(Kt[pt],Kt[St],Kt[Y],Kt[Tt]),x=pt,y=St,w=Y,T=Tt),(Yt.equals(C)===!1||be!==_)&&(n.blendColor(Yt.r,Yt.g,Yt.b,be),C.copy(Yt),_=be),g=V,S=!1}function st(V,mt){V.side===Cn?ot(n.CULL_FACE):ut(n.CULL_FACE);let pt=V.side===_n;mt&&(pt=!pt),tt(pt),V.blending===qr&&V.transparent===!1?K(yi):K(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let St=V.stencilWrite;a.setTest(St),St&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Dt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(V){U!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),U=V)}function gt(V){V!==pv?(ut(n.CULL_FACE),V!==E&&(V===nm?n.cullFace(n.BACK):V===mv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),E=V}function P(V){V!==L&&(N&&n.lineWidth(V),L=V)}function Dt(V,mt,pt){V?(ut(n.POLYGON_OFFSET_FILL),(B!==mt||D!==pt)&&(B=mt,D=pt,o.getReversed()&&(mt=-mt),n.polygonOffset(mt,pt))):ot(n.POLYGON_OFFSET_FILL)}function _t(V){V?ut(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function zt(V){V===void 0&&(V=n.TEXTURE0+O-1),Q!==V&&(n.activeTexture(V),Q=V)}function ft(V,mt,pt){pt===void 0&&(Q===null?pt=n.TEXTURE0+O-1:pt=Q);let St=lt[pt];St===void 0&&(St={type:void 0,texture:void 0},lt[pt]=St),(St.type!==V||St.texture!==mt)&&(Q!==pt&&(n.activeTexture(pt),Q=pt),n.bindTexture(V,mt||J[V]),St.type=V,St.texture=mt)}function R(){let V=lt[Q];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(V){jt("WebGLState:",V)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(V){jt("WebGLState:",V)}}function q(){try{n.texSubImage2D(...arguments)}catch(V){jt("WebGLState:",V)}}function et(){try{n.texSubImage3D(...arguments)}catch(V){jt("WebGLState:",V)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(V){jt("WebGLState:",V)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){jt("WebGLState:",V)}}function dt(){try{n.texStorage2D(...arguments)}catch(V){jt("WebGLState:",V)}}function Ct(){try{n.texStorage3D(...arguments)}catch(V){jt("WebGLState:",V)}}function Wt(){try{n.texImage2D(...arguments)}catch(V){jt("WebGLState:",V)}}function it(){try{n.texImage3D(...arguments)}catch(V){jt("WebGLState:",V)}}function at(V){Ht.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Ht.copy(V))}function At(V){ue.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ue.copy(V))}function Rt(V,mt){let pt=c.get(mt);pt===void 0&&(pt=new WeakMap,c.set(mt,pt));let St=pt.get(V);St===void 0&&(St=n.getUniformBlockIndex(mt,V.name),pt.set(V,St))}function bt(V,mt){let St=c.get(mt).get(V);l.get(mt)!==St&&(n.uniformBlockBinding(mt,St,V.__bindingPointIndex),l.set(mt,St))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,lt={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,y=null,M=null,w=null,T=null,C=new Jt(0,0,0),_=0,S=!1,U=null,E=null,L=null,B=null,D=null,Ht.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:ot,bindFramebuffer:It,drawBuffers:kt,useProgram:Zt,setBlending:K,setMaterial:st,setFlipSided:tt,setCullFace:gt,setLineWidth:P,setPolygonOffset:Dt,setScissorTest:_t,activeTexture:zt,bindTexture:ft,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Wt,texImage3D:it,updateUBOMapping:Rt,uniformBlockBinding:bt,texStorage2D:dt,texStorage3D:Ct,texSubImage2D:q,texSubImage3D:et,compressedTexSubImage2D:$,compressedTexSubImage3D:wt,scissor:at,viewport:At,reset:ie}}function IA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return d?new OffscreenCanvas(R,b):Pl("canvas")}function v(R,b,z){let q=1,et=ft(R);if((et.width>z||et.height>z)&&(q=z/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(q*et.width),wt=Math.floor(q*et.height);f===void 0&&(f=p($,wt));let dt=b?p($,wt):f;return dt.width=$,dt.height=wt,dt.getContext("2d").drawImage(R,0,0,$,wt),Qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+wt+")."),dt}else return"data"in R&&Qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,z,q,et=!1){if(R!==null){if(n[R]!==void 0)return n[R];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),b===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),b===n.RGBA){let wt=et?Cl:fe.getTransfer(q);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=wt===Me?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(R,b){let z;return R?b===null||b===Oi||b===Ea?z=n.DEPTH24_STENCIL8:b===Mi?z=n.DEPTH32F_STENCIL8:b===Aa&&(z=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===Ea?z=n.DEPTH_COMPONENT24:b===Mi?z=n.DEPTH_COMPONENT32F:b===Aa&&(z=n.DEPTH_COMPONENT16),z}function w(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==vn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){let b=R.target;b.removeEventListener("dispose",T),_(b),b.isVideoTexture&&h.delete(b)}function C(R){let b=R.target;b.removeEventListener("dispose",C),U(b)}function _(R){let b=i.get(R);if(b.__webglInit===void 0)return;let z=R.source,q=u.get(z);if(q){let et=q[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(R),Object.keys(q).length===0&&u.delete(z)}i.remove(R)}function S(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let z=R.source,q=u.get(z);delete q[b.__cacheKey],o.memory.textures--}function U(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let et=0;et<b.__webglFramebuffer[q].length;et++)n.deleteFramebuffer(b.__webglFramebuffer[q][et]);else n.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)n.deleteFramebuffer(b.__webglFramebuffer[q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=R.textures;for(let q=0,et=z.length;q<et;q++){let $=i.get(z[q]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(z[q])}i.remove(R)}let E=0;function L(){E=0}function B(){let R=E;return R>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function D(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function O(R,b){let z=i.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let q=R.image;if(q===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function N(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){J(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function k(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){J(z,R,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function Z(R,b){let z=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&z.__version!==R.version){ut(z,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let Q={[Zh]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[jh]:n.MIRRORED_REPEAT},lt={[$e]:n.NEAREST,[Bv]:n.NEAREST_MIPMAP_NEAREST,[ic]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Eu]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},rt={[zv]:n.NEVER,[Xv]:n.ALWAYS,[Vv]:n.LESS,[fd]:n.LEQUAL,[Gv]:n.EQUAL,[pd]:n.GEQUAL,[Hv]:n.GREATER,[Wv]:n.NOTEQUAL};function ht(R,b){if(b.type===Mi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===vn||b.magFilter===Eu||b.magFilter===ic||b.magFilter===pr||b.minFilter===vn||b.minFilter===Eu||b.minFilter===ic||b.minFilter===pr)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,lt[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,lt[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==ic&&b.minFilter!==pr||b.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ht(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));let q=b.source,et=u.get(q);et===void 0&&(et={},u.set(q,et));let $=D(b);if($!==R.__cacheKey){et[$]===void 0&&(et[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[$].usedTimes++;let wt=et[R.__cacheKey];wt!==void 0&&(et[R.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),R.__cacheKey=$,R.__webglTexture=et[$].texture}return z}function ue(R,b,z){return Math.floor(Math.floor(R/z)/b)}function he(R,b,z,q){let $=R.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,q,b.data);else{$.sort((it,at)=>it.start-at.start);let wt=0;for(let it=1;it<$.length;it++){let at=$[wt],At=$[it],Rt=at.start+at.count,bt=ue(At.start,b.width,4),ie=ue(at.start,b.width,4);At.start<=Rt+1&&bt===ie&&ue(At.start+At.count-1,b.width,4)===bt?at.count=Math.max(at.count,At.start+At.count-at.start):(++wt,$[wt]=At)}$.length=wt+1;let dt=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Wt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let it=0,at=$.length;it<at;it++){let At=$[it],Rt=Math.floor(At.start/4),bt=Math.ceil(At.count/4),ie=Rt%b.width,V=Math.floor(Rt/b.width),mt=bt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,ie,V,mt,pt,z,q,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Wt)}}function J(R,b,z){let q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=n.TEXTURE_3D);let et=Ht(R,b),$=b.source;e.bindTexture(q,R.__webglTexture,n.TEXTURE0+z);let wt=i.get($);if($.version!==wt.__version||et===!0){e.activeTexture(n.TEXTURE0+z);let dt=fe.getPrimaries(fe.workingColorSpace),Ct=b.colorSpace===Os?null:fe.getPrimaries(b.colorSpace),Wt=b.colorSpace===Os||dt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let it=v(b.image,!1,s.maxTextureSize);it=zt(b,it);let at=r.convert(b.format,b.colorSpace),At=r.convert(b.type),Rt=y(b.internalFormat,at,At,b.colorSpace,b.isVideoTexture);ht(q,b);let bt,ie=b.mipmaps,V=b.isVideoTexture!==!0,mt=wt.__version===void 0||et===!0,pt=$.dataReady,St=w(b,it);if(b.isDepthTexture)Rt=M(b.format===mr,b.type),mt&&(V?e.texStorage2D(n.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,at,At,null));else if(b.isDataTexture)if(ie.length>0){V&&mt&&e.texStorage2D(n.TEXTURE_2D,St,Rt,ie[0].width,ie[0].height);for(let nt=0,Y=ie.length;nt<Y;nt++)bt=ie[nt],V?pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,bt.width,bt.height,at,At,bt.data):e.texImage2D(n.TEXTURE_2D,nt,Rt,bt.width,bt.height,0,at,At,bt.data);b.generateMipmaps=!1}else V?(mt&&e.texStorage2D(n.TEXTURE_2D,St,Rt,it.width,it.height),pt&&he(b,it,at,At)):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,at,At,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){V&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Rt,ie[0].width,ie[0].height,it.depth);for(let nt=0,Y=ie.length;nt<Y;nt++)if(bt=ie[nt],b.format!==Si)if(at!==null)if(V){if(pt)if(b.layerUpdates.size>0){let Tt=Am(bt.width,bt.height,b.format,b.type);for(let Yt of b.layerUpdates){let be=bt.data.subarray(Yt*Tt/bt.data.BYTES_PER_ELEMENT,(Yt+1)*Tt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Yt,bt.width,bt.height,1,at,be)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,bt.width,bt.height,it.depth,at,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Rt,bt.width,bt.height,it.depth,0,bt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,bt.width,bt.height,it.depth,at,At,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Rt,bt.width,bt.height,it.depth,0,at,At,bt.data)}else{V&&mt&&e.texStorage2D(n.TEXTURE_2D,St,Rt,ie[0].width,ie[0].height);for(let nt=0,Y=ie.length;nt<Y;nt++)bt=ie[nt],b.format!==Si?at!==null?V?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,bt.width,bt.height,at,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Rt,bt.width,bt.height,0,bt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,bt.width,bt.height,at,At,bt.data):e.texImage2D(n.TEXTURE_2D,nt,Rt,bt.width,bt.height,0,at,At,bt.data)}else if(b.isDataArrayTexture)if(V){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Rt,it.width,it.height,it.depth),pt)if(b.layerUpdates.size>0){let nt=Am(it.width,it.height,b.format,b.type);for(let Y of b.layerUpdates){let Tt=it.data.subarray(Y*nt/it.data.BYTES_PER_ELEMENT,(Y+1)*nt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,it.width,it.height,1,at,At,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,at,At,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,at,At,it.data);else if(b.isData3DTexture)V?(mt&&e.texStorage3D(n.TEXTURE_3D,St,Rt,it.width,it.height,it.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,at,At,it.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,at,At,it.data);else if(b.isFramebufferTexture){if(mt)if(V)e.texStorage2D(n.TEXTURE_2D,St,Rt,it.width,it.height);else{let nt=it.width,Y=it.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Rt,nt,Y,0,at,At,null),nt>>=1,Y>>=1}}else if(ie.length>0){if(V&&mt){let nt=ft(ie[0]);e.texStorage2D(n.TEXTURE_2D,St,Rt,nt.width,nt.height)}for(let nt=0,Y=ie.length;nt<Y;nt++)bt=ie[nt],V?pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,at,At,bt):e.texImage2D(n.TEXTURE_2D,nt,Rt,at,At,bt);b.generateMipmaps=!1}else if(V){if(mt){let nt=ft(it);e.texStorage2D(n.TEXTURE_2D,St,Rt,nt.width,nt.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,At,it)}else e.texImage2D(n.TEXTURE_2D,0,Rt,at,At,it);g(b)&&m(q),wt.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ut(R,b,z){if(b.image.length!==6)return;let q=Ht(R,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let $=i.get(et);if(et.version!==$.__version||q===!0){e.activeTexture(n.TEXTURE0+z);let wt=fe.getPrimaries(fe.workingColorSpace),dt=b.colorSpace===Os?null:fe.getPrimaries(b.colorSpace),Ct=b.colorSpace===Os||wt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Wt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,at=[];for(let Y=0;Y<6;Y++)!Wt&&!it?at[Y]=v(b.image[Y],!0,s.maxCubemapSize):at[Y]=it?b.image[Y].image:b.image[Y],at[Y]=zt(b,at[Y]);let At=at[0],Rt=r.convert(b.format,b.colorSpace),bt=r.convert(b.type),ie=y(b.internalFormat,Rt,bt,b.colorSpace),V=b.isVideoTexture!==!0,mt=$.__version===void 0||q===!0,pt=et.dataReady,St=w(b,At);ht(n.TEXTURE_CUBE_MAP,b);let nt;if(Wt){V&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,ie,At.width,At.height);for(let Y=0;Y<6;Y++){nt=at[Y].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){let Yt=nt[Tt];b.format!==Si?Rt!==null?V?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt,0,0,Yt.width,Yt.height,Rt,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt,ie,Yt.width,Yt.height,0,Yt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt,0,0,Yt.width,Yt.height,Rt,bt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt,ie,Yt.width,Yt.height,0,Rt,bt,Yt.data)}}}else{if(nt=b.mipmaps,V&&mt){nt.length>0&&St++;let Y=ft(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,ie,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(it){V?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,at[Y].width,at[Y].height,Rt,bt,at[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ie,at[Y].width,at[Y].height,0,Rt,bt,at[Y].data);for(let Tt=0;Tt<nt.length;Tt++){let be=nt[Tt].image[Y].image;V?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt+1,0,0,be.width,be.height,Rt,bt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt+1,ie,be.width,be.height,0,Rt,bt,be.data)}}else{V?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Rt,bt,at[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ie,Rt,bt,at[Y]);for(let Tt=0;Tt<nt.length;Tt++){let Yt=nt[Tt];V?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt+1,0,0,Rt,bt,Yt.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Tt+1,ie,Rt,bt,Yt.image[Y])}}}g(b)&&m(n.TEXTURE_CUBE_MAP),$.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ot(R,b,z,q,et,$){let wt=r.convert(z.format,z.colorSpace),dt=r.convert(z.type),Ct=y(z.internalFormat,wt,dt,z.colorSpace),Wt=i.get(b),it=i.get(z);if(it.__renderTarget=b,!Wt.__hasExternalTextures){let at=Math.max(1,b.width>>$),At=Math.max(1,b.height>>$);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,$,Ct,at,At,b.depth,0,wt,dt,null):e.texImage2D(et,$,Ct,at,At,0,wt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,et,it.__webglTexture,0,P(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,et,it.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(R,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let q=b.depthTexture,et=q&&q.isDepthTexture?q.type:null,$=M(b.stencilBuffer,et),wt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P(b),$,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,P(b),$,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,$,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,R)}else{let q=b.textures;for(let et=0;et<q.length;et++){let $=q[et],wt=r.convert($.format,$.colorSpace),dt=r.convert($.type),Ct=y($.internalFormat,wt,dt,$.colorSpace);Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P(b),Ct,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,P(b),Ct,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(R,b,z){let q=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(b.depthTexture);if(et.__renderTarget=b,(!et.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q){if(et.__webglInit===void 0&&(et.__webglInit=!0,b.depthTexture.addEventListener("dispose",T)),et.__webglTexture===void 0){et.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),ht(n.TEXTURE_CUBE_MAP,b.depthTexture);let Wt=r.convert(b.depthTexture.format),it=r.convert(b.depthTexture.type),at;b.depthTexture.format===ss?at=n.DEPTH_COMPONENT24:b.depthTexture.format===mr&&(at=n.DEPTH24_STENCIL8);for(let At=0;At<6;At++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,at,b.width,b.height,0,Wt,it,null)}}else O(b.depthTexture,0);let $=et.__webglTexture,wt=P(b),dt=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,Ct=b.depthTexture.format===mr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ss)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,dt,$,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,dt,$,0);else if(b.depthTexture.format===mr)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,dt,$,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,dt,$,0);else throw new Error("Unknown depthTexture format")}function Zt(R){let b=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let q=0;q<6;q++)kt(b.__webglFramebuffer[q],R,q);else{let q=R.texture.mipmaps;q&&q.length>0?kt(b.__webglFramebuffer[0],R,0):kt(b.__webglFramebuffer,R,0)}else if(z){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=n.createRenderbuffer(),It(b.__webglDepthbuffer[q],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),It(b.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(R,b,z){let q=i.get(R);b!==void 0&&ot(q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Zt(R)}function Kt(R){let b=R.texture,z=i.get(R),q=i.get(b);R.addEventListener("dispose",C);let et=R.textures,$=R.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=b.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[dt]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)z.__webglFramebuffer[dt][Ct]=n.createFramebuffer()}else z.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)z.__webglFramebuffer[dt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(wt)for(let dt=0,Ct=et.length;dt<Ct;dt++){let Wt=i.get(et[dt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Dt(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let Ct=et[dt];z.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[dt]);let Wt=r.convert(Ct.format,Ct.colorSpace),it=r.convert(Ct.type),at=y(Ct.internalFormat,Wt,it,Ct.colorSpace,R.isXRRenderTarget===!0),At=P(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,at,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,z.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),It(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),ht(n.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)ot(z.__webglFramebuffer[dt][Ct],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct);else ot(z.__webglFramebuffer[dt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,Ct=et.length;dt<Ct;dt++){let Wt=et[dt],it=i.get(Wt),at=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,it.__webglTexture),ht(at,Wt),ot(z.__webglFramebuffer,R,Wt,n.COLOR_ATTACHMENT0+dt,at,0),g(Wt)&&m(at)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),ht(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)ot(z.__webglFramebuffer[Ct],R,b,n.COLOR_ATTACHMENT0,dt,Ct);else ot(z.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,dt,0);g(b)&&m(dt),e.unbindTexture()}R.depthBuffer&&Zt(R)}function K(R){let b=R.textures;for(let z=0,q=b.length;z<q;z++){let et=b[z];if(g(et)){let $=x(R),wt=i.get(et).__webglTexture;e.bindTexture($,wt),m($),e.unbindTexture()}}}let st=[],tt=[];function gt(R){if(R.samples>0){if(Dt(R)===!1){let b=R.textures,z=R.width,q=R.height,et=n.COLOR_BUFFER_BIT,$=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(R),dt=b.length>1;if(dt)for(let Wt=0;Wt<b.length;Wt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Ct=R.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Wt=0;Wt<b.length;Wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Wt]);let it=i.get(b[Wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,et,n.NEAREST),l===!0&&(st.length=0,tt.length=0,st.push(n.COLOR_ATTACHMENT0+Wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(st.push($),tt.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Wt=0;Wt<b.length;Wt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Wt]);let it=i.get(b[Wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function P(R){return Math.min(s.maxSamples,R.samples)}function Dt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function zt(R,b){let z=R.colorSpace,q=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==$r&&z!==Os&&(fe.getTransfer(z)===Me?(q!==Si||et!==hi)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",z)),b}function ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=Z,this.rebindTextures=me,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Dt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function LA(n,t){function e(i,s=Os){let r,o=fe.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pm)return n.BYTE;if(i===mm)return n.SHORT;if(i===Aa)return n.UNSIGNED_SHORT;if(i===Cu)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===vm)return n.ALPHA;if(i===_m)return n.RGB;if(i===Si)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===mr)return n.DEPTH_STENCIL;if(i===Iu)return n.RED;if(i===Lu)return n.RED_INTEGER;if(i===no)return n.RG;if(i===Fu)return n.RG_INTEGER;if(i===Du)return n.RGBA_INTEGER;if(i===sc||i===rc||i===oc||i===ac)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uu||i===Nu||i===Bu||i===Ou)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ku||i===zu||i===Vu||i===Gu||i===Hu||i===Wu||i===Xu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ku||i===zu)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gu)return r.COMPRESSED_R11_EAC;if(i===Hu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wu)return r.COMPRESSED_RG11_EAC;if(i===Xu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qu||i===Yu||i===$u||i===Zu||i===ju||i===Qu||i===Ju||i===Ku||i===td||i===ed||i===nd||i===id||i===sd||i===rd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$u)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ju)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ku)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===td)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ed)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nd)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===id)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sd)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rd)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===od||i===ad||i===ld)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===od)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ad)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ld)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cd||i===hd||i===ud||i===dd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ud)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var FA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DA=`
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

}`,zm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new se({vertexShader:FA,fragmentShader:DA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vm=class extends Ds{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new zm,m={},x=e.getContextAttributes(),y=null,M=null,w=[],T=[],C=new ct,_=null,S=new An;S.viewport=new Ve;let U=new An;U.viewport=new Ve;let E=[S,U],L=new wu,B=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ut=w[J];return ut===void 0&&(ut=new ma,w[J]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(J){let ut=w[J];return ut===void 0&&(ut=new ma,w[J]=ut),ut.getGripSpace()},this.getHand=function(J){let ut=w[J];return ut===void 0&&(ut=new ma,w[J]=ut),ut.getHandSpace()};function O(J){let ut=T.indexOf(J.inputSource);if(ut===-1)return;let ot=w[ut];ot!==void 0&&(ot.update(J.inputSource,J.frame,c||o),ot.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let J=0;J<w.length;J++){let ut=T[J];ut!==null&&(T[J]=null,w[J].disconnect(ut))}B=null,D=null,g.reset();for(let J in m)delete m[J];t.setRenderTarget(y),d=null,u=null,f=null,s=null,M=null,he.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,It=null,kt=null;x.depth&&(kt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?mr:ss,It=x.stencil?Ea:Oi);let Zt={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Dn(u.textureWidth,u.textureHeight,{format:Si,type:hi,depthTexture:new ar(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Dn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(J){for(let ut=0;ut<J.removed.length;ut++){let ot=J.removed[ut],It=T.indexOf(ot);It>=0&&(T[It]=null,w[It].disconnect(ot))}for(let ut=0;ut<J.added.length;ut++){let ot=J.added[ut],It=T.indexOf(ot);if(It===-1){for(let Zt=0;Zt<w.length;Zt++)if(Zt>=T.length){T.push(ot),It=Zt;break}else if(T[Zt]===null){T[Zt]=ot,It=Zt;break}if(It===-1)break}let kt=w[It];kt&&kt.connect(ot)}}let Z=new I,Q=new I;function lt(J,ut,ot){Z.setFromMatrixPosition(ut.matrixWorld),Q.setFromMatrixPosition(ot.matrixWorld);let It=Z.distanceTo(Q),kt=ut.projectionMatrix.elements,Zt=ot.projectionMatrix.elements,me=kt[14]/(kt[10]-1),Kt=kt[14]/(kt[10]+1),K=(kt[9]+1)/kt[5],st=(kt[9]-1)/kt[5],tt=(kt[8]-1)/kt[0],gt=(Zt[8]+1)/Zt[0],P=me*tt,Dt=me*gt,_t=It/(-tt+gt),zt=_t*-tt;if(ut.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(zt),J.translateZ(_t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),kt[10]===-1)J.projectionMatrix.copy(ut.projectionMatrix),J.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let ft=me+_t,R=Kt+_t,b=P-zt,z=Dt+(It-zt),q=K*Kt/R*ft,et=st*Kt/R*ft;J.projectionMatrix.makePerspective(b,z,q,et,ft,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function rt(J,ut){ut===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ut.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ut=J.near,ot=J.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),L.near=U.near=S.near=ut,L.far=U.far=S.far=ot,(B!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,D=L.far),L.layers.mask=J.layers.mask|6,S.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let It=J.parent,kt=L.cameras;rt(L,It);for(let Zt=0;Zt<kt.length;Zt++)rt(kt[Zt],It);kt.length===2?lt(L,S,U):L.projectionMatrix.copy(S.projectionMatrix),ht(J,L,It)};function ht(J,ut,ot){ot===null?J.matrix.copy(ut.matrixWorld):(J.matrix.copy(ot.matrixWorld),J.matrix.invert(),J.matrix.multiply(ut.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ut.projectionMatrix),J.projectionMatrixInverse.copy(ut.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let Ht=null;function ue(J,ut){if(h=ut.getViewerPose(c||o),p=ut,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let It=!1;ot.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let Kt=0;Kt<ot.length;Kt++){let K=ot[Kt],st=null;if(d!==null)st=d.getViewport(K);else{let gt=f.getViewSubImage(u,K);st=gt.viewport,Kt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let tt=E[Kt];tt===void 0&&(tt=new An,tt.layers.enable(Kt),tt.viewport=new Ve,E[Kt]=tt),tt.matrix.fromArray(K.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(K.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(st.x,st.y,st.width,st.height),Kt===0&&(L.matrix.copy(tt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(tt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Kt=f.getDepthInformation(ot[0]);Kt&&Kt.isValid&&Kt.texture&&g.init(Kt,s.renderState)}if(kt&&kt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Kt=0;Kt<ot.length;Kt++){let K=ot[Kt].camera;if(K){let st=m[K];st||(st=new Vl,m[K]=st);let tt=f.getCameraImage(K);st.sourceTexture=tt}}}}for(let ot=0;ot<w.length;ot++){let It=T[ot],kt=w[ot];It!==null&&kt!==void 0&&kt.update(It,ut,c||o)}Ht&&Ht(J,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),p=null}let he=new T_;he.setAnimationLoop(ue),this.setAnimationLoop=function(J){Ht=J},this.dispose=function(){}}},ao=new Ni,UA=new Pe;function NA(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Sm(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,y,M){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,ao.copy(M),ao.x*=-1,ao.y*=-1,ao.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),g.envMapRotation.value.setFromMatrix4(UA.makeRotationFromEuler(ao)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function BA(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let M=y.program;i.uniformBlockBinding(x,M)}function c(x,y){let M=s[x.id];M===void 0&&(p(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(x,w);let T=t.render.frame;r[x.id]!==T&&(u(x),r[x.id]=T)}function h(x){let y=f();x.__bindingPointIndex=y;let M=n.createBuffer(),w=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let y=s[x.id],M=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,C=M.length;T<C;T++){let _=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,U=_.length;S<U;S++){let E=_[S];if(d(E,T,S,w)===!0){let L=E.__offset,B=Array.isArray(E.value)?E.value:[E.value],D=0;for(let O=0;O<B.length;O++){let N=B[O],k=v(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,L+D,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,D),D+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,y,M,w){let T=x.value,C=y+"_"+M;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{let _=w[C];if(typeof T=="number"||typeof T=="boolean"){if(_!==T)return w[C]=T,!0}else if(_.equals(T)===!1)return _.copy(T),!0}return!1}function p(x){let y=x.uniforms,M=0,w=16;for(let C=0,_=y.length;C<_;C++){let S=Array.isArray(y[C])?y[C]:[y[C]];for(let U=0,E=S.length;U<E;U++){let L=S[U],B=Array.isArray(L.value)?L.value:[L.value];for(let D=0,O=B.length;D<O;D++){let N=B[D],k=v(N),Z=M%w,Q=Z%k.boundary,lt=Z+Q;M+=Q,lt!==0&&w-lt<k.storage&&(M+=w-lt),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=k.storage}}}let T=M%w;return T>0&&(M+=w-T),x.__size=M,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Qt("WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var OA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function kA(){return cs===null&&(cs=new Ol(OA,16,16,no,bi),cs.name="DFG_LUT",cs.minFilter=vn,cs.magFilter=vn,cs.wrapS=ns,cs.wrapT=ns,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var vd=class{constructor(t={}){let{canvas:e=qv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=hi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,g=new Set([Du,Fu,Lu]),m=new Set([hi,Oi,Aa,Ea,Ru,Pu]),x=new Uint32Array(4),y=new Int32Array(4),M=null,w=null,T=[],C=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,U=!1;this._outputColorSpace=ai;let E=0,L=0,B=null,D=-1,O=null,N=new Ve,k=new Ve,Z=null,Q=new Jt(0),lt=0,rt=e.width,ht=e.height,Ht=1,ue=null,he=null,J=new Ve(0,0,rt,ht),ut=new Ve(0,0,rt,ht),ot=!1,It=new kl,kt=!1,Zt=!1,me=new Pe,Kt=new I,K=new Ve,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function gt(){return B===null?Ht:1}let P=i;function Dt(A,G){return e.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",be,!1),P===null){let G="webgl2";if(P=Dt(G,A),P===null)throw Dt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw jt("WebGLRenderer: "+A.message),A}let _t,zt,ft,R,b,z,q,et,$,wt,dt,Ct,Wt,it,at,At,Rt,bt,ie,V,mt,pt,St;function nt(){_t=new Yw(P),_t.init(),mt=new LA(P,_t),zt=new kw(P,_t,t,mt),ft=new PA(P,_t),zt.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),R=new jw(P),b=new gA,z=new IA(P,_t,ft,b,zt,mt,R),q=new qw(S),et=new eb(P),pt=new Bw(P,et),$=new $w(P,et,R,pt),wt=new Jw(P,$,et,pt,R),bt=new Qw(P,zt,z),at=new zw(b),dt=new mA(S,q,_t,zt,pt,at),Ct=new NA(S,b),Wt=new vA,it=new wA(_t),Rt=new Nw(S,q,ft,wt,p,l),At=new RA(S,wt,zt),St=new BA(P,R,zt,ft),ie=new Ow(P,_t,R),V=new Zw(P,_t,R),R.programs=dt.programs,S.capabilities=zt,S.extensions=_t,S.properties=b,S.renderLists=Wt,S.shadowMap=At,S.state=ft,S.info=R}nt(),v!==hi&&(_=new tT(v,e.width,e.height,s,r));let Y=new Vm(S,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=_t.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_t.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(A){A!==void 0&&(Ht=A,this.setSize(rt,ht,!1))},this.getSize=function(A){return A.set(rt,ht)},this.setSize=function(A,G,X=!0){if(Y.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=A,ht=G,e.width=Math.floor(A*Ht),e.height=Math.floor(G*Ht),X===!0&&(e.style.width=A+"px",e.style.height=G+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(rt*Ht,ht*Ht).floor()},this.setDrawingBufferSize=function(A,G,X){rt=A,ht=G,Ht=X,e.width=Math.floor(A*X),e.height=Math.floor(G*X),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v===hi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,G,X,W){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,G,X,W),ft.viewport(N.copy(J).multiplyScalar(Ht).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,G,X,W){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,G,X,W),ft.scissor(k.copy(ut).multiplyScalar(Ht).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){ft.setScissorTest(ot=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,X=!0){let W=0;if(A){let H=!1;if(B!==null){let yt=B.texture.format;H=g.has(yt)}if(H){let yt=B.texture.type,Et=m.has(yt),Mt=Rt.getClearColor(),Lt=Rt.getClearAlpha(),Bt=Mt.r,te=Mt.g,ae=Mt.b;Et?(x[0]=Bt,x[1]=te,x[2]=ae,x[3]=Lt,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=Bt,y[1]=te,y[2]=ae,y[3]=Lt,P.clearBufferiv(P.COLOR,0,y))}else W|=P.COLOR_BUFFER_BIT}G&&(W|=P.DEPTH_BUFFER_BIT),X&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",be,!1),Rt.dispose(),Wt.dispose(),it.dispose(),b.dispose(),q.dispose(),wt.dispose(),pt.dispose(),St.dispose(),dt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Mc),Y.removeEventListener("sessionend",gs),fn.stop()};function Tt(A){A.preventDefault(),Il("WebGLRenderer: Context Lost."),U=!0}function Yt(){Il("WebGLRenderer: Context Restored."),U=!1;let A=R.autoReset,G=At.enabled,X=At.autoUpdate,W=At.needsUpdate,H=At.type;nt(),R.autoReset=A,At.enabled=G,At.autoUpdate=X,At.needsUpdate=W,At.type=H}function be(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let G=A.target;G.removeEventListener("dispose",le),Bn(G)}function Bn(A){On(A),b.remove(A)}function On(A){let G=b.get(A).programs;G!==void 0&&(G.forEach(function(X){dt.releaseProgram(X)}),A.isShaderMaterial&&dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,X,W,H,yt){G===null&&(G=st);let Et=H.isMesh&&H.matrixWorld.determinant()<0,Mt=j(A,G,X,W,H);ft.setMaterial(W,Et);let Lt=X.index,Bt=1;if(W.wireframe===!0){if(Lt=$.getWireframeAttribute(X),Lt===void 0)return;Bt=2}let te=X.drawRange,ae=X.attributes.position,Vt=te.start*Bt,we=(te.start+te.count)*Bt;yt!==null&&(Vt=Math.max(Vt,yt.start*Bt),we=Math.min(we,(yt.start+yt.count)*Bt)),Lt!==null?(Vt=Math.max(Vt,0),we=Math.min(we,Lt.count)):ae!=null&&(Vt=Math.max(Vt,0),we=Math.min(we,ae.count));let We=we-Vt;if(We<0||We===1/0)return;pt.setup(H,W,Mt,X,Lt);let Oe,Te=ie;if(Lt!==null&&(Oe=et.get(Lt),Te=V,Te.setIndex(Oe)),H.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*gt()),Te.setMode(P.LINES)):Te.setMode(P.TRIANGLES);else if(H.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),ft.setLineWidth(bn*gt()),H.isLineSegments?Te.setMode(P.LINES):H.isLineLoop?Te.setMode(P.LINE_LOOP):Te.setMode(P.LINE_STRIP)}else H.isPoints?Te.setMode(P.POINTS):H.isSprite&&Te.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ll("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))Te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let bn=H._multiDrawStarts,Ft=H._multiDrawCounts,qn=H._multiDrawCount,xe=Lt?et.get(Lt).bytesPerElement:1,Ai=b.get(W).currentProgram.getUniforms();for(let Hi=0;Hi<qn;Hi++)Ai.setValue(P,"_gl_DrawID",Hi),Te.render(bn[Hi]/xe,Ft[Hi])}else if(H.isInstancedMesh)Te.renderInstances(Vt,We,H.count);else if(X.isInstancedBufferGeometry){let bn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ft=Math.min(X.instanceCount,bn);Te.renderInstances(Vt,We,Ft)}else Te.render(Vt,We)};function Mr(A,G,X){A.transparent===!0&&A.side===Cn&&A.forceSinglePass===!1?(A.side=_n,A.needsUpdate=!0,Sr(A,G,X),A.side=Fs,A.needsUpdate=!0,Sr(A,G,X),A.side=Cn):Sr(A,G,X)}this.compile=function(A,G,X=null){X===null&&(X=A),w=it.get(X),w.init(G),C.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights();let W=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let yt=H.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){let Mt=yt[Et];Mr(Mt,X,H),W.add(Mt)}else Mr(yt,X,H),W.add(yt)}),w=C.pop(),W},this.compileAsync=function(A,G,X=null){let W=this.compile(A,G,X);return new Promise(H=>{function yt(){if(W.forEach(function(Et){b.get(Et).currentProgram.isReady()&&W.delete(Et)}),W.size===0){H(A);return}setTimeout(yt,10)}_t.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Oa=null;function yc(A){Oa&&Oa(A)}function Mc(){fn.stop()}function gs(){fn.start()}let fn=new T_;fn.setAnimationLoop(yc),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(A){Oa=A,Y.setAnimationLoop(A),A===null?fn.stop():fn.start()},Y.addEventListener("sessionstart",Mc),Y.addEventListener("sessionend",gs),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;let X=Y.enabled===!0&&Y.isPresenting===!0,W=_!==null&&(B===null||X)&&_.begin(S,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,G,B),w=it.get(A,C.length),w.init(G),C.push(w),me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),It.setFromProjectionMatrix(me,Ui,G.reversedDepth),Zt=this.localClippingEnabled,kt=at.init(this.clippingPlanes,Zt),M=Wt.get(A,T.length),M.init(),T.push(M),Y.enabled===!0&&Y.isPresenting===!0){let Et=S.xr.getDepthSensingMesh();Et!==null&&xs(Et,G,-1/0,S.sortObjects)}xs(A,G,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(ue,he),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Rt.addToRenderList(M,A),this.info.render.frame++,kt===!0&&at.beginShadows();let H=w.state.shadowsArray;if(At.render(H,A,G),kt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&_.hasRenderPass())===!1){let Et=M.opaque,Mt=M.transmissive;if(w.setupLights(),G.isArrayCamera){let Lt=G.cameras;if(Mt.length>0)for(let Bt=0,te=Lt.length;Bt<te;Bt++){let ae=Lt[Bt];ka(Et,Mt,A,ae)}tt&&Rt.render(A);for(let Bt=0,te=Lt.length;Bt<te;Bt++){let ae=Lt[Bt];vs(M,A,ae,ae.viewport)}}else Mt.length>0&&ka(Et,Mt,A,G),tt&&Rt.render(A),vs(M,A,G)}B!==null&&L===0&&(z.updateMultisampleRenderTarget(B),z.updateRenderTargetMipmap(B)),W&&_.end(S),A.isScene===!0&&A.onAfterRender(S,A,G),pt.resetDefaultState(),D=-1,O=null,C.pop(),C.length>0?(w=C[C.length-1],kt===!0&&at.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function xs(A,G,X,W){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||It.intersectsSprite(A)){W&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);let Et=wt.update(A),Mt=A.material;Mt.visible&&M.push(A,Et,Mt,X,K.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||It.intersectsObject(A))){let Et=wt.update(A),Mt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),K.copy(Et.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(me)),Array.isArray(Mt)){let Lt=Et.groups;for(let Bt=0,te=Lt.length;Bt<te;Bt++){let ae=Lt[Bt],Vt=Mt[ae.materialIndex];Vt&&Vt.visible&&M.push(A,Et,Vt,X,K.z,ae)}}else Mt.visible&&M.push(A,Et,Mt,X,K.z,null)}}let yt=A.children;for(let Et=0,Mt=yt.length;Et<Mt;Et++)xs(yt[Et],G,X,W)}function vs(A,G,X,W){let{opaque:H,transmissive:yt,transparent:Et}=A;w.setupLightsView(X),kt===!0&&at.setGlobalState(S.clippingPlanes,X),W&&ft.viewport(N.copy(W)),H.length>0&&br(H,G,X),yt.length>0&&br(yt,G,X),Et.length>0&&br(Et,G,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ka(A,G,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Vt=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Dn(1,1,{generateMipmaps:!0,type:Vt?bi:hi,minFilter:pr,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let yt=w.state.transmissionRenderTarget[W.id],Et=W.viewport||N;yt.setSize(Et.z*S.transmissionResolutionScale,Et.w*S.transmissionResolutionScale);let Mt=S.getRenderTarget(),Lt=S.getActiveCubeFace(),Bt=S.getActiveMipmapLevel();S.setRenderTarget(yt),S.getClearColor(Q),lt=S.getClearAlpha(),lt<1&&S.setClearColor(16777215,.5),S.clear(),tt&&Rt.render(X);let te=S.toneMapping;S.toneMapping=Bi;let ae=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),kt===!0&&at.setGlobalState(S.clippingPlanes,W),br(A,X,W),z.updateMultisampleRenderTarget(yt),z.updateRenderTargetMipmap(yt),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let we=0,We=G.length;we<We;we++){let Oe=G[we],{object:Te,geometry:bn,material:Ft,group:qn}=Oe;if(Ft.side===Cn&&Te.layers.test(W.layers)){let xe=Ft.side;Ft.side=_n,Ft.needsUpdate=!0,bc(Te,X,W,bn,Ft,qn),Ft.side=xe,Ft.needsUpdate=!0,Vt=!0}}Vt===!0&&(z.updateMultisampleRenderTarget(yt),z.updateRenderTargetMipmap(yt))}S.setRenderTarget(Mt,Lt,Bt),S.setClearColor(Q,lt),ae!==void 0&&(W.viewport=ae),S.toneMapping=te}function br(A,G,X){let W=G.isScene===!0?G.overrideMaterial:null;for(let H=0,yt=A.length;H<yt;H++){let Et=A[H],{object:Mt,geometry:Lt,group:Bt}=Et,te=Et.material;te.allowOverride===!0&&W!==null&&(te=W),Mt.layers.test(X.layers)&&bc(Mt,G,X,Lt,te,Bt)}}function bc(A,G,X,W,H,yt){A.onBeforeRender(S,G,X,W,H,yt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(S,G,X,W,A,yt),H.transparent===!0&&H.side===Cn&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,S.renderBufferDirect(X,G,W,H,A,yt),H.side=Fs,H.needsUpdate=!0,S.renderBufferDirect(X,G,W,H,A,yt),H.side=Cn):S.renderBufferDirect(X,G,W,H,A,yt),A.onAfterRender(S,G,X,W,H,yt)}function Sr(A,G,X){G.isScene!==!0&&(G=st);let W=b.get(A),H=w.state.lights,yt=w.state.shadowsArray,Et=H.state.version,Mt=dt.getParameters(A,H.state,yt,G,X),Lt=dt.getProgramCacheKey(Mt),Bt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,W.fog=G.fog;let te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=q.get(A.envMap||W.environment,te),W.envMapRotation=W.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",le),Bt=new Map,W.programs=Bt);let ae=Bt.get(Lt);if(ae!==void 0){if(W.currentProgram===ae&&W.lightsStateVersion===Et)return F(A,Mt),ae}else Mt.uniforms=dt.getUniforms(A),A.onBeforeCompile(Mt,S),ae=dt.acquireProgram(Mt,Lt),Bt.set(Lt,ae),W.uniforms=Mt.uniforms;let Vt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=at.uniform),F(A,Mt),W.needsLights=$t(A),W.lightsStateVersion=Et,W.needsLights&&(Vt.ambientLightColor.value=H.state.ambient,Vt.lightProbe.value=H.state.probe,Vt.directionalLights.value=H.state.directional,Vt.directionalLightShadows.value=H.state.directionalShadow,Vt.spotLights.value=H.state.spot,Vt.spotLightShadows.value=H.state.spotShadow,Vt.rectAreaLights.value=H.state.rectArea,Vt.ltc_1.value=H.state.rectAreaLTC1,Vt.ltc_2.value=H.state.rectAreaLTC2,Vt.pointLights.value=H.state.point,Vt.pointLightShadows.value=H.state.pointShadow,Vt.hemisphereLights.value=H.state.hemi,Vt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Vt.spotLightMatrix.value=H.state.spotLightMatrix,Vt.spotLightMap.value=H.state.spotLightMap,Vt.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=ae,W.uniformsList=null,ae}function Sc(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Ra.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function F(A,G){let X=b.get(A);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function j(A,G,X,W,H){G.isScene!==!0&&(G=st),z.resetTextureUnits();let yt=G.fog,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?G.environment:null,Mt=B===null?S.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:$r,Lt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Bt=q.get(W.envMap||Et,Lt),te=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ae=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Vt=!!X.morphAttributes.position,we=!!X.morphAttributes.normal,We=!!X.morphAttributes.color,Oe=Bi;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Oe=S.toneMapping);let Te=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,bn=Te!==void 0?Te.length:0,Ft=b.get(W),qn=w.state.lights;if(kt===!0&&(Zt===!0||A!==O)){let ln=A===O&&W.id===D;at.setState(W,A,ln)}let xe=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==qn.state.version||Ft.outputColorSpace!==Mt||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==Bt||W.fog===!0&&Ft.fog!==yt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==te||Ft.vertexTangents!==ae||Ft.morphTargets!==Vt||Ft.morphNormals!==we||Ft.morphColors!==We||Ft.toneMapping!==Oe||Ft.morphTargetsCount!==bn)&&(xe=!0):(xe=!0,Ft.__version=W.version);let Ai=Ft.currentProgram;xe===!0&&(Ai=Sr(W,G,H));let Hi=!1,wr=!1,mo=!1,Ee=Ai.getUniforms(),pn=Ft.uniforms;if(ft.useProgram(Ai.program)&&(Hi=!0,wr=!0,mo=!0),W.id!==D&&(D=W.id,wr=!0),Hi||O!==A){ft.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ee.setValue(P,"projectionMatrix",A.projectionMatrix),Ee.setValue(P,"viewMatrix",A.matrixWorldInverse);let Ws=Ee.map.cameraPosition;Ws!==void 0&&Ws.setValue(P,Kt.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&Ee.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ee.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,wr=!0,mo=!0)}if(Ft.needsLights&&(qn.state.directionalShadowMap.length>0&&Ee.setValue(P,"directionalShadowMap",qn.state.directionalShadowMap,z),qn.state.spotShadowMap.length>0&&Ee.setValue(P,"spotShadowMap",qn.state.spotShadowMap,z),qn.state.pointShadowMap.length>0&&Ee.setValue(P,"pointShadowMap",qn.state.pointShadowMap,z)),H.isSkinnedMesh){Ee.setOptional(P,H,"bindMatrix"),Ee.setOptional(P,H,"bindMatrixInverse");let ln=H.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ee.setValue(P,"boneTexture",ln.boneTexture,z))}H.isBatchedMesh&&(Ee.setOptional(P,H,"batchingTexture"),Ee.setValue(P,"batchingTexture",H._matricesTexture,z),Ee.setOptional(P,H,"batchingIdTexture"),Ee.setValue(P,"batchingIdTexture",H._indirectTexture,z),Ee.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(P,"batchingColorTexture",H._colorsTexture,z));let Hs=X.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&bt.update(H,X,Ai),(wr||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,Ee.setValue(P,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&G.environment!==null&&(pn.envMapIntensity.value=G.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=kA()),wr&&(Ee.setValue(P,"toneMappingExposure",S.toneMappingExposure),Ft.needsLights&&xt(pn,mo),yt&&W.fog===!0&&Ct.refreshFogUniforms(pn,yt),Ct.refreshMaterialUniforms(pn,W,Ht,ht,w.state.transmissionRenderTarget[A.id]),Ra.upload(P,Sc(Ft),pn,z)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ra.upload(P,Sc(Ft),pn,z),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ee.setValue(P,"center",H.center),Ee.setValue(P,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(P,"normalMatrix",H.normalMatrix),Ee.setValue(P,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let ln=W.uniformsGroups;for(let Ws=0,go=ln.length;Ws<go;Ws++){let Sg=ln[Ws];St.update(Sg,Ai),St.bind(Sg,Ai)}}return Ai}function xt(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function $t(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,G,X){let W=b.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),b.get(A.texture).__webglTexture=G,b.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let X=b.get(A);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0};let ce=P.createFramebuffer();this.setRenderTarget=function(A,G=0,X=0){B=A,E=G,L=X;let W=null,H=!1,yt=!1;if(A){let Mt=b.get(A);if(Mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(P.FRAMEBUFFER,Mt.__webglFramebuffer),N.copy(A.viewport),k.copy(A.scissor),Z=A.scissorTest,ft.viewport(N),ft.scissor(k),ft.setScissorTest(Z),D=-1;return}else if(Mt.__webglFramebuffer===void 0)z.setupRenderTarget(A);else if(Mt.__hasExternalTextures)z.rebindTextures(A,b.get(A.texture).__webglTexture,b.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let te=A.depthTexture;if(Mt.__boundDepthTexture!==te){if(te!==null&&b.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(A)}}let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(yt=!0);let Bt=b.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[G])?W=Bt[G][X]:W=Bt[G],H=!0):A.samples>0&&z.useMultisampledRTT(A)===!1?W=b.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?W=Bt[X]:W=Bt,N.copy(A.viewport),k.copy(A.scissor),Z=A.scissorTest}else N.copy(J).multiplyScalar(Ht).floor(),k.copy(ut).multiplyScalar(Ht).floor(),Z=ot;if(X!==0&&(W=ce),ft.bindFramebuffer(P.FRAMEBUFFER,W)&&ft.drawBuffers(A,W),ft.viewport(N),ft.scissor(k),ft.setScissorTest(Z),H){let Mt=b.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Mt.__webglTexture,X)}else if(yt){let Mt=G;for(let Lt=0;Lt<A.textures.length;Lt++){let Bt=b.get(A.textures[Lt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Lt,Bt.__webglTexture,X,Mt)}}else if(A!==null&&X!==0){let Mt=b.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mt.__webglTexture,X)}D=-1},this.readRenderTargetPixels=function(A,G,X,W,H,yt,Et,Mt=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=b.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){ft.bindFramebuffer(P.FRAMEBUFFER,Lt);try{let Bt=A.textures[Mt],te=Bt.format,ae=Bt.type;if(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),!zt.textureFormatReadable(te)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(ae)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-W&&X>=0&&X<=A.height-H&&P.readPixels(G,X,W,H,mt.convert(te),mt.convert(ae),yt)}finally{let Bt=B!==null?b.get(B).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,G,X,W,H,yt,Et,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=b.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt)if(G>=0&&G<=A.width-W&&X>=0&&X<=A.height-H){ft.bindFramebuffer(P.FRAMEBUFFER,Lt);let Bt=A.textures[Mt],te=Bt.format,ae=Bt.type;if(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),!zt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.bufferData(P.PIXEL_PACK_BUFFER,yt.byteLength,P.STREAM_READ),P.readPixels(G,X,W,H,mt.convert(te),mt.convert(ae),0);let we=B!==null?b.get(B).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,we);let We=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await $v(P,We,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,yt),P.deleteBuffer(Vt),P.deleteSync(We),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,X=0){let W=Math.pow(2,-X),H=Math.floor(A.image.width*W),yt=Math.floor(A.image.height*W),Et=G!==null?G.x:0,Mt=G!==null?G.y:0;z.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Et,Mt,H,yt),ft.unbindTexture()};let an=P.createFramebuffer(),kn=P.createFramebuffer();this.copyTextureToTexture=function(A,G,X=null,W=null,H=0,yt=0){let Et,Mt,Lt,Bt,te,ae,Vt,we,We,Oe=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(X!==null)Et=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Lt=X.isBox3?X.max.z-X.min.z:1,Bt=X.min.x,te=X.min.y,ae=X.isBox3?X.min.z:0;else{let pn=Math.pow(2,-H);Et=Math.floor(Oe.width*pn),Mt=Math.floor(Oe.height*pn),A.isDataArrayTexture?Lt=Oe.depth:A.isData3DTexture?Lt=Math.floor(Oe.depth*pn):Lt=1,Bt=0,te=0,ae=0}W!==null?(Vt=W.x,we=W.y,We=W.z):(Vt=0,we=0,We=0);let Te=mt.convert(G.format),bn=mt.convert(G.type),Ft;G.isData3DTexture?(z.setTexture3D(G,0),Ft=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(z.setTexture2DArray(G,0),Ft=P.TEXTURE_2D_ARRAY):(z.setTexture2D(G,0),Ft=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let qn=P.getParameter(P.UNPACK_ROW_LENGTH),xe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ai=P.getParameter(P.UNPACK_SKIP_PIXELS),Hi=P.getParameter(P.UNPACK_SKIP_ROWS),wr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Oe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Oe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,te),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ae);let mo=A.isDataArrayTexture||A.isData3DTexture,Ee=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let pn=b.get(A),Hs=b.get(G),ln=b.get(pn.__renderTarget),Ws=b.get(Hs.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,ln.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ws.__webglFramebuffer);for(let go=0;go<Lt;go++)mo&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(A).__webglTexture,H,ae+go),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(G).__webglTexture,yt,We+go)),P.blitFramebuffer(Bt,te,Et,Mt,Vt,we,Et,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||b.has(A)){let pn=b.get(A),Hs=b.get(G);ft.bindFramebuffer(P.READ_FRAMEBUFFER,an),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,kn);for(let ln=0;ln<Lt;ln++)mo?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,H,ae+ln):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,H),Ee?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Hs.__webglTexture,yt,We+ln):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Hs.__webglTexture,yt),H!==0?P.blitFramebuffer(Bt,te,Et,Mt,Vt,we,Et,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):Ee?P.copyTexSubImage3D(Ft,yt,Vt,we,We+ln,Bt,te,Et,Mt):P.copyTexSubImage2D(Ft,yt,Vt,we,Bt,te,Et,Mt);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ee?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ft,yt,Vt,we,We,Et,Mt,Lt,Te,bn,Oe.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Ft,yt,Vt,we,We,Et,Mt,Lt,Te,Oe.data):P.texSubImage3D(Ft,yt,Vt,we,We,Et,Mt,Lt,Te,bn,Oe):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,yt,Vt,we,Et,Mt,Te,bn,Oe.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,yt,Vt,we,Oe.width,Oe.height,Te,Oe.data):P.texSubImage2D(P.TEXTURE_2D,yt,Vt,we,Et,Mt,Te,bn,Oe);P.pixelStorei(P.UNPACK_ROW_LENGTH,qn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ai),P.pixelStorei(P.UNPACK_SKIP_ROWS,Hi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wr),yt===0&&G.generateMipmaps&&P.generateMipmap(Ft),ft.unbindTexture()},this.initRenderTarget=function(A){b.get(A).__webglFramebuffer===void 0&&z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?z.setTextureCube(A,0):A.isData3DTexture?z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?z.setTexture2DArray(A,0):z.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){E=0,L=0,B=null,ft.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function Md(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new oe,c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=P_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=P_(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function P_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new qt(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function zA(n){let t=Math.min(1,Math.max(0,n/9)),e=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:e,droop:.09+.165*e,branches:13-Math.floor(n*.7)}}function I_(n,t,e){let{attach:i,reach:s,droop:r}=zA(n),o=Math.max(0,(t-.68)/.32),a=s*t,l=i-r*(.08*t+.58*t**1.95+.34*o*o);return[Math.cos(e)*a,l,Math.sin(e)*a]}var bd=`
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
  }`;var ki=`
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
`;function Sd(n,t,e=new Float32Array(n.length),i){let s=new oe;s.setAttribute("position",new qt(e,3).setUsage(ks)),s.setAttribute("style",new qt(n,3)),s.setAttribute("hue",new qt(t,3)),s.setAttribute("visibility",new qt(new Float32Array(n.length/3).fill(1),1).setUsage(ks));let r=new se({transparent:!0,depthWrite:!1,depthTest:!0,blending:Be,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new I(1,1,1)},uFloor:{value:.18},uSize:{value:1},...i},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
      varying float vLight;
      varying vec3 vHue;
      ${i?ki:""}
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
      }`}),o=new Ze(s,r);return o.frustumCulled=!1,o.renderOrder=2,o}function Gm(){let n=URL.createObjectURL(new Blob([`(()=>{var K=0,J=1,$=2,v=3,tt=4,et=5,ot=6,nt=7;var ct=null;function ut(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function ht(...c){c=ut(c);let t="THREE."+c.shift();if(ct)ct("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}var ft={[K]:J,[$]:ot,[tt]:nt,[v]:et,[J]:K,[ot]:$,[nt]:tt,[et]:v};var gt=Math.PI/180,zt=180/Math.PI;function P(c,t,e){return Math.max(t,Math.min(e,c))}var j=class{constructor(t=0,e=0,o=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=o,this._w=s}static slerpFlat(t,e,o,s,n,u,l){let p=o[s+0],r=o[s+1],i=o[s+2],h=o[s+3],_=n[u+0],a=n[u+1],d=n[u+2],I=n[u+3];if(h!==I||p!==_||r!==a||i!==d){let x=p*_+r*a+i*d+h*I;x<0&&(_=-_,a=-a,d=-d,I=-I,x=-x);let f=1-l;if(x<.9995){let m=Math.acos(x),y=Math.sin(m);f=Math.sin(f*m)/y,l=Math.sin(l*m)/y,p=p*f+_*l,r=r*f+a*l,i=i*f+d*l,h=h*f+I*l}else{p=p*f+_*l,r=r*f+a*l,i=i*f+d*l,h=h*f+I*l;let m=1/Math.sqrt(p*p+r*r+i*i+h*h);p*=m,r*=m,i*=m,h*=m}}t[e]=p,t[e+1]=r,t[e+2]=i,t[e+3]=h}static multiplyQuaternionsFlat(t,e,o,s,n,u){let l=o[s],p=o[s+1],r=o[s+2],i=o[s+3],h=n[u],_=n[u+1],a=n[u+2],d=n[u+3];return t[e]=l*d+i*h+p*a-r*_,t[e+1]=p*d+i*_+r*h-l*a,t[e+2]=r*d+i*a+l*_-p*h,t[e+3]=i*d-l*h-p*_-r*a,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,o,s){return this._x=t,this._y=e,this._z=o,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let o=t._x,s=t._y,n=t._z,u=t._order,l=Math.cos,p=Math.sin,r=l(o/2),i=l(s/2),h=l(n/2),_=p(o/2),a=p(s/2),d=p(n/2);switch(u){case"XYZ":this._x=_*i*h+r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h-_*a*d;break;case"YXZ":this._x=_*i*h+r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h+_*a*d;break;case"ZXY":this._x=_*i*h-r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h-_*a*d;break;case"ZYX":this._x=_*i*h-r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h+_*a*d;break;case"YZX":this._x=_*i*h+r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h-_*a*d;break;case"XZY":this._x=_*i*h-r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h+_*a*d;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let o=e/2,s=Math.sin(o);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,o=e[0],s=e[4],n=e[8],u=e[1],l=e[5],p=e[9],r=e[2],i=e[6],h=e[10],_=o+l+h;if(_>0){let a=.5/Math.sqrt(_+1);this._w=.25/a,this._x=(i-p)*a,this._y=(n-r)*a,this._z=(u-s)*a}else if(o>l&&o>h){let a=2*Math.sqrt(1+o-l-h);this._w=(i-p)/a,this._x=.25*a,this._y=(s+u)/a,this._z=(n+r)/a}else if(l>h){let a=2*Math.sqrt(1+l-o-h);this._w=(n-r)/a,this._x=(s+u)/a,this._y=.25*a,this._z=(p+i)/a}else{let a=2*Math.sqrt(1+h-o-l);this._w=(u-s)/a,this._x=(n+r)/a,this._y=(p+i)/a,this._z=.25*a}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let o=t.dot(e)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(P(this.dot(t),-1,1)))}rotateTowards(t,e){let o=this.angleTo(t);if(o===0)return this;let s=Math.min(1,e/o);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let o=t._x,s=t._y,n=t._z,u=t._w,l=e._x,p=e._y,r=e._z,i=e._w;return this._x=o*i+u*l+s*r-n*p,this._y=s*i+u*p+n*l-o*r,this._z=n*i+u*r+o*p-s*l,this._w=u*i-o*l-s*p-n*r,this._onChangeCallback(),this}slerp(t,e){let o=t._x,s=t._y,n=t._z,u=t._w,l=this.dot(t);l<0&&(o=-o,s=-s,n=-n,u=-u,l=-l);let p=1-e;if(l<.9995){let r=Math.acos(l),i=Math.sin(r);p=Math.sin(p*r)/i,e=Math.sin(e*r)/i,this._x=this._x*p+o*e,this._y=this._y*p+s*e,this._z=this._z*p+n*e,this._w=this._w*p+u*e,this._onChangeCallback()}else this._x=this._x*p+o*e,this._y=this._y*p+s*e,this._z=this._z*p+n*e,this._w=this._w*p+u*e,this.normalize();return this}slerpQuaternions(t,e,o){return this.copy(t).slerp(e,o)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),o=Math.random(),s=Math.sqrt(1-o),n=Math.sqrt(o);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var b=class c{constructor(t=0,e=0,o=0){c.prototype.isVector3=!0,this.x=t,this.y=e,this.z=o}set(t,e,o){return o===void 0&&(o=this.z),this.x=t,this.y=e,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lt.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lt.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,o=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*o+n[6]*s,this.y=n[1]*e+n[4]*o+n[7]*s,this.z=n[2]*e+n[5]*o+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,o=this.y,s=this.z,n=t.elements,u=1/(n[3]*e+n[7]*o+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*o+n[8]*s+n[12])*u,this.y=(n[1]*e+n[5]*o+n[9]*s+n[13])*u,this.z=(n[2]*e+n[6]*o+n[10]*s+n[14])*u,this}applyQuaternion(t){let e=this.x,o=this.y,s=this.z,n=t.x,u=t.y,l=t.z,p=t.w,r=2*(u*s-l*o),i=2*(l*e-n*s),h=2*(n*o-u*e);return this.x=e+p*r+u*h-l*i,this.y=o+p*i+l*r-n*h,this.z=s+p*h+n*i-u*r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,o=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*o+n[8]*s,this.y=n[1]*e+n[5]*o+n[9]*s,this.z=n[2]*e+n[6]*o+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=P(this.x,t.x,e.x),this.y=P(this.y,t.y,e.y),this.z=P(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=P(this.x,t,e),this.y=P(this.y,t,e),this.z=P(this.z,t,e),this}clampLength(t,e){let o=this.length();return this.divideScalar(o||1).multiplyScalar(P(o,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,o){return this.x=t.x+(e.x-t.x)*o,this.y=t.y+(e.y-t.y)*o,this.z=t.z+(e.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let o=t.x,s=t.y,n=t.z,u=e.x,l=e.y,p=e.z;return this.x=s*p-n*l,this.y=n*u-o*p,this.z=o*l-s*u,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let o=t.dot(this)/e;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return st.copy(this).projectOnVector(t),this.sub(st)}reflect(t){return this.sub(st.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let o=this.dot(t)/e;return Math.acos(P(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,o=this.y-t.y,s=this.z-t.z;return e*e+o*o+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,o){let s=Math.sin(e)*t;return this.x=s*Math.sin(o),this.y=Math.cos(e)*t,this.z=s*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,o){return this.x=t*Math.sin(e),this.y=o,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=o,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,o=Math.sqrt(1-e*e);return this.x=o*Math.cos(t),this.y=e,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},st=new b,lt=new j;var U=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]];var V=2*Math.PI,_t=new b(0,1,0),W=[.04,.53,.16,.66,.36],pt=c=>(W[c]??(c-W.length)*.382+.13)*V/U[c][2];function Y(c){return new b(.052*Math.sin(c*8)*c,-3.43+c*6.54,.065*Math.sin(c*11)*c)}function yt(c,t){let[e,o,s]=U[c],n=Y((e- -3.43)/6.54),u=o*(c<2?.132:c<W.length?.179:.2),l=t*V/s+pt(c),p=new b(Math.cos(l),0,Math.sin(l)),r=n.clone().addScaledVector(p,o);return r.y-=u,{angle:l,direction:p,at:i=>Q(n,r,u*.19,i)}}function Q(c,t,e,o){let s=c.clone().lerp(t,o);return s.y+=e*Math.sin(Math.PI*o),s}var X=class{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){let e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}};function rt(c){return()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296}function xt(c){let t=rt(27199),e=rt(10871),o=rt(32801),s=new X(c?186e3:255e3,12),n=new X(c?77e3:11e4,12),u=new X(c?88e3:25e4,6),l=new X(c?14e3:26e3,6),p=c?.86:.91,r=new b,i=new b,h=new b;function _(x,f,m,y,z,M){r.subVectors(f,x).cross(i.subVectors(m,x)).normalize();for(let g of[x,f,m])s.push(g.x,g.y,g.z,r.x,r.y,r.z,M,0,y.x,y.y,y.z,z)}function a(x,f,m,y){let z=Array.from({length:y},(g,C)=>.98+.1*Math.cos(C*V*3/y+.19)),M;for(let g=0;g<=m;g++){let C=g/m,D=x(C),T=x(Math.min(1,C+.02)).sub(x(Math.max(0,C-.02))).normalize(),G=(Math.abs(T.y)>.9?new b(1,0,0):_t).clone().cross(T).normalize(),B=T.clone().cross(G),w=z.map((A,R)=>{let E=R*V/y,F=f(C)*A*(1+.08*Math.sin(C*31+R*2.1));return D.clone().addScaledVector(G,Math.cos(E)*F).addScaledVector(B,Math.sin(E)*F)});if(M)for(let A=0;A<y;A++){let R=(A+1)%y,E=.3+.48*z[A]+.16*e();h.copy(M[A]).lerp(w[R],.5);let F=o();_(M[A],w[A],w[R],h,F,E),_(M[A],w[R],M[R],h,F,E)}M=w}}function d(x,f,m,y,z,M){let g=x.clone().add(f),C=g.y- -3.43;C<.083&&(g.y=-3.43+Math.max(0,.093*Math.exp((C-.083)/.083)-.01));let D=m.clone().multiplyScalar(y);if(n.push(x.x,x.y,x.z,g.x-x.x,g.y-x.y,g.z-x.z,D.x,D.y,D.z,z,M,o()),M>.18){let T=c?2:4;for(let G=0;G<T;G++){let B=.18+.8*e()**.65,w=x.clone().lerp(g,B).addScaledVector(D,(e()-.5)*Math.sin(B*Math.PI)*1.7),A=w.y+.008+e()*.014,R=.28+.72*M*(.43+.57*e())*(.57+.43*B),E=e(),F=o();(F>=p?l:u).push(w.x,A,w.z,R,E,F)}}}function I(x,f,m,y,z,M,g=1,C=!1){let D=w=>Q(x,f,m,w),T=f.clone().sub(x).normalize(),G=new b(-T.z,0,T.x).normalize(),B=Math.min(y,x.distanceTo(f)*1.67);a(D,w=>B*(.025*(1-w)**1.5+.003),c?2:3,5);for(let w=0;w<M;w++){let A=(w+.5)/M,R=D(A+Math.sin(w*2.39996)*.11/M),E=(.27-.17*A)*B*(.62+.38*Math.sin(Math.PI*A)**.62);for(let F of[-1,1])for(let S=0;S<3;S++){let L=T.clone().multiplyScalar(E*(.62+.075*((w+S)%3))).addScaledVector(G,F*E*(.89-.16*S));L.y+=E*(.38-.37*S),C&&S===2&&(L.y-=.205*A**5),L.applyAxisAngle(T,Math.sin(w*2.39996+S*1.53+F*1.91)*.14);let H=new b(-L.z,.16*F*E,L.x).normalize(),q=z*(.73+.27*e()),k=q*(S===0?.98:S===1?.58:.19)*(.45+.55*A)*g;d(R,L,H,E*(.081-.011*S),q,k)}}}a(Y,x=>.092*(1-x)**.78+.008+.039*Math.exp(-x*38),42,15),U.forEach(([,x,f],m)=>{let y=m<W.length,z=m<2,M=m+1;for(let g=0;g<f;g++){let{angle:C,direction:D,at:T}=yt(m,g),G=new b(-D.z,0,D.x),B=M<U.length?.5-.5*Math.cos((C-pt(M))*U[M][2]):1,w=(y?.43:.57)+.17*(.5+.5*Math.cos(C+.65))+(y?.44:.34)*B+.08*e();a(T,R=>x*((y?.018:.033)*(1-R)**1.4+.003),8,7),I(T(y?.43:.54),T(1),x*.012,x*(y?.76:.92),w,y?c?9:12:c?11:15,1,m===0);let A=4;for(let R=0;R<A;R++)for(let E of[-1,1]){let F=R%2===1,S=R/(A-1),L=y?.044:.025,H=.21+.61*S+E*L*(1-S),q=T(H),k=x*(.43-.23*S),O=q.clone().addScaledVector(D,k*(.61+.12*S)).addScaledVector(G,E*k*.76);O.y-=k*(z?.202+.11*S:y?.31+.13*S:.44+.14*S),z&&(O.y=Math.max(O.y,-3.43+.112+.09*(1-S)));let it=w*(.74+.26*e());I(q,O,k*.046,x*((y?.74:.84)-.38*S),it*(F?1:y?.68:.8),y?c?5:7:c?7:10);let at=Q(q,O,k*.046,.58),Z=at.clone().lerp(O,F?.71:.43).addScaledVector(G,-E*k*(F?.28:.2));Z.y-=k*(z?F?.25:.15:F?.38:.22),z&&(Z.y=Math.max(Z.y,-3.43+(F?.047:.13))),I(at,Z,k*.025,x*((y?.49:.56)-.22*S),it*(F?1.07:.77),y?c?3:4:c?4:6,F?1.23:.89)}}});for(let x=0;x<U.length;x++){let[f,m]=U[x];for(let y=0;y<3;y++){let z=y*V/3+x*1.618,M=Y((f- -3.43)/6.54);M.y+=.1;let g=m*(.24+.16*t()),C=M.clone().add(new b(Math.cos(z)*g,-.21-g*.15,Math.sin(z)*g));I(M,C,.034,m*.6,.59+.26*t(),c?8:12,.86)}}for(let x=0;x<5;x++){let f=2.93+.12*t(),m=Y((f- -3.43)/6.54),y=x*2.39996,z=.16+.13*t(),M=m.clone().add(new b(Math.cos(y)*z,-.08-.13*t(),Math.sin(y)*z));I(m,M,.012,.34,.81+.15*t(),c?6:9)}for(let[x,f,m]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let y=0;y<7;y++){let z=m+y*V/7+(t()-.5)*.28,M=Y((x- -3.43)/6.54);M.y+=(t()-.5)*.16;let g=f*(.76+.34*t()),C=M.clone().add(new b(Math.cos(z)*g,-.14-g*.22,Math.sin(z)*g)),D=.62+.28*t();I(M,C,.026,f*1.09,D,c?8:12,.9);let T=Q(M,C,.026,.54),G=T.clone().lerp(C,.68);G.x+=Math.sin(z)*g*.21,G.z-=Math.cos(z)*g*.21,G.y-=.063,I(T,G,.012,f*.58,D*.9,c?5:8,.9)}return{bark:s.finish(),needles:n.finish(),sparks:l.finish(),frost:u.finish()}}self.onmessage=({data:c})=>{let t=xt(c);self.postMessage(t,Object.values(t).map(e=>e.buffer))};})();
`],{type:"text/javascript"}));try{return new Worker(n)}finally{URL.revokeObjectURL(n)}}var Hm=0,Wm=1,Xm=2,qm=3,Ym=4,$m=5,Zm=6,jm=7;var L_=null;function VA(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function F_(...n){n=VA(n);let t="THREE."+n.shift();if(L_)L_("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}var qP={[Hm]:Wm,[Xm]:Zm,[Ym]:jm,[qm]:$m,[Wm]:Hm,[Zm]:Xm,[jm]:Ym,[$m]:qm};var $P=Math.PI/180,ZP=180/Math.PI;function zi(n,t,e){return Math.max(t,Math.min(e,n))}var wd=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),y=Math.sin(x);m=Math.sin(m*x)/y,a=Math.sin(a*x)/y,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:F_("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zi(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var yn=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(D_.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(D_.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zi(this.x,t.x,e.x),this.y=zi(this.y,t.y,e.y),this.z=zi(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zi(this.x,t,e),this.y=zi(this.y,t,e),this.z=zi(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(zi(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qm.copy(this).projectOnVector(t),this.sub(Qm)}reflect(t){return this.sub(Qm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(zi(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qm=new yn,D_=new wd;var zs=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],dc=zs,La=2*Math.PI,GA=new yn(0,1,0),Ad=[.04,.53,.16,.66,.36],Km=n=>(Ad[n]??(n-Ad.length)*.382+.13)*La/zs[n][2];function uc(n){return new yn(.052*Math.sin(n*8)*n,-3.43+n*6.54,.065*Math.sin(n*11)*n)}function U_(n,t){let[e,i,s]=zs[n],r=uc((e- -3.43)/6.54),o=i*(n<2?.132:n<Ad.length?.179:.2),a=t*La/s+Km(n),l=new yn(Math.cos(a),0,Math.sin(a)),c=r.clone().addScaledVector(l,i);return c.y-=o,{angle:a,direction:l,at:h=>Td(r,c,o*.19,h)}}function fc(n,t,e=1,i=.06){let{direction:s,at:r}=U_(n,t),o=r(Math.min(1.06,e));return e>1&&o.addScaledVector(s,zs[n][1]*(e-1)),o.y+=i,o}function Td(n,t,e,i){let s=n.clone().lerp(t,i);return s.y+=e*Math.sin(Math.PI*i),s}var Fa=class{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){let e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}};function Jm(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Ed(n){let t=Jm(27199),e=Jm(10871),i=Jm(32801),s=new Fa(n?186e3:255e3,12),r=new Fa(n?77e3:11e4,12),o=new Fa(n?88e3:25e4,6),a=new Fa(n?14e3:26e3,6),l=n?.86:.91,c=new yn,h=new yn,f=new yn;function u(g,m,x,y,M,w){c.subVectors(m,g).cross(h.subVectors(x,g)).normalize();for(let T of[g,m,x])s.push(T.x,T.y,T.z,c.x,c.y,c.z,w,0,y.x,y.y,y.z,M)}function d(g,m,x,y){let M=Array.from({length:y},(T,C)=>.98+.1*Math.cos(C*La*3/y+.19)),w;for(let T=0;T<=x;T++){let C=T/x,_=g(C),S=g(Math.min(1,C+.02)).sub(g(Math.max(0,C-.02))).normalize(),U=(Math.abs(S.y)>.9?new yn(1,0,0):GA).clone().cross(S).normalize(),E=S.clone().cross(U),L=M.map((B,D)=>{let O=D*La/y,N=m(C)*B*(1+.08*Math.sin(C*31+D*2.1));return _.clone().addScaledVector(U,Math.cos(O)*N).addScaledVector(E,Math.sin(O)*N)});if(w)for(let B=0;B<y;B++){let D=(B+1)%y,O=.3+.48*M[B]+.16*e();f.copy(w[B]).lerp(L[D],.5);let N=i();u(w[B],L[B],L[D],f,N,O),u(w[B],L[D],w[D],f,N,O)}w=L}}function p(g,m,x,y,M,w){let T=g.clone().add(m),C=T.y- -3.43;C<.083&&(T.y=-3.43+Math.max(0,.093*Math.exp((C-.083)/.083)-.01));let _=x.clone().multiplyScalar(y);if(r.push(g.x,g.y,g.z,T.x-g.x,T.y-g.y,T.z-g.z,_.x,_.y,_.z,M,w,i()),w>.18){let S=n?2:4;for(let U=0;U<S;U++){let E=.18+.8*e()**.65,L=g.clone().lerp(T,E).addScaledVector(_,(e()-.5)*Math.sin(E*Math.PI)*1.7),B=L.y+.008+e()*.014,D=.28+.72*w*(.43+.57*e())*(.57+.43*E),O=e(),N=i();(N>=l?a:o).push(L.x,B,L.z,D,O,N)}}}function v(g,m,x,y,M,w,T=1,C=!1){let _=L=>Td(g,m,x,L),S=m.clone().sub(g).normalize(),U=new yn(-S.z,0,S.x).normalize(),E=Math.min(y,g.distanceTo(m)*1.67);d(_,L=>E*(.025*(1-L)**1.5+.003),n?2:3,5);for(let L=0;L<w;L++){let B=(L+.5)/w,D=_(B+Math.sin(L*2.39996)*.11/w),O=(.27-.17*B)*E*(.62+.38*Math.sin(Math.PI*B)**.62);for(let N of[-1,1])for(let k=0;k<3;k++){let Z=S.clone().multiplyScalar(O*(.62+.075*((L+k)%3))).addScaledVector(U,N*O*(.89-.16*k));Z.y+=O*(.38-.37*k),C&&k===2&&(Z.y-=.205*B**5),Z.applyAxisAngle(S,Math.sin(L*2.39996+k*1.53+N*1.91)*.14);let Q=new yn(-Z.z,.16*N*O,Z.x).normalize(),lt=M*(.73+.27*e()),rt=lt*(k===0?.98:k===1?.58:.19)*(.45+.55*B)*T;p(D,Z,Q,O*(.081-.011*k),lt,rt)}}}d(uc,g=>.092*(1-g)**.78+.008+.039*Math.exp(-g*38),42,15),zs.forEach(([,g,m],x)=>{let y=x<Ad.length,M=x<2,w=x+1;for(let T=0;T<m;T++){let{angle:C,direction:_,at:S}=U_(x,T),U=new yn(-_.z,0,_.x),E=w<zs.length?.5-.5*Math.cos((C-Km(w))*zs[w][2]):1,L=(y?.43:.57)+.17*(.5+.5*Math.cos(C+.65))+(y?.44:.34)*E+.08*e();d(S,D=>g*((y?.018:.033)*(1-D)**1.4+.003),8,7),v(S(y?.43:.54),S(1),g*.012,g*(y?.76:.92),L,y?n?9:12:n?11:15,1,x===0);let B=4;for(let D=0;D<B;D++)for(let O of[-1,1]){let N=D%2===1,k=D/(B-1),Z=y?.044:.025,Q=.21+.61*k+O*Z*(1-k),lt=S(Q),rt=g*(.43-.23*k),ht=lt.clone().addScaledVector(_,rt*(.61+.12*k)).addScaledVector(U,O*rt*.76);ht.y-=rt*(M?.202+.11*k:y?.31+.13*k:.44+.14*k),M&&(ht.y=Math.max(ht.y,-3.43+.112+.09*(1-k)));let Ht=L*(.74+.26*e());v(lt,ht,rt*.046,g*((y?.74:.84)-.38*k),Ht*(N?1:y?.68:.8),y?n?5:7:n?7:10);let ue=Td(lt,ht,rt*.046,.58),he=ue.clone().lerp(ht,N?.71:.43).addScaledVector(U,-O*rt*(N?.28:.2));he.y-=rt*(M?N?.25:.15:N?.38:.22),M&&(he.y=Math.max(he.y,-3.43+(N?.047:.13))),v(ue,he,rt*.025,g*((y?.49:.56)-.22*k),Ht*(N?1.07:.77),y?n?3:4:n?4:6,N?1.23:.89)}}});for(let g=0;g<zs.length;g++){let[m,x]=zs[g];for(let y=0;y<3;y++){let M=y*La/3+g*1.618,w=uc((m- -3.43)/6.54);w.y+=.1;let T=x*(.24+.16*t()),C=w.clone().add(new yn(Math.cos(M)*T,-.21-T*.15,Math.sin(M)*T));v(w,C,.034,x*.6,.59+.26*t(),n?8:12,.86)}}for(let g=0;g<5;g++){let m=2.93+.12*t(),x=uc((m- -3.43)/6.54),y=g*2.39996,M=.16+.13*t(),w=x.clone().add(new yn(Math.cos(y)*M,-.08-.13*t(),Math.sin(y)*M));v(x,w,.012,.34,.81+.15*t(),n?6:9)}for(let[g,m,x]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let y=0;y<7;y++){let M=x+y*La/7+(t()-.5)*.28,w=uc((g- -3.43)/6.54);w.y+=(t()-.5)*.16;let T=m*(.76+.34*t()),C=w.clone().add(new yn(Math.cos(M)*T,-.14-T*.22,Math.sin(M)*T)),_=.62+.28*t();v(w,C,.026,m*1.09,_,n?8:12,.9);let S=Td(w,C,.026,.54),U=S.clone().lerp(C,.68);U.x+=Math.sin(M)*T*.21,U.z-=Math.cos(M)*T*.21,U.y-=.063,v(S,U,.012,m*.58,_*.9,n?5:8,.9)}return{bark:s.finish(),needles:r.finish(),sparks:a.finish(),frost:o.finish()}}function Cd(n,t,e,i=!1){let s=e.reduce((a,[,l])=>a+l,0),r=i?new tc(t,s):new Zr(t,s),o=0;for(let[a,l]of e)n.setAttribute(a,new ga(r,l,o)),o+=l;return n}function HA({bark:n,needles:t,sparks:e,frost:i},s){let r=Cd(new oe,n,[["position",3],["normal",3],["style",2],["piece",4]]),o=Cd(new dr,t,[["root",3],["aim",3],["edge",3],["needleStyle",3]],!0);o.setAttribute("position",new _e([0,0,0,.28,-1,0,.28,1,0,1,0,0],3)),o.setIndex([0,1,2,1,3,2]),o.instanceCount=t.length/12;let a=[["position",3],["style",2],["piece",1]];return[N_(r,s,!0),N_(o,s,!1),B_(Cd(new oe,e,a),s,!0),B_(Cd(new oe,i,a),s,!1),WA(s)]}var tg=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function N_(n,t,e){let i=new pe(n,new se({side:Cn,uniforms:t,vertexShader:`
      ${e?"attribute vec2 style; attribute vec4 piece;":`
        attribute vec3 root, aim, edge, needleStyle;
        varying float vBlade;
      `}
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      ${ki}
      void main() {
        ${e?`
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
      ${e?"":"varying float vBlade;"}
      ${tg}
      void main() {
        float visibility = reveal(vPosition.y);
        if (visibility < 1. && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) > visibility) discard;
        vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
        float key = max(0., dot(n, normalize(vec3(-.44, .81, .38))));
        float near = smoothstep(-.95, 1.17, vNear);
        ${e?`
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
      }`}));return i.frustumCulled=!1,i}function B_(n,t,e){return new Ze(n,new se({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      attribute float piece;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      ${ki}
      ${tg}
      void main() {
        float cloud = uWeights.z;
        float heart = uWeights.y;
        vec4 home = modelViewMatrix * vec4(position, 1.);
        vec4 eye = modelViewMatrix * vec4(flyFromTree(position, piece, 1.), 1.);
        float near = smoothstep(-1.54, 1.1, home.z - modelViewMatrix[3].z);
        vShade = style.x * (.54 + .46 * near);
        vSpark = ${e?"smoothstep(.996, .9996, piece)":"0."};
        vOpen = smoothstep(.015, .48, cloud);
        vec2 streak = eye.xy - home.xy;
        vAngle = atan(streak.y, streak.x + .0001);
        float twinkle = .72 + .28 * sin(uFlightTime * (2.1 + style.y * 3.) + piece * 163.);
        float pop = 4. * cloud * (1. - cloud);
        float size = .68 + 1.05 * pow(style.y, 2.2);
        ${e?`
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
      }`}))}function WA(n){let t=new En(1.45,1.3).rotateX(-Math.PI/2).translate(0,-3.43+.003,0);return new pe(t,new se({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      uniform vec3 uWeights;
      ${tg}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * smoothstep(.73, 1., uWeights.x)
          * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}var Rd=class extends xn{constructor(t,e,i,s=!1,r){super(),this.uniforms={uCover:{value:1},uBuild:e.uBuild,uDpr:e.uDpr,uLow:e.uLow,uHigh:e.uHigh,...i};let o=l=>{this.add(...l),this.update(this.uniforms.uCover.value,i.uWeights.value.y+i.uWeights.value.z)},a=l=>{let c=HA(l,this.uniforms);if(!r)return o(c);let h=new xn().add(...c);r(h).finally(()=>o(c))};if(s){a(Ed(t));return}try{let l=new Gm;l.onmessage=({data:c})=>{l.terminate(),a(c)},l.onerror=c=>{c.preventDefault(),l.terminate(),a(Ed(t))},l.postMessage(t)}catch{a(Ed(t))}}update(t,e){this.visible=t>.001,this.uniforms.uCover.value=t,this.children.length&&(this.children[0].visible=this.children[1].visible=e<.74,this.children[3].visible=e<.52,this.children[4].visible=e<.27)}};var O_="iceCrystal",eg={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function pc(n,{phone:t=!1,phoneOpacity:e=.34,core:i=null,coreStrength:s=1,rim:r="#cfe6ff",rimStrength:o=1}={}){let a={...n.glass};t&&Object.assign(a,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:e});let l=new Kr({...a,flatShading:!0,depthWrite:!1}),c=new Jt(r),h=new Jt(n.spark.color).multiplyScalar(i?n.spark.intensity*s:0);return l.userData.rimColor=c,l.userData.coreColor=h,l.onBeforeCompile=f=>{f.uniforms.uRim={value:c},f.uniforms.uCore={value:h},f.uniforms.uCoreY={value:i??0},f.uniforms.uRimStrength={value:o},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),f.fragmentShader=f.fragmentShader.replace("#include <transmission_fragment>",ne.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},l.customProgramCacheKey=()=>`crystal-${t}-${!!i}`,l}var G_=Math.PI*2,{lerp:Vi,smoothstep:k_}=so,ng=.288,XA=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],z_=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],qA=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],co=[...z_,...qA].map(([n,t,e],i)=>{let s=fc(n,t,.985,0),r=i>=z_.length,o=(.96-n*.012+.045*(i%3))*(r?.72:1),a=.58+.055*(i%4);return{point:s,size:o,flightSize:a,kind:e,color:i%3,yaw:-Math.atan2(s.z,s.x)+.42}});function V_(n,t,e){for(let i=0;i<10;i++){let s=(i%2?.056:.113)*t,r=i*G_/10*(e?-1:1)+Math.PI/2;i===0?n.moveTo(Math.cos(r)*s,Math.sin(r)*s):n.lineTo(Math.cos(r)*s,Math.sin(r)*s)}return n.closePath(),n}function H_(n=!1){let t=V_(new ba,n?1.12:.92);return n&&t.holes.push(V_(new jr,.86,!0)),new Zl(t,{depth:n?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:n?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function YA(){let n=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Ql(n.map(([t,e])=>new ct(t,e)),20)}function $A(n){let t=new _a(.024,.028,.027,9).translate(0,.106,0),e=new _a(.0038,.0038,ng-.113,5).translate(0,(ng+.113)/2,0),i=new wa(.02,.0036,5,12).translate(0,.136,0),s=[t,e,i];n===2&&s.push(H_(!0)),n===3&&s.push(new wa(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new lr(.023,10,7).translate(0,-.093,0));let r=s.map(a=>a.index?a.toNonIndexed():a),o=Md(r);for(let a of new Set([...s,...r]))a.dispose();return o}var Pd=class extends xn{constructor(t,e=!1){super(),this.pose=new Un,this.anchors=new Float32Array(co.length*3),this.scatterGlintSize=e?2.85:2.65,this.flares=Sd(Float32Array.from(co.flatMap(({size:a},l)=>[l*1.873,18*a+6,.9+l%9*.17])),Float32Array.from(co.flatMap(({color:a})=>XA[a])));let i=new Jr({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),s=pc({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:e}),r=new Jr({...t.ribbon,color:t.ornament.rim,side:Cn}),o=[new jl(.106,1),new lr(.098,18,14),H_(),YA()];this.batches=o.map((a,l)=>{let c=co.flatMap((u,d)=>u.kind===l?[d]:[]),h=new va(a,[s,i,s,r][l],c.length),f=new va($A(l),r,c.length);return h.frustumCulled=!1,f.frustumCulled=!1,h.instanceMatrix.setUsage(ks),f.instanceMatrix.setUsage(ks),h.material===s&&c.forEach((u,d)=>h.setColorAt(d,new Jt(t.ornament.crystal[co[u].color]))),this.add(h,f),{indices:c,mesh:h,trim:f}}),this.add(this.flares)}update(t,e,i,s,r){let o=i.z,a=1-k_(i.y,.04,.66);if(this.visible=(r+o)*a>.001,!this.visible)return;let l=this.flares.material.uniforms;l.uTime.value=t,l.uAlpha.value=Vi(.24,.94,o),l.uFloor.value=Vi(.18,.42,o),l.uSize.value=Vi(1,this.scatterGlintSize,o);let c=this.flares.geometry.attributes.position,h=this.flares.geometry.attributes.visibility,{spin:f,sin:u,cos:d,radiusX:p,radiusZ:v}=e;for(let{indices:g,mesh:m,trim:x}of this.batches)g.forEach((y,M)=>{let{point:w,size:T,flightSize:C,yaw:_}=co[y],S=f+y*G_/co.length+.75,U=y%2?.88:1.02,E=Math.sin(S)*p*U,L=Math.cos(S)*v*U,B=.36+Math.sin(y*2.4)*1.25+Math.sin(t*.76+y)*.12,D=Math.sin(t*(1.17+y%5*.11)+y*1.873)*Vi(.095,.38,o),O=k_(s-(w.y+3.43)/6.64,-.05,.17),N=Vi(O,1,o)*a,k=Vi(T,C,o)*N,Z=o*(1-o)*(1-o),lt=(Z*(2.6+y%5*.55)+i.y*a*1.5)/Math.max(.35,Math.hypot(w.x,w.z));this.pose.position.set(Vi(w.x,E*d+L*u,o)+w.x*lt,Vi(w.y,B,o)+Z*(1.3+w.y*.66),Vi(w.z,L*d-E*u,o)+w.z*lt),this.pose.position.toArray(this.anchors,y*3),this.pose.rotation.set(0,_+o*Math.sin(t*.62+y)*1.2,D,"YXZ"),this.pose.translateY(-ng*k),this.pose.scale.setScalar(k),this.pose.updateMatrix(),m.setMatrixAt(M,this.pose.matrix),x.setMatrixAt(M,this.pose.matrix),c.setXYZ(y,this.pose.position.x+u*.125*k,this.pose.position.y+Vi(.013,.13*k,o),this.pose.position.z+d*.125*k),h.setX(y,N*Vi(1,.59+.41*(1+Math.cos(S))/2,o))}),m.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=!0;c.needsUpdate=h.needsUpdate=!0}};var W_=1e6,ho=1e3,X_=6,Da=12,ZA=new En(2,2),ig=new to,jA=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,sg=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${bd}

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
    return ${X_}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${Da-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${Da-1}.;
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
  }`;function rg(n,t,e=!1){let i=new os,s=new se({glslVersion:io,uniforms:t,vertexShader:jA,fragmentShader:n,depthTest:!1,depthWrite:!1,blending:e?Be:yi,transparent:e}),r=new pe(ZA,s);return r.frustumCulled=!1,i.add(r),i}function og(n,t,e){return new Dn(n,t,{depthBuffer:!1,...e})}var Id=class{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new I(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new I(.69,.11,.34)},uHigh:{value:new I(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};let e=t.getContext();this.gpu=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>og(ho,ho,{type:bi,minFilter:$e,magFilter:$e})),t.setRenderTarget(this.buffers[0]),this.gpu=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(s=>s.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=rg(`${sg}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${ho} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new os,this.glowScene.add(this.glow),this.glowBuffer=og(1,1),this.blurBuffer=og(1,1);let i=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new ct}},this.spread=rg(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new ct}},this.composite=rg(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){let t=new dr,e=[],i=[],s=6,r=7;for(let l=0;l<=r;l++)for(let c=0;c<=s;c++){if(e.push(l/r,c/s*2*Math.PI,0),l===r||c===s)continue;let h=l*(s+1)+c,f=h+s+1;i.push(h,f,h+1,h+1,f,f+1)}t.setAttribute("position",new qt(new Float32Array(e),3)),t.setIndex(i);let o=X_*Da;t.instanceCount=9*o;let a=new pe(t,new se({uniforms:this.uniforms,glslVersion:io,vertexShader:`${sg}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${Da}.);
          float sprig = mod(index, ${Da}.);
          bool interior = sprig == ${Da-1}.;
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
        }`}));return a.frustumCulled=!1,a}createPoints(t){let e=new dr;e.setAttribute("position",new qt(new Float32Array(3),3)),e.instanceCount=0;let i={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},s=new se({uniforms:i,glslVersion:io,transparent:!0,blending:Be,depthTest:!t,depthWrite:!1,vertexShader:`${sg}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${ho}, index / ${ho}), 0) : target(id, noise);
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
        }`}),r=new Ze(e,s);return r.frustumCulled=!1,r}resize(t,e,i,s){this.uniforms.uDpr.value=i,this.uniforms.uScreen.value=Math.min(t,e)*i,this.glow.material.uniforms.uGlowDpr.value=s*i,this.glowBuffer.setSize(Math.ceil(t*i*s),Math.ceil(e*i*s)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,e,i,s,r){let o=this.renderer,a=this.uniforms.uCanopyBlend.value;if(this.points.visible=a<1,this.boughCores.visible=a<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,a>=1){this.previousCount=0,o.render(t,e);return}if(this.gpu){let l=this.buffers[this.index];l.scissor.set(0,0,ho,Math.ceil(i/ho)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(l),o.render(this.simulation,ig),this.uniforms.uPositions.value=l.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(s),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,e),o.setRenderTarget(this.blurBuffer),o.render(this.spread,ig),o.setRenderTarget(null),o.render(t,e),o.autoClear=!1,o.render(this.composite,ig),o.autoClear=!0}};var mc=new I;function wi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;mc.copy(t),mc[i]=0,mc.normalize();let c=.5*o/(o+a),h=1-mc.angleTo(n)/l;return Math.sign(mc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Fd=class n extends ls{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new I,g=.5/o;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[x+0]=wi(v,c,"z","y",r,i),d[x+1]=1-wi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[x+0]=1-wi(v,c,"z","y",r,i),d[x+1]=1-wi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[x+0]=1-wi(v,c,"x","z",r,t),d[x+1]=wi(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-wi(v,c,"x","z",r,t),d[x+1]=1-wi(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-wi(v,c,"x","y",r,t),d[x+1]=1-wi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[x+0]=wi(v,c,"x","y",r,t),d[x+1]=1-wi(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Vs=.642,Wn=.647,Ti=.155,us=.085,q_=Math.PI/4,{lerp:Dd,smoothstep:Y_}=so,Gs=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(n=>({...n,footprint:.346*Math.hypot(n.size[0],n.size[2])+.042}));function j_(n,t){return Gs.reduce((e,{x:i,z:s,footprint:r})=>Math.max(e,i*n+s*t+r),0)}var Q_=Math.max(...Gs.map(({x:n,z:t,footprint:e})=>Math.hypot(n,t)+e));function $_(n,t,e){let i=[],s=[],r=[],o=[];for(let c=0;c<=n;c++){let h=c/n,[f,u,d,p,v=[0,Math.sin(p),Math.cos(p)]]=t(h);for(let g=0;g<=4;g++){let m=2*g/4-1,x=e(h)*m,y=(1-m*m)*.014*Math.sin(Math.PI*h);i.push(f+v[0]*x,u+v[1]*x+Math.cos(p)*y,d+v[2]*x-Math.sin(p)*y),s.push(m*.5+.5,h);let M=.74+.43*m*m+.15*Math.sin(h*17+m*2.4);if(r.push(M,M*.99,M*.96),c===0||g===4)continue;let w=(c-1)*5+g,T=w+4+1;o.push(w,w+1,T,T,w+1,T+1)}}let l=new oe;return l.setAttribute("position",new qt(new Float32Array(i),3)),l.setAttribute("uv",new qt(new Float32Array(s),2)),l.setAttribute("color",new qt(new Float32Array(r),3)),l.setIndex(o),l.computeVertexNormals(),l}function Z_(n){let t=n.map(i=>i.index?i.toNonIndexed():i),e=Md(t);for(let i of t)i.dispose();for(let i of n)i.index&&i.dispose();return e}function QA(){let n=(l,c,h,f,u,d,p)=>new Fd(l,c,h,2,f).translate(u,d,p),t=Vs+.045,e=n(Vs,Wn-Ti,Vs,.022,0,(Wn-Ti)/2,0),i=e.groups.find(({materialIndex:l})=>l===2),s=[];for(let l=0;l<e.attributes.position.count;l++)(l<i.start||l>=i.start+i.count)&&s.push(l);e.setIndex(s),e.clearGroups();let r=n(t,Ti,t,.023,0,Wn-Ti/2+.003,0),o=[n(t,.009,us,.003,0,Wn+.005,0),n(us,.009,t,.003,0,Wn+.008,0),n(us,.052,us*.78,.017,0,Wn+.03,0)],a=[];for(let l of[-1,1]){let c=l*(Vs/2+.004),h=l*(t/2+.003),f=Wn-Ti;o.push(n(.011,f,us,.004,c,f/2,0),n(us,f,.011,.004,0,f/2,c),n(.01,Ti,us,.004,h,Wn-Ti/2,0),n(us,Ti,.01,.004,0,Wn-Ti/2,h));for(let d of[.014,f,Wn-.012]){let p=d>=f?t:Vs,v=l*(p/2-.004);a.push(n(p,.009,.009,.003,0,d,v),n(.009,.009,p,.003,v,d,0))}for(let d of[-1,1])a.push(n(.011,f-.018,.011,.003,l*(Vs/2-.005),f/2,d*(Vs/2-.005))),a.push(n(.008,Ti-.027,.008,.003,l*(t/2-.009),Wn-Ti/2,d*(t/2-.009)));let u=l>0?.298:.28;o.push($_(42,d=>{let p=d*2*Math.PI,v=Math.cos(p),g=Math.sin(p),m=.36,x=Math.cos(m),y=Math.sin(m),M=u*.48,w=.056,T=-M*v,C=w*g,_=new I(l*(-v*w*x-g*M*y),-v*w*y+g*M*x,.062+.024*Math.cos(p*2)).normalize().toArray();return[l*(.159+T*x-C*y),Wn+.079+T*y+C*x,.064*g+l*.023*(1-v),l*(.35+.71*g),_]},d=>us*(.28+.14*Math.sin(Math.PI*d))).rotateY(-q_)),o.push($_(18,d=>[l*d*(u+.014),Wn+.024+.03*Math.sin(Math.PI*d)-d*d*.019,d*(l>0?.146:.11),l*(.29+d*.53)],d=>us*(d>.9?.22:.37)).rotateY(-q_))}for(let l of o)l.attributes.color||l.setAttribute("color",new qt(new Float32Array(l.attributes.position.count*3).fill(1),3));return{shell:e,lid:r,bands:Z_(o),frame:Z_(a)}}function JA(n,t){let e=Math.round(215*t**1.4),i=[],s=[],r=new Jt(n);for(let l=0;l<e;l++){let c=l%3-1,h=l>=e*.8,f=l%2?-1:1,u=l*47%223/223,d=l*61%223/223,p=h?f*(.177+u*.119):(u-.5)*.519+.033*c,v=h?f*(.18+d*.113):(d-.5)*.528+.012*c,g=l*97%223/223,m=h?.068+g*.369:.042+Math.pow(g,1.24)*.435;i.push(p,m,v);let x=l%14===0?10.8:4+l%13*.44;s.push(x*(1-.32*g),l*1.43,.53+.46*(l*11%17)/16,Number(h))}let o=new oe;o.setAttribute("position",new qt(new Float32Array(i),3)),o.setAttribute("aStar",new qt(new Float32Array(s),4));let a=new Ze(o,new se({transparent:!0,depthWrite:!1,blending:Be,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new I(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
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
      }`}));return a.renderOrder=3,a}function KA(){let n=Vs/2-.015,t=Wn-Ti-.001,e=new ls(n*2,t,n*2).translate(0,t/2,0),i=new pe(e,new se({transparent:!0,depthWrite:!1,blending:Be,uniforms:{uAlpha:{value:0},uTint:{value:new I(1,.77,.69)},uEye:{value:new I}},vertexShader:`varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float uAlpha;
      uniform vec3 uTint, uEye;
      varying vec3 vLocal;
      void main() {
        const vec3 boxMin = vec3(-${n.toFixed(4)}, 0., -${n.toFixed(4)});
        const vec3 boxMax = vec3(${n.toFixed(4)}, ${t.toFixed(4)}, ${n.toFixed(4)});
        vec3 ray = normalize(vLocal - uEye);
        vec3 farSide = mix(boxMin, boxMax, step(vec3(0.), ray));
        vec3 distance = abs(farSide - vLocal) / max(vec3(.0001), abs(ray));
        float lengthInGlass = min(distance.x, min(distance.y, distance.z));
        float radiance = 0., coreLight = 0.;
        for (int i = 0; i < 6; i++) {
          vec3 p = vLocal + ray * (lengthInGlass * (float(i) + .5) / 6.);
          float lateral = 1. - smoothstep(.245, ${n.toFixed(4)}, max(abs(p.x), abs(p.z)));
          float headroom = 1. - smoothstep(.27, .50, p.y);
          float center = exp(-5.7 * dot(p.xz, p.xz));
          float fold = .82 + .18 * sin(25. * p.x + 11. * p.y) * sin(23. * p.z - 8. * p.y);
          radiance += center * lateral * headroom * fold;
          coreLight += exp(-19. * p.y) * center * lateral;
        }
        float volume = 1. - exp(-lengthInGlass * (.67 * radiance + .47 * coreLight) / 6.);
        float hot = min(.62, coreLight * lengthInGlass * .26);
        gl_FragColor = vec4(mix(uTint, vec3(1., .94, .84), hot), volume * uAlpha * 1.38);
      }`}));return i.renderOrder=2,i}function t4(n){let t=new En(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),e=new pe(t,new se({transparent:!0,depthWrite:!1,blending:Be,uniforms:{uAlpha:n,uTint:{value:new I(.91,.66,.61)},uRibbon:{value:new I(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return e.renderOrder=1,e}function e4(n){let e=new En(2.3,1.15).translate(0,-.575,.2),i=new pe(e,new se({transparent:!0,depthWrite:!1,blending:Be,uniforms:{uAlpha:n,uTint:{value:new I(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return i.renderOrder=1,i}var n4=QA(),Ud=class extends xn{constructor(t,e,i,s){super(),this.layout=i,this.restAngle=Math.atan2(i.x,i.z),this.restRadius=Math.hypot(i.x,i.z),this.phone=e,this.phase=s*2.4,this.satin=new Jt,this.grounded={value:0},this.contact=t4(this.grounded),this.longLight=e4(this.grounded),this.reflection=new xn,this.reflection.position.set(i.x,-3.43,i.z),this.reflection.add(this.contact,this.longLight);let[r,o,a]=i.size,l=Math.sqrt(r*a);this.contact.scale.set(l,1,.66+.34*i.glow),this.longLight.scale.set(l,o,1),this.glass=pc({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:e,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=pc({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:e,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new Kr({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:Cn,vertexColors:!0}),this.frame=new Bs({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});let{shell:c,lid:h,bands:f,frame:u}=n4;this.shell=new pe(c,this.glass),this.lid=new pe(h,this.lidGlass),this.ribbon=new pe(f,this.gold),this.edges=new pe(u,this.frame),this.edges.renderOrder=1,this.sparks=JA(t.spark.color,i.glow),this.lantern=KA(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,e,i){this.gold.color.set(this.layout.ribbon[t?0:e?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":e?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":e?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":e?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(i).lerp(new I(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(i,.22),this.longLight.material.uniforms.uTint.value.copy(i).lerp(new I(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(i).lerp(new I(1,.84,.72),.72)}update(t,e,i,s,r,o,a){let{x:l,z:c,yaw:h,lean:f,glow:u,rise:d,inner:p,size:[v,g,m]}=this.layout,x=Y_(1-s,.012,.988),y=Math.max(r,x),M=this.restAngle+x*i,w=Math.sin(M),T=Math.cos(M),{sin:C,cos:_,radiusX:S,radiusZ:U}=e,E=w*_-T*C,L=T*_+w*C,B=Dd(this.restRadius,S*(p?.73:.99),x),D=Dd(this.restRadius,U*(p?.62:.78),x),O=y*Dd(1,this.phone?.69:.84,x),N=p?x*Dd(1.29,1,x):x,k=f*(1-x),Z=h+x*(2*Math.sin(i+this.phase)),Q=Math.abs(Math.sin(k))*Vs/2*(v*Math.abs(Math.sin(Z))+m*Math.abs(Math.cos(Z)))*O;this.position.set(E*B*_+L*D*C,-3.43+Q+N*(d+Math.sin(t*.81+this.phase)*.11),L*D*_-E*B*C),this.rotation.set(k,Z,0),this.scale.set(v*O,g*O,m*O),this.visible=y>.015,this.grounded.value=u*r*Y_(s,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=y*.82,this.lantern.material.uniforms.uAlpha.value=y*(.37+.63*u),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(o.x-l*a,o.z-c*a)}};function J_(n,t=!1){let e=new os,i=new pe(new lr(20,32,16),new se({side:_n,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));e.add(i);let s=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(let[p,v,g]of s){let m=new pe(new En(...v),new Bs({color:new Jt(...g),side:2}));m.position.fromArray(p),m.lookAt(0,0,0),e.add(m)}let r=t?140:260,o=new Float32Array(r*3),a=new Float32Array(r*3),l=4127,c=()=>(l=l*1664525+1013904223>>>0)/4294967296;for(let p=0;p<r;p++){let v=c()*1.4-.45,g=c()*Math.PI*2,m=Math.sqrt(1-v*v)*9;o.set([Math.cos(g)*m,v*9,Math.sin(g)*m],p*3);let x=c()<.7,y=3+c()*9;a.set(x?[y,y*.82,y*.55]:[y*.6,y*.82,y],p*3)}let h=new oe;h.setAttribute("position",new qt(o,3)),h.setAttribute("color",new qt(a,3));let f=new Ze(h,new se({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));e.add(f);let u=new Pa(n),d=u.fromScene(e,0,.1,30,{size:t?128:256});return u.dispose(),e.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()}),d}var i4=Math.PI*2;function ag(n){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}function s4(n){let t=13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n);return[16*Math.sin(n)**3/5.6,t/5.55+.46]}var gc=Array.from({length:257},(n,t)=>s4(t/256*i4)),uo=[0];for(let n=1;n<gc.length;n++){let[t,e]=gc[n],[i,s]=gc[n-1];uo.push(uo[n-1]+Math.hypot(t-i,e-s))}function Nd(n){let t=n*uo[256],e=0,i=256;for(;i-e>1;){let r=e+i>>>1;uo[r]<t?e=r:i=r}let s=(t-uo[e])/(uo[i]-uo[e]);return gc[e].map((r,o)=>r+(gc[i][o]-r)*s)}function K_(){let n=ag(2736),t=520,e=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)e.set([(n()-.5)*19,(n()-.5)*14,n()*16-10],a*3),i[a]=n()**4;let s=new oe;s.setAttribute("position",new qt(e,3)),s.setAttribute("aSize",new qt(i,1));let r=new se({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:Be,vertexShader:`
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
    `}),o=new Ze(s,r);return o.frustumCulled=!1,o}var Ua=2*Math.PI,zI=Array.from({length:10},(n,t)=>{let e=t*Ua/10,i=t%2?.39:1;return[Math.sin(e)*i,Math.cos(e)*i]});function cg(n){let t=n();if(t<.22){let u=n()*Ua,d=Math.pow(n(),1.3)*.24;return[Math.cos(u)*d,Math.sin(u)*d]}let e=Math.floor(n()*8),i=e%2===0,s=i?e===0||e===4?1.15:1.02:.78,r=i?.17:.125,o=e*Ua/8,a=Math.sin(o),l=Math.cos(o);if(t<.56){let u=n()<.5?-1:1,d=Math.pow(n(),.92),p=.12+d*(s-.12),v=(1-d)*r,g=(n()-.5)*.014;return[a*p+l*(u*v+g),l*p-a*(u*v+g)]}if(t<.76){let u=n()<.5?-1:1,d=Math.pow(n(),.95),p=.12+d*(s-.12),v=(1-d)*r*Math.pow(n(),.7);return[a*p+l*u*v,l*p-a*u*v]}if(t<.89){let u=(e+1)*Ua/8,d=n(),p=i?.36:.29,v=i?.29:.36,g=Math.sin(o)*p*(1-d)+Math.sin(u)*v*d,m=Math.cos(o)*p*(1-d)+Math.cos(u)*v*d;return[g+(n()-.5)*.012,m+(n()-.5)*.012]}let c=(e+.5)*Ua/8,f=.16+Math.pow(n(),.95)*.3;return[Math.sin(c)*f+(n()-.5)*.008,Math.cos(c)*f+(n()-.5)*.008]}function hg(n,t,e=!1){let[i,s]=Nd((n+.5)/t),r=n*.61803398875%1,o=Math.abs(Math.sin(n*12.9898)*43758.5453)%1,a=e?.67+.33*r:n%5?.78+.22*r:.3+.48*Math.sqrt(o);return[i*.35*a,((s-.46)*(5.55/16)+.125)*a]}function r4(n,t){let e=n%6,i=e*Ua/6,s=Math.floor(n/6),r=(s*.61803398875+e*.133)%1-.5,o=s%6,a=(Math.floor(s/6)+.5)/Math.ceil(t/36),l=r*.1,c=.035+.97*a;if(o>=2){let h=o>=4;l=(o%2?1:-1)*(h?.225:.27)*a+r*.068,c=(h?.64:.36)+(h?.19:.215)*a}return[Math.sin(i)*c+Math.cos(i)*l,Math.cos(i)*c-Math.sin(i)*l]}var lg=n=>n==="heart"||n==="snowflake";function ug(n,t,e=n==="star"?2400:lg(n)?2880:1450){let i=ag(937153),s=new Float32Array((e+1)*3),r=new Float32Array(e+1),o=n==="heart"?hg:r4,a=lg(n);r[0]=-1;for(let c=1;c<=e;c++){let[h,f]=n==="custom"&&t?.length?t[Math.floor(i()*t.length)]:a?o(c-1,e):cg(i);s.set([h,f,(i()-.5)*(a?.004:.012)],c*3),r[c]=i()}let l=new oe;return l.setAttribute("position",new qt(s,3)),l.setAttribute("seed",new qt(r,1)),l}function dg(n,t,e){let i=new se({transparent:!0,depthWrite:!1,depthTest:!1,blending:Be,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new I(1,.72,.44)},flare:{value:1},bold:{value:lg(n)?1:0},...e},vertexShader:`attribute float seed;
      uniform float time, dpr, flare, bold;
      varying float vSeed, vLight;
      ${e?`${ki}
        uniform float uFlightScale;`:""}
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        float spread = 0.;
        ${e?`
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
      ${e?"uniform vec3 uWeights;":""}
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float d = dot(p,p);
        float a = vLight * exp(-d*2.) * (1.-smoothstep(.45,1.,d));
        if (vSeed < 0.) {
          float halo = exp(-d * 5.);
          float cross = exp(-min(abs(p.x), abs(p.y))*91. - sqrt(d)*5.);
          a = (halo * .25 + cross * .55) * flare * (1.-smoothstep(.45,1.,d));
          ${e?"a *= 1. - smoothstep(0., .24, uWeights.y + uWeights.z);":""}
        }
        gl_FragColor = vec4(tint, a * opacity);
      }`}),s=new Ze(ug(n,null,t),i);return s.frustumCulled=!1,s}function ds(n,t,e){let i=9241,s=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(n*t);for(let a=0;a<n;a++)r.set(e(s,a),a*t);let o=new oe;return o.setAttribute("position",new qt(new Float32Array(n*3),3)),o.setAttribute("seed",new qt(r,t)),o}function fs(n,t,e,i){let s=new Ze(n,new se({uniforms:t,vertexShader:e,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:Be}));return s.frustumCulled=!1,s}var fg=132e3,ty=6,o4=7.8,a4=Gs.map(({x:n,z:t,size:e,footprint:i})=>`vec4(${n.toFixed(3)}, ${t.toFixed(3)}, ${(i-.08).toFixed(3)}, ${(.647*e[1]).toFixed(3)})`).join(", "),l4=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Gs.length}] = vec4[${Gs.length}](${a4});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Gs.length}; i++) {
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
  }`;function sy(){let n=fs(ds(fg,4,(t,e)=>[e%ty,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new I},uReach:{value:0},uGain:{value:0},uTint:{value:new I(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${l4}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${o4.toFixed(1)} + seed.x / ${ty.toFixed(1)});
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
    }`);return n.material.depthTest=!0,n}var Bd=6,c4=4200;function kd(){let n=ds(c4*Bd,4,(t,e)=>{e%Bd===0&&(kd.seed=[t(),t(),t(),t()]);let[i,s,r,o]=kd.seed;return[i,s,r,e%Bd+o*.5]});return fs(n,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new I(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${bd}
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
      float trail = 1. - k / ${Bd}.;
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
    }`)}function ry(n){let e=71312,i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(555),a=new Float32Array(185);for(let c=0;c<185;c++){let h=Math.min(9,Math.floor(10*(1-i()**.58))),f=i()<.72,u=f?.86+.2*i():.48+.38*i(),d=I_(h,u,i()*Math.PI*2);s.set(d,c*3),r.set(c%4?[1,.95,.96]:[1,.92,.82],c*3),o.set([i()*32,f?18.6+i()**1.9*20:12+i()**2.2*14,.45+i()*1.8],c*3),a[c]=f?1.07:.96}let l=Sd(o,r,s,n);return l.geometry.attributes.visibility.array.set(a),l.material.depthTest=!1,l.material.uniforms.uFloor.value=.44,l}function oy(){return fs(ds(2048,3,(t,e)=>[e%4,Math.floor(e/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function ay(){return fs(ds(100,4,n=>[n(),n(),n(),n()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}var pg=1100;function ly(){let n=ds(pg,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return fs(n,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function cy(n){let t=ds(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return fs(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new I(1,.5,.6)},uHigh:{value:new I(1,.85,.6)},...n},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    ${ki}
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
    }`)}function hy(){let n=ds(900,4,t=>{let e=t()*1.7-.7,i=t()*6.2832,s=Math.sqrt(1-e*e);return[Math.cos(i)*s,e,Math.sin(i)*s,t()]});return fs(n,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new I(0,3.5,0)}},`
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
    }`)}var h4="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",mg=7e3;function uy(){let n=ds(mg,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return fs(n,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new I(1,.5,.6)},uHigh:{value:new I(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${h4}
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
    }`)}var Od=20,ey=12;function dy(n,t){let e=48271,i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=[],r=Od+ey,o=[],a=[],l=2,c=dc.length-3,h=(M,w,T,C)=>{let _=fc(M,w,T,C),S=.78;for(let U of s)if(U.distanceTo(_)<S)return null;return _},f=(M,w,T=i)=>{s.push(M);let C=w?.145+.048*T():.125+.042*T(),_=T()*Math.PI*2,S=(T()-.5)*(w?.35:.28),U=w?t?210:240:t?300:380;o.push({anchor:M,isStar:w,size:C,phase:_,tilt:S,particles:U})};for(let M=0;M<r;M++){let w=M<Od,T=w?M/Od:(M-Od)/ey,C=l+(w?T:(T+.14)%1)*(c-l),_=null;for(let S=0;S<28&&!_;S++){let U=Math.max(l,Math.min(c,Math.round(C+(i()-.5)*1.6))),E=dc[U][2],L=Math.floor((M*1.618034*E+S*.618*E)%E),B=.9+.16*i(),D=.08+.08*i();_=h(U,L,B,D)}_?f(_,w):a.push({isStar:w,tierFloat:C})}for(let{isStar:M,tierFloat:w}of a){let T=Array.from({length:c-l+1},(_,S)=>l+S).sort((_,S)=>Math.abs(_-w)-Math.abs(S-w)),C;for(let _ of T){for(let S=0;S<dc[_][2]&&!C;S++)C=h(_,S,1,.12);if(C)break}C&&f(C,M,()=>.5)}let u=o.reduce((M,w)=>M+w.particles,0),d=new Float32Array(u*3),p=new Float32Array(u*3),v=new Float32Array(u*4),g=new Float32Array(u),m=0;for(let M of o)for(let w=0;w<M.particles;w++){let[T,C]=M.isStar?cg(i):hg(w,M.particles,!0);d[m*3]=M.anchor.x,d[m*3+1]=M.anchor.y,d[m*3+2]=M.anchor.z,p[m*3]=T,p[m*3+1]=C,p[m*3+2]=0,v[m*4]=M.size,v[m*4+1]=M.phase,v[m*4+2]=M.tilt,v[m*4+3]=M.isStar?1:0,g[m]=i(),m++}let x=new oe;x.setAttribute("position",new qt(d,3)),x.setAttribute("localPos",new qt(p,3)),x.setAttribute("meta",new qt(v,4)),x.setAttribute("seed",new qt(g,1));let y=new Ze(x,new se({transparent:!0,depthWrite:!1,depthTest:!0,blending:Be,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new I(1,.86,.88)},...n},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      ${ki}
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
      }`}));return y.frustumCulled=!1,y.renderOrder=1,y}function fy(){let t=ds(2e4,4,(e,i)=>[i/2e4,e(),e(),e()]);return fs(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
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
    }`)}var xr=4801,Na=92,ny=.048,iy=10.6,zd=class extends Ze{constructor(t,e){let i=new Ma(Array.from({length:145},(l,c)=>{let h=c/144,f=2.6-h*4.18*2*Math.PI,u=.16+2.84*(1-.95*h**1.15)**1.18;return new I(Math.cos(f)*u,-2.99+6.02*h,Math.sin(f)*u)}));i.arcLengthDivisions=1024;let s=xr+Na+1,r=new Float32Array(s*3);i.getSpacedPoints(xr-1).forEach((l,c)=>l.toArray(r,c*3));let o=new Float32Array(s*2);for(let l=0;l<xr;l++)o[l*2+1]=l/(xr-1);o[xr*2]=2;for(let l=1;l<=Na;l++)o.set([1,l/Na],(xr+l)*2);let a=new oe;a.setAttribute("position",new qt(r,3).setUsage(ks)),a.setAttribute("style",new qt(o,2)),super(a,new se({transparent:!0,depthWrite:!1,depthTest:!0,blending:Be,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:t?.89:1},...e},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        ${ki}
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
            * smoothstep(0., .016, uTravel - style.y * ${ny});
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
        }`})),this.frustumCulled=!1,this.curve=i,this.sample=new I}update(t,e){if(this.visible=e>.01,!this.visible)return;let i=t%iy/iy;this.material.uniforms.uTravel.value=i,this.material.uniforms.uAlpha.value=e;let s=this.geometry.attributes.position;for(let r=0;r<=Na;r++)this.curve.getPointAt(Math.max(0,i-r/Na*ny),this.sample).toArray(s.array,(xr+r)*3);s.clearUpdateRanges(),s.addUpdateRange(xr*3,(Na+1)*3),s.needsUpdate=!0}};function py(){let n=ds(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return fs(n,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function my(n,t,e,i){let s=new oe;s.setAttribute("position",new qt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));let r=new pe(s,new se({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:Be,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${n.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:i}));return r.frustumCulled=!1,r}function gy(){let n=new En(15,15).rotateX(-Math.PI/2).translate(0,-3.43-.004,0);return new pe(n,new se({transparent:!0,depthWrite:!1,blending:Be,uniforms:{uAlpha:{value:0},uLow:{value:new I},uHigh:{value:new I}},vertexShader:`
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
      }`}))}function xy(){let n=my(3.4,3.7,{uAlpha:{value:0},uLow:{value:new I},uHigh:{value:new I}},`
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
    }`);return n.position.y=-.1,n}function vy(){return my(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new I(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}var gg=new I(1,1,1),u4=new I(1,.82,.77),xc=2300,yy=3850,vc=xc+yy+450,d4={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},xg=16.62,vg=Math.tan(Math.PI*35/360),_y=.002,f4=1.57,_g=.8,{clamp:ui,damp:fo,euclideanModulo:p4,lerp:Nn,smoothstep:He}=so,Vd=class{constructor(t,e,i={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.phone=!!i.phone;let s=eg[i.materialPreset]??eg[O_];if(this.renderer=new vd({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new os,this.environment=J_(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new An(35,1,.1,75),this.field=new Id(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.flight={uWeights:this.field.uniforms.uWeights,uFlightTime:this.field.uniforms.uTime,uFlightWidth:{value:1},uFlightScale:{value:1}},this.fir=new Rd(this.phone,this.field.uniforms,this.flight,i.still,o=>this.prepare(o)),this.targetWeights=new I(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new xn,this.world.add(this.display),this.air=K_(),this.world.add(this.air),this.wakes=oy(),this.stars=Array.from({length:5},()=>dg("star",350)),this.topper=dg("heart",void 0,this.flight),this.swirl=ly(),this.streaks=cy(this.flight),this.burst=hy(),this.galaxy=uy(),this.ribbons=fy(),this.ribbons.material.depthTest=!0,this.track=new zd(this.phone,this.flight),this.ornaments=new Pd(s,this.phone),this.boughs=ry(this.flight),this.motifs=dy(this.flight,this.phone),this.streams=kd(),this.rings=sy(),this.firework=ay(),this.flies=py(),this.glow=xy(),this.mirror=gy(),this.flare=vy(),this.gifts=Gs.map((o,a)=>new Ud(s,this.phone,o,a)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new ct,this.orbitGoal=new ct,this.cameraDistance=xg,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=i.fixedCount||(this.phone?24e3:14e4),this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new I,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),i.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.prepare(this.world,[this.field.simulation,this.field.glowScene,this.field.spread,this.field.composite]).finally(()=>{this.previous=performance.now(),this.renderer.setAnimationLoop(o=>this.frame(o))})}async prepare(t,e=[]){if(!this.settings.still)try{let i=[t,...e.filter(Boolean)].map(s=>{let r=[];s.traverse(a=>{a.visible||(r.push(a),a.visible=!0)});let o=this.renderer.compileAsync(s,this.camera,s===t||!s.isScene?this.world:s);for(let a of r)a.visible=!1;return o});await Promise.all(i)}catch(i){console.warn("Shader warm-up skipped.",i)}}setTopper(t,e){this.topper.geometry.dispose(),this.topper.geometry=ug(t,e),this.topper.material.uniforms.bold.value=t==="heart"||t==="snowflake"?1:0,this.topperKind=t}setColors(t,e=!1){for(let[r,o]of[this.low,this.high].entries()){let a=Number.parseInt(t[r].slice(1),16);o.set((a>>16)/255,(a>>8&255)/255,(a&255)/255)}let i=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,s=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(let r of this.gifts)r.setPalette(i,s,this.high);e&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(d4[t])}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(let e of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(i=>i.longLight.material.uniforms)])e.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height;let t=this.phone?f4:1;this.camera.zoom=this.frontDesign||this.phone?Math.min(1,this.camera.aspect*1.9/(16/9)*t):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign||this.phone?xg:xg*Math.max(1,.8/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,e){if(this.state==="cloud"){this.spinVelocity=ui(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=ui(this.orbitGoal.y+e*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=ui(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=ui(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(e=>({button:e,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,e){let i;for(let s of this.orbs)s.active&&Math.hypot(t-s.x,e-s.y)<=s.radius+11&&(!i||s.depth<i.depth)&&(i=s);return i?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(t=!0){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();let e=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height))),i=Math.max(.48,Math.round(e*this.dprScale*100)/100),s=this.weights&&this.targetWeights&&this.weights.distanceTo(this.targetWeights)>.01,r=this.renderer.getDrawingBufferSize(this.bufferSize??=new ct),o=r.x===Math.floor(this.width*(this.dpr??i))&&r.y===Math.floor(this.height*(this.dpr??i));if(!(!t&&o&&(s||Math.abs(i-this.dpr)<.08))){this.dpr=i,this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.resizeGlow(),this.air.material.uniforms.uDpr.value=this.dpr;for(let a of[...this.stars,this.topper])a.material.uniforms.dpr.value=this.dpr;for(let a of this.fx)a.material.uniforms.uDpr.value=this.dpr}}setLowPower(t){this.lowPower=t,t&&(this.count=Math.min(this.count,15e3),this.dprScale>_g&&(this.dprScale=_g,this.resize(!0)))}resizeGlow(){this.field.resize(this.width,this.height,this.dpr,this.bloomScale)}adapt(t,e){if(this.settings.fixedCount||t<=0||!this.fir.children.length||(this.canopyAt??=e,e-this.canopyAt<1200)||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||e-(this.lastQuality??this.started)<275))return;this.lastQuality=e,this.intervals.sort((a,l)=>a-l);let i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;let s=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?W_:3e5,this.phone?14e4:1/0);i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=e+950):i<17.65&&e>(this.slowUntil||0)&&(this.count=Math.min(this.lowPower?4e4:o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(this.lowPower?_g:1,this.dprScale+.028)),r!==this.bloomScale&&this.resizeGlow(),s!==this.dprScale&&this.resize(!1)}frame(t){if(document.hidden&&!this.settings.still)return;let e=t-this.previous,i=ui(e/1e3,0,.05);this.previous=t,this.paused&&(this.started+=e);let s=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,o=this.reduced?2:ui((r-xc)/yy*1.1,-.07,2);this.adapt(e,t);let a=this.burstAt===void 0?0:He(s-this.burstAt,0,4.2),l=this.showStart!==void 0,c=l?Nn(.95,1,a):1,h=l?Nn(Nn(-.32,.14,ui(o,0,1)),0,a):0;this.orbit.x=fo(this.orbit.x,this.orbitGoal.x,9,i),this.orbit.y=fo(this.orbit.y,this.orbitGoal.y,9,i),this.sweep=fo(this.sweep??0,h,3,i),this.gestureScale=fo(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);let f=-.098,u=-3.43*this.gestureScale-f,d=this.frameDistance*c*this.zoom;this.cameraDistance=fo(this.cameraDistance,d,l?2.2:7,i);let p=Math.asin(ui((u+.46)/this.cameraDistance,-.95,.95)),v=Math.asin(ui(u/this.cameraDistance+.1,-.95,.95)),g=Math.max(p,v+this.orbit.y),m=Math.sin(g),x=Math.cos(g),y=this.orbit.x+this.sweep,w=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?j_(Math.sin(y),Math.cos(y)):Q_)*this.gestureScale,T=ui(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),C=vg/this.camera.zoom;this.clearance=w*x+u*m+(w*m-u*x)/(C*T),this.cameraDistance=Math.max(this.cameraDistance,this.clearance*He(this.weights.x,.12,.97));let _=this.cameraDistance*x;this.camera.position.set(Math.sin(y)*_,f+m*this.cameraDistance,Math.cos(y)*_),this.camera.lookAt(0,f,0),this.camera.updateMatrixWorld();let S=this.reduced?1:1-Math.exp(-4.5*i);this.fir.children.length&&this.weights.lerp(this.targetWeights,S),this.turn=fo(this.turn,s*.068+this.pointer*.33,3.1,i);let U=this.field.uniforms;U.uBuild.value=o,U.uTime.value=s,U.uTurn.value=this.turn,U.uWide.value=Math.max(1,this.camera.aspect/1.6),this.flight.uFlightWidth.value=this.phone?.82:Math.min(1.5,U.uWide.value),this.flight.uFlightScale.value=this.gestureScale,U.uRim.value=this.phone?.45:1,U.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,s-this.waveAt),this.spinVelocity*=Math.exp(-i*1.1);let E=(.2+this.spinVelocity)*i;this.spin+=E,this.state!=="tree"?(this.giftTurn+=E,this.weights.x<.012&&(this.giftTurn=p4(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(y),this.carousel.cos=Math.cos(y),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*C*this.camera.aspect*(this.phone?.74:.76)),U.uLow.value.lerp(this.low,S),U.uHigh.value.lerp(this.high,S),this.air.material.uniforms.uTime.value=s,this.air.material.uniforms.uSnow.value=fo(this.air.material.uniforms.uSnow.value,this.snow,2,i);let L=He(o,.12,1.19);this.fir.update(L,this.weights.y+this.weights.z),U.uCanopyBlend.value=L,this.updateStars(s,o),this.updateEffects(s,o,L),this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(s),this.onFrame?.(t,i,r)}updateStars(t,e){let i=e>-.046&&e<1.15,s=He(e,-.045,.03)*(1-He(e,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.uBuild.value=e,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=s;for(let[a,l]of this.stars.entries()){let c=ui(e-a*.034,0,1),h=e*Math.PI*6.5+a*Math.PI*.4+.6,f=(2.9*(1-c)**.84+.07)*(1-He(e,1.05,1.14)),u=He(e,-.045,.034);l.visible=i,l.position.set(Nn((a-2)*.32,Math.cos(h)*f,u),Nn(-.8,-3.42+6.56*c,u),Math.sin(h)*f*u),l.scale.setScalar(.25+(1-c)*.075),l.rotation.set(l.position.z*-.017,this.orbit.x,t*.6+a*2.1);let d=l.material.uniforms;d.opacity.value=s,d.time.value=t,d.flare.value=.83,d.tint.value.set(1,.85-a*.053,.49+a*.065)}let r=He(e,1.025,1.25);this.topper.visible=r>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;let o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(gg,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(u4,.78))}updateEffects(t,e,i){let s=this.weights.x,r=1-He(0,.15,this.weights.y+this.weights.z),o=He(e,1,1.3)*s,a=ui(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(pg*a*Nn(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*Nn(.33,1,this.snow)));let l=this.swirl.material.uniforms;l.uTime.value=t,l.uAlpha.value=He(e,.15,.9)*Nn(.22,1,this.snow),l.uFocus.value=this.cameraDistance;let c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=He(e,1,1.3),c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&e>=1.07&&this.burstAt===void 0&&(this.burstAt=t);let h=this.burst.material.uniforms,f=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=f>=0&&f<4.5,h.uTime.value=f,h.uClock.value=t,h.uOrigin.value.set(0,3.5,0);let u=this.field.uniforms.uLow.value,d=this.field.uniforms.uHigh.value,p=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&e>-.07&&e<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(mg*a)),p.uBuild.value=e,p.uTime.value=t;let v=this.ribbons.material.uniforms;v.uBuild.value=e,v.uTime.value=t;let g=this.cameraDistance*vg*this.camera.aspect/(this.gestureScale*this.camera.zoom);v.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,g*.89/2.75):1,v.uFine.value=this.phone?.86:1;let m=this.phone?Nn(.43,.57,He(this.count,24e3,105e3)):.74,x=He(e,1.1,1.19);x>0&&(this.trackStart??=t);let y=this.reduced||this.settings.still?2.2:t-(this.trackStart??t);v.uAlpha.value=He(e,.18,.92)*s*m*(1-x),this.ribbons.visible=v.uAlpha.value>.01,this.track.update(y,x*m),this.ornaments.update(t,this.carousel,this.weights,e,i);let M=this.boughs.material.uniforms;M.uTime.value=t,M.uSpin.value=this.turn,M.uAlpha.value=He(e,1,1.3)*Nn(.15,.05,1-s),this.boughs.visible=M.uAlpha.value>.01;let w=this.motifs.material.uniforms;w.uTime.value=t,w.uTint.value.copy(d).lerp(gg,.32),w.uAlpha.value=He(e,.38,1.18)*(this.phone?.9:1),this.motifs.visible=w.uAlpha.value>.01,this.streams.visible=!1;let T=this.flies.material.uniforms;T.uTime.value=t,T.uAlpha.value=o*.34,p.uLow.value.copy(u),p.uHigh.value.copy(d);let C=this.glow.material.uniforms;C.uAlpha.value=He(e,.2,1.1)*r*(this.frontDesign?1.2:1),this.glow.visible=C.uAlpha.value>.001,C.uLow.value.copy(u),C.uHigh.value.copy(d),this.glow.quaternion.copy(this.camera.quaternion);let _=this.mirror.material.uniforms;_.uAlpha.value=o*(this.frontDesign?1.2:1),_.uLow.value.copy(u),_.uHigh.value.copy(d),this.mirror.visible=o>.01;let S=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible&&r>.001,S.uAge.value=f,S.uTime.value=t,S.uAlpha.value=r*(this.topperKind==="star"?.82:1),S.uSoft.value=this.topperKind==="star"?1:0,S.uTint.value.copy(d).lerp(gg,.3);for(let B of this.gifts)B.update(t,this.carousel,this.giftTurn,s,o,this.camera.position,this.gestureScale);let U=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(fg*(this.phone?.48:.72+.28*a))),U.uTime.value=t,U.uAlpha.value=He(e,-.06,.57)*(.15+.85*s);let E=this.phone?0:He(this.camera.aspect,1.1,2.36);U.uReach.value=2.65*E,U.uGain.value=Nn(this.phone?.05:.14,.42,E),U.uTint.value.copy(u).lerp(d,this.phone?.81:.68),U.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),U.uGift.value=this.gifts[0].grounded.value;let L=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&e>1.05&&s>.96&&L<1.85,this.firework.visible){let B=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:D,cos:O}=this.carousel,N=B*(this.phone?2.75:5.2);this.firework.position.set(N*O-5.3*D,1.6+B*.55,-5.3*O-N*D),this.firework.material.uniforms.uTime.value=L,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){let e=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(let u of this.orbs)u.active=!1,u.button.style.opacity=_y;this.orbsVisible=!1;return}this.orbsVisible=!0;let s=this.weights.y/Math.max(i,.001),r=this.height*this.camera.zoom/(2*vg),{spin:o,sin:a,cos:l,radiusX:c,radiusZ:h}=this.carousel,f=Math.min(1,4/Math.sqrt(e));for(let u=0;u<e;u++){let d=this.orbs[u],p=u*2.39996,[v,g]=Nd((u+.53)/e),m=o+u*Math.PI*2/e+.38,x=Math.sin(m),y=Math.cos(m),M=x*c,w=y*h,T=(u%3-1)*.5+Math.sin(t*.7+p)*.13,C=Nn(w*l-M*a,1.5+Math.cos(p+t*.42)*.33,s),_=Nn(M*l+w*a,v*.91,s),S=Nn(T,g*.9+.13,s);this.photoPosition.set(_*i,S*i,C).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);let U=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);let E=ui(r*.48*this.gestureScale/U*f,13,this.phone?46:76);d.x=(this.photoPosition.x*.5+.5)*this.width,d.y=(-this.photoPosition.y*.5+.5)*this.height,d.radius=E,d.depth=this.photoPosition.z,d.active=i>.62&&this.state!=="tree";let L=E/45*(.28+i*.72),B=He(i,.14,.72)*Nn(.58+.42*He(y,-1,.78),1,s),D=x*-25*(1-s);d.button.style.transform=`translate3d(${d.x-45}px,${d.y-45}px,0) perspective(450px) rotateY(${D}deg) scale(${L})`,d.button.style.opacity=Math.max(_y,B).toFixed(3),d.button.style.zIndex=Math.round((1-d.depth)*1e4)}}};var m4="http://www.w3.org/2000/svg",Sy=/[，。！？；、：,.!?;:—…]/u,Mn=/\p{Script=Han}/u,g4=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),x4=new Intl.Segmenter("zh",{granularity:"word"}),yr=n=>Array.from(g4.segment(n),({segment:t})=>t),ps=document.createElement("canvas").getContext("2d"),Ba='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',Mg=.3,_c=/^[，。、！？；：…）》」』】,.!?;:]+$/u,v4=/^[（《「『【]+$/u,wy=/\p{Script=Latin}/u,po=document.createElement("canvas");po.width=256;po.height=256;var vr=po.getContext("2d",{willReadFrequently:!0}),Gd=new Map,My=-1;function _r(n,t){if(!n||!n.trim()||!vr||t<=0)return null;let e=document.fonts?[...document.fonts].filter(x=>x.status==="loaded").length:0;e!==My&&(Gd.clear(),My=e);let i=Math.round(t),s=`${n}@${i}`;if(Gd.has(s))return Gd.get(s);let r=Math.max(24,Math.ceil(i*.8)),o=Math.ceil(i*2.4+r*2),a=Math.ceil(i*2.8+r*2);po.width<o&&(po.width=o),po.height<a&&(po.height=a);let l=r,c=Math.ceil(r+i*1.55);vr.clearRect(0,0,o,a),vr.font=`${i}px ${Ba}`,vr.fillStyle="#fff",vr.textBaseline="alphabetic",vr.fillText(n,l,c);let h=vr.measureText(n).width,f=vr.getImageData(0,0,o,a).data,u=o,d=-1,p=a,v=-1;for(let x=0;x<a;x++){let y=x*o*4;for(let M=0;M<o;M++)f[y+M*4+3]>20&&(M<u&&(u=M),M>d&&(d=M),x<p&&(p=x),x>v&&(v=x))}let g=t/i,m=d>=u?{width:h*g,left:(u-l)*g,right:(d-l)*g,top:(p-c)*g,bottom:(v-c)*g,center:((p+v)*.5-c)*g,height:(v-p)*g}:null;return Gd.set(s,m),m}var _4={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},y4={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function di(n,t={},e){let i=document.createElementNS(m4,n);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return e!==void 0&&(i.textContent=e),i}function M4(n){let t=[],e="";for(let{segment:i}of x4.segment(n))v4.test(i)?e+=i:_c.test(i)&&t.length?t[t.length-1]+=i:(t.push(e+i),e="");return e&&t.push(e),t}var b4=n=>n.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function yg(n,t,e,i,s,r=!1){ps.font=`${e}px ${Ba}`;let o=l=>{let c=Array.from(l),h=s?c.slice(0,-1).filter(f=>Mn.test(f)).length*e*Mg:0;return ps.measureText(l).width+i*c.length-h},a=[];for(let l of n.split(`
`)){let c="",h=f=>{for(let u of f){c&&o(c+u)>t&&u.trim()&&(a.push(c.trimEnd()),c="");for(let d of o(u)>t?yr(u):[u])c&&o(c+d)>t&&(a.push(c.trimEnd()),c=""),(c||d.trim())&&(c+=d)}};if(!s)h(l.match(/\s+|\S+/gu)??[]);else for(let f of b4(l))if(o(c+f)<=t)c+=f;else if(o(f)<=t)a.push(c.trimEnd()),c=f;else if(r)h(M4(f));else{c.trim()&&a.push(c.trimEnd());let u=Ty(f,t,e,i,s,!0);a.push(...u.slice(0,-1)),c=u.at(-1)??""}a.push(c.trimEnd())}return a}function Ty(n,t,e,i,s,r=!1){let o=yg(n,t,e,i,s,r),a=o.at(-1)??"",l=yr(a).length<=3||a.length<(o[0]?.length??0)*.4;if(o.length<2||!l)return o;let c=t*.45,h=t;for(let f=0;f<14;f++){let u=(c+h)/2;yg(n,u,e,i,s,r).length>o.length?c=u:h=u}return yg(n,h,e,i,s,r)}var S4=(n,t,e,i,s)=>n.split(`
`).flatMap(r=>Ty(r,t,e,i,s));function w4(n,t){let e=yr(n.trimStart())[0];return e?(ps.font=`${t}px ${Ba}`,ps.measureText(e).actualBoundingBoxLeft):0}function T4(n,t){let e=!1;return yr(n).flatMap(i=>{let s=e?-t*Mg:0;return e=Mn.test(i),[s,...Array(i.length-1).fill(0)]}).join(" ")}function Ay(n,t,e,i){n.textContent="";let s=yr(t).map((x,y,M)=>{let w=y>0?M[y-1]:"";return x===","&&Mn.test(w)?"\uFF0C":x}),r=s.some(x=>wy.test(x)),o=r?_r("ear",e)??_r("ar",e)??_r("a",e):null,a=_r("\u67EF",i),l=r&&o?o.bottom:a?.bottom??-i*.03,c=[],h=0,f=(x,y)=>Mn.test(x)?i:y>=0&&Mn.test(s[y])&&_c.test(x)?x==="\uFF0C"?i*1.48:i*1.15:e,u=(x,y)=>{if(x<0||y>=s.length)return 0;let M=s[x],w=s[y];if(!M||!w||!M.trim()||!w.trim())return 0;let T=Mn.test(M),C=Mn.test(w),_=f(M,x-1),S=f(w,x),U=_r(M,_),E=_r(w,S);ps.font=`${e}px ${Ba}`;let L=ps.measureText(" ").width,B=U?U.right-U.width:0,D=E?E.left:0,O=L-B+D,N=!T&&!C?e*.23:e*.2;return Math.max(0,N-O)},d=null,p=()=>{d=null},v=-1,g=!1,m=e;for(let x=0;x<s.length;x++){let y=s[x],M=/^\s+$/u.test(y),w=Mn.test(y),T=g&&_c.test(y);if(M){p();let C=x+1;for(;C<s.length&&/^\s+$/u.test(s[C]);)C++;let _=u(v,C),S={"font-size":e};_>.2&&(S.dx=_.toFixed(2)),h!==0&&(S.dy=(-h).toFixed(2),h=0),n.append(di("tspan",S,y)),c.push(0),g=!1,m=e;continue}if(w||T){p();let C=T&&y==="\uFF0C"?i*1.48:T?i*1.15:i,_=_r(y,C),S=0;_&&(w&&_.height<i*.26?S=l-i*.3-_.center:S=l-_.bottom,S=Math.max(-i*.2,Math.min(i*.34,S)));let U=0;if(v>=0&&(g||_c.test(s[v]))){let B=_r(s[v],m);if(B&&_){let D=B.width-B.right,O=_c.test(s[v]);U=(T?i*.06:O?i*.24:i*.1)-D-_.left}else U=-i*(T?.24:Mg)}else v>=0&&!/^\s+$/u.test(s[x-1])&&(U=i*.06);let E=S-h;h=S;let L={"font-size":C.toFixed(2),"letter-spacing":0};Math.abs(U)>.15&&(L.dx=U.toFixed(2)),Math.abs(E)>.15&&(L.dy=E.toFixed(2)),n.append(di("tspan",L,y)),c.push(S),v=x,g=w,m=C;continue}if(!d){let C={"font-size":e};h!==0&&(C.dy=(-h).toFixed(2),h=0),d=di("tspan",C,""),n.append(d)}d.textContent+=y,c.push(0),v=x,g=!1,m=e}return{glyphs:s,shifts:c}}function Ey(n,t,e){n.replaceChildren();let i=(t??"").trim();if(!i)return;let s=Mn.test(i)&&wy.test(i),r=Mn.test(i)&&!s,o=r?28:30,a=di("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),l=di("text",{x:0,y:0,"font-family":Ba,"font-size":o,class:"ink-caption-text","xml:space":"preserve"});a.append(l),n.append(a);let c=r?o:Math.round(o*.94);Ay(l,i,o,c);let h=l.getBBox(),f=Math.max(4,Math.ceil(o*.16)),u=Math.max(4,Math.ceil(o*.14)),d=Math.max(10,h.width+f*2),p=Math.max(10,h.height+u*2);a.setAttribute("viewBox",`${(h.x-f).toFixed(1)} ${(h.y-u).toFixed(1)} ${d.toFixed(1)} ${p.toFixed(1)}`);let v=e?Math.min(1,e/d):1;a.setAttribute("width",(d*v).toFixed(1)),a.setAttribute("height",(p*v).toFixed(1))}function A4(n,t){let e=t?.[n];if(e)return e.map(r=>r.map(([o,a],l)=>`${l?"L":"M"}${(o/1024).toFixed(3)} ${((900-a)/1024).toFixed(3)}`).join(" "));let i=n.normalize("NFD")[0],s=y4[i]||_4[i?.toLowerCase()];return s?s.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}var by=n=>Sy.test(n)?255:Mn.test(n)?155:/^\s+$/u.test(n)?32:71,E4=0,Hd=class{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++E4,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,e){this.content=t,this.medians=e,this.accessible.textContent=t.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(t=!1){let e=this.viewport.clientWidth-3;if(!this.content||e<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&e===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=e,this.lines=[],this.container.replaceChildren(),this.current=null;let i=di("svg",{width:e,"aria-hidden":"true"}),s=di("defs");i.append(s);let r=di("g");i.append(r),this.container.append(i);let o=(h,f,u)=>{let d=f==="title",p=Mn.test(h)&&/\p{Script=Latin}/u.test(h),v=Mn.test(h)&&!p,g=Ba,m=0,x=Math.min(v?39:40,e*(v?.105:.14))+(f==="from"?2:0);if(d){ps.font=`66px ${g}`;let C=ps.measureText(h);x=66*Math.min(1,(e-22)/(Math.max(C.width,C.actualBoundingBoxRight)+66*m*h.length))}x*=u;let y=d?x*m:v?x*.02:0,M=Math.round(x*(d?1.24:v?1.32:1.25)),w=Math.min(39,e*.105)*u;if(f==="to"&&p){ps.font=`${x}px ${g}`;let T=ps.measureText(h.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,C=yr(h).filter(S=>Mn.test(S)).length,_=T+C*w*.92+x*.6;if(_>e-16){let S=Math.max(.68,(e-16)/_);x*=S,w*=S}}return{title:d,family:g,size:x,height:M,spacing:y,chinese:v,mixed:p,hanSize:w,lines:d||f==="to"&&p?[h]:S4(h,e-16,x,y,v)}},a=1;for(;a>.5;a*=.94){let h=8;for(let{text:f,role:u}of this.content){if(!f)continue;let{title:d,height:p,lines:v}=o(f,u,a);u==="from"&&(h+=11*a);for(let g of v)h+=g?p:p*.65;d&&(h+=7*a),u==="to"&&(h+=6*a)}if(h<=this.viewportHeight)break}let l=0,c=0;for(let{text:h,role:f}of this.content){if(!h)continue;let{title:u,family:d,size:p,height:v,spacing:g,chinese:m,mixed:x,hanSize:y,lines:M}=o(h,f,a);f==="from"&&(l+=11*a);for(let w of M){if(!w){l+=v*.65,c+=225;continue}let T=`ink-${this.id}-${this.lines.length}`,C=di("mask",{id:T,x:0,y:l-5,width:e,height:v+15,maskUnits:"userSpaceOnUse"}),_=di("rect",{x:0,y:l-5,width:0,height:v+15,fill:"white"}),S=di("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});C.append(_,S),s.append(C);let U=l+p*.9,E=f==="to"||x,L=di("text",{x:8+w4(w,x&&Mn.test(yr(w)[0])?y:p),y:U,"font-family":d,"font-size":p,"letter-spacing":g,class:`ink-${f}`,mask:`url(#${T})`,"xml:space":"preserve"},w),B;E?{shifts:B}=Ay(L,w,p,x?y:p):m&&L.setAttribute("dx",T4(w,p)),r.append(L);let D=[],O=0,N=yr(w);for(let k=0;k<N.length;k++){let Z=N[k],Q=L.getNumberOfChars(),lt=L.getStartPositionOfChar(Math.min(O,Q-1))?.x??8,rt=L.getEndPositionOfChar(Math.min(O+Z.length-1,Q-1))?.x??lt+p*.55,ht=x&&Mn.test(Z)?y:p;D.push({glyph:Z,offset:O,start:lt,end:rt,size:ht,shift:B?B[k]??0:0,from:c,duration:by(Z)}),c+=by(Z),O+=Z.length}this.lines.push({label:L,completed:_,animated:S,letters:D,y:l,size:p,baseline:U,height:v,end:c,visible:-1,mask:T}),l+=v,c+=140}u&&(l+=7*a),f==="to"&&(l+=6*a)}i.setAttribute("height",Math.max(18,l+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,e){if(t.animated.replaceChildren(),this.current=e,this.paths=[],this.length=0,!e.glyph.trim())return;let i=Mn.test(e.glyph),s=Math.max(3,e.end-e.start),r=e.size??t.size,o=e.start-(i?0:r*.1),a=s+(i?0:r*.24),l=t.baseline+(e.shift??0)-r*(i?.88:.74),c=r*(i?1:.8);this.strokeBox={x:o,top:l,width:a,height:c};let h=A4(e.glyph,this.medians);Sy.test(e.glyph)&&(h=["M.27 .71Q.68 .68 .64 .94"]);for(let f of h){let u=di("path",{d:f,transform:`translate(${o} ${l}) scale(${a} ${c})`,"stroke-width":i?.22:.31,visibility:"hidden"});t.animated.append(u);let d=Math.max(.01,u.getTotalLength());u.setAttribute("stroke-dasharray",`${d} ${d+.02}`),this.paths.push({path:u,length:d}),this.length+=d}}setElapsed(t){this.elapsed=t;let e;for(let d of this.lines){if(t>=d.end){d.visible!==d.letters.length&&(d.completed.setAttribute("width",this.width),d.animated.replaceChildren(),d.visible=d.letters.length,d.label.removeAttribute("mask"),d.label.removeAttribute("visibility"));continue}let p=d.letters.findIndex(x=>t<x.from+x.duration),v=d.letters[p];if(!v)continue;let g=t>=v.from?p:-1,m=g>=0||p>0;m!==d.label.hasAttribute("mask")&&(m?(d.label.setAttribute("mask",`url(#${d.mask})`),d.label.removeAttribute("visibility")):(d.label.removeAttribute("mask"),d.label.setAttribute("visibility","hidden"))),g!==d.visible&&(d.completed.setAttribute("width",g>0?v.start+d.size*.035:0),d.animated.replaceChildren(),d.visible=g),g>=0&&!e&&(e={line:d,letter:v})}if(!e)return;let{line:i,letter:s}=e;this.current!==s&&this.prepareGlyph(i,s);let r=this.length*Math.min(1,(t-s.from)/s.duration*1.08),o;for(let{path:d,length:p}of this.paths)d.setAttribute("visibility",r>.001?"visible":"hidden"),d.setAttribute("stroke-dashoffset",Math.max(0,p-r)),r>0&&(o={path:d,distance:Math.min(p,r)}),r-=p;if(!o)return;let a=o.path.getPointAtLength(o.distance),{x:l,top:c,width:h,height:f}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:l+a.x*h,y:c+a.y*f};let u=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));u>this.scrollTop&&(this.scrollTop=u,this.viewport.scrollTop=u),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}};var C4={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',mute:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12 0 5 6m0-6-5 6"/>'};function Gi(n){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${C4[n]}</svg>`}function Cy(){return navigator.userAgentData?.mobile===!0||/Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1}var Ry=780,R4=2200,Py={star:["Star","\u7ECF\u5178\u661F\u661F","sparkle"],heart:["Heart topper","\u7231\u5FC3\u6811\u9876","heart"],snowflake:["Snowflake","\u96EA\u82B1","snow"],custom:["My shape","\u81EA\u5B9A\u4E49\u5F62\u72B6","image"]};function bg(n){return n.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function Xn(n,t,e=n){return`<button class="round-action" type="button" id="${n}" data-label="${e}">${Gi(t)}</button>`}function P4(n,t=!1){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${Gi("sparkle")}<span>Everlight</span></div>
      <div class="gift-header-actions">
        ${n?'<button type="button" id="leave-preview" data-text="back" hidden></button>':""}
        <button type="button" id="skip-show" data-text="skip" hidden></button>
      </div>
    </header>
    <main class="gift-layout">
      ${n?'<aside id="studio-slot" class="studio-slot"></aside>':""}
      <section class="gift-stage" id="gift-stage" aria-label="Everlight">
        <canvas id="gift-world" aria-hidden="true"></canvas>
        <div id="gift-orbs" class="gift-orbs" inert></div>
        <div class="gesture-cursor" id="gesture-cursor" hidden aria-hidden="true"></div>
        <p id="stage-error" data-text="webgl" role="status" hidden></p>
        <div class="gesture-preview" id="gesture-preview" hidden>
          <video autoplay muted playsinline id="gesture-video" aria-hidden="true"></video>
          <span id="gesture-status" role="status"></span>
          ${Xn("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          ${n?`<div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Gi("sparkle")}
              <select id="gift-palette" data-label="color">${bg([...Object.keys(xo),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Gi("moon")}
              <select id="gift-background" data-label="background">${bg([...Object.keys(vo),"custom"])}</select>
            </label>
            <label data-label="music">${Gi("volume")}
              <select id="gift-track" data-label="music">${bg([...Object.keys(Va),"custom"])}</select>
            </label>
            <label data-label="ink">${Gi("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Tr).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${Gi("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(Py).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>`:""}
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${n?Xn("dock-toggle","sliders","settings"):""}
            ${t?Xn("motion-toggle","pause","motionPause"):""}
            ${Xn("play-audio","play","play")}
            ${Xn("gesture-toggle","hand","camera")}
            ${Xn("meteor-toggle","meteor","meteor")}
            ${Xn("letter-toggle","email","edition")}
            ${Xn("shape-heart","heart","heart")}
            ${Xn("shape-burst","burst","burst")}
            ${Xn("view-reset","refresh","reset")}
            ${Xn("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${Gi("sparkle")}</div>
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
      <div id="memory-caption" class="memory-caption" hidden></div>
      <div class="memory-controls">
        ${Xn("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${Xn("memory-next","right","next")}
        ${Xn("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function Iy(n,t,e,i={}){let s=Cy(),r=!!i.creator&&!s;n.classList.add("everlight"),n.dataset.device=s&&!r?"phone":"desktop",s&&(n.dataset.card="hidden"),n.dataset.view=r?"studio":"gift",n.dataset.phase=r?"complete":"credit",n.innerHTML=P4(r,s&&!r);let o=F=>n.querySelector(`#${F}`),a=o("gift-stage"),l=matchMedia("(hover: hover)"),c=n.querySelector(".gift-backdrop"),h=new Hd(o("gift-letter")),f=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,u=o("memory-dialog"),d=o("gesture-dialog");e.offline&&location.protocol==="file:"&&(d.querySelector('[data-text="cameraFile"]').hidden=!1,d.querySelector('[data-text="cameraNote"]').hidden=!0,d.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0);let p=s&&!r,v=p&&window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&location.protocol!=="file:";(p?!v:i.hosted)&&(o("gesture-toggle").hidden=!0),p&&/MicroMessenger/i.test(navigator.userAgent)&&g();function g(){let F="everlight-wechat-stay";try{if(sessionStorage.getItem(F))return}catch{}let j=/iPhone|iPad|iPod/i.test(navigator.userAgent),xt=document.createElement("div");xt.className="wechat-guide",xt.setAttribute("role","dialog"),xt.setAttribute("aria-modal","true"),xt.innerHTML=`<svg class="wechat-arrow" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M18 108C40 70 66 44 104 18" /><path d="M76 14l30 3-6 29" /></svg>
      <p data-text="${j?"wechatIos":"wechatAndroid"}"></p>
      <button type="button" data-text="wechatStay"></button>`,n.append(xt),xt.querySelector("button").addEventListener("click",()=>{try{sessionStorage.setItem(F,"1")}catch{}xt.remove()})}let m=o("gift-orbs"),x=o("gift-audio"),y=o("dock-settings"),M=o("swipe-hint"),w=matchMedia("(prefers-reduced-motion: reduce)").matches,T=o("meteor-toggle"),C=n.querySelector(".shooting-star"),_=!w,S,U,E=_o(t),L={...i.custom},B=i.medians,D,O,N,k,Z="tree",Q=[],lt=new Map,rt=-1,ht=null,Ht=0,ue=0,he=0,J,ut=0,ot=F=>F==="topper"?E.language==="zh"?"\u6811\u9876\u88C5\u9970":"Tree topper":Ga(E.language,F),It=()=>n.dataset.view!=="studio"&&!f&&E.palette==="rose"&&E.background==="night"&&E.topper==="star"&&E.colors.every((F,j)=>F.toLowerCase()===xo.rose[j]);function kt(){ut=performance.now()+R4,n.dataset.chrome="shown"}function Zt(F){let j=It();n.toggleAttribute("data-front-design",j),D&&D.setFrontDesign(j);let xt=document.activeElement,ce=!j||s||Z!=="tree"||k!=="complete"||F<ut||y&&!y.hidden||u.open||d.open||n.dataset.card==="shown"||n.contains(xt)&&xt.matches(":focus-visible")||l.matches&&n.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";n.dataset.chrome!==ce&&(n.dataset.chrome=ce)}for(let F of["pointermove","pointerdown","keydown","focusin"])n.addEventListener(F,kt,{capture:!0,passive:!0});function me(F,j){let xt=ot(j);F.dataset.label=j,F.setAttribute("aria-label",xt),F.closest(".dock-actions")?F.dataset.tooltip=xt:F.tagName!=="LABEL"&&(F.title=xt)}function Kt(){clearTimeout(S),U?.cancel()}function K(){Kt(),T.setAttribute("aria-pressed",String(_)),!(!_||document.hidden)&&(S=setTimeout(()=>{K();let F=14+Math.random()*42,j=Math.random()<.5?F:180-F,xt=22+Math.random()*20,$t=Math.cos(j*Math.PI/180)*xt,ce=Math.sin(j*Math.PI/180)*xt,an=j+180;C.style.left=`${8+Math.random()*84}%`,C.style.top=`${4+Math.random()*42}%`,C.style.width=`${70+Math.random()*150}px`,U=C.animate([{transform:`translate3d(0, 0, 0) rotate(${an}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${$t}vw, ${ce}vw, 0) rotate(${an}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}T.addEventListener("click",()=>{_=!_,K()}),document.addEventListener("visibilitychange",K),window.addEventListener("pagehide",Kt),window.addEventListener("pageshow",K),K();function st(){document.documentElement.lang=E.language==="zh"?"zh-CN":"en",n.querySelectorAll("[data-text]").forEach(j=>{j.textContent=ot(j.dataset.text)}),n.querySelectorAll("[data-label]").forEach(j=>me(j,j.dataset.label));for(let j of m.children)j.setAttribute("aria-label",Bn(Number(j.dataset.index)));let F={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};if(r){for(let j of o("gift-ink").options)F[j.value]&&(j.textContent=ot(F[j.value]));for(let j of o("gift-topper").options)j.textContent=Py[j.value][E.language==="zh"?1:0]}s&&(o("credit-open").textContent=ot("tapGift")),q(),r||(document.title=E.language==="zh"?"Everlight \xB7 \u5723\u8BDE\u6765\u4FE1":"Everlight \xB7 A Christmas letter")}let tt;function gt(){h.update(Cg(E),B),k==="awaiting-letter"?h.start():N===void 0&&h.finish()}async function P(F){let j=++Ht,xt=await(F==="custom"?L.background:e.url(vo[F]));j===Ht&&(n.dataset.background=F,xt&&c.style.setProperty("--scenery",`url("${xt}")`),D?.setBackground(F))}async function Dt(F,j=!1){let xt=++he,$t=await(F==="custom"?L.music:e.url(Va[F]));if(!(xt!==he||!$t)){if(x.getAttribute("src")!==$t&&(x.src=$t),!j)return!1;try{return await x.play(),!0}catch(ce){return ce.name!=="NotAllowedError"&&z("muteError"),!1}}}let _t;async function zt(){cancelAnimationFrame(_t),x.volume=0;let F=await Dt(E.track,!0),j=performance.now(),xt=$t=>{x.volume=Math.max(0,Math.min(1,($t-j)/2e3)),x.volume<1&&(_t=requestAnimationFrame(xt))};return F?_t=requestAnimationFrame(xt):x.volume=1,F}let ft=!1,R;async function b(){if(R?.(),It()){Tt();let j=new AbortController;if(R=()=>j.abort(),await zt()||j.signal.aborted)return;let xt=$t=>{$t.target.closest?.("#play-audio")||["Tab","Shift","Control","Alt","Meta"].includes($t.key)||(j.abort(),zt())};for(let $t of["pointerdown","keydown"])window.addEventListener($t,xt,{capture:!0,signal:j.signal});return}if(await zt()||w){if(r&&n.dataset.view!=="preview")return;Tt();return}if(r&&n.dataset.view!=="preview")return;Tt(),ft=!0,n.dataset.gate="waiting",o("credit-open").hidden=!1;let F=j=>{j.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(j.key)||(R(),zt(),Tt())};R=()=>{window.removeEventListener("pointerdown",F,!0),window.removeEventListener("keydown",F,!0),ft=!1,delete n.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",F,!0),window.addEventListener("keydown",F,!0)}function z(F){let j=o("input-status");j.textContent=F?ot(F):"",j.hidden=!F}function q(){let F=o("play-audio"),j=x.paused?"play":"pause";F.innerHTML=Gi(s&&!r?x.paused?"mute":"volume":j),F.toggleAttribute("data-playing",!x.paused),me(F,j)}function et(){n.style.setProperty("--ink",E.ink),r&&(o("gift-ink").value=Object.keys(Tr).find(F=>Tr[F]===E.ink)??"custom",o("gift-ink-color").value=E.ink)}function $(){if(et(),!!r){o("gift-palette").value=E.palette,o("gift-low").value=E.colors[0],o("gift-high").value=E.colors[1],o("gift-colors").hidden=E.palette!=="custom";for(let[F,j,xt]of[["gift-background","background",E.background],["gift-track","music",E.track],["gift-topper","shape",E.topper]]){let $t=o(F);$t.querySelector('option[value="custom"]').hidden=j==="shape"?!E.shape.length&&!L.shape?.length:!L[j],$t.value=xt}}}let wt=E.shape,dt=()=>L.shape?.length?L.shape:wt;function Ct(F){E=_o({...E,...F,shape:dt()}),$(),St(),i.onSettings?.(E)}let Wt;function it(){w||N!==void 0||k==="awaiting-letter"||(tt=void 0,h.start(),N=performance.now()-vc-Ry,Y("writing"))}function at(F){let j=Z==="cloud"&&F==="tree";Z=F,clearTimeout(Wt),delete n.dataset.rewrite,j&&!w&&N===void 0&&k!=="awaiting-letter"&&(n.dataset.rewrite="pending",Wt=setTimeout(()=>{delete n.dataset.rewrite,Z==="tree"&&it()},950)),n.dataset.shape=F,D?.setState(F),m.inert=F==="tree",o("shape-heart").setAttribute("aria-pressed",String(F==="heart")),o("shape-burst").setAttribute("aria-pressed",String(F==="cloud"));let xt=F==="cloud"?"gather":"burst";me(o("shape-burst"),xt),St(),At(null)}function At(F){ht!==F&&(ht?.classList.remove("targeted"),ht=F,ht?.classList.add("targeted"))}let Rt=new ml(At),bt=new dh({onPose(F){if(!d.open){if(u.open){F==="fist"&&u.close();return}F==="palm"&&Z==="cloud"&&ht?Mr(Number(ht.dataset.index)):F==="palm"?le("cloud"):F==="fist"?le("tree"):F==="peace"&&le("heart")}},onOrbit(F,j){D?.orbitBy(F,j)},onScale(F){D?.scaleBy(F)},onLost(){Rt.reset(),At(null)}});function ie(F){if(window.everlightLog?.(`camera state ${F}`),F==="ready"){n.dataset.camera="ready",o("gesture-status").textContent=ot(p?"posesShort":"ready");return}if(V(),z(F),p&&F!=="cameraModelError"){o("gesture-toggle").hidden=!0,z("cameraTouchOnly");return}F==="cameraModelError"&&(o("gesture-preview").hidden=!1,o("gesture-status").textContent=ot(F),n.dataset.camera="error")}function V(){O?.stop(),O=void 0,n.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,bt.lose(),p&&D?.setLowPower(!1)}function mt(){(p?!v:s||i.hosted)||(V(),z(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=ot("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),n.dataset.camera="starting",O=new uh(o("gesture-video"),async()=>{let[F,j,xt,$t]=await Promise.all([e.url(e.offline||p?za.worker:Tg),e.url(za.loader),e.url(za.wasm),e.url(za.model)]);return{worker:F,settings:{loader:j,wasm:xt,model:$t}}},ie,(F,j)=>bt.receive(F,j,Z==="cloud",u.open),p),p&&D?.setLowPower(!0),O.start())}function pt(F,j){if(!O||!D)return;let xt=bt.frame(F,j),$t=o("gesture-cursor");if($t.hidden=!xt||Z!=="cloud"||u.open,$t.hidden){Rt.reset();return}let ce=xt.x*D.width,an=xt.y*D.height;$t.style.transform=`translate(${ce}px, ${an}px)`;let kn=D.findOrb(ce,an);Rt.update(kn??null,F)}function St(){M.hidden=n.dataset.device!=="phone"||Z!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(k);let F=n.dataset.card==="shown"?"swipeDown":"swipeUp";M.dataset.text!==F&&(M.dataset.text=F,M.textContent=ot(F)),M.setAttribute("aria-expanded",String(n.dataset.card==="shown"));let j=o("letter-toggle");j.hidden=!It(),j.setAttribute("aria-controls","gift-letter"),j.setAttribute("aria-expanded",String(n.dataset.card==="shown"))}function nt(F){n.dataset.card=F?"shown":"hidden",F&&k==="awaiting-letter"&&(N=performance.now()-vc,Y("letter-in")),St()}function Y(F){k!==F&&(k=F,n.dataset.phase=F,F==="complete"&&p&&!v&&z("cameraTouchOnly"),o("show-credit").hidden=F!=="credit"&&F!=="dissolve",o("skip-show").hidden=F==="complete"||F==="awaiting-letter",It()&&["letter-in","writing","complete"].includes(F)&&(F!=="complete"?nt(!0):s||nt(!1)),St(),F==="complete"&&(tt=void 0,h.finish(),o("letter-scroll").scrollTop=0))}function Tt(){if(z(),y&&!y.hidden&&o("dock-toggle").click(),It()&&nt(!1),at("tree"),D?.resetView(),w){Yt();return}N=performance.now(),D?.replay(N),tt=void 0,h.start(),Y("credit")}function Yt(){N=void 0,D?.skip(),Y("complete"),It()&&(ut=0)}function be(F){let j=Math.min(.05,(F-(J??F))/1e3);if(J=F,ft&&N!==void 0&&(N=F,D&&(D.showStart=F)),N!==void 0&&!document.hidden){let xt=F-N;if(xt<xc-200)Y("credit");else if(xt<xc+100)Y("dissolve");else if(xt<vc)Y("climb");else if(s&&!It()&&n.dataset.card==="hidden"&&!["letter-in","writing"].includes(k))N=void 0,Y("awaiting-letter");else if(xt<vc+Ry)Y("letter-in");else{Y("writing"),tt??=F;let $t=F-tt;h.setElapsed($t),$t>=(h.total??2e3)&&Yt()}}Zt(F),pt(F,j),requestAnimationFrame(be)}function le(F){(N!==void 0||k==="awaiting-letter")&&Yt(),at(F)}let Bn=F=>`${ot("photo")} ${F+1}`;function On(F){let j=o("memory-caption"),xt=Ha(F||"");if(!xt){j.hidden=!0,j.replaceChildren(),j.removeAttribute("aria-label");return}j.hidden=!1,j.setAttribute("aria-label",xt);let $t=Math.max(180,Math.min(window.innerWidth*.72,760)-48);Ey(j,xt,$t)}function Mr(F){if(!Q[F])return;rt=F;let j=Q[F],xt=o("memory-image");if(xt.decoding="async",xt.src=j.url,xt.alt=j.caption||Bn(F),o("memory-counter").value=`${F+1} / ${Q.length}`,o("memory-previous").hidden=o("memory-next").hidden=Q.length<2,On(j.caption),u.open)return;let $t=()=>{rt===F&&!u.open&&u.showModal()};Promise.race([xt.decode(),new Promise(ce=>setTimeout(ce,180))]).then($t,$t)}async function Oa(F,j){try{let xt=new Image;xt.decoding="async",xt.src=F,await xt.decode();let $t=Math.min(xt.naturalWidth,xt.naturalHeight);j.getContext("2d").drawImage(xt,(xt.naturalWidth-$t)/2,(xt.naturalHeight-$t)/2,$t,$t,0,0,j.width,j.height),lt.set(F,xt)}catch{}}async function yc(F){let j=++ue,xt=(await Promise.all(F.map(async(ce,an)=>{if(typeof ce=="object"&&ce){let A=ce.url;return A?{url:A,caption:Ha(ce.caption||"")}:null}let kn=await e.url(ce);return kn?{url:kn,caption:Ha(E.captions?.[an]||"")}:null}))).filter(Boolean);if(j!==ue)return;Q=xt;for(let ce of lt.keys())Q.some(an=>an.url===ce)||lt.delete(ce);let $t=Q.map((ce,an)=>{let kn=document.createElement("button");kn.type="button",kn.className="memory-orb",kn.dataset.index=an,kn.setAttribute("aria-label",ce.caption?`${Bn(an)}: ${ce.caption}`:Bn(an));let A=document.createElement("canvas");return A.width=A.height=192,kn.append(A),Oa(ce.url,A),kn.addEventListener("click",()=>Mr(an)),kn});m.replaceChildren(...$t),D?.setOrbs($t),u.open&&Q[rt]&&On(Q[rt].caption)}function Mc(F,j,xt={}){let $t=E,ce=L;L={...L,...xt},E=_o(F),E.shape.length&&(wt=E.shape),$t.language!==E.language&&st(),($t.topper!==E.topper||E.topper==="custom"&&ce.shape!==L.shape)&&D?.setTopper(E.topper,dt()),D?.setColors(E.colors),$(),St(),gt(),($t.background!==E.background||ce.background!==L.background)&&P(E.background),($t.track!==E.track||ce.music!==L.music)&&x.hasAttribute("src")&&Dt(E.track,!x.paused),j&&yc(j)}if(r){o("gift-palette").addEventListener("change",F=>{let j=F.target.value,xt=xo[j]??E.colors;Ct({palette:j,colors:xt}),D?.setColors(xt)});for(let F of["gift-low","gift-high"])o(F).addEventListener("input",()=>{let j=[o("gift-low").value,o("gift-high").value];Ct({colors:j,palette:"custom"}),D?.setColors(j)});o("gift-ink").addEventListener("change",F=>{Tr[F.target.value]?Ct({ink:Tr[F.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",F=>Ct({ink:F.target.value})),o("gift-background").addEventListener("change",F=>{Ct({background:F.target.value}),P(E.background)}),o("gift-track").addEventListener("change",F=>{Ct({track:F.target.value}),Dt(E.track,!x.paused)}),o("gift-topper").addEventListener("change",F=>{Ct({topper:F.target.value}),D?.setTopper(E.topper,dt())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{y.hidden=!y.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!y.hidden))})}o("play-audio").addEventListener("click",()=>{z(),x.paused?Dt(E.track,!0):x.pause()}),x.addEventListener("play",q),x.addEventListener("pause",q),x.addEventListener("error",()=>z("muteError")),o("skip-show").addEventListener("click",Yt),o("motion-toggle")?.addEventListener("click",()=>{let F=!D?.paused;D&&(D.paused=F);let j=o("motion-toggle");j.innerHTML=Gi(F?"play":"pause"),j.setAttribute("aria-pressed",String(F)),me(j,F?"motionPlay":"motionPause")}),o("letter-toggle").addEventListener("click",()=>nt(n.dataset.card!=="shown")),n.addEventListener("keydown",F=>{F.key==="Escape"&&It()&&!u.open&&!d.open&&n.dataset.card==="shown"&&(nt(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",Tt),o("shape-heart").addEventListener("click",()=>le(Z==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>le(Z==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>D?.resetView()),!s&&!i.hosted?o("gesture-toggle").addEventListener("click",()=>O?V():d.showModal()):v&&o("gesture-toggle").addEventListener("click",()=>O?V():mt()),o("start-camera").addEventListener("click",()=>{d.close(),mt()}),o("stop-camera").addEventListener("click",V),n.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>d.close()),o("memory-close").addEventListener("click",()=>u.close()),o("memory-previous").addEventListener("click",()=>Mr((rt+Q.length-1)%Q.length)),o("memory-next").addEventListener("click",()=>Mr((rt+1)%Q.length)),u.addEventListener("click",F=>{F.target===u&&u.close()}),u.addEventListener("keydown",F=>{F.key==="ArrowLeft"&&o("memory-previous").click(),F.key==="ArrowRight"&&o("memory-next").click()}),u.addEventListener("close",()=>At(null)),window.addEventListener("resize",()=>{u.open&&Q[rt]&&On(Q[rt].caption)});let gs=o("gift-world"),fn=new Map,xs,vs,ka=-1/0,br=()=>{let[F,j]=[...fn.values()];return Math.hypot(F.x-j.x,F.y-j.y)};gs.addEventListener("pointerdown",F=>{O||F.button!==0||(gs.setPointerCapture(F.pointerId),fn.set(F.pointerId,{x:F.clientX,y:F.clientY,x0:F.clientX,y0:F.clientY,t0:F.timeStamp}),xs=fn.size===2?br():void 0)}),gs.addEventListener("pointermove",F=>{if(!D||O)return;let j=fn.get(F.pointerId);if(!j){D.pointer=(F.offsetX/a.clientWidth-.5)*2;return}let[xt,$t]=[F.clientX-j.x,F.clientY-j.y];if(j.x=F.clientX,j.y=F.clientY,fn.size===2&&xs){let ce=br();D.zoomBy(-Math.log(ce/xs)/85e-5),xs=ce}else fn.size===1&&(s?Math.abs(j.x-j.x0)>Math.abs(j.y-j.y0)&&D.orbitBy(xt/a.clientWidth,0):D.orbitBy(xt/a.clientWidth,$t/a.clientHeight))});let bc=F=>{let j=fn.get(F.pointerId);if(!j||(fn.delete(F.pointerId),xs=void 0,F.type!=="pointerup"||F.pointerType!=="touch"||fn.size))return;let xt=Math.hypot(F.clientX-j.x0,F.clientY-j.y0);F.timeStamp-j.t0<280&&xt<14&&(vs&&F.timeStamp-vs.t<340&&Math.hypot(F.clientX-vs.x,F.clientY-vs.y)<40?(vs=void 0,ka=F.timeStamp,le(Z==="cloud"?"tree":"cloud")):vs={t:F.timeStamp,x:F.clientX,y:F.clientY})};for(let F of["pointerup","pointercancel","lostpointercapture"])gs.addEventListener(F,bc);if(s){let F;M.addEventListener("click",()=>nt(n.dataset.card!=="shown")),n.addEventListener("touchstart",j=>{F=j.touches.length===1?{x:j.touches[0].clientX,y:j.touches[0].clientY,t:j.timeStamp}:void 0},{passive:!0}),n.addEventListener("touchend",j=>{let xt=j.changedTouches[0];if(!F||!xt||j.touches.length)return;let $t=xt.clientX-F.x,ce=xt.clientY-F.y,an=j.timeStamp-F.t>900;F=void 0,n.dataset.view!=="studio"&&(an||Math.abs(ce)<56||Math.abs(ce)<Math.abs($t)*1.6||["credit","dissolve","climb"].includes(k)||u.open||nt(ce<0))},{passive:!0})}a.addEventListener("wheel",F=>{!D||F.ctrlKey||F.target.closest(".gift-dock")||(F.preventDefault(),D.zoomBy(F.deltaY*(F.deltaMode?18:1)))},{passive:!1}),a.addEventListener("dblclick",F=>{F.timeStamp-ka<800||!O&&!F.target.closest("button, .gift-dock")&&le(Z==="cloud"?"tree":"cloud")}),gs.addEventListener("contextmenu",F=>{O||(F.preventDefault(),le(Z==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",V);function Sr(F){r&&(n.dataset.view=F?"preview":"studio",o("leave-preview").hidden=!F,St(),F?b():(R?.(),Yt(),V(),at("tree"),x.pause()))}o("leave-preview")?.addEventListener("click",()=>Sr(!1)),st(),$(),gt(),at("tree"),P(E.background),yc(E.photos),r||b();let Sc=Ag(e).then(()=>{gt(),u.open&&Q[rt]&&On(Q[rt].caption)});return requestAnimationFrame(be),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{D=new Vd(a,gs,{...i.performance,phone:s,materialPreset:f}),D.setTopper(E.topper,dt()),D.setColors(E.colors,!0),D.setBackground(E.background),D.setState(Z),D.setOrbs([...m.children]),N!==void 0&&D.replay(N),i.profile&&i.profile(D)}catch(F){console.warn(F),o("stage-error").hidden=!1}})),{preview:Sr,setData:Mc,setMedians(F){B=F,gt()},fontsReady:Sc,get data(){return E}}}function Ly(){let n=new URLSearchParams(location.search);return n.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:n.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:n.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:t=>{window.__everlightScene=t}}}var ms=window.everlightGift;delete window.everlightGift;var Fy=window.everlightStrokeMedians;delete window.everlightStrokeMedians;var Dy=document.getElementById("app");if(ms?.card&&ms.folderPaths&&Fy&&document.getElementById("gift-css").sheet&&Object.values(Wd).every(n=>ms.fonts?.[n])){let n=Eg(ms.fonts,ms.folderPaths),t=_o(ms.card),e=ms.folderPaths["custom-background"]?n.url("custom-background"):void 0,i=ms.folderPaths["custom-music"]?n.url("custom-music"):void 0;Iy(Dy,t,n,{custom:{background:e,music:i},medians:Fy,autoplay:!0,hosted:!!ms.hosted,...Ly()}),Dy.setAttribute("data-gift-ready","");let r=[t.background==="custom"?e:n.url(vo[t.background]),...t.photos.map(o=>n.url(o))];for(let o of r)Promise.resolve(o).then(a=>{let l=new Image;l.onerror=()=>window.dispatchEvent(new Event("everlight:incomplete")),l.src=a});if(!ms.hosted&&location.protocol==="http:"&&location.hostname==="127.0.0.1"){let o=(f,u)=>{navigator.sendBeacon?.(f,u)||fetch(f,{method:"POST",body:u,cache:"no-store",keepalive:!0}).catch(()=>{})};window.everlightLog=f=>o("./_log",String(f).slice(0,2e3)),window.everlightLog(`opened ${navigator.userAgent}`),addEventListener("error",f=>window.everlightLog(`error ${f.message} at ${f.filename}:${f.lineno}`)),addEventListener("unhandledrejection",f=>window.everlightLog(`rejection ${f.reason?.stack||f.reason}`));let a,l=!1,c=()=>{l||o("./_alive",document.hidden?"hidden":"visible")},h=()=>{l=!1,clearInterval(a),c(),a=setInterval(c,5e3)};window.addEventListener("pageshow",h),window.addEventListener("pagehide",()=>{clearInterval(a),l=!0,o("./_alive","bye")}),document.addEventListener("visibilitychange",c),h()}}})();
