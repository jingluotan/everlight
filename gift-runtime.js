(()=>{var e_=Object.defineProperty;var T0=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var n_=(n,t)=>{for(var e in t)e_(n,e,{get:t[e],enumerable:!0})};function el(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=Ao,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function br(){throw Error("Invalid UTF8")}function I0(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}function zg(n){if(h_)n=(c_||=new TextEncoder).encode(n);else{let e=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function Gg(n){Ao.setTimeout((()=>{throw n}),0)}function F0(){var n=Ao.navigator;return n&&(n=n.userAgent)?n:""}function Oc(n){return Oc[" "](n),n}function d_(n){let t=n.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);let i=new Uint8Array(e),s=0;return(function(r,o){function a(c){for(;l<r.length;){let h=r.charAt(l++),f=$a[h];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Hg();let l=0;for(;;){let c=a(-1),h=a(0),f=a(64),u=a(64);if(u===64&&c===-1)break;o(c<<2|h>>4),f!=64&&(o(h<<4&240|f>>2),u!=64&&o(f<<6&192|u))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function Hg(){if(!$a){$a={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){let i=n.concat(t[e].split(""));Vg[e]=i;for(let s=0;s<i.length;s++){let r=i[s];$a[r]===void 0&&($a[r]=s)}}}}function m_(n){return p_[n]||""}function Xg(n){if(!Wg)return d_(n);n=N0.test(n)?n.replace(N0,m_):n,n=atob(n);let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Ef(n){return f_&&n!=null&&n instanceof Uint8Array}function Lr(){return g_||=new Xi(null,To)}function Cf(n){qg(To);var t=n.g;return(t=t==null||Ef(t)?t:typeof t=="string"?Xg(t):null)==null?t:n.g=t}function qg(n){if(n!==To)throw Error("illegal external caller")}function Yg(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function rf(n){return Yg(n=Error(n),"warning"),n}function Eo(n,t){if(n!=null){var e=x_??={},i=e[n]||0;i>=t||(e[n]=i+1,Yg(n=Error(),"incident"),Gg(n))}}function Bo(){return typeof BigInt=="function"}function qi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}function al(n,t){Oo||Nt in n||Zg(n,$g),n[Nt]|=t}function en(n,t){Oo||Nt in n||Zg(n,$g),n[Nt]=t}function ll(n){return al(n,34),n}function nl(n){return al(n,8192),n}function Zn(n,t){return t===void 0?n.h!==Pr&&!!(2&(0|n.v[Nt])):!!(2&t)&&n.h!==Pr}function Rf(n,t){if(n!=null){if(typeof n=="string")n=n?new Xi(n,To):Lr();else if(n.constructor!==Xi)if(Ef(n))n=n.length?new Xi(new Uint8Array(n),To):Lr();else{if(!t)throw Error();n=void 0}}return n}function jg(n,t,e){let i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(let a in n)!isNaN(a)&&e(+a,n[a])}}function zo(n){return 128&n?Qg:void 0}function zc(n){return n.Na=!0,n}function $n(n){var t=n;if(z0(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(w_(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Gc?BigInt(n):n=S_(n)?n?"1":"0":z0(n)?n.trim()||"0":String(n)}function G0(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){let i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}function V0(n){let t=n>>>0;Ie=t,$e=(n-t)/4294967296>>>0}function Lo(n){if(n<0){V0(-n);let[t,e]=Df(Ie,$e);Ie=t>>>0,$e=e>>>0}else V0(n)}function Lf(n){let t=L_||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),$e=0,Ie=t.getUint32(0,!0)}function lf(n,t){let e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:il(n,t)}function P_(n,t){return $n(Bo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):il(n,t))}function Pf(n,t){let e=2147483648&t;return e&&(t=~t>>>0,(n=1+~n>>>0)==0&&(t=t+1>>>0)),typeof(n=lf(n,t))=="number"?e?-n:n:e?"-"+n:n}function Jg(n,t){return Bo()?$n(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):$n(If(n,t))}function il(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else Bo()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+H0(e)+H0(n));return e}function H0(n){return n=String(n),"0000000".slice(n.length)+n}function If(n,t){if(2147483648&t)if(Bo())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{let[e,i]=Df(n,t);n="-"+il(e,i)}else n=il(n,t);return n}function Vc(n){if(n.length<16)Lo(Number(n));else if(Bo())n=BigInt(n),Ie=Number(n&BigInt(4294967295))>>>0,$e=Number(n>>BigInt(32)&BigInt(4294967295));else{let t=+(n[0]==="-");$e=Ie=0;let e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){let r=Number(n.slice(i,s));$e*=1e6,Ie=1e6*Ie+r,Ie>=4294967296&&($e+=Math.trunc(Ie/4294967296),$e>>>=0,Ie>>>=0)}if(t){let[i,s]=Df(Ie,$e);Ie=i,$e=s}}}function Df(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function Si(n){return Array.prototype.slice.call(n)}function Za(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function Wi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function sl(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function Kg(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}function hl(n){switch(typeof n){case"bigint":return!0;case"number":return Hc(n);case"string":return F_.test(n);default:return!1}}function Go(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Hc(n)?0|n:void 0}function t1(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Hc(n)?n>>>0:void 0}function e1(n){let t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(Vc(n),If(Ie,$e))}function Ff(n){return n=Po(n),Ir(n)||(Lo(n),n=Pf(Ie,$e)),n}function n1(n){var t=Po(Number(n));return Ir(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),e1(n))}function i1(n){var t=Po(Number(n));return Ir(t)?$n(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Bo()?$n(cl(64,BigInt(n))):$n(e1(n)))}function s1(n){return Ir(n)?n=$n(Ff(n)):(n=Po(n),Ir(n)?n=String(n):(Lo(n),n=If(Ie,$e)),n=$n(n)),n}function U_(n){return n==null?n:typeof n=="bigint"?(af(n)?n=Number(n):(n=cl(64,n),n=af(n)?Number(n):String(n)),n):hl(n)?typeof n=="number"?Ff(n):n1(n):void 0}function Ic(n){let t=typeof n;return n==null?n:t==="bigint"?$n(cl(64,n)):hl(n)?t==="string"?i1(n):s1(n):void 0}function r1(n){if(typeof n!="string")throw Error();return n}function ul(n){if(n!=null&&typeof n!="string")throw Error();return n}function dn(n){return n==null||typeof n=="string"?n:void 0}function Uf(n,t,e,i){return n!=null&&n[Co]===Ro?n:Array.isArray(n)?((i=(e=0|n[Nt])|32&i|2&i)!==e&&en(n,i),new t(n)):(e?2&i?((n=t[k0])||(ll((n=new t).v),n=t[k0]=n),t=n):t=new t:t=void 0,t)}function N_(n,t,e){if(t)t:{if(!hl(t=n))throw rf("int64");switch(typeof t){case"string":t=i1(t);break t;case"bigint":t=$n(cl(64,t));break t;default:t=s1(t)}}else t=Ic(n);return(n=t)==null?e?D_:void 0:n}function W0(n){return n}function Zd(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}function z_(n,t,e,i,s,r){return n=Uf(n,i,e,r),s&&(n=kf(n)),n}function G_(n){return[n,this.get(n)]}function X0(){return V_||=new xs(ll([]),void 0,void 0,void 0,k_)}function Wc(n){return Yn?n[Yn]:void 0}function Dc(n,t){for(let e in n)!isNaN(e)&&t(n,+e,n[e])}function W_(n,t){t<100||Eo(__,1)}function Xc(n,t,e,i){let s=i!==void 0;i=!!i;var r,o=Yn;!s&&Oo&&o&&(r=n[o])&&Dc(r,W_),o=[];var a=n.length;let l;r=4294967295;let c=!1,h=!!(64&t),f=h?128&t?0:-1:void 0;1&t||(l=a&&n[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-f+f)),t=void 0;for(var u=0;u<a;u++){let d=n[u];if(d!=null&&(d=e(d,i))!=null)if(h&&u>=r){let p=u-f;(t??={})[p]=d}else o[u]=d}if(l)for(let d in l){if((a=l[d])==null||(a=e(a,i))==null)continue;let p;u=+d,h&&!Number.isNaN(u)&&(p=u+f)<r?o[p]=a:(t??={})[d]=a}return t&&(c?o.push(t):o[r]=t),s&&Yn&&(n=Wc(n))&&n instanceof cf&&(o[Yn]=(function(d){let p=new cf;return Dc(d,((v,g,m)=>{p[g]=Si(m)})),p.da=d.da,p})(n)),o}function X_(n){return n[0]=rl(n[0]),n[1]=rl(n[1]),n}function rl(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return af(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Nt];return n.length===0&&1&t?void 0:Xc(n,t,rl)}if(n!=null&&n[Co]===Ro)return o1(n);if(n instanceof Xi){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(Wg){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),Hg(),e=Vg[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=e[t>>2]+e[(3&t)<<4|l>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof xs?n=n.size!==0?n.V(X_):void 0:void 0}return n}function o1(n){return Xc(n=n.v,0|n[Nt],rl)}function Ar(n,t){return a1(n,t[0],t[1])}function a1(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Nt],D0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(D0)throw Error("carr");Eo(M_,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&en(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;let l=e[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(e[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return en(n,64|s|i),n}function $_(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Nt];return n.length===0&&1&e?void 0:q0(n,e,t)}if(n!=null&&n[Co]===Ro)return Y0(n);if(n instanceof xs){if(2&(t=n.J))return n;if(!n.size)return;if(e=ll(n.V()),n.K)for(n=0;n<e.length;n++){let i=e[n],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Co]===Ro?Y0(s):Array.isArray(s)?q0(s,0|s[Nt],!!(32&t)):void 0,i[1]=s}return e}return n instanceof Xi?n:void 0}function q0(n,t,e){return 2&t||(!e||4096&t||16&t?n=Vo(n,t,!1,e&&!(16&t)):(al(n,34),4&t&&Object.freeze(n))),n}function Nf(n,t,e){return n=new n.constructor(t),e&&(n.h=Pr),n.m=Pr,n}function Y0(n){let t=n.v,e=0|t[Nt];return Zn(n,e)?n:Bf(n,t,e)?Nf(n,t):Vo(t,e)}function Vo(n,t,e,i){return i??=!!(34&t),n=Xc(n,t,$_,i),i=32,e&&(i|=2),en(n,t=16769217&t|i),n}function kf(n){let t=n.v,e=0|t[Nt];return Zn(n,e)?Bf(n,t,e)?Nf(n,t,!0):new n.constructor(Vo(t,e,!1)):n}function Ho(n){if(n.h!==Pr)return!1;var t=n.v;return al(t=Vo(t,0|t[Nt]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function Wo(n){if(!Ho(n)&&Zn(n,0|n.v[Nt]))throw Error()}function Fr(n,t){t===void 0&&(t=0|n[Nt]),32&t&&!(4096&t)&&en(n,4096|t)}function Bf(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(en(t,2|e),n.h=Pr,!0)}function Le(n,t,e,i,s){if((t=vs(n.v,t,e,s))!==null||i&&n.m!==Pr)return t}function vs(n,t,e,i){if(t===-1)return null;let s=t+(e?0:-1),r=n.length-1,o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function Se(n,t,e,i){Wo(n),Ke(n=n.v,0|n[Nt],t,e,i)}function Ke(n,t,e,i,s){let r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??=0|n[Nt])>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function wr(){return b_===void 0?2:4}function Sr(n,t,e,i,s){let r=n.v,o=0|r[Nt];i=Zn(n,o)?1:i,s=!!s||i===3,i===2&&Ho(n)&&(r=n.v,o=0|r[Nt]);let a=(n=Of(r,t))===Dr?7:0|n[Nt],l=zf(a,o);var c=!(4&l);if(c){4&l&&(n=Si(n),a=0,l=Er(l,o),o=Ke(r,o,t,n));let h=0,f=0;for(;h<n.length;h++){let u=e(n[h]);u!=null&&(n[f++]=u)}f<h&&(n.length=f),e=-513&(4|l),l=e&=-1025,l&=-4097}return l!==a&&(en(n,l),2&l&&Object.freeze(n)),l1(n,l,r,o,t,i,c,s)}function l1(n,t,e,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Tr(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&en(n,t),Object.freeze(n)):(r===2&&Tr(t)&&(n=Si(n),l=0,t=Er(t,i),i=Ke(e,i,s,n)),Tr(t)||(a||(t|=16),t!==l&&en(n,t))),2&t||!(4096&t||16&t)||Fr(e,i),n}function Of(n,t,e){return n=vs(n,t,e),Array.isArray(n)?n:Dr}function zf(n,t){return 2&t&&(n|=2),1|n}function Tr(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function c1(n){return Rf(n,!0)}function h1(n){n=Si(n);for(let t=0;t<n.length;t++){let e=n[t]=Si(n[t]);Array.isArray(e[1])&&(e[1]=ll(e[1]))}return nl(n)}function Ws(n,t,e,i){Wo(n),Ke(n=n.v,0|n[Nt],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Xo(n,t,e){if(2&t)throw Error();let i=zo(t),s=Of(n,e,i),r=s===Dr?7:0|s[Nt],o=zf(r,t);return(2&o||Tr(o)||16&o)&&(o===r||Tr(o)||en(s,o),s=Si(s),r=0,o=Er(o,t),Ke(n,t,e,s,i)),o&=-13,o!==r&&en(s,o),s}function jd(n,t){var e=nx;return Vf(Gf(n=n.v),n,void 0,e)===t?t:-1}function Gf(n){if(Oo)return n[Xa]??(n[Xa]=new Map);if(Xa in n)return n[Xa];let t=new Map;return Object.defineProperty(n,Xa,{value:t}),t}function u1(n,t,e,i,s){let r=Gf(n),o=Vf(r,n,t,e,s);return o!==i&&(o&&(t=Ke(n,t,o,void 0,s)),r.set(e,i)),t}function Vf(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];vs(t,a,s)!=null&&(r!==0&&(e=Ke(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function Hf(n,t,e){let i=0|n[Nt],s=zo(i),r=vs(n,e,s),o;if(r!=null&&r[Co]===Ro){if(!Zn(r))return Ho(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[Nt];2&a&&(o=Vo(o,a))}return o=Ar(o,t),o!==r&&Ke(n,i,e,o,s),o}function d1(n,t,e,i,s){let r=!1;if((i=vs(n,i,s,(o=>{let a=Uf(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Zn(i)&&Fr(n,t),i}function xe(n,t,e,i){let s=n.v,r=0|s[Nt];if((t=d1(s,r,t,e,i))==null)return t;if(r=0|s[Nt],!Zn(n,r)){let o=kf(t);o!==t&&(Ho(n)&&(s=n.v,r=0|s[Nt]),r=Ke(s,r,e,t=o,i),Fr(s,r))}return t}function f1(n,t,e,i,s,r,o,a){var l=Zn(n,e);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&Ho(n)&&(e=0|(t=n.v)[Nt]);var c=(n=Of(t,s))===Dr?7:0|n[Nt],h=zf(c,e);if(a=!(4&h)){var f=n,u=e;let d=!!(2&h);d&&(u|=2);let p=!d,v=!0,g=0,m=0;for(;g<f.length;g++){let x=Uf(f[g],i,!1,u);if(x instanceof i){if(!d){let _=Zn(x);p&&=!_,v&&=_}f[m++]=x}}m<g&&(f.length=m),h|=4,h=v?-4097&h:4096|h,h=p?8|h:-9&h}if(h!==c&&(en(n,h),2&h&&Object.freeze(n)),l&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Tr(h)&&(n=Si(n),h=Er(h,e),e=Ke(t,e,s,n)),i=n,l=h,c=0;c<i.length;c++)(f=i[c])!==(h=kf(f))&&(i[c]=h);l|=8,en(n,h=l=i.length?4096|l:-4097&l)}return l1(n,h,t,e,s,r,a,o)}function ys(n,t,e){let i=n.v;return f1(n,i,0|i[Nt],t,e,wr(),!1,!0)}function p1(n){return n==null&&(n=void 0),n}function Yt(n,t,e,i,s){return Se(n,e,i=p1(i),s),i&&!Zn(i)&&Fr(n.v),n}function Ja(n,t,e,i){t:{var s=i=p1(i);Wo(n);let r=n.v,o=0|r[Nt];if(s==null){let a=Gf(r);if(Vf(a,r,o,e)!==t)break t;a.set(e,0)}else o=u1(r,o,e,t);Ke(r,o,t,s)}i&&!Zn(i)&&Fr(n.v)}function Er(n,t){return-273&(2&t?2|n:-3&n)}function Wf(n,t,e,i){var s=i;Wo(n),n=f1(n,i=n.v,0|i[Nt],e,t,2,!0),s=s??new e,n.push(s),t=e=n===Dr?7:0|n[Nt],(s=Zn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&en(n,e),s||Fr(i)}function di(n,t,e){return Go(Le(n,t,void 0,e))}function m1(n){return(Tf?Le(n,2,void 0,void 0,Ic):Ic(Le(n,2)))??Z_}function We(n,t){return Le(n,t,void 0,void 0,Wi)??0}function _s(n,t,e){if(e!=null){if(typeof e!="number"||!Hc(e))throw rf("int32");e|=0}Se(n,t,e)}function Ht(n,t,e){Se(n,t,Za(e))}function jn(n,t,e){Ws(n,t,ul(e),"")}function Fc(n,t,e){{Wo(n);let o=n.v,a=0|o[Nt];if(e==null)Ke(o,a,t);else{var i=n=e===Dr?7:0|e[Nt],s=Tr(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=Si(e),i=0,n=Er(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??(Tf?1024:0),s=0;s<e.length;s++){let l=e[s],c=r1(l);Object.is(l,c)||(r&&(e=Si(e),i=0,n=Er(n,a),r=!1),e[s]=c)}n!==i&&(r&&(e=Si(e),n=Er(n,a)),en(e,n)),Ke(o,a,t,e)}}}function qc(n,t,e){Wo(n),Sr(n,t,dn,2,!0).push(r1(e))}function Xf(n,t){if(typeof n=="string")return new yo(Xg(n),t);if(Array.isArray(n))return new yo(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new yo(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new yo(n,!1);if(n.constructor===Xi)return t=Cf(n)||new Uint8Array(0),new yo(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new yo(n,!1);throw Error()}function Io(n,t){let e,i=0,s=0,r=0,o=n.h,a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Cr(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function qf(n){let t=0,e=n.g,i=e+10,s=n.h;for(;e<i;){let r=s[e++];if(t|=r,(128&r)==0)return Cr(n,e),!!(127&t)}throw Error()}function qs(n){let t=n.h,e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Cr(n,e),s}function Ms(n){return qs(n)>>>0}function Uc(n){var t=n.h;let e=n.g;var i=t[e],s=t[e+1];let r=t[e+2];return t=t[e+3],Cr(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function j_(n){return qs(n)}function Cr(n,t){if(n.g=t,t>n.l)throw Error()}function g1(n,t){if(t<0)throw Error();let e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function x1(n,t){if(t==0)return Lr();var e=g1(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):R_?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Lr():new Xi(e,To)}function v1(n,t,e,i){if(Nc.length){let s=Nc.pop();return s.o(i),s.g.init(n,t,e,i),s}return new Q_(n,t,e,i)}function y1(n){n.g.clear(),n.l=-1,n.h=-1,Nc.length<100&&Nc.push(n)}function _1(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=Ms(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Ec(n){switch(n.h){case 0:n.h!=0?Ec(n):qf(n.g);break;case 1:Cr(n=n.g,n.g+8);break;case 2:if(n.h!=2)Ec(n);else{var t=Ms(n.g);Cr(n=n.g,n.g+t)}break;case 5:Cr(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!_1(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Ec(n)}break;default:throw Error()}}function dl(n,t,e){let i=n.g.l;var s=Ms(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function Yf(n){var t=Ms(n.g),e=g1(n=n.g,t);if(n=n.h,l_){var i,s=n;(i=$d)||(i=$d=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(wc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),wc=!0}catch{wc=!1}}throw!wc&&($d=void 0),a}}else{t=(r=e)+t,e=[];let a,l=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?br():(a=n[r++],o<194||(192&a)!=128?(r--,br()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?br():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,br()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?br():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,br()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):br(),e.length>=8192&&(l=I0(l,e),e.length=0)}r=I0(l,e)}return r}function M1(n){let t=Ms(n.g);return x1(n.g,t)}function Yc(n,t,e){var i=Ms(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}function Z0(n){return n?/^\d+$/.test(n)?(Vc(n),new hf(Ie,$e)):null:J_||=new hf(0,0)}function j0(n){return n?/^-?\d+$/.test(n)?(Vc(n),new uf(Ie,$e)):null:K_||=new uf(0,0)}function wo(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function qo(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function $c(n,t){if(t>=0)qo(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function $f(n){var t=Ie;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Do(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function fi(n,t,e){qo(n.g,8*t+e)}function Zf(n,t){return fi(n,t,2),t=n.g.end(),Do(n,t),t.push(n.h),t}function jf(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function Zc(n,t,e){fi(n,t,2),qo(n.g,e.length),Do(n,n.g.end()),Do(n,e)}function kc(n,t,e,i){e!=null&&(t=Zf(n,t),i(e,n),jf(n,t))}function Yi(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}function $i(n,t,e){var i=n.v;Yn&&Yn in i&&(i=i[Yn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}function Qc(n,t){return new Yo(n,t,Qf)}function E1(n,t,e,i,s){kc(n,e,P1(t,i),s)}function Ur(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(f){switch(typeof f){case"boolean":return q_||=[0,void 0,!0];case"number":return f>0?void 0:f===0?Y_||=[0,void 0]:[-f,void 0];case"string":return[0,f];case"object":return f}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,C1??=r,R1??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let f;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Yo?f=r:(f=e3,o--),f?.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){let u=a[l];c?e(s,l,f,c,u):t(s,l,f,u)}}return i[n]=s}function L1(n){return Array.isArray(n)?n[0]instanceof Yo?n:[n3,n]:[n,void 0]}function P1(n,t){return n instanceof kt?n.v:Array.isArray(n)?Ar(n,t):void 0}function tp(n,t,e,i){let s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function ep(n,t,e,i,s){let r=e.g,o,a;n[t]=(l,c,h)=>r(l,c,h,a||=Ur(Kc,tp,ep,i).T,o||=np(i),s)}function np(n){let t=n[df];if(t!=null)return t;let e=Ur(Kc,tp,ep,n);return t=e.ma?(i,s)=>C1(i,s,e):(i,s)=>{for(;_1(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=s3(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Ec(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=x1(a.g,l);o=void 0,a=i,l&&((o=a[Yn]??(a[Yn]=new cf))[r]??(o[r]=[])).push(l)}}return(i=Wc(i))&&(i.da=e.qa[J0]),!0},n[df]=t,n[J0]=i3.bind(n),t}function i3(n,t,e,i){var s=this[Kc];let r=this[df],o=Ar(void 0,s.T),a=Wc(n);if(a){var l=!1,c=s.ba;if(c){if(s=(h,f,u)=>{if(u.length!==0)if(c[f])for(let d of u){h=v1(d);try{l=!0,r(o,h)}finally{y1(h)}}else i?.(n,f,u)},t==null)Dc(a,s);else if(a!=null){let h=a[t];h&&s(a,t,h)}if(l){let h=0|n[Nt];if(2&h&&2048&h&&!e?.Ka)throw Error();let f=zo(h),u=(d,p)=>{if(vs(n,d,f)!=null){if(e?.Qa===1)return;throw Error()}p!=null&&(h=Ke(n,h,d,p,f)),delete a[d]};t==null?jg(o,0|o[Nt],((d,p)=>{u(d,p)})):u(t,vs(o,t,f))}}}}function s3(n){let t=(n=L1(n))[0].g;if(n=n[1]){let e=np(n),i=Ur(Kc,tp,ep,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function th(n,t,e){n[t]=e.h}function eh(n,t,e,i){let s,r,o=e.h;n[t]=(a,l,c)=>o(a,l,c,r||=Ur(Jc,th,eh,i).T,s||=I1(i))}function I1(n){let t=n[Q0];if(!t){let e=Ur(Jc,th,eh,n);t=(i,s)=>D1(i,s,e),n[Q0]=t}return t}function D1(n,t,e){jg(n,0|n[Nt],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=L1(l))[0].h;if(l=l[1]){let h=I1(l),f=Ur(Jc,th,eh,l).T;l=o.ma?R1(f,h):(u,d,p)=>c(u,d,p,f,h)}else l=c;return o[a]=l}})(e,i);r?r(t,s,i):i<500||Eo(of,3)}})),(n=Wc(n))&&Dc(n,((i,s,r)=>{for(Do(t,t.g.end()),i=0;i<r.length;i++)Do(t,Cf(r[i])||new Uint8Array(0))}))}function $o(n,t){if(Array.isArray(t)){var e=0|t[Nt];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){let r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&en(t,n),2&n&&Object.freeze(t),t}}function Ln(n,t,e){return new Yo(n,t,e)}function Zo(n,t,e){return new Yo(n,t,e)}function ln(n,t,e){Ke(n,0|n[Nt],t,e,zo(0|n[Nt]))}function F1(n,t,e){(t=Wi(t))!=null&&(fi(n,e,5),n=n.g,Lf(t),$f(n))}function U1(n,t,e){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(cl(64,i));if(hl(i)){if(s==="string")return n1(i);if(s==="number")return Ff(i)}})(t),t!=null&&(typeof t=="string"&&j0(t),t!=null))switch(fi(n,e,0),typeof t){case"number":n=n.g,Lo(t),wo(n,Ie,$e);break;case"bigint":e=BigInt.asUintN(64,t),e=new uf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),wo(n.g,e.h,e.g);break;default:e=j0(t),wo(n.g,e.h,e.g)}}function N1(n,t,e){(t=Go(t))!=null&&t!=null&&(fi(n,e,0),$c(n.g,t))}function k1(n,t,e){(t=Kg(t))!=null&&(fi(n,e,0),n.g.g.push(t?1:0))}function B1(n,t,e){(t=dn(t))!=null&&Zc(n,e,zg(t))}function O1(n,t,e,i,s){kc(n,e,P1(t,i),s)}function z1(n,t,e){(t=t==null||typeof t=="string"||t instanceof Xi?t:void 0)!=null&&Zc(n,e,Xf(t,!0).buffer)}function G1(n,t,e){return(n.h===5||n.h===2)&&(t=Xo(t,0|t[Nt],e),n.h==2?Yc(n,Uc,t):t.push(Uc(n.g)),!0)}function Zi(n,t){return new ff(n,t)}function Zs(n,t){return(e,i)=>{{let r={ea:!0};i&&Object.assign(r,i),e=v1(e,void 0,void 0,r);try{let o=new n,a=o.v;np(t)(a,e);var s=o}finally{y1(e)}}return s}}function nh(n){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};D1(this.v,t,Ur(Jc,th,eh,n)),Do(t,t.g.end());let e=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}function ng(n){var t;return Jd===void 0&&(Jd=(function(){let e=null;if(!eg)return e;try{let i=s=>s;e=eg.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=Jd)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function d3(n,...t){if(t.length===0)return ng(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return ng(e)}function Pe(n,t){qc(n,3,t)}function de(n,t){qc(n,4,t)}function pi(n,t){Wf(n,1,Bn,t)}function De(n,t){qc(n,10,t)}function ye(n,t){qc(n,15,t)}function xf(n,t){return t=t?t.clone():new sp,n.displayNamesLocale!==void 0?Se(t,1,ul(n.displayNamesLocale)):n.displayNamesLocale===void 0&&Se(t,1),n.maxResults!==void 0?_s(t,2,n.maxResults):"maxResults"in n&&Se(t,2),n.scoreThreshold!==void 0?Ht(t,3,n.scoreThreshold):"scoreThreshold"in n&&Se(t,3),n.categoryAllowlist!==void 0?Fc(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&Se(t,4),n.categoryDenylist!==void 0?Fc(t,5,n.categoryDenylist):"categoryDenylist"in n&&Se(t,5),t}function wx(n){let t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function up(n,t=-1,e=""){return{categories:n.map((i=>({index:di(i,1)??0??-1,score:We(i,2)??0,categoryName:dn(Le(i,3))??""??"",displayName:dn(Le(i,4))??""??""}))),headIndex:t,headName:e}}function O3(n){let t={classifications:ys(n,_3,1).map((e=>up(xe(e,j1,4)?.g()??[],di(e,2)??0,dn(Le(e,3))??"")))};return(function(e){return U_(Tf?Le(e,2,void 0,void 0,Ic):Le(e,2))})(n)!=null&&(t.timestampMs=wx(m1(n))),t}function Sx(n){var t=Sr(n,3,Wi,wr()),e=Sr(n,2,Go,wr()),i=Sr(n,1,dn,wr()),s=Sr(n,9,dn,wr());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:e[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=xe(n,Kd,4)?.l())&&(r.boundingBox={originX:di(t,1,Vs)??0,originY:di(t,2,Vs)??0,width:di(t,3,Vs)??0,height:di(t,4,Vs)??0,angle:0}),xe(n,Kd,4)?.g().length)for(let o of xe(n,Kd,4).g())r.keypoints.push({x:Le(o,1,void 0,Vs,Wi)??0,y:Le(o,2,void 0,Vs,Wi)??0,score:Le(o,4,void 0,Vs,Wi)??0,label:dn(Le(o,3,void 0,Vs))??""});return r}function rh(n){let t=[];for(let e of ys(n,tx,1))t.push({x:We(e,1)??0,y:We(e,2)??0,z:We(e,3)??0,visibility:We(e,4)??0});return t}function tl(n){let t=[];for(let e of ys(n,K1,1))t.push({x:We(e,1)??0,y:We(e,2)??0,z:We(e,3)??0,visibility:We(e,4)??0});return t}function fg(n){return Array.from(n,(t=>t>127?t-256:t))}function pg(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}async function Ax(){if(Sc===void 0)try{await WebAssembly.instantiate(z3),Sc=!0}catch{Sc=!1}return Sc}async function qa(n,t=d3``){let e=await Ax()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${n}_${e}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}function Tx(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function mg(n){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;await self.import(n.toString())}}function Ex(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Ot(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function gg(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=Ex(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function xg(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(let s of i)n.i._free(s);n.i._free(t)}function Gi(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function Hs(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}async function G3(n,t,e,i){return n=await(async(s,r,o,a,l)=>{if(r&&await mg(r),!self.ModuleFactory||o&&(await mg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function ef(n,t){let e=xe(n.baseOptions,Bc,1)||new Bc;typeof t=="string"?(Se(e,2,ul(t)),Se(e,1)):t instanceof Uint8Array&&(Se(e,1,Rf(t,!1)),Se(e,2)),Yt(n.baseOptions,0,1,e)}function vg(n){try{let t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function Et(n,t){n.C=Math.max(n.C,t)}function oh(n,t){n.B=new Bn,jn(n.B,2,"PassThroughCalculator"),Pe(n.B,"free_memory"),de(n.B,"free_memory_unused_out"),De(t,"free_memory"),pi(t,n.B)}function Fo(n,t){Pe(n.B,t),de(n.B,t+"_unused_out")}function ah(n){n.g.addBoolToStream(!0,"free_memory",n.C)}function Rn(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}function yg(n,t,e){let i=n.g;if(e=Rn(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function _g(n,t){let e=n.g,i=Rn(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);let s=Rn(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);let r=Rn(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new yf(e,i,s,r)}function dp(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function ml(n,t,e,i){return dp(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=_g(n,!0)),e=n.u):(n.A||(n.A=_g(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function $s(n,t,e){return dp(n,t),n=Rn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function lh(n,t,e){dp(n,t),n.B||(n.B=Rn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function fp(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}function gs(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function _f(n){var t=gs(n,1);if(!t){if(t=gs(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);let i=Uo(n);var e=pp(n);if(lh(e,i,Cx(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function Cx(n){let t=gs(n,2);if(!t){let e=Uo(n);t=Lx(n);let i=_f(n),s=Rx(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Mf(n)}return t}function Uo(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Rn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function Rx(n){if(n=Uo(n),!Ac)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Ac=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ac=n.R16F}return Ac}function pp(n){return n.l||(n.l=new jo),n.l}function Lx(n){let t=Uo(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=gs(n,2);return e||(e=$s(pp(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Mf(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function nf(n){return{...W3,fillColor:(n=n||{}).color,...n}}function ms(n,t){return n instanceof Function?n(t):n}function bg(n,t,e){return Math.max(Math.min(t,e),Math.min(Math.max(t,e),n))}function Ya(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function ol(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function wg(n,t,e){if(t.R())e(t.N());else{let i=t.ka()?t.ia():t.ja();n.m=n.m??new jo;let s=ol(n);e((n=new Je([i],t.m,!1,s.canvas,n.m,t.width,t.height)).N()),n.close()}}function Sg(n,t,e,i){let s=(function(a){return a.g||(a.g=new V3),a.g})(n),r=ol(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e;ml(s,r,!0,(()=>{(function(l,c,h,f){let u=l.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.I&&(function(d,p){if(d!==p)return!1;d=d.entries(),p=p.entries();for(let[g,m]of d){d=g;let x=m;var v=p.next();if(v.done)return!1;let[_,M]=v.value;if(v=M,d!==_||x[0]!==v[0]||x[1]!==v[1]||x[2]!==v[2]||x[3]!==v[3])return!1}return!!p.next().done})(l.I,f))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j);else{l.I=f;let d=Array(1024).fill(0);f.forEach(((p,v)=>{if(p.length!==4)throw Error(`Color at index ${v} is not a four-channel value.`);d[4*v]=p[0],d[4*v+1]=p[1],d[4*v+2]=p[2],d[4*v+3]=p[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(d))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function Ag(n,t,e,i){let s=ol(n),r=(function(l){return l.h||(l.h=new H3),l.h})(n),o=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;ml(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.C),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}function Hi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof ImageData));case 1:return n.g.find((e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Px(n){var t=Hi(n,0);if(!t){t=No(n);let e=ch(n),i=new Uint8Array(n.width*n.height*4);lh(e,t,Rc(n)),t.readPixels(0,0,n.width,n.height,t.RGBA,t.UNSIGNED_BYTE,i),fp(e),t=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(t)}return t}function Rc(n){let t=Hi(n,2);if(!t){let e=No(n);t=Lc(n);let i=Hi(n,1)||Px(n);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),ja(n)}return t}function No(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=Rn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function ch(n){return n.l||(n.l=new jo),n.l}function Lc(n){let t=No(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Hi(n,2);return e||(e=$s(ch(n),t),n.g.push(e),n.m=!0),t.bindTexture(t.TEXTURE_2D,e),e}function ja(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function Tg(n){let t=No(n);return ml(ch(n),t,!0,(()=>(function(e,i){let s=e.canvas;if(s.width===e.width&&s.height===e.height)return i();let r=s.width,o=s.height;return s.width=e.width,s.height=e.height,e=i(),s.width=r,s.height=o,e})(n,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}function Ai(...n){return n.map((([t,e])=>({start:t,end:e})))}async function me(n,t,e){return(async function(i,s,r,o){return G3(i,s,r,o)})(n,e.canvas??(Tx()?void 0:document.createElement("canvas")),t,e)}function Ix(n,t,e,i){if(n.U){let r=new ex;if(e?.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ht(r,1,(s.left+s.right)/2),Ht(r,2,(s.top+s.bottom)/2),Ht(r,4,s.right-s.left),Ht(r,3,s.bottom-s.top)}else Ht(r,1,.5),Ht(r,2,.5),Ht(r,4,1),Ht(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ht(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){let[o,a]=Ex(t);e=We(r,3)*a/o,s=We(r,4)*o/a,Ht(r,4,e),Ht(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function Ei(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Ix(n,t,e,n.C+1)}function ji(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Ix(n,t,e,i)}function ko(n,t,e,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new Je([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}function Rg(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function Lg(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function Pg(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function Ig(n,t=!0){let e=[];for(let s of n){var i=ih(s);n=[];for(let r of i.g())i=t&&di(r,1)!=null?di(r,1)??0:-1,n.push({score:We(r,2)??0,index:i,categoryName:dn(Le(r,3))??""??"",displayName:dn(Le(r,4))??""??""});e.push(n)}return e}function Dg(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}function Fg(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Ug(n){try{if(!n.D)return n.h;n.D(n.h)}finally{ah(n)}}function Tc(n,t){n=pl(n),t.push(rh(n))}function q3(n){let t=(function(e){return ys(e,Bn,1)})(n.ca()).filter((e=>(dn(Le(e,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(xe(t[0],Kn,7)?.j()?.g()??new Map).forEach(((e,i)=>{n.u[Number(i)]=dn(Le(e,1))??""}))}function Ng(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function kg(n){try{let t=new bf(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{ah(n)}}function Bg(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function Og(n){try{let t=new Sf(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{ah(n)}}var Ao,wc,$d,l_,c_,h_,sf,u_,D0,Af,Tf,U0,Vg,$a,f_,Wg,N0,p_,To,Xi,g_,x_,Oo,v_,k0,Xa,Yn,y_,__,of,M_,Co,B0,$g,Zg,Nt,Dr,O0,Ro,Pr,Pc,b_,Qg,w_,z0,S_,Gc,af,A_,T_,E_,C_,R_,L_,Ie,$e,cl,I_,Ir,Hc,Po,D_,F_,k_,B_,Qa,O_,xs,V_,cf,H_,q_,Y_,Z_,Vs,yo,$0,Q_,Nc,hf,J_,uf,K_,Qf,b1,Jf,Kf,w1,S1,t3,jc,A1,T1,kt,Yo,e3,n3,Jc,Kc,df,Q0,J0,C1,R1,r3,o3,Ze,a3,ip,l3,Ys,Qd,c3,an,fl,bo,Xe,Rr,yn,Xs,Te,on,He,V1,h3,u3,Qn,ff,K0,tg,Jd,eg,H1,f3,W1,X1,q1,ig,Y1,$1,Kn,tn,sg,Bn,Ka,rg,og,ti,Z1,p3,m3,j1,Q1,ih,g3,x3,Kd,J1,K1,So,tx,pl,v3,y3,ex,_3,M3,ag,b3,w3,nx,S3,sp,ix,lg,A3,cg,Cc,Bc,Be,sx,je,sh,rp,T3,E3,rx,ox,pf,C3,_o,ax,R3,lx,op,ap,cx,hg,hx,lp,ux,L3,P3,I3,dx,fx,px,cp,mf,mx,D3,gx,F3,xx,ug,vx,U3,hp,yx,tf,dg,N3,_x,gf,Mx,k3,bx,B3,Sc,z3,Mo,vf,yf,jo,V3,H3,Ac,Je,Mg,W3,Nn,un,Eg,X3,Cg,Ti,Jn,ci,mp,gp,xp,Dx,vp,yp,Fx,_p,Ux,Nx,ke,Mp,Wn,Cn,kx,Re,hi,Xn,bf,kn,wf,Vi,ui,Sf,qn,Bx=T0(()=>{Ao=typeof self<"u"?self:{};l_=typeof TextDecoder<"u",h_=typeof TextEncoder<"u";u_=el(610401301,!1),D0=el(748402147,!0),Af=el(824648567,!0),Tf=el(824656860,el(1,!0));U0=Ao.navigator;sf=U0&&U0.userAgentData||null,Oc[" "]=function(){};Vg={},$a=null;f_=typeof Uint8Array<"u",Wg=!(!(u_&&sf&&sf.brands.length>0)&&(F0().indexOf("Trident")!=-1||F0().indexOf("MSIE")!=-1))&&typeof btoa=="function",N0=/[-_.]/g,p_={"-":"+",_:"/",".":"="};To={};Xi=class{h(){return new Uint8Array(Cf(this)||0)}constructor(n,t){if(qg(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};Oo=typeof Symbol=="function"&&typeof Symbol()=="symbol";v_=qi("jas",void 0,!0),k0=qi(void 0,"0di"),Xa=qi(void 0,"1oa"),Yn=qi(void 0,Symbol()),y_=qi(void 0,"0ub"),__=qi(void 0,"0ubs"),of=qi(void 0,"0ubsb"),M_=qi(void 0,"0actk"),Co=qi("m_m","Pa",!0),B0=qi(),$g={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Zg=Object.defineProperties,Nt=Oo?v_:"Ga",O0=[];en(O0,7),Dr=Object.freeze(O0);Ro={};Pr={};Pc=class{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},b_=Object.freeze({});Qg={};w_=zc((n=>typeof n=="number")),z0=zc((n=>typeof n=="string")),S_=zc((n=>typeof n=="boolean")),Gc=typeof Ao.BigInt=="function"&&typeof Ao.BigInt(0)=="bigint";af=zc((n=>Gc?n>=T_&&n<=C_:n[0]==="-"?G0(n,A_):G0(n,E_))),A_=Number.MIN_SAFE_INTEGER.toString(),T_=Gc?BigInt(Number.MIN_SAFE_INTEGER):void 0,E_=Number.MAX_SAFE_INTEGER.toString(),C_=Gc?BigInt(Number.MAX_SAFE_INTEGER):void 0;R_=typeof Uint8Array.prototype.slice=="function",Ie=0,$e=0;cl=typeof BigInt=="function"?BigInt.asIntN:void 0,I_=typeof BigInt=="function"?BigInt.asUintN:void 0,Ir=Number.isSafeInteger,Hc=Number.isFinite,Po=Math.trunc,D_=$n(0);F_=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;k_={},B_=(function(){try{return Oc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Qa=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}},O_=B_?(Object.setPrototypeOf(Qa.prototype,Map.prototype),Object.defineProperties(Qa.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Qa):class extends Map{constructor(){super()}};xs=class extends O_{constructor(n,t,e=W0,i=W0){super(),this.J=0|n[Nt],this.K=t,this.S=e,this.fa=this.K?z_:i;for(let s=0;s<n.length;s++){let r=n[s],o=e(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return nl(Array.from(super.entries(),n))}clear(){Zd(this),super.clear()}delete(n){return Zd(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new Pc(n,G_,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new Pc(n,xs.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return Zd(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){let t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);let t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};xs.prototype.toJSON=void 0;cf=class{},H_={Ka:!0};Z_=$n(0),Vs={};yo=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};$0=[];Q_=class{constructor(n,t,e,i){if($0.length){let s=$0.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Xf(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},Nc=[];hf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};uf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};Qf=Yi(),b1=Yi(),Jf=Yi(),Kf=Yi(),w1=Yi(),S1=Yi(),t3=Yi(),jc=Yi(),A1=Yi(),T1=Yi();kt=class{constructor(n,t){this.v=a1(n,t,void 0,2048)}toJSON(){return o1(this)}j(){var n=U3,t=this.v,e=n.g,i=Yn;if(Oo&&i&&t[i]?.[e]!=null&&Eo(y_,3),t=n.g,B0&&Yn&&B0===void 0&&(i=(e=this.v)[Yn])&&(i=i.da))try{i(e,t,H_)}catch(s){Gg(s)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){let n=this.v,t=0|n[Nt];return Bf(this,n,t)?Nf(this,n,!0):new this.constructor(Vo(n,t,!1))}};kt.prototype[Co]=Ro,kt.prototype.toString=function(){return this.v.toString()};Yo=class{constructor(n,t,e){this.g=n,this.h=t,n=Qf,this.l=!!n&&e===n||!1}};e3=Qc((function(n,t,e,i,s){return n.h===2&&(dl(n,Hf(t,i,e),s),!0)}),E1),n3=Qc((function(n,t,e,i,s){return n.h===2&&(dl(n,Hf(t,i,e),s),!0)}),E1),Jc=Symbol(),Kc=Symbol(),df=Symbol(),Q0=Symbol(),J0=Symbol();r3=$n(0);o3=Qc((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=Si(n=dl(n,Ar([void 0,void 0],i),s)),s=zo(i=0|t[Nt]),2&i)throw Error();let r=vs(t,e,s);if(r instanceof xs)(2&r.J)!=0?(r=r.V(),r.push(n),Ke(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Nt];8192&o||en(r,o|=8192),2&o&&(r=h1(r),Ke(t,i,e,r,s)),r.push(n)}else Ke(t,i,e,nl([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof xs)t.forEach(((r,o)=>{kc(n,e,Ar([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&kc(n,e,Ar(o,i),s)}nl(t)}}));Ze=Ln((function(n,t,e){return n.h===5&&(ln(t,e,Uc(n.g)),!0)}),F1,jc),a3=Zo(G1,(function(n,t,e){if((t=$o(Wi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(fi(i,s,5),i=i.g,Lf(r),$f(i))}}),jc),ip=Zo(G1,(function(n,t,e){if((t=$o(Wi,t))!=null&&t.length){fi(n,e,2),qo(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Lf(t[i]),$f(e)}}),jc),l3=Ln((function(n,t,e){return n.h===5&&(ln(t,e,(n=Uc(n.g))===0?void 0:n),!0)}),F1,jc),Ys=Ln((function(n,t,e){return Af?(n.h!==0?n=!1:(ln(t,e,Io(n.g,Jg)),n=!0),n):n.h===0&&(ln(t,e,Io(n.g,Pf)),!0)}),U1,S1),Qd=Ln((function(n,t,e){return Af?(n.h!==0?t=!1:(ln(t,e,(n=Io(n.g,Jg))===r3?void 0:n),t=!0),t):n.h===0&&(ln(t,e,(n=Io(n.g,Pf))===0?void 0:n),!0)}),U1,S1),c3=Ln((function(n,t,e){return Af?(n.h!==0?n=!1:(ln(t,e,Io(n.g,P_)),n=!0),n):n.h===0&&(ln(t,e,Io(n.g,lf)),!0)}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(I_(64,i));if(hl(i)){if(s==="string")return s=Po(Number(i)),Ir(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Vc(i),i=il(Ie,$e))),i;if(s==="number")return(i=Po(i))>=0&&Ir(i)||(Lo(i),i=lf(Ie,$e)),i}})(t),t!=null&&(typeof t=="string"&&Z0(t),t!=null))switch(fi(n,e,0),typeof t){case"number":n=n.g,Lo(t),wo(n,Ie,$e);break;case"bigint":e=BigInt.asUintN(64,t),e=new hf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),wo(n.g,e.h,e.g);break;default:e=Z0(t),wo(n.g,e.h,e.g)}}),t3),an=Ln((function(n,t,e){return n.h===0&&(ln(t,e,qs(n.g)),!0)}),N1,Kf),fl=Zo((function(n,t,e){return(n.h===0||n.h===2)&&(t=Xo(t,0|t[Nt],e),n.h==2?Yc(n,qs,t):t.push(qs(n.g)),!0)}),(function(n,t,e){if((t=$o(Go,t))!=null&&t.length){e=Zf(n,e);for(let i=0;i<t.length;i++)$c(n.g,t[i]);jf(n,e)}}),Kf),bo=Ln((function(n,t,e){return n.h===0&&(ln(t,e,(n=qs(n.g))===0?void 0:n),!0)}),N1,Kf),Xe=Ln((function(n,t,e){return n.h===0&&(ln(t,e,qf(n.g)),!0)}),k1,b1),Rr=Ln((function(n,t,e){return n.h===0&&(ln(t,e,(n=qf(n.g))===!1?void 0:n),!0)}),k1,b1),yn=Zo((function(n,t,e){return n.h===2&&(n=Yf(n),Xo(t,0|t[Nt],e).push(n),!0)}),(function(n,t,e){if((t=$o(dn,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&Zc(i,s,zg(r))}}),Jf),Xs=Ln((function(n,t,e){return n.h===2&&(ln(t,e,(n=Yf(n))===""?void 0:n),!0)}),B1,Jf),Te=Ln((function(n,t,e){return n.h===2&&(ln(t,e,Yf(n)),!0)}),B1,Jf),on=(function(n,t,e=Qf){return new Yo(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Ar(void 0,i),Xo(t,0|t[Nt],e).push(i),dl(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)O1(n,t[r],e,i,s);1&(n=0|t[Nt])||en(t,1|n)}})),He=Qc((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Nt];return u1(t,o,r,e,zo(o)),dl(n,t=Hf(t,i,e),s),!0}),O1),V1=Ln((function(n,t,e){return n.h===2&&(ln(t,e,M1(n)),!0)}),z1,A1),h3=Zo((function(n,t,e){return(n.h===0||n.h===2)&&(t=Xo(t,0|t[Nt],e),n.h==2?Yc(n,Ms,t):t.push(Ms(n.g)),!0)}),(function(n,t,e){if((t=$o(t1,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(fi(i,s,0),qo(i.g,r))}}),w1),u3=Ln((function(n,t,e){return n.h===0&&(ln(t,e,(n=Ms(n.g))===0?void 0:n),!0)}),(function(n,t,e){(t=t1(t))!=null&&t!=null&&(fi(n,e,0),qo(n.g,t))}),w1),Qn=Ln((function(n,t,e){return n.h===0&&(ln(t,e,qs(n.g)),!0)}),(function(n,t,e){(t=Go(t))!=null&&(t=parseInt(t,10),fi(n,e,0),$c(n.g,t))}),T1),ff=class{constructor(t,e){var i=Kn;this.g=t,this.h=e,this.m=xe,this.j=Yt,this.defaultValue=void 0,this.l=i.Oa!=null?Qg:void 0}register(){Oc(this)}};K0=class extends kt{constructor(n){super(n)}},tg=[0,Xs,Ln((function(n,t,e){return n.h===2&&(ln(t,e,(n=M1(n))===Lr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof kt){let i=t.Ra;return void(i?(t=i(t),t!=null&&Zc(n,e,Xf(t,!0).buffer)):Eo(of,3))}if(Array.isArray(t))return void Eo(of,3)}z1(n,t,e)}),A1)],eg=globalThis.trustedTypes;H1=[0,an,Qn,Xe,-1,fl,Qn,-1,Xe],f3=class extends kt{constructor(n){super(n)}},W1=[0,Xe,Te,Xe,Qn,-1,Zo((function(n,t,e){return(n.h===0||n.h===2)&&(t=Xo(t,0|t[Nt],e),n.h==2?Yc(n,j_,t):t.push(qs(n.g)),!0)}),(function(n,t,e){if((t=$o(Go,t))!=null&&t.length){e=Zf(n,e);for(let i=0;i<t.length;i++)$c(n.g,t[i]);jf(n,e)}}),T1),Te,-1,[0,Xe,-1],Qn,Xe,-1],X1=[0,3,Xe,-1,2,[0,an],[0,Qn,Xe],[0,Te,-1],[0]],q1=[0,Te,-2],ig=class extends kt{constructor(n){super(n)}},Y1=[0],$1=[0,an,Xe,1,Xe,-4],Kn=class extends kt{constructor(n){super(n,2)}},tn={};tn[336783863]=[0,Te,Xe,-1,an,[0,[1,2,3,4,5,6,7,8,9],He,Y1,He,W1,He,q1,He,$1,He,H1,He,[0,Te,-2],He,[0,Te,Qn],He,X1,He,[0,Qn,-1,Xe]],[0,Te],Xe,[0,[1,3],[2,4],He,[0,fl],-1,He,[0,yn],-1,on,[0,Te,-1]],Te];sg=[0,Qd,-1,Rr,-3,Qd,fl,Xs,bo,Qd,-1,Rr,bo,Rr,-2,Xs];Bn=class extends kt{constructor(n){super(n,500)}o(n){return Yt(this,0,7,n)}},Ka=[-1,{}],rg=[0,Te,1,Ka],og=[0,Te,yn,Ka];ti=class extends kt{constructor(n){super(n,500)}o(n){return Yt(this,0,1001,n)}},Z1=[-500,on,[-500,Xs,-1,yn,-3,[-2,tn,Xe],on,tg,bo,-1,rg,og,on,[0,Xs,Rr],Xs,sg,bo,yn,987,yn],4,on,[-500,Te,-1,[-1,{}],998,Te],on,[-500,Te,yn,-1,[-2,{},Xe],997,yn,-1],bo,on,[-500,Te,yn,Ka,998,yn],yn,bo,rg,og,on,[0,Xs,-1,Ka],yn,-2,sg,Xs,-1,Rr,[0,Rr,u3],978,Ka,on,tg];ti.prototype.g=nh(Z1);p3=Zs(ti,Z1),m3=class extends kt{constructor(n){super(n)}},j1=class extends kt{constructor(n){super(n)}g(){return ys(this,m3,1)}},Q1=[0,on,[0,an,Ze,Te,-1]],ih=Zs(j1,Q1),g3=class extends kt{constructor(n){super(n)}},x3=class extends kt{constructor(n){super(n)}},Kd=class extends kt{constructor(n){super(n)}l(){return xe(this,g3,2)}g(){return ys(this,x3,5)}},J1=Zs(class extends kt{constructor(n){super(n)}},[0,yn,fl,ip,[0,Qn,[0,an,-3],[0,Ze,-3],[0,an,-1,[0,on,[0,an,-2]]],on,[0,Ze,-1,Te,Ze]],Te,-1,Ys,on,[0,an,Ze],yn,Ys]),K1=class extends kt{constructor(n){super(n)}},So=Zs(class extends kt{constructor(n){super(n)}},[0,on,[0,Ze,-4]]),tx=class extends kt{constructor(n){super(n)}},pl=Zs(class extends kt{constructor(n){super(n)}},[0,on,[0,Ze,-4]]),v3=class extends kt{constructor(n){super(n)}},y3=[0,an,-1,ip,Qn],ex=class extends kt{constructor(n){super(n)}};ex.prototype.g=nh([0,Ze,-4,Ys]);_3=class extends kt{constructor(n){super(n)}},M3=Zs(class extends kt{constructor(n){super(n)}},[0,on,[0,1,an,Te,Q1],Ys]),ag=class extends kt{constructor(n){super(n)}},b3=class extends kt{constructor(n){super(n)}na(){let n=Le(this,1,void 0,void 0,c1);return n??Lr()}},w3=class extends kt{constructor(n){super(n)}},nx=[1,2],S3=Zs(class extends kt{constructor(n){super(n)}},[0,on,[0,nx,He,[0,ip],He,[0,V1],an,Te],Ys]),sp=class extends kt{constructor(n){super(n)}},ix=[0,Te,an,Ze,yn,-1],lg=class extends kt{constructor(n){super(n)}},A3=[0,Xe,-1],cg=class extends kt{constructor(n){super(n)}},Cc=[1,2,3,4,5,6],Bc=class extends kt{constructor(n){super(n)}g(){return Le(this,1,void 0,void 0,c1)!=null}l(){return dn(Le(this,2))!=null}},Be=class extends kt{constructor(n){super(n)}g(){return Kg(Le(this,2))??!1}},sx=[0,V1,Te,[0,an,Ys,-1],[0,c3,Ys]],je=[0,sx,Xe,[0,Cc,He,$1,He,W1,He,H1,He,Y1,He,q1,He,X1],Qn],sh=class extends kt{constructor(n){super(n)}},rp=[0,je,Ze,-1,an],T3=Zi(502141897,sh);tn[502141897]=rp;E3=Zs(class extends kt{constructor(n){super(n)}},[0,[0,Qn,-1,a3,h3],y3]),rx=class extends kt{constructor(n){super(n)}},ox=class extends kt{constructor(n){super(n)}},pf=[0,je,Ze,[0,je],Xe],C3=Zi(508968150,ox);tn[508968150]=[0,je,rp,pf,Ze,[0,[0,sx]]],tn[508968149]=pf;_o=class extends kt{constructor(n){super(n)}l(){return xe(this,sp,2)}g(){Se(this,2)}},ax=[0,je,ix];tn[478825465]=ax;R3=class extends kt{constructor(n){super(n)}},lx=class extends kt{constructor(n){super(n)}},op=class extends kt{constructor(n){super(n)}},ap=class extends kt{constructor(n){super(n)}},cx=class extends kt{constructor(n){super(n)}},hg=[0,je,[0,je],ax,-1],hx=[0,je,Ze,an],lp=[0,je,Ze],ux=[0,je,hx,lp,Ze],L3=Zi(479097054,cx);tn[479097054]=[0,je,ux,hg],tn[463370452]=hg,tn[464864288]=hx;P3=Zi(462713202,ap);tn[462713202]=ux,tn[474472470]=lp;I3=class extends kt{constructor(n){super(n)}},dx=class extends kt{constructor(n){super(n)}},fx=class extends kt{constructor(n){super(n)}},px=class extends kt{constructor(n){super(n)}},cp=[0,je,Ze,-1,an],mf=[0,je,Ze,Xe];px.prototype.g=nh([0,je,lp,[0,je],rp,pf,cp,mf]);mx=class extends kt{constructor(n){super(n)}},D3=Zi(456383383,mx);tn[456383383]=[0,je,ix];gx=class extends kt{constructor(n){super(n)}},F3=Zi(476348187,gx);tn[476348187]=[0,je,A3];xx=class extends kt{constructor(n){super(n)}},ug=class extends kt{constructor(n){super(n)}},vx=[0,Qn,-1],U3=Zi(458105876,class extends kt{constructor(n){super(n)}g(){let n;var t=this.v;let e=0|t[Nt];return n=Zn(this,e),t=(function(i,s,r,o){var a=ug;!o&&Ho(i)&&(r=0|(s=i.v)[Nt]);var l=vs(s,2);if(i=!1,l==null){if(o)return X0();l=[]}else if(l.constructor===xs){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Nt])):l=[];if(o){if(!l.length)return X0();i||(i=!0,ll(l))}else i&&(i=!1,nl(l),l=h1(l));return!i&&32&r&&al(l,32),r=Ke(s,r,2,o=new xs(l,a,N_,void 0)),i||Fr(s,r),o})(this,t,e,n),!n&&ug&&(t.ra=!0),t}});tn[458105876]=[0,vx,o3,[!0,Ys,[0,Te,-1,yn]],[0,fl,Xe,Qn]];hp=class extends kt{constructor(n){super(n)}},yx=Zi(458105758,hp);tn[458105758]=[0,je,Te,vx];tf=class extends kt{constructor(n){super(n)}},dg=[0,l3,-1,Rr],N3=class extends kt{constructor(n){super(n)}},_x=class extends kt{constructor(n){super(n)}},gf=[1,2];_x.prototype.g=nh([0,gf,He,dg,He,[0,on,dg]]);Mx=class extends kt{constructor(n){super(n)}},k3=Zi(443442058,Mx);tn[443442058]=[0,je,Te,an,Ze,yn,-1,Xe,Ze],tn[514774813]=cp;bx=class extends kt{constructor(n){super(n)}},B3=Zi(516587230,bx);tn[516587230]=[0,je,cp,mf,Ze],tn[518928384]=mf;z3=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);Mo=class{};Mo.forVisionTasks=function(n){return qa("vision",n)},Mo.forTextTasks=function(n){return qa("text",n)},Mo.forGenAiExperimentalTasks=function(n){return qa("genai_experimental",n)},Mo.forGenAiTasks=function(n){return qa("genai",n)},Mo.forAudioTasks=function(n){return qa("audio",n)},Mo.isSimdSupported=function(){return Ax()};vf=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){let e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(xe(this.baseOptions,Bc,1)?.g()||xe(this.baseOptions,Bc,1)?.l()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=xe(i.baseOptions,cg,3);if(!r){var o=r=new cg,a=new ig;Ja(o,4,Cc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new f3,Ja(s,2,Cc,o)):(s=r,o=new ig,Ja(s,4,Cc,o))),Yt(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),ef(this,"/model.dat"),this.m(),this.L()}));if(e.modelAssetBuffer instanceof Uint8Array)ef(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(e.modelAssetBuffer).then((i=>{ef(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=p3(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,vg(this)}finishProcessing(){this.g.finishProcessing(),vg(this)}close(){this.B=void 0,this.g.closeGraph()}};vf.prototype.close=vf.prototype.close;yf=class{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};jo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=Rn(n.createProgram(),"Failed to create WebGL program"),this.X=yg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=yg(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},V3=class extends jo{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.C=$s(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=$s(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.P=Rn(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=Rn(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=Rn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.M,0),n.uniform1i(this.P,1),n.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},H3=class extends jo{H(){return`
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
 `}D(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=$s(this,n),n.activeTexture(n.TEXTURE2),this.C=$s(this,n)}m(){super.m();let n=this.g;this.M=Rn(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=Rn(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Rn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.I,0),n.uniform1i(this.M,1),n.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};Je=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Mg===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!gs(this,0)}ka(){return!!gs(this,1)}R(){return!!gs(this,2)}ja(){return(t=gs(n=this,0))||(t=_f(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return _f(this)}N(){return Cx(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Uo(this),s=pp(this);i.activeTexture(i.TEXTURE1),e=$s(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);let r=Rx(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),lh(s,i,e),ml(s,i,!1,(()=>{Lx(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Mf(this)})),fp(s),Mf(this)}}n.push(e)}return new Je(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Uo(this).deleteTexture(gs(this,2)),Mg=-1}};Je.prototype.close=Je.prototype.close,Je.prototype.clone=Je.prototype.clone,Je.prototype.getAsWebGLTexture=Je.prototype.N,Je.prototype.getAsFloat32Array=Je.prototype.ia,Je.prototype.getAsUint8Array=Je.prototype.ja,Je.prototype.hasWebGLTexture=Je.prototype.R,Je.prototype.hasFloat32Array=Je.prototype.ka,Je.prototype.hasUint8Array=Je.prototype.Fa;Mg=250,W3={color:"white",lineWidth:4,radius:6};Nn=class{constructor(n,t){typeof CanvasRenderingContext2D<"u"&&n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=t):this.j=n}ya(n,t){if(n){var e=Ya(this);t=nf(t),e.save();var i=e.canvas,s=0;for(let r of n)e.fillStyle=ms(t.fillColor,{index:s,from:r}),e.strokeStyle=ms(t.color,{index:s,from:r}),e.lineWidth=ms(t.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,ms(t.radius,{index:s,from:r}),0,2*Math.PI),e.fill(n),e.stroke(n),++s;e.restore()}}xa(n,t,e){if(n&&t){var i=Ya(this);e=nf(e),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=n[o.start];let a=n[o.end];t&&a&&(i.strokeStyle=ms(e.color,{index:r,from:t,to:a}),i.lineWidth=ms(e.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(n,t){let e=Ya(this);t=nf(t),e.save(),e.beginPath(),e.lineWidth=ms(t.lineWidth,{}),e.strokeStyle=ms(t.color,{}),e.fillStyle=ms(t.fillColor,{}),e.moveTo(n.originX,n.originY),e.lineTo(n.originX+n.width,n.originY),e.lineTo(n.originX+n.width,n.originY+n.height),e.lineTo(n.originX,n.originY+n.height),e.lineTo(n.originX,n.originY),e.stroke(),e.fill(),e.restore()}va(n,t,e=[0,0,0,255]){this.l?(function(i,s,r,o){let a=ol(i);wg(i,s,(l=>{Sg(i,l,r,o),(l=Ya(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,e,t):Sg(this,n.N(),e,t)}wa(n,t,e){this.l?(function(i,s,r,o){let a=ol(i);wg(i,s,(l=>{Ag(i,l,r,o),(l=Ya(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,t,e):Ag(this,n.N(),t,e)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};Nn.prototype.close=Nn.prototype.close,Nn.prototype.drawConfidenceMask=Nn.prototype.wa,Nn.prototype.drawCategoryMask=Nn.prototype.va,Nn.prototype.drawBoundingBox=Nn.prototype.ua,Nn.prototype.drawConnectors=Nn.prototype.xa,Nn.prototype.drawLandmarks=Nn.prototype.ya,Nn.lerp=function(n,t,e,i,s){return bg(i*(1-(n-t)/(e-t))+s*(1-(e-n)/(e-t)),i,s)},Nn.clamp=bg;un=class{constructor(n,t,e,i,s,r,o){this.g=n,this.j=t,this.m=e,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--Eg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Hi(this,0)}la(){return!!Hi(this,1)}R(){return!!Hi(this,2)}Ca(){return Px(this)}Ba(){var n=Hi(this,1);return n||(Rc(this),Lc(this),n=Tg(this),ja(this),this.g.push(n),this.j=!0),n}N(){return Rc(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=No(this),s=ch(this);i.activeTexture(i.TEXTURE1),e=$s(s,i),i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),lh(s,i,e),ml(s,i,!1,(()=>{Lc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ja(this)})),fp(s),ja(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Rc(this),Lc(this),e=Tg(this),ja(this)}n.push(e)}return new un(n,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Hi(this,1).close(),this.m&&No(this).deleteTexture(Hi(this,2)),Eg=-1}};un.prototype.close=un.prototype.close,un.prototype.clone=un.prototype.clone,un.prototype.getAsWebGLTexture=un.prototype.N,un.prototype.getAsImageBitmap=un.prototype.Ba,un.prototype.getAsImageData=un.prototype.Ca,un.prototype.hasWebGLTexture=un.prototype.R,un.prototype.hasImageBitmap=un.prototype.la,un.prototype.hasImageData=un.prototype.Ea;Eg=250;X3=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((Cg=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Tx()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){let e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ot(this,i||"input_audio",(r=>{Ot(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Gi(this,"__graph_config__",(t=>{n(t)})),Ot(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Ot(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Ot(this,t,(i=>{let[s,r]=gg(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Ot(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Ot(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Ot(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Ot(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Ot(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Ot(this,t,(i=>{Ot(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Ot(this,t,(i=>{xg(this,Object.keys(n),(s=>{xg(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Ot(this,e,(s=>{Ot(this,t,(r=>{let o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Ot(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Ot(this,t,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)Ot(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Ot(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Ot(this,t,(e=>{Ot(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Ot(this,e,(i=>{Ot(this,t,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Ot(this,t,(e=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)Ot(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){Gi(this,n,t),Ot(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){Hs(this,n,t),Ot(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){Gi(this,n,t),Ot(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){Hs(this,n,t),Ot(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){Gi(this,n,t),Ot(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){Hs(this,n,t),Ot(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){Gi(this,n,t),Ot(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){Hs(this,n,t),Ot(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){Gi(this,n,t),Ot(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){Hs(this,n,t),Ot(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){Gi(this,n,t),Ot(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){Hs(this,n,t),Ot(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){Gi(this,n,t),Ot(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){Hs(this,n,t),Ot(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Gi(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Ot(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Cg{get ga(){return this.i}pa(n,t,e){Ot(this,t,(i=>{let[s,r]=gg(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){Gi(this,n,t),Ot(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){Hs(this,n,t),Ot(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}})),Ti=class extends X3{};Jn=class extends vf{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new jo}l(n,t=!0){if("runningMode"in n&&Se(this.baseOptions,2,sl(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Jn.prototype.close=Jn.prototype.close;ci=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Yt(n=this.h=new sh,0,1,t=new Be),Ht(this.h,2,.5),Ht(this.h,3,.3)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Ht(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Ht(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},Ei(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},ji(this,n,e,t),this.j}m(){var n=new ti;De(n,"image_in"),De(n,"norm_rect_in"),ye(n,"detections");let t=new Kn;$i(t,T3,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Pe(e,"IMAGE:image_in"),Pe(e,"NORM_RECT:norm_rect_in"),de(e,"DETECTIONS:detections"),e.o(t),pi(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=J1(r),this.j.detections.push(Sx(i));Et(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ci.prototype.detectForVideo=ci.prototype.G,ci.prototype.detect=ci.prototype.F,ci.prototype.setOptions=ci.prototype.o,ci.createFromModelPath=async function(n,t){return me(ci,n,{baseOptions:{modelAssetPath:t}})},ci.createFromModelBuffer=function(n,t){return me(ci,n,{baseOptions:{modelAssetBuffer:t}})},ci.createFromOptions=function(n,t){return me(ci,n,t)};mp=Ai([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),gp=Ai([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),xp=Ai([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Dx=Ai([474,475],[475,476],[476,477],[477,474]),vp=Ai([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),yp=Ai([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Fx=Ai([469,470],[470,471],[471,472],[472,469]),_p=Ai([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Ux=[...mp,...gp,...xp,...vp,...yp,..._p],Nx=Ai([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);ke=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Yt(n=this.h=new ox,0,1,t=new Be),this.A=new rx,Yt(this.h,0,3,this.A),this.u=new sh,Yt(this.h,0,2,this.u),_s(this.u,4,1),Ht(this.u,2,.5),Ht(this.A,2,.5),Ht(this.h,4,.5)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return"numFaces"in n&&_s(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Ht(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Ht(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Ht(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return Rg(this),Ei(this,n,t),this.j}G(n,t,e){return Rg(this),ji(this,n,e,t),this.j}m(){var n=new ti;De(n,"image_in"),De(n,"norm_rect"),ye(n,"face_landmarks");let t=new Kn;$i(t,C3,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Pe(e,"IMAGE:image_in"),Pe(e,"NORM_RECT:norm_rect"),de(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),pi(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=pl(r),this.j.faceLandmarks.push(rh(i));Et(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Et(this,i)})),this.outputFaceBlendshapes&&(ye(n,"blendshapes"),de(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=ih(r),this.j.faceBlendshapes.push(up(i.g()??[]));Et(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Et(this,i)}))),this.outputFacialTransformationMatrixes&&(ye(n,"face_geometry"),de(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=xe(i=E3(r),v3,2))&&this.j.facialTransformationMatrixes.push({rows:di(i,1)??0??0,columns:di(i,2)??0??0,data:Sr(i,3,Wi,wr()).slice()??[]});Et(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Et(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ke.prototype.detectForVideo=ke.prototype.G,ke.prototype.detect=ke.prototype.F,ke.prototype.setOptions=ke.prototype.o,ke.createFromModelPath=function(n,t){return me(ke,n,{baseOptions:{modelAssetPath:t}})},ke.createFromModelBuffer=function(n,t){return me(ke,n,{baseOptions:{modelAssetBuffer:t}})},ke.createFromOptions=function(n,t){return me(ke,n,t)},ke.FACE_LANDMARKS_LIPS=mp,ke.FACE_LANDMARKS_LEFT_EYE=gp,ke.FACE_LANDMARKS_LEFT_EYEBROW=xp,ke.FACE_LANDMARKS_LEFT_IRIS=Dx,ke.FACE_LANDMARKS_RIGHT_EYE=vp,ke.FACE_LANDMARKS_RIGHT_EYEBROW=yp,ke.FACE_LANDMARKS_RIGHT_IRIS=Fx,ke.FACE_LANDMARKS_FACE_OVAL=_p,ke.FACE_LANDMARKS_CONTOURS=Ux,ke.FACE_LANDMARKS_TESSELATION=Nx;Mp=Ai([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Wn=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yt(n=this.j=new cx,0,1,t=new Be),this.u=new ap,Yt(this.j,0,2,this.u),this.D=new op,Yt(this.u,0,3,this.D),this.A=new lx,Yt(this.u,0,2,this.A),this.h=new R3,Yt(this.j,0,3,this.h),Ht(this.A,2,.5),Ht(this.u,4,.5),Ht(this.D,2,.5)}get baseOptions(){return xe(this.j,Be,1)}set baseOptions(n){Yt(this.j,0,1,n)}o(n){if(_s(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ht(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ht(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ht(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new _o,e=t,i=xf(n.cannedGesturesClassifierOptions,xe(this.h,_o,3)?.l());Yt(e,0,2,i),Yt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&xe(this.h,_o,3)?.g();return n.customGesturesClassifierOptions?(Yt(e=t=new _o,0,2,i=xf(n.customGesturesClassifierOptions,xe(this.h,_o,4)?.l())),Yt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&xe(this.h,_o,4)?.g(),this.l(n)}Ha(n,t){return Lg(this),Ei(this,n,t),Pg(this)}Ia(n,t,e){return Lg(this),ji(this,n,e,t),Pg(this)}m(){var n=new ti;De(n,"image_in"),De(n,"norm_rect"),ye(n,"hand_gestures"),ye(n,"hand_landmarks"),ye(n,"world_hand_landmarks"),ye(n,"handedness");let t=new Kn;$i(t,L3,this.j);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Pe(e,"IMAGE:image_in"),Pe(e,"NORM_RECT:norm_rect"),de(e,"HAND_GESTURES:hand_gestures"),de(e,"LANDMARKS:hand_landmarks"),de(e,"WORLD_LANDMARKS:world_hand_landmarks"),de(e,"HANDEDNESS:handedness"),e.o(t),pi(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=pl(r);let o=[];for(let a of ys(i,tx,1))o.push({x:We(a,1)??0,y:We(a,2)??0,z:We(a,3)??0,visibility:We(a,4)??0});this.landmarks.push(o)}Et(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Et(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=So(r);let o=[];for(let a of ys(i,K1,1))o.push({x:We(a,1)??0,y:We(a,2)??0,z:We(a,3)??0,visibility:We(a,4)??0});this.worldLandmarks.push(o)}Et(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Et(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Ig(i,!1)),Et(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Et(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Ig(i)),Et(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Wn.prototype.recognizeForVideo=Wn.prototype.Ia,Wn.prototype.recognize=Wn.prototype.Ha,Wn.prototype.setOptions=Wn.prototype.o,Wn.createFromModelPath=function(n,t){return me(Wn,n,{baseOptions:{modelAssetPath:t}})},Wn.createFromModelBuffer=function(n,t){return me(Wn,n,{baseOptions:{modelAssetBuffer:t}})},Wn.createFromOptions=function(n,t){return me(Wn,n,t)},Wn.HAND_CONNECTIONS=Mp;Cn=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Yt(n=this.h=new ap,0,1,t=new Be),this.u=new op,Yt(this.h,0,3,this.u),this.j=new lx,Yt(this.h,0,2,this.j),_s(this.j,3,1),Ht(this.j,2,.5),Ht(this.u,2,.5),Ht(this.h,4,.5)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return"numHands"in n&&_s(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Ht(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Ht(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Ht(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ei(this,n,t),Dg(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ji(this,n,e,t),Dg(this)}m(){var n=new ti;De(n,"image_in"),De(n,"norm_rect"),ye(n,"hand_landmarks"),ye(n,"world_hand_landmarks"),ye(n,"handedness");let t=new Kn;$i(t,P3,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Pe(e,"IMAGE:image_in"),Pe(e,"NORM_RECT:norm_rect"),de(e,"LANDMARKS:hand_landmarks"),de(e,"WORLD_LANDMARKS:world_hand_landmarks"),de(e,"HANDEDNESS:handedness"),e.o(t),pi(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=pl(r),this.landmarks.push(rh(i));Et(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Et(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=So(r),this.worldLandmarks.push(tl(i));Et(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Et(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let l of i){i=ih(l);let c=[];for(let h of i.g())c.push({score:We(h,2)??0,index:di(h,1)??0??-1,categoryName:dn(Le(h,3))??""??"",displayName:dn(Le(h,4))??""??""});a.push(c)}o.call(r,...a),Et(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Cn.prototype.detectForVideo=Cn.prototype.G,Cn.prototype.detect=Cn.prototype.F,Cn.prototype.setOptions=Cn.prototype.o,Cn.createFromModelPath=function(n,t){return me(Cn,n,{baseOptions:{modelAssetPath:t}})},Cn.createFromModelBuffer=function(n,t){return me(Cn,n,{baseOptions:{modelAssetBuffer:t}})},Cn.createFromOptions=function(n,t){return me(Cn,n,t)},Cn.HAND_CONNECTIONS=Mp;kx=Ai([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Re=class extends Jn{constructor(n,t){super(new Ti(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Yt(n=this.j=new px,0,1,t=new Be),this.I=new op,Yt(this.j,0,2,this.I),this.W=new I3,Yt(this.j,0,3,this.W),this.u=new sh,Yt(this.j,0,4,this.u),this.O=new rx,Yt(this.j,0,5,this.O),this.A=new dx,Yt(this.j,0,6,this.A),this.M=new fx,Yt(this.j,0,7,this.M),Ht(this.u,2,.5),Ht(this.u,3,.3),Ht(this.O,2,.5),Ht(this.A,2,.5),Ht(this.A,3,.3),Ht(this.M,2,.5),Ht(this.I,2,.5)}get baseOptions(){return xe(this.j,Be,1)}set baseOptions(n){Yt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Ht(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Ht(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Ht(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Ht(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Ht(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Ht(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Ht(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,Fg(this),Ei(this,n,i),Ug(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,Fg(this),ji(this,n,s,t),Ug(this)}m(){var n=new ti;De(n,"input_frames_image"),ye(n,"pose_landmarks"),ye(n,"pose_world_landmarks"),ye(n,"face_landmarks"),ye(n,"left_hand_landmarks"),ye(n,"left_hand_world_landmarks"),ye(n,"right_hand_landmarks"),ye(n,"right_hand_world_landmarks");let t=new Kn,e=new K0;jn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))Se(s,2,Xc(r,0,rl));else{if(!(typeof r=="string"||r instanceof Xi||Ef(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Ws(s,2,Rf(r,!1),Lr())}})(e,this.j.g());let i=new Bn;jn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Wf(i,8,K0,e),Pe(i,"IMAGE:input_frames_image"),de(i,"POSE_LANDMARKS:pose_landmarks"),de(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),de(i,"FACE_LANDMARKS:face_landmarks"),de(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),de(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),de(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),de(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),pi(n,i),oh(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Tc(s,this.h.poseLandmarks),Et(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Et(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=So(s),o.push(tl(s)),Et(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Et(this,s)})),this.outputPoseSegmentationMasks&&(de(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Fo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[ko(this,s,!0,!this.D)],Et(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Et(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Tc(s,this.h.faceLandmarks),Et(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Et(this,s)})),this.outputFaceBlendshapes&&(ye(n,"extra_blendshapes"),de(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=ih(s),o.push(up(s.g()??[]))),Et(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Et(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Tc(s,this.h.leftHandLandmarks),Et(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Et(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=So(s),o.push(tl(s)),Et(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Et(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Tc(s,this.h.rightHandLandmarks),Et(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Et(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=So(s),o.push(tl(s)),Et(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Et(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Re.prototype.detectForVideo=Re.prototype.G,Re.prototype.detect=Re.prototype.F,Re.prototype.setOptions=Re.prototype.o,Re.createFromModelPath=function(n,t){return me(Re,n,{baseOptions:{modelAssetPath:t}})},Re.createFromModelBuffer=function(n,t){return me(Re,n,{baseOptions:{modelAssetBuffer:t}})},Re.createFromOptions=function(n,t){return me(Re,n,t)},Re.HAND_CONNECTIONS=Mp,Re.POSE_CONNECTIONS=kx,Re.FACE_LANDMARKS_LIPS=mp,Re.FACE_LANDMARKS_LEFT_EYE=gp,Re.FACE_LANDMARKS_LEFT_EYEBROW=xp,Re.FACE_LANDMARKS_LEFT_IRIS=Dx,Re.FACE_LANDMARKS_RIGHT_EYE=vp,Re.FACE_LANDMARKS_RIGHT_EYEBROW=yp,Re.FACE_LANDMARKS_RIGHT_IRIS=Fx,Re.FACE_LANDMARKS_FACE_OVAL=_p,Re.FACE_LANDMARKS_CONTOURS=Ux,Re.FACE_LANDMARKS_TESSELATION=Nx;hi=class extends Jn{constructor(n,t){super(new Ti(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Yt(n=this.h=new mx,0,1,t=new Be)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return Yt(this.h,0,2,xf(n,xe(this.h,sp,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},Ei(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},ji(this,n,e,t),this.j}m(){var n=new ti;De(n,"input_image"),De(n,"norm_rect"),ye(n,"classifications");let t=new Kn;$i(t,D3,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Pe(e,"IMAGE:input_image"),Pe(e,"NORM_RECT:norm_rect"),de(e,"CLASSIFICATIONS:classifications"),e.o(t),pi(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=O3(M3(i)),Et(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};hi.prototype.classifyForVideo=hi.prototype.ta,hi.prototype.classify=hi.prototype.sa,hi.prototype.setOptions=hi.prototype.o,hi.createFromModelPath=function(n,t){return me(hi,n,{baseOptions:{modelAssetPath:t}})},hi.createFromModelBuffer=function(n,t){return me(hi,n,{baseOptions:{modelAssetBuffer:t}})},hi.createFromOptions=function(n,t){return me(hi,n,t)};Xn=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect",!0),this.h=new gx,this.embeddings={embeddings:[]},Yt(n=this.h,0,1,t=new Be)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){var t=this.h,e=xe(this.h,lg,2);return e=e?e.clone():new lg,n.l2Normalize!==void 0?Se(e,1,sl(n.l2Normalize)):"l2Normalize"in n&&Se(e,1),n.quantize!==void 0?Se(e,2,sl(n.quantize)):"quantize"in n&&Se(e,2),Yt(t,0,2,e),this.l(n)}za(n,t){return Ei(this,n,t),this.embeddings}Aa(n,t,e){return ji(this,n,e,t),this.embeddings}m(){var n=new ti;De(n,"image_in"),De(n,"norm_rect"),ye(n,"embeddings_out");let t=new Kn;$i(t,F3,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Pe(e,"IMAGE:image_in"),Pe(e,"NORM_RECT:norm_rect"),de(e,"EMBEDDINGS:embeddings_out"),e.o(t),pi(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=S3(i),this.embeddings=(function(r){return{embeddings:ys(r,w3,1).map((o=>{let a={headIndex:di(o,3)??0??-1,headName:dn(Le(o,4))??""??""};var l=o.v;return d1(l,0|l[Nt],ag,jd(o,1))!==void 0?(o=Sr(o=xe(o,ag,jd(o,1),void 0),1,Wi,wr()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=xe(o,b3,jd(o,2),void 0)?.na()?.h()??l),a})),timestampMs:wx(m1(r))}})(i),Et(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Xn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=pg(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=pg(fg(n.quantizedEmbedding),fg(t.quantizedEmbedding))}return n},Xn.prototype.embedForVideo=Xn.prototype.Aa,Xn.prototype.embed=Xn.prototype.za,Xn.prototype.setOptions=Xn.prototype.o,Xn.createFromModelPath=function(n,t){return me(Xn,n,{baseOptions:{modelAssetPath:t}})},Xn.createFromModelBuffer=function(n,t){return me(Xn,n,{baseOptions:{modelAssetBuffer:t}})},Xn.createFromOptions=function(n,t){return me(Xn,n,t)};bf=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};bf.prototype.close=bf.prototype.close;kn=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new hp,this.A=new xx,Yt(this.h,0,3,this.A),Yt(n=this.h,0,1,t=new Be)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?Se(this.h,2,ul(n.displayNamesLocale)):"displayNamesLocale"in n&&Se(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){q3(this)}segment(n,t,e){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,Ng(this),Ei(this,n,i),kg(this)}La(n,t,e,i){let s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,Ng(this),ji(this,n,s,t),kg(this)}Da(){return this.u}m(){var n=new ti;De(n,"image_in"),De(n,"norm_rect");let t=new Kn;$i(t,yx,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Pe(e,"IMAGE:image_in"),Pe(e,"NORM_RECT:norm_rect"),e.o(t),pi(n,e),oh(this,n),this.outputConfidenceMasks&&(ye(n,"confidence_masks"),de(e,"CONFIDENCE_MASKS:confidence_masks"),Fo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ko(this,r,!0,!this.j))),Et(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Et(this,i)}))),this.outputCategoryMask&&(ye(n,"category_mask"),de(e,"CATEGORY_MASK:category_mask"),Fo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ko(this,i,!1,!this.j),Et(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Et(this,i)}))),ye(n,"quality_scores"),de(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Et(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};kn.prototype.getLabels=kn.prototype.Da,kn.prototype.segmentForVideo=kn.prototype.La,kn.prototype.segment=kn.prototype.segment,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=function(n,t){return me(kn,n,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(n,t){return me(kn,n,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(n,t){return me(kn,n,t)};wf=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};wf.prototype.close=wf.prototype.close;Vi=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new hp,this.u=new xx,Yt(this.h,0,3,this.u),Yt(n=this.h,0,1,t=new Be)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){let s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new _x,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new tf;Ws(r,3,sl(!0),!1),Ws(r,1,Za(t.keypoint.x),0),Ws(r,2,Za(t.keypoint.y),0),Ja(i,1,gf,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new N3;for(r of t.scribble)Ws(t=new tf,3,sl(!0),!1),Ws(t,1,Za(r.x),0),Ws(t,2,Za(r.y),0),Wf(a,1,tf,t);Ja(i,2,gf,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),Ei(this,n,s);t:{try{let a=new wf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{ah(this)}o=void 0}return o}m(){var n=new ti;De(n,"image_in"),De(n,"roi_in"),De(n,"norm_rect_in");let t=new Kn;$i(t,yx,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Pe(e,"IMAGE:image_in"),Pe(e,"ROI:roi_in"),Pe(e,"NORM_RECT:norm_rect_in"),e.o(t),pi(n,e),oh(this,n),this.outputConfidenceMasks&&(ye(n,"confidence_masks"),de(e,"CONFIDENCE_MASKS:confidence_masks"),Fo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ko(this,r,!0,!this.j))),Et(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Et(this,i)}))),this.outputCategoryMask&&(ye(n,"category_mask"),de(e,"CATEGORY_MASK:category_mask"),Fo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=ko(this,i,!1,!this.j),Et(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Et(this,i)}))),ye(n,"quality_scores"),de(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Et(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vi.prototype.segment=Vi.prototype.segment,Vi.prototype.setOptions=Vi.prototype.o,Vi.createFromModelPath=function(n,t){return me(Vi,n,{baseOptions:{modelAssetPath:t}})},Vi.createFromModelBuffer=function(n,t){return me(Vi,n,{baseOptions:{modelAssetBuffer:t}})},Vi.createFromOptions=function(n,t){return me(Vi,n,t)};ui=class extends Jn{constructor(n,t){super(new Ti(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Yt(n=this.h=new Mx,0,1,t=new Be)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?Se(this.h,2,ul(n.displayNamesLocale)):"displayNamesLocale"in n&&Se(this.h,2),n.maxResults!==void 0?_s(this.h,3,n.maxResults):"maxResults"in n&&Se(this.h,3),n.scoreThreshold!==void 0?Ht(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&Se(this.h,4),n.categoryAllowlist!==void 0?Fc(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&Se(this.h,5),n.categoryDenylist!==void 0?Fc(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&Se(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},Ei(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},ji(this,n,e,t),this.j}m(){var n=new ti;De(n,"input_frame_gpu"),De(n,"norm_rect"),ye(n,"detections");let t=new Kn;$i(t,k3,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Pe(e,"IMAGE:input_frame_gpu"),Pe(e,"NORM_RECT:norm_rect"),de(e,"DETECTIONS:detections"),e.o(t),pi(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=J1(r),this.j.detections.push(Sx(i));Et(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Et(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ui.prototype.detectForVideo=ui.prototype.G,ui.prototype.detect=ui.prototype.F,ui.prototype.setOptions=ui.prototype.o,ui.createFromModelPath=async function(n,t){return me(ui,n,{baseOptions:{modelAssetPath:t}})},ui.createFromModelBuffer=function(n,t){return me(ui,n,{baseOptions:{modelAssetBuffer:t}})},ui.createFromOptions=function(n,t){return me(ui,n,t)};Sf=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};Sf.prototype.close=Sf.prototype.close;qn=class extends Jn{constructor(n,t){super(new Ti(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Yt(n=this.h=new bx,0,1,t=new Be),this.A=new fx,Yt(this.h,0,3,this.A),this.j=new dx,Yt(this.h,0,2,this.j),_s(this.j,4,1),Ht(this.j,2,.5),Ht(this.A,2,.5),Ht(this.h,4,.5)}get baseOptions(){return xe(this.h,Be,1)}set baseOptions(n){Yt(this.h,0,1,n)}o(n){return"numPoses"in n&&_s(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Ht(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Ht(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Ht(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,Bg(this),Ei(this,n,i),Og(this)}G(n,t,e,i){let s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,Bg(this),ji(this,n,s,t),Og(this)}m(){var n=new ti;De(n,"image_in"),De(n,"norm_rect"),ye(n,"normalized_landmarks"),ye(n,"world_landmarks"),ye(n,"segmentation_masks");let t=new Kn;$i(t,B3,this.h);let e=new Bn;jn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Pe(e,"IMAGE:image_in"),Pe(e,"NORM_RECT:norm_rect"),de(e,"NORM_LANDMARKS:normalized_landmarks"),de(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),pi(n,e),oh(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=pl(r),this.landmarks.push(rh(i));Et(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Et(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=So(r),this.worldLandmarks.push(tl(i));Et(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Et(this,i)})),this.outputSegmentationMasks&&(de(e,"SEGMENTATION_MASK:segmentation_masks"),Fo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>ko(this,r,!0,!this.u))),Et(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Et(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};qn.prototype.detectForVideo=qn.prototype.G,qn.prototype.detect=qn.prototype.F,qn.prototype.setOptions=qn.prototype.o,qn.createFromModelPath=function(n,t){return me(qn,n,{baseOptions:{modelAssetPath:t}})},qn.createFromModelBuffer=function(n,t){return me(qn,n,{baseOptions:{modelAssetBuffer:t}})},qn.createFromOptions=function(n,t){return me(qn,n,t)},qn.POSE_CONNECTIONS=kx});var Ox={};n_(Ox,{createHandDetector:()=>Y3});function Y3({loader:n,wasm:t,model:e},i){return Cn.createFromOptions({wasmLoaderPath:n,wasmBinaryPath:t},{baseOptions:{modelAssetPath:e,delegate:"CPU"},canvas:i,runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}var zx=T0(()=>{Bx()});var Xd={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"};var mo={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task",simdLoader:"vision/vision_wasm_internal.js",simdWasm:"vision/vision_wasm_internal.wasm"},i_=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);function E0(){try{return WebAssembly.validate(i_)}catch{return!1}}async function C0(n,t){let e=await n.url(mo.worker),i=await n.url(mo.model),s=await Promise.all((t?[!0,!1]:[!1]).map(async r=>({simd:r,model:i,loader:await n.url(r?mo.simdLoader:mo.loader),wasm:await n.url(r?mo.simdWasm:mo.wasm)})));return{worker:e,models:s}}async function R0(n){return Promise.allSettled(Object.entries(Xd).map(async([t,e])=>{let i=await n.url(e);if(!i)return;let s=new FontFace(t,`url("${i}")`);document.fonts.add(await s.load())}))}function L0(n,t){let e=new Map;async function i(s){if(!n[s])return new URL(t[s]??s,document.baseURI).href;if(!e.has(s)){let{data:r,mime:o}=n[s],a=Uint8Array.fromBase64?.(r)??Uint8Array.from(atob(r),l=>l.charCodeAt(0));e.set(s,URL.createObjectURL(new Blob([a],{type:o})))}return e.get(s)}return{url:i,offline:!0}}var Va={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"};var go={rose:["#6f505b","#d4a6b0"],gold:["#8c6a3a","#e8c98a"],ice:["#355473","#a9cbe6"],aurora:["#4de4c2","#c5a5ff"]},Mr={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},xo={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"};var s_={subtitle:["Gift studio","\u8D3A\u5361\u5DE5\u4F5C\u5BA4"],dedication:["For someone special","\u9001\u7ED9\u7279\u522B\u7684\u4F60"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","\u613F\u5723\u8BDE\u7684\u6696\u5149\u957F\u4F34\u4F60\u5DE6\u53F3\uFF0C\u5373\u4F7F\u51AC\u96EA\u878D\u5316\uFF0C\u5FC3\u4E2D\u4F9D\u7136\u6E29\u67D4\u660E\u4EAE\u3002"],signature:["With love","\u5E26\u7740\u7231"],address:["Dear","\u4EB2\u7231\u7684"],friend:["friend","\u670B\u53CB"],edition:["A Christmas letter","\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1"],settings:["Settings","\u8BBE\u7F6E"],color:["Tree colour","\u5723\u8BDE\u6811\u989C\u8272"],background:["Background","\u80CC\u666F"],music:["Music","\u97F3\u4E50"],rose:["Rose","\u73AB\u7470"],gold:["Gold","\u9999\u69DF\u91D1"],ice:["Ice","\u51B0\u84DD"],aurora:["Aurora","\u6781\u5149"],custom:["Custom","\u81EA\u5B9A\u4E49"],night:["Starlight","\u661F\u591C"],snow:["Snow","\u96EA\u666F"],cabin:["Cabin","\u6728\u5C4B"],track1:["Jingle Bells","\u94C3\u513F\u54CD\u53EE\u5F53"],track2:["Silent Night","\u5E73\u5B89\u591C"],track3:["Away in a Manger","\u9A6C\u69FD\u5723\u5A74"],track4:["O Christmas Tree","\u5723\u8BDE\u6811"],customMusic:["Choose audio\u2026","\u9009\u62E9\u97F3\u9891\u2026"],customBackground:["Choose image\u2026","\u9009\u62E9\u56FE\u7247\u2026"],low:["First colour","\u8D77\u59CB\u989C\u8272"],high:["Second colour","\u672B\u7AEF\u989C\u8272"],camera:["Hand gestures","\u624B\u52BF\u63A7\u5236"],meteor:["Shooting stars","\u6D41\u661F"],openGift:["Click to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],tapGift:["Tap to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],ink:["Text colour","\u6587\u5B57\u989C\u8272"],champagne:["Champagne","\u9999\u69DF"],inkGold:["Warm gold","\u6696\u91D1"],inkRose:["Rose","\u73AB\u7470"],inkIce:["Ice white","\u51B0\u767D"],swipeUp:["Swipe up for your letter","\u4E0A\u6ED1\u67E5\u770B\u795D\u798F"],swipeDown:["Swipe down to hide the letter","\u4E0B\u6ED1\u6536\u8D77\u795D\u798F"],posesShort:["Ready: palm scatters \xB7 fist gathers \xB7 peace makes a heart","\u5DF2\u5C31\u7EEA\uFF1A\u5F20\u624B\u6563\u5F00 \xB7 \u63E1\u62F3\u805A\u62E2 \xB7 \u6BD4\u8036\u7231\u5FC3"],cameraTouchOnly:["Camera gestures are unavailable here; touch still works.","\u6B64\u5904\u65E0\u6CD5\u4F7F\u7528\u6444\u50CF\u5934\u624B\u52BF\uFF0C\u89E6\u6478\u64CD\u4F5C\u4ECD\u53EF\u4F7F\u7528\u3002"],wechatIos:['Tap \xB7\xB7\xB7 in the top-right corner and choose "Open in Safari" for the full experience (music and gestures).',"\u70B9\u51FB\u53F3\u4E0A\u89D2 \xB7\xB7\xB7 \uFF0C\u9009\u62E9\u300C\u5728 Safari \u4E2D\u6253\u5F00\u300D\uFF0C\u4F53\u9A8C\u5B8C\u6574\u6548\u679C\uFF08\u97F3\u4E50\u4E0E\u624B\u52BF\uFF09"],wechatAndroid:['Tap \xB7\xB7\xB7 in the top-right corner and choose "Open in Browser" for the full experience (music and gestures).',"\u70B9\u51FB\u53F3\u4E0A\u89D2 \xB7\xB7\xB7 \uFF0C\u9009\u62E9\u300C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u300D\uFF0C\u4F53\u9A8C\u5B8C\u6574\u6548\u679C\uFF08\u97F3\u4E50\u4E0E\u624B\u52BF\uFF09"],wechatStay:["Keep watching in WeChat","\u7EE7\u7EED\u5728\u5FAE\u4FE1\u4E2D\u89C2\u770B"],motionPause:["Pause motion","\u6682\u505C\u52A8\u753B"],motionPlay:["Resume motion","\u7EE7\u7EED\u52A8\u753B"],touchHints:["Drag to turn \xB7 Pinch to zoom \xB7 Double-tap to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],cameraTitle:["Turn on hand gestures?","\u542F\u7528\u624B\u52BF\u63A7\u5236\uFF1F"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","\u89C6\u9891\u4EC5\u5728\u672C\u673A\u5904\u7406\u3002\u79FB\u52A8\u4E00\u53EA\u624B\u53EF\u65CB\u8F6C\uFF0C\u53CC\u624B\u5F00\u5408\u53EF\u7F29\u653E\u3002"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","\u5F20\u624B\u6563\u5F00\uFF0C\u63E1\u62F3\u805A\u62E2\uFF0C\u6BD4\u8036\u53D8\u6210\u7231\u5FC3\uFF0C\u4F38\u51FA\u98DF\u6307\u9009\u62E9\u7167\u7247\u3002"],enable:["Enable camera","\u542F\u7528\u6444\u50CF\u5934"],stop:["Stop camera","\u5173\u95ED\u6444\u50CF\u5934"],starting:["Starting camera\u2026","\u6B63\u5728\u542F\u52A8\u6444\u50CF\u5934\u2026"],ready:["Hand gestures active","\u624B\u52BF\u63A7\u5236\u5DF2\u5F00\u542F"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","\u8981\u4F7F\u7528\u624B\u52BF\uFF0C\u8BF7\u6253\u5F00\u89E3\u538B\u6587\u4EF6\u5939\u4E2D\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF08Everlight.exe \u6216 Everlight.app\uFF09\u3002\u5F53\u524D\u9875\u9762\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],cameraDenied:["Camera blocked. Allow access in browser and system settings, then tap the hand to retry.","\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u548C\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u8BBF\u95EE\uFF0C\u518D\u70B9\u624B\u5F62\u6309\u94AE\u91CD\u8BD5\u3002"],cameraPhoneError:["Gestures unavailable. Open this link in Safari or Chrome and tap the hand to retry. Touch still works.","\u624B\u52BF\u6682\u4E0D\u53EF\u7528\u3002\u8BF7\u7528 Safari \u6216 Chrome \u6253\u5F00\u94FE\u63A5\uFF0C\u70B9\u624B\u5F62\u6309\u94AE\u91CD\u8BD5\u3002\u4ECD\u53EF\u89E6\u6478\u64CD\u4F5C\u3002"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\u3002\u8BF7\u68C0\u67E5\u662F\u5426\u5DF2\u8FDE\u63A5\u6216\u88AB\u5360\u7528\uFF0C\u4E5F\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5728\u6B64\u7533\u8BF7\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u4F7F\u7528\u89E3\u538B\u540E\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraModelError:["Hand gesture model failed to load. Check that the entire gift is extracted, then reopen the tree launcher. You can keep using your mouse.","\u624B\u52BF\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u89E3\u538B\u793C\u7269\uFF0C\u7136\u540E\u91CD\u65B0\u6253\u5F00\u5723\u8BDE\u6811\u542F\u52A8\u5668\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],play:["Play music","\u64AD\u653E\u97F3\u4E50"],pause:["Pause music","\u6682\u505C\u97F3\u4E50"],muteError:["Audio could not be played.","\u65E0\u6CD5\u64AD\u653E\u8BE5\u97F3\u9891\u3002"],heart:["Heart","\u7231\u5FC3"],burst:["Scatter","\u6563\u5F00"],gather:["Gather","\u805A\u62E2"],reset:["Reset view","\u91CD\u7F6E\u89C6\u89D2"],close:["Close","\u5173\u95ED"],previous:["Previous photo","\u4E0A\u4E00\u5F20\u7167\u7247"],next:["Next photo","\u4E0B\u4E00\u5F20\u7167\u7247"],photo:["Photo","\u7167\u7247"],hints:["Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],replay:["Replay","\u91CD\u64AD"],skip:["Skip animation","\u8DF3\u8FC7\u52A8\u753B"],webgl:["The tree needs WebGL 2. Your letter is still here.","\u5723\u8BDE\u6811\u9700\u8981 WebGL 2\uFF0C\u4ECD\u53EF\u9605\u8BFB\u8D3A\u5361\u3002"],credit:["Made by Jingluoyun","Jingluoyun \u51FA\u54C1"],back:["Back to studio","\u8FD4\u56DE\u5DE5\u4F5C\u5BA4"],licenses:["Licences","\u8BB8\u53EF\u534F\u8BAE"]};function Ha(n,t){return s_[t]?.[n==="zh"?1:0]??""}function P0(n){let t=n.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:`Dear ${n.to||Ha(t,"friend")},`},{role:"message",text:n.message||Ha(t,"blessing")},{role:"from",text:n.signature||Ha(t,"signature")}]}var r_=20,qd=(n,t)=>typeof n=="string"?n.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"";function o_(n){return typeof n!="string"?"":Array.from(n.normalize("NFC").replace(/[\u0000-\u001F\u007F]/gu,"")).slice(0,r_).join("")}var Wa=n=>o_(n).trim(),Yd=(n,t)=>typeof t=="string"&&Object.hasOwn(n,t),a_=["star","heart","snowflake","custom"];function vo(n={}){let t=Array.isArray(n.shape)?n.shape.slice(0,5184).filter(o=>Array.isArray(o)&&o.length===2&&o.every(a=>Number.isFinite(a)&&Math.abs(a)<=1)):[],e=a_.includes(n.topper)&&(n.topper!=="custom"||t.length)?n.topper:"star",i=Array.isArray(n.colors)&&n.colors.length===2&&n.colors.every(o=>/^#[0-9a-f]{6}$/i.test(o))?[...n.colors]:go.rose,s=Array.isArray(n.photos)?n.photos.filter(o=>/^photo-\d+$/u.test(o)):[],r=Array.isArray(n.captions)?n.captions.slice(0,Math.max(s.length,n.captions.length)).map(o=>Wa(o)):[];return{version:1,language:n.language==="zh"?"zh":"en",to:qd(n.to,64),message:qd(n.message,600),signature:qd(n.signature,64),topper:e,shape:t,colors:i,palette:Yd(go,n.palette)?n.palette:n.palette==="custom"?"custom":"rose",background:Yd(xo,n.background)||n.background==="custom"?n.background:"night",track:Yd(Va,n.track)||n.track==="custom"?n.track:"track1",ink:typeof n.ink=="string"&&/^#[0-9a-f]{6}$/i.test(n.ink)?n.ink.toLowerCase():Mr.gold,photos:s,captions:r}}var Qo=n=>globalThis.everlightLog?.(`camera: ${n}`),Gx=n=>n?.getTracks().forEach(t=>t.stop()),hh=class{constructor(t,e,i,s,r=!1){Object.assign(this,{video:t,resolveSource:e,onState:i,onHands:s,lite:r}),this.backend="permission",this.generation=0,this.lastFrame=-1/0,this.closed=!1,this.pending=!1}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t=this.video;t.defaultMuted=t.muted=t.playsInline=!0,t.setAttribute("playsinline",""),t.setAttribute("muted","");let e;try{e=await navigator.mediaDevices.getUserMedia({audio:!1,video:this.lite?{width:{ideal:320},height:{ideal:240},frameRate:{ideal:15},facingMode:"user"}:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(s){let r=s.name==="NotAllowedError"||s.name==="SecurityError";return Qo(r?"permission denied":"capture unavailable"),this.fail(r?"cameraDenied":"cameraUnavailable")}if(this.closed)return Gx(e);if(this.stream=e,this.track=e.getVideoTracks()[0],!this.track||this.track.readyState==="ended")return this.fail("cameraUnavailable");this.ended=()=>this.fail("cameraUnavailable"),this.track.addEventListener("ended",this.ended,{once:!0}),this.backend="playback",this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{t.srcObject=e,await t.play()}catch{return this.fail("cameraUnavailable")}if(this.closed)return;Qo("video playing"),this.backend="assets";try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}if(this.closed)return;let i=this.source.models;if(this.attempts=[],typeof OffscreenCanvas=="function"&&typeof createImageBitmap=="function")for(let s of i)this.attempts.push({thread:"worker",model:s});for(let s of i)this.attempts.push({thread:"main",model:s});this.nextBackend()}releaseBackend(){if(++this.generation,clearTimeout(this.timer),clearInterval(this.watch),this.visibility&&document.removeEventListener("visibilitychange",this.visibility),this.visibility=void 0,this.callback!=null)try{this.video.cancelVideoFrameCallback?.(this.callback)}catch{}this.callback=null,this.worker?.terminate(),this.worker=void 0;try{this.detector?.close()}catch{}this.detector=void 0,this.pending=!1}async nextBackend(t){if(this.closed)return;this.releaseBackend(),t&&(this.recovery=t,Qo(`retry after ${t}`),this.ready=!1,this.onReset?.());let e=this.attempts.shift();if(!e)return this.fail("cameraModelError");let{thread:i,model:s}=e,r=this.generation,o=()=>this.generation===r,a=h=>{o()&&this.nextBackend(h)},l=`${i}/${s.simd?"SIMD":"nosimd"}`;this.backend="loading "+l,this.timer=setTimeout(()=>a("model timeout"),i==="worker"?12e3:2e4);let c=()=>{clearTimeout(this.timer),this.backend=l,Qo(`model ready ${l}`),this.startFrames()};try{if(i==="main"){let{createHandDetector:f}=await Promise.resolve().then(()=>(zx(),Ox));if(!o())return;let u=await f(s,document.createElement("canvas"));if(!o())return u.close();this.detector=u,c();return}let h=this.worker=new Worker(this.source.worker);h.addEventListener("error",()=>a("worker error")),h.addEventListener("messageerror",()=>a("worker message")),h.addEventListener("message",({data:f})=>{o()&&(f.type==="ready"?c():f.type==="frame"&&this.pending&&f.time===this.lastFrame?(clearTimeout(this.timer),this.pending=!1,this.deliver(f.hands,f.time,f.ms)):f.type==="error"&&a(f.phase==="init"?"worker init":"worker frame"))}),h.postMessage({type:"init",assets:s})}catch{a(`${i} init`)}}deliver(t,e,i){let s=performance.now(),r=s-e,o=r>=900||document.hidden||e<this.resumeAt;if(this.onStats?.({hands:t,ms:i,latency:r,stale:o}),o){!document.hidden&&++this.staleCount>=3&&this.nextBackend("late frames");return}this.staleCount=0,this.ready||(this.ready=!0,Qo("first inference result"),this.onState("ready")),this.onHands(t,s)}startFrames(){let t=this.video,e=this.generation,i=()=>e===this.generation,s=performance.now(),r=s,o=!1,a=-1,l=-1;this.staleCount=0,this.resumeAt=0;let c=this.lite||this.detector||this.backend.endsWith("nosimd")?80:32,h=(p,v)=>{if(document.hidden){r=this.resumeAt=p;return}let g=t.currentTime;if(t.readyState<2||!t.videoWidth||!t.videoHeight||t.paused||this.track.muted||!Number.isFinite(g)||g===a)return;let m;try{m=t.getVideoPlaybackQuality?.()?.totalVideoFrames}catch{}!v&&m&&l===m||(a=g,l=m,r=p,o=!1,this.onCapture?.(this.pending,v),!this.pending&&p-this.lastFrame>=c&&this.processFrame(p))},f=typeof t.requestVideoFrameCallback=="function",u=()=>{try{this.callback=t.requestVideoFrameCallback(d)}catch{f=!1}},d=()=>{i()&&(s=performance.now(),h(s,!0),i()&&u())};f&&u(),this.visibility=()=>{r=this.resumeAt=performance.now(),this.onPause?.()},document.addEventListener("visibilitychange",this.visibility),this.watch=setInterval(()=>{if(!i())return;let p=performance.now();if((document.hidden||!f||p-s>600)&&h(p,!1),!(!i()||document.hidden||this.pending)){if(p-r>6e3)return this.fail("cameraUnavailable");p-r>1800&&!o&&(o=!0,Qo("playback stalled, retrying play"),t.play().catch(()=>{i()&&this.fail("cameraUnavailable")}))}},f?100:Math.min(c,50))}processFrame(t){if(this.lastFrame=t,this.detector){try{let{landmarks:e}=this.detector.detectForVideo(this.video,t);this.deliver(e,t,performance.now()-t)}catch{this.nextBackend("main frame")}return}this.pending=!0,this.timer=setTimeout(()=>this.nextBackend("frame timeout"),5e3),this.sendFrame(this.worker,t)}async sendFrame(t,e){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:i,time:e},[i]),i=void 0}catch{this.worker===t&&(this.attempts=this.attempts.filter(({thread:s})=>s==="main"),this.nextBackend("bitmap transfer"))}finally{i?.close()}}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,this.releaseBackend(),this.track?.removeEventListener("ended",this.ended),Gx(this.stream),this.stream&&this.video.srcObject===this.stream&&(this.video.pause(),this.video.srcObject=null),this.stream=this.track=void 0)}};var bs=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y);function Vx(n,t,e){let i=t.x-n.x,s=t.y-n.y,r=(t.z??0)-(n.z??0),o=e.x-t.x,a=e.y-t.y,l=(e.z??0)-(t.z??0),c=Math.hypot(i,s,r)*Math.hypot(o,a,l);return c?(i*o+s*a+r*l)/c:-1}function bp(n){if(!n||n.length!==21)return null;let t=n[0],e=bs(n[5],n[17]),i=bs(t,n[9]);if(i<.025)return null;let s=[5,9,13,17].map(f=>{let[u,d,p,v]=n.slice(f,f+4);return Math.min(Vx(u,d,v)-.54,Vx(d,p,v)-.36,(bs(t,v)-bs(t,d))/i-.12)}),[r,o,a,l]=s,c=bs(n[8],n[12])/Math.max(e,1e-6)-.29,h=(f,u)=>({pose:f,score:Xx(.5+u)});if(s.every(f=>f>0))return h("palm",Math.min(...s));if(r>0&&o>0&&a<=0&&l<=0&&c>0)return h("peace",Math.min(r,o,-a,-l,c));if(r>0&&o<=0&&a<=0&&l<=0)return h("point",Math.min(r,-o,-a,-l));if(s.every(f=>f<=0)){let f=[8,12,16,20].map(u=>.9-bs(n[u],n[9])/i);if(f.every(u=>u>0))return h("fist",Math.min(-Math.max(...s),...f))}return null}function $3(n){return bp(n)?.pose??null}var gl=class{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null,this.interval=0}update(t,e){if(this.previous!==null&&e-this.previous>650&&this.reset(),this.previous!==null){let s=e-this.previous;this.interval=this.interval?this.interval*.8+s*.2:s}this.previous=e,t!==this.pose&&(this.pose=t,this.since=e,this.sent=!1);let i=this.interval>110?180:300;t&&!this.sent&&e-this.since>=i&&(this.sent=!0,this.trigger(t))}},Hx=650,Z3=.035,Xx=n=>Math.max(0,Math.min(1,n));function Wx(n){let t=[0,5,9,13,17];return{x:1-t.reduce((e,i)=>e+n[i].x,0)/t.length,y:t.reduce((e,i)=>e+n[i].y,0)/t.length}}var uh=class{constructor({onPose:t,onOrbit:e,onScale:i,onLost:s}){this.hold=new gl(t),this.onOrbit=e,this.onScale=i,this.onLost=s,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,e,i,s){this.lastSample!==null&&e-this.lastSample>Hx&&this.lose();let r=t.filter(f=>f.length===21),o=Math.min(r.length,2);if(this.lastSample=e,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=e,o||this.onLost()),!o||e-this.topologySince<65)return;let a=Wx(r[0]);if(o===2){let f=Math.max(.1,bs(a,Wx(r[1])));!s&&this.span&&Math.abs(Math.log(f/this.span))>.025&&(this.onScale(f/this.span),this.span=f),this.span??=f;return}let l=$3(r[0]),c=i&&l==="point";if(l!==this.lastPose&&(this.firedPose=null),this.lastPose=l,this.anchor??=a,this.center??=a,bs(a,this.anchor)>Z3){let f=e<this.movingUntil?this.center:this.anchor;!c&&!s&&this.onOrbit(a.x-f.x,a.y-f.y),this.anchor=a,this.movingUntil=e+110}else e<this.movingUntil&&bs(a,this.center)>.009&&(!c&&!s&&this.onOrbit(a.x-this.center.x,a.y-this.center.y),this.anchor=a,this.movingUntil=e+110);this.center=a;let h=e>=this.movingUntil&&l!=="point"&&l!==this.firedPose;if(this.hold.update(h?l:null,e),this.hold.sent&&(this.firedPose=l),c){let f=r[0][8],u=d=>Xx((d-.12)/.76);this.pointTarget={x:u(1-f.x),y:u(f.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,e){if(this.lastSample!==null&&t-this.lastSample>Hx&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};let i=1-Math.exp(-e*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}};var vv=0,sm=1,yv=2;var nc=1,_v=2,Aa=3,Rs=0,mn=1,Sn=2,gi=0,Vr=1,Ue=2,rm=3,om=4,Mv=5;var ir=100,bv=101,wv=102,Sv=103,Av=104,Tv=200,Ev=201,Cv=202,Rv=203,Oh=204,zh=205,Lv=206,Pv=207,Iv=208,Dv=209,Fv=210,Uv=211,Nv=212,kv=213,Bv=214,Gh=0,Vh=1,Hh=2,Hr=3,Wh=4,Xh=5,qh=6,Yh=7,am=0,Ov=1,zv=2,Fi=0,lm=1,cm=2,hm=3,um=4,dm=5,fm=6,pm=7;var mm=300,hr=301,Qr=302,Su=303,Au=304,ic=306,$h=1e3,Ki=1001,Zh=1002,qe=1003,Gv=1004;var sc=1005;var pn=1006,Tu=1007;var ur=1008;var oi=1009,gm=1010,xm=1011,Ta=1012,Eu=1013,Ui=1014,xi=1015,vi=1016,Cu=1017,Ru=1018,Ea=1020,vm=35902,ym=35899,_m=1021,Mm=1022,yi=1023,es=1026,dr=1027,Lu=1028,Pu=1029,Jr=1030,Iu=1031;var Du=1033,rc=33776,oc=33777,ac=33778,lc=33779,Fu=35840,Uu=35841,Nu=35842,ku=35843,Bu=36196,Ou=37492,zu=37496,Gu=37488,Vu=37489,Hu=37490,Wu=37491,Xu=37808,qu=37809,Yu=37810,$u=37811,Zu=37812,ju=37813,Qu=37814,Ju=37815,Ku=37816,td=37817,ed=37818,nd=37819,id=37820,sd=37821,rd=36492,od=36494,ad=36495,ld=36283,cd=36284,hd=36285,ud=36286;var Cl=2300,jh=2301,Bh=2302,Yp=2303,$p=2400,Zp=2401,jp=2402;var Vv=3200;var bm=0,Hv=1,Fs="",ii="srgb",Wr="srgb-linear",Rl="linear",_e="srgb";var zr=7680;var Qp=519,Wv=512,Xv=513,qv=514,dd=515,Yv=516,$v=517,fd=518,Zv=519,Qh=35044,Us=35048;var Kr="300 es",Ii=2e3,Ll=2001;function j3(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Q3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jv(){let n=Pl("canvas");return n.style.display="block",n}var qx={},da=null;function Il(...n){let t="THREE."+n.shift();da?da("log",t,...n):console.log(t,...n)}function Qv(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Qv(n);let t="THREE."+n.shift();if(da)da("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=Qv(n);let t="THREE."+n.shift();if(da)da("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Dl(...n){let t=n.join(" ");t in qx||(qx[t]=!0,jt(...n))}function Jv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Kv={[Gh]:Vh,[Hh]:qh,[Wh]:Yh,[Hr]:Xh,[Vh]:Gh,[qh]:Hh,[Yh]:Wh,[Xh]:Hr},Ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yx=1234567,Sl=Math.PI/180,fa=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function wm(n,t){return(n%t+t)%t}function J3(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function K3(n,t,e){return n!==t?(e-n)/(t-n):0}function Al(n,t,e){return(1-e)*n+e*t}function tM(n,t,e,i){return Al(n,t,1-Math.exp(-e*i))}function eM(n,t=1){return t-Math.abs(wm(n,t*2)-t)}function nM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function iM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rM(n,t){return n+Math.random()*(t-n)}function oM(n){return n*(.5-Math.random())}function aM(n){n!==void 0&&(Yx=n);let t=Yx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lM(n){return n*Sl}function cM(n){return n*fa}function hM(n){return(n&n-1)===0&&n!==0}function uM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var to={DEG2RAD:Sl,RAD2DEG:fa,generateUUID:ts,clamp:ae,euclideanModulo:wm,mapLinear:J3,inverseLerp:K3,lerp:Al,damp:tM,pingpong:eM,smoothstep:nM,smootherstep:iM,randInt:sM,randFloat:rM,randFloatSpread:oM,seededRandom:aM,degToRad:lM,radToDeg:cM,isPowerOfTwo:hM,ceilPowerOfTwo:uM,floorPowerOfTwo:dM,setQuaternionFromProperEuler:fM,normalize:Me,denormalize:Pi},ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ns=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,a=Math.sin(a*x)/_,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($x.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($x.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wp.copy(this).projectOnVector(t),this.sub(wp)}reflect(t){return this.sub(wp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wp=new P,$x=new ns,ne=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],x=s[1],_=s[4],M=s[7],A=s[2],T=s[5],E=s[8];return r[0]=o*v+a*x+l*A,r[3]=o*g+a*_+l*T,r[6]=o*m+a*M+l*E,r[1]=c*v+h*x+f*A,r[4]=c*g+h*_+f*T,r[7]=c*m+h*M+f*E,r[2]=u*v+d*x+p*A,r[5]=u*g+d*_+p*T,r[8]=u*m+d*M+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sp.makeScale(t,e)),this}rotate(t){return this.premultiply(Sp.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sp=new ne,Zx=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jx=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pM(){let n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?Rl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:t,whitePoint:i,transfer:Rl,toXYZ:Zx,fromXYZ:jx,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Zx,fromXYZ:jx,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}var fe=pM();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jo,Jh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Jo===void 0&&(Jo=Pl("canvas")),Jo.width=t.width,Jo.height=t.height;let s=Jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Jo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mM=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ap(s[o].image)):r.push(Ap(s[o]))}else r=Ap(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ap(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var gM=0,Tp=new P,On=class n extends Ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ki,s=Ki,r=pn,o=ur,a=yi,l=oi,c=n.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=ts(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tp).x}get height(){return this.source.getSize(Tp).y}get depth(){return this.source.getSize(Tp).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $h:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Zh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $h:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Zh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=mm;On.DEFAULT_ANISOTROPY=1;var Oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,A=(m+1)/2,T=(h+u)/4,E=(f+v)/4,y=(p+g)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=E/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=E/r,s=y/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kh=class extends Ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new On(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Kh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fl=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tu=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ce=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,g)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ko.setFromMatrixColumn(t,0).length(),r=1/Ko.setFromMatrixColumn(t,1).length(),o=1/Ko.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xM,t,vM)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),js.crossVectors(i,ei),js.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),js.crossVectors(i,ei)),js.normalize(),dh.crossVectors(ei,js),s[0]=js.x,s[4]=dh.x,s[8]=ei.x,s[1]=js.y,s[5]=dh.y,s[9]=ei.y,s[2]=js.z,s[6]=dh.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],M=i[11],A=i[15],T=s[0],E=s[4],y=s[8],S=s[12],U=s[1],R=s[5],N=s[9],O=s[13],I=s[2],B=s[6],G=s[10],D=s[14],Z=s[3],Q=s[7],at=s[11],nt=s[15];return r[0]=o*T+a*U+l*I+c*Z,r[4]=o*E+a*R+l*B+c*Q,r[8]=o*y+a*N+l*G+c*at,r[12]=o*S+a*O+l*D+c*nt,r[1]=h*T+f*U+u*I+d*Z,r[5]=h*E+f*R+u*B+d*Q,r[9]=h*y+f*N+u*G+d*at,r[13]=h*S+f*O+u*D+d*nt,r[2]=p*T+v*U+g*I+m*Z,r[6]=p*E+v*R+g*B+m*Q,r[10]=p*y+v*N+g*G+m*at,r[14]=p*S+v*O+g*D+m*nt,r[3]=x*T+_*U+M*I+A*Z,r[7]=x*E+_*R+M*B+A*Q,r[11]=x*y+_*N+M*G+A*at,r[15]=x*S+_*O+M*D+A*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*d-c*u,_=a*d-c*f,M=a*u-l*f,A=o*d-c*h,T=o*u-l*h,E=o*f-a*h;return e*(v*x-g*_+m*M)-i*(p*x-g*A+m*T)+s*(p*_-v*A+m*E)-r*(p*M-v*T+g*E)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*a-i*o,_=e*l-s*o,M=e*c-r*o,A=i*l-s*a,T=i*c-r*a,E=s*c-r*l,y=h*v-f*p,S=h*g-u*p,U=h*m-d*p,R=f*g-u*v,N=f*m-d*v,O=u*m-d*g,I=x*O-_*N+M*R+A*U-T*S+E*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=(a*O-l*N+c*R)*B,t[1]=(s*N-i*O-r*R)*B,t[2]=(v*E-g*T+m*A)*B,t[3]=(u*T-f*E-d*A)*B,t[4]=(l*U-o*O-c*S)*B,t[5]=(e*O-s*U+r*S)*B,t[6]=(g*M-p*E-m*_)*B,t[7]=(h*E-u*M+d*_)*B,t[8]=(o*N-a*U+c*y)*B,t[9]=(i*U-e*N-r*y)*B,t[10]=(p*T-v*M+m*x)*B,t[11]=(f*M-h*T-d*x)*B,t[12]=(a*S-o*R-l*y)*B,t[13]=(e*R-i*S+s*y)*B,t[14]=(v*_-p*A-g*x)*B,t[15]=(h*A-f*_+u*x)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,g=o*f,m=a*f,x=l*c,_=l*h,M=l*f,A=i.x,T=i.y,E=i.z;return s[0]=(1-(v+m))*A,s[1]=(d+M)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(u+m))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(p+_)*E,s[9]=(g-x)*E,s[10]=(1-(u+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ko.set(s[0],s[1],s[2]).length(),a=Ko.set(s[4],s[5],s[6]).length(),l=Ko.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let c=1/o,h=1/a,f=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,e.setFromRotationMatrix(Ci),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ii,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Ii)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ll)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ii,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Ii)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ll)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ko=new P,Ci=new Ce,xM=new P(0,0,0),vM=new P(1,1,1),js=new P,dh=new P,ei=new P,Qx=new Ce,Jx=new ns,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qx,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jx.setFromEuler(this),this.setFromQuaternion(Jx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Ul=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yM=0,Kx=new P,ta=new ns,ws=new Ce,fh=new P,xl=new P,_M=new P,MM=new ns,tv=new P(1,0,0),ev=new P(0,1,0),nv=new P(0,0,1),iv={type:"added"},bM={type:"removed"},ea={type:"childadded",child:null},Ep={type:"childremoved",child:null},Dn=class n extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Di,i=new ns,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ne}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(tv,t)}rotateY(t){return this.rotateOnAxis(ev,t)}rotateZ(t){return this.rotateOnAxis(nv,t)}translateOnAxis(t,e){return Kx.copy(t).applyQuaternion(this.quaternion),this.position.add(Kx.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tv,t)}translateY(t){return this.translateOnAxis(ev,t)}translateZ(t){return this.translateOnAxis(nv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fh.copy(t):fh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(xl,fh,this.up):ws.lookAt(fh,xl,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(ws),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iv),ea.child=t,this.dispatchEvent(ea),ea.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bM),Ep.child=t,this.dispatchEvent(Ep),Ep.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iv),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,t,_M),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,MM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new P(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wM={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ty={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},ph={h:0,s:0,l:0};function Cp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=wm(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Cp(o,r,t+1/3),this.g=Cp(o,r,t),this.b=Cp(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let i=ty[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return fe.workingToColorSpace(Mn.copy(this),t),Math.round(ae(Mn.r*255,0,255))*65536+Math.round(ae(Mn.g*255,0,255))*256+Math.round(ae(Mn.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Mn.copy(this),e);let i=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=ii){fe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,s=Mn.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qs),this.setHSL(Qs.h+t,Qs.s+e,Qs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qs),t.getHSL(ph);let i=Al(Qs.h,ph.h,e),s=Al(Qs.s,ph.s,e),r=Al(Qs.l,ph.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Qt;Qt.NAMES=ty;var is=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new P,Ss=new P,Rp=new P,As=new P,na=new P,ia=new P,sv=new P,Lp=new P,Pp=new P,Ip=new P,Dp=new Oe,Fp=new Oe,Up=new Oe,nr=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ri.subVectors(s,e),Ss.subVectors(i,e),Rp.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(Ss),l=Ri.dot(Rp),c=Ss.dot(Ss),h=Ss.dot(Rp),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,As)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,As.x),l.addScaledVector(o,As.y),l.addScaledVector(a,As.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Dp.setScalar(0),Fp.setScalar(0),Up.setScalar(0),Dp.fromBufferAttribute(t,e),Fp.fromBufferAttribute(t,i),Up.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dp,r.x),o.addScaledVector(Fp,r.y),o.addScaledVector(Up,r.z),o}static isFrontFacing(t,e,i,s){return Ri.subVectors(i,e),Ss.subVectors(t,e),Ri.cross(Ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Ri.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;na.subVectors(s,i),ia.subVectors(r,i),Lp.subVectors(t,i);let l=na.dot(Lp),c=ia.dot(Lp);if(l<=0&&c<=0)return e.copy(i);Pp.subVectors(t,s);let h=na.dot(Pp),f=ia.dot(Pp);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(na,o);Ip.subVectors(t,r);let d=na.dot(Ip),p=ia.dot(Ip);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ia,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return sv.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(sv,a);let m=1/(g+v+u);return o=v*m,a=u*m,e.copy(i).addScaledVector(na,o).addScaledVector(ia,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mh.copy(i.boundingBox)),mh.applyMatrix4(t.matrixWorld),this.union(mh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vl),gh.subVectors(this.max,vl),sa.subVectors(t.a,vl),ra.subVectors(t.b,vl),oa.subVectors(t.c,vl),Js.subVectors(ra,sa),Ks.subVectors(oa,ra),Nr.subVectors(sa,oa);let e=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-Nr.z,Nr.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,Nr.z,0,-Nr.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-Nr.y,Nr.x,0];return!Np(e,sa,ra,oa,gh)||(e=[1,0,0,0,1,0,0,0,1],!Np(e,sa,ra,oa,gh))?!1:(xh.crossVectors(Js,Ks),e=[xh.x,xh.y,xh.z],Np(e,sa,ra,oa,gh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new P,new P,new P,new P,new P,new P,new P,new P],Li=new P,mh=new ss,sa=new P,ra=new P,oa=new P,Js=new P,Ks=new P,Nr=new P,vl=new P,gh=new P,xh=new P,kr=new P;function Np(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){kr.fromArray(n,r);let a=s.x*Math.abs(kr.x)+s.y*Math.abs(kr.y)+s.z*Math.abs(kr.z),l=t.dot(kr),c=e.dot(kr),h=i.dot(kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new P,vh=new ht,SM=0,$t=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vh.fromBufferAttribute(this,e),vh.applyMatrix3(t),this.setXY(e,vh.x,vh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qh&&(t.usage=this.usage),t}};var Nl=class extends $t{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var kl=class extends $t{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends $t{constructor(t,e,i){super(new Float32Array(t),e,i)}},AM=new ss,yl=new P,kp=new P,Ps=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):AM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yl.subVectors(t,this.center);let e=yl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yl.copy(t.center).add(kp)),this.expandByPoint(yl.copy(t.center).sub(kp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},TM=0,mi=new Ce,Bp=new Dn,aa=new P,ni=new ss,_l=new ss,cn=new P,le=class n extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TM++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(j3(t)?kl:Nl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Bp.lookAt(t),Bp.updateMatrix(),this.applyMatrix4(Bp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_l.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(ni.min,_l.min),ni.expandByPoint(cn),cn.addVectors(ni.max,_l.max),ni.expandByPoint(cn)):(ni.expandByPoint(_l.min),ni.expandByPoint(_l.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(aa.fromBufferAttribute(t,c),cn.add(aa)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new P,l[y]=new P;let c=new P,h=new P,f=new P,u=new ht,d=new ht,p=new ht,v=new P,g=new P;function m(y,S,U){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,U),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,U),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[y].add(v),a[S].add(v),a[U].add(v),l[y].add(g),l[S].add(g),l[U].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,S=x.length;y<S;++y){let U=x[y],R=U.start,N=U.count;for(let O=R,I=R+N;O<I;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new P,M=new P,A=new P,T=new P;function E(y){A.fromBufferAttribute(s,y),T.copy(A);let S=a[y];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),M.crossVectors(T,S);let R=M.dot(l[y])<0?-1:1;o.setXYZW(y,_.x,_.y,_.z,R)}for(let y=0,S=x.length;y<S;++y){let U=x[y],R=U.start,N=U.count;for(let O=R,I=R+N;O<I;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new $t(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new P,ga=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Il("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $t(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Il("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},EM=0,Is=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Vr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=zh,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==Rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oh&&(i.blendSrc=this.blendSrc),this.blendDst!==zh&&(i.blendDst=this.blendDst),this.blendEquation!==ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Es=new P,Op=new P,yh=new P,tr=new P,zp=new P,_h=new P,Gp=new P,Bl=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Op.copy(t).add(e).multiplyScalar(.5),yh.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(Op);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yh),a=tr.dot(this.direction),l=-tr.dot(yh),c=tr.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Op).addScaledVector(yh,u),d}intersectSphere(t,e){Es.subVectors(t.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,i,s,r){zp.subVectors(e,t),_h.subVectors(i,t),Gp.crossVectors(zp,_h);let o=this.direction.dot(Gp),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;tr.subVectors(this.origin,t);let l=a*this.direction.dot(_h.crossVectors(tr,_h));if(l<0)return null;let c=a*this.direction.dot(zp.cross(tr));if(c<0||l+c>o)return null;let h=-a*tr.dot(Gp);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rv=new Ce,Br=new Bl,Mh=new Ps,ov=new P,bh=new P,wh=new P,Sh=new P,Vp=new P,Ah=new P,av=new P,Th=new P,pe=class extends Dn{constructor(t=new le,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ah.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Vp.fromBufferAttribute(f,t),o?Ah.addScaledVector(Vp,h):Ah.addScaledVector(Vp.sub(e),h))}e.add(Ah)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mh.copy(i.boundingSphere),Mh.applyMatrix4(r),Br.copy(t.ray).recast(t.near),!(Mh.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Mh,ov)===null||Br.origin.distanceToSquared(ov)>(t.far-t.near)**2))&&(rv.copy(r).invert(),Br.copy(t.ray).applyMatrix4(rv),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Br)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=_;M<A;M+=3){let T=a.getX(M),E=a.getX(M+1),y=a.getX(M+2);s=Eh(this,m,t,i,c,h,f,T,E,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);s=Eh(this,o,t,i,c,h,f,x,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=x,A=_;M<A;M+=3){let T=M,E=M+1,y=M+2;s=Eh(this,m,t,i,c,h,f,T,E,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=g,_=g+1,M=g+2;s=Eh(this,o,t,i,c,h,f,x,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function CM(n,t,e,i,s,r,o,a){let l;if(t.side===mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Rs,a),l===null)return null;Th.copy(a),Th.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Th);return c<e.near||c>e.far?null:{distance:c,point:Th.clone(),object:n}}function Eh(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,bh),n.getVertexPosition(l,wh),n.getVertexPosition(c,Sh);let h=CM(n,t,e,i,bh,wh,Sh,av);if(h){let f=new P;nr.getBarycoord(av,bh,wh,Sh,f),s&&(h.uv=nr.getInterpolatedAttribute(s,a,l,c,f,new ht)),r&&(h.uv1=nr.getInterpolatedAttribute(r,a,l,c,f,new ht)),o&&(h.normal=nr.getInterpolatedAttribute(o,a,l,c,f,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};nr.getNormal(bh,wh,Sh,u.normal),h.face=u,h.barycoord=f}return h}var Ol=class extends On{constructor(t=null,e=1,i=1,s,r,o,a,l,c=qe,h=qe,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xa=class extends $t{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},la=new Ce,lv=new Ce,Ch=[],cv=new ss,RM=new Ce,Ml=new pe,bl=new Ps,va=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xa(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,RM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,la),cv.copy(t.boundingBox).applyMatrix4(la),this.boundingBox.union(cv)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,la),bl.copy(t.boundingSphere).applyMatrix4(la),this.boundingSphere.union(bl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(i),t.ray.intersectsSphere(bl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,la),lv.multiplyMatrices(i,la),Ml.matrixWorld=lv,Ml.raycast(t,Ch);for(let o=0,a=Ch.length;o<a;o++){let l=Ch[o];l.instanceId=r,l.object=this,e.push(l)}Ch.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ol(new Float32Array(s*this.count),s,this.count,Lu,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hp=new P,LM=new P,PM=new ne,Ji=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Hp.subVectors(i,e).cross(LM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Hp),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||PM.getNormalMatrix(t),s=this.coplanarPoint(Hp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new Ps,IM=new ht(.5,.5),Rh=new P,zl=class{constructor(t=new Ji,e=new Ji,i=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,m-p,A-x).normalize(),s[1].setComponents(c+o,d+h,m+p,A+x).normalize(),s[2].setComponents(c+a,d+f,m+v,A+_).normalize(),s[3].setComponents(c-a,d-f,m-v,A-_).normalize(),i)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,A-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,A-M).normalize(),e===Ii)s[5].setComponents(c+l,d+u,m+g,A+M).normalize();else if(e===Ll)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(t){Or.center.set(0,0,0);let e=IM.distanceTo(t.center);return Or.radius=.7071067811865476+e,Or.applyMatrix4(t.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Rh.x=s.normal.x>0?t.max.x:t.min.x,Rh.y=s.normal.y>0?t.max.y:t.min.y,Rh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eu=class extends Is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hv=new Ce,Jp=new Bl,Lh=new Ps,Ph=new P,Ye=class extends Dn{constructor(t=new le,e=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lh.copy(i.boundingSphere),Lh.applyMatrix4(s),Lh.radius+=r,t.ray.intersectsSphere(Lh)===!1)return;hv.copy(s).invert(),Jp.copy(t.ray).applyMatrix4(hv);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);Ph.fromBufferAttribute(f,g),uv(Ph,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Ph.fromBufferAttribute(f,p),uv(Ph,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uv(n,t,e,i,s,r,o){let a=Jp.distanceSqToPoint(n);if(a<e){let l=new P;Jp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gl=class extends On{constructor(t=[],e=hr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var sr=class extends On{constructor(t,e,i=Ui,s,r,o,a=qe,l=qe,c,h=es,f=1){if(h!==es&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nu=class extends sr{constructor(t,e=Ui,i=hr,s,r,o=qe,a=qe,l,c=es){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vl=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rs=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(f,2));function p(v,g,m,x,_,M,A,T,E,y,S){let U=M/E,R=A/y,N=M/2,O=A/2,I=T/2,B=E+1,G=y+1,D=0,Z=0,Q=new P;for(let at=0;at<G;at++){let nt=at*R-O;for(let st=0;st<B;st++){let Gt=st*U-N;Q[v]=Gt*x,Q[g]=nt*_,Q[m]=I,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(st/E),f.push(1-at/y),D+=1}}for(let at=0;at<y;at++)for(let nt=0;nt<E;nt++){let st=u+nt+B*at,Gt=u+nt+B*(at+1),te=u+(nt+1)+B*(at+1),re=u+(nt+1)+B*at;l.push(st,Gt,re),l.push(Gt,te,re),Z+=6}a.addGroup(d,Z,S),d+=Z,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ya=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=i/2,m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(d,2));function x(){let M=new P,A=new P,T=0,E=(e-t)/i;for(let y=0;y<=r;y++){let S=[],U=y/r,R=U*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,I=O*l+a,B=Math.sin(I),G=Math.cos(I);A.x=R*B,A.y=-U*i+g,A.z=R*G,f.push(A.x,A.y,A.z),M.set(B,E,G).normalize(),u.push(M.x,M.y,M.z),d.push(O,1-U),S.push(p++)}v.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){let U=v[S][y],R=v[S+1][y],N=v[S+1][y+1],O=v[S][y+1];(t>0||S!==0)&&(h.push(U,R,O),T+=3),(e>0||S!==r-1)&&(h.push(R,N,O),T+=3)}c.addGroup(m,T,0),m+=T}function _(M){let A=p,T=new ht,E=new P,y=0,S=M===!0?t:e,U=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*U,0),u.push(0,U,0),d.push(.5,.5),p++;let R=p;for(let N=0;N<=s;N++){let I=N/s*l+a,B=Math.cos(I),G=Math.sin(I);E.x=S*G,E.y=g*U,E.z=S*B,f.push(E.x,E.y,E.z),u.push(0,U,0),T.x=B*.5+.5,T.y=G*.5*U+.5,d.push(T.x,T.y),p++}for(let N=0;N<s;N++){let O=A+N,I=R+N;M===!0?h.push(I,I+1,O):h.push(I+1,I,O),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var iu=class n extends le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new P,M=new P,A=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],M),d(e[T+2],A),l(_,M,A,x)}function l(x,_,M,A){let T=A+1,E=[];for(let y=0;y<=T;y++){E[y]=[];let S=x.clone().lerp(M,y/T),U=_.clone().lerp(M,y/T),R=T-y;for(let N=0;N<=R;N++)N===0&&y===T?E[y][N]=S:E[y][N]=S.clone().lerp(U,N/R)}for(let y=0;y<T;y++)for(let S=0;S<2*(T-y)-1;S++){let U=Math.floor(S/2);S%2===0?(u(E[y][U+1]),u(E[y+1][U]),u(E[y][U])):(u(E[y][U+1]),u(E[y+1][U+1]),u(E[y+1][U]))}}function c(x){let _=new P;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let x=new P;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let M=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(M,1-A)}p(),f()}function f(){for(let x=0;x<o.length;x+=6){let _=o[x+0],M=o[x+2],A=o[x+4],T=Math.max(_,M,A),E=Math.min(_,M,A);T>.9&&E<.1&&(_<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let x=new P,_=new P,M=new P,A=new P,T=new ht,E=new ht,y=new ht;for(let S=0,U=0;S<r.length;S+=9,U+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[U+0],o[U+1]),E.set(o[U+2],o[U+3]),y.set(o[U+4],o[U+5]),A.copy(x).add(_).add(M).divideScalar(3);let R=g(A);v(T,U+0,x,R),v(E,U+2,_,R),v(y,U+4,M,R)}}function v(x,_,M,A){A<0&&x.x===1&&(o[_]=x.x-1),M.x===0&&M.z===0&&(o[_]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,s=[],r=[],o=[],a=new P,l=new Ce;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_a=class extends si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},su=class extends _a{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ih=new P,Wp=new Sm,Xp=new Sm,qp=new Sm,Ma=class extends si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ih.subVectors(s[0],s[1]).add(s[0]),c=Ih);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ih.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Wp.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),Xp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),qp.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Wp.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Xp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),qp.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Wp.calc(l),Xp.calc(l),qp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dv(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function DM(n,t){let e=1-n;return e*e*t}function FM(n,t){return 2*(1-n)*n*t}function UM(n,t){return n*n*t}function Tl(n,t,e,i){return DM(n,t)+FM(n,e)+UM(n,i)}function NM(n,t){let e=1-n;return e*e*e*t}function kM(n,t){let e=1-n;return 3*e*e*n*t}function BM(n,t){return 3*(1-n)*n*n*t}function OM(n,t){return n*n*n*t}function El(n,t,e,i,s){return NM(n,t)+kM(n,e)+BM(n,i)+OM(n,s)}var Hl=class extends si{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(t,s.x,r.x,o.x,a.x),El(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ru=class extends si{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(t,s.x,r.x,o.x,a.x),El(t,s.y,r.y,o.y,a.y),El(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends si{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ou=class extends si{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends si{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(t,s.x,r.x,o.x),Tl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},au=class extends si{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(t,s.x,r.x,o.x),Tl(t,s.y,r.y,o.y),Tl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(dv(a,l.x,c.x,h.x,f.x),dv(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Kp=Object.freeze({__proto__:null,ArcCurve:su,CatmullRomCurve3:Ma,CubicBezierCurve:Hl,CubicBezierCurve3:ru,EllipseCurve:_a,LineCurve:Wl,LineCurve3:ou,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:au,SplineCurve:ql}),lu=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kp[s.type]().fromJSON(s))}return this}},qr=class extends lu{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wl(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xl(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Hl(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ql(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new _a(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ba=class extends qr{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new qr().fromJSON(s))}return this}};function zM(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ey(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=XM(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Yl(r,o,e,a,l,c,0),o}function ey(n,t,e,i,s){let r;if(s===nb(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=fv(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=fv(o/i|0,n[o],n[o+1],r);return r&&wa(r,r.next)&&(Zl(r),r=r.next),r}function Yr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wa(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Zl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Yl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&jM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?VM(n,i,s,r):GM(n)){t.push(l.i,n.i,c.i),Zl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=HM(Yr(n),t),Yl(n,t,e,i,s,r,2)):o===2&&WM(n,t,e,i,s,r):Yl(Yr(n),t,e,i,s,r,1);break}}}function GM(n){let t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&wl(s,a,r,l,o,c,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function VM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Fe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),v=Math.max(a,l,c),g=Math.max(h,f,u),m=tm(d,p,t,e,i),x=tm(v,g,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=m&&M&&M.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&wl(a,h,l,f,c,u,_.x,_.y)&&Fe(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&wl(a,h,l,f,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&wl(a,h,l,f,c,u,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&wl(a,h,l,f,c,u,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function HM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!wa(i,s)&&iy(i,e,e.next,s)&&$l(i,s)&&$l(s,i)&&(t.push(i.i,e.i,s.i),Zl(e),Zl(e.next),e=n=s),e=e.next}while(e!==n);return Yr(e)}function WM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&KM(o,a)){let l=sy(o,a);o=Yr(o,o.next),l=Yr(l,l.next),Yl(o,t,e,i,s,r,0),Yl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function XM(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ey(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(JM(c))}s.sort(qM);for(let r=0;r<s.length;r++)e=YM(s[r],e);return e}function qM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function YM(n,t){let e=$M(n,t);if(!e)return t;let i=sy(e,n);return Yr(i,i.next),Yr(e,e.next)}function $M(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(wa(n,e))return e;do{if(wa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ny(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);$l(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&ZM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function ZM(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function jM(n,t,e,i){let s=n;do s.z===0&&(s.z=tm(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,QM(s)}function QM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function tm(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function JM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ny(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function wl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ny(n,t,e,i,s,r,o,a)}function KM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tb(n,t)&&($l(n,t)&&$l(t,n)&&eb(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||wa(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wa(n,t){return n.x===t.x&&n.y===t.y}function iy(n,t,e,i){let s=Fh(Fe(n,t,e)),r=Fh(Fe(n,t,i)),o=Fh(Fe(e,i,n)),a=Fh(Fe(e,i,t));return!!(s!==r&&o!==a||s===0&&Dh(n,e,t)||r===0&&Dh(n,i,t)||o===0&&Dh(e,n,i)||a===0&&Dh(e,t,i))}function Dh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fh(n){return n>0?1:n<0?-1:0}function tb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&iy(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $l(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function eb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function sy(n,t){let e=em(n.i,n.x,n.y),i=em(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fv(n,t,e,i){let s=em(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Zl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function em(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nb(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var nm=class{static triangulate(t,e,i=2){return zM(t,e,i)}},Gr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pv(t),mv(i,t);let o=t.length;e.forEach(pv);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mv(i,e[l]);let a=nm.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pv(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mv(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var jl=class n extends le{constructor(t=new ba([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:ib,_,M=!1,A,T,E,y;if(m){_=m.getSpacedPoints(h),M=!0,u=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,tt),T=new P,E=new P,y=new P}u||(g=0,d=0,p=0,v=0);let S=a.extractPoints(c),U=S.shape,R=S.holes;if(!Gr.isClockWise(U)){U=U.reverse();for(let tt=0,rt=R.length;tt<rt;tt++){let et=R[tt];Gr.isClockWise(et)&&(R[tt]=et.reverse())}}function O(tt){let et=10000000000000001e-36,gt=tt[0];for(let L=1;L<=tt.length;L++){let Dt=L%tt.length,xt=tt[Dt],Vt=xt.x-gt.x,ut=xt.y-gt.y,C=Vt*Vt+ut*ut,b=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(gt.x),Math.abs(gt.y)),V=et*b*b;if(C<=V){tt.splice(Dt,1),L--;continue}gt=xt}}O(U),R.forEach(O);let I=R.length,B=U;for(let tt=0;tt<I;tt++){let rt=R[tt];U=U.concat(rt)}function G(tt,rt,et){return rt||Zt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(rt,et)}let D=U.length;function Z(tt,rt,et){let gt,L,Dt,xt=tt.x-rt.x,Vt=tt.y-rt.y,ut=et.x-tt.x,C=et.y-tt.y,b=xt*xt+Vt*Vt,V=xt*C-Vt*ut;if(Math.abs(V)>Number.EPSILON){let q=Math.sqrt(b),K=Math.sqrt(ut*ut+C*C),Y=rt.x-Vt/q,wt=rt.y+xt/q,pt=et.x-C/K,Pt=et.y+ut/K,Xt=((pt-Y)*C-(Pt-wt)*ut)/(xt*C-Vt*ut);gt=Y+xt*Xt-tt.x,L=wt+Vt*Xt-tt.y;let it=gt*gt+L*L;if(it<=2)return new ht(gt,L);Dt=Math.sqrt(it/2)}else{let q=!1;xt>Number.EPSILON?ut>Number.EPSILON&&(q=!0):xt<-Number.EPSILON?ut<-Number.EPSILON&&(q=!0):Math.sign(Vt)===Math.sign(C)&&(q=!0),q?(gt=-Vt,L=xt,Dt=Math.sqrt(b)):(gt=xt,L=Vt,Dt=Math.sqrt(b/2))}return new ht(gt/Dt,L/Dt)}let Q=[];for(let tt=0,rt=B.length,et=rt-1,gt=tt+1;tt<rt;tt++,et++,gt++)et===rt&&(et=0),gt===rt&&(gt=0),Q[tt]=Z(B[tt],B[et],B[gt]);let at=[],nt,st=Q.concat();for(let tt=0,rt=I;tt<rt;tt++){let et=R[tt];nt=[];for(let gt=0,L=et.length,Dt=L-1,xt=gt+1;gt<L;gt++,Dt++,xt++)Dt===L&&(Dt=0),xt===L&&(xt=0),nt[gt]=Z(et[gt],et[Dt],et[xt]);at.push(nt),st=st.concat(nt)}let Gt;if(g===0)Gt=Gr.triangulateShape(B,R);else{let tt=[],rt=[];for(let et=0;et<g;et++){let gt=et/g,L=d*Math.cos(gt*Math.PI/2),Dt=p*Math.sin(gt*Math.PI/2)+v;for(let xt=0,Vt=B.length;xt<Vt;xt++){let ut=G(B[xt],Q[xt],Dt);Wt(ut.x,ut.y,-L),gt===0&&tt.push(ut)}for(let xt=0,Vt=I;xt<Vt;xt++){let ut=R[xt];nt=at[xt];let C=[];for(let b=0,V=ut.length;b<V;b++){let q=G(ut[b],nt[b],Dt);Wt(q.x,q.y,-L),gt===0&&C.push(q)}gt===0&&rt.push(C)}}Gt=Gr.triangulateShape(tt,rt)}let te=Gt.length,re=p+v;for(let tt=0;tt<D;tt++){let rt=u?G(U[tt],st[tt],re):U[tt];M?(E.copy(A.normals[0]).multiplyScalar(rt.x),T.copy(A.binormals[0]).multiplyScalar(rt.y),y.copy(_[0]).add(E).add(T),Wt(y.x,y.y,y.z)):Wt(rt.x,rt.y,0)}for(let tt=1;tt<=h;tt++)for(let rt=0;rt<D;rt++){let et=u?G(U[rt],st[rt],re):U[rt];M?(E.copy(A.normals[tt]).multiplyScalar(et.x),T.copy(A.binormals[tt]).multiplyScalar(et.y),y.copy(_[tt]).add(E).add(T),Wt(y.x,y.y,y.z)):Wt(et.x,et.y,f/h*tt)}for(let tt=g-1;tt>=0;tt--){let rt=tt/g,et=d*Math.cos(rt*Math.PI/2),gt=p*Math.sin(rt*Math.PI/2)+v;for(let L=0,Dt=B.length;L<Dt;L++){let xt=G(B[L],Q[L],gt);Wt(xt.x,xt.y,f+et)}for(let L=0,Dt=R.length;L<Dt;L++){let xt=R[L];nt=at[L];for(let Vt=0,ut=xt.length;Vt<ut;Vt++){let C=G(xt[Vt],nt[Vt],gt);M?Wt(C.x,C.y+_[h-1].y,_[h-1].x+et):Wt(C.x,C.y,f+et)}}}J(),dt();function J(){let tt=s.length/3;if(u){let rt=0,et=D*rt;for(let gt=0;gt<te;gt++){let L=Gt[gt];Ut(L[2]+et,L[1]+et,L[0]+et)}rt=h+g*2,et=D*rt;for(let gt=0;gt<te;gt++){let L=Gt[gt];Ut(L[0]+et,L[1]+et,L[2]+et)}}else{for(let rt=0;rt<te;rt++){let et=Gt[rt];Ut(et[2],et[1],et[0])}for(let rt=0;rt<te;rt++){let et=Gt[rt];Ut(et[0]+D*h,et[1]+D*h,et[2]+D*h)}}i.addGroup(tt,s.length/3-tt,0)}function dt(){let tt=s.length/3,rt=0;ft(B,rt),rt+=B.length;for(let et=0,gt=R.length;et<gt;et++){let L=R[et];ft(L,rt),rt+=L.length}i.addGroup(tt,s.length/3-tt,1)}function ft(tt,rt){let et=tt.length;for(;--et>=0;){let gt=et,L=et-1;L<0&&(L=tt.length-1);for(let Dt=0,xt=h+g*2;Dt<xt;Dt++){let Vt=D*Dt,ut=D*(Dt+1),C=rt+gt+Vt,b=rt+L+Vt,V=rt+L+ut,q=rt+gt+ut;Lt(C,b,V,q)}}}function Wt(tt,rt,et){l.push(tt),l.push(rt),l.push(et)}function Ut(tt,rt,et){he(tt),he(rt),he(et);let gt=s.length/3,L=x.generateTopUV(i,s,gt-3,gt-2,gt-1);Jt(L[0]),Jt(L[1]),Jt(L[2])}function Lt(tt,rt,et,gt){he(tt),he(rt),he(gt),he(rt),he(et),he(gt);let L=s.length/3,Dt=x.generateSideWallUV(i,s,L-6,L-3,L-2,L-1);Jt(Dt[0]),Jt(Dt[1]),Jt(Dt[3]),Jt(Dt[1]),Jt(Dt[2]),Jt(Dt[3])}function he(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Jt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sb(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kp[s.type]().fromJSON(s)),new n(i,t.options)}},ib={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-f),new ht(u,1-p),new ht(v,1-m)]:[new ht(a,1-l),new ht(h,1-f),new ht(d,1-p),new ht(g,1-m)]}};function sb(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ql=class n extends iu{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Jl=class n extends le{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new P,u=new ht,d=new P,p=new P,v=new P,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=e;x++){let _=i+x*h*s,M=Math.sin(_),A=Math.cos(_);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*M,f.y=t[T].y,f.z=t[T].x*A,o.push(f.x,f.y,f.z),u.x=x/e,u.y=T/(t.length-1),a.push(u.x,u.y);let E=l[3*T+0]*M,y=l[3*T+1],S=l[3*T+0]*A;c.push(E,y,S)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,A=M,T=M+t.length,E=M+t.length+1,y=M+1;r.push(A,T,y),r.push(E,y,T)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var wn=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*u-o;for(let _=0;_<c;_++){let M=_*f-r;p.push(M,-x,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let _=x+c*m,M=x+c*(m+1),A=x+1+c*(m+1),T=x+1+c*m;d.push(_,M,T),d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var rr=class n extends le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],_=m/i,M=0;m===0&&o===0?M=.5/e:m===i&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let T=A/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(T+M,1-_),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let _=h[m][x+1],M=h[m][x],A=h[m+1][x],T=h[m+1][x+1];(m!==0||o>0)&&d.push(_,M,T),(m!==i-1||l<Math.PI)&&d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sa=class n extends le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,p=new P;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,_=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(m,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function eo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=eo(n[e]);for(let s in i)t[s]=i[s]}return t}function rb(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Am(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var ry={clone:eo,merge:An},ob=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,se=class extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ob,this.fragmentShader=ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=rb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cu=class extends se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$r=class extends Is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bm,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zr=class extends $r{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var hu=class extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uu=class extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Uh(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var or=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},du=class extends or{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$p,endingEnd:$p}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zp:r=t,a=2*e-i;break;case jp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zp:o=t,l=2*i-e;break;case jp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,x=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,M=d*g-d*v;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+x*o[c+A]+_*o[l+A]+M*o[f+A];return r}},fu=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},pu=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mu=class extends or{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let v=(i-e)/(s-e),g=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*v;return r}let d=a*2,p=t-1;for(let v=0;v!==a;++v){let g=o[c+v],m=o[l+v],x=p*d+v*2,_=u[x],M=u[x+1],A=t*d+v*2,T=f[A],E=f[A+1],y=(i-e)/(s-e),S,U,R,N,O;for(let I=0;I<8;I++){S=y*y,U=S*y,R=1-y,N=R*R,O=N*R;let G=O*e+3*N*y*_+3*R*S*T+U*s-i;if(Math.abs(G)<1e-10)break;let D=3*N*(_-e)+6*R*y*(T-_)+3*S*(s-T);if(Math.abs(D)<1e-10)break;y=y-G/D,y=Math.max(0,Math.min(1,y))}r[v]=O*g+3*N*y*M+3*R*S*E+U*m}return r}},ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uh(e,this.TimeBufferType),this.values=Uh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Uh(t.times,Array),values:Uh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Cl:e=this.InterpolantFactoryMethodDiscrete;break;case jh:e=this.InterpolantFactoryMethodLinear;break;case Bh:e=this.InterpolantFactoryMethodSmooth;break;case Yp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cl;case this.InterpolantFactoryMethodLinear:return jh;case this.InterpolantFactoryMethodSmooth:return Bh;case this.InterpolantFactoryMethodBezier:return Yp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Q3(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=jh;var ar=class extends ri{constructor(t,e,i){super(t,e,i)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Cl;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};gu.prototype.ValueTypeName="color";var xu=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};xu.prototype.ValueTypeName="number";var vu=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ns.slerpFlat(r,0,o,c-a,o,c,l);return r}},Kl=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vu(this.times,this.values,this.getValueSize(),t)}};Kl.prototype.ValueTypeName="quaternion";Kl.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends ri{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Cl;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};yu.prototype.ValueTypeName="vector";var _u=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},oy=new _u,Mu=class{constructor(t){this.manager=t!==void 0?t:oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nh=new P,kh=new ns,Qi=new P,jr=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nh,kh,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,kh,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Nh,kh,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nh,kh,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},er=new P,gv=new ht,xv=new ht,bn=class extends jr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(er.x,er.y).multiplyScalar(-t/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-t/er.z)}getViewSize(t,e){return this.getViewBounds(t,gv,xv),e.subVectors(xv,gv)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tc=class extends jr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var cr=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ca=-90,ha=1,bu=class extends Dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(ca,ha,t,e);s.layers=this.layers,this.add(s);let r=new bn(ca,ha,t,e);r.layers=this.layers,this.add(r);let o=new bn(ca,ha,t,e);o.layers=this.layers,this.add(o);let a=new bn(ca,ha,t,e);a.layers=this.layers,this.add(a);let l=new bn(ca,ha,t,e);l.layers=this.layers,this.add(l);let c=new bn(ca,ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},wu=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Tm="\\[\\]\\.:\\/",lb=new RegExp("["+Tm+"]","g"),Em="[^"+Tm+"]",cb="[^"+Tm.replace("\\.","")+"]",hb=/((?:WC+[\/:])*)/.source.replace("WC",Em),ub=/(WCOD+)?/.source.replace("WCOD",cb),db=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Em),fb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Em),pb=new RegExp("^"+hb+ub+db+fb+"$"),mb=["material","materials","bones","map"],im=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lb,"")}static parseTrackName(t){let e=pb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=im;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cC=new Float32Array(1);var ec=class extends Xr{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function Cm(n,t,e,i){let s=gb(i);switch(e){case _m:return n*t;case Lu:return n*t/s.components*s.byteLength;case Pu:return n*t/s.components*s.byteLength;case Jr:return n*t*2/s.components*s.byteLength;case Iu:return n*t*2/s.components*s.byteLength;case Mm:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case Du:return n*t*4/s.components*s.byteLength;case rc:case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ac:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uu:case ku:return Math.max(n,16)*Math.max(t,8)/4;case Fu:case Nu:return Math.max(n,8)*Math.max(t,8)/2;case Bu:case Ou:case Gu:case Vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zu:case Hu:case Wu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $u:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ju:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case td:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ed:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case id:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case rd:case od:case ad:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ld:case cd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hd:case ud:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gb(n){switch(n){case oi:case gm:return{byteLength:1,components:1};case Ta:case xm:case vi:return{byteLength:2,components:1};case Cu:case Ru:return{byteLength:2,components:4};case Ui:case Eu:case xi:return{byteLength:4,components:1};case vm:case ym:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Ry(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Mb(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wb=`#ifdef USE_ALPHAHASH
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
#endif`,Sb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cb=`#ifdef USE_AOMAP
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
#endif`,Rb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lb=`#ifdef USE_BATCHING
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
#endif`,Pb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ib=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Db=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ub=`#ifdef USE_IRIDESCENCE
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
#endif`,Nb=`#ifdef USE_BUMPMAP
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
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xb=`#define PI 3.141592653589793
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
} // validated`,qb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yb=`vec3 transformedNormal = objectNormal;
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
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tw=`#ifdef USE_ENVMAP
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
#endif`,ew=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,nw=`#ifdef USE_ENVMAP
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
#endif`,iw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sw=`#ifdef USE_ENVMAP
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
#endif`,rw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ow=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cw=`#ifdef USE_GRADIENTMAP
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
}`,hw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fw=`uniform bool receiveShadow;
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
#endif`,pw=`#ifdef USE_ENVMAP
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
#endif`,mw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yw=`PhysicalMaterial material;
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
#endif`,_w=`uniform sampler2D dfgLUT;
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
}`,Mw=`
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
#endif`,bw=`#if defined( RE_IndirectDiffuse )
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
#endif`,ww=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Aw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ew=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pw=`#if defined( USE_POINTS_UV )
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
#endif`,Iw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kw=`#ifdef USE_MORPHTARGETS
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
#endif`,Bw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ow=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ww=`#ifdef USE_NORMALMAP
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
#endif`,Xw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$w=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oS=`float getShadowMask() {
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
}`,aS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lS=`#ifdef USE_SKINNING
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
#endif`,cS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hS=`#ifdef USE_SKINNING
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
#endif`,uS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#ifdef USE_TRANSMISSION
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bS=`uniform sampler2D t2D;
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ES=`#include <common>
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
}`,CS=`#if DEPTH_PACKING == 3200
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
}`,RS=`#define DISTANCE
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
}`,LS=`#define DISTANCE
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`uniform float scale;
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
}`,FS=`uniform vec3 diffuse;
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
}`,US=`#include <common>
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
}`,NS=`uniform vec3 diffuse;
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
}`,kS=`#define LAMBERT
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
}`,BS=`#define LAMBERT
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
}`,OS=`#define MATCAP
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
}`,zS=`#define MATCAP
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
}`,GS=`#define NORMAL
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
}`,VS=`#define NORMAL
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
}`,HS=`#define PHONG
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
}`,WS=`#define PHONG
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
}`,XS=`#define STANDARD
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
}`,qS=`#define STANDARD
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
}`,YS=`#define TOON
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
}`,$S=`#define TOON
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
}`,ZS=`uniform float size;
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
}`,jS=`uniform vec3 diffuse;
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
}`,QS=`#include <common>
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
}`,JS=`uniform vec3 color;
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
}`,KS=`uniform float rotation;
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
}`,t4=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:bb,alphahash_pars_fragment:wb,alphamap_fragment:Sb,alphamap_pars_fragment:Ab,alphatest_fragment:Tb,alphatest_pars_fragment:Eb,aomap_fragment:Cb,aomap_pars_fragment:Rb,batching_pars_vertex:Lb,batching_vertex:Pb,begin_vertex:Ib,beginnormal_vertex:Db,bsdfs:Fb,iridescence_fragment:Ub,bumpmap_pars_fragment:Nb,clipping_planes_fragment:kb,clipping_planes_pars_fragment:Bb,clipping_planes_pars_vertex:Ob,clipping_planes_vertex:zb,color_fragment:Gb,color_pars_fragment:Vb,color_pars_vertex:Hb,color_vertex:Wb,common:Xb,cube_uv_reflection_fragment:qb,defaultnormal_vertex:Yb,displacementmap_pars_vertex:$b,displacementmap_vertex:Zb,emissivemap_fragment:jb,emissivemap_pars_fragment:Qb,colorspace_fragment:Jb,colorspace_pars_fragment:Kb,envmap_fragment:tw,envmap_common_pars_fragment:ew,envmap_pars_fragment:nw,envmap_pars_vertex:iw,envmap_physical_pars_fragment:pw,envmap_vertex:sw,fog_vertex:rw,fog_pars_vertex:ow,fog_fragment:aw,fog_pars_fragment:lw,gradientmap_pars_fragment:cw,lightmap_pars_fragment:hw,lights_lambert_fragment:uw,lights_lambert_pars_fragment:dw,lights_pars_begin:fw,lights_toon_fragment:mw,lights_toon_pars_fragment:gw,lights_phong_fragment:xw,lights_phong_pars_fragment:vw,lights_physical_fragment:yw,lights_physical_pars_fragment:_w,lights_fragment_begin:Mw,lights_fragment_maps:bw,lights_fragment_end:ww,logdepthbuf_fragment:Sw,logdepthbuf_pars_fragment:Aw,logdepthbuf_pars_vertex:Tw,logdepthbuf_vertex:Ew,map_fragment:Cw,map_pars_fragment:Rw,map_particle_fragment:Lw,map_particle_pars_fragment:Pw,metalnessmap_fragment:Iw,metalnessmap_pars_fragment:Dw,morphinstance_vertex:Fw,morphcolor_vertex:Uw,morphnormal_vertex:Nw,morphtarget_pars_vertex:kw,morphtarget_vertex:Bw,normal_fragment_begin:Ow,normal_fragment_maps:zw,normal_pars_fragment:Gw,normal_pars_vertex:Vw,normal_vertex:Hw,normalmap_pars_fragment:Ww,clearcoat_normal_fragment_begin:Xw,clearcoat_normal_fragment_maps:qw,clearcoat_pars_fragment:Yw,iridescence_pars_fragment:$w,opaque_fragment:Zw,packing:jw,premultiplied_alpha_fragment:Qw,project_vertex:Jw,dithering_fragment:Kw,dithering_pars_fragment:tS,roughnessmap_fragment:eS,roughnessmap_pars_fragment:nS,shadowmap_pars_fragment:iS,shadowmap_pars_vertex:sS,shadowmap_vertex:rS,shadowmask_pars_fragment:oS,skinbase_vertex:aS,skinning_pars_vertex:lS,skinning_vertex:cS,skinnormal_vertex:hS,specularmap_fragment:uS,specularmap_pars_fragment:dS,tonemapping_fragment:fS,tonemapping_pars_fragment:pS,transmission_fragment:mS,transmission_pars_fragment:gS,uv_pars_fragment:xS,uv_pars_vertex:vS,uv_vertex:yS,worldpos_vertex:_S,background_vert:MS,background_frag:bS,backgroundCube_vert:wS,backgroundCube_frag:SS,cube_vert:AS,cube_frag:TS,depth_vert:ES,depth_frag:CS,distance_vert:RS,distance_frag:LS,equirect_vert:PS,equirect_frag:IS,linedashed_vert:DS,linedashed_frag:FS,meshbasic_vert:US,meshbasic_frag:NS,meshlambert_vert:kS,meshlambert_frag:BS,meshmatcap_vert:OS,meshmatcap_frag:zS,meshnormal_vert:GS,meshnormal_frag:VS,meshphong_vert:HS,meshphong_frag:WS,meshphysical_vert:XS,meshphysical_frag:qS,meshtoon_vert:YS,meshtoon_frag:$S,points_vert:ZS,points_frag:jS,shadow_vert:QS,shadow_frag:JS,sprite_vert:KS,sprite_frag:t4},vt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},as={basic:{uniforms:An([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:An([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:An([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:An([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:An([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:An([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:An([vt.points,vt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:An([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:An([vt.common,vt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:An([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:An([vt.sprite,vt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:An([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:An([vt.lights,vt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};as.physical={uniforms:An([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var pd={r:0,b:0,g:0},no=new Di,e4=new Ce;function n4(n,t,e,i,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let M=x.backgroundBlurriness>0;_=t.get(_,M)}return _}function p(x){let _=!1,M=d(x);M===null?g(o,a):M&&M.isColor&&(g(M,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,_){let M=d(_);M&&(M.isCubeTexture||M.mapping===ic)?(c===void 0&&(c=new pe(new rs(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:eo(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),no.copy(_.backgroundRotation),no.x*=-1,no.y*=-1,no.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(no.y*=-1,no.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e4.makeRotationFromEuler(no)),c.material.toneMapped=fe.getTransfer(M.colorSpace)!==_e,(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pe(new wn(2,2),new se({name:"BackgroundMaterial",uniforms:eo(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(pd,Am(n)),e.buffers.color.setClear(pd.r,pd.g,pd.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:v,dispose:m}}function i4(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(R,N,O,I,B){let G=!1,D=f(R,I,O,N);r!==D&&(r=D,c(r.object)),G=d(R,I,O,B),G&&p(R,I,O,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(R,N,O,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function f(R,N,O,I){let B=I.wireframe===!0,G=i[N.id];G===void 0&&(G={},i[N.id]=G);let D=R.isInstancedMesh===!0?R.id:0,Z=G[D];Z===void 0&&(Z={},G[D]=Z);let Q=Z[O.id];Q===void 0&&(Q={},Z[O.id]=Q);let at=Q[B];return at===void 0&&(at=u(l()),Q[B]=at),at}function u(R){let N=[],O=[],I=[];for(let B=0;B<e;B++)N[B]=0,O[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,N,O,I){let B=r.attributes,G=N.attributes,D=0,Z=O.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let nt=B[Q],st=G[Q];if(st===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(st=R.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function p(R,N,O,I){let B={},G=N.attributes,D=0,Z=O.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let nt=G[Q];nt===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor));let st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),B[Q]=st,D++}r.attributes=B,r.attributesNum=D,r.index=I}function v(){let R=r.newAttributes;for(let N=0,O=R.length;N<O;N++)R[N]=0}function g(R){m(R,0)}function m(R,N){let O=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;O[R]=1,I[R]===0&&(n.enableVertexAttribArray(R),I[R]=1),B[R]!==N&&(n.vertexAttribDivisor(R,N),B[R]=N)}function x(){let R=r.newAttributes,N=r.enabledAttributes;for(let O=0,I=N.length;O<I;O++)N[O]!==R[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function _(R,N,O,I,B,G,D){D===!0?n.vertexAttribIPointer(R,N,O,B,G):n.vertexAttribPointer(R,N,O,I,B,G)}function M(R,N,O,I){v();let B=I.attributes,G=O.getAttributes(),D=N.defaultAttributeValues;for(let Z in G){let Q=G[Z];if(Q.location>=0){let at=B[Z];if(at===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),at!==void 0){let nt=at.normalized,st=at.itemSize,Gt=t.get(at);if(Gt===void 0)continue;let te=Gt.buffer,re=Gt.type,J=Gt.bytesPerElement,dt=re===n.INT||re===n.UNSIGNED_INT||at.gpuType===Eu;if(at.isInterleavedBufferAttribute){let ft=at.data,Wt=ft.stride,Ut=at.offset;if(ft.isInstancedInterleavedBuffer){for(let Lt=0;Lt<Q.locationSize;Lt++)m(Q.location+Lt,ft.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Lt=0;Lt<Q.locationSize;Lt++)g(Q.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Lt=0;Lt<Q.locationSize;Lt++)_(Q.location+Lt,st/Q.locationSize,re,nt,Wt*J,(Ut+st/Q.locationSize*Lt)*J,dt)}else{if(at.isInstancedBufferAttribute){for(let ft=0;ft<Q.locationSize;ft++)m(Q.location+ft,at.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ft=0;ft<Q.locationSize;ft++)g(Q.location+ft);n.bindBuffer(n.ARRAY_BUFFER,te);for(let ft=0;ft<Q.locationSize;ft++)_(Q.location+ft,st/Q.locationSize,re,nt,st*J,st/Q.locationSize*ft*J,dt)}}else if(D!==void 0){let nt=D[Z];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(Q.location,nt);break;case 3:n.vertexAttrib3fv(Q.location,nt);break;case 4:n.vertexAttrib4fv(Q.location,nt);break;default:n.vertexAttrib1fv(Q.location,nt)}}}}x()}function A(){S();for(let R in i){let N=i[R];for(let O in N){let I=N[O];for(let B in I){let G=I[B];for(let D in G)h(G[D].object),delete G[D];delete I[B]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;let N=i[R.id];for(let O in N){let I=N[O];for(let B in I){let G=I[B];for(let D in G)h(G[D].object),delete G[D];delete I[B]}}delete i[R.id]}function E(R){for(let N in i){let O=i[N];for(let I in O){let B=O[I];if(B[R.id]===void 0)continue;let G=B[R.id];for(let D in G)h(G[D].object),delete G[D];delete B[R.id]}}}function y(R){for(let N in i){let O=i[N],I=R.isInstancedMesh===!0?R.id:0,B=O[I];if(B!==void 0){for(let G in B){let D=B[G];for(let Z in D)h(D[Z].object),delete D[Z];delete B[G]}delete O[I],Object.keys(O).length===0&&delete i[N]}}}function S(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function s4(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==yi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let y=E===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==oi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==xi&&!y)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:A,samples:T}}function o4(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ji,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,_=x*4,M=m.clippingState||null;l.value=M,M=h(p,u,_,d);for(let A=0;A!==_;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=d;_!==v;++_,M+=4)o.copy(f[_]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var fr=4,ay=[.125,.215,.35,.446,.526,.582],so=20,a4=256,cc=new tc,ly=new Qt,Rm=null,Lm=0,Pm=0,Im=!1,l4=new P,La=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=l4}=r;Rm=this._renderer.getRenderTarget(),Lm=this._renderer.getActiveCubeFace(),Pm=this._renderer.getActiveMipmapLevel(),Im=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Rm,Lm,Pm),this._renderer.xr.enabled=Im,t.scissorTest=!1,Ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===Qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rm=this._renderer.getRenderTarget(),Lm=this._renderer.getActiveCubeFace(),Pm=this._renderer.getActiveMipmapLevel(),Im=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:vi,format:yi,colorSpace:Wr,depthBuffer:!1},s=cy(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cy(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=c4(r)),this._blurMaterial=u4(r,t,e),this._ggxMaterial=h4(r,t,e)}return s}_compileMaterial(t){let e=new pe(new le,t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,i,s,r){let l=new bn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(ly),f.toneMapping=Fi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pe(new rs,new Ds({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,x=t.background;x?x.isColor&&(g.color.copy(x),t.background=null,m=!0):(g.color.copy(ly),m=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let A=this._cubeSize;Ca(s,M*A,_>2?A:0,A,A),f.setRenderTarget(s),m&&f.render(v,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===hr||t.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uy()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hy());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ca(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,cc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:p}=this,v=this._sizeLods[i],g=3*v*(i>p-fr?i-p+fr:0),m=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,Ca(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(a,cc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,Ca(t,g,m,3*v,2*v),s.setRenderTarget(t),s.render(a,cc)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Zt("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*so-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):so;g>so&&jt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${so}`);let m=[],x=0;for(let E=0;E<so;++E){let y=E/v,S=Math.exp(-y*y/2);m.push(S),E===0?x+=S:E<g&&(x+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let M=this._sizeLods[s],A=3*M*(s>_-fr?s-_+fr:0),T=4*(this._cubeSize-M);Ca(e,A,T,3*M,2*M),l.setRenderTarget(e),l.render(f,cc)}};function c4(n){let t=[],e=[],i=[],s=n,r=n-fr+1+ay.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-fr?l=ay[o-n+fr-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*d),_=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,y=T>2?0:-1,S=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];x.set(S,v*p*T),_.set(u,g*p*T);let U=[T,T,T,T,T,T];M.set(U,m*p*T)}let A=new le;A.setAttribute("position",new $t(x,v)),A.setAttribute("uv",new $t(_,g)),A.setAttribute("faceIndex",new $t(M,m)),i.push(new pe(A,null)),s>fr&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function cy(n,t,e){let i=new In(n,t,e);return i.texture.mapping=ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function h4(n,t,e){return new se({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:a4,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vd(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function u4(n,t,e){let i=new Float32Array(so),s=new P(0,1,0);return new se({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vd(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function hy(){return new se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vd(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function uy(){return new se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function vd(){return`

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
	`}var gd=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new se({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:gi});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===ur&&(e.minFilter=pn),new bu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function d4(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Su||d===Au)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new gd(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,p=d===Su||d===Au,v=d===hr||d===Qr;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new La(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new La(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Su?u.mapping=hr:d===Au&&(u.mapping=Qr),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function f4(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Dl("WebGLRenderer: "+i+" extension not supported."),s}}}function p4(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(p===void 0)return;if(d!==null){let x=d.array;v=d.version;for(let _=0,M=x.length;_<M;_+=3){let A=x[_+0],T=x[_+1],E=x[_+2];u.push(A,T,T,E,E,A)}}else{let x=p.array;v=p.version;for(let _=0,M=x.length/3-1;_<M;_+=3){let A=_+0,T=_+1,E=_+2;u.push(A,T,T,E,E,A)}}let g=new(p.count>=65535?kl:Nl)(u,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function m4(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function f(u,d,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*v[x];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function g4(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function x4(n,t,e){let i=new WeakMap,s=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*A*4*f),E=new Fl(T,M,A,f);E.type=xi,E.needsUpdate=!0;let y=_*4;for(let U=0;U<f;U++){let R=g[U],N=m[U],O=x[U],I=M*A*4*U;for(let B=0;B<R.count;B++){let G=B*y;d===!0&&(s.fromBufferAttribute(R,B),T[I+G+0]=s.x,T[I+G+1]=s.y,T[I+G+2]=s.z,T[I+G+3]=0),p===!0&&(s.fromBufferAttribute(N,B),T[I+G+4]=s.x,T[I+G+5]=s.y,T[I+G+6]=s.z,T[I+G+7]=0),v===!0&&(s.fromBufferAttribute(O,B),T[I+G+8]=s.x,T[I+G+9]=s.y,T[I+G+10]=s.z,T[I+G+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new ht(M,A)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function v4(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var y4={[lm]:"LINEAR_TONE_MAPPING",[cm]:"REINHARD_TONE_MAPPING",[hm]:"CINEON_TONE_MAPPING",[um]:"ACES_FILMIC_TONE_MAPPING",[fm]:"AGX_TONE_MAPPING",[pm]:"NEUTRAL_TONE_MAPPING",[dm]:"CUSTOM_TONE_MAPPING"};function _4(n,t,e,i,s){let r=new In(t,e,{type:n,depthBuffer:i,stencilBuffer:s}),o=new In(t,e,{type:vi,depthBuffer:!1,stencilBuffer:!1}),a=new le;a.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new ve([0,2,0,0,2,0],2));let l=new cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new pe(a,l),h=new tc(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,v=null,g=[],m=!1;this.setSize=function(x,_){r.setSize(x,_),o.setSize(x,_);for(let M=0;M<g.length;M++){let A=g[M];A.setSize&&A.setSize(x,_)}},this.setEffects=function(x){g=x,m=g.length>0&&g[0].isRenderPass===!0;let _=r.width,M=r.height;for(let A=0;A<g.length;A++){let T=g[A];T.setSize&&T.setSize(_,M)}},this.begin=function(x,_){if(d||x.toneMapping===Fi&&g.length===0)return!1;if(v=_,_!==null){let M=_.width,A=_.height;(r.width!==M||r.height!==A)&&this.setSize(M,A)}return m===!1&&x.setRenderTarget(r),p=x.toneMapping,x.toneMapping=Fi,!0},this.hasRenderPass=function(){return m},this.end=function(x,_){x.toneMapping=p,d=!0;let M=r,A=o;for(let T=0;T<g.length;T++){let E=g[T];if(E.enabled!==!1&&(E.render(x,A,M,_),E.needsSwap!==!1)){let y=M;M=A,A=y}}if(f!==x.outputColorSpace||u!==x.toneMapping){f=x.outputColorSpace,u=x.toneMapping,l.defines={},fe.getTransfer(f)===_e&&(l.defines.SRGB_TRANSFER="");let T=y4[u];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(v),x.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var Ly=new On,Um=new sr(1,1),Py=new Fl,Iy=new tu,Dy=new Gl,dy=[],fy=[],py=new Float32Array(16),my=new Float32Array(9),gy=new Float32Array(4);function Pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=dy[s];if(r===void 0&&(r=new Float32Array(s),dy[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yd(n,t){let e=fy[t];e===void 0&&(e=new Int32Array(t),fy[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function M4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function w4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function S4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function A4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;gy.set(i),n.uniformMatrix2fv(this.addr,!1,gy),sn(e,i)}}function T4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;my.set(i),n.uniformMatrix3fv(this.addr,!1,my),sn(e,i)}}function E4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;py.set(i),n.uniformMatrix4fv(this.addr,!1,py),sn(e,i)}}function C4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function R4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function L4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function P4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function I4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function D4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function F4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function U4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function N4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Um.compareFunction=e.isReversedDepthBuffer()?fd:dd,r=Um):r=Ly,e.setTexture2D(t||r,s)}function k4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Iy,s)}function B4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Dy,s)}function O4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Py,s)}function z4(n){switch(n){case 5126:return M4;case 35664:return b4;case 35665:return w4;case 35666:return S4;case 35674:return A4;case 35675:return T4;case 35676:return E4;case 5124:case 35670:return C4;case 35667:case 35671:return R4;case 35668:case 35672:return L4;case 35669:case 35673:return P4;case 5125:return I4;case 36294:return D4;case 36295:return F4;case 36296:return U4;case 35678:case 36198:case 36298:case 36306:case 35682:return N4;case 35679:case 36299:case 36307:return k4;case 35680:case 36300:case 36308:case 36293:return B4;case 36289:case 36303:case 36311:case 36292:return O4}}function G4(n,t){n.uniform1fv(this.addr,t)}function V4(n,t){let e=Pa(t,this.size,2);n.uniform2fv(this.addr,e)}function H4(n,t){let e=Pa(t,this.size,3);n.uniform3fv(this.addr,e)}function W4(n,t){let e=Pa(t,this.size,4);n.uniform4fv(this.addr,e)}function X4(n,t){let e=Pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function q4(n,t){let e=Pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y4(n,t){let e=Pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $4(n,t){n.uniform1iv(this.addr,t)}function Z4(n,t){n.uniform2iv(this.addr,t)}function j4(n,t){n.uniform3iv(this.addr,t)}function Q4(n,t){n.uniform4iv(this.addr,t)}function J4(n,t){n.uniform1uiv(this.addr,t)}function K4(n,t){n.uniform2uiv(this.addr,t)}function tA(n,t){n.uniform3uiv(this.addr,t)}function eA(n,t){n.uniform4uiv(this.addr,t)}function nA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Um:o=Ly;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function iA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Iy,r[o])}function sA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Dy,r[o])}function rA(n,t,e){let i=this.cache,s=t.length,r=yd(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Py,r[o])}function oA(n){switch(n){case 5126:return G4;case 35664:return V4;case 35665:return H4;case 35666:return W4;case 35674:return X4;case 35675:return q4;case 35676:return Y4;case 5124:case 35670:return $4;case 35667:case 35671:return Z4;case 35668:case 35672:return j4;case 35669:case 35673:return Q4;case 5125:return J4;case 36294:return K4;case 36295:return tA;case 36296:return eA;case 35678:case 36198:case 36298:case 36306:case 35682:return nA;case 35679:case 36299:case 36307:return iA;case 35680:case 36300:case 36308:case 36293:return sA;case 36289:case 36303:case 36311:case 36292:return rA}}var Nm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=z4(e.type)}},km=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oA(e.type)}},Bm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Dm=/(\w+)(\])?(\[|\.)?/g;function xy(n,t){n.seq.push(t),n.map[t.id]=t}function aA(n,t,e){let i=n.name,s=i.length;for(Dm.lastIndex=0;;){let r=Dm.exec(i),o=Dm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xy(e,c===void 0?new Nm(a,n,t):new km(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Bm(a),xy(e,f)),e=f}}}var Ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);aA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function vy(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var lA=37297,cA=0;function hA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var yy=new ne;function uA(n){fe._getMatrix(yy,fe.workingColorSpace,n);let t=`mat3( ${yy.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Rl:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _y(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hA(n.getShaderSource(t),a)}else return r}function dA(n,t){let e=uA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var fA={[lm]:"Linear",[cm]:"Reinhard",[hm]:"Cineon",[um]:"ACESFilmic",[fm]:"AgX",[pm]:"Neutral",[dm]:"Custom"};function pA(n,t){let e=fA[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var md=new P;function mA(){fe.getLuminanceCoefficients(md);let n=md.x.toFixed(4),t=md.y.toFixed(4),e=md.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function xA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function uc(n){return n!==""}function My(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function by(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Om(n){return n.replace(yA,MA)}var _A=new Map;function MA(n,t){let e=ie[t];if(e===void 0){let i=_A.get(t);if(i!==void 0)e=ie[i],jt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Om(e)}var bA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wy(n){return n.replace(bA,wA)}function wA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sy(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var SA={[nc]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function AA(n){return SA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TA={[hr]:"ENVMAP_TYPE_CUBE",[Qr]:"ENVMAP_TYPE_CUBE",[ic]:"ENVMAP_TYPE_CUBE_UV"};function EA(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":TA[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var CA={[Qr]:"ENVMAP_MODE_REFRACTION"};function RA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":CA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LA={[am]:"ENVMAP_BLENDING_MULTIPLY",[Ov]:"ENVMAP_BLENDING_MIX",[zv]:"ENVMAP_BLENDING_ADD"};function PA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":LA[n.combine]||"ENVMAP_BLENDING_NONE"}function IA(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function DA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=AA(e),c=EA(e),h=RA(e),f=PA(e),u=IA(e),d=gA(e),p=xA(r),v=s.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(uc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(uc).join(`
`),m.length>0&&(m+=`
`)):(g=[Sy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),m=[Sy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Fi?pA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,dA("linearToOutputTexel",e.outputColorSpace),mA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uc).join(`
`)),o=Om(o),o=My(o,e),o=by(o,e),a=Om(a),a=My(a,e),a=by(a,e),o=wy(o),a=wy(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Kr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+g+o,M=x+m+a,A=vy(s,s.VERTEX_SHADER,_),T=vy(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(A)||"",I=s.getShaderInfoLog(T)||"",B=N.trim(),G=O.trim(),D=I.trim(),Z=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,T);else{let at=_y(s,A,"vertex"),nt=_y(s,T,"fragment");Zt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+at+`
`+nt)}else B!==""?jt("WebGLProgram: Program Info Log:",B):(G===""||D==="")&&(Q=!1);Q&&(R.diagnostics={runnable:Z,programLog:B,vertexShader:{log:G,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(A),s.deleteShader(T),y=new Ra(s,v),S=vA(s,v)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(v,lA)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cA++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}var FA=0,zm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Gm(t),e.set(t,i)),i}},Gm=class{constructor(t){this.id=FA++,this.code=t,this.usedTimes=0}};function UA(n,t,e,i,s,r){let o=new Ul,a=new zm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,S,U,R,N){let O=R.fog,I=N.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=t.get(y.envMap||B,G),Z=D&&D.mapping===ic?D.image.height:null,Q=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&jt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let at=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=at!==void 0?at.length:0,st=0;I.morphAttributes.position!==void 0&&(st=1),I.morphAttributes.normal!==void 0&&(st=2),I.morphAttributes.color!==void 0&&(st=3);let Gt,te,re,J;if(Q){let oe=as[Q];Gt=oe.vertexShader,te=oe.fragmentShader}else Gt=y.vertexShader,te=y.fragmentShader,a.update(y),re=a.getVertexShaderID(y),J=a.getFragmentShaderID(y);let dt=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Wt=N.isInstancedMesh===!0,Ut=N.isBatchedMesh===!0,Lt=!!y.map,he=!!y.matcap,Jt=!!D,tt=!!y.aoMap,rt=!!y.lightMap,et=!!y.bumpMap,gt=!!y.normalMap,L=!!y.displacementMap,Dt=!!y.emissiveMap,xt=!!y.metalnessMap,Vt=!!y.roughnessMap,ut=y.anisotropy>0,C=y.clearcoat>0,b=y.dispersion>0,V=y.iridescence>0,q=y.sheen>0,K=y.transmission>0,Y=ut&&!!y.anisotropyMap,wt=C&&!!y.clearcoatMap,pt=C&&!!y.clearcoatNormalMap,Pt=C&&!!y.clearcoatRoughnessMap,Xt=V&&!!y.iridescenceMap,it=V&&!!y.iridescenceThicknessMap,lt=q&&!!y.sheenColorMap,Tt=q&&!!y.sheenRoughnessMap,Rt=!!y.specularMap,yt=!!y.specularColorMap,Kt=!!y.specularIntensityMap,z=K&&!!y.transmissionMap,mt=K&&!!y.thicknessMap,ct=!!y.gradientMap,St=!!y.alphaMap,ot=y.alphaTest>0,j=!!y.alphaHash,Ct=!!y.extensions,qt=Fi;y.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(qt=n.toneMapping);let ue={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:te,defines:y.defines,customVertexShaderID:re,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Ut,batchingColor:Ut&&N._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&N.instanceColor!==null,instancingMorph:Wt&&N.morphTexture!==null,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Wr,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:he,envMap:Jt,envMapMode:Jt&&D.mapping,envMapCubeUVHeight:Z,aoMap:tt,lightMap:rt,bumpMap:et,normalMap:gt,displacementMap:L,emissiveMap:Dt,normalMapObjectSpace:gt&&y.normalMapType===Hv,normalMapTangentSpace:gt&&y.normalMapType===bm,metalnessMap:xt,roughnessMap:Vt,anisotropy:ut,anisotropyMap:Y,clearcoat:C,clearcoatMap:wt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Pt,dispersion:b,iridescence:V,iridescenceMap:Xt,iridescenceThicknessMap:it,sheen:q,sheenColorMap:lt,sheenRoughnessMap:Tt,specularMap:Rt,specularColorMap:yt,specularIntensityMap:Kt,transmission:K,transmissionMap:z,thicknessMap:mt,gradientMap:ct,opaque:y.transparent===!1&&y.blending===Vr&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:ot,alphaHash:j,combine:y.combine,mapUv:Lt&&p(y.map.channel),aoMapUv:tt&&p(y.aoMap.channel),lightMapUv:rt&&p(y.lightMap.channel),bumpMapUv:et&&p(y.bumpMap.channel),normalMapUv:gt&&p(y.normalMap.channel),displacementMapUv:L&&p(y.displacementMap.channel),emissiveMapUv:Dt&&p(y.emissiveMap.channel),metalnessMapUv:xt&&p(y.metalnessMap.channel),roughnessMapUv:Vt&&p(y.roughnessMap.channel),anisotropyMapUv:Y&&p(y.anisotropyMap.channel),clearcoatMapUv:wt&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&p(y.sheenRoughnessMap.channel),specularMapUv:Rt&&p(y.specularMap.channel),specularColorMapUv:yt&&p(y.specularColorMap.channel),specularIntensityMapUv:Kt&&p(y.specularIntensityMap.channel),transmissionMapUv:z&&p(y.transmissionMap.channel),thicknessMapUv:mt&&p(y.thicknessMap.channel),alphaMapUv:St&&p(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(gt||ut),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Lt||St),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:st,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&fe.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:Dt&&y.emissiveMap.isVideoTexture===!0&&fe.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Sn,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function g(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)S.push(U),S.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(m(S,y),x(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let S=d[y.type],U;if(S){let R=as[S];U=ry.clone(R.uniforms)}else U=y.uniforms;return U}function M(y,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new DA(n,S,y,s),c.push(U),h.set(S,U)),U}function A(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function E(){a.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:_,acquireProgram:M,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:E}}function NA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function kA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ay(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ty(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,v,g,m){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,d,p,v,g,m){let x=a(u,d,p,v,g,m);p.transmission>0?i.push(x):p.transparent===!0?s.push(x):e.push(x)}function c(u,d,p,v,g,m){let x=a(u,d,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||kA),i.length>1&&i.sort(d||Ay),s.length>1&&s.sort(d||Ay)}function f(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function BA(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ty,n.set(i,[o])):s>=r.length?(o=new Ty,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function OA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Qt};break;case"SpotLight":e={position:new P,direction:new P,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function zA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var GA=0;function VA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function HA(n){let t=new OA,e=zA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Ce,o=new Ce;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,x=0,_=0,M=0,A=0,T=0,E=0;c.sort(VA);for(let S=0,U=c.length;S<U;S++){let R=c[S],N=R.color,O=R.intensity,I=R.distance,B=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Jr?B=R.shadow.map.texture:B=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*O,f+=N.g*O,u+=N.b*O;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],O);E++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,Z=e.get(R);Z.shadowIntensity=D.intensity,Z.shadowBias=D.bias,Z.shadowNormalBias=D.normalBias,Z.shadowRadius=D.radius,Z.shadowMapSize=D.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=R.shadow.matrix,x++}i.directional[d]=G,d++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(N).multiplyScalar(O),G.distance=I,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[v]=G;let D=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,D.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=D.matrix,R.castShadow){let Z=e.get(R);Z.shadowIntensity=D.intensity,Z.shadowBias=D.bias,Z.shadowNormalBias=D.normalBias,Z.shadowRadius=D.radius,Z.shadowMapSize=D.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=B,M++}v++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(N).multiplyScalar(O),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=G,g++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let D=R.shadow,Z=e.get(R);Z.shadowIntensity=D.intensity,Z.shadowBias=D.bias,Z.shadowNormalBias=D.normalBias,Z.shadowRadius=D.radius,Z.shadowMapSize=D.mapSize,Z.shadowCameraNear=D.camera.near,Z.shadowCameraFar=D.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=R.shadow.matrix,_++}i.point[p]=G,p++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(O),G.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[m]=G,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let y=i.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==v||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==x||y.numPointShadows!==_||y.numSpotShadows!==M||y.numSpotMaps!==A||y.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,y.directionalLength=d,y.pointLength=p,y.spotLength=v,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=x,y.numPointShadows=_,y.numSpotShadows=M,y.numSpotMaps=A,y.numLightProbes=E,i.version=GA++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let _=c[m];if(_.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(_.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let M=i.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function Ey(n){let t=new HA(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function WA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ey(n),t.set(s,[a])):r>=o.length?(a=new Ey(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var XA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qA=`uniform sampler2D shadow_pass;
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
}`,YA=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],$A=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Cy=new Ce,hc=new P,Fm=new P;function ZA(n,t,e){let i=new zl,s=new ht,r=new ht,o=new Oe,a=new hu,l=new uu,c={},h=e.maxTextureSize,f={[Rs]:mn,[mn]:Rs,[Sn]:Sn},u=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:XA,fragmentShader:qA}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let m=this.type;this.render=function(T,E,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===_v&&(jt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=nc);let S=n.getRenderTarget(),U=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=T.length;I<B;I++){let G=T[I],D=G.shadow;if(D===void 0){jt("WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Z=D.getFrameExtents();s.multiply(Z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,D.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=Q,D.map===null||O===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Aa){if(G.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new In(s.x,s.y,{format:Jr,type:vi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),D.map.texture.name=G.name+".shadowMap",D.map.depthTexture=new sr(s.x,s.y,xi),D.map.depthTexture.name=G.name+".shadowMapDepth",D.map.depthTexture.format=es,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qe,D.map.depthTexture.magFilter=qe}else G.isPointLight?(D.map=new gd(s.x),D.map.depthTexture=new nu(s.x,Ui)):(D.map=new In(s.x,s.y),D.map.depthTexture=new sr(s.x,s.y,Ui)),D.map.depthTexture.name=G.name+".shadowMap",D.map.depthTexture.format=es,this.type===nc?(D.map.depthTexture.compareFunction=Q?fd:dd,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qe,D.map.depthTexture.magFilter=qe);D.camera.updateProjectionMatrix()}let at=D.map.isWebGLCubeRenderTarget?6:1;for(let nt=0;nt<at;nt++){if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(D.map),n.clear());let st=D.getViewport(nt);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),N.viewport(o)}if(G.isPointLight){let st=D.camera,Gt=D.matrix,te=G.distance||st.far;te!==st.far&&(st.far=te,st.updateProjectionMatrix()),hc.setFromMatrixPosition(G.matrixWorld),st.position.copy(hc),Fm.copy(st.position),Fm.add(YA[nt]),st.up.copy($A[nt]),st.lookAt(Fm),st.updateMatrixWorld(),Gt.makeTranslation(-hc.x,-hc.y,-hc.z),Cy.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Cy,st.coordinateSystem,st.reversedDepth)}else D.updateMatrices(G);i=D.getFrustum(),M(E,y,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===Aa&&x(D,y),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,U,R)};function x(T,E){let y=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(s.x,s.y,{format:Jr,type:vi})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(E,null,y,u,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(E,null,y,d,v,null)}function _(T,E,y,S){let U=null,R=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)U=R;else if(U=y.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=U.uuid,O=E.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let B=I[O];B===void 0&&(B=U.clone(),I[O]=B,E.addEventListener("dispose",A)),U=B}if(U.visible=E.visible,U.wireframe=E.wireframe,S===Aa?U.side=E.shadowSide!==null?E.shadowSide:E.side:U.side=E.shadowSide!==null?E.shadowSide:f[E.side],U.alphaMap=E.alphaMap,U.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,U.map=E.map,U.clipShadows=E.clipShadows,U.clippingPlanes=E.clippingPlanes,U.clipIntersection=E.clipIntersection,U.displacementMap=E.displacementMap,U.displacementScale=E.displacementScale,U.displacementBias=E.displacementBias,U.wireframeLinewidth=E.wireframeLinewidth,U.linewidth=E.linewidth,y.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let N=n.properties.get(U);N.light=y}return U}function M(T,E,y,S,U){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Aa)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let O=t.update(T),I=T.material;if(Array.isArray(I)){let B=O.groups;for(let G=0,D=B.length;G<D;G++){let Z=B[G],Q=I[Z.materialIndex];if(Q&&Q.visible){let at=_(T,Q,S,U);T.onBeforeShadow(n,T,E,y,O,at,Z),n.renderBufferDirect(y,null,O,at,T,Z),T.onAfterShadow(n,T,E,y,O,at,Z)}}}else if(I.visible){let B=_(T,I,S,U);T.onBeforeShadow(n,T,E,y,O,B,null),n.renderBufferDirect(y,null,O,B,T,null),T.onAfterShadow(n,T,E,y,O,B,null)}}let N=T.children;for(let O=0,I=N.length;O<I;O++)M(N[O],E,y,S,U)}function A(T){T.target.removeEventListener("dispose",A);for(let y in c){let S=c[y],U=T.target.uuid;U in S&&(S[U].dispose(),delete S[U])}}}function jA(n,t){function e(){let z=!1,mt=new Oe,ct=null,St=new Oe(0,0,0,0);return{setMask:function(ot){ct!==ot&&!z&&(n.colorMask(ot,ot,ot,ot),ct=ot)},setLocked:function(ot){z=ot},setClear:function(ot,j,Ct,qt,ue){ue===!0&&(ot*=qt,j*=qt,Ct*=qt),mt.set(ot,j,Ct,qt),St.equals(mt)===!1&&(n.clearColor(ot,j,Ct,qt),St.copy(mt))},reset:function(){z=!1,ct=null,St.set(-1,0,0,0)}}}function i(){let z=!1,mt=!1,ct=null,St=null,ot=null;return{setReversed:function(j){if(mt!==j){let Ct=t.get("EXT_clip_control");j?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),mt=j;let qt=ot;ot=null,this.setClear(qt)}},getReversed:function(){return mt},setTest:function(j){j?dt(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(j){ct!==j&&!z&&(n.depthMask(j),ct=j)},setFunc:function(j){if(mt&&(j=Kv[j]),St!==j){switch(j){case Gh:n.depthFunc(n.NEVER);break;case Vh:n.depthFunc(n.ALWAYS);break;case Hh:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case Wh:n.depthFunc(n.EQUAL);break;case Xh:n.depthFunc(n.GEQUAL);break;case qh:n.depthFunc(n.GREATER);break;case Yh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=j}},setLocked:function(j){z=j},setClear:function(j){ot!==j&&(ot=j,mt&&(j=1-j),n.clearDepth(j))},reset:function(){z=!1,ct=null,St=null,ot=null,mt=!1}}}function s(){let z=!1,mt=null,ct=null,St=null,ot=null,j=null,Ct=null,qt=null,ue=null;return{setTest:function(oe){z||(oe?dt(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(oe){mt!==oe&&!z&&(n.stencilMask(oe),mt=oe)},setFunc:function(oe,Tn,En){(ct!==oe||St!==Tn||ot!==En)&&(n.stencilFunc(oe,Tn,En),ct=oe,St=Tn,ot=En)},setOp:function(oe,Tn,En){(j!==oe||Ct!==Tn||qt!==En)&&(n.stencilOp(oe,Tn,En),j=oe,Ct=Tn,qt=En)},setLocked:function(oe){z=oe},setClear:function(oe){ue!==oe&&(n.clearStencil(oe),ue=oe)},reset:function(){z=!1,mt=null,ct=null,St=null,ot=null,j=null,Ct=null,qt=null,ue=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,_=null,M=null,A=null,T=null,E=new Qt(0,0,0),y=0,S=!1,U=null,R=null,N=null,O=null,I=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,D=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=D>=1):Z.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=D>=2);let Q=null,at={},nt=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Gt=new Oe().fromArray(nt),te=new Oe().fromArray(st);function re(z,mt,ct,St){let ot=new Uint8Array(4),j=n.createTexture();n.bindTexture(z,j),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<ct;Ct++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(mt+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return j}let J={};J[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(n.DEPTH_TEST),o.setFunc(Hr),et(!1),gt(sm),dt(n.CULL_FACE),tt(gi);function dt(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function ft(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Wt(z,mt){return f[z]!==mt?(n.bindFramebuffer(z,mt),f[z]=mt,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=mt),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ut(z,mt){let ct=d,St=!1;if(z){ct=u.get(mt),ct===void 0&&(ct=[],u.set(mt,ct));let ot=z.textures;if(ct.length!==ot.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Ct=ot.length;j<Ct;j++)ct[j]=n.COLOR_ATTACHMENT0+j;ct.length=ot.length,St=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,St=!0);St&&n.drawBuffers(ct)}function Lt(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let he={[ir]:n.FUNC_ADD,[bv]:n.FUNC_SUBTRACT,[wv]:n.FUNC_REVERSE_SUBTRACT};he[Sv]=n.MIN,he[Av]=n.MAX;let Jt={[Tv]:n.ZERO,[Ev]:n.ONE,[Cv]:n.SRC_COLOR,[Oh]:n.SRC_ALPHA,[Fv]:n.SRC_ALPHA_SATURATE,[Iv]:n.DST_COLOR,[Lv]:n.DST_ALPHA,[Rv]:n.ONE_MINUS_SRC_COLOR,[zh]:n.ONE_MINUS_SRC_ALPHA,[Dv]:n.ONE_MINUS_DST_COLOR,[Pv]:n.ONE_MINUS_DST_ALPHA,[Uv]:n.CONSTANT_COLOR,[Nv]:n.ONE_MINUS_CONSTANT_COLOR,[kv]:n.CONSTANT_ALPHA,[Bv]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(z,mt,ct,St,ot,j,Ct,qt,ue,oe){if(z===gi){v===!0&&(ft(n.BLEND),v=!1);return}if(v===!1&&(dt(n.BLEND),v=!0),z!==Mv){if(z!==g||oe!==S){if((m!==ir||M!==ir)&&(n.blendEquation(n.FUNC_ADD),m=ir,M=ir),oe)switch(z){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ue:n.blendFunc(n.ONE,n.ONE);break;case rm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case om:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",z);break}else switch(z){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ue:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rm:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case om:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",z);break}x=null,_=null,A=null,T=null,E.set(0,0,0),y=0,g=z,S=oe}return}ot=ot||mt,j=j||ct,Ct=Ct||St,(mt!==m||ot!==M)&&(n.blendEquationSeparate(he[mt],he[ot]),m=mt,M=ot),(ct!==x||St!==_||j!==A||Ct!==T)&&(n.blendFuncSeparate(Jt[ct],Jt[St],Jt[j],Jt[Ct]),x=ct,_=St,A=j,T=Ct),(qt.equals(E)===!1||ue!==y)&&(n.blendColor(qt.r,qt.g,qt.b,ue),E.copy(qt),y=ue),g=z,S=!1}function rt(z,mt){z.side===Sn?ft(n.CULL_FACE):dt(n.CULL_FACE);let ct=z.side===mn;mt&&(ct=!ct),et(ct),z.blending===Vr&&z.transparent===!1?tt(gi):tt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let St=z.stencilWrite;a.setTest(St),St&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Dt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(z){U!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),U=z)}function gt(z){z!==vv?(dt(n.CULL_FACE),z!==R&&(z===sm?n.cullFace(n.BACK):z===yv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),R=z}function L(z){z!==N&&(G&&n.lineWidth(z),N=z)}function Dt(z,mt,ct){z?(dt(n.POLYGON_OFFSET_FILL),(O!==mt||I!==ct)&&(O=mt,I=ct,o.getReversed()&&(mt=-mt),n.polygonOffset(mt,ct))):ft(n.POLYGON_OFFSET_FILL)}function xt(z){z?dt(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Vt(z){z===void 0&&(z=n.TEXTURE0+B-1),Q!==z&&(n.activeTexture(z),Q=z)}function ut(z,mt,ct){ct===void 0&&(Q===null?ct=n.TEXTURE0+B-1:ct=Q);let St=at[ct];St===void 0&&(St={type:void 0,texture:void 0},at[ct]=St),(St.type!==z||St.texture!==mt)&&(Q!==ct&&(n.activeTexture(ct),Q=ct),n.bindTexture(z,mt||J[z]),St.type=z,St.texture=mt)}function C(){let z=at[Q];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function q(){try{n.texSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function K(){try{n.texSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function pt(){try{n.texStorage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Pt(){try{n.texStorage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Xt(){try{n.texImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function it(){try{n.texImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function lt(z){Gt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Gt.copy(z))}function Tt(z){te.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),te.copy(z))}function Rt(z,mt){let ct=c.get(mt);ct===void 0&&(ct=new WeakMap,c.set(mt,ct));let St=ct.get(z);St===void 0&&(St=n.getUniformBlockIndex(mt,z.name),ct.set(z,St))}function yt(z,mt){let St=c.get(mt).get(z);l.get(mt)!==St&&(n.uniformBlockBinding(mt,St,z.__bindingPointIndex),l.set(mt,St))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,at={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,_=null,M=null,A=null,T=null,E=new Qt(0,0,0),y=0,S=!1,U=null,R=null,N=null,O=null,I=null,Gt.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:ft,bindFramebuffer:Wt,drawBuffers:Ut,useProgram:Lt,setBlending:tt,setMaterial:rt,setFlipSided:et,setCullFace:gt,setLineWidth:L,setPolygonOffset:Dt,setScissorTest:xt,activeTexture:Vt,bindTexture:ut,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Xt,texImage3D:it,updateUBOMapping:Rt,uniformBlockBinding:yt,texStorage2D:pt,texStorage3D:Pt,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:wt,scissor:lt,viewport:Tt,reset:Kt}}function QA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return d?new OffscreenCanvas(C,b):Pl("canvas")}function v(C,b,V){let q=1,K=ut(C);if((K.width>V||K.height>V)&&(q=V/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(q*K.width),wt=Math.floor(q*K.height);f===void 0&&(f=p(Y,wt));let pt=b?p(Y,wt):f;return pt.width=Y,pt.height=wt,pt.getContext("2d").drawImage(C,0,0,Y,wt),jt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+wt+")."),pt}else return"data"in C&&jt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,b,V,q,K=!1){if(C!==null){if(n[C]!==void 0)return n[C];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=b;if(b===n.RED&&(V===n.FLOAT&&(Y=n.R32F),V===n.HALF_FLOAT&&(Y=n.R16F),V===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.R8UI),V===n.UNSIGNED_SHORT&&(Y=n.R16UI),V===n.UNSIGNED_INT&&(Y=n.R32UI),V===n.BYTE&&(Y=n.R8I),V===n.SHORT&&(Y=n.R16I),V===n.INT&&(Y=n.R32I)),b===n.RG&&(V===n.FLOAT&&(Y=n.RG32F),V===n.HALF_FLOAT&&(Y=n.RG16F),V===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RG8UI),V===n.UNSIGNED_SHORT&&(Y=n.RG16UI),V===n.UNSIGNED_INT&&(Y=n.RG32UI),V===n.BYTE&&(Y=n.RG8I),V===n.SHORT&&(Y=n.RG16I),V===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),V===n.UNSIGNED_INT&&(Y=n.RGB32UI),V===n.BYTE&&(Y=n.RGB8I),V===n.SHORT&&(Y=n.RGB16I),V===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),V===n.UNSIGNED_INT&&(Y=n.RGBA32UI),V===n.BYTE&&(Y=n.RGBA8I),V===n.SHORT&&(Y=n.RGBA16I),V===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),b===n.RGBA){let wt=K?Rl:fe.getTransfer(q);V===n.FLOAT&&(Y=n.RGBA32F),V===n.HALF_FLOAT&&(Y=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Y=wt===_e?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(C,b){let V;return C?b===null||b===Ui||b===Ea?V=n.DEPTH24_STENCIL8:b===xi?V=n.DEPTH32F_STENCIL8:b===Ta&&(V=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ui||b===Ea?V=n.DEPTH_COMPONENT24:b===xi?V=n.DEPTH_COMPONENT32F:b===Ta&&(V=n.DEPTH_COMPONENT16),V}function A(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){let b=C.target;b.removeEventListener("dispose",T),y(b),b.isVideoTexture&&h.delete(b)}function E(C){let b=C.target;b.removeEventListener("dispose",E),U(b)}function y(C){let b=i.get(C);if(b.__webglInit===void 0)return;let V=C.source,q=u.get(V);if(q){let K=q[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(C),Object.keys(q).length===0&&u.delete(V)}i.remove(C)}function S(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let V=C.source,q=u.get(V);delete q[b.__cacheKey],o.memory.textures--}function U(C){let b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let K=0;K<b.__webglFramebuffer[q].length;K++)n.deleteFramebuffer(b.__webglFramebuffer[q][K]);else n.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)n.deleteFramebuffer(b.__webglFramebuffer[q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=C.textures;for(let q=0,K=V.length;q<K;q++){let Y=i.get(V[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(V[q])}i.remove(C)}let R=0;function N(){R=0}function O(){let C=R;return C>=s.maxTextures&&jt("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function I(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){let V=i.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let q=C.image;if(q===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function G(C,b){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function D(C,b){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){J(V,C,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function Z(C,b){let V=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){dt(V,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let Q={[$h]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[Zh]:n.MIRRORED_REPEAT},at={[qe]:n.NEAREST,[Gv]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Tu]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},nt={[Wv]:n.NEVER,[Zv]:n.ALWAYS,[Xv]:n.LESS,[dd]:n.LEQUAL,[qv]:n.EQUAL,[fd]:n.GEQUAL,[Yv]:n.GREATER,[$v]:n.NOTEQUAL};function st(C,b){if(b.type===xi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===pn||b.magFilter===Tu||b.magFilter===sc||b.magFilter===ur||b.minFilter===pn||b.minFilter===Tu||b.minFilter===sc||b.minFilter===ur)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Q[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Q[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Q[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,at[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qe||b.minFilter!==sc&&b.minFilter!==ur||b.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));let q=b.source,K=u.get(q);K===void 0&&(K={},u.set(q,K));let Y=I(b);if(Y!==C.__cacheKey){K[Y]===void 0&&(K[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),K[Y].usedTimes++;let wt=K[C.__cacheKey];wt!==void 0&&(K[C.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),C.__cacheKey=Y,C.__webglTexture=K[Y].texture}return V}function te(C,b,V){return Math.floor(Math.floor(C/V)/b)}function re(C,b,V,q){let Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,q,b.data);else{Y.sort((it,lt)=>it.start-lt.start);let wt=0;for(let it=1;it<Y.length;it++){let lt=Y[wt],Tt=Y[it],Rt=lt.start+lt.count,yt=te(Tt.start,b.width,4),Kt=te(lt.start,b.width,4);Tt.start<=Rt+1&&yt===Kt&&te(Tt.start+Tt.count-1,b.width,4)===yt?lt.count=Math.max(lt.count,Tt.start+Tt.count-lt.start):(++wt,Y[wt]=Tt)}Y.length=wt+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Xt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let it=0,lt=Y.length;it<lt;it++){let Tt=Y[it],Rt=Math.floor(Tt.start/4),yt=Math.ceil(Tt.count/4),Kt=Rt%b.width,z=Math.floor(Rt/b.width),mt=yt,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,Kt,z,mt,ct,V,q,b.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Xt)}}function J(C,b,V){let q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=n.TEXTURE_3D);let K=Gt(C,b),Y=b.source;e.bindTexture(q,C.__webglTexture,n.TEXTURE0+V);let wt=i.get(Y);if(Y.version!==wt.__version||K===!0){e.activeTexture(n.TEXTURE0+V);let pt=fe.getPrimaries(fe.workingColorSpace),Pt=b.colorSpace===Fs?null:fe.getPrimaries(b.colorSpace),Xt=b.colorSpace===Fs||pt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let it=v(b.image,!1,s.maxTextureSize);it=Vt(b,it);let lt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),Rt=_(b.internalFormat,lt,Tt,b.colorSpace,b.isVideoTexture);st(q,b);let yt,Kt=b.mipmaps,z=b.isVideoTexture!==!0,mt=wt.__version===void 0||K===!0,ct=Y.dataReady,St=A(b,it);if(b.isDepthTexture)Rt=M(b.format===dr,b.type),mt&&(z?e.texStorage2D(n.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,lt,Tt,null));else if(b.isDataTexture)if(Kt.length>0){z&&mt&&e.texStorage2D(n.TEXTURE_2D,St,Rt,Kt[0].width,Kt[0].height);for(let ot=0,j=Kt.length;ot<j;ot++)yt=Kt[ot],z?ct&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,yt.width,yt.height,lt,Tt,yt.data):e.texImage2D(n.TEXTURE_2D,ot,Rt,yt.width,yt.height,0,lt,Tt,yt.data);b.generateMipmaps=!1}else z?(mt&&e.texStorage2D(n.TEXTURE_2D,St,Rt,it.width,it.height),ct&&re(b,it,lt,Tt)):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,lt,Tt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Rt,Kt[0].width,Kt[0].height,it.depth);for(let ot=0,j=Kt.length;ot<j;ot++)if(yt=Kt[ot],b.format!==yi)if(lt!==null)if(z){if(ct)if(b.layerUpdates.size>0){let Ct=Cm(yt.width,yt.height,b.format,b.type);for(let qt of b.layerUpdates){let ue=yt.data.subarray(qt*Ct/yt.data.BYTES_PER_ELEMENT,(qt+1)*Ct/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,qt,yt.width,yt.height,1,lt,ue)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,yt.width,yt.height,it.depth,lt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Rt,yt.width,yt.height,it.depth,0,yt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,yt.width,yt.height,it.depth,lt,Tt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Rt,yt.width,yt.height,it.depth,0,lt,Tt,yt.data)}else{z&&mt&&e.texStorage2D(n.TEXTURE_2D,St,Rt,Kt[0].width,Kt[0].height);for(let ot=0,j=Kt.length;ot<j;ot++)yt=Kt[ot],b.format!==yi?lt!==null?z?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,yt.width,yt.height,lt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Rt,yt.width,yt.height,0,yt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ct&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,yt.width,yt.height,lt,Tt,yt.data):e.texImage2D(n.TEXTURE_2D,ot,Rt,yt.width,yt.height,0,lt,Tt,yt.data)}else if(b.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Rt,it.width,it.height,it.depth),ct)if(b.layerUpdates.size>0){let ot=Cm(it.width,it.height,b.format,b.type);for(let j of b.layerUpdates){let Ct=it.data.subarray(j*ot/it.data.BYTES_PER_ELEMENT,(j+1)*ot/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,lt,Tt,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,lt,Tt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,lt,Tt,it.data);else if(b.isData3DTexture)z?(mt&&e.texStorage3D(n.TEXTURE_3D,St,Rt,it.width,it.height,it.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,lt,Tt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,lt,Tt,it.data);else if(b.isFramebufferTexture){if(mt)if(z)e.texStorage2D(n.TEXTURE_2D,St,Rt,it.width,it.height);else{let ot=it.width,j=it.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Rt,ot,j,0,lt,Tt,null),ot>>=1,j>>=1}}else if(Kt.length>0){if(z&&mt){let ot=ut(Kt[0]);e.texStorage2D(n.TEXTURE_2D,St,Rt,ot.width,ot.height)}for(let ot=0,j=Kt.length;ot<j;ot++)yt=Kt[ot],z?ct&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,lt,Tt,yt):e.texImage2D(n.TEXTURE_2D,ot,Rt,lt,Tt,yt);b.generateMipmaps=!1}else if(z){if(mt){let ot=ut(it);e.texStorage2D(n.TEXTURE_2D,St,Rt,ot.width,ot.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,Tt,it)}else e.texImage2D(n.TEXTURE_2D,0,Rt,lt,Tt,it);g(b)&&m(q),wt.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function dt(C,b,V){if(b.image.length!==6)return;let q=Gt(C,b),K=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let Y=i.get(K);if(K.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+V);let wt=fe.getPrimaries(fe.workingColorSpace),pt=b.colorSpace===Fs?null:fe.getPrimaries(b.colorSpace),Pt=b.colorSpace===Fs||wt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let j=0;j<6;j++)!Xt&&!it?lt[j]=v(b.image[j],!0,s.maxCubemapSize):lt[j]=it?b.image[j].image:b.image[j],lt[j]=Vt(b,lt[j]);let Tt=lt[0],Rt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Kt=_(b.internalFormat,Rt,yt,b.colorSpace),z=b.isVideoTexture!==!0,mt=Y.__version===void 0||q===!0,ct=K.dataReady,St=A(b,Tt);st(n.TEXTURE_CUBE_MAP,b);let ot;if(Xt){z&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Kt,Tt.width,Tt.height);for(let j=0;j<6;j++){ot=lt[j].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){let qt=ot[Ct];b.format!==yi?Rt!==null?z?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,qt.width,qt.height,Rt,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Kt,qt.width,qt.height,0,qt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,qt.width,qt.height,Rt,yt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Kt,qt.width,qt.height,0,Rt,yt,qt.data)}}}else{if(ot=b.mipmaps,z&&mt){ot.length>0&&St++;let j=ut(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Kt,j.width,j.height)}for(let j=0;j<6;j++)if(it){z?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,lt[j].width,lt[j].height,Rt,yt,lt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,lt[j].width,lt[j].height,0,Rt,yt,lt[j].data);for(let Ct=0;Ct<ot.length;Ct++){let ue=ot[Ct].image[j].image;z?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,ue.width,ue.height,Rt,yt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Kt,ue.width,ue.height,0,Rt,yt,ue.data)}}else{z?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Rt,yt,lt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,Rt,yt,lt[j]);for(let Ct=0;Ct<ot.length;Ct++){let qt=ot[Ct];z?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,Rt,yt,qt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Kt,Rt,yt,qt.image[j])}}}g(b)&&m(n.TEXTURE_CUBE_MAP),Y.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ft(C,b,V,q,K,Y){let wt=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),Pt=_(V.internalFormat,wt,pt,V.colorSpace),Xt=i.get(b),it=i.get(V);if(it.__renderTarget=b,!Xt.__hasExternalTextures){let lt=Math.max(1,b.width>>Y),Tt=Math.max(1,b.height>>Y);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,Pt,lt,Tt,b.depth,0,wt,pt,null):e.texImage2D(K,Y,Pt,lt,Tt,0,wt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,K,it.__webglTexture,0,L(b)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,K,it.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(C,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let q=b.depthTexture,K=q&&q.isDepthTexture?q.type:null,Y=M(b.stencilBuffer,K),wt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L(b),Y,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,L(b),Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,C)}else{let q=b.textures;for(let K=0;K<q.length;K++){let Y=q[K],wt=r.convert(Y.format,Y.colorSpace),pt=r.convert(Y.type),Pt=_(Y.internalFormat,wt,pt,Y.colorSpace);Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L(b),Pt,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,L(b),Pt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(C,b,V){let q=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(b.depthTexture);if(K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q){if(K.__webglInit===void 0&&(K.__webglInit=!0,b.depthTexture.addEventListener("dispose",T)),K.__webglTexture===void 0){K.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),st(n.TEXTURE_CUBE_MAP,b.depthTexture);let Xt=r.convert(b.depthTexture.format),it=r.convert(b.depthTexture.type),lt;b.depthTexture.format===es?lt=n.DEPTH_COMPONENT24:b.depthTexture.format===dr&&(lt=n.DEPTH24_STENCIL8);for(let Tt=0;Tt<6;Tt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,lt,b.width,b.height,0,Xt,it,null)}}else B(b.depthTexture,0);let Y=K.__webglTexture,wt=L(b),pt=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,Pt=b.depthTexture.format===dr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===es)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,pt,Y,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,pt,Y,0);else if(b.depthTexture.format===dr)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,pt,Y,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,pt,Y,0);else throw new Error("Unknown depthTexture format")}function Lt(C){let b=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=q}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let q=0;q<6;q++)Ut(b.__webglFramebuffer[q],C,q);else{let q=C.texture.mipmaps;q&&q.length>0?Ut(b.__webglFramebuffer[0],C,0):Ut(b.__webglFramebuffer,C,0)}else if(V){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=n.createRenderbuffer(),Wt(b.__webglDepthbuffer[q],C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Y)}}else{let q=C.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Wt(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(C,b,V){let q=i.get(C);b!==void 0&&ft(q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Lt(C)}function Jt(C){let b=C.texture,V=i.get(C),q=i.get(b);C.addEventListener("dispose",E);let K=C.textures,Y=C.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=b.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)V.__webglFramebuffer[pt][Pt]=n.createFramebuffer()}else V.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)V.__webglFramebuffer[pt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(wt)for(let pt=0,Pt=K.length;pt<Pt;pt++){let Xt=i.get(K[pt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Dt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<K.length;pt++){let Pt=K[pt];V.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);let Xt=r.convert(Pt.format,Pt.colorSpace),it=r.convert(Pt.type),lt=_(Pt.internalFormat,Xt,it,Pt.colorSpace,C.isXRRenderTarget===!0),Tt=L(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,lt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),st(n.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)ft(V.__webglFramebuffer[pt][Pt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Pt);else ft(V.__webglFramebuffer[pt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let pt=0,Pt=K.length;pt<Pt;pt++){let Xt=K[pt],it=i.get(Xt),lt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,it.__webglTexture),st(lt,Xt),ft(V.__webglFramebuffer,C,Xt,n.COLOR_ATTACHMENT0+pt,lt,0),g(Xt)&&m(lt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,q.__webglTexture),st(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)ft(V.__webglFramebuffer[Pt],C,b,n.COLOR_ATTACHMENT0,pt,Pt);else ft(V.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,pt,0);g(b)&&m(pt),e.unbindTexture()}C.depthBuffer&&Lt(C)}function tt(C){let b=C.textures;for(let V=0,q=b.length;V<q;V++){let K=b[V];if(g(K)){let Y=x(C),wt=i.get(K).__webglTexture;e.bindTexture(Y,wt),m(Y),e.unbindTexture()}}}let rt=[],et=[];function gt(C){if(C.samples>0){if(Dt(C)===!1){let b=C.textures,V=C.width,q=C.height,K=n.COLOR_BUFFER_BIT,Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(C),pt=b.length>1;if(pt)for(let Xt=0;Xt<b.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Pt=C.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Xt=0;Xt<b.length;Xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Xt]);let it=i.get(b[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,V,q,0,0,V,q,K,n.NEAREST),l===!0&&(rt.length=0,et.length=0,rt.push(n.COLOR_ATTACHMENT0+Xt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push(Y),et.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,et)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Xt=0;Xt<b.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Xt]);let it=i.get(b[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function L(C){return Math.min(s.maxSamples,C.samples)}function Dt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Vt(C,b){let V=C.colorSpace,q=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Wr&&V!==Fs&&(fe.getTransfer(V)===_e?(q!==yi||K!==oi)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",V)),b}function ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=D,this.setTextureCube=Z,this.rebindTextures=he,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Dt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function JA(n,t){function e(i,s=Fs){let r,o=fe.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ym)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gm)return n.BYTE;if(i===xm)return n.SHORT;if(i===Ta)return n.UNSIGNED_SHORT;if(i===Eu)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===_m)return n.ALPHA;if(i===Mm)return n.RGB;if(i===yi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===dr)return n.DEPTH_STENCIL;if(i===Lu)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===Jr)return n.RG;if(i===Iu)return n.RG_INTEGER;if(i===Du)return n.RGBA_INTEGER;if(i===rc||i===oc||i===ac||i===lc)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fu||i===Uu||i===Nu||i===ku)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ku)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bu||i===Ou||i===zu||i===Gu||i===Vu||i===Hu||i===Wu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bu||i===Ou)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gu)return r.COMPRESSED_R11_EAC;if(i===Vu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Hu)return r.COMPRESSED_RG11_EAC;if(i===Wu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xu||i===qu||i===Yu||i===$u||i===Zu||i===ju||i===Qu||i===Ju||i===Ku||i===td||i===ed||i===nd||i===id||i===sd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$u)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ju)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qu)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ju)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ku)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===td)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ed)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nd)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===id)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sd)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rd||i===od||i===ad)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===rd)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===od)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ld||i===cd||i===hd||i===ud)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ld)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ud)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var KA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tT=`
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

}`,Vm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new se({vertexShader:KA,fragmentShader:tT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hm=class extends Ls{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Vm,m={},x=e.getContextAttributes(),_=null,M=null,A=[],T=[],E=new ht,y=null,S=new bn;S.viewport=new Oe;let U=new bn;U.viewport=new Oe;let R=[S,U],N=new wu,O=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let dt=A[J];return dt===void 0&&(dt=new ma,A[J]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(J){let dt=A[J];return dt===void 0&&(dt=new ma,A[J]=dt),dt.getGripSpace()},this.getHand=function(J){let dt=A[J];return dt===void 0&&(dt=new ma,A[J]=dt),dt.getHandSpace()};function B(J){let dt=T.indexOf(J.inputSource);if(dt===-1)return;let ft=A[dt];ft!==void 0&&(ft.update(J.inputSource,J.frame,c||o),ft.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",D);for(let J=0;J<A.length;J++){let dt=T[J];dt!==null&&(T[J]=null,A[J].disconnect(dt))}O=null,I=null,g.reset();for(let J in m)delete m[J];t.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Wt=null,Ut=null;x.depth&&(Ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=x.stencil?dr:es,Wt=x.stencil?Ea:Ui);let Lt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new In(u.textureWidth,u.textureHeight,{format:yi,type:oi,depthTexture:new sr(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new In(d.framebufferWidth,d.framebufferHeight,{format:yi,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(J){for(let dt=0;dt<J.removed.length;dt++){let ft=J.removed[dt],Wt=T.indexOf(ft);Wt>=0&&(T[Wt]=null,A[Wt].disconnect(ft))}for(let dt=0;dt<J.added.length;dt++){let ft=J.added[dt],Wt=T.indexOf(ft);if(Wt===-1){for(let Lt=0;Lt<A.length;Lt++)if(Lt>=T.length){T.push(ft),Wt=Lt;break}else if(T[Lt]===null){T[Lt]=ft,Wt=Lt;break}if(Wt===-1)break}let Ut=A[Wt];Ut&&Ut.connect(ft)}}let Z=new P,Q=new P;function at(J,dt,ft){Z.setFromMatrixPosition(dt.matrixWorld),Q.setFromMatrixPosition(ft.matrixWorld);let Wt=Z.distanceTo(Q),Ut=dt.projectionMatrix.elements,Lt=ft.projectionMatrix.elements,he=Ut[14]/(Ut[10]-1),Jt=Ut[14]/(Ut[10]+1),tt=(Ut[9]+1)/Ut[5],rt=(Ut[9]-1)/Ut[5],et=(Ut[8]-1)/Ut[0],gt=(Lt[8]+1)/Lt[0],L=he*et,Dt=he*gt,xt=Wt/(-et+gt),Vt=xt*-et;if(dt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Vt),J.translateZ(xt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ut[10]===-1)J.projectionMatrix.copy(dt.projectionMatrix),J.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let ut=he+xt,C=Jt+xt,b=L-Vt,V=Dt+(Wt-Vt),q=tt*Jt/C*ut,K=rt*Jt/C*ut;J.projectionMatrix.makePerspective(b,V,q,K,ut,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function nt(J,dt){dt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(dt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let dt=J.near,ft=J.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),N.near=U.near=S.near=dt,N.far=U.far=S.far=ft,(O!==N.near||I!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,I=N.far),N.layers.mask=J.layers.mask|6,S.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Wt=J.parent,Ut=N.cameras;nt(N,Wt);for(let Lt=0;Lt<Ut.length;Lt++)nt(Ut[Lt],Wt);Ut.length===2?at(N,S,U):N.projectionMatrix.copy(S.projectionMatrix),st(J,N,Wt)};function st(J,dt,ft){ft===null?J.matrix.copy(dt.matrixWorld):(J.matrix.copy(ft.matrixWorld),J.matrix.invert(),J.matrix.multiply(dt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(dt.projectionMatrix),J.projectionMatrixInverse.copy(dt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return m[J]};let Gt=null;function te(J,dt){if(h=dt.getViewerPose(c||o),p=dt,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Wt=!1;ft.length!==N.cameras.length&&(N.cameras.length=0,Wt=!0);for(let Jt=0;Jt<ft.length;Jt++){let tt=ft[Jt],rt=null;if(d!==null)rt=d.getViewport(tt);else{let gt=f.getViewSubImage(u,tt);rt=gt.viewport,Jt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let et=R[Jt];et===void 0&&(et=new bn,et.layers.enable(Jt),et.viewport=new Oe,R[Jt]=et),et.matrix.fromArray(tt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(tt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(rt.x,rt.y,rt.width,rt.height),Jt===0&&(N.matrix.copy(et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Wt===!0&&N.cameras.push(et)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Jt=f.getDepthInformation(ft[0]);Jt&&Jt.isValid&&Jt.texture&&g.init(Jt,s.renderState)}if(Ut&&Ut.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Jt=0;Jt<ft.length;Jt++){let tt=ft[Jt].camera;if(tt){let rt=m[tt];rt||(rt=new Vl,m[tt]=rt);let et=f.getCameraImage(tt);rt.sourceTexture=et}}}}for(let ft=0;ft<A.length;ft++){let Wt=T[ft],Ut=A[ft];Wt!==null&&Ut!==void 0&&Ut.update(Wt,dt,c||o)}Gt&&Gt(J,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let re=new Ry;re.setAnimationLoop(te),this.setAnimationLoop=function(J){Gt=J},this.dispose=function(){}}},io=new Di,eT=new Ce;function nT(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Am(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,M){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,io.copy(M),io.x*=-1,io.y*=-1,io.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(io.y*=-1,io.z*=-1),g.envMapRotation.value.setFromMatrix4(eT.makeRotationFromEuler(io)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iT(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let M=_.program;i.uniformBlockBinding(x,M)}function c(x,_){let M=s[x.id];M===void 0&&(p(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",g));let A=_.program;i.updateUBOMapping(x,A);let T=t.render.frame;r[x.id]!==T&&(u(x),r[x.id]=T)}function h(x){let _=f();x.__bindingPointIndex=_;let M=n.createBuffer(),A=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=s[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,E=M.length;T<E;T++){let y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,U=y.length;S<U;S++){let R=y[S];if(d(R,T,S,A)===!0){let N=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],I=0;for(let B=0;B<O.length;B++){let G=O[B],D=v(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+I,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,I),I+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,_,M,A){let T=x.value,E=_+"_"+M;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{let y=A[E];if(typeof T=="number"||typeof T=="boolean"){if(y!==T)return A[E]=T,!0}else if(y.equals(T)===!1)return y.copy(T),!0}return!1}function p(x){let _=x.uniforms,M=0,A=16;for(let E=0,y=_.length;E<y;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let U=0,R=S.length;U<R;U++){let N=S[U],O=Array.isArray(N.value)?N.value:[N.value];for(let I=0,B=O.length;I<B;I++){let G=O[I],D=v(G),Z=M%A,Q=Z%D.boundary,at=Z+Q;M+=Q,at!==0&&A-at<D.storage&&(M+=A-at),N.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=D.storage}}}let T=M%A;return T>0&&(M+=A-T),x.__size=M,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):jt("WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var sT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function rT(){return os===null&&(os=new Ol(sT,16,16,Jr,vi),os.name="DFG_LUT",os.minFilter=pn,os.magFilter=pn,os.wrapS=Ki,os.wrapT=Ki,os.generateMipmaps=!1,os.needsUpdate=!0),os}var xd=class{constructor(t={}){let{canvas:e=jv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=oi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,g=new Set([Du,Iu,Pu]),m=new Set([oi,Ui,Ta,Ea,Cu,Ru]),x=new Uint32Array(4),_=new Int32Array(4),M=null,A=null,T=[],E=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,U=!1;this._outputColorSpace=ii;let R=0,N=0,O=null,I=-1,B=null,G=new Oe,D=new Oe,Z=null,Q=new Qt(0),at=0,nt=e.width,st=e.height,Gt=1,te=null,re=null,J=new Oe(0,0,nt,st),dt=new Oe(0,0,nt,st),ft=!1,Wt=new zl,Ut=!1,Lt=!1,he=new Ce,Jt=new P,tt=new Oe,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function gt(){return O===null?Gt:1}let L=i;function Dt(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",ue,!1),L===null){let k="webgl2";if(L=Dt(k,w),L===null)throw Dt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw Zt("WebGLRenderer: "+w.message),w}let xt,Vt,ut,C,b,V,q,K,Y,wt,pt,Pt,Xt,it,lt,Tt,Rt,yt,Kt,z,mt,ct,St;function ot(){xt=new f4(L),xt.init(),mt=new JA(L,xt),Vt=new r4(L,xt,t,mt),ut=new jA(L,xt),Vt.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),C=new g4(L),b=new NA,V=new QA(L,xt,ut,b,Vt,mt,C),q=new d4(S),K=new Mb(L),ct=new i4(L,K),Y=new p4(L,K,C,ct),wt=new v4(L,Y,K,ct,C),yt=new x4(L,Vt,V),lt=new o4(b),pt=new UA(S,q,xt,Vt,ct,lt),Pt=new nT(S,b),Xt=new BA,it=new WA(xt),Rt=new n4(S,q,ut,wt,p,l),Tt=new ZA(S,wt,Vt),St=new iT(L,C,Vt,ut),Kt=new s4(L,xt,C),z=new m4(L,xt,C),C.programs=pt.programs,S.capabilities=Vt,S.extensions=xt,S.properties=b,S.renderLists=Xt,S.shadowMap=Tt,S.state=ut,S.info=C}ot(),v!==oi&&(y=new _4(v,e.width,e.height,s,r));let j=new Hm(S,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Gt},this.setPixelRatio=function(w){w!==void 0&&(Gt=w,this.setSize(nt,st,!1))},this.getSize=function(w){return w.set(nt,st)},this.setSize=function(w,k,X=!0){if(j.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=w,st=k,e.width=Math.floor(w*Gt),e.height=Math.floor(k*Gt),X===!0&&(e.style.width=w+"px",e.style.height=k+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(nt*Gt,st*Gt).floor()},this.setDrawingBufferSize=function(w,k,X){nt=w,st=k,Gt=X,e.width=Math.floor(w*X),e.height=Math.floor(k*X),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===oi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,k,X,H){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,k,X,H),ut.viewport(G.copy(J).multiplyScalar(Gt).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,k,X,H){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,k,X,H),ut.scissor(D.copy(dt).multiplyScalar(Gt).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){ut.setScissorTest(ft=w)},this.setOpaqueSort=function(w){te=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,X=!0){let H=0;if(w){let W=!1;if(O!==null){let Mt=O.texture.format;W=g.has(Mt)}if(W){let Mt=O.texture.type,At=m.has(Mt),bt=Rt.getClearColor(),It=Rt.getClearAlpha(),Bt=bt.r,ee=bt.g,ce=bt.b;At?(x[0]=Bt,x[1]=ee,x[2]=ce,x[3]=It,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=Bt,_[1]=ee,_[2]=ce,_[3]=It,L.clearBufferiv(L.COLOR,0,_))}else H|=L.COLOR_BUFFER_BIT}k&&(H|=L.DEPTH_BUFFER_BIT),X&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",ue,!1),Rt.dispose(),Xt.dispose(),it.dispose(),b.dispose(),q.dispose(),wt.dispose(),ct.dispose(),St.dispose(),pt.dispose(),j.dispose(),j.removeEventListener("sessionstart",vr),j.removeEventListener("sessionend",yr),fs.stop()};function Ct(w){w.preventDefault(),Il("WebGLRenderer: Context Lost."),U=!0}function qt(){Il("WebGLRenderer: Context Restored."),U=!1;let w=C.autoReset,k=Tt.enabled,X=Tt.autoUpdate,H=Tt.needsUpdate,W=Tt.type;ot(),C.autoReset=w,Tt.enabled=k,Tt.autoUpdate=X,Tt.needsUpdate=H,Tt.type=W}function ue(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){let k=w.target;k.removeEventListener("dispose",oe),Tn(k)}function Tn(w){En(w),b.remove(w)}function En(w){let k=b.get(w).programs;k!==void 0&&(k.forEach(function(X){pt.releaseProgram(X)}),w.isShaderMaterial&&pt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,X,H,W,Mt){k===null&&(k=rt);let At=W.isMesh&&W.matrixWorld.determinant()<0,bt=Hd(w,k,X,H,W);ut.setMaterial(H,At);let It=X.index,Bt=1;if(H.wireframe===!0){if(It=Y.getWireframeAttribute(X),It===void 0)return;Bt=2}let ee=X.drawRange,ce=X.attributes.position,zt=ee.start*Bt,be=(ee.start+ee.count)*Bt;Mt!==null&&(zt=Math.max(zt,Mt.start*Bt),be=Math.min(be,(Mt.start+Mt.count)*Bt)),It!==null?(zt=Math.max(zt,0),be=Math.min(be,It.count)):ce!=null&&(zt=Math.max(zt,0),be=Math.min(be,ce.count));let Ve=be-zt;if(Ve<0||Ve===1/0)return;ct.setup(W,H,bt,X,It);let Ne,we=Kt;if(It!==null&&(Ne=K.get(It),we=z,we.setIndex(Ne)),W.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*gt()),we.setMode(L.LINES)):we.setMode(L.TRIANGLES);else if(W.isLine){let vn=H.linewidth;vn===void 0&&(vn=1),ut.setLineWidth(vn*gt()),W.isLineSegments?we.setMode(L.LINES):W.isLineLoop?we.setMode(L.LINE_LOOP):we.setMode(L.LINE_STRIP)}else W.isPoints?we.setMode(L.POINTS):W.isSprite&&we.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Dl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))we.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let vn=W._multiDrawStarts,Ft=W._multiDrawCounts,Hn=W._multiDrawCount,ge=It?K.get(It).bytesPerElement:1,wi=b.get(H).currentProgram.getUniforms();for(let zi=0;zi<Hn;zi++)wi.setValue(L,"_gl_DrawID",zi),we.render(vn[zi]/ge,Ft[zi])}else if(W.isInstancedMesh)we.renderInstances(zt,Ve,W.count);else if(X.isInstancedBufferGeometry){let vn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ft=Math.min(X.instanceCount,vn);we.renderInstances(zt,Ve,Ft)}else we.render(zt,Ve)};function Oa(w,k,X){w.transparent===!0&&w.side===Sn&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,bi(w,k,X),w.side=Rs,w.needsUpdate=!0,bi(w,k,X),w.side=Sn):bi(w,k,X)}this.compile=function(w,k,X=null){X===null&&(X=w),A=it.get(X),A.init(k),E.push(A),X.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),w!==X&&w.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights();let H=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){let bt=Mt[At];Oa(bt,X,W),H.add(bt)}else Oa(Mt,X,W),H.add(Mt)}),A=E.pop(),H},this.compileAsync=function(w,k,X=null){let H=this.compile(w,k,X);return new Promise(W=>{function Mt(){if(H.forEach(function(At){b.get(At).currentProgram.isReady()&&H.delete(At)}),H.size===0){W(w);return}setTimeout(Mt,10)}xt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Oi=null;function ho(w){Oi&&Oi(w)}function vr(){fs.stop()}function yr(){fs.start()}let fs=new Ry;fs.setAnimationLoop(ho),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(w){Oi=w,j.setAnimationLoop(w),w===null?fs.stop():fs.start()},j.addEventListener("sessionstart",vr),j.addEventListener("sessionend",yr),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;let X=j.enabled===!0&&j.isPresenting===!0,H=y!==null&&(O===null||X)&&y.begin(S,O);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,k,O),A=it.get(w,E.length),A.init(k),E.push(A),he.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Wt.setFromProjectionMatrix(he,Ii,k.reversedDepth),Lt=this.localClippingEnabled,Ut=lt.init(this.clippingPlanes,Lt),M=Xt.get(w,T.length),M.init(),T.push(M),j.enabled===!0&&j.isPresenting===!0){let At=S.xr.getDepthSensingMesh();At!==null&&uo(At,k,-1/0,S.sortObjects)}uo(w,k,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(te,re),et=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,et&&Rt.addToRenderList(M,w),this.info.render.frame++,Ut===!0&&lt.beginShadows();let W=A.state.shadowsArray;if(Tt.render(W,w,k),Ut===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&y.hasRenderPass())===!1){let At=M.opaque,bt=M.transmissive;if(A.setupLights(),k.isArrayCamera){let It=k.cameras;if(bt.length>0)for(let Bt=0,ee=It.length;Bt<ee;Bt++){let ce=It[Bt];ps(At,bt,w,ce)}et&&Rt.render(w);for(let Bt=0,ee=It.length;Bt<ee;Bt++){let ce=It[Bt];Mc(M,w,ce,ce.viewport)}}else bt.length>0&&ps(At,bt,w,k),et&&Rt.render(w),Mc(M,w,k)}O!==null&&N===0&&(V.updateMultisampleRenderTarget(O),V.updateRenderTargetMipmap(O)),H&&y.end(S),w.isScene===!0&&w.onAfterRender(S,w,k),ct.resetDefaultState(),I=-1,B=null,E.pop(),E.length>0?(A=E[E.length-1],Ut===!0&&lt.setGlobalState(S.clippingPlanes,A.state.camera)):A=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function uo(w,k,X,H){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Wt.intersectsSprite(w)){H&&tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(he);let At=wt.update(w),bt=w.material;bt.visible&&M.push(w,At,bt,X,tt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Wt.intersectsObject(w))){let At=wt.update(w),bt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),tt.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),tt.copy(At.boundingSphere.center)),tt.applyMatrix4(w.matrixWorld).applyMatrix4(he)),Array.isArray(bt)){let It=At.groups;for(let Bt=0,ee=It.length;Bt<ee;Bt++){let ce=It[Bt],zt=bt[ce.materialIndex];zt&&zt.visible&&M.push(w,At,zt,X,tt.z,ce)}}else bt.visible&&M.push(w,At,bt,X,tt.z,null)}}let Mt=w.children;for(let At=0,bt=Mt.length;At<bt;At++)uo(Mt[At],k,X,H)}function Mc(w,k,X,H){let{opaque:W,transmissive:Mt,transparent:At}=w;A.setupLightsView(X),Ut===!0&&lt.setGlobalState(S.clippingPlanes,X),H&&ut.viewport(G.copy(H)),W.length>0&&Un(W,k,X),Mt.length>0&&Un(Mt,k,X),At.length>0&&Un(At,k,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ps(w,k,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let zt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new In(1,1,{generateMipmaps:!0,type:zt?vi:oi,minFilter:ur,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Mt=A.state.transmissionRenderTarget[H.id],At=H.viewport||G;Mt.setSize(At.z*S.transmissionResolutionScale,At.w*S.transmissionResolutionScale);let bt=S.getRenderTarget(),It=S.getActiveCubeFace(),Bt=S.getActiveMipmapLevel();S.setRenderTarget(Mt),S.getClearColor(Q),at=S.getClearAlpha(),at<1&&S.setClearColor(16777215,.5),S.clear(),et&&Rt.render(X);let ee=S.toneMapping;S.toneMapping=Fi;let ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Ut===!0&&lt.setGlobalState(S.clippingPlanes,H),Un(w,X,H),V.updateMultisampleRenderTarget(Mt),V.updateRenderTargetMipmap(Mt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let be=0,Ve=k.length;be<Ve;be++){let Ne=k[be],{object:we,geometry:vn,material:Ft,group:Hn}=Ne;if(Ft.side===Sn&&we.layers.test(H.layers)){let ge=Ft.side;Ft.side=mn,Ft.needsUpdate=!0,Os(we,X,H,vn,Ft,Hn),Ft.side=ge,Ft.needsUpdate=!0,zt=!0}}zt===!0&&(V.updateMultisampleRenderTarget(Mt),V.updateRenderTargetMipmap(Mt))}S.setRenderTarget(bt,It,Bt),S.setClearColor(Q,at),ce!==void 0&&(H.viewport=ce),S.toneMapping=ee}function Un(w,k,X){let H=k.isScene===!0?k.overrideMaterial:null;for(let W=0,Mt=w.length;W<Mt;W++){let At=w[W],{object:bt,geometry:It,group:Bt}=At,ee=At.material;ee.allowOverride===!0&&H!==null&&(ee=H),bt.layers.test(X.layers)&&Os(bt,k,X,It,ee,Bt)}}function Os(w,k,X,H,W,Mt){w.onBeforeRender(S,k,X,H,W,Mt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(S,k,X,H,w,Mt),W.transparent===!0&&W.side===Sn&&W.forceSinglePass===!1?(W.side=mn,W.needsUpdate=!0,S.renderBufferDirect(X,k,H,W,w,Mt),W.side=Rs,W.needsUpdate=!0,S.renderBufferDirect(X,k,H,W,w,Mt),W.side=Sn):S.renderBufferDirect(X,k,H,W,w,Mt),w.onAfterRender(S,k,X,H,W,Mt)}function bi(w,k,X){k.isScene!==!0&&(k=rt);let H=b.get(w),W=A.state.lights,Mt=A.state.shadowsArray,At=W.state.version,bt=pt.getParameters(w,W.state,Mt,k,X),It=pt.getProgramCacheKey(bt),Bt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=q.get(w.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",oe),Bt=new Map,H.programs=Bt);let ce=Bt.get(It);if(ce!==void 0){if(H.currentProgram===ce&&H.lightsStateVersion===At)return Ga(w,bt),ce}else bt.uniforms=pt.getUniforms(w),w.onBeforeCompile(bt,S),ce=pt.acquireProgram(bt,It),Bt.set(It,ce),H.uniforms=bt.uniforms;let zt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=lt.uniform),Ga(w,bt),H.needsLights=Wd(w),H.lightsStateVersion=At,H.needsLights&&(zt.ambientLightColor.value=W.state.ambient,zt.lightProbe.value=W.state.probe,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.currentProgram=ce,H.uniformsList=null,ce}function za(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Ra.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Ga(w,k){let X=b.get(w);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Hd(w,k,X,H,W){k.isScene!==!0&&(k=rt),V.resetTextureUnits();let Mt=k.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,bt=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Wr,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Bt=q.get(H.envMap||At,It),ee=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ce=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!X.morphAttributes.position,be=!!X.morphAttributes.normal,Ve=!!X.morphAttributes.color,Ne=Fi;H.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ne=S.toneMapping);let we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vn=we!==void 0?we.length:0,Ft=b.get(H),Hn=A.state.lights;if(Ut===!0&&(Lt===!0||w!==B)){let rn=w===B&&H.id===I;lt.setState(H,w,rn)}let ge=!1;H.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Hn.state.version||Ft.outputColorSpace!==bt||W.isBatchedMesh&&Ft.batching===!1||!W.isBatchedMesh&&Ft.batching===!0||W.isBatchedMesh&&Ft.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ft.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ft.instancing===!1||!W.isInstancedMesh&&Ft.instancing===!0||W.isSkinnedMesh&&Ft.skinning===!1||!W.isSkinnedMesh&&Ft.skinning===!0||W.isInstancedMesh&&Ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ft.instancingMorph===!1&&W.morphTexture!==null||Ft.envMap!==Bt||H.fog===!0&&Ft.fog!==Mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==ee||Ft.vertexTangents!==ce||Ft.morphTargets!==zt||Ft.morphNormals!==be||Ft.morphColors!==Ve||Ft.toneMapping!==Ne||Ft.morphTargetsCount!==vn)&&(ge=!0):(ge=!0,Ft.__version=H.version);let wi=Ft.currentProgram;ge===!0&&(wi=bi(H,k,W));let zi=!1,_r=!1,fo=!1,Ae=wi.getUniforms(),hn=Ft.uniforms;if(ut.useProgram(wi.program)&&(zi=!0,_r=!0,fo=!0),H.id!==I&&(I=H.id,_r=!0),zi||B!==w){ut.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(L,"projectionMatrix",w.projectionMatrix),Ae.setValue(L,"viewMatrix",w.matrixWorldInverse);let Gs=Ae.map.cameraPosition;Gs!==void 0&&Gs.setValue(L,Jt.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),B!==w&&(B=w,_r=!0,fo=!0)}if(Ft.needsLights&&(Hn.state.directionalShadowMap.length>0&&Ae.setValue(L,"directionalShadowMap",Hn.state.directionalShadowMap,V),Hn.state.spotShadowMap.length>0&&Ae.setValue(L,"spotShadowMap",Hn.state.spotShadowMap,V),Hn.state.pointShadowMap.length>0&&Ae.setValue(L,"pointShadowMap",Hn.state.pointShadowMap,V)),W.isSkinnedMesh){Ae.setOptional(L,W,"bindMatrix"),Ae.setOptional(L,W,"bindMatrixInverse");let rn=W.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ae.setValue(L,"boneTexture",rn.boneTexture,V))}W.isBatchedMesh&&(Ae.setOptional(L,W,"batchingTexture"),Ae.setValue(L,"batchingTexture",W._matricesTexture,V),Ae.setOptional(L,W,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",W._indirectTexture,V),Ae.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",W._colorsTexture,V));let zs=X.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&yt.update(W,X,wi),(_r||Ft.receiveShadow!==W.receiveShadow)&&(Ft.receiveShadow=W.receiveShadow,Ae.setValue(L,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(hn.envMapIntensity.value=k.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=rT()),_r&&(Ae.setValue(L,"toneMappingExposure",S.toneMappingExposure),Ft.needsLights&&bc(hn,fo),Mt&&H.fog===!0&&Pt.refreshFogUniforms(hn,Mt),Pt.refreshMaterialUniforms(hn,H,Gt,st,A.state.transmissionRenderTarget[w.id]),Ra.upload(L,za(Ft),hn,V)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ra.upload(L,za(Ft),hn,V),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(L,"center",W.center),Ae.setValue(L,"modelViewMatrix",W.modelViewMatrix),Ae.setValue(L,"normalMatrix",W.normalMatrix),Ae.setValue(L,"modelMatrix",W.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let rn=H.uniformsGroups;for(let Gs=0,po=rn.length;Gs<po;Gs++){let A0=rn[Gs];St.update(A0,wi),St.bind(A0,wi)}}return wi}function bc(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Wd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,k,X){let H=b.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),b.get(w.texture).__webglTexture=k,b.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let X=b.get(w);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let F=L.createFramebuffer();this.setRenderTarget=function(w,k=0,X=0){O=w,R=k,N=X;let H=null,W=!1,Mt=!1;if(w){let bt=b.get(w);if(bt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(L.FRAMEBUFFER,bt.__webglFramebuffer),G.copy(w.viewport),D.copy(w.scissor),Z=w.scissorTest,ut.viewport(G),ut.scissor(D),ut.setScissorTest(Z),I=-1;return}else if(bt.__webglFramebuffer===void 0)V.setupRenderTarget(w);else if(bt.__hasExternalTextures)V.rebindTextures(w,b.get(w.texture).__webglTexture,b.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(bt.__boundDepthTexture!==ee){if(ee!==null&&b.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(w)}}let It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let Bt=b.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?H=Bt[k][X]:H=Bt[k],W=!0):w.samples>0&&V.useMultisampledRTT(w)===!1?H=b.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[X]:H=Bt,G.copy(w.viewport),D.copy(w.scissor),Z=w.scissorTest}else G.copy(J).multiplyScalar(Gt).floor(),D.copy(dt).multiplyScalar(Gt).floor(),Z=ft;if(X!==0&&(H=F),ut.bindFramebuffer(L.FRAMEBUFFER,H)&&ut.drawBuffers(w,H),ut.viewport(G),ut.scissor(D),ut.setScissorTest(Z),W){let bt=b.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,X)}else if(Mt){let bt=k;for(let It=0;It<w.textures.length;It++){let Bt=b.get(w.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Bt.__webglTexture,X,bt)}}else if(w!==null&&X!==0){let bt=b.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,X)}I=-1},this.readRenderTargetPixels=function(w,k,X,H,W,Mt,At,bt=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=b.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){ut.bindFramebuffer(L.FRAMEBUFFER,It);try{let Bt=w.textures[bt],ee=Bt.format,ce=Bt.type;if(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),!Vt.textureFormatReadable(ee)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(ce)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-H&&X>=0&&X<=w.height-W&&L.readPixels(k,X,H,W,mt.convert(ee),mt.convert(ce),Mt)}finally{let Bt=O!==null?b.get(O).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,k,X,H,W,Mt,At,bt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=b.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(k>=0&&k<=w.width-H&&X>=0&&X<=w.height-W){ut.bindFramebuffer(L.FRAMEBUFFER,It);let Bt=w.textures[bt],ee=Bt.format,ce=Bt.type;if(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),!Vt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.bufferData(L.PIXEL_PACK_BUFFER,Mt.byteLength,L.STREAM_READ),L.readPixels(k,X,H,W,mt.convert(ee),mt.convert(ce),0);let be=O!==null?b.get(O).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,be);let Ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jv(L,Ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Mt),L.deleteBuffer(zt),L.deleteSync(Ve),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,X=0){let H=Math.pow(2,-X),W=Math.floor(w.image.width*H),Mt=Math.floor(w.image.height*H),At=k!==null?k.x:0,bt=k!==null?k.y:0;V.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,At,bt,W,Mt),ut.unbindTexture()};let $=L.createFramebuffer(),_t=L.createFramebuffer();this.copyTextureToTexture=function(w,k,X=null,H=null,W=0,Mt=0){let At,bt,It,Bt,ee,ce,zt,be,Ve,Ne=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(X!==null)At=X.max.x-X.min.x,bt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Bt=X.min.x,ee=X.min.y,ce=X.isBox3?X.min.z:0;else{let hn=Math.pow(2,-W);At=Math.floor(Ne.width*hn),bt=Math.floor(Ne.height*hn),w.isDataArrayTexture?It=Ne.depth:w.isData3DTexture?It=Math.floor(Ne.depth*hn):It=1,Bt=0,ee=0,ce=0}H!==null?(zt=H.x,be=H.y,Ve=H.z):(zt=0,be=0,Ve=0);let we=mt.convert(k.format),vn=mt.convert(k.type),Ft;k.isData3DTexture?(V.setTexture3D(k,0),Ft=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(V.setTexture2DArray(k,0),Ft=L.TEXTURE_2D_ARRAY):(V.setTexture2D(k,0),Ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Hn=L.getParameter(L.UNPACK_ROW_LENGTH),ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wi=L.getParameter(L.UNPACK_SKIP_PIXELS),zi=L.getParameter(L.UNPACK_SKIP_ROWS),_r=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ne.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ne.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ee),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ce);let fo=w.isDataArrayTexture||w.isData3DTexture,Ae=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let hn=b.get(w),zs=b.get(k),rn=b.get(hn.__renderTarget),Gs=b.get(zs.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,rn.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gs.__webglFramebuffer);for(let po=0;po<It;po++)fo&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(w).__webglTexture,W,ce+po),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(k).__webglTexture,Mt,Ve+po)),L.blitFramebuffer(Bt,ee,At,bt,zt,be,At,bt,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||b.has(w)){let hn=b.get(w),zs=b.get(k);ut.bindFramebuffer(L.READ_FRAMEBUFFER,$),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,_t);for(let rn=0;rn<It;rn++)fo?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,hn.__webglTexture,W,ce+rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,hn.__webglTexture,W),Ae?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zs.__webglTexture,Mt,Ve+rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zs.__webglTexture,Mt),W!==0?L.blitFramebuffer(Bt,ee,At,bt,zt,be,At,bt,L.COLOR_BUFFER_BIT,L.NEAREST):Ae?L.copyTexSubImage3D(Ft,Mt,zt,be,Ve+rn,Bt,ee,At,bt):L.copyTexSubImage2D(Ft,Mt,zt,be,Bt,ee,At,bt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ae?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ft,Mt,zt,be,Ve,At,bt,It,we,vn,Ne.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ft,Mt,zt,be,Ve,At,bt,It,we,Ne.data):L.texSubImage3D(Ft,Mt,zt,be,Ve,At,bt,It,we,vn,Ne):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Mt,zt,be,At,bt,we,vn,Ne.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Mt,zt,be,Ne.width,Ne.height,we,Ne.data):L.texSubImage2D(L.TEXTURE_2D,Mt,zt,be,At,bt,we,vn,Ne);L.pixelStorei(L.UNPACK_ROW_LENGTH,Hn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,zi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_r),Mt===0&&k.generateMipmaps&&L.generateMipmap(Ft),ut.unbindTexture()},this.initRenderTarget=function(w){b.get(w).__webglFramebuffer===void 0&&V.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?V.setTextureCube(w,0):w.isData3DTexture?V.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?V.setTexture2DArray(w,0):V.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){R=0,N=0,O=null,ut.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function _d(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new le,c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Fy(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=Fy(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Fy(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new $t(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function oT(n){let t=Math.min(1,Math.max(0,n/9)),e=2.98*(1-t)**1.04+.09;return{attach:-2.02+5.1*t**.97+.13*(1-t)**4,reach:e,droop:.09+.165*e,branches:13-Math.floor(n*.7)}}function Uy(n,t,e){let{attach:i,reach:s,droop:r}=oT(n),o=Math.max(0,(t-.68)/.32),a=s*t,l=i-r*(.08*t+.58*t**1.95+.34*o*o);return[Math.cos(e)*a,l,Math.sin(e)*a]}var Md=`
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
  }`;var Ni=`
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
`;function bd(n,t,e=new Float32Array(n.length),i){let s=new le;s.setAttribute("position",new $t(e,3).setUsage(Us)),s.setAttribute("style",new $t(n,3)),s.setAttribute("hue",new $t(t,3)),s.setAttribute("visibility",new $t(new Float32Array(n.length/3).fill(1),1).setUsage(Us));let r=new se({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ue,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uSpin:{value:0},uTint:{value:new P(1,1,1)},uFloor:{value:.18},uSize:{value:1},...i},vertexShader:`
      attribute vec3 style, hue;
      attribute float visibility;
      uniform float uTime, uDpr, uAlpha, uSpin, uFloor, uSize;
      varying float vLight;
      varying vec3 vHue;
      ${i?Ni:""}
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
      }`}),o=new Ye(s,r);return o.frustumCulled=!1,o.renderOrder=2,o}function Wm(){let n=URL.createObjectURL(new Blob([`(()=>{var K=0,J=1,$=2,v=3,tt=4,et=5,ot=6,nt=7;var ct=null;function ut(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function ht(...c){c=ut(c);let t="THREE."+c.shift();if(ct)ct("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}var ft={[K]:J,[$]:ot,[tt]:nt,[v]:et,[J]:K,[ot]:$,[nt]:tt,[et]:v};var gt=Math.PI/180,zt=180/Math.PI;function P(c,t,e){return Math.max(t,Math.min(e,c))}var j=class{constructor(t=0,e=0,o=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=o,this._w=s}static slerpFlat(t,e,o,s,n,u,l){let p=o[s+0],r=o[s+1],i=o[s+2],h=o[s+3],_=n[u+0],a=n[u+1],d=n[u+2],I=n[u+3];if(h!==I||p!==_||r!==a||i!==d){let x=p*_+r*a+i*d+h*I;x<0&&(_=-_,a=-a,d=-d,I=-I,x=-x);let f=1-l;if(x<.9995){let m=Math.acos(x),y=Math.sin(m);f=Math.sin(f*m)/y,l=Math.sin(l*m)/y,p=p*f+_*l,r=r*f+a*l,i=i*f+d*l,h=h*f+I*l}else{p=p*f+_*l,r=r*f+a*l,i=i*f+d*l,h=h*f+I*l;let m=1/Math.sqrt(p*p+r*r+i*i+h*h);p*=m,r*=m,i*=m,h*=m}}t[e]=p,t[e+1]=r,t[e+2]=i,t[e+3]=h}static multiplyQuaternionsFlat(t,e,o,s,n,u){let l=o[s],p=o[s+1],r=o[s+2],i=o[s+3],h=n[u],_=n[u+1],a=n[u+2],d=n[u+3];return t[e]=l*d+i*h+p*a-r*_,t[e+1]=p*d+i*_+r*h-l*a,t[e+2]=r*d+i*a+l*_-p*h,t[e+3]=i*d-l*h-p*_-r*a,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,o,s){return this._x=t,this._y=e,this._z=o,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let o=t._x,s=t._y,n=t._z,u=t._order,l=Math.cos,p=Math.sin,r=l(o/2),i=l(s/2),h=l(n/2),_=p(o/2),a=p(s/2),d=p(n/2);switch(u){case"XYZ":this._x=_*i*h+r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h-_*a*d;break;case"YXZ":this._x=_*i*h+r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h+_*a*d;break;case"ZXY":this._x=_*i*h-r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h-_*a*d;break;case"ZYX":this._x=_*i*h-r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h+_*a*d;break;case"YZX":this._x=_*i*h+r*a*d,this._y=r*a*h+_*i*d,this._z=r*i*d-_*a*h,this._w=r*i*h-_*a*d;break;case"XZY":this._x=_*i*h-r*a*d,this._y=r*a*h-_*i*d,this._z=r*i*d+_*a*h,this._w=r*i*h+_*a*d;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let o=e/2,s=Math.sin(o);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,o=e[0],s=e[4],n=e[8],u=e[1],l=e[5],p=e[9],r=e[2],i=e[6],h=e[10],_=o+l+h;if(_>0){let a=.5/Math.sqrt(_+1);this._w=.25/a,this._x=(i-p)*a,this._y=(n-r)*a,this._z=(u-s)*a}else if(o>l&&o>h){let a=2*Math.sqrt(1+o-l-h);this._w=(i-p)/a,this._x=.25*a,this._y=(s+u)/a,this._z=(n+r)/a}else if(l>h){let a=2*Math.sqrt(1+l-o-h);this._w=(n-r)/a,this._x=(s+u)/a,this._y=.25*a,this._z=(p+i)/a}else{let a=2*Math.sqrt(1+h-o-l);this._w=(u-s)/a,this._x=(n+r)/a,this._y=(p+i)/a,this._z=.25*a}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let o=t.dot(e)+1;return o<1e-8?(o=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=o):(this._x=0,this._y=-t.z,this._z=t.y,this._w=o)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=o),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(P(this.dot(t),-1,1)))}rotateTowards(t,e){let o=this.angleTo(t);if(o===0)return this;let s=Math.min(1,e/o);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let o=t._x,s=t._y,n=t._z,u=t._w,l=e._x,p=e._y,r=e._z,i=e._w;return this._x=o*i+u*l+s*r-n*p,this._y=s*i+u*p+n*l-o*r,this._z=n*i+u*r+o*p-s*l,this._w=u*i-o*l-s*p-n*r,this._onChangeCallback(),this}slerp(t,e){let o=t._x,s=t._y,n=t._z,u=t._w,l=this.dot(t);l<0&&(o=-o,s=-s,n=-n,u=-u,l=-l);let p=1-e;if(l<.9995){let r=Math.acos(l),i=Math.sin(r);p=Math.sin(p*r)/i,e=Math.sin(e*r)/i,this._x=this._x*p+o*e,this._y=this._y*p+s*e,this._z=this._z*p+n*e,this._w=this._w*p+u*e,this._onChangeCallback()}else this._x=this._x*p+o*e,this._y=this._y*p+s*e,this._z=this._z*p+n*e,this._w=this._w*p+u*e,this.normalize();return this}slerpQuaternions(t,e,o){return this.copy(t).slerp(e,o)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),o=Math.random(),s=Math.sqrt(1-o),n=Math.sqrt(o);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var b=class c{constructor(t=0,e=0,o=0){c.prototype.isVector3=!0,this.x=t,this.y=e,this.z=o}set(t,e,o){return o===void 0&&(o=this.z),this.x=t,this.y=e,this.z=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lt.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lt.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,o=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*o+n[6]*s,this.y=n[1]*e+n[4]*o+n[7]*s,this.z=n[2]*e+n[5]*o+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,o=this.y,s=this.z,n=t.elements,u=1/(n[3]*e+n[7]*o+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*o+n[8]*s+n[12])*u,this.y=(n[1]*e+n[5]*o+n[9]*s+n[13])*u,this.z=(n[2]*e+n[6]*o+n[10]*s+n[14])*u,this}applyQuaternion(t){let e=this.x,o=this.y,s=this.z,n=t.x,u=t.y,l=t.z,p=t.w,r=2*(u*s-l*o),i=2*(l*e-n*s),h=2*(n*o-u*e);return this.x=e+p*r+u*h-l*i,this.y=o+p*i+l*r-n*h,this.z=s+p*h+n*i-u*r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,o=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*o+n[8]*s,this.y=n[1]*e+n[5]*o+n[9]*s,this.z=n[2]*e+n[6]*o+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=P(this.x,t.x,e.x),this.y=P(this.y,t.y,e.y),this.z=P(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=P(this.x,t,e),this.y=P(this.y,t,e),this.z=P(this.z,t,e),this}clampLength(t,e){let o=this.length();return this.divideScalar(o||1).multiplyScalar(P(o,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,o){return this.x=t.x+(e.x-t.x)*o,this.y=t.y+(e.y-t.y)*o,this.z=t.z+(e.z-t.z)*o,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let o=t.x,s=t.y,n=t.z,u=e.x,l=e.y,p=e.z;return this.x=s*p-n*l,this.y=n*u-o*p,this.z=o*l-s*u,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let o=t.dot(this)/e;return this.copy(t).multiplyScalar(o)}projectOnPlane(t){return st.copy(this).projectOnVector(t),this.sub(st)}reflect(t){return this.sub(st.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let o=this.dot(t)/e;return Math.acos(P(o,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,o=this.y-t.y,s=this.z-t.z;return e*e+o*o+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,o){let s=Math.sin(e)*t;return this.x=s*Math.sin(o),this.y=Math.cos(e)*t,this.z=s*Math.cos(o),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,o){return this.x=t*Math.sin(e),this.y=o,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),o=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=o,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,o=Math.sqrt(1-e*e);return this.x=o*Math.cos(t),this.y=e,this.z=o*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},st=new b,lt=new j;var U=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]];var V=2*Math.PI,_t=new b(0,1,0),W=[.04,.53,.16,.66,.36],pt=c=>(W[c]??(c-W.length)*.382+.13)*V/U[c][2];function Y(c){return new b(.052*Math.sin(c*8)*c,-3.43+c*6.54,.065*Math.sin(c*11)*c)}function yt(c,t){let[e,o,s]=U[c],n=Y((e- -3.43)/6.54),u=o*(c<2?.132:c<W.length?.179:.2),l=t*V/s+pt(c),p=new b(Math.cos(l),0,Math.sin(l)),r=n.clone().addScaledVector(p,o);return r.y-=u,{angle:l,direction:p,at:i=>Q(n,r,u*.19,i)}}function Q(c,t,e,o){let s=c.clone().lerp(t,o);return s.y+=e*Math.sin(Math.PI*o),s}var X=class{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){let e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}};function rt(c){return()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296}function xt(c){let t=rt(27199),e=rt(10871),o=rt(32801),s=new X(c?186e3:255e3,12),n=new X(c?77e3:11e4,12),u=new X(c?88e3:25e4,6),l=new X(c?14e3:26e3,6),p=c?.86:.91,r=new b,i=new b,h=new b;function _(x,f,m,y,z,M){r.subVectors(f,x).cross(i.subVectors(m,x)).normalize();for(let g of[x,f,m])s.push(g.x,g.y,g.z,r.x,r.y,r.z,M,0,y.x,y.y,y.z,z)}function a(x,f,m,y){let z=Array.from({length:y},(g,C)=>.98+.1*Math.cos(C*V*3/y+.19)),M;for(let g=0;g<=m;g++){let C=g/m,D=x(C),T=x(Math.min(1,C+.02)).sub(x(Math.max(0,C-.02))).normalize(),G=(Math.abs(T.y)>.9?new b(1,0,0):_t).clone().cross(T).normalize(),B=T.clone().cross(G),w=z.map((A,R)=>{let E=R*V/y,F=f(C)*A*(1+.08*Math.sin(C*31+R*2.1));return D.clone().addScaledVector(G,Math.cos(E)*F).addScaledVector(B,Math.sin(E)*F)});if(M)for(let A=0;A<y;A++){let R=(A+1)%y,E=.3+.48*z[A]+.16*e();h.copy(M[A]).lerp(w[R],.5);let F=o();_(M[A],w[A],w[R],h,F,E),_(M[A],w[R],M[R],h,F,E)}M=w}}function d(x,f,m,y,z,M){let g=x.clone().add(f),C=g.y- -3.43;C<.083&&(g.y=-3.43+Math.max(0,.093*Math.exp((C-.083)/.083)-.01));let D=m.clone().multiplyScalar(y);if(n.push(x.x,x.y,x.z,g.x-x.x,g.y-x.y,g.z-x.z,D.x,D.y,D.z,z,M,o()),M>.18){let T=c?2:4;for(let G=0;G<T;G++){let B=.18+.8*e()**.65,w=x.clone().lerp(g,B).addScaledVector(D,(e()-.5)*Math.sin(B*Math.PI)*1.7),A=w.y+.008+e()*.014,R=.28+.72*M*(.43+.57*e())*(.57+.43*B),E=e(),F=o();(F>=p?l:u).push(w.x,A,w.z,R,E,F)}}}function I(x,f,m,y,z,M,g=1,C=!1){let D=w=>Q(x,f,m,w),T=f.clone().sub(x).normalize(),G=new b(-T.z,0,T.x).normalize(),B=Math.min(y,x.distanceTo(f)*1.67);a(D,w=>B*(.025*(1-w)**1.5+.003),c?2:3,5);for(let w=0;w<M;w++){let A=(w+.5)/M,R=D(A+Math.sin(w*2.39996)*.11/M),E=(.27-.17*A)*B*(.62+.38*Math.sin(Math.PI*A)**.62);for(let F of[-1,1])for(let S=0;S<3;S++){let L=T.clone().multiplyScalar(E*(.62+.075*((w+S)%3))).addScaledVector(G,F*E*(.89-.16*S));L.y+=E*(.38-.37*S),C&&S===2&&(L.y-=.205*A**5),L.applyAxisAngle(T,Math.sin(w*2.39996+S*1.53+F*1.91)*.14);let H=new b(-L.z,.16*F*E,L.x).normalize(),q=z*(.73+.27*e()),k=q*(S===0?.98:S===1?.58:.19)*(.45+.55*A)*g;d(R,L,H,E*(.081-.011*S),q,k)}}}a(Y,x=>.092*(1-x)**.78+.008+.039*Math.exp(-x*38),42,15),U.forEach(([,x,f],m)=>{let y=m<W.length,z=m<2,M=m+1;for(let g=0;g<f;g++){let{angle:C,direction:D,at:T}=yt(m,g),G=new b(-D.z,0,D.x),B=M<U.length?.5-.5*Math.cos((C-pt(M))*U[M][2]):1,w=(y?.43:.57)+.17*(.5+.5*Math.cos(C+.65))+(y?.44:.34)*B+.08*e();a(T,R=>x*((y?.018:.033)*(1-R)**1.4+.003),8,7),I(T(y?.43:.54),T(1),x*.012,x*(y?.76:.92),w,y?c?9:12:c?11:15,1,m===0);let A=4;for(let R=0;R<A;R++)for(let E of[-1,1]){let F=R%2===1,S=R/(A-1),L=y?.044:.025,H=.21+.61*S+E*L*(1-S),q=T(H),k=x*(.43-.23*S),O=q.clone().addScaledVector(D,k*(.61+.12*S)).addScaledVector(G,E*k*.76);O.y-=k*(z?.202+.11*S:y?.31+.13*S:.44+.14*S),z&&(O.y=Math.max(O.y,-3.43+.112+.09*(1-S)));let it=w*(.74+.26*e());I(q,O,k*.046,x*((y?.74:.84)-.38*S),it*(F?1:y?.68:.8),y?c?5:7:c?7:10);let at=Q(q,O,k*.046,.58),Z=at.clone().lerp(O,F?.71:.43).addScaledVector(G,-E*k*(F?.28:.2));Z.y-=k*(z?F?.25:.15:F?.38:.22),z&&(Z.y=Math.max(Z.y,-3.43+(F?.047:.13))),I(at,Z,k*.025,x*((y?.49:.56)-.22*S),it*(F?1.07:.77),y?c?3:4:c?4:6,F?1.23:.89)}}});for(let x=0;x<U.length;x++){let[f,m]=U[x];for(let y=0;y<3;y++){let z=y*V/3+x*1.618,M=Y((f- -3.43)/6.54);M.y+=.1;let g=m*(.24+.16*t()),C=M.clone().add(new b(Math.cos(z)*g,-.21-g*.15,Math.sin(z)*g));I(M,C,.034,m*.6,.59+.26*t(),c?8:12,.86)}}for(let x=0;x<5;x++){let f=2.93+.12*t(),m=Y((f- -3.43)/6.54),y=x*2.39996,z=.16+.13*t(),M=m.clone().add(new b(Math.cos(y)*z,-.08-.13*t(),Math.sin(y)*z));I(m,M,.012,.34,.81+.15*t(),c?6:9)}for(let[x,f,m]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let y=0;y<7;y++){let z=m+y*V/7+(t()-.5)*.28,M=Y((x- -3.43)/6.54);M.y+=(t()-.5)*.16;let g=f*(.76+.34*t()),C=M.clone().add(new b(Math.cos(z)*g,-.14-g*.22,Math.sin(z)*g)),D=.62+.28*t();I(M,C,.026,f*1.09,D,c?8:12,.9);let T=Q(M,C,.026,.54),G=T.clone().lerp(C,.68);G.x+=Math.sin(z)*g*.21,G.z-=Math.cos(z)*g*.21,G.y-=.063,I(T,G,.012,f*.58,D*.9,c?5:8,.9)}return{bark:s.finish(),needles:n.finish(),sparks:l.finish(),frost:u.finish()}}self.onmessage=({data:c})=>{let t=xt(c);self.postMessage(t,Object.values(t).map(e=>e.buffer))};})();
`],{type:"text/javascript"}));try{return new Worker(n)}finally{URL.revokeObjectURL(n)}}var Xm=0,qm=1,Ym=2,$m=3,Zm=4,jm=5,Qm=6,Jm=7;var Ny=null;function aT(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ky(...n){n=aT(n);let t="THREE."+n.shift();if(Ny)Ny("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}var TL={[Xm]:qm,[Ym]:Qm,[Zm]:Jm,[$m]:jm,[qm]:Xm,[Qm]:Ym,[Jm]:Zm,[jm]:$m};var CL=Math.PI/180,RL=180/Math.PI;function ki(n,t,e){return Math.max(t,Math.min(e,n))}var wd=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,a=Math.sin(a*x)/_,l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+p*a,f=f*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ky("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ki(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var gn=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(By.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(By.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ki(this.x,t.x,e.x),this.y=ki(this.y,t.y,e.y),this.z=ki(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ki(this.x,t,e),this.y=ki(this.y,t,e),this.z=ki(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ki(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Km.copy(this).projectOnVector(t),this.sub(Km)}reflect(t){return this.sub(Km.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ki(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Km=new gn,By=new wd;var Ns=[[-2.94,3.01,6],[-2.71,2.93,6],[-2.45,2.83,7],[-2.19,2.74,7],[-1.94,2.66,7],[-1.68,2.6,8],[-1.32,2.39,8],[-.92,2.24,8],[-.67,2.07,8],[-.24,1.93,8],[.06,1.76,7],[.43,1.59,7],[.73,1.44,7],[1.12,1.28,7],[1.48,1.1,7],[1.75,.95,6],[2.12,.77,6],[2.41,.59,5],[2.74,.39,5]],fc=Ns,Ia=2*Math.PI,lT=new gn(0,1,0),Ad=[.04,.53,.16,.66,.36],e0=n=>(Ad[n]??(n-Ad.length)*.382+.13)*Ia/Ns[n][2];function dc(n){return new gn(.052*Math.sin(n*8)*n,-3.43+n*6.54,.065*Math.sin(n*11)*n)}function Oy(n,t){let[e,i,s]=Ns[n],r=dc((e- -3.43)/6.54),o=i*(n<2?.132:n<Ad.length?.179:.2),a=t*Ia/s+e0(n),l=new gn(Math.cos(a),0,Math.sin(a)),c=r.clone().addScaledVector(l,i);return c.y-=o,{angle:a,direction:l,at:h=>Sd(r,c,o*.19,h)}}function pc(n,t,e=1,i=.06){let{direction:s,at:r}=Oy(n,t),o=r(Math.min(1.06,e));return e>1&&o.addScaledVector(s,Ns[n][1]*(e-1)),o.y+=i,o}function Sd(n,t,e,i){let s=n.clone().lerp(t,i);return s.y+=e*Math.sin(Math.PI*i),s}var Da=class{constructor(t,e){this.values=new Float32Array(t*e),this.stride=e,this.length=0}push(...t){if(this.length+t.length>this.values.length){let e=new Float32Array(this.values.length*2);e.set(this.values),this.values=e}this.values.set(t,this.length),this.length+=t.length}finish(){return this.values.subarray(0,this.length)}};function t0(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Td(n){let t=t0(27199),e=t0(10871),i=t0(32801),s=new Da(n?186e3:255e3,12),r=new Da(n?77e3:11e4,12),o=new Da(n?88e3:25e4,6),a=new Da(n?14e3:26e3,6),l=n?.86:.91,c=new gn,h=new gn,f=new gn;function u(g,m,x,_,M,A){c.subVectors(m,g).cross(h.subVectors(x,g)).normalize();for(let T of[g,m,x])s.push(T.x,T.y,T.z,c.x,c.y,c.z,A,0,_.x,_.y,_.z,M)}function d(g,m,x,_){let M=Array.from({length:_},(T,E)=>.98+.1*Math.cos(E*Ia*3/_+.19)),A;for(let T=0;T<=x;T++){let E=T/x,y=g(E),S=g(Math.min(1,E+.02)).sub(g(Math.max(0,E-.02))).normalize(),U=(Math.abs(S.y)>.9?new gn(1,0,0):lT).clone().cross(S).normalize(),R=S.clone().cross(U),N=M.map((O,I)=>{let B=I*Ia/_,G=m(E)*O*(1+.08*Math.sin(E*31+I*2.1));return y.clone().addScaledVector(U,Math.cos(B)*G).addScaledVector(R,Math.sin(B)*G)});if(A)for(let O=0;O<_;O++){let I=(O+1)%_,B=.3+.48*M[O]+.16*e();f.copy(A[O]).lerp(N[I],.5);let G=i();u(A[O],N[O],N[I],f,G,B),u(A[O],N[I],A[I],f,G,B)}A=N}}function p(g,m,x,_,M,A){let T=g.clone().add(m),E=T.y- -3.43;E<.083&&(T.y=-3.43+Math.max(0,.093*Math.exp((E-.083)/.083)-.01));let y=x.clone().multiplyScalar(_);if(r.push(g.x,g.y,g.z,T.x-g.x,T.y-g.y,T.z-g.z,y.x,y.y,y.z,M,A,i()),A>.18){let S=n?2:4;for(let U=0;U<S;U++){let R=.18+.8*e()**.65,N=g.clone().lerp(T,R).addScaledVector(y,(e()-.5)*Math.sin(R*Math.PI)*1.7),O=N.y+.008+e()*.014,I=.28+.72*A*(.43+.57*e())*(.57+.43*R),B=e(),G=i();(G>=l?a:o).push(N.x,O,N.z,I,B,G)}}}function v(g,m,x,_,M,A,T=1,E=!1){let y=N=>Sd(g,m,x,N),S=m.clone().sub(g).normalize(),U=new gn(-S.z,0,S.x).normalize(),R=Math.min(_,g.distanceTo(m)*1.67);d(y,N=>R*(.025*(1-N)**1.5+.003),n?2:3,5);for(let N=0;N<A;N++){let O=(N+.5)/A,I=y(O+Math.sin(N*2.39996)*.11/A),B=(.27-.17*O)*R*(.62+.38*Math.sin(Math.PI*O)**.62);for(let G of[-1,1])for(let D=0;D<3;D++){let Z=S.clone().multiplyScalar(B*(.62+.075*((N+D)%3))).addScaledVector(U,G*B*(.89-.16*D));Z.y+=B*(.38-.37*D),E&&D===2&&(Z.y-=.205*O**5),Z.applyAxisAngle(S,Math.sin(N*2.39996+D*1.53+G*1.91)*.14);let Q=new gn(-Z.z,.16*G*B,Z.x).normalize(),at=M*(.73+.27*e()),nt=at*(D===0?.98:D===1?.58:.19)*(.45+.55*O)*T;p(I,Z,Q,B*(.081-.011*D),at,nt)}}}d(dc,g=>.092*(1-g)**.78+.008+.039*Math.exp(-g*38),42,15),Ns.forEach(([,g,m],x)=>{let _=x<Ad.length,M=x<2,A=x+1;for(let T=0;T<m;T++){let{angle:E,direction:y,at:S}=Oy(x,T),U=new gn(-y.z,0,y.x),R=A<Ns.length?.5-.5*Math.cos((E-e0(A))*Ns[A][2]):1,N=(_?.43:.57)+.17*(.5+.5*Math.cos(E+.65))+(_?.44:.34)*R+.08*e();d(S,I=>g*((_?.018:.033)*(1-I)**1.4+.003),8,7),v(S(_?.43:.54),S(1),g*.012,g*(_?.76:.92),N,_?n?9:12:n?11:15,1,x===0);let O=4;for(let I=0;I<O;I++)for(let B of[-1,1]){let G=I%2===1,D=I/(O-1),Z=_?.044:.025,Q=.21+.61*D+B*Z*(1-D),at=S(Q),nt=g*(.43-.23*D),st=at.clone().addScaledVector(y,nt*(.61+.12*D)).addScaledVector(U,B*nt*.76);st.y-=nt*(M?.202+.11*D:_?.31+.13*D:.44+.14*D),M&&(st.y=Math.max(st.y,-3.43+.112+.09*(1-D)));let Gt=N*(.74+.26*e());v(at,st,nt*.046,g*((_?.74:.84)-.38*D),Gt*(G?1:_?.68:.8),_?n?5:7:n?7:10);let te=Sd(at,st,nt*.046,.58),re=te.clone().lerp(st,G?.71:.43).addScaledVector(U,-B*nt*(G?.28:.2));re.y-=nt*(M?G?.25:.15:G?.38:.22),M&&(re.y=Math.max(re.y,-3.43+(G?.047:.13))),v(te,re,nt*.025,g*((_?.49:.56)-.22*D),Gt*(G?1.07:.77),_?n?3:4:n?4:6,G?1.23:.89)}}});for(let g=0;g<Ns.length;g++){let[m,x]=Ns[g];for(let _=0;_<3;_++){let M=_*Ia/3+g*1.618,A=dc((m- -3.43)/6.54);A.y+=.1;let T=x*(.24+.16*t()),E=A.clone().add(new gn(Math.cos(M)*T,-.21-T*.15,Math.sin(M)*T));v(A,E,.034,x*.6,.59+.26*t(),n?8:12,.86)}}for(let g=0;g<5;g++){let m=2.93+.12*t(),x=dc((m- -3.43)/6.54),_=g*2.39996,M=.16+.13*t(),A=x.clone().add(new gn(Math.cos(_)*M,-.08-.13*t(),Math.sin(_)*M));v(x,A,.012,.34,.81+.15*t(),n?6:9)}for(let[g,m,x]of[[-2.68,.54,.46],[-2.98,.39,1.04]])for(let _=0;_<7;_++){let M=x+_*Ia/7+(t()-.5)*.28,A=dc((g- -3.43)/6.54);A.y+=(t()-.5)*.16;let T=m*(.76+.34*t()),E=A.clone().add(new gn(Math.cos(M)*T,-.14-T*.22,Math.sin(M)*T)),y=.62+.28*t();v(A,E,.026,m*1.09,y,n?8:12,.9);let S=Sd(A,E,.026,.54),U=S.clone().lerp(E,.68);U.x+=Math.sin(M)*T*.21,U.z-=Math.cos(M)*T*.21,U.y-=.063,v(S,U,.012,m*.58,y*.9,n?5:8,.9)}return{bark:s.finish(),needles:r.finish(),sparks:a.finish(),frost:o.finish()}}function Ed(n,t,e,i=!1){let s=e.reduce((a,[,l])=>a+l,0),r=i?new ec(t,s):new Xr(t,s),o=0;for(let[a,l]of e)n.setAttribute(a,new ga(r,l,o)),o+=l;return n}function cT({bark:n,needles:t,sparks:e,frost:i},s){let r=Ed(new le,n,[["position",3],["normal",3],["style",2],["piece",4]]),o=Ed(new cr,t,[["root",3],["aim",3],["edge",3],["needleStyle",3]],!0);o.setAttribute("position",new ve([0,0,0,.28,-1,0,.28,1,0,1,0,0],3)),o.setIndex([0,1,2,1,3,2]),o.instanceCount=t.length/12;let a=[["position",3],["style",2],["piece",1]];return[zy(r,s,!0),zy(o,s,!1),Gy(Ed(new le,e,a),s,!0),Gy(Ed(new le,i,a),s,!1),hT(s)]}var n0=`
  float reveal(float height) {
    return uCover * smoothstep(-.05, .17, uBuild - (height + 3.43) / 6.64);
  }
`;function zy(n,t,e){let i=new pe(n,new se({side:Sn,uniforms:t,vertexShader:`
      ${e?"attribute vec2 style; attribute vec4 piece;":`
        attribute vec3 root, aim, edge, needleStyle;
        varying float vBlade;
      `}
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vShade, vSnow, vNear;
      ${Ni}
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
      ${n0}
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
      }`}));return i.frustumCulled=!1,i}function Gy(n,t,e){return new Ye(n,new se({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 style;
      attribute float piece;
      uniform float uCover, uBuild, uDpr;
      varying float vShade, vShow, vSpark, vMote, vOpen, vAngle;
      ${Ni}
      ${n0}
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
      }`}))}function hT(n){let t=new wn(1.45,1.3).rotateX(-Math.PI/2).translate(0,-3.43+.003,0);return new pe(t,new se({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vFloor;
      void main() {
        vFloor = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vFloor;
      uniform float uCover, uBuild;
      uniform vec3 uWeights;
      ${n0}
      void main() {
        float spread = dot(vFloor, vFloor);
        gl_FragColor = vec4(.065, .037, .055, reveal(-3.43) * .79 * smoothstep(.73, 1., uWeights.x)
          * exp(-spread * 5.) * (1. - smoothstep(.52, 1., spread)));
      }`}))}var Cd=class extends fn{constructor(t,e,i,s=!1,r){super(),this.uniforms={uCover:{value:1},uBuild:e.uBuild,uDpr:e.uDpr,uLow:e.uLow,uHigh:e.uHigh,...i};let o=l=>{this.add(...l),this.update(this.uniforms.uCover.value,i.uWeights.value.y+i.uWeights.value.z)},a=l=>{let c=cT(l,this.uniforms);if(s||!r)return o(c);let h=new fn().add(...c);r(h).finally(()=>o(c))};if(s){a(Td(t));return}try{let l=new Wm;l.onmessage=({data:c})=>{l.terminate(),a(c)},l.onerror=c=>{c.preventDefault(),l.terminate(),a(Td(t))},l.postMessage(t)}catch{a(Td(t))}}update(t,e){this.visible=t>.001,this.uniforms.uCover.value=t,this.children.length&&(this.children[0].visible=this.children[1].visible=e<.74,this.children[3].visible=e<.52,this.children[4].visible=e<.27)}};var Vy="iceCrystal",i0={iceCrystal:{glass:{color:"#edf6ff",transmission:.96,ior:1.62,roughness:.02,thickness:.35,dispersion:.034,specularColor:"#a8ceff",attenuationColor:"#c8e7ff",attenuationDistance:1.9,clearcoat:.36,clearcoatRoughness:.035,envMapIntensity:1.18},ribbon:{color:"#ead09e",metalness:.98,roughness:.12,envMapIntensity:1.12},spark:{color:"#fff0c8",intensity:2.8,nebula:!1},ornament:{silver:"#e8eff5",rim:"#ead09e",crystal:["#bfdafa","#dcf3ff","#fff2d7"]}},amethystNebula:{glass:{color:"#ddc8f6",transmission:.93,ior:1.55,roughness:.085,thickness:.36,dispersion:.022,iridescence:.31,iridescenceIOR:1.39,iridescenceThicknessRange:[135,360],specularColor:"#d6baff",attenuationColor:"#ae81e0",attenuationDistance:.77,clearcoat:.33,clearcoatRoughness:.075,envMapIntensity:1.1},ribbon:{color:"#e6d3b1",metalness:.98,roughness:.12,envMapIntensity:1.08},spark:{color:"#f8c8fb",intensity:2.55,nebula:!0},ornament:{silver:"#d2ccf2",rim:"#e6d3b1",crystal:["#b8a1f4","#d7c3ff","#f4d7f4"]}}};function mc(n,{phone:t=!1,phoneOpacity:e=.34,core:i=null,coreStrength:s=1,rim:r="#cfe6ff",rimStrength:o=1}={}){let a={...n.glass};t&&Object.assign(a,{transmission:0,thickness:0,dispersion:0,transparent:!0,opacity:e});let l=new Zr({...a,flatShading:!0,depthWrite:!1}),c=new Qt(r),h=new Qt(n.spark.color).multiplyScalar(i?n.spark.intensity*s:0);return l.userData.rimColor=c,l.userData.coreColor=h,l.onBeforeCompile=f=>{f.uniforms.uRim={value:c},f.uniforms.uCore={value:h},f.uniforms.uCoreY={value:i??0},f.uniforms.uRimStrength={value:o},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += uCore * (exp(-miss * miss * 260.) * .55 + exp(-miss * 14.) * .05) * step(.0, along);`),f.fragmentShader=f.fragmentShader.replace("#include <transmission_fragment>",ie.transmission_fragment.replace("material.transmissionAlpha = mix(",`{
        float cover = saturate((transmitted.a - .5) * 2.);
        transmitted.rgb = max(vec3(0.), transmitted.rgb - (1. - cover));
        transmitted.a = cover;
      }
      material.transmissionAlpha = mix(`)),t&&(f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = clamp(diffuseColor.a + fresnel * .55 * uRimStrength + length(totalEmissiveRadiance) * .25, 0., 1.);
      #include <opaque_fragment>`))},l.customProgramCacheKey=()=>`crystal-${t}-${!!i}`,l}var qy=Math.PI*2,{lerp:Bi,smoothstep:Hy}=to,s0=.288,uT=[[1,.837,.59],[1,.63,.77],[.65,.88,1]],Wy=[[3,1,3],[3,4,0],[4,2,1],[4,6,3],[5,0,2],[5,4,3],[6,2,0],[6,6,1],[7,1,3],[7,5,2],[8,3,1],[8,6,3],[9,1,2],[9,5,0],[10,3,3],[11,1,1],[11,5,3],[12,3,2],[13,0,3],[14,4,0],[15,2,3],[16,4,1]],dT=[[3,0,2],[4,4,0],[5,1,1],[5,3,2],[6,1,0],[7,7,2],[8,4,3],[9,0,0],[10,2,2],[10,6,1],[11,4,0],[12,6,2],[12,2,0],[13,1,1],[14,2,2],[15,0,0],[17,0,0]],ro=[...Wy,...dT].map(([n,t,e],i)=>{let s=pc(n,t,.985,0),r=i>=Wy.length,o=(.96-n*.012+.045*(i%3))*(r?.72:1),a=.58+.055*(i%4);return{point:s,size:o,flightSize:a,kind:e,color:i%3,yaw:-Math.atan2(s.z,s.x)+.42}});function Xy(n,t,e){for(let i=0;i<10;i++){let s=(i%2?.056:.113)*t,r=i*qy/10*(e?-1:1)+Math.PI/2;i===0?n.moveTo(Math.cos(r)*s,Math.sin(r)*s):n.lineTo(Math.cos(r)*s,Math.sin(r)*s)}return n.closePath(),n}function Yy(n=!1){let t=Xy(new ba,n?1.12:.92);return n&&t.holes.push(Xy(new qr,.86,!0)),new jl(t,{depth:n?.052:.051,bevelEnabled:!0,bevelThickness:.009,bevelSize:n?.004:.009,bevelSegments:1,steps:1}).translate(0,0,-.025)}function fT(){let n=[[0,.104],[.03,.106],[.041,.083],[.055,.064],[.065,.016],[.075,-.035],[.097,-.069],[.098,-.081],[.084,-.088],[.056,-.046],[.045,.029],[0,.075]];return new Jl(n.map(([t,e])=>new ht(t,e)),20)}function pT(n){let t=new ya(.024,.028,.027,9).translate(0,.106,0),e=new ya(.0038,.0038,s0-.113,5).translate(0,(s0+.113)/2,0),i=new Sa(.02,.0036,5,12).translate(0,.136,0),s=[t,e,i];n===2&&s.push(Yy(!0)),n===3&&s.push(new Sa(.094,.0075,5,24).rotateX(Math.PI/2).translate(0,-.078,0),new rr(.023,10,7).translate(0,-.093,0));let r=s.map(a=>a.index?a.toNonIndexed():a),o=_d(r);for(let a of new Set([...s,...r]))a.dispose();return o}var Rd=class extends fn{constructor(t,e=!1){super(),this.pose=new Dn,this.anchors=new Float32Array(ro.length*3),this.scatterGlintSize=e?2.85:2.65,this.flares=bd(Float32Array.from(ro.flatMap(({size:a},l)=>[l*1.873,18*a+6,.9+l%9*.17])),Float32Array.from(ro.flatMap(({color:a})=>uT[a])));let i=new $r({color:t.ornament.silver,metalness:1,roughness:.09,envMapIntensity:1.26}),s=mc({...t,glass:{...t.glass,thickness:.13,envMapIntensity:1.5}},{phone:e}),r=new $r({...t.ribbon,color:t.ornament.rim,side:Sn}),o=[new Ql(.106,1),new rr(.098,18,14),Yy(),fT()];this.batches=o.map((a,l)=>{let c=ro.flatMap((u,d)=>u.kind===l?[d]:[]),h=new va(a,[s,i,s,r][l],c.length),f=new va(pT(l),r,c.length);return h.frustumCulled=!1,f.frustumCulled=!1,h.instanceMatrix.setUsage(Us),f.instanceMatrix.setUsage(Us),h.material===s&&c.forEach((u,d)=>h.setColorAt(d,new Qt(t.ornament.crystal[ro[u].color]))),this.add(h,f),{indices:c,mesh:h,trim:f}}),this.add(this.flares)}update(t,e,i,s,r){let o=i.z,a=1-Hy(i.y,.04,.66);if(this.visible=(r+o)*a>.001,!this.visible)return;let l=this.flares.material.uniforms;l.uTime.value=t,l.uAlpha.value=Bi(.24,.94,o),l.uFloor.value=Bi(.18,.42,o),l.uSize.value=Bi(1,this.scatterGlintSize,o);let c=this.flares.geometry.attributes.position,h=this.flares.geometry.attributes.visibility,{spin:f,sin:u,cos:d,radiusX:p,radiusZ:v}=e;for(let{indices:g,mesh:m,trim:x}of this.batches)g.forEach((_,M)=>{let{point:A,size:T,flightSize:E,yaw:y}=ro[_],S=f+_*qy/ro.length+.75,U=_%2?.88:1.02,R=Math.sin(S)*p*U,N=Math.cos(S)*v*U,O=.36+Math.sin(_*2.4)*1.25+Math.sin(t*.76+_)*.12,I=Math.sin(t*(1.17+_%5*.11)+_*1.873)*Bi(.095,.38,o),B=Hy(s-(A.y+3.43)/6.64,-.05,.17),G=Bi(B,1,o)*a,D=Bi(T,E,o)*G,Z=o*(1-o)*(1-o),at=(Z*(2.6+_%5*.55)+i.y*a*1.5)/Math.max(.35,Math.hypot(A.x,A.z));this.pose.position.set(Bi(A.x,R*d+N*u,o)+A.x*at,Bi(A.y,O,o)+Z*(1.3+A.y*.66),Bi(A.z,N*d-R*u,o)+A.z*at),this.pose.position.toArray(this.anchors,_*3),this.pose.rotation.set(0,y+o*Math.sin(t*.62+_)*1.2,I,"YXZ"),this.pose.translateY(-s0*D),this.pose.scale.setScalar(D),this.pose.updateMatrix(),m.setMatrixAt(M,this.pose.matrix),x.setMatrixAt(M,this.pose.matrix),c.setXYZ(_,this.pose.position.x+u*.125*D,this.pose.position.y+Bi(.013,.13*D,o),this.pose.position.z+d*.125*D),h.setX(_,G*Bi(1,.59+.41*(1+Math.cos(S))/2,o))}),m.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=!0;c.needsUpdate=h.needsUpdate=!0}};var $y=1e6,oo=1e3,Zy=6,Fa=12,mT=new wn(2,2),r0=new jr,gT=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,o0=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge, uWide;
  ${Md}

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
    return ${Zy}. - floor(level / (TIERS - 1.) * 2.);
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
    float sprig = floor(pick * ${Fa-1}.);
    if (frost) {
      // Alternate exposed pairs with shaded sprays. This leaves dark separations between the caps.
      float pair = floor(pick * 7.);
      sprig = pair == 0. ? 0. : pair + 2. + 2. * step(3., pair);
    }
    bool center = sprig < 1. || (!frost && random(id + 806u) < .21);
    if (!frost && (center || random(id + 1409u) < .14) && level > 2.) {
      // Short interior shoots bridge the upper whorls through the center of the tree.
      bough = interiorShoot(bough);
      sprig = ${Fa-1}.;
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
  }`;function a0(n,t,e=!1){let i=new is,s=new se({glslVersion:Kr,uniforms:t,vertexShader:gT,fragmentShader:n,depthTest:!1,depthWrite:!1,blending:e?Ue:gi,transparent:e}),r=new pe(mT,s);return r.frustumCulled=!1,i.add(r),i}function l0(n,t,e){return new In(n,t,{depthBuffer:!1,...e})}var Ld=class{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new P(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uWide:{value:1},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uRim:{value:1},uScreen:{value:1e3},uLow:{value:new P(.69,.11,.34)},uHigh:{value:new P(1,.73,.4)},uFrontDesign:{value:0},uCanopyBlend:{value:0},uPositions:{value:null}};let e=t.getContext();this.gpu=!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>l0(oo,oo,{type:vi,minFilter:qe,magFilter:qe})),t.setRenderTarget(this.buffers[0]),this.gpu=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(s=>s.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=a0(`${o0}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${oo} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.boughCores=this.createBoughCores(),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new is,this.glowScene.add(this.glow),this.glowBuffer=l0(1,1),this.blurBuffer=l0(1,1);let i=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new ht}},this.spread=a0(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new ht}},this.composite=a0(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), clamp((strength - .015) * .48 / (1. + .62 * strength), 0., .48))"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createBoughCores(){let t=new cr,e=[],i=[],s=6,r=7;for(let l=0;l<=r;l++)for(let c=0;c<=s;c++){if(e.push(l/r,c/s*2*Math.PI,0),l===r||c===s)continue;let h=l*(s+1)+c,f=h+s+1;i.push(h,f,h+1,h+1,f,f+1)}t.setAttribute("position",new $t(new Float32Array(e),3)),t.setIndex(i);let o=Zy*Fa;t.instanceCount=9*o;let a=new pe(t,new se({uniforms:this.uniforms,glslVersion:Kr,vertexShader:`${o0}
        out vec3 surface;
        out float coverage, crest;
        flat out uint lobe;
        void main() {
          float index = float(gl_InstanceID);
          float level = floor(index / ${o}.);
          float branch = floor(mod(index, ${o}.) / ${Fa}.);
          float sprig = mod(index, ${Fa}.);
          bool interior = sprig == ${Fa-1}.;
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
        }`}));return a.frustumCulled=!1,a}createPoints(t){let e=new cr;e.setAttribute("position",new $t(new Float32Array(3),3)),e.instanceCount=0;let i={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},s=new se({uniforms:i,glslVersion:Kr,transparent:!0,blending:Ue,depthTest:!t,depthWrite:!1,vertexShader:`${o0}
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${oo}, index / ${oo}), 0) : target(id, noise);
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
        }`}),r=new Ye(e,s);return r.frustumCulled=!1,r}resize(t,e,i,s){this.uniforms.uDpr.value=i,this.uniforms.uScreen.value=Math.min(t,e)*i,this.glow.material.uniforms.uGlowDpr.value=s*i,this.glowBuffer.setSize(Math.ceil(t*i*s),Math.ceil(e*i*s)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,e,i,s,r){let o=this.renderer,a=this.uniforms.uCanopyBlend.value;if(this.points.visible=a<1,this.boughCores.visible=a<.35&&this.uniforms.uWeights.value.x>.08&&this.uniforms.uBuild.value>.12,a>=1){this.previousCount=0,o.render(t,e);return}if(this.gpu){let l=this.buffers[this.index];l.scissor.set(0,0,oo,Math.ceil(i/oo)),l.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(l),o.render(this.simulation,r0),this.uniforms.uPositions.value=l.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(s),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,e),o.setRenderTarget(this.blurBuffer),o.render(this.spread,r0),o.setRenderTarget(null),o.render(t,e),o.autoClear=!1,o.render(this.composite,r0),o.autoClear=!0}};var gc=new P;function _i(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;gc.copy(t),gc[i]=0,gc.normalize();let c=.5*o/(o+a),h=1-gc.angleTo(n)/l;return Math.sign(gc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Id=class n extends rs{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new P,g=.5/o;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[x+0]=_i(v,c,"z","y",r,i),d[x+1]=1-_i(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[x+0]=1-_i(v,c,"z","y",r,i),d[x+1]=1-_i(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[x+0]=1-_i(v,c,"x","z",r,t),d[x+1]=_i(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-_i(v,c,"x","z",r,t),d[x+1]=1-_i(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-_i(v,c,"x","y",r,t),d[x+1]=1-_i(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[x+0]=_i(v,c,"x","y",r,t),d[x+1]=1-_i(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var ks=.642,zn=.647,Mi=.155,ls=.085,jy=Math.PI/4,{lerp:Dd,smoothstep:Qy}=to,Bs=[{x:-1.18,z:3.26,size:[.96,.95,.91],yaw:.57,lean:.057,glow:.88,rise:1.24,ribbon:["#d39882","#e1aa79","#d7a4aa"]},{x:1.38,z:3.18,size:[1.13,.54,.77],yaw:-.31,lean:.019,glow:.65,rise:1.08,ribbon:["#e6c087","#f0ca7b","#e8d3a6"]},{x:3.06,z:1.42,size:[.66,1.12,.69],yaw:.28,lean:-.034,glow:.56,rise:1.21,ribbon:["#9dbfda","#a7c1c9","#adcaff"]},{x:.2,z:-3.45,size:[.74,.81,.69],yaw:-.52,lean:.026,glow:.56,rise:1.18,ribbon:["#bd95b8","#cb9eac","#c0ace7"]},{x:-3.28,z:-.74,size:[.77,.92,.69],yaw:.31,lean:-.036,glow:.54,rise:1.24,ribbon:["#b78f9a","#bf9b78","#9eb1cf"]},{x:-2.62,z:2.36,size:[.78,.53,.68],yaw:-.24,lean:.023,glow:.59,rise:1.13,ribbon:["#91bab5","#a1b983","#a2cad2"]},{x:-2.28,z:-2.64,size:[.6,.64,.65],yaw:.74,lean:.019,glow:.51,rise:1.09,ribbon:["#d49f74","#d6a58e","#b799c2"]},{x:2.35,z:-2.61,size:[.97,.61,.64],yaw:-.47,lean:-.027,glow:.55,rise:1.08,ribbon:["#a99ec8","#d7aace","#b2b8ed"]},{x:3.38,z:-.63,size:[.54,.69,.61],yaw:.48,lean:.024,glow:.51,rise:1.11,ribbon:["#d3a5a0","#e8bf96","#d4b4c9"]},{x:-2.02,z:3.08,size:[.49,.48,.49],yaw:-.3,lean:.013,glow:.45,rise:2.03,inner:!0,ribbon:["#a896bb","#c8a5bc","#b5b8e6"]},{x:-.43,z:3.18,size:[.43,.47,.46],yaw:.29,lean:-.017,glow:.45,rise:2.06,inner:!0,ribbon:["#d7b68e","#dbad75","#c8d7d5"]},{x:2.12,z:2.81,size:[.51,.72,.46],yaw:.14,lean:.019,glow:.51,rise:2.19,inner:!0,ribbon:["#c18fae","#bd8d94","#c89dd9"]},{x:3.35,z:.46,size:[.72,.42,.47],yaw:-.72,lean:-.012,glow:.43,rise:1.94,inner:!0,ribbon:["#acadcf","#c0c3aa","#9cb7d6"]},{x:3,z:-1.72,size:[.52,.57,.54],yaw:.45,lean:.021,glow:.47,rise:2.08,inner:!0,ribbon:["#c78b7c","#d58a70","#d48ca3"]},{x:1.3,z:-3.17,size:[.59,.51,.53],yaw:.53,lean:-.019,glow:.41,rise:2.12,inner:!0,ribbon:["#a6b9a8","#b4bd89","#a0c2bd"]},{x:-.89,z:-3.22,size:[.58,.42,.49],yaw:-.16,lean:.011,glow:.4,rise:2.02,inner:!0,ribbon:["#d0aaa9","#e1b3a1","#c5a5d0"]},{x:-2.98,z:-1.7,size:[.48,.65,.48],yaw:.22,lean:-.015,glow:.44,rise:2.15,inner:!0,ribbon:["#9aaac9","#bbb6b1","#94b8df"]},{x:-3.36,z:.4,size:[.52,.53,.51],yaw:.49,lean:.016,glow:.43,rise:2.04,inner:!0,ribbon:["#c8b58b","#d5c58c","#b8ccc8"]},{x:-3.14,z:1.44,size:[.57,.46,.51],yaw:-.52,lean:.02,glow:.5,rise:1.98,inner:!0,ribbon:["#b3829a","#c998a1","#b597cc"]}].map(n=>({...n,footprint:.346*Math.hypot(n.size[0],n.size[2])+.042}));function t2(n,t){return Bs.reduce((e,{x:i,z:s,footprint:r})=>Math.max(e,i*n+s*t+r),0)}var e2=Math.max(...Bs.map(({x:n,z:t,footprint:e})=>Math.hypot(n,t)+e));function Jy(n,t,e){let i=[],s=[],r=[],o=[];for(let c=0;c<=n;c++){let h=c/n,[f,u,d,p,v=[0,Math.sin(p),Math.cos(p)]]=t(h);for(let g=0;g<=4;g++){let m=2*g/4-1,x=e(h)*m,_=(1-m*m)*.014*Math.sin(Math.PI*h);i.push(f+v[0]*x,u+v[1]*x+Math.cos(p)*_,d+v[2]*x-Math.sin(p)*_),s.push(m*.5+.5,h);let M=.74+.43*m*m+.15*Math.sin(h*17+m*2.4);if(r.push(M,M*.99,M*.96),c===0||g===4)continue;let A=(c-1)*5+g,T=A+4+1;o.push(A,A+1,T,T,A+1,T+1)}}let l=new le;return l.setAttribute("position",new $t(new Float32Array(i),3)),l.setAttribute("uv",new $t(new Float32Array(s),2)),l.setAttribute("color",new $t(new Float32Array(r),3)),l.setIndex(o),l.computeVertexNormals(),l}function Ky(n){let t=n.map(i=>i.index?i.toNonIndexed():i),e=_d(t);for(let i of t)i.dispose();for(let i of n)i.index&&i.dispose();return e}function xT(){let n=(l,c,h,f,u,d,p)=>new Id(l,c,h,2,f).translate(u,d,p),t=ks+.045,e=n(ks,zn-Mi,ks,.022,0,(zn-Mi)/2,0),i=e.groups.find(({materialIndex:l})=>l===2),s=[];for(let l=0;l<e.attributes.position.count;l++)(l<i.start||l>=i.start+i.count)&&s.push(l);e.setIndex(s),e.clearGroups();let r=n(t,Mi,t,.023,0,zn-Mi/2+.003,0),o=[n(t,.009,ls,.003,0,zn+.005,0),n(ls,.009,t,.003,0,zn+.008,0),n(ls,.052,ls*.78,.017,0,zn+.03,0)],a=[];for(let l of[-1,1]){let c=l*(ks/2+.004),h=l*(t/2+.003),f=zn-Mi;o.push(n(.011,f,ls,.004,c,f/2,0),n(ls,f,.011,.004,0,f/2,c),n(.01,Mi,ls,.004,h,zn-Mi/2,0),n(ls,Mi,.01,.004,0,zn-Mi/2,h));for(let d of[.014,f,zn-.012]){let p=d>=f?t:ks,v=l*(p/2-.004);a.push(n(p,.009,.009,.003,0,d,v),n(.009,.009,p,.003,v,d,0))}for(let d of[-1,1])a.push(n(.011,f-.018,.011,.003,l*(ks/2-.005),f/2,d*(ks/2-.005))),a.push(n(.008,Mi-.027,.008,.003,l*(t/2-.009),zn-Mi/2,d*(t/2-.009)));let u=l>0?.298:.28;o.push(Jy(42,d=>{let p=d*2*Math.PI,v=Math.cos(p),g=Math.sin(p),m=.36,x=Math.cos(m),_=Math.sin(m),M=u*.48,A=.056,T=-M*v,E=A*g,y=new P(l*(-v*A*x-g*M*_),-v*A*_+g*M*x,.062+.024*Math.cos(p*2)).normalize().toArray();return[l*(.159+T*x-E*_),zn+.079+T*_+E*x,.064*g+l*.023*(1-v),l*(.35+.71*g),y]},d=>ls*(.28+.14*Math.sin(Math.PI*d))).rotateY(-jy)),o.push(Jy(18,d=>[l*d*(u+.014),zn+.024+.03*Math.sin(Math.PI*d)-d*d*.019,d*(l>0?.146:.11),l*(.29+d*.53)],d=>ls*(d>.9?.22:.37)).rotateY(-jy))}for(let l of o)l.attributes.color||l.setAttribute("color",new $t(new Float32Array(l.attributes.position.count*3).fill(1),3));return{shell:e,lid:r,bands:Ky(o),frame:Ky(a)}}function vT(n,t){let e=Math.round(215*t**1.4),i=[],s=[],r=new Qt(n);for(let l=0;l<e;l++){let c=l%3-1,h=l>=e*.8,f=l%2?-1:1,u=l*47%223/223,d=l*61%223/223,p=h?f*(.177+u*.119):(u-.5)*.519+.033*c,v=h?f*(.18+d*.113):(d-.5)*.528+.012*c,g=l*97%223/223,m=h?.068+g*.369:.042+Math.pow(g,1.24)*.435;i.push(p,m,v);let x=l%14===0?10.8:4+l%13*.44;s.push(x*(1-.32*g),l*1.43,.53+.46*(l*11%17)/16,Number(h))}let o=new le;o.setAttribute("position",new $t(new Float32Array(i),3)),o.setAttribute("aStar",new $t(new Float32Array(s),4));let a=new Ye(o,new se({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uAlpha:{value:0},uTime:{value:0},uDpr:{value:1},uTint:{value:new P(r.r,.79+.17*r.g,.73+.18*r.b)}},vertexShader:`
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
      }`}));return a.renderOrder=3,a}function yT(){let n=ks/2-.015,t=zn-Mi-.001,e=new rs(n*2,t,n*2).translate(0,t/2,0),i=new pe(e,new se({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uAlpha:{value:0},uTint:{value:new P(1,.77,.69)},uEye:{value:new P}},vertexShader:`varying vec3 vLocal;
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
      }`}));return i.renderOrder=2,i}function _T(n){let t=new wn(4.2,10.5).rotateX(-Math.PI/2).translate(0,.005,1.7),e=new pe(t,new se({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uAlpha:n,uTint:{value:new P(.91,.66,.61)},uRibbon:{value:new P(1,.71,.53)},uTime:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return e.renderOrder=1,e}function MT(n){let e=new wn(2.3,1.15).translate(0,-.575,.2),i=new pe(e,new se({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uAlpha:n,uTint:{value:new P(1,.76,.67)},uTime:{value:0},uFrontDesign:{value:0}},vertexShader:`varying vec2 vLocal;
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
      }`}));return i.renderOrder=1,i}var bT=xT(),Fd=class extends fn{constructor(t,e,i,s){super(),this.layout=i,this.restAngle=Math.atan2(i.x,i.z),this.restRadius=Math.hypot(i.x,i.z),this.phone=e,this.phase=s*2.4,this.satin=new Qt,this.grounded={value:0},this.contact=_T(this.grounded),this.longLight=MT(this.grounded),this.reflection=new fn,this.reflection.position.set(i.x,-3.43,i.z),this.reflection.add(this.contact,this.longLight);let[r,o,a]=i.size,l=Math.sqrt(r*a);this.contact.scale.set(l,1,.66+.34*i.glow),this.longLight.scale.set(l,o,1),this.glass=mc({...t,glass:{...t.glass,ior:1.39,thickness:.11,dispersion:.006,envMapIntensity:.68,roughness:.16,clearcoat:.26,specularIntensity:.63}},{phone:e,phoneOpacity:.21,core:.128,coreStrength:.13,rim:"#f1baa9",rimStrength:.36}),this.lidGlass=mc({...t,glass:{...t.glass,transmission:.93,ior:1.4,thickness:.078,roughness:.21,envMapIntensity:.52,dispersion:0,clearcoat:.17,specularIntensity:.48}},{phone:e,phoneOpacity:.29,rim:"#f5c3b5",rimStrength:.4}),this.gold=new Zr({...t.ribbon,color:"#cb8f7a",metalness:.55,roughness:.31,envMapIntensity:1,clearcoat:.31,side:Sn,vertexColors:!0}),this.frame=new Ds({color:"#e5b9ac",transparent:!0,opacity:.56,depthWrite:!1});let{shell:c,lid:h,bands:f,frame:u}=bT;this.shell=new pe(c,this.glass),this.lid=new pe(h,this.lidGlass),this.ribbon=new pe(f,this.gold),this.edges=new pe(u,this.frame),this.edges.renderOrder=1,this.sparks=vT(t.spark.color,i.glow),this.lantern=yT(),this.add(this.shell,this.lid,this.ribbon,this.edges,this.lantern,this.sparks)}setPalette(t,e,i){this.gold.color.set(this.layout.ribbon[t?0:e?1:2]),this.satin.copy(this.gold.color).convertLinearToSRGB(),this.glass.color.set(t?"#f4ded8":e?"#fff2db":"#e5f1ff"),this.lidGlass.color.set(t?"#eed2cd":e?"#efd8b7":"#c3dbf4"),this.lidGlass.emissive.copy(this.lidGlass.color).multiplyScalar(.029),this.glass.userData.rimColor.set(t?"#f4c3b4":e?"#ffefd0":"#cfe6ff"),this.lidGlass.userData.rimColor.copy(this.glass.userData.rimColor),this.frame.color.copy(this.glass.userData.rimColor),this.contact.material.uniforms.uTint.value.copy(i).lerp(new P(1,.8,.72),.53),this.contact.material.uniforms.uRibbon.value.set(this.satin.r,this.satin.g,this.satin.b).lerp(i,.22),this.longLight.material.uniforms.uTint.value.copy(i).lerp(new P(1,.82,.72),.59),this.lantern.material.uniforms.uTint.value.copy(i).lerp(new P(1,.84,.72),.72)}update(t,e,i,s,r,o,a){let{x:l,z:c,yaw:h,lean:f,glow:u,rise:d,inner:p,size:[v,g,m]}=this.layout,x=Qy(1-s,.012,.988),_=Math.max(r,x),M=this.restAngle+x*i,A=Math.sin(M),T=Math.cos(M),{sin:E,cos:y,radiusX:S,radiusZ:U}=e,R=A*y-T*E,N=T*y+A*E,O=Dd(this.restRadius,S*(p?.73:.99),x),I=Dd(this.restRadius,U*(p?.62:.78),x),B=_*Dd(1,this.phone?.69:.84,x),G=p?x*Dd(1.29,1,x):x,D=f*(1-x),Z=h+x*(2*Math.sin(i+this.phase)),Q=Math.abs(Math.sin(D))*ks/2*(v*Math.abs(Math.sin(Z))+m*Math.abs(Math.cos(Z)))*B;this.position.set(R*O*y+N*I*E,-3.43+Q+G*(d+Math.sin(t*.81+this.phase)*.11),N*I*y-R*O*E),this.rotation.set(D,Z,0),this.scale.set(v*B,g*B,m*B),this.visible=_>.015,this.grounded.value=u*r*Qy(s,.91,.998),this.reflection.visible=this.grounded.value>.01,this.sparks.material.uniforms.uAlpha.value=_*.82,this.lantern.material.uniforms.uAlpha.value=_*(.37+.63*u),this.visible&&this.worldToLocal(this.lantern.material.uniforms.uEye.value.copy(o)),this.sparks.material.uniforms.uTime.value=t,this.contact.material.uniforms.uTime.value=t,this.longLight.material.uniforms.uTime.value=t,this.reflection.rotation.y=Math.atan2(o.x-l*a,o.z-c*a)}};function n2(n,t=!1){let e=new is,i=new pe(new rr(20,32,16),new se({side:mn,depthWrite:!1,vertexShader:`varying vec3 vDir;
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
      }`}));e.add(i);let s=[[[-4,7,3],[6,2.4],[7.2,6.4,5.2]],[[6,2.5,2],[.8,7.5],[3.6,4.4,5.6]],[[1,6,-5],[7,1.6],[5.6,5,4.4]],[[-6,.5,-3],[.7,6],[3.2,2.5,1.6]]];for(let[p,v,g]of s){let m=new pe(new wn(...v),new Ds({color:new Qt(...g),side:2}));m.position.fromArray(p),m.lookAt(0,0,0),e.add(m)}let r=t?140:260,o=new Float32Array(r*3),a=new Float32Array(r*3),l=4127,c=()=>(l=l*1664525+1013904223>>>0)/4294967296;for(let p=0;p<r;p++){let v=c()*1.4-.45,g=c()*Math.PI*2,m=Math.sqrt(1-v*v)*9;o.set([Math.cos(g)*m,v*9,Math.sin(g)*m],p*3);let x=c()<.7,_=3+c()*9;a.set(x?[_,_*.82,_*.55]:[_*.6,_*.82,_],p*3)}let h=new le;h.setAttribute("position",new $t(o,3)),h.setAttribute("color",new $t(a,3));let f=new Ye(h,new se({vertexShader:`attribute vec3 color; varying vec3 vColor;
      void main() { vColor = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = 3.; }`,fragmentShader:"varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.); }"}));e.add(f);let u=new La(n),d=u.fromScene(e,0,.1,30,{size:t?128:256});return u.dispose(),e.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()}),d}var wT=Math.PI*2;function c0(n){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}function ST(n){let t=13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n);return[16*Math.sin(n)**3/5.6,t/5.55+.46]}var xc=Array.from({length:257},(n,t)=>ST(t/256*wT)),ao=[0];for(let n=1;n<xc.length;n++){let[t,e]=xc[n],[i,s]=xc[n-1];ao.push(ao[n-1]+Math.hypot(t-i,e-s))}function Ud(n){let t=n*ao[256],e=0,i=256;for(;i-e>1;){let r=e+i>>>1;ao[r]<t?e=r:i=r}let s=(t-ao[e])/(ao[i]-ao[e]);return xc[e].map((r,o)=>r+(xc[i][o]-r)*s)}function i2(){let n=c0(2736),t=520,e=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)e.set([(n()-.5)*19,(n()-.5)*14,n()*16-10],a*3),i[a]=n()**4;let s=new le;s.setAttribute("position",new $t(e,3)),s.setAttribute("aSize",new $t(i,1));let r=new se({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:Ue,vertexShader:`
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
    `}),o=new Ye(s,r);return o.frustumCulled=!1,o}var Ua=2*Math.PI,M8=Array.from({length:10},(n,t)=>{let e=t*Ua/10,i=t%2?.39:1;return[Math.sin(e)*i,Math.cos(e)*i]});function u0(n){let t=n();if(t<.22){let u=n()*Ua,d=Math.pow(n(),1.3)*.24;return[Math.cos(u)*d,Math.sin(u)*d]}let e=Math.floor(n()*8),i=e%2===0,s=i?e===0||e===4?1.15:1.02:.78,r=i?.17:.125,o=e*Ua/8,a=Math.sin(o),l=Math.cos(o);if(t<.56){let u=n()<.5?-1:1,d=Math.pow(n(),.92),p=.12+d*(s-.12),v=(1-d)*r,g=(n()-.5)*.014;return[a*p+l*(u*v+g),l*p-a*(u*v+g)]}if(t<.76){let u=n()<.5?-1:1,d=Math.pow(n(),.95),p=.12+d*(s-.12),v=(1-d)*r*Math.pow(n(),.7);return[a*p+l*u*v,l*p-a*u*v]}if(t<.89){let u=(e+1)*Ua/8,d=n(),p=i?.36:.29,v=i?.29:.36,g=Math.sin(o)*p*(1-d)+Math.sin(u)*v*d,m=Math.cos(o)*p*(1-d)+Math.cos(u)*v*d;return[g+(n()-.5)*.012,m+(n()-.5)*.012]}let c=(e+.5)*Ua/8,f=.16+Math.pow(n(),.95)*.3;return[Math.sin(c)*f+(n()-.5)*.008,Math.cos(c)*f+(n()-.5)*.008]}function d0(n,t,e=!1){let[i,s]=Ud((n+.5)/t),r=n*.61803398875%1,o=Math.abs(Math.sin(n*12.9898)*43758.5453)%1,a=e?.67+.33*r:n%5?.78+.22*r:.3+.48*Math.sqrt(o);return[i*.35*a,((s-.46)*(5.55/16)+.125)*a]}function AT(n,t){let e=n%6,i=e*Ua/6,s=Math.floor(n/6),r=(s*.61803398875+e*.133)%1-.5,o=s%6,a=(Math.floor(s/6)+.5)/Math.ceil(t/36),l=r*.1,c=.035+.97*a;if(o>=2){let h=o>=4;l=(o%2?1:-1)*(h?.225:.27)*a+r*.068,c=(h?.64:.36)+(h?.19:.215)*a}return[Math.sin(i)*c+Math.cos(i)*l,Math.cos(i)*c-Math.sin(i)*l]}var h0=n=>n==="heart"||n==="snowflake";function f0(n,t,e=n==="star"?2400:h0(n)?2880:1450){let i=c0(937153),s=new Float32Array((e+1)*3),r=new Float32Array(e+1),o=n==="heart"?d0:AT,a=h0(n);r[0]=-1;for(let c=1;c<=e;c++){let[h,f]=n==="custom"&&t?.length?t[Math.floor(i()*t.length)]:a?o(c-1,e):u0(i);s.set([h,f,(i()-.5)*(a?.004:.012)],c*3),r[c]=i()}let l=new le;return l.setAttribute("position",new $t(s,3)),l.setAttribute("seed",new $t(r,1)),l}function p0(n,t,e){let i=new se({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ue,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new P(1,.72,.44)},flare:{value:1},bold:{value:h0(n)?1:0},...e},vertexShader:`attribute float seed;
      uniform float time, dpr, flare, bold;
      varying float vSeed, vLight;
      ${e?`${Ni}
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
      }`}),s=new Ye(f0(n,null,t),i);return s.frustumCulled=!1,s}function cs(n,t,e){let i=9241,s=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(n*t);for(let a=0;a<n;a++)r.set(e(s,a),a*t);let o=new le;return o.setAttribute("position",new $t(new Float32Array(n*3),3)),o.setAttribute("seed",new $t(r,t)),o}function hs(n,t,e,i){let s=new Ye(n,new se({uniforms:t,vertexShader:e,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ue}));return s.frustumCulled=!1,s}var m0=132e3,s2=6,TT=7.8,ET=Bs.map(({x:n,z:t,size:e,footprint:i})=>`vec4(${n.toFixed(3)}, ${t.toFixed(3)}, ${(i-.08).toFixed(3)}, ${(.647*e[1]).toFixed(3)})`).join(", "),CT=`
  float glassShade(vec3 p, vec3 eye, float gift) {
    if (gift < .01) return 1.;
    const vec4 boxes[${Bs.length}] = vec4[${Bs.length}](${ET});
    vec2 ray = eye.xz - p.xz;
    float rayLength = max(.001, length(ray));
    vec2 direction = ray / rayLength;
    float strongest = 0.;
    for (int i = 0; i < ${Bs.length}; i++) {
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
  }`;function l2(){let n=hs(cs(m0,4,(t,e)=>[e%s2,t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uGift:{value:0},uEye:{value:new P},uReach:{value:0},uGain:{value:0},uTint:{value:new P(.89,.68,.71)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uGift, uReach, uGain;
    uniform vec3 uEye;
    varying float vLight, vPearl;
    ${CT}
    void main() {
      // The entire crest widens as it travels. It has zero light on both sides of the wrap.
      float age = fract(uTime / ${TT.toFixed(1)} + seed.x / ${s2.toFixed(1)});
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
    }`);return n.material.depthTest=!0,n}var Nd=6,RT=4200;function Bd(){let n=cs(RT*Nd,4,(t,e)=>{e%Nd===0&&(Bd.seed=[t(),t(),t(),t()]);let[i,s,r,o]=Bd.seed;return[i,s,r,e%Nd+o*.5]});return hs(n,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uSpin:{value:0},uTint:{value:new P(1,.85,.9)}},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha, uSpin;
    varying float vLight;
    varying float vHead;
    ${Md}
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
      float trail = 1. - k / ${Nd}.;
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
    }`)}function c2(n){let e=71312,i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=new Float32Array(555),r=new Float32Array(555),o=new Float32Array(555),a=new Float32Array(185);for(let c=0;c<185;c++){let h=Math.min(9,Math.floor(10*(1-i()**.58))),f=i()<.72,u=f?.86+.2*i():.48+.38*i(),d=Uy(h,u,i()*Math.PI*2);s.set(d,c*3),r.set(c%4?[1,.95,.96]:[1,.92,.82],c*3),o.set([i()*32,f?18.6+i()**1.9*20:12+i()**2.2*14,.45+i()*1.8],c*3),a[c]=f?1.07:.96}let l=bd(o,r,s,n);return l.geometry.attributes.visibility.array.set(a),l.material.depthTest=!1,l.material.uniforms.uFloor.value=.44,l}function h2(){return hs(cs(2048,3,(t,e)=>[e%4,Math.floor(e/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function u2(){return hs(cs(100,4,n=>[n(),n(),n(),n()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}var g0=1100;function d2(){let n=cs(g0,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return hs(n,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function f2(n){let t=cs(64,4,e=>[e()*6.2832,.35+e()*.55,e(),e()]);return hs(t,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new P(1,.5,.6)},uHigh:{value:new P(1,.85,.6)},...n},`
    attribute vec4 seed;
    uniform float uTime, uDpr, uAlpha;
    varying float vLight, vMix;
    ${Ni}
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
    }`)}function p2(){let n=cs(900,4,t=>{let e=t()*1.7-.7,i=t()*6.2832,s=Math.sqrt(1-e*e);return[Math.cos(i)*s,e,Math.sin(i)*s,t()]});return hs(n,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new P(0,3.5,0)}},`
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
    }`)}var LT="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",x0=7e3;function m2(){let n=cs(x0,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return hs(n,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new P(1,.5,.6)},uHigh:{value:new P(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${LT}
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
    }`)}var kd=20,r2=12;function g2(n,t){let e=48271,i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=[],r=kd+r2,o=[],a=[],l=2,c=fc.length-3,h=(M,A,T,E)=>{let y=pc(M,A,T,E),S=.78;for(let U of s)if(U.distanceTo(y)<S)return null;return y},f=(M,A,T=i)=>{s.push(M);let E=A?.145+.048*T():.125+.042*T(),y=T()*Math.PI*2,S=(T()-.5)*(A?.35:.28),U=A?t?210:240:t?300:380;o.push({anchor:M,isStar:A,size:E,phase:y,tilt:S,particles:U})};for(let M=0;M<r;M++){let A=M<kd,T=A?M/kd:(M-kd)/r2,E=l+(A?T:(T+.14)%1)*(c-l),y=null;for(let S=0;S<28&&!y;S++){let U=Math.max(l,Math.min(c,Math.round(E+(i()-.5)*1.6))),R=fc[U][2],N=Math.floor((M*1.618034*R+S*.618*R)%R),O=.9+.16*i(),I=.08+.08*i();y=h(U,N,O,I)}y?f(y,A):a.push({isStar:A,tierFloat:E})}for(let{isStar:M,tierFloat:A}of a){let T=Array.from({length:c-l+1},(y,S)=>l+S).sort((y,S)=>Math.abs(y-A)-Math.abs(S-A)),E;for(let y of T){for(let S=0;S<fc[y][2]&&!E;S++)E=h(y,S,1,.12);if(E)break}E&&f(E,M,()=>.5)}let u=o.reduce((M,A)=>M+A.particles,0),d=new Float32Array(u*3),p=new Float32Array(u*3),v=new Float32Array(u*4),g=new Float32Array(u),m=0;for(let M of o)for(let A=0;A<M.particles;A++){let[T,E]=M.isStar?u0(i):d0(A,M.particles,!0);d[m*3]=M.anchor.x,d[m*3+1]=M.anchor.y,d[m*3+2]=M.anchor.z,p[m*3]=T,p[m*3+1]=E,p[m*3+2]=0,v[m*4]=M.size,v[m*4+1]=M.phase,v[m*4+2]=M.tilt,v[m*4+3]=M.isStar?1:0,g[m]=i(),m++}let x=new le;x.setAttribute("position",new $t(d,3)),x.setAttribute("localPos",new $t(p,3)),x.setAttribute("meta",new $t(v,4)),x.setAttribute("seed",new $t(g,1));let _=new Ye(x,new se({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ue,uniforms:{uTime:{value:0},uDpr:{value:1},uAlpha:{value:1},uTint:{value:new P(1,.86,.88)},...n},vertexShader:`
      attribute vec3 localPos;
      attribute vec4 meta;
      attribute float seed;
      uniform float uTime, uDpr, uAlpha;
      varying float vLight, vStar;
      ${Ni}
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
      }`}));return _.frustumCulled=!1,_.renderOrder=1,_}function x2(){let t=cs(2e4,4,(e,i)=>[i/2e4,e(),e(),e()]);return hs(t,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uRadiusScale:{value:1},uFine:{value:1},uFrontDesign:{value:0}},`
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
    }`)}var pr=4801,Na=92,o2=.048,a2=10.6,Od=class extends Ye{constructor(t,e){let i=new Ma(Array.from({length:145},(l,c)=>{let h=c/144,f=2.6-h*4.18*2*Math.PI,u=.16+2.84*(1-.95*h**1.15)**1.18;return new P(Math.cos(f)*u,-2.99+6.02*h,Math.sin(f)*u)}));i.arcLengthDivisions=1024;let s=pr+Na+1,r=new Float32Array(s*3);i.getSpacedPoints(pr-1).forEach((l,c)=>l.toArray(r,c*3));let o=new Float32Array(s*2);for(let l=0;l<pr;l++)o[l*2+1]=l/(pr-1);o[pr*2]=2;for(let l=1;l<=Na;l++)o.set([1,l/Na],(pr+l)*2);let a=new le;a.setAttribute("position",new $t(r,3).setUsage(Us)),a.setAttribute("style",new $t(o,2)),super(a,new se({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ue,uniforms:{uDpr:{value:1},uAlpha:{value:0},uTravel:{value:0},uFine:{value:t?.89:1},...e},vertexShader:`
        attribute vec2 style;
        uniform float uDpr, uAlpha, uTravel, uFine;
        varying float vLight, vHead, vTail;
        ${Ni}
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
            * smoothstep(0., .016, uTravel - style.y * ${o2});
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
        }`})),this.frustumCulled=!1,this.curve=i,this.sample=new P}update(t,e){if(this.visible=e>.01,!this.visible)return;let i=t%a2/a2;this.material.uniforms.uTravel.value=i,this.material.uniforms.uAlpha.value=e;let s=this.geometry.attributes.position;for(let r=0;r<=Na;r++)this.curve.getPointAt(Math.max(0,i-r/Na*o2),this.sample).toArray(s.array,(pr+r)*3);s.clearUpdateRanges(),s.addUpdateRange(pr*3,(Na+1)*3),s.needsUpdate=!0}};function v2(){let n=cs(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return hs(n,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function y2(n,t,e,i){let s=new le;s.setAttribute("position",new $t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));let r=new pe(s,new se({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ue,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${n.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:i}));return r.frustumCulled=!1,r}function _2(){let n=new wn(15,15).rotateX(-Math.PI/2).translate(0,-3.43-.004,0);return new pe(n,new se({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uAlpha:{value:0},uLow:{value:new P},uHigh:{value:new P}},vertexShader:`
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
      }`}))}function M2(){let n=y2(3.4,3.7,{uAlpha:{value:0},uLow:{value:new P},uHigh:{value:new P}},`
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
    }`);return n.position.y=-.1,n}function b2(){return y2(2,2,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1},uSoft:{value:0},uTint:{value:new P(1,.9,.92)},uFrontDesign:{value:0}},`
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
    }`)}var v0=new P(1,1,1),PT=new P(1,.82,.77),vc=2300,S2=3850,yc=vc+S2+450,IT={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},y0=16.62,_0=Math.tan(Math.PI*35/360),w2=.002,DT=1.57,M0=.8,{clamp:ai,damp:lo,euclideanModulo:FT,lerp:Fn,smoothstep:Ge}=to,zd=class{constructor(t,e,i={}){this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.phone=!!i.phone;let s=i0[i.materialPreset]??i0[Vy];if(this.renderer=new xd({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.transmissionResolutionScale=this.phone?.5:.78,this.renderer.setClearColor(0,0),this.world=new is,this.environment=n2(this.renderer,this.phone),this.world.environment=this.environment.texture,this.camera=new bn(35,1,.1,75),this.field=new Ld(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.flight={uWeights:this.field.uniforms.uWeights,uFlightTime:this.field.uniforms.uTime,uFlightWidth:{value:1},uFlightScale:{value:1}},this.fir=new Cd(this.phone,this.field.uniforms,this.flight,i.still,o=>this.prepare(o)),this.targetWeights=new P(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new fn,this.world.add(this.display),this.air=i2(),this.world.add(this.air),this.wakes=h2(),this.stars=Array.from({length:5},()=>p0("star",350)),this.topper=p0("heart",void 0,this.flight),this.swirl=d2(),this.streaks=f2(this.flight),this.burst=p2(),this.galaxy=m2(),this.ribbons=x2(),this.ribbons.material.depthTest=!0,this.track=new Od(this.phone,this.flight),this.ornaments=new Rd(s,this.phone),this.boughs=c2(this.flight),this.motifs=g2(this.flight,this.phone),this.streams=Bd(),this.rings=l2(),this.firework=u2(),this.flies=v2(),this.glow=M2(),this.mirror=_2(),this.flare=b2(),this.gifts=Bs.map((o,a)=>new Fd(s,this.phone,o,a)),this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.track,this.flies,this.rings,this.wakes,this.firework,this.boughs,this.motifs,this.streams,this.ornaments.flares,...this.gifts.map(o=>o.sparks)],this.display.add(this.mirror,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.fir,this.field.boughCores,this.field.points,this.ribbons,this.track,this.streams,this.motifs,this.boughs,this.ornaments,...this.gifts.flatMap(o=>[o,o.reflection]),this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.giftTurn=0,this.orbit=new ht,this.orbitGoal=new ht,this.cameraDistance=y0,this.gestureScale=this.scaleTarget=this.zoom=1,this.count=i.fixedCount||(this.phone?24e3:14e4),this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new P,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),i.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.prepare(this.world,[this.field.simulation,this.field.glowScene,this.field.spread,this.field.composite]).finally(()=>{this.previous=performance.now(),this.renderer.setAnimationLoop(o=>this.frame(o))})}async prepare(t,e=[]){if(!this.settings.still)try{let i=[t,...e.filter(Boolean)].map(s=>{let r=[];s.traverse(a=>{a.visible||(r.push(a),a.visible=!0)});let o=this.renderer.compileAsync(s,this.camera,s===t||!s.isScene?this.world:s);for(let a of r)a.visible=!1;return o});await Promise.all(i)}catch(i){console.warn("Shader warm-up skipped.",i)}}setTopper(t,e){this.topper.geometry.dispose(),this.topper.geometry=f0(t,e),this.topper.material.uniforms.bold.value=t==="heart"||t==="snowflake"?1:0,this.topperKind=t}setColors(t,e=!1){for(let[r,o]of[this.low,this.high].entries()){let a=Number.parseInt(t[r].slice(1),16);o.set((a>>16)/255,(a>>8&255)/255,(a&255)/255)}let i=this.low.x>this.low.y*1.35&&this.low.z>this.low.y,s=this.low.x>this.low.z*1.3&&this.low.y>this.low.z;for(let r of this.gifts)r.setPalette(i,s,this.high);e&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(IT[t])}setBackground(t){this.snow=+(t==="snow")}setFrontDesign(t){if(!!this.frontDesign!==t){this.frontDesign=t;for(let e of[this.field.uniforms,this.ribbons.material.uniforms,this.flare.material.uniforms,...this.gifts.map(i=>i.longLight.material.uniforms)])e.uFrontDesign.value=Number(t);this.updateLens()}}updateLens(){this.camera.aspect=this.width/this.height;let t=this.phone?DT:1;this.camera.zoom=this.frontDesign||this.phone?Math.min(1,this.camera.aspect*1.9/(16/9)*t):1,this.camera.updateProjectionMatrix(),this.frameDistance=this.frontDesign||this.phone?y0:y0*Math.max(1,.8/this.camera.aspect)}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,e){if(this.state==="cloud"){this.spinVelocity=ai(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=ai(this.orbitGoal.y+e*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=ai(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=ai(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(e=>({button:e,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,e){let i;for(let s of this.orbs)s.active&&Math.hypot(t-s.x,e-s.y)<=s.radius+11&&(!i||s.depth<i.depth)&&(i=s);return i?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.trackStart=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(t=!0){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.updateLens();let e=Math.min(devicePixelRatio,this.phone?1.75:2,Math.sqrt(34e5/(this.width*this.height))),i=Math.max(.48,Math.round(e*this.dprScale*100)/100),s=this.weights&&this.targetWeights&&this.weights.distanceTo(this.targetWeights)>.01,r=this.renderer.getDrawingBufferSize(this.bufferSize??=new ht),o=r.x===Math.floor(this.width*(this.dpr??i))&&r.y===Math.floor(this.height*(this.dpr??i));if(!(!t&&o&&(s||Math.abs(i-this.dpr)<.08))){this.dpr=i,this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.resizeGlow(),this.air.material.uniforms.uDpr.value=this.dpr;for(let a of[...this.stars,this.topper])a.material.uniforms.dpr.value=this.dpr;for(let a of this.fx)a.material.uniforms.uDpr.value=this.dpr}}setLowPower(t){this.lowPower=t,t&&(this.count=Math.min(this.count,15e3),this.dprScale>M0&&(this.dprScale=M0,this.resize(!0)))}resizeGlow(){this.field.resize(this.width,this.height,this.dpr,this.bloomScale)}adapt(t,e){if(this.settings.fixedCount||t<=0||!this.fir.children.length||(this.canopyAt??=e,e-this.canopyAt<1200)||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||e-(this.lastQuality??this.started)<275))return;this.lastQuality=e,this.intervals.sort((a,l)=>a-l);let i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;let s=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?$y:3e5,this.phone?14e4:1/0);i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=e+950):i<17.65&&e>(this.slowUntil||0)&&(this.count=Math.min(this.lowPower?4e4:o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(this.lowPower?M0:1,this.dprScale+.028)),r!==this.bloomScale&&this.resizeGlow(),s!==this.dprScale&&this.resize(!1)}frame(t){if(document.hidden&&!this.settings.still)return;let e=t-this.previous,i=ai(e/1e3,0,.05);this.previous=t,this.paused&&(this.started+=e);let s=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,o=this.reduced?2:ai((r-vc)/S2*1.1,-.07,2);this.adapt(e,t);let a=this.burstAt===void 0?0:Ge(s-this.burstAt,0,4.2),l=this.showStart!==void 0,c=l?Fn(.95,1,a):1,h=l?Fn(Fn(-.32,.14,ai(o,0,1)),0,a):0;this.orbit.x=lo(this.orbit.x,this.orbitGoal.x,9,i),this.orbit.y=lo(this.orbit.y,this.orbitGoal.y,9,i),this.sweep=lo(this.sweep??0,h,3,i),this.gestureScale=lo(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);let f=-.098,u=-3.43*this.gestureScale-f,d=this.frameDistance*c*this.zoom;this.cameraDistance=lo(this.cameraDistance,d,l?2.2:7,i);let p=Math.asin(ai((u+.46)/this.cameraDistance,-.95,.95)),v=Math.asin(ai(u/this.cameraDistance+.1,-.95,.95)),g=Math.max(p,v+this.orbit.y),m=Math.sin(g),x=Math.cos(g),_=this.orbit.x+this.sweep,A=(this.phone||this.zoom<.99||this.gestureScale>1.01||Math.abs(this.orbit.y)>.001?t2(Math.sin(_),Math.cos(_)):e2)*this.gestureScale,T=ai(2*((this.dockTop??this.height-65)-4)/this.height-1,.4,.9),E=_0/this.camera.zoom;this.clearance=A*x+u*m+(A*m-u*x)/(E*T),this.cameraDistance=Math.max(this.cameraDistance,this.clearance*Ge(this.weights.x,.12,.97));let y=this.cameraDistance*x;this.camera.position.set(Math.sin(_)*y,f+m*this.cameraDistance,Math.cos(_)*y),this.camera.lookAt(0,f,0),this.camera.updateMatrixWorld();let S=this.reduced?1:1-Math.exp(-4.5*i);this.fir.children.length&&this.weights.lerp(this.targetWeights,S),this.turn=lo(this.turn,s*.068+this.pointer*.33,3.1,i);let U=this.field.uniforms;U.uBuild.value=o,U.uTime.value=s,U.uTurn.value=this.turn,U.uWide.value=Math.max(1,this.camera.aspect/1.6),this.flight.uFlightWidth.value=this.phone?.82:Math.min(1.5,U.uWide.value),this.flight.uFlightScale.value=this.gestureScale,U.uRim.value=this.phone?.45:1,U.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,s-this.waveAt),this.spinVelocity*=Math.exp(-i*1.1);let R=(.2+this.spinVelocity)*i;this.spin+=R,this.state!=="tree"?(this.giftTurn+=R,this.weights.x<.012&&(this.giftTurn=FT(this.giftTurn+Math.PI,2*Math.PI)-Math.PI)):this.weights.x>.988&&(this.giftTurn=0),this.carousel.spin=this.spin,this.carousel.sin=Math.sin(_),this.carousel.cos=Math.cos(_),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*E*this.camera.aspect*(this.phone?.74:.76)),U.uLow.value.lerp(this.low,S),U.uHigh.value.lerp(this.high,S),this.air.material.uniforms.uTime.value=s,this.air.material.uniforms.uSnow.value=lo(this.air.material.uniforms.uSnow.value,this.snow,2,i);let N=Ge(o,.12,1.19);this.fir.update(N,this.weights.y+this.weights.z),U.uCanopyBlend.value=N,this.updateStars(s,o),this.updateEffects(s,o,N),this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(s),this.onFrame?.(t,i,r)}updateStars(t,e){let i=e>-.046&&e<1.15,s=Ge(e,-.045,.03)*(1-Ge(e,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.uBuild.value=e,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=s;for(let[a,l]of this.stars.entries()){let c=ai(e-a*.034,0,1),h=e*Math.PI*6.5+a*Math.PI*.4+.6,f=(2.9*(1-c)**.84+.07)*(1-Ge(e,1.05,1.14)),u=Ge(e,-.045,.034);l.visible=i,l.position.set(Fn((a-2)*.32,Math.cos(h)*f,u),Fn(-.8,-3.42+6.56*c,u),Math.sin(h)*f*u),l.scale.setScalar(.25+(1-c)*.075),l.rotation.set(l.position.z*-.017,this.orbit.x,t*.6+a*2.1);let d=l.material.uniforms;d.opacity.value=s,d.time.value=t,d.flare.value=.83,d.tint.value.set(1,.85-a*.053,.49+a*.065)}let r=Ge(e,1.025,1.25);this.topper.visible=r>.001,this.topper.position.set(0,3.44-(1-r)*.49,0),this.topper.scale.setScalar((this.topperKind==="star"?.49:.68)*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.12;let o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=(this.topperKind==="star"?1.12:1.65)*r,o.flare.value=this.topperKind==="star"?.28:.79,o.tint.value.copy(this.field.uniforms.uHigh.value).lerp(v0,.56),this.frontDesign&&(o.opacity.value*=.3,o.tint.value.lerp(PT,.78))}updateEffects(t,e,i){let s=this.weights.x,r=1-Ge(0,.15,this.weights.y+this.weights.z),o=Ge(e,1,1.3)*s,a=ai(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(g0*a*Fn(.25,1,this.snow))),this.air.geometry.setDrawRange(0,Math.round(this.air.geometry.attributes.position.count*Fn(.33,1,this.snow)));let l=this.swirl.material.uniforms;l.uTime.value=t,l.uAlpha.value=Ge(e,.15,.9)*Fn(.22,1,this.snow),l.uFocus.value=this.cameraDistance;let c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=Ge(e,1,1.3),c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&e>=1.07&&this.burstAt===void 0&&(this.burstAt=t);let h=this.burst.material.uniforms,f=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=f>=0&&f<4.5,h.uTime.value=f,h.uClock.value=t,h.uOrigin.value.set(0,3.5,0);let u=this.field.uniforms.uLow.value,d=this.field.uniforms.uHigh.value,p=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&e>-.07&&e<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(x0*a)),p.uBuild.value=e,p.uTime.value=t;let v=this.ribbons.material.uniforms;v.uBuild.value=e,v.uTime.value=t;let g=this.cameraDistance*_0*this.camera.aspect/(this.gestureScale*this.camera.zoom);v.uRadiusScale.value=this.phone&&!this.frontDesign?Math.min(1,g*.89/2.75):1,v.uFine.value=this.phone?.86:1;let m=this.phone?Fn(.43,.57,Ge(this.count,24e3,105e3)):.74,x=Ge(e,1.1,1.19);x>0&&(this.trackStart??=t);let _=this.reduced||this.settings.still?2.2:t-(this.trackStart??t);v.uAlpha.value=Ge(e,.18,.92)*s*m*(1-x),this.ribbons.visible=v.uAlpha.value>.01,this.track.update(_,x*m),this.ornaments.update(t,this.carousel,this.weights,e,i);let M=this.boughs.material.uniforms;M.uTime.value=t,M.uSpin.value=this.turn,M.uAlpha.value=Ge(e,1,1.3)*Fn(.15,.05,1-s),this.boughs.visible=M.uAlpha.value>.01;let A=this.motifs.material.uniforms;A.uTime.value=t,A.uTint.value.copy(d).lerp(v0,.32),A.uAlpha.value=Ge(e,.38,1.18)*(this.phone?.9:1),this.motifs.visible=A.uAlpha.value>.01,this.streams.visible=!1;let T=this.flies.material.uniforms;T.uTime.value=t,T.uAlpha.value=o*.34,p.uLow.value.copy(u),p.uHigh.value.copy(d);let E=this.glow.material.uniforms;E.uAlpha.value=Ge(e,.2,1.1)*r*(this.frontDesign?1.2:1),this.glow.visible=E.uAlpha.value>.001,E.uLow.value.copy(u),E.uHigh.value.copy(d),this.glow.quaternion.copy(this.camera.quaternion);let y=this.mirror.material.uniforms;y.uAlpha.value=o*(this.frontDesign?1.2:1),y.uLow.value.copy(u),y.uHigh.value.copy(d),this.mirror.visible=o>.01;let S=this.flare.material.uniforms;this.flare.position.copy(this.topper.position),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible&&r>.001,S.uAge.value=f,S.uTime.value=t,S.uAlpha.value=r*(this.topperKind==="star"?.82:1),S.uSoft.value=this.topperKind==="star"?1:0,S.uTint.value.copy(d).lerp(v0,.3);for(let O of this.gifts)O.update(t,this.carousel,this.giftTurn,s,o,this.camera.position,this.gestureScale);let U=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(m0*(this.phone?.48:.72+.28*a))),U.uTime.value=t,U.uAlpha.value=Ge(e,-.06,.57)*(.15+.85*s);let R=this.phone?0:Ge(this.camera.aspect,1.1,2.36);U.uReach.value=2.65*R,U.uGain.value=Fn(this.phone?.05:.14,.42,R),U.uTint.value.copy(u).lerp(d,this.phone?.81:.68),U.uEye.value.copy(this.camera.position).divideScalar(this.gestureScale),U.uGift.value=this.gifts[0].grounded.value;let N=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&e>1.05&&s>.96&&N<1.85,this.firework.visible){let O=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:I,cos:B}=this.carousel,G=O*(this.phone?2.75:5.2);this.firework.position.set(G*B-5.3*I,1.6+O*.55,-5.3*B-G*I),this.firework.material.uniforms.uTime.value=N,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){let e=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(let u of this.orbs)u.active=!1,u.button.style.opacity=w2;this.orbsVisible=!1;return}this.orbsVisible=!0;let s=this.weights.y/Math.max(i,.001),r=this.height*this.camera.zoom/(2*_0),{spin:o,sin:a,cos:l,radiusX:c,radiusZ:h}=this.carousel,f=Math.min(1,4/Math.sqrt(e));for(let u=0;u<e;u++){let d=this.orbs[u],p=u*2.39996,[v,g]=Ud((u+.53)/e),m=o+u*Math.PI*2/e+.38,x=Math.sin(m),_=Math.cos(m),M=x*c,A=_*h,T=(u%3-1)*.5+Math.sin(t*.7+p)*.13,E=Fn(A*l-M*a,1.5+Math.cos(p+t*.42)*.33,s),y=Fn(M*l+A*a,v*.91,s),S=Fn(T,g*.9+.13,s);this.photoPosition.set(y*i,S*i,E).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);let U=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);let R=ai(r*.48*this.gestureScale/U*f,13,this.phone?46:76);d.x=(this.photoPosition.x*.5+.5)*this.width,d.y=(-this.photoPosition.y*.5+.5)*this.height,d.radius=R,d.depth=this.photoPosition.z,d.active=i>.62&&this.state!=="tree";let N=R/45*(.28+i*.72),O=Ge(i,.14,.72)*Fn(.58+.42*Ge(_,-1,.78),1,s),I=x*-25*(1-s);d.button.style.transform=`translate3d(${d.x-45}px,${d.y-45}px,0) perspective(450px) rotateY(${I}deg) scale(${N})`,d.button.style.opacity=Math.max(w2,O).toFixed(3),d.button.style.zIndex=Math.round((1-d.depth)*1e4)}}};var UT="http://www.w3.org/2000/svg",E2=/[，。！？；、：,.!?;:—…]/u,xn=/\p{Script=Han}/u,NT=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),kT=new Intl.Segmenter("zh",{granularity:"word"}),xr=n=>Array.from(NT.segment(n),({segment:t})=>t),us=document.createElement("canvas").getContext("2d"),ka='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',w0=.3,_c=/^[，。、！？；：…）》」』】,.!?;:]+$/u,BT=/^[（《「『【]+$/u,C2=/\p{Script=Latin}/u,co=document.createElement("canvas");co.width=256;co.height=256;var mr=co.getContext("2d",{willReadFrequently:!0}),Gd=new Map,A2=-1;function gr(n,t){if(!n||!n.trim()||!mr||t<=0)return null;let e=document.fonts?[...document.fonts].filter(x=>x.status==="loaded").length:0;e!==A2&&(Gd.clear(),A2=e);let i=Math.round(t),s=`${n}@${i}`;if(Gd.has(s))return Gd.get(s);let r=Math.max(24,Math.ceil(i*.8)),o=Math.ceil(i*2.4+r*2),a=Math.ceil(i*2.8+r*2);co.width<o&&(co.width=o),co.height<a&&(co.height=a);let l=r,c=Math.ceil(r+i*1.55);mr.clearRect(0,0,o,a),mr.font=`${i}px ${ka}`,mr.fillStyle="#fff",mr.textBaseline="alphabetic",mr.fillText(n,l,c);let h=mr.measureText(n).width,f=mr.getImageData(0,0,o,a).data,u=o,d=-1,p=a,v=-1;for(let x=0;x<a;x++){let _=x*o*4;for(let M=0;M<o;M++)f[_+M*4+3]>20&&(M<u&&(u=M),M>d&&(d=M),x<p&&(p=x),x>v&&(v=x))}let g=t/i,m=d>=u?{width:h*g,left:(u-l)*g,right:(d-l)*g,top:(p-c)*g,bottom:(v-c)*g,center:((p+v)*.5-c)*g,height:(v-p)*g}:null;return Gd.set(s,m),m}var OT={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},zT={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function li(n,t={},e){let i=document.createElementNS(UT,n);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return e!==void 0&&(i.textContent=e),i}function GT(n){let t=[],e="";for(let{segment:i}of kT.segment(n))BT.test(i)?e+=i:_c.test(i)&&t.length?t[t.length-1]+=i:(t.push(e+i),e="");return e&&t.push(e),t}var VT=n=>n.match(/[^，。！？；、：,.!?;:…]+[，。！？；、：,.!?;:…」』）》】]*|[，。！？；、：,.!?;:…]+/gu)??[];function b0(n,t,e,i,s,r=!1){us.font=`${e}px ${ka}`;let o=l=>{let c=Array.from(l),h=s?c.slice(0,-1).filter(f=>xn.test(f)).length*e*w0:0;return us.measureText(l).width+i*c.length-h},a=[];for(let l of n.split(`
`)){let c="",h=f=>{for(let u of f){c&&o(c+u)>t&&u.trim()&&(a.push(c.trimEnd()),c="");for(let d of o(u)>t?xr(u):[u])c&&o(c+d)>t&&(a.push(c.trimEnd()),c=""),(c||d.trim())&&(c+=d)}};if(!s)h(l.match(/\s+|\S+/gu)??[]);else for(let f of VT(l))if(o(c+f)<=t)c+=f;else if(o(f)<=t)a.push(c.trimEnd()),c=f;else if(r)h(GT(f));else{c.trim()&&a.push(c.trimEnd());let u=R2(f,t,e,i,s,!0);a.push(...u.slice(0,-1)),c=u.at(-1)??""}a.push(c.trimEnd())}return a}function R2(n,t,e,i,s,r=!1){let o=b0(n,t,e,i,s,r),a=o.at(-1)??"",l=xr(a).length<=3||a.length<(o[0]?.length??0)*.4;if(o.length<2||!l)return o;let c=t*.45,h=t;for(let f=0;f<14;f++){let u=(c+h)/2;b0(n,u,e,i,s,r).length>o.length?c=u:h=u}return b0(n,h,e,i,s,r)}var HT=(n,t,e,i,s)=>n.split(`
`).flatMap(r=>R2(r,t,e,i,s));function WT(n,t){let e=xr(n.trimStart())[0];return e?(us.font=`${t}px ${ka}`,us.measureText(e).actualBoundingBoxLeft):0}function XT(n,t){let e=!1;return xr(n).flatMap(i=>{let s=e?-t*w0:0;return e=xn.test(i),[s,...Array(i.length-1).fill(0)]}).join(" ")}function L2(n,t,e,i){n.textContent="";let s=xr(t).map((x,_,M)=>{let A=_>0?M[_-1]:"";return x===","&&xn.test(A)?"\uFF0C":x}),r=s.some(x=>C2.test(x)),o=r?gr("ear",e)??gr("ar",e)??gr("a",e):null,a=gr("\u67EF",i),l=r&&o?o.bottom:a?.bottom??-i*.03,c=[],h=0,f=(x,_)=>xn.test(x)?i:_>=0&&xn.test(s[_])&&_c.test(x)?x==="\uFF0C"?i*1.48:i*1.15:e,u=(x,_)=>{if(x<0||_>=s.length)return 0;let M=s[x],A=s[_];if(!M||!A||!M.trim()||!A.trim())return 0;let T=xn.test(M),E=xn.test(A),y=f(M,x-1),S=f(A,x),U=gr(M,y),R=gr(A,S);us.font=`${e}px ${ka}`;let N=us.measureText(" ").width,O=U?U.right-U.width:0,I=R?R.left:0,B=N-O+I,G=!T&&!E?e*.23:e*.2;return Math.max(0,G-B)},d=null,p=()=>{d=null},v=-1,g=!1,m=e;for(let x=0;x<s.length;x++){let _=s[x],M=/^\s+$/u.test(_),A=xn.test(_),T=g&&_c.test(_);if(M){p();let E=x+1;for(;E<s.length&&/^\s+$/u.test(s[E]);)E++;let y=u(v,E),S={"font-size":e};y>.2&&(S.dx=y.toFixed(2)),h!==0&&(S.dy=(-h).toFixed(2),h=0),n.append(li("tspan",S,_)),c.push(0),g=!1,m=e;continue}if(A||T){p();let E=T&&_==="\uFF0C"?i*1.48:T?i*1.15:i,y=gr(_,E),S=0;y&&(A&&y.height<i*.26?S=l-i*.3-y.center:S=l-y.bottom,S=Math.max(-i*.2,Math.min(i*.34,S)));let U=0;if(v>=0&&(g||_c.test(s[v]))){let O=gr(s[v],m);if(O&&y){let I=O.width-O.right,B=_c.test(s[v]);U=(T?i*.06:B?i*.24:i*.1)-I-y.left}else U=-i*(T?.24:w0)}else v>=0&&!/^\s+$/u.test(s[x-1])&&(U=i*.06);let R=S-h;h=S;let N={"font-size":E.toFixed(2),"letter-spacing":0};Math.abs(U)>.15&&(N.dx=U.toFixed(2)),Math.abs(R)>.15&&(N.dy=R.toFixed(2)),n.append(li("tspan",N,_)),c.push(S),v=x,g=A,m=E;continue}if(!d){let E={"font-size":e};h!==0&&(E.dy=(-h).toFixed(2),h=0),d=li("tspan",E,""),n.append(d)}d.textContent+=_,c.push(0),v=x,g=!1,m=e}return{glyphs:s,shifts:c}}function P2(n,t,e){n.replaceChildren();let i=(t??"").trim();if(!i)return;let s=xn.test(i)&&C2.test(i),r=xn.test(i)&&!s,o=r?28:30,a=li("svg",{"aria-hidden":"true",class:"ink-caption-svg"}),l=li("text",{x:0,y:0,"font-family":ka,"font-size":o,class:"ink-caption-text","xml:space":"preserve"});a.append(l),n.append(a);let c=r?o:Math.round(o*.94);L2(l,i,o,c);let h=l.getBBox(),f=Math.max(4,Math.ceil(o*.16)),u=Math.max(4,Math.ceil(o*.14)),d=Math.max(10,h.width+f*2),p=Math.max(10,h.height+u*2);a.setAttribute("viewBox",`${(h.x-f).toFixed(1)} ${(h.y-u).toFixed(1)} ${d.toFixed(1)} ${p.toFixed(1)}`);let v=e?Math.min(1,e/d):1;a.setAttribute("width",(d*v).toFixed(1)),a.setAttribute("height",(p*v).toFixed(1))}function qT(n,t){let e=t?.[n];if(e)return e.map(r=>r.map(([o,a],l)=>`${l?"L":"M"}${(o/1024).toFixed(3)} ${((900-a)/1024).toFixed(3)}`).join(" "));let i=n.normalize("NFD")[0],s=zT[i]||OT[i?.toLowerCase()];return s?s.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}var T2=n=>E2.test(n)?255:xn.test(n)?155:/^\s+$/u.test(n)?32:71,YT=0,Vd=class{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++YT,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,e){this.content=t,this.medians=e,this.accessible.textContent=t.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(t=!1){let e=this.viewport.clientWidth-3;if(!this.content||e<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&e===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=e,this.lines=[],this.container.replaceChildren(),this.current=null;let i=li("svg",{width:e,"aria-hidden":"true"}),s=li("defs");i.append(s);let r=li("g");i.append(r),this.container.append(i);let o=(h,f,u)=>{let d=f==="title",p=xn.test(h)&&/\p{Script=Latin}/u.test(h),v=xn.test(h)&&!p,g=ka,m=0,x=Math.min(v?39:40,e*(v?.105:.14))+(f==="from"?2:0);if(d){us.font=`66px ${g}`;let E=us.measureText(h);x=66*Math.min(1,(e-22)/(Math.max(E.width,E.actualBoundingBoxRight)+66*m*h.length))}x*=u;let _=d?x*m:v?x*.02:0,M=Math.round(x*(d?1.24:v?1.32:1.25)),A=Math.min(39,e*.105)*u;if(f==="to"&&p){us.font=`${x}px ${g}`;let T=us.measureText(h.replace(/[\p{Script=Han}，。、！？；：]/gu,"")).width,E=xr(h).filter(S=>xn.test(S)).length,y=T+E*A*.92+x*.6;if(y>e-16){let S=Math.max(.68,(e-16)/y);x*=S,A*=S}}return{title:d,family:g,size:x,height:M,spacing:_,chinese:v,mixed:p,hanSize:A,lines:d||f==="to"&&p?[h]:HT(h,e-16,x,_,v)}},a=1;for(;a>.5;a*=.94){let h=8;for(let{text:f,role:u}of this.content){if(!f)continue;let{title:d,height:p,lines:v}=o(f,u,a);u==="from"&&(h+=11*a);for(let g of v)h+=g?p:p*.65;d&&(h+=7*a),u==="to"&&(h+=6*a)}if(h<=this.viewportHeight)break}let l=0,c=0;for(let{text:h,role:f}of this.content){if(!h)continue;let{title:u,family:d,size:p,height:v,spacing:g,chinese:m,mixed:x,hanSize:_,lines:M}=o(h,f,a);f==="from"&&(l+=11*a);for(let A of M){if(!A){l+=v*.65,c+=225;continue}let T=`ink-${this.id}-${this.lines.length}`,E=li("mask",{id:T,x:0,y:l-5,width:e,height:v+15,maskUnits:"userSpaceOnUse"}),y=li("rect",{x:0,y:l-5,width:0,height:v+15,fill:"white"}),S=li("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});E.append(y,S),s.append(E);let U=l+p*.9,R=f==="to"||x,N=li("text",{x:8+WT(A,x&&xn.test(xr(A)[0])?_:p),y:U,"font-family":d,"font-size":p,"letter-spacing":g,class:`ink-${f}`,mask:`url(#${T})`,"xml:space":"preserve"},A),O;R?{shifts:O}=L2(N,A,p,x?_:p):m&&N.setAttribute("dx",XT(A,p)),r.append(N);let I=[],B=0,G=xr(A);for(let D=0;D<G.length;D++){let Z=G[D],Q=N.getNumberOfChars(),at=N.getStartPositionOfChar(Math.min(B,Q-1))?.x??8,nt=N.getEndPositionOfChar(Math.min(B+Z.length-1,Q-1))?.x??at+p*.55,st=x&&xn.test(Z)?_:p;I.push({glyph:Z,offset:B,start:at,end:nt,size:st,shift:O?O[D]??0:0,from:c,duration:T2(Z)}),c+=T2(Z),B+=Z.length}this.lines.push({label:N,completed:y,animated:S,letters:I,y:l,size:p,baseline:U,height:v,end:c,visible:-1,mask:T}),l+=v,c+=140}u&&(l+=7*a),f==="to"&&(l+=6*a)}i.setAttribute("height",Math.max(18,l+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,e){if(t.animated.replaceChildren(),this.current=e,this.paths=[],this.length=0,!e.glyph.trim())return;let i=xn.test(e.glyph),s=Math.max(3,e.end-e.start),r=e.size??t.size,o=e.start-(i?0:r*.1),a=s+(i?0:r*.24),l=t.baseline+(e.shift??0)-r*(i?.88:.74),c=r*(i?1:.8);this.strokeBox={x:o,top:l,width:a,height:c};let h=qT(e.glyph,this.medians);E2.test(e.glyph)&&(h=["M.27 .71Q.68 .68 .64 .94"]);for(let f of h){let u=li("path",{d:f,transform:`translate(${o} ${l}) scale(${a} ${c})`,"stroke-width":i?.22:.31,visibility:"hidden"});t.animated.append(u);let d=Math.max(.01,u.getTotalLength());u.setAttribute("stroke-dasharray",`${d} ${d+.02}`),this.paths.push({path:u,length:d}),this.length+=d}}setElapsed(t){this.elapsed=t;let e;for(let d of this.lines){if(t>=d.end){d.visible!==d.letters.length&&(d.completed.setAttribute("width",this.width),d.animated.replaceChildren(),d.visible=d.letters.length,d.label.removeAttribute("mask"),d.label.removeAttribute("visibility"));continue}let p=d.letters.findIndex(x=>t<x.from+x.duration),v=d.letters[p];if(!v)continue;let g=t>=v.from?p:-1,m=g>=0||p>0;m!==d.label.hasAttribute("mask")&&(m?(d.label.setAttribute("mask",`url(#${d.mask})`),d.label.removeAttribute("visibility")):(d.label.removeAttribute("mask"),d.label.setAttribute("visibility","hidden"))),g!==d.visible&&(d.completed.setAttribute("width",g>0?v.start+d.size*.035:0),d.animated.replaceChildren(),d.visible=g),g>=0&&!e&&(e={line:d,letter:v})}if(!e)return;let{line:i,letter:s}=e;this.current!==s&&this.prepareGlyph(i,s);let r=this.length*Math.min(1,(t-s.from)/s.duration*1.08),o;for(let{path:d,length:p}of this.paths)d.setAttribute("visibility",r>.001?"visible":"hidden"),d.setAttribute("stroke-dashoffset",Math.max(0,p-r)),r>0&&(o={path:d,distance:Math.min(p,r)}),r-=p;if(!o)return;let a=o.path.getPointAtLength(o.distance),{x:l,top:c,width:h,height:f}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:l+a.x*h,y:c+a.y*f};let u=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));u>this.scrollTop&&(this.scrollTop=u,this.viewport.scrollTop=u),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}};function I2(n){try{let t=n?.renderer.getContext(),e=t?.getExtension("WEBGL_debug_renderer_info");return t?.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)||"unavailable"}catch{return"unavailable"}}function D2(){return{since:performance.now(),captured:0,busy:0,polled:0,frames:0,stale:0,hands:0,handFrames:0,ms:0,latency:0,poses:new Map,events:new Set}}function F2(n,t){let e,i,s,r;new URLSearchParams(location.search).get("debug")==="1"&&(e=document.createElement("div"),e.id="gesture-debug",e.textContent=`Camera off \xB7 secure ${window.isSecureContext} \xB7 getUserMedia ${!!navigator.mediaDevices?.getUserMedia}
${navigator.userAgent}`,n.append(e));function o(a){let{scene:l,mode:c}=t(),{video:h,backend:f,pending:u,recovery:d}=r,p=s,v=Math.max(.001,(performance.now()-p.since)/1e3),g=E=>+(E/v).toFixed(1),[m,x]=[...p.poses].sort((E,y)=>y[1].count-E[1].count)[0]||["\u2013",{count:0,score:0}],_={state:a,backend:f,recovery:d,pending:u,mode:c,scene:l?.state||"unavailable",weights:l?.weights.toArray().map(E=>+E.toFixed(2)),captureFps:g(p.captured),fps:g(p.frames),busy:p.busy,polled:p.polled,stale:p.stale,inferMs:Math.round(p.ms/(p.frames||1)),latencyMs:Math.round(p.latency/(p.frames||1)),hands:p.hands,handFrames:p.handFrames,frames:p.frames,top:m,topCount:x.count,score:+(x.score/(x.count||1)).toFixed(2),events:[...p.events]},M=window.everlightGestureStats;M.last=_;let A=M.environment;A.renderer==="unavailable"&&(A.renderer=I2(l));let T=[`${a} \xB7 ${f} \xB7 SIMD ${A.simd}${d?" \xB7 retry "+d:""}`,`video ${h.videoWidth}\xD7${h.videoHeight} t=${h.currentTime.toFixed(1)} ready=${h.readyState} ${h.paused?"paused":""}`,`capture ${_.captureFps} fps (poll ${_.polled}, busy ${_.busy}) \xB7 infer ${_.fps} fps ${u?"pending":""}`,`infer ${_.inferMs} ms \xB7 latency ${_.latencyMs} ms \xB7 stale ${_.stale}`,`hands ${p.hands} \xB7 seen ${p.handFrames}/${p.frames} \xB7 ${m} \xD7${_.topCount} score ${_.score}`,`events [${_.events.join(" ")}] \xB7 ${c} \xB7 scene ${_.scene} [${_.weights||""}]`,`WebGL ${A.renderer}`,`UA ${A.userAgent}`];e&&(e.textContent=T.join(`
`)),window.everlightLog?.("gestures: "+T.join(" | ")),s=D2()}return{start(a,l){!e&&!window.everlightLog||(r=a,s=D2(),window.everlightGestureStats={environment:{simd:l,renderer:I2(t().scene),userAgent:navigator.userAgent}},a.onCapture=(c,h)=>{s.captured++,c&&s.busy++,h||s.polled++},a.onStats=({hands:c,ms:h,latency:f,stale:u})=>{s.frames++,s.ms+=h,s.latency+=f,u&&s.stale++,s.hands=c.length,c.length&&s.handFrames++;let d=c.length===1&&bp(c[0]),p=d?.pose??(c.length===2?"two-hands":c.length?"none":"no-hand"),v=s.poses.get(p)||{count:0,score:0};v.count++,v.score+=d?.score??0,s.poses.set(p,v)},o("starting"),i=setInterval(()=>o(n.dataset.camera),1e3))},event(a){s?.events.add(a)},stop(a){clearInterval(i),r&&o(a),r=s=void 0}}}var Ba={title:{zh:"\u624B\u52BF\u8BF4\u660E",en:"Gesture guide"},buttonLabel:{zh:"\u624B\u52BF\u8BF4\u660E",en:"Gesture guide"},closeLabel:{zh:"\u5173\u95ED",en:"Close"},hint:{en:"Turn on the camera with the hand button below the tree. Hold each pose still for about 0.3 seconds.",zh:"\u70B9\u6811\u4E0B\u7684\u624B\u5F62\u6309\u94AE\u5F00\u542F\u6444\u50CF\u5934\u3002\u6446\u597D\u624B\u52BF\uFF0C\u505C\u7559\u7EA6 0.3 \u79D2\u3002"},gestures:[{id:1,frames:["gesture-1-a.svg","gesture-1-b.svg"],title:{zh:"\u70B8\u5F00",en:"Burst"},desc:{zh:"\u5F20\u5F00\u624B\u638C\uFF0C\u5723\u8BDE\u6811\u6563\u5F00\u3002\u9009\u4E2D\u7167\u7247\u65F6\uFF0C\u5F20\u638C\u6253\u5F00\u7167\u7247\u3002",en:"Hold an open palm to scatter the tree or open a highlighted photo."}},{id:2,frames:["gesture-2-a.svg","gesture-2-b.svg"],title:{zh:"\u5408\u62E2\u6210\u6811",en:"Gather"},desc:{zh:"\u63E1\u62F3\u805A\u62E2\u6210\u6811\u3002\u67E5\u770B\u5927\u56FE\u65F6\uFF0C\u53EA\u6709\u63E1\u62F3\u751F\u6548\uFF0C\u7528\u6765\u5173\u95ED\u7167\u7247\u3002",en:"Make a fist to gather the tree. In an open photo, only a fist works and closes it."}},{id:3,frames:["gesture-3-a.svg","gesture-3-b.svg"],title:{zh:"\u7231\u5FC3",en:"Heart"},desc:{zh:"\u4F38\u51FA\u98DF\u6307\u548C\u4E2D\u6307\uFF0C\u6BD4 V \u53D8\u6210\u7231\u5FC3\u3002",en:"Hold up two fingers in a V to form a heart."}},{id:4,frames:["gesture-4-a.svg","gesture-4-b.svg"],title:{zh:"\u9009\u4E2D\u7167\u7247",en:"Pick a photo"},desc:{zh:"\u6563\u5F00\u540E\u5982\u6709\u7167\u7247\uFF0C\u4F38\u51FA\u98DF\u6307\u6307\u5411\u4E00\u5F20\uFF0C\u505C\u5230\u9AD8\u4EAE\u540E\u5F20\u638C\u3002",en:"After a burst, point at a photo with one index finger until it lights up, then open your palm."}},{id:5,frames:["gesture-5-a.svg","gesture-5-b.svg"],title:{zh:"\u65CB\u8F6C",en:"Rotate"},desc:{zh:"\u5355\u624B\u79FB\u52A8\u53EF\u65CB\u8F6C\u548C\u4FEF\u4EF0\u3002\u6563\u5F00\u540E\u5DE6\u53F3\u79FB\u52A8\u8F6C\u52A8\u76F8\u518C\uFF0C\u4F38\u98DF\u6307\u65F6\u53EA\u9009\u7167\u7247\u3002",en:"Move one hand to turn or tilt. After a burst, move sideways to spin the carousel. Pointing selects instead."}},{id:6,frames:["gesture-6-a.svg","gesture-6-b.svg"],title:{zh:"\u653E\u5927\u3001\u7F29\u5C0F",en:"Zoom"},desc:{zh:"\u53CC\u624B\u62C9\u5F00\u653E\u5927\uFF0C\u9760\u62E2\u7F29\u5C0F\u3002",en:"Move both hands apart to enlarge, together to shrink."}}],unavailable:{en:"Camera unavailable here. Open the link in Safari or Chrome, or use touch controls.",zh:"\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4F7F\u7528\u6444\u50CF\u5934\uFF0C\u8BF7\u7528 Safari \u6216 Chrome \u6253\u5F00\u94FE\u63A5\uFF0C\u4E5F\u53EF\u7EE7\u7EED\u89E6\u6478\u64CD\u4F5C\u3002"},file:{en:"For camera gestures, open the extracted gift with Everlight.app or Everlight.exe.",zh:"\u8981\u4F7F\u7528\u6444\u50CF\u5934\u624B\u52BF\uFF0C\u8BF7\u5148\u5B8C\u6574\u89E3\u538B\uFF0C\u518D\u6253\u5F00 Everlight.app \u6216 Everlight.exe\u3002"}};var ZT={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',mute:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12 0 5 6m0-6-5 6"/>'};function Gn(n){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ZT[n]}</svg>`}var U2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var N2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var k2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var B2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var O2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var z2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var G2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var V2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var H2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var W2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var X2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var q2=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" fill="none" stroke-linecap="round" stroke-linejoin="round">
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
`;var lE=[[U2,N2],[k2,B2],[O2,z2],[G2,V2],[H2,W2],[X2,q2]];function Y2(n,t,e){let i=n.querySelector("#gesture-help"),s=document.createElement("dialog");s.id="gesture-guide",s.setAttribute("aria-labelledby","guide-title"),n.append(s);let r;function o(l){r=l,i.title=Ba.buttonLabel[l],i.setAttribute("aria-label",i.title),s.open&&a(l)}function a(l){s.lang=l==="zh"?"zh-CN":"en",s.innerHTML=`
      <div class="guide-inner">
        <header>
          <h2 id="guide-title">${Ba.title[l]}</h2>
          <button type="button" id="guide-language">${l==="zh"?"English":"\u4E2D\u6587"}</button>
          <button type="button" autofocus id="guide-close" aria-label="${Ba.closeLabel[l]}">${Gn("close")}</button>
        </header>
        <div class="guide-body" tabindex="0">
          <p>${Ba[t][l]}</p>
          <ul>${Ba.gestures.map(({title:c,desc:h},f)=>`<li>
            <div aria-hidden="true" class="guide-frames">${lE[f].join("")}</div>
            <div><strong>${c[l]}</strong><p>${h[l]}</p></div>
          </li>`).join("")}</ul>
        </div>
      </div>`,s.querySelector("#guide-language").onclick=()=>{a(l==="zh"?"en":"zh"),s.querySelector("#guide-language").focus()},s.querySelector("#guide-close").onclick=()=>s.close()}return i.addEventListener("click",()=>{e(),a(r),s.showModal()}),s.addEventListener("click",l=>{l.target===s&&s.close()}),s.addEventListener("close",()=>{s.replaceChildren(),i.focus({preventScroll:!0})}),{dialog:s,translate:o}}function $2(){return navigator.userAgentData?.mobile===!0||/Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1}var Z2=780,cE=2200,j2={star:["Star","\u7ECF\u5178\u661F\u661F","sparkle"],heart:["Heart topper","\u7231\u5FC3\u6811\u9876","heart"],snowflake:["Snowflake","\u96EA\u82B1","snow"],custom:["My shape","\u81EA\u5B9A\u4E49\u5F62\u72B6","image"]};function S0(n){return n.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function Vn(n,t,e=n){return`<button class="round-action" type="button" id="${n}" data-label="${e}">${Gn(t)}</button>`}function hE(n,t=!1){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${Gn("sparkle")}<span>Everlight</span>
        <button type="button" id="gesture-help" aria-haspopup="dialog" aria-controls="gesture-guide">${Gn("hand")}</button>
      </div>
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
          ${Vn("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          ${n?`<div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Gn("sparkle")}
              <select id="gift-palette" data-label="color">${S0([...Object.keys(go),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Gn("moon")}
              <select id="gift-background" data-label="background">${S0([...Object.keys(xo),"custom"])}</select>
            </label>
            <label data-label="music">${Gn("volume")}
              <select id="gift-track" data-label="music">${S0([...Object.keys(Va),"custom"])}</select>
            </label>
            <label data-label="ink">${Gn("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Mr).map(e=>`<option value="${e}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${Gn("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(j2).map(e=>`<option value="${e}"></option>`).join("")}</select>
            </label>
          </div>`:""}
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${n?Vn("dock-toggle","sliders","settings"):""}
            ${t?Vn("motion-toggle","pause","motionPause"):""}
            ${Vn("play-audio","play","play")}
            ${Vn("gesture-toggle","hand","camera")}
            ${Vn("meteor-toggle","meteor","meteor")}
            ${Vn("letter-toggle","email","edition")}
            ${Vn("shape-heart","heart","heart")}
            ${Vn("shape-burst","burst","burst")}
            ${Vn("view-reset","refresh","reset")}
            ${Vn("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${Gn("sparkle")}</div>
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
        ${Vn("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${Vn("memory-next","right","next")}
        ${Vn("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function Q2(n,t,e,i={}){let s=$2(),r=!!i.creator&&!s;n.classList.add("everlight"),n.dataset.device=s&&!r?"phone":"desktop",s&&(n.dataset.card="hidden"),n.dataset.view=r?"studio":"gift",n.dataset.phase=r?"complete":"credit",n.innerHTML=hE(r,s&&!r);let o=F=>n.querySelector(`#${F}`),a=o("gift-stage"),l=matchMedia("(hover: hover)"),c=n.querySelector(".gift-backdrop"),h=new Vd(o("gift-letter")),f=new URLSearchParams(location.search).get("gifts")==="amethyst"?"amethystNebula":void 0,u=o("memory-dialog"),d=o("gesture-dialog");e.offline&&location.protocol==="file:"&&(d.querySelector('[data-text="cameraFile"]').hidden=!1,d.querySelector('[data-text="cameraNote"]').hidden=!0,d.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0);let p=s&&!r,v=p&&window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&location.protocol!=="file:",g=p&&/MicroMessenger/i.test(navigator.userAgent),m=location.protocol==="file:"?"file":p&&!v?"unavailable":"hint",x=Y2(n,m,()=>ct.lose());g&&_();function _(F=!1){let $="everlight-wechat-stay";try{if(!F&&sessionStorage.getItem($))return}catch{}let _t=/iPhone|iPad|iPod/i.test(navigator.userAgent),w=document.createElement("div");w.className="wechat-guide",w.setAttribute("role","dialog"),w.setAttribute("aria-modal","true"),w.innerHTML=`<svg class="wechat-arrow" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M18 108C40 70 66 44 104 18" /><path d="M76 14l30 3-6 29" /></svg>
      <p data-text="${_t?"wechatIos":"wechatAndroid"}"></p>
      <button type="button" data-text="wechatStay"></button>`,F&&w.querySelectorAll("[data-text]").forEach(k=>{k.textContent=Lt(k.dataset.text)}),n.append(w),w.querySelector("button").addEventListener("click",()=>{try{sessionStorage.setItem($,"1")}catch{}w.remove()})}let M=o("gift-orbs"),A=o("gift-audio"),T=o("dock-settings"),E=o("swipe-hint"),y=matchMedia("(prefers-reduced-motion: reduce)").matches,S=o("meteor-toggle"),U=n.querySelector(".shooting-star"),R=!y,N,O,I=vo(t),B={...i.custom},G=i.medians,D,Z,Q,at,nt="tree",st=[],Gt=new Map,te=-1,re=null,J=0,dt=0,ft=0,Wt,Ut=0,Lt=F=>F==="topper"?I.language==="zh"?"\u6811\u9876\u88C5\u9970":"Tree topper":Ha(I.language,F),he=()=>n.dataset.view!=="studio"&&!f&&I.palette==="rose"&&I.background==="night"&&I.topper==="star"&&I.colors.every((F,$)=>F.toLowerCase()===go.rose[$]);function Jt(){Ut=performance.now()+cE,n.dataset.chrome="shown"}function tt(F){let $=he();n.toggleAttribute("data-front-design",$),D&&D.setFrontDesign($);let _t=document.activeElement,k=!$||s||nt!=="tree"||at!=="complete"||F<Ut||T&&!T.hidden||u.open||d.open||x.dialog.open||Z||n.dataset.card==="shown"||n.contains(_t)&&_t.matches(":focus-visible")||l.matches&&n.querySelector(".gift-header-actions button:hover, .gift-dock button:hover")?"shown":"idle";n.dataset.chrome!==k&&(n.dataset.chrome=k)}for(let F of["pointermove","pointerdown","keydown","focusin"])n.addEventListener(F,Jt,{capture:!0,passive:!0});function rt(F,$){let _t=Lt($);F.dataset.label=$,F.setAttribute("aria-label",_t),F.closest(".dock-actions")?F.dataset.tooltip=_t:F.tagName!=="LABEL"&&(F.title=_t)}function et(){clearTimeout(N),O?.cancel()}function gt(){et(),S.setAttribute("aria-pressed",String(R)),!(!R||document.hidden)&&(N=setTimeout(()=>{gt();let F=14+Math.random()*42,$=Math.random()<.5?F:180-F,_t=22+Math.random()*20,w=Math.cos($*Math.PI/180)*_t,k=Math.sin($*Math.PI/180)*_t,X=$+180;U.style.left=`${8+Math.random()*84}%`,U.style.top=`${4+Math.random()*42}%`,U.style.width=`${70+Math.random()*150}px`,O=U.animate([{transform:`translate3d(0, 0, 0) rotate(${X}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${w}vw, ${k}vw, 0) rotate(${X}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}S.addEventListener("click",()=>{R=!R,gt()}),document.addEventListener("visibilitychange",gt),window.addEventListener("pagehide",et),window.addEventListener("pageshow",gt),gt();function L(){document.documentElement.lang=I.language==="zh"?"zh-CN":"en",n.querySelectorAll("[data-text]").forEach($=>{$.textContent=Lt($.dataset.text)}),n.querySelectorAll("[data-label]").forEach($=>rt($,$.dataset.label));for(let $ of M.children)$.setAttribute("aria-label",ho(Number($.dataset.index)));let F={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};if(r){for(let $ of o("gift-ink").options)F[$.value]&&($.textContent=Lt(F[$.value]));for(let $ of o("gift-topper").options)$.textContent=j2[$.value][I.language==="zh"?1:0]}s&&(o("credit-open").textContent=Lt("tapGift")),wt(),x.translate(I.language),r||(document.title=I.language==="zh"?"Everlight \xB7 \u5723\u8BDE\u6765\u4FE1":"Everlight \xB7 A Christmas letter")}let Dt;function xt(){h.update(P0(I),G),at==="awaiting-letter"?h.start():Q===void 0&&h.finish()}async function Vt(F){let $=++J,_t=await(F==="custom"?B.background:e.url(xo[F]));$===J&&(n.dataset.background=F,_t&&c.style.setProperty("--scenery",`url("${_t}")`),D?.setBackground(F))}async function ut(F,$=!1){let _t=++ft,w=await(F==="custom"?B.music:e.url(Va[F]));if(!(_t!==ft||!w)){if(A.getAttribute("src")!==w&&(A.src=w),!$)return!1;try{return await A.play(),!0}catch(k){return k.name!=="NotAllowedError"&&Y("muteError"),!1}}}let C;async function b(){cancelAnimationFrame(C),A.volume=0;let F=await ut(I.track,!0),$=performance.now(),_t=w=>{A.volume=Math.max(0,Math.min(1,(w-$)/2e3)),A.volume<1&&(C=requestAnimationFrame(_t))};return F?C=requestAnimationFrame(_t):A.volume=1,F}let V=!1,q;async function K(){if(q?.(),he()){Tn();let $=new AbortController;if(q=()=>$.abort(),await b()||$.signal.aborted)return;let _t=w=>{w.target.closest?.("#play-audio, #gesture-help, #gesture-guide")||["Tab","Shift","Control","Alt","Meta"].includes(w.key)||($.abort(),b())};for(let w of["pointerdown","keydown"])window.addEventListener(w,_t,{capture:!0,signal:$.signal});return}if(await b()||y){if(r&&n.dataset.view!=="preview")return;Tn();return}if(r&&n.dataset.view!=="preview")return;Tn(),V=!0,n.dataset.gate="waiting",o("credit-open").hidden=!1;let F=$=>{$.type==="keydown"&&["Shift","Control","Alt","Meta"].includes($.key)||(q(),b(),Tn())};q=()=>{window.removeEventListener("pointerdown",F,!0),window.removeEventListener("keydown",F,!0),V=!1,delete n.dataset.gate,o("credit-open").hidden=!0},window.addEventListener("pointerdown",F,!0),window.addEventListener("keydown",F,!0)}function Y(F){let $=o("input-status");$.textContent=F?Lt(F):"",$.hidden=!F}function wt(){let F=o("play-audio"),$=A.paused?"play":"pause";F.innerHTML=Gn(s&&!r?A.paused?"mute":"volume":$),F.toggleAttribute("data-playing",!A.paused),rt(F,$)}function pt(){n.style.setProperty("--ink",I.ink),r&&(o("gift-ink").value=Object.keys(Mr).find(F=>Mr[F]===I.ink)??"custom",o("gift-ink-color").value=I.ink)}function Pt(){if(pt(),!!r){o("gift-palette").value=I.palette,o("gift-low").value=I.colors[0],o("gift-high").value=I.colors[1],o("gift-colors").hidden=I.palette!=="custom";for(let[F,$,_t]of[["gift-background","background",I.background],["gift-track","music",I.track],["gift-topper","shape",I.topper]]){let w=o(F);w.querySelector('option[value="custom"]').hidden=$==="shape"?!I.shape.length&&!B.shape?.length:!B[$],w.value=_t}}}let Xt=I.shape,it=()=>B.shape?.length?B.shape:Xt;function lt(F){I=vo({...I,...F,shape:it()}),Pt(),qt(),i.onSettings?.(I)}let Tt;function Rt(){y||Q!==void 0||at==="awaiting-letter"||(Dt=void 0,h.start(),Q=performance.now()-yc-Z2,oe("writing"))}function yt(F){let $=nt==="cloud"&&F==="tree";nt=F,clearTimeout(Tt),delete n.dataset.rewrite,$&&!y&&Q===void 0&&at!=="awaiting-letter"&&(n.dataset.rewrite="pending",Tt=setTimeout(()=>{delete n.dataset.rewrite,nt==="tree"&&Rt()},950)),n.dataset.shape=F,D?.setState(F),M.inert=F==="tree",o("shape-heart").setAttribute("aria-pressed",String(F==="heart")),o("shape-burst").setAttribute("aria-pressed",String(F==="cloud"));let _t=F==="cloud"?"gather":"burst";rt(o("shape-burst"),_t),qt(),Kt(null)}function Kt(F){re!==F&&(re?.classList.remove("targeted"),re=F,re?.classList.add("targeted"))}let z=F2(n,()=>({scene:D,mode:x.dialog.open?"guide":u.open?"photo":Z?nt==="cloud"?"carousel":"gestures":"manual"})),mt=new gl(F=>{Kt(F),F&&z.event("point:highlight")}),ct=new uh({onPose(F){if(x.dialog.open||d.open)return;if(u.open){F==="fist"&&(u.close(),z.event("fist:close"));return}if(F==="palm"&&nt==="cloud"&&re){yr(Number(re.dataset.index)),z.event("palm:photo");return}let $={palm:"cloud",fist:"tree",peace:"heart"}[F];$&&(Oi($),z.event(F+":"+$))},onOrbit(F,$){D&&(D.orbitBy(F,$),z.event(nt==="cloud"?"spin":"orbit"))},onScale(F){D&&(D.scaleBy(F),z.event(F>1?"enlarge":"shrink"))},onLost(){mt.reset(),Kt(null)}});function St(F){if(window.everlightLog?.(`camera state ${F}`),F==="ready"){n.dataset.camera="ready",o("gesture-status").textContent=Lt(p?"posesShort":"ready");return}ot(F),o("gesture-preview").hidden=!1;let $=p&&F!=="cameraDenied"?"cameraPhoneError":F;o("gesture-status").textContent=Lt($),n.dataset.camera="error",g&&_(!0)}function ot(F="off"){Z?.stop(),Z=void 0,z.stop(typeof F=="string"?F:"off"),n.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,ct.lose(),p&&D?.setLowPower(!1)}function j(){ot(),Y(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=Lt("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),n.dataset.camera="starting";let F=E0();Z=new hh(o("gesture-video"),()=>C0(e,F),St,($,_t)=>{!x.dialog.open&&!d.open&&ct.receive($,_t,nt==="cloud",u.open)},p||!F),Z.onPause=()=>ct.lose(),Z.onReset=()=>{ct.lose(),n.dataset.camera="recovering",o("gesture-status").textContent=Lt("starting")},z.start(Z,F),p&&D?.setLowPower(!0),Z.start()}function Ct(F,$){if(!Z||!D)return;let _t=ct.frame(F,$),w=o("gesture-cursor");if(w.hidden=!_t||nt!=="cloud"||u.open,w.hidden){mt.reset();return}let k=_t.x*D.width,X=_t.y*D.height;w.style.transform=`translate(${k}px, ${X}px)`;let H=D.findOrb(k,X);mt.update(H??null,F)}function qt(){E.hidden=n.dataset.device!=="phone"||nt!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(at);let F=n.dataset.card==="shown"?"swipeDown":"swipeUp";E.dataset.text!==F&&(E.dataset.text=F,E.textContent=Lt(F)),E.setAttribute("aria-expanded",String(n.dataset.card==="shown"));let $=o("letter-toggle");$.hidden=!he(),$.setAttribute("aria-controls","gift-letter"),$.setAttribute("aria-expanded",String(n.dataset.card==="shown"))}function ue(F){n.dataset.card=F?"shown":"hidden",F&&at==="awaiting-letter"&&(Q=performance.now()-yc,oe("letter-in")),qt()}function oe(F){at!==F&&(at=F,n.dataset.phase=F,F==="complete"&&p&&!v&&Y("cameraTouchOnly"),o("show-credit").hidden=F!=="credit"&&F!=="dissolve",o("skip-show").hidden=F==="complete"||F==="awaiting-letter",he()&&["letter-in","writing","complete"].includes(F)&&(F!=="complete"?ue(!0):s||ue(!1)),qt(),F==="complete"&&(Dt=void 0,h.finish(),o("letter-scroll").scrollTop=0))}function Tn(){if(Y(),T&&!T.hidden&&o("dock-toggle").click(),he()&&ue(!1),yt("tree"),D?.resetView(),y){En();return}Q=performance.now(),D?.replay(Q),Dt=void 0,h.start(),oe("credit")}function En(){Q=void 0,D?.skip(),oe("complete"),he()&&(Ut=0)}function Oa(F){let $=Math.min(.05,(F-(Wt??F))/1e3);if(Wt=F,V&&Q!==void 0&&(Q=F,D&&(D.showStart=F)),Q!==void 0&&!document.hidden){let _t=F-Q;if(_t<vc-200)oe("credit");else if(_t<vc+100)oe("dissolve");else if(_t<yc)oe("climb");else if(s&&!he()&&n.dataset.card==="hidden"&&!["letter-in","writing"].includes(at))Q=void 0,oe("awaiting-letter");else if(_t<yc+Z2)oe("letter-in");else{oe("writing"),Dt??=F;let w=F-Dt;h.setElapsed(w),w>=(h.total??2e3)&&En()}}tt(F),Ct(F,$),requestAnimationFrame(Oa)}function Oi(F){(Q!==void 0||at==="awaiting-letter")&&En(),yt(F)}let ho=F=>`${Lt("photo")} ${F+1}`;function vr(F){let $=o("memory-caption"),_t=Wa(F||"");if(!_t){$.hidden=!0,$.replaceChildren(),$.removeAttribute("aria-label");return}$.hidden=!1,$.setAttribute("aria-label",_t);let w=Math.max(180,Math.min(window.innerWidth*.72,760)-48);P2($,_t,w)}function yr(F){if(!st[F])return;te=F;let $=st[F],_t=o("memory-image");if(_t.decoding="async",_t.src=$.url,_t.alt=$.caption||ho(F),o("memory-counter").value=`${F+1} / ${st.length}`,o("memory-previous").hidden=o("memory-next").hidden=st.length<2,vr($.caption),u.open)return;let w=()=>{te===F&&!u.open&&!x.dialog.open&&u.showModal()};Promise.race([_t.decode(),new Promise(k=>setTimeout(k,180))]).then(w,w)}async function fs(F,$){try{let _t=new Image;_t.decoding="async",_t.src=F,await _t.decode();let w=Math.min(_t.naturalWidth,_t.naturalHeight);$.getContext("2d").drawImage(_t,(_t.naturalWidth-w)/2,(_t.naturalHeight-w)/2,w,w,0,0,$.width,$.height),Gt.set(F,_t)}catch{}}async function uo(F){let $=++dt,_t=(await Promise.all(F.map(async(k,X)=>{if(typeof k=="object"&&k){let W=k.url;return W?{url:W,caption:Wa(k.caption||"")}:null}let H=await e.url(k);return H?{url:H,caption:Wa(I.captions?.[X]||"")}:null}))).filter(Boolean);if($!==dt)return;st=_t;for(let k of Gt.keys())st.some(X=>X.url===k)||Gt.delete(k);let w=st.map((k,X)=>{let H=document.createElement("button");H.type="button",H.className="memory-orb",H.dataset.index=X,H.setAttribute("aria-label",k.caption?`${ho(X)}: ${k.caption}`:ho(X));let W=document.createElement("canvas");return W.width=W.height=192,H.append(W),fs(k.url,W),H.addEventListener("click",()=>yr(X)),H});M.replaceChildren(...w),D?.setOrbs(w),u.open&&st[te]&&vr(st[te].caption)}function Mc(F,$,_t={}){let w=I,k=B;B={...B,..._t},I=vo(F),I.shape.length&&(Xt=I.shape),w.language!==I.language&&L(),(w.topper!==I.topper||I.topper==="custom"&&k.shape!==B.shape)&&D?.setTopper(I.topper,it()),D?.setColors(I.colors),Pt(),qt(),xt(),(w.background!==I.background||k.background!==B.background)&&Vt(I.background),(w.track!==I.track||k.music!==B.music)&&A.hasAttribute("src")&&ut(I.track,!A.paused),$&&uo($)}if(r){o("gift-palette").addEventListener("change",F=>{let $=F.target.value,_t=go[$]??I.colors;lt({palette:$,colors:_t}),D?.setColors(_t)});for(let F of["gift-low","gift-high"])o(F).addEventListener("input",()=>{let $=[o("gift-low").value,o("gift-high").value];lt({colors:$,palette:"custom"}),D?.setColors($)});o("gift-ink").addEventListener("change",F=>{Mr[F.target.value]?lt({ink:Mr[F.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",F=>lt({ink:F.target.value})),o("gift-background").addEventListener("change",F=>{lt({background:F.target.value}),Vt(I.background)}),o("gift-track").addEventListener("change",F=>{lt({track:F.target.value}),ut(I.track,!A.paused)}),o("gift-topper").addEventListener("change",F=>{lt({topper:F.target.value}),D?.setTopper(I.topper,it())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{T.hidden=!T.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!T.hidden))})}o("play-audio").addEventListener("click",()=>{Y(),A.paused?ut(I.track,!0):A.pause()}),A.addEventListener("play",wt),A.addEventListener("pause",wt),A.addEventListener("error",()=>Y("muteError")),o("skip-show").addEventListener("click",En),o("motion-toggle")?.addEventListener("click",()=>{let F=!D?.paused;D&&(D.paused=F);let $=o("motion-toggle");$.innerHTML=Gn(F?"play":"pause"),$.setAttribute("aria-pressed",String(F)),rt($,F?"motionPlay":"motionPause")}),o("letter-toggle").addEventListener("click",()=>ue(n.dataset.card!=="shown")),n.addEventListener("keydown",F=>{F.key==="Escape"&&he()&&!u.open&&!d.open&&!x.dialog.open&&n.dataset.card==="shown"&&(ue(!1),o("letter-toggle").focus())}),o("replay-show").addEventListener("click",Tn),o("shape-heart").addEventListener("click",()=>Oi(nt==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>Oi(nt==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>D?.resetView()),o("gesture-toggle").addEventListener("click",()=>{Z?ot():s&&location.protocol!=="file:"?j():d.showModal()}),o("start-camera").addEventListener("click",()=>{d.close(),j()}),o("stop-camera").addEventListener("click",ot),n.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>d.close()),o("memory-close").addEventListener("click",()=>u.close()),o("memory-previous").addEventListener("click",()=>yr((te+st.length-1)%st.length)),o("memory-next").addEventListener("click",()=>yr((te+1)%st.length)),u.addEventListener("click",F=>{F.target===u&&u.close()}),u.addEventListener("keydown",F=>{F.key==="ArrowLeft"&&o("memory-previous").click(),F.key==="ArrowRight"&&o("memory-next").click()}),u.addEventListener("close",()=>Kt(null)),window.addEventListener("resize",()=>{u.open&&st[te]&&vr(st[te].caption)});let ps=o("gift-world"),Un=new Map,Os,bi,za=-1/0,Ga=()=>{let[F,$]=[...Un.values()];return Math.hypot(F.x-$.x,F.y-$.y)};ps.addEventListener("pointerdown",F=>{Z||F.button!==0||(ps.setPointerCapture(F.pointerId),Un.set(F.pointerId,{x:F.clientX,y:F.clientY,x0:F.clientX,y0:F.clientY,t0:F.timeStamp}),Os=Un.size===2?Ga():void 0)}),ps.addEventListener("pointermove",F=>{if(!D||Z)return;let $=Un.get(F.pointerId);if(!$){D.pointer=(F.offsetX/a.clientWidth-.5)*2;return}let[_t,w]=[F.clientX-$.x,F.clientY-$.y];if($.x=F.clientX,$.y=F.clientY,Un.size===2&&Os){let k=Ga();D.zoomBy(-Math.log(k/Os)/85e-5),Os=k}else Un.size===1&&(s?Math.abs($.x-$.x0)>Math.abs($.y-$.y0)&&D.orbitBy(_t/a.clientWidth,0):D.orbitBy(_t/a.clientWidth,w/a.clientHeight))});let Hd=F=>{let $=Un.get(F.pointerId);if(!$||(Un.delete(F.pointerId),Os=void 0,F.type!=="pointerup"||F.pointerType!=="touch"||Un.size))return;let _t=Math.hypot(F.clientX-$.x0,F.clientY-$.y0);F.timeStamp-$.t0<280&&_t<14&&(bi&&F.timeStamp-bi.t<340&&Math.hypot(F.clientX-bi.x,F.clientY-bi.y)<40?(bi=void 0,za=F.timeStamp,Oi(nt==="cloud"?"tree":"cloud")):bi={t:F.timeStamp,x:F.clientX,y:F.clientY})};for(let F of["pointerup","pointercancel","lostpointercapture"])ps.addEventListener(F,Hd);if(s){let F;E.addEventListener("click",()=>ue(n.dataset.card!=="shown")),n.addEventListener("touchstart",$=>{F=!x.dialog.open&&!$.target.closest("dialog, button, .wechat-guide")&&$.touches.length===1?{x:$.touches[0].clientX,y:$.touches[0].clientY,t:$.timeStamp}:void 0},{passive:!0}),n.addEventListener("touchend",$=>{let _t=$.changedTouches[0];if(x.dialog.open||!F||!_t||$.touches.length)return;let w=_t.clientX-F.x,k=_t.clientY-F.y,X=$.timeStamp-F.t>900;F=void 0,n.dataset.view!=="studio"&&(X||Math.abs(k)<56||Math.abs(k)<Math.abs(w)*1.6||["credit","dissolve","climb"].includes(at)||u.open||ue(k<0))},{passive:!0})}a.addEventListener("wheel",F=>{!D||F.ctrlKey||F.target.closest(".gift-dock")||(F.preventDefault(),D.zoomBy(F.deltaY*(F.deltaMode?18:1)))},{passive:!1}),a.addEventListener("dblclick",F=>{F.timeStamp-za<800||!Z&&!F.target.closest("button, .gift-dock")&&Oi(nt==="cloud"?"tree":"cloud")}),ps.addEventListener("contextmenu",F=>{Z||(F.preventDefault(),Oi(nt==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",ot);function bc(F){r&&(n.dataset.view=F?"preview":"studio",o("leave-preview").hidden=!F,qt(),F?K():(q?.(),En(),ot(),yt("tree"),A.pause()))}o("leave-preview")?.addEventListener("click",()=>bc(!1)),L(),Pt(),xt(),yt("tree"),Vt(I.background),uo(I.photos),r||K();let Wd=R0(e).then(()=>{xt(),u.open&&st[te]&&vr(st[te].caption)});return requestAnimationFrame(Oa),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{D=new zd(a,ps,{...i.performance,phone:s,materialPreset:f}),D.setTopper(I.topper,it()),D.setColors(I.colors,!0),D.setBackground(I.background),D.setState(nt),D.setOrbs([...M.children]),Q!==void 0&&D.replay(Q),i.profile&&i.profile(D)}catch(F){console.warn(F),o("stage-error").hidden=!1}})),{preview:bc,setData:Mc,setMedians(F){G=F,xt()},fontsReady:Wd,get data(){return I}}}function J2(){let n=new URLSearchParams(location.search);return n.get("profile")!=="1"&&!window.__everlightProfile?{}:{performance:{fixedCount:n.get("tier")==="1m"?1e6:window.__everlightProfile?.fixedCount,simulatedFrameCost:n.get("tier")==="lower"?21:window.__everlightProfile?.simulatedFrameCost},profile:t=>{window.__everlightScene=t}}}var ds=window.everlightGift;delete window.everlightGift;var K2=window.everlightStrokeMedians;delete window.everlightStrokeMedians;var t_=document.getElementById("app");if(ds?.card&&ds.folderPaths&&K2&&document.getElementById("gift-css").sheet&&Object.values(Xd).every(n=>ds.fonts?.[n])){let n=L0(ds.fonts,ds.folderPaths),t=vo(ds.card),e=ds.folderPaths["custom-background"]?n.url("custom-background"):void 0,i=ds.folderPaths["custom-music"]?n.url("custom-music"):void 0;Q2(t_,t,n,{custom:{background:e,music:i},medians:K2,autoplay:!0,hosted:!!ds.hosted,...J2()}),t_.setAttribute("data-gift-ready","");let r=[t.background==="custom"?e:n.url(xo[t.background]),...t.photos.map(o=>n.url(o))];for(let o of r)Promise.resolve(o).then(a=>{let l=new Image;l.onerror=()=>window.dispatchEvent(new Event("everlight:incomplete")),l.src=a});if(!ds.hosted&&location.protocol==="http:"&&location.hostname==="127.0.0.1"){let o=(f,u)=>{navigator.sendBeacon?.(f,u)||fetch(f,{method:"POST",body:u,cache:"no-store",keepalive:!0}).catch(()=>{})};window.everlightLog=f=>o("./_log",String(f).slice(0,2e3)),window.everlightLog(`opened ${navigator.userAgent}`),addEventListener("error",f=>window.everlightLog(`script error at line ${f.lineno}`)),addEventListener("unhandledrejection",()=>window.everlightLog("unhandled promise rejection"));let a,l=!1,c=()=>{l||o("./_alive",document.hidden?"hidden":"visible")},h=()=>{l=!1,clearInterval(a),c(),a=setInterval(c,5e3)};window.addEventListener("pageshow",h),window.addEventListener("pagehide",()=>{clearInterval(a),l=!0,o("./_alive","bye")}),document.addEventListener("visibilitychange",c),h()}}})();
