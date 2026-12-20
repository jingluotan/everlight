(()=>{var $v=Object.defineProperty;var lp=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Zv=(e,t)=>{for(var n in t)$v(e,n,{get:t[n],enumerable:!0})};function Qo(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=Nr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function qs(){throw Error("Invalid UTF8")}function fp(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}function Mm(e){if(t_)e=(Kv||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){let r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function bm(e){Nr.setTimeout((()=>{throw e}),0)}function mp(){var e=Nr.navigator;return e&&(e=e.userAgent)?e:""}function pl(e){return pl[" "](e),e}function n_(e){let t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);let i=new Uint8Array(n),s=0;return(function(r,o){function a(c){for(;l<r.length;){let h=r.charAt(l++),f=Ho[h];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}wm();let l=0;for(;;){let c=a(-1),h=a(0),f=a(64),u=a(64);if(u===64&&c===-1)break;o(c<<2|h>>4),f!=64&&(o(h<<4&240|f>>2),u!=64&&o(f<<6&192|u))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function wm(){if(!Ho){Ho={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=e.concat(t[n].split(""));Sm[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Ho[r]===void 0&&(Ho[r]=s)}}}}function r_(e){return s_[e]||""}function Am(e){if(!Tm)return n_(e);e=vp.test(e)?e.replace(vp,r_):e,e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Iu(e){return i_&&e!=null&&e instanceof Uint8Array}function tr(){return o_||=new Ci(null,Or)}function Pu(e){Em(Or);var t=e.g;return(t=t==null||Iu(t)?t:typeof t=="string"?Am(t):null)==null?t:e.g=t}function Em(e){if(e!==Or)throw Error("illegal external caller")}function Cm(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function lu(e){return Cm(e=Error(e),"warning"),e}function Br(e,t){if(e!=null){var n=a_??={},i=n[e]||0;i>=t||(n[e]=i+1,Cm(e=Error(),"incident"),bm(e))}}function Zr(){return typeof BigInt=="function"}function Ri(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}function na(e,t){Qr||At in e||Im(e,Rm),e[At]|=t}function Qe(e,t){Qr||At in e||Im(e,Rm),e[At]=t}function ia(e){return na(e,34),e}function Jo(e){return na(e,8192),e}function On(e,t){return t===void 0?e.h!==er&&!!(2&(0|e.v[At])):!!(2&t)&&e.h!==er}function Lu(e,t){if(e!=null){if(typeof e=="string")e=e?new Ci(e,Or):tr();else if(e.constructor!==Ci)if(Iu(e))e=e.length?new Ci(new Uint8Array(e),Or):tr();else{if(!t)throw Error();e=void 0}}return e}function Pm(e,t,n){let i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);let o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(let a in e)!isNaN(a)&&n(+a,e[a])}}function Jr(e){return 128&e?Lm:void 0}function ml(e){return e.Na=!0,e}function Nn(e){var t=e;if(Mp(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(f_(t)&&!Number.isSafeInteger(t))throw Error(String(t));return gl?BigInt(e):e=p_(e)?e?"1":"0":Mp(e)?e.trim()||"0":String(e)}function bp(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){let i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}function Sp(e){let t=e>>>0;Ie=t,He=(e-t)/4294967296>>>0}function Vr(e){if(e<0){Sp(-e);let[t,n]=Nu(Ie,He);Ie=t>>>0,He=n>>>0}else Sp(e)}function Du(e){let t=y_||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),He=0,Ie=t.getUint32(0,!0)}function uu(e,t){let n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:jo(e,t)}function M_(e,t){return Nn(Zr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):jo(e,t))}function Fu(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=uu(e,t))=="number"?n?-e:e:n?"-"+e:e}function Dm(e,t){return Zr()?Nn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Nn(Uu(e,t))}function jo(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Zr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+wp(n)+wp(e));return n}function wp(e){return e=String(e),"0000000".slice(e.length)+e}function Uu(e,t){if(2147483648&t)if(Zr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Nu(e,t);e="-"+jo(n,i)}else e=jo(e,t);return e}function vl(e){if(e.length<16)Vr(Number(e));else if(Zr())e=BigInt(e),Ie=Number(e&BigInt(4294967295))>>>0,He=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");He=Ie=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));He*=1e6,Ie=1e6*Ie+r,Ie>=4294967296&&(He+=Math.trunc(Ie/4294967296),He>>>=0,Ie>>>=0)}if(t){let[i,s]=Nu(Ie,He);Ie=i,He=s}}}function Nu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function ui(e){return Array.prototype.slice.call(e)}function Wo(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Ei(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Ko(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function Fm(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}function ra(e){switch(typeof e){case"bigint":return!0;case"number":return _l(e);case"string":return w_.test(e);default:return!1}}function jr(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return _l(e)?0|e:void 0}function Um(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return _l(e)?e>>>0:void 0}function Nm(e){let t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(vl(e),Uu(Ie,He))}function Ou(e){return e=Gr(e),nr(e)||(Vr(e),e=Fu(Ie,He)),e}function Om(e){var t=Gr(Number(e));return nr(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Nm(e))}function Bm(e){var t=Gr(Number(e));return nr(t)?Nn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Zr()?Nn(sa(64,BigInt(e))):Nn(Nm(e)))}function km(e){return nr(e)?e=Nn(Ou(e)):(e=Gr(e),nr(e)?e=String(e):(Vr(e),e=Uu(Ie,He)),e=Nn(e)),e}function T_(e){return e==null?e:typeof e=="bigint"?(hu(e)?e=Number(e):(e=sa(64,e),e=hu(e)?Number(e):String(e)),e):ra(e)?typeof e=="number"?Ou(e):Om(e):void 0}function al(e){let t=typeof e;return e==null?e:t==="bigint"?Nn(sa(64,e)):ra(e)?t==="string"?Bm(e):km(e):void 0}function zm(e){if(typeof e!="string")throw Error();return e}function oa(e){if(e!=null&&typeof e!="string")throw Error();return e}function ln(e){return e==null||typeof e=="string"?e:void 0}function Bu(e,t,n,i){return e!=null&&e[kr]===zr?e:Array.isArray(e)?((i=(n=0|e[At])|32&i|2&i)!==n&&Qe(e,i),new t(e)):(n?2&i?((e=t[_p])||(ia((e=new t).v),e=t[_p]=e),t=e):t=new t:t=void 0,t)}function A_(e,t,n){if(t)t:{if(!ra(t=e))throw lu("int64");switch(typeof t){case"string":t=Bm(t);break t;case"bigint":t=Nn(sa(64,t));break t;default:t=km(t)}}else t=al(e);return(e=t)==null?n?S_:void 0:e}function Tp(e){return e}function Kh(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}function I_(e,t,n,i,s,r){return e=Bu(e,i,n,r),s&&(e=zu(e)),e}function P_(e){return[e,this.get(e)]}function Ap(){return L_||=new qi(ia([]),void 0,void 0,void 0,E_)}function xl(e){return Un?e[Un]:void 0}function ll(e,t){for(let n in e)!isNaN(n)&&t(e,+n,e[n])}function F_(e,t){t<100||Br(h_,1)}function yl(e,t,n,i){let s=i!==void 0;i=!!i;var r,o=Un;!s&&Qr&&o&&(r=e[o])&&ll(r,F_),o=[];var a=e.length;let l;r=4294967295;let c=!1,h=!!(64&t),f=h?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-f+f)),t=void 0;for(var u=0;u<a;u++){let d=e[u];if(d!=null&&(d=n(d,i))!=null)if(h&&u>=r){let g=u-f;(t??={})[g]=d}else o[u]=d}if(l)for(let d in l){if((a=l[d])==null||(a=n(a,i))==null)continue;let g;u=+d,h&&!Number.isNaN(u)&&(g=u+f)<r?o[g]=a:(t??={})[d]=a}return t&&(c?o.push(t):o[r]=t),s&&Un&&(e=xl(e))&&e instanceof du&&(o[Un]=(function(d){let g=new du;return ll(d,((_,m,p)=>{g[m]=ui(p)})),g.da=d.da,g})(e)),o}function U_(e){return e[0]=ta(e[0]),e[1]=ta(e[1]),e}function ta(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return hu(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[At];return e.length===0&&1&t?void 0:yl(e,t,ta)}if(e!=null&&e[kr]===zr)return Vm(e);if(e instanceof Ci){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Tm){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),wm(),n=Sm[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof qi?e=e.size!==0?e.V(U_):void 0:void 0}return e}function Vm(e){return yl(e=e.v,0|e[At],ta)}function Zs(e,t){return Gm(e,t[0],t[1])}function Gm(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[At],pp&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(pp)throw Error("carr");Br(u_,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Qe(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;let l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Qe(e,64|s|i),e}function B_(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[At];return e.length===0&&1&n?void 0:Ep(e,n,t)}if(e!=null&&e[kr]===zr)return Cp(e);if(e instanceof qi){if(2&(t=e.J))return e;if(!e.size)return;if(n=ia(e.V()),e.K)for(e=0;e<n.length;e++){let i=n[e],s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[kr]===zr?Cp(s):Array.isArray(s)?Ep(s,0|s[At],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Ci?e:void 0}function Ep(e,t,n){return 2&t||(!n||4096&t||16&t?e=Kr(e,t,!1,n&&!(16&t)):(na(e,34),4&t&&Object.freeze(e))),e}function ku(e,t,n){return e=new e.constructor(t),n&&(e.h=er),e.m=er,e}function Cp(e){let t=e.v,n=0|t[At];return On(e,n)?e:Vu(e,t,n)?ku(e,t):Kr(t,n)}function Kr(e,t,n,i){return i??=!!(34&t),e=yl(e,t,B_,i),i=32,n&&(i|=2),Qe(e,t=16769217&t|i),e}function zu(e){let t=e.v,n=0|t[At];return On(e,n)?Vu(e,t,n)?ku(e,t,!0):new e.constructor(Kr(t,n,!1)):e}function to(e){if(e.h!==er)return!1;var t=e.v;return na(t=Kr(t,0|t[At]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function eo(e){if(!to(e)&&On(e,0|e.v[At]))throw Error()}function sr(e,t){t===void 0&&(t=0|e[At]),32&t&&!(4096&t)&&Qe(e,4096|t)}function Vu(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Qe(t,2|n),e.h=er,!0)}function Ee(e,t,n,i,s){if((t=Yi(e.v,t,n,s))!==null||i&&e.m!==er)return t}function Yi(e,t,n,i){if(t===-1)return null;let s=t+(n?0:-1),r=e.length-1,o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function _e(e,t,n,i){eo(e),$e(e=e.v,0|e[At],t,n,i)}function $e(e,t,n,i,s){let r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){let a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??=0|e[At])>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Ys(){return d_===void 0?2:4}function $s(e,t,n,i,s){let r=e.v,o=0|r[At];i=On(e,o)?1:i,s=!!s||i===3,i===2&&to(e)&&(r=e.v,o=0|r[At]);let a=(e=Gu(r,t))===ir?7:0|e[At],l=Hu(a,o);var c=!(4&l);if(c){4&l&&(e=ui(e),a=0,l=Js(l,o),o=$e(r,o,t,e));let h=0,f=0;for(;h<e.length;h++){let u=n(e[h]);u!=null&&(e[f++]=u)}f<h&&(e.length=f),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(Qe(e,l),2&l&&Object.freeze(e)),Hm(e,l,r,o,t,i,c,s)}function Hm(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Qs(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Qe(e,t),Object.freeze(e)):(r===2&&Qs(t)&&(e=ui(e),l=0,t=Js(t,i),i=$e(n,i,s,e)),Qs(t)||(a||(t|=16),t!==l&&Qe(e,t))),2&t||!(4096&t||16&t)||sr(n,i),e}function Gu(e,t,n){return e=Yi(e,t,n),Array.isArray(e)?e:ir}function Hu(e,t){return 2&t&&(e|=2),1|e}function Qs(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function Wm(e){return Lu(e,!0)}function Xm(e){e=ui(e);for(let t=0;t<e.length;t++){let n=e[t]=ui(e[t]);Array.isArray(n[1])&&(n[1]=ia(n[1]))}return Jo(e)}function vs(e,t,n,i){eo(e),$e(e=e.v,0|e[At],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function no(e,t,n){if(2&t)throw Error();let i=Jr(t),s=Gu(e,n,i),r=s===ir?7:0|s[At],o=Hu(r,t);return(2&o||Qs(o)||16&o)&&(o===r||Qs(o)||Qe(s,o),s=ui(s),r=0,o=Js(o,t),$e(e,t,n,s,i)),o&=-13,o!==r&&Qe(s,o),s}function tu(e,t){var n=Og;return Xu(Wu(e=e.v),e,void 0,n)===t?t:-1}function Wu(e){if(Qr)return e[zo]??(e[zo]=new Map);if(zo in e)return e[zo];let t=new Map;return Object.defineProperty(e,zo,{value:t}),t}function qm(e,t,n,i,s){let r=Wu(e),o=Xu(r,e,t,n,s);return o!==i&&(o&&(t=$e(e,t,o,void 0,s)),r.set(n,i)),t}function Xu(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){let a=i[o];Yi(t,a,s)!=null&&(r!==0&&(n=$e(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function qu(e,t,n){let i=0|e[At],s=Jr(i),r=Yi(e,n,s),o;if(r!=null&&r[kr]===zr){if(!On(r))return to(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){let a=0|o[At];2&a&&(o=Kr(o,a))}return o=Zs(o,t),o!==r&&$e(e,i,n,o,s),o}function Ym(e,t,n,i,s){let r=!1;if((i=Yi(e,i,s,(o=>{let a=Bu(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!On(i)&&sr(e,t),i}function oe(e,t,n,i){let s=e.v,r=0|s[At];if((t=Ym(s,r,t,n,i))==null)return t;if(r=0|s[At],!On(e,r)){let o=zu(t);o!==t&&(to(e)&&(s=e.v,r=0|s[At]),r=$e(s,r,n,t=o,i),sr(s,r))}return t}function $m(e,t,n,i,s,r,o,a){var l=On(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&to(e)&&(n=0|(t=e.v)[At]);var c=(e=Gu(t,s))===ir?7:0|e[At],h=Hu(c,n);if(a=!(4&h)){var f=e,u=n;let d=!!(2&h);d&&(u|=2);let g=!d,_=!0,m=0,p=0;for(;m<f.length;m++){let y=Bu(f[m],i,!1,u);if(y instanceof i){if(!d){let T=On(y);g&&=!T,_&&=T}f[p++]=y}}p<m&&(f.length=p),h|=4,h=_?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(Qe(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Qs(h)&&(e=ui(e),h=Js(h,n),n=$e(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(f=i[c])!==(h=zu(f))&&(i[c]=h);l|=8,Qe(e,h=l=i.length?4096|l:-4097&l)}return Hm(e,h,t,n,s,r,a,o)}function $i(e,t,n){let i=e.v;return $m(e,i,0|i[At],t,n,Ys(),!1,!0)}function Zm(e){return e==null&&(e=void 0),e}function Ft(e,t,n,i,s){return _e(e,n,i=Zm(i),s),i&&!On(i)&&sr(e.v),e}function Yo(e,t,n,i){t:{var s=i=Zm(i);eo(e);let r=e.v,o=0|r[At];if(s==null){let a=Wu(r);if(Xu(a,r,o,n)!==t)break t;a.set(n,0)}else o=qm(r,o,n,t);$e(r,o,t,s)}i&&!On(i)&&sr(e.v)}function Js(e,t){return-273&(2&t?2|e:-3&e)}function Yu(e,t,n,i){var s=i;eo(e),e=$m(e,i=e.v,0|i[At],n,t,2,!0),s=s??new n,e.push(s),t=n=e===ir?7:0|e[At],(s=On(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&Qe(e,n),s||sr(i)}function ti(e,t,n){return jr(Ee(e,t,void 0,n))}function Qm(e){return(Ru?Ee(e,2,void 0,void 0,al):al(Ee(e,2)))??k_}function ke(e,t){return Ee(e,t,void 0,void 0,Ei)??0}function Zi(e,t,n){if(n!=null){if(typeof n!="number"||!_l(n))throw lu("int32");n|=0}_e(e,t,n)}function Lt(e,t,n){_e(e,t,Wo(n))}function Bn(e,t,n){vs(e,t,oa(n),"")}function cl(e,t,n){{eo(e);let o=e.v,a=0|o[At];if(n==null)$e(o,a,t);else{var i=e=n===ir?7:0|n[At],s=Qs(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=ui(n),i=0,e=Js(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??(Ru?1024:0),s=0;s<n.length;s++){let l=n[s],c=zm(l);Object.is(l,c)||(r&&(n=ui(n),i=0,e=Js(e,a),r=!1),n[s]=c)}e!==i&&(r&&(n=ui(n),e=Js(e,a)),Qe(n,e)),$e(o,a,t,n)}}}function Ml(e,t,n){eo(e),$s(e,t,ln,2,!0).push(zm(n))}function $u(e,t){if(typeof e=="string")return new Ir(Am(e),t);if(Array.isArray(e))return new Ir(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Ir(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Ir(e,!1);if(e.constructor===Ci)return t=Pu(e)||new Uint8Array(0),new Ir(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Ir(e,!1);throw Error()}function Hr(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(js(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function Zu(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return js(e,n),!!(127&t)}throw Error()}function xs(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return js(e,n),s}function Qi(e){return xs(e)>>>0}function hl(e){var t=e.h;let n=e.g;var i=t[n],s=t[n+1];let r=t[n+2];return t=t[n+3],js(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function z_(e){return xs(e)}function js(e,t){if(e.g=t,t>e.l)throw Error()}function Jm(e,t){if(t<0)throw Error();let n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function jm(e,t){if(t==0)return tr();var n=Jm(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):x_?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?tr():new Ci(n,Or)}function Km(e,t,n,i){if(ul.length){let s=ul.pop();return s.o(i),s.g.init(e,t,n,i),s}return new V_(e,t,n,i)}function tg(e){e.g.clear(),e.l=-1,e.h=-1,ul.length<100&&ul.push(e)}function eg(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=Qi(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function nl(e){switch(e.h){case 0:e.h!=0?nl(e):Zu(e.g);break;case 1:js(e=e.g,e.g+8);break;case 2:if(e.h!=2)nl(e);else{var t=Qi(e.g);js(e=e.g,e.g+t)}break;case 5:js(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!eg(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}nl(e)}break;default:throw Error()}}function aa(e,t,n){let i=e.g.l;var s=Qi(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function Qu(e){var t=Qi(e.g),n=Jm(e=e.g,t);if(e=e.h,jv){var i,s=e;(i=jh)||(i=jh=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(ja===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),ja=!0}catch{ja=!1}}throw!ja&&(jh=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?qs():(a=e[r++],o<194||(192&a)!=128?(r--,qs()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?qs():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,qs()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?qs():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,qs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):qs(),n.length>=8192&&(l=fp(l,n),n.length=0)}r=fp(l,n)}return r}function ng(e){let t=Qi(e.g);return jm(e.g,t)}function bl(e,t,n){var i=Qi(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}function Ip(e){return e?/^\d+$/.test(e)?(vl(e),new fu(Ie,He)):null:G_||=new fu(0,0)}function Pp(e){return e?/^-?\d+$/.test(e)?(vl(e),new pu(Ie,He)):null:H_||=new pu(0,0)}function Fr(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function io(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Sl(e,t){if(t>=0)io(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Ju(e){var t=Ie;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Wr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function ei(e,t,n){io(e.g,8*t+n)}function ju(e,t){return ei(e,t,2),t=e.g.end(),Wr(e,t),t.push(e.h),t}function Ku(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function wl(e,t,n){ei(e,t,2),io(e.g,n.length),Wr(e,e.g.end()),Wr(e,n)}function dl(e,t,n,i){n!=null&&(t=ju(e,t),i(n,e),Ku(e,t))}function Ii(){let e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}function Pi(e,t,n){var i=e.v;Un&&Un in i&&(i=i[Un])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}function Al(e,t){return new so(e,t,td)}function lg(e,t,n,i,s){dl(e,n,dg(t,i),s)}function rr(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(f){switch(typeof f){case"boolean":return N_||=[0,void 0,!0];case"number":return f>0?void 0:f===0?O_||=[0,void 0]:[-f,void 0];case"string":return[0,f];case"object":return f}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,cg??=r,hg??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let f;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof so?f=r:(f=X_,o--),f?.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){let u=a[l];c?n(s,l,f,c,u):t(s,l,f,u)}}return i[e]=s}function ug(e){return Array.isArray(e)?e[0]instanceof so?e:[q_,e]:[e,void 0]}function dg(e,t){return e instanceof Et?e.v:Array.isArray(e)?Zs(e,t):void 0}function id(e,t,n,i){let s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function sd(e,t,n,i,s){let r=n.g,o,a;e[t]=(l,c,h)=>r(l,c,h,a||=rr(Cl,id,sd,i).T,o||=rd(i),s)}function rd(e){let t=e[mu];if(t!=null)return t;let n=rr(Cl,id,sd,e);return t=n.ma?(i,s)=>cg(i,s,n):(i,s)=>{for(;eg(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=$_(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,nl(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=jm(a.g,l);o=void 0,a=i,l&&((o=a[Un]??(a[Un]=new du))[r]??(o[r]=[])).push(l)}}return(i=xl(i))&&(i.da=n.qa[Dp]),!0},e[mu]=t,e[Dp]=Y_.bind(e),t}function Y_(e,t,n,i){var s=this[Cl];let r=this[mu],o=Zs(void 0,s.T),a=xl(e);if(a){var l=!1,c=s.ba;if(c){if(s=(h,f,u)=>{if(u.length!==0)if(c[f])for(let d of u){h=Km(d);try{l=!0,r(o,h)}finally{tg(h)}}else i?.(e,f,u)},t==null)ll(a,s);else if(a!=null){let h=a[t];h&&s(a,t,h)}if(l){let h=0|e[At];if(2&h&&2048&h&&!n?.Ka)throw Error();let f=Jr(h),u=(d,g)=>{if(Yi(e,d,f)!=null){if(n?.Qa===1)return;throw Error()}g!=null&&(h=$e(e,h,d,g,f)),delete a[d]};t==null?Pm(o,0|o[At],((d,g)=>{u(d,g)})):u(t,Yi(o,t,f))}}}}function $_(e){let t=(e=ug(e))[0].g;if(e=e[1]){let n=rd(e),i=rr(Cl,id,sd,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function Rl(e,t,n){e[t]=n.h}function Il(e,t,n,i){let s,r,o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||=rr(El,Rl,Il,i).T,s||=fg(i))}function fg(e){let t=e[Lp];if(!t){let n=rr(El,Rl,Il,e);t=(i,s)=>pg(i,s,n),e[Lp]=t}return t}function pg(e,t,n){Pm(e,0|e[At],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=ug(l))[0].h;if(l=l[1]){let h=fg(l),f=rr(El,Rl,Il,l).T;l=o.ma?hg(f,h):(u,d,g)=>c(u,d,g,f,h)}else l=c;return o[a]=l}})(n,i);r?r(t,s,i):i<500||Br(cu,3)}})),(e=xl(e))&&ll(e,((i,s,r)=>{for(Wr(t,t.g.end()),i=0;i<r.length;i++)Wr(t,Pu(r[i])||new Uint8Array(0))}))}function ro(e,t){if(Array.isArray(t)){var n=0|t[At];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&Qe(t,e),2&e&&Object.freeze(t),t}}function yn(e,t,n){return new so(e,t,n)}function oo(e,t,n){return new so(e,t,n)}function nn(e,t,n){$e(e,0|e[At],t,n,Jr(0|e[At]))}function mg(e,t,n){(t=Ei(t))!=null&&(ei(e,n,5),e=e.g,Du(t),Ju(e))}function gg(e,t,n){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(sa(64,i));if(ra(i)){if(s==="string")return Om(i);if(s==="number")return Ou(i)}})(t),t!=null&&(typeof t=="string"&&Pp(t),t!=null))switch(ei(e,n,0),typeof t){case"number":e=e.g,Vr(t),Fr(e,Ie,He);break;case"bigint":n=BigInt.asUintN(64,t),n=new pu(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Fr(e.g,n.h,n.g);break;default:n=Pp(t),Fr(e.g,n.h,n.g)}}function vg(e,t,n){(t=jr(t))!=null&&t!=null&&(ei(e,n,0),Sl(e.g,t))}function _g(e,t,n){(t=Fm(t))!=null&&(ei(e,n,0),e.g.g.push(t?1:0))}function xg(e,t,n){(t=ln(t))!=null&&wl(e,n,Mm(t))}function yg(e,t,n,i,s){dl(e,n,dg(t,i),s)}function Mg(e,t,n){(t=t==null||typeof t=="string"||t instanceof Ci?t:void 0)!=null&&wl(e,n,$u(t,!0).buffer)}function bg(e,t,n){return(e.h===5||e.h===2)&&(t=no(t,0|t[At],n),e.h==2?bl(e,hl,t):t.push(hl(e.g)),!0)}function Li(e,t){return new gu(e,t)}function bs(e,t){return(n,i)=>{{let r={ea:!0};i&&Object.assign(r,i),n=Km(n,void 0,void 0,r);try{let o=new e,a=o.v;rd(t)(a,n);var s=o}finally{tg(n)}}return s}}function Pl(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};pg(this.v,t,rr(El,Rl,Il,e)),Wr(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}function Op(e){var t;return nu===void 0&&(nu=(function(){let n=null;if(!Np)return n;try{let i=s=>s;n=Np.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=nu)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function nx(e,...t){if(t.length===0)return Op(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return Op(n)}function Ce(e,t){Ml(e,3,t)}function ee(e,t){Ml(e,4,t)}function ni(e,t){Yu(e,1,En,t)}function Pe(e,t){Ml(e,10,t)}function ce(e,t){Ml(e,15,t)}function yu(e,t){return t=t?t.clone():new ad,e.displayNamesLocale!==void 0?_e(t,1,oa(e.displayNamesLocale)):e.displayNamesLocale===void 0&&_e(t,1),e.maxResults!==void 0?Zi(t,2,e.maxResults):"maxResults"in e&&_e(t,2),e.scoreThreshold!==void 0?Lt(t,3,e.scoreThreshold):"scoreThreshold"in e&&_e(t,3),e.categoryAllowlist!==void 0?cl(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&_e(t,4),e.categoryDenylist!==void 0?cl(t,5,e.categoryDenylist):"categoryDenylist"in e&&_e(t,5),t}function s0(e){let t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function pd(e,t=-1,n=""){return{categories:e.map((i=>({index:ti(i,1)??0??-1,score:ke(i,2)??0,categoryName:ln(Ee(i,3))??""??"",displayName:ln(Ee(i,4))??""??""}))),headIndex:t,headName:n}}function Rx(e){let t={classifications:$i(e,hx,1).map((n=>pd(oe(n,Pg,4)?.g()??[],ti(n,2)??0,ln(Ee(n,3))??"")))};return(function(n){return T_(Ru?Ee(n,2,void 0,void 0,al):Ee(n,2))})(e)!=null&&(t.timestampMs=s0(Qm(e))),t}function r0(e){var t=$s(e,3,Ei,Ys()),n=$s(e,2,jr,Ys()),i=$s(e,1,ln,Ys()),s=$s(e,9,ln,Ys());let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=oe(e,iu,4)?.l())&&(r.boundingBox={originX:ti(t,1,ms)??0,originY:ti(t,2,ms)??0,width:ti(t,3,ms)??0,height:ti(t,4,ms)??0,angle:0}),oe(e,iu,4)?.g().length)for(let o of oe(e,iu,4).g())r.keypoints.push({x:Ee(o,1,void 0,ms,Ei)??0,y:Ee(o,2,void 0,ms,Ei)??0,score:Ee(o,4,void 0,ms,Ei)??0,label:ln(Ee(o,3,void 0,ms))??""});return r}function Fl(e){let t=[];for(let n of $i(e,Ug,1))t.push({x:ke(n,1)??0,y:ke(n,2)??0,z:ke(n,3)??0,visibility:ke(n,4)??0});return t}function Zo(e){let t=[];for(let n of $i(e,Fg,1))t.push({x:ke(n,1)??0,y:ke(n,2)??0,z:ke(n,3)??0,visibility:ke(n,4)??0});return t}function $p(e){return Array.from(e,(t=>t>127?t-256:t))}function Zp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}async function o0(){if(Ka===void 0)try{await WebAssembly.instantiate(Ix),Ka=!0}catch{Ka=!1}return Ka}async function Vo(e,t=nx``){let n=await o0()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}function a0(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Qp(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;await self.import(e.toString())}}function l0(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function It(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Jp(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=l0(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function jp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function wi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function gs(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}async function Px(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await Qp(r),!self.ModuleFactory||o&&(await Qp(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function ru(e,t){let n=oe(e.baseOptions,fl,1)||new fl;typeof t=="string"?(_e(n,2,oa(t)),_e(n,1)):t instanceof Uint8Array&&(_e(n,1,Lu(t,!1)),_e(n,2)),Ft(e.baseOptions,0,1,n)}function Kp(e){try{let t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function Mt(e,t){e.C=Math.max(e.C,t)}function Ul(e,t){e.B=new En,Bn(e.B,2,"PassThroughCalculator"),Ce(e.B,"free_memory"),ee(e.B,"free_memory_unused_out"),Pe(t,"free_memory"),ni(t,e.B)}function Xr(e,t){Ce(e.B,t),ee(e.B,t+"_unused_out")}function Nl(e){e.g.addBoolToStream(!0,"free_memory",e.C)}function xn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}function tm(e,t,n){let i=e.g;if(n=xn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function em(e,t){let n=e.g,i=xn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=xn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=xn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new bu(n,i,s,r)}function md(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function ha(e,t,n,i){return md(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=em(e,!0)),n=e.u):(e.A||(e.A=em(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Ms(e,t,n){return md(e,t),e=xn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Ol(e,t,n){md(e,t),e.B||(e.B=xn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function gd(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}function Xi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Su(e){var t=Xi(e,1);if(!t){if(t=Xi(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=qr(e);var n=vd(e);if(Ol(n,i,c0(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function c0(e){let t=Xi(e,2);if(!t){let n=qr(e);t=u0(e);let i=Su(e),s=h0(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),wu(e)}return t}function qr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=xn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function h0(e){if(e=qr(e),!tl)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))tl=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");tl=e.R16F}return tl}function vd(e){return e.l||(e.l=new ao),e.l}function u0(e){let t=qr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Xi(e,2);return n||(n=Ms(vd(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function wu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function ou(e){return{...Fx,fillColor:(e=e||{}).color,...e}}function Wi(e,t){return e instanceof Function?e(t):e}function im(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Go(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function ea(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function sm(e,t,n){if(t.R())n(t.N());else{let i=t.ka()?t.ia():t.ja();e.m=e.m??new ao;let s=ea(e);n((e=new Ye([i],t.m,!1,s.canvas,e.m,t.width,t.height)).N()),e.close()}}function rm(e,t,n,i){let s=(function(a){return a.g||(a.g=new Lx),a.g})(e),r=ea(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;ha(s,r,!0,(()=>{(function(l,c,h,f){let u=l.g;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.C),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.I&&(function(d,g){if(d!==g)return!1;d=d.entries(),g=g.entries();for(let[m,p]of d){d=m;let y=p;var _=g.next();if(_.done)return!1;let[T,w]=_.value;if(_=w,d!==T||y[0]!==_[0]||y[1]!==_[1]||y[2]!==_[2]||y[3]!==_[3])return!1}return!!g.next().done})(l.I,f))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j);else{l.I=f;let d=Array(1024).fill(0);f.forEach(((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);d[4*_]=g[0],d[4*_+1]=g[1],d[4*_+2]=g[2],d[4*_+3]=g[3]})),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.j),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(d))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function om(e,t,n,i){let s=ea(e),r=(function(l){return l.h||(l.h=new Dx),l.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;ha(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.C),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}function Ai(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function d0(e){var t=Ai(e,0);if(!t){t=Yr(e);let n=Bl(e),i=new Uint8Array(e.width*e.height*4);Ol(n,t,sl(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),gd(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function sl(e){let t=Ai(e,2);if(!t){let n=Yr(e);t=rl(e);let i=Ai(e,1)||d0(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Xo(e)}return t}function Yr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=xn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Bl(e){return e.l||(e.l=new ao),e.l}function rl(e){let t=Yr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ai(e,2);return n||(n=Ms(Bl(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Xo(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function am(e){let t=Yr(e);return ha(Bl(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}function di(...e){return e.map((([t,n])=>({start:t,end:n})))}async function ie(e,t,n){return(async function(i,s,r,o){return Px(i,s,r,o)})(e,n.canvas??(a0()?void 0:document.createElement("canvas")),t,n)}function f0(e,t,n,i){if(e.U){let r=new Ng;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Lt(r,1,(s.left+s.right)/2),Lt(r,2,(s.top+s.bottom)/2),Lt(r,4,s.right-s.left),Lt(r,3,s.bottom-s.top)}else Lt(r,1,.5),Lt(r,2,.5),Lt(r,4,1),Lt(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Lt(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=l0(t);n=ke(r,3)*a/o,s=ke(r,4)*o/a,Lt(r,4,n),Lt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function pi(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");f0(e,t,n,e.C+1)}function Di(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");f0(e,t,n,i)}function $r(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Ye([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}function hm(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function um(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function dm(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function fm(e,t=!0){let n=[];for(let s of e){var i=Ll(s);e=[];for(let r of i.g())i=t&&ti(r,1)!=null?ti(r,1)??0:-1,e.push({score:ke(r,2)??0,index:i,categoryName:ln(Ee(r,3))??""??"",displayName:ln(Ee(r,4))??""??""});n.push(e)}return n}function pm(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}function mm(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function gm(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Nl(e)}}function el(e,t){e=ca(e),t.push(Fl(e))}function Nx(e){let t=(function(n){return $i(n,En,1)})(e.ca()).filter((n=>(ln(Ee(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(oe(t[0],Vn,7)?.j()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=ln(Ee(n,1))??""}))}function vm(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function _m(e){try{let t=new Tu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Nl(e)}}function xm(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function ym(e){try{let t=new Eu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Nl(e)}}var Nr,ja,jh,jv,Kv,t_,au,e_,pp,Cu,Ru,gp,Sm,Ho,i_,Tm,vp,s_,Or,Ci,o_,a_,Qr,l_,_p,zo,Un,c_,h_,cu,u_,kr,xp,Rm,Im,At,ir,yp,zr,er,ol,d_,Lm,f_,Mp,p_,gl,hu,m_,g_,v_,__,x_,y_,Ie,He,sa,b_,nr,_l,Gr,S_,w_,E_,C_,qo,R_,qi,L_,du,D_,N_,O_,k_,ms,Ir,Rp,V_,ul,fu,G_,pu,H_,td,ig,ed,nd,sg,rg,W_,Tl,og,ag,Et,so,X_,q_,El,Cl,mu,Lp,Dp,cg,hg,Z_,Q_,We,J_,od,j_,ys,eu,K_,en,la,Dr,ze,Ks,un,_s,be,tn,Be,Sg,tx,ex,kn,gu,Fp,Up,nu,Np,wg,ix,Tg,Ag,Eg,Bp,Cg,Rg,Vn,Ze,kp,En,$o,zp,Vp,Gn,Ig,sx,rx,Pg,Lg,Ll,ox,ax,iu,Dg,Fg,Ur,Ug,ca,lx,cx,Ng,hx,ux,Gp,dx,fx,Og,px,ad,Bg,Hp,mx,Wp,il,fl,Ue,kg,Xe,Dl,ld,gx,vx,zg,Vg,vu,_x,Pr,Gg,xx,Hg,cd,hd,Wg,Xp,Xg,ud,qg,yx,Mx,bx,Yg,$g,Zg,dd,_u,Qg,Sx,Jg,wx,jg,qp,Kg,Tx,fd,t0,su,Yp,Ax,e0,xu,n0,Ex,i0,Cx,Ka,Ix,Lr,Mu,bu,ao,Lx,Dx,tl,Ye,nm,Fx,Tn,an,lm,Ux,cm,fi,zn,Jn,_d,xd,yd,p0,Md,bd,m0,Sd,g0,v0,Fe,wd,Ln,_n,_0,Ae,jn,Dn,Tu,An,Au,Ti,Kn,Eu,Fn,x0=lp(()=>{Nr=typeof self<"u"?self:{};jv=typeof TextDecoder<"u",t_=typeof TextEncoder<"u";e_=Qo(610401301,!1),pp=Qo(748402147,!0),Cu=Qo(824648567,!0),Ru=Qo(824656860,Qo(1,!0));gp=Nr.navigator;au=gp&&gp.userAgentData||null,pl[" "]=function(){};Sm={},Ho=null;i_=typeof Uint8Array<"u",Tm=!(!(e_&&au&&au.brands.length>0)&&(mp().indexOf("Trident")!=-1||mp().indexOf("MSIE")!=-1))&&typeof btoa=="function",vp=/[-_.]/g,s_={"-":"+",_:"/",".":"="};Or={};Ci=class{h(){return new Uint8Array(Pu(this)||0)}constructor(e,t){if(Em(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};Qr=typeof Symbol=="function"&&typeof Symbol()=="symbol";l_=Ri("jas",void 0,!0),_p=Ri(void 0,"0di"),zo=Ri(void 0,"1oa"),Un=Ri(void 0,Symbol()),c_=Ri(void 0,"0ub"),h_=Ri(void 0,"0ubs"),cu=Ri(void 0,"0ubsb"),u_=Ri(void 0,"0actk"),kr=Ri("m_m","Pa",!0),xp=Ri(),Rm={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Im=Object.defineProperties,At=Qr?l_:"Ga",yp=[];Qe(yp,7),ir=Object.freeze(yp);zr={};er={};ol=class{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}},d_=Object.freeze({});Lm={};f_=ml((e=>typeof e=="number")),Mp=ml((e=>typeof e=="string")),p_=ml((e=>typeof e=="boolean")),gl=typeof Nr.BigInt=="function"&&typeof Nr.BigInt(0)=="bigint";hu=ml((e=>gl?e>=g_&&e<=__:e[0]==="-"?bp(e,m_):bp(e,v_))),m_=Number.MIN_SAFE_INTEGER.toString(),g_=gl?BigInt(Number.MIN_SAFE_INTEGER):void 0,v_=Number.MAX_SAFE_INTEGER.toString(),__=gl?BigInt(Number.MAX_SAFE_INTEGER):void 0;x_=typeof Uint8Array.prototype.slice=="function",Ie=0,He=0;sa=typeof BigInt=="function"?BigInt.asIntN:void 0,b_=typeof BigInt=="function"?BigInt.asUintN:void 0,nr=Number.isSafeInteger,_l=Number.isFinite,Gr=Math.trunc,S_=Nn(0);w_=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;E_={},C_=(function(){try{return pl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),qo=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},R_=C_?(Object.setPrototypeOf(qo.prototype,Map.prototype),Object.defineProperties(qo.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),qo):class extends Map{constructor(){super()}};qi=class extends R_{constructor(e,t,n=Tp,i=Tp){super(),this.J=0|e[At],this.K=t,this.S=n,this.fa=this.K?I_:i;for(let s=0;s<e.length;s++){let r=e[s],o=n(r[0],!1,!0),a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return Jo(Array.from(super.entries(),e))}clear(){Kh(this),super.clear()}delete(e){return Kh(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new ol(e,P_,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new ol(e,qi.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return Kh(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};qi.prototype.toJSON=void 0;du=class{},D_={Ka:!0};k_=Nn(0),ms={};Ir=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};Rp=[];V_=class{constructor(e,t,n,i){if(Rp.length){let s=Rp.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=$u(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},ul=[];fu=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};pu=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};td=Ii(),ig=Ii(),ed=Ii(),nd=Ii(),sg=Ii(),rg=Ii(),W_=Ii(),Tl=Ii(),og=Ii(),ag=Ii();Et=class{constructor(e,t){this.v=Gm(e,t,void 0,2048)}toJSON(){return Vm(this)}j(){var e=Tx,t=this.v,n=e.g,i=Un;if(Qr&&i&&t[i]?.[n]!=null&&Br(c_,3),t=e.g,xp&&Un&&xp===void 0&&(i=(n=this.v)[Un])&&(i=i.da))try{i(n,t,D_)}catch(s){bm(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){let e=this.v,t=0|e[At];return Vu(this,e,t)?ku(this,e,!0):new this.constructor(Kr(e,t,!1))}};Et.prototype[kr]=zr,Et.prototype.toString=function(){return this.v.toString()};so=class{constructor(e,t,n){this.g=e,this.h=t,e=td,this.l=!!e&&n===e||!1}};X_=Al((function(e,t,n,i,s){return e.h===2&&(aa(e,qu(t,i,n),s),!0)}),lg),q_=Al((function(e,t,n,i,s){return e.h===2&&(aa(e,qu(t,i,n),s),!0)}),lg),El=Symbol(),Cl=Symbol(),mu=Symbol(),Lp=Symbol(),Dp=Symbol();Z_=Nn(0);Q_=Al((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=ui(e=aa(e,Zs([void 0,void 0],i),s)),s=Jr(i=0|t[At]),2&i)throw Error();let r=Yi(t,n,s);if(r instanceof qi)(2&r.J)!=0?(r=r.V(),r.push(e),$e(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[At];8192&o||Qe(r,o|=8192),2&o&&(r=Xm(r),$e(t,i,n,r,s)),r.push(e)}else $e(t,i,n,Jo([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof qi)t.forEach(((r,o)=>{dl(e,n,Zs([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&dl(e,n,Zs(o,i),s)}Jo(t)}}));We=yn((function(e,t,n){return e.h===5&&(nn(t,n,hl(e.g)),!0)}),mg,Tl),J_=oo(bg,(function(e,t,n){if((t=ro(Ei,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ei(i,s,5),i=i.g,Du(r),Ju(i))}}),Tl),od=oo(bg,(function(e,t,n){if((t=ro(Ei,t))!=null&&t.length){ei(e,n,2),io(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Du(t[i]),Ju(n)}}),Tl),j_=yn((function(e,t,n){return e.h===5&&(nn(t,n,(e=hl(e.g))===0?void 0:e),!0)}),mg,Tl),ys=yn((function(e,t,n){return Cu?(e.h!==0?e=!1:(nn(t,n,Hr(e.g,Dm)),e=!0),e):e.h===0&&(nn(t,n,Hr(e.g,Fu)),!0)}),gg,rg),eu=yn((function(e,t,n){return Cu?(e.h!==0?t=!1:(nn(t,n,(e=Hr(e.g,Dm))===Z_?void 0:e),t=!0),t):e.h===0&&(nn(t,n,(e=Hr(e.g,Fu))===0?void 0:e),!0)}),gg,rg),K_=yn((function(e,t,n){return Cu?(e.h!==0?e=!1:(nn(t,n,Hr(e.g,M_)),e=!0),e):e.h===0&&(nn(t,n,Hr(e.g,uu)),!0)}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(b_(64,i));if(ra(i)){if(s==="string")return s=Gr(Number(i)),nr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(vl(i),i=jo(Ie,He))),i;if(s==="number")return(i=Gr(i))>=0&&nr(i)||(Vr(i),i=uu(Ie,He)),i}})(t),t!=null&&(typeof t=="string"&&Ip(t),t!=null))switch(ei(e,n,0),typeof t){case"number":e=e.g,Vr(t),Fr(e,Ie,He);break;case"bigint":n=BigInt.asUintN(64,t),n=new fu(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Fr(e.g,n.h,n.g);break;default:n=Ip(t),Fr(e.g,n.h,n.g)}}),W_),en=yn((function(e,t,n){return e.h===0&&(nn(t,n,xs(e.g)),!0)}),vg,nd),la=oo((function(e,t,n){return(e.h===0||e.h===2)&&(t=no(t,0|t[At],n),e.h==2?bl(e,xs,t):t.push(xs(e.g)),!0)}),(function(e,t,n){if((t=ro(jr,t))!=null&&t.length){n=ju(e,n);for(let i=0;i<t.length;i++)Sl(e.g,t[i]);Ku(e,n)}}),nd),Dr=yn((function(e,t,n){return e.h===0&&(nn(t,n,(e=xs(e.g))===0?void 0:e),!0)}),vg,nd),ze=yn((function(e,t,n){return e.h===0&&(nn(t,n,Zu(e.g)),!0)}),_g,ig),Ks=yn((function(e,t,n){return e.h===0&&(nn(t,n,(e=Zu(e.g))===!1?void 0:e),!0)}),_g,ig),un=oo((function(e,t,n){return e.h===2&&(e=Qu(e),no(t,0|t[At],n).push(e),!0)}),(function(e,t,n){if((t=ro(ln,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&wl(i,s,Mm(r))}}),ed),_s=yn((function(e,t,n){return e.h===2&&(nn(t,n,(e=Qu(e))===""?void 0:e),!0)}),xg,ed),be=yn((function(e,t,n){return e.h===2&&(nn(t,n,Qu(e)),!0)}),xg,ed),tn=(function(e,t,n=td){return new so(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Zs(void 0,i),no(t,0|t[At],n).push(i),aa(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)yg(e,t[r],n,i,s);1&(e=0|t[At])||Qe(t,1|e)}})),Be=Al((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[At];return qm(t,o,r,n,Jr(o)),aa(e,t=qu(t,i,n),s),!0}),yg),Sg=yn((function(e,t,n){return e.h===2&&(nn(t,n,ng(e)),!0)}),Mg,og),tx=oo((function(e,t,n){return(e.h===0||e.h===2)&&(t=no(t,0|t[At],n),e.h==2?bl(e,Qi,t):t.push(Qi(e.g)),!0)}),(function(e,t,n){if((t=ro(Um,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ei(i,s,0),io(i.g,r))}}),sg),ex=yn((function(e,t,n){return e.h===0&&(nn(t,n,(e=Qi(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=Um(t))!=null&&t!=null&&(ei(e,n,0),io(e.g,t))}),sg),kn=yn((function(e,t,n){return e.h===0&&(nn(t,n,xs(e.g)),!0)}),(function(e,t,n){(t=jr(t))!=null&&(t=parseInt(t,10),ei(e,n,0),Sl(e.g,t))}),ag),gu=class{constructor(t,n){var i=Vn;this.g=t,this.h=n,this.m=oe,this.j=Ft,this.defaultValue=void 0,this.l=i.Oa!=null?Lm:void 0}register(){pl(this)}};Fp=class extends Et{constructor(e){super(e)}},Up=[0,_s,yn((function(e,t,n){return e.h===2&&(nn(t,n,(e=ng(e))===tr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Et){let i=t.Ra;return void(i?(t=i(t),t!=null&&wl(e,n,$u(t,!0).buffer)):Br(cu,3))}if(Array.isArray(t))return void Br(cu,3)}Mg(e,t,n)}),og)],Np=globalThis.trustedTypes;wg=[0,en,kn,ze,-1,la,kn,-1,ze],ix=class extends Et{constructor(e){super(e)}},Tg=[0,ze,be,ze,kn,-1,oo((function(e,t,n){return(e.h===0||e.h===2)&&(t=no(t,0|t[At],n),e.h==2?bl(e,z_,t):t.push(xs(e.g)),!0)}),(function(e,t,n){if((t=ro(jr,t))!=null&&t.length){n=ju(e,n);for(let i=0;i<t.length;i++)Sl(e.g,t[i]);Ku(e,n)}}),ag),be,-1,[0,ze,-1],kn,ze,-1],Ag=[0,3,ze,-1,2,[0,en],[0,kn,ze],[0,be,-1],[0]],Eg=[0,be,-2],Bp=class extends Et{constructor(e){super(e)}},Cg=[0],Rg=[0,en,ze,1,ze,-4],Vn=class extends Et{constructor(e){super(e,2)}},Ze={};Ze[336783863]=[0,be,ze,-1,en,[0,[1,2,3,4,5,6,7,8,9],Be,Cg,Be,Tg,Be,Eg,Be,Rg,Be,wg,Be,[0,be,-2],Be,[0,be,kn],Be,Ag,Be,[0,kn,-1,ze]],[0,be],ze,[0,[1,3],[2,4],Be,[0,la],-1,Be,[0,un],-1,tn,[0,be,-1]],be];kp=[0,eu,-1,Ks,-3,eu,la,_s,Dr,eu,-1,Ks,Dr,Ks,-2,_s];En=class extends Et{constructor(e){super(e,500)}o(e){return Ft(this,0,7,e)}},$o=[-1,{}],zp=[0,be,1,$o],Vp=[0,be,un,$o];Gn=class extends Et{constructor(e){super(e,500)}o(e){return Ft(this,0,1001,e)}},Ig=[-500,tn,[-500,_s,-1,un,-3,[-2,Ze,ze],tn,Up,Dr,-1,zp,Vp,tn,[0,_s,Ks],_s,kp,Dr,un,987,un],4,tn,[-500,be,-1,[-1,{}],998,be],tn,[-500,be,un,-1,[-2,{},ze],997,un,-1],Dr,tn,[-500,be,un,$o,998,un],un,Dr,zp,Vp,tn,[0,_s,-1,$o],un,-2,kp,_s,-1,Ks,[0,Ks,ex],978,$o,tn,Up];Gn.prototype.g=Pl(Ig);sx=bs(Gn,Ig),rx=class extends Et{constructor(e){super(e)}},Pg=class extends Et{constructor(e){super(e)}g(){return $i(this,rx,1)}},Lg=[0,tn,[0,en,We,be,-1]],Ll=bs(Pg,Lg),ox=class extends Et{constructor(e){super(e)}},ax=class extends Et{constructor(e){super(e)}},iu=class extends Et{constructor(e){super(e)}l(){return oe(this,ox,2)}g(){return $i(this,ax,5)}},Dg=bs(class extends Et{constructor(e){super(e)}},[0,un,la,od,[0,kn,[0,en,-3],[0,We,-3],[0,en,-1,[0,tn,[0,en,-2]]],tn,[0,We,-1,be,We]],be,-1,ys,tn,[0,en,We],un,ys]),Fg=class extends Et{constructor(e){super(e)}},Ur=bs(class extends Et{constructor(e){super(e)}},[0,tn,[0,We,-4]]),Ug=class extends Et{constructor(e){super(e)}},ca=bs(class extends Et{constructor(e){super(e)}},[0,tn,[0,We,-4]]),lx=class extends Et{constructor(e){super(e)}},cx=[0,en,-1,od,kn],Ng=class extends Et{constructor(e){super(e)}};Ng.prototype.g=Pl([0,We,-4,ys]);hx=class extends Et{constructor(e){super(e)}},ux=bs(class extends Et{constructor(e){super(e)}},[0,tn,[0,1,en,be,Lg],ys]),Gp=class extends Et{constructor(e){super(e)}},dx=class extends Et{constructor(e){super(e)}na(){let e=Ee(this,1,void 0,void 0,Wm);return e??tr()}},fx=class extends Et{constructor(e){super(e)}},Og=[1,2],px=bs(class extends Et{constructor(e){super(e)}},[0,tn,[0,Og,Be,[0,od],Be,[0,Sg],en,be],ys]),ad=class extends Et{constructor(e){super(e)}},Bg=[0,be,en,We,un,-1],Hp=class extends Et{constructor(e){super(e)}},mx=[0,ze,-1],Wp=class extends Et{constructor(e){super(e)}},il=[1,2,3,4,5,6],fl=class extends Et{constructor(e){super(e)}g(){return Ee(this,1,void 0,void 0,Wm)!=null}l(){return ln(Ee(this,2))!=null}},Ue=class extends Et{constructor(e){super(e)}g(){return Fm(Ee(this,2))??!1}},kg=[0,Sg,be,[0,en,ys,-1],[0,K_,ys]],Xe=[0,kg,ze,[0,il,Be,Rg,Be,Tg,Be,wg,Be,Cg,Be,Eg,Be,Ag],kn],Dl=class extends Et{constructor(e){super(e)}},ld=[0,Xe,We,-1,en],gx=Li(502141897,Dl);Ze[502141897]=ld;vx=bs(class extends Et{constructor(e){super(e)}},[0,[0,kn,-1,J_,tx],cx]),zg=class extends Et{constructor(e){super(e)}},Vg=class extends Et{constructor(e){super(e)}},vu=[0,Xe,We,[0,Xe],ze],_x=Li(508968150,Vg);Ze[508968150]=[0,Xe,ld,vu,We,[0,[0,kg]]],Ze[508968149]=vu;Pr=class extends Et{constructor(e){super(e)}l(){return oe(this,ad,2)}g(){_e(this,2)}},Gg=[0,Xe,Bg];Ze[478825465]=Gg;xx=class extends Et{constructor(e){super(e)}},Hg=class extends Et{constructor(e){super(e)}},cd=class extends Et{constructor(e){super(e)}},hd=class extends Et{constructor(e){super(e)}},Wg=class extends Et{constructor(e){super(e)}},Xp=[0,Xe,[0,Xe],Gg,-1],Xg=[0,Xe,We,en],ud=[0,Xe,We],qg=[0,Xe,Xg,ud,We],yx=Li(479097054,Wg);Ze[479097054]=[0,Xe,qg,Xp],Ze[463370452]=Xp,Ze[464864288]=Xg;Mx=Li(462713202,hd);Ze[462713202]=qg,Ze[474472470]=ud;bx=class extends Et{constructor(e){super(e)}},Yg=class extends Et{constructor(e){super(e)}},$g=class extends Et{constructor(e){super(e)}},Zg=class extends Et{constructor(e){super(e)}},dd=[0,Xe,We,-1,en],_u=[0,Xe,We,ze];Zg.prototype.g=Pl([0,Xe,ud,[0,Xe],ld,vu,dd,_u]);Qg=class extends Et{constructor(e){super(e)}},Sx=Li(456383383,Qg);Ze[456383383]=[0,Xe,Bg];Jg=class extends Et{constructor(e){super(e)}},wx=Li(476348187,Jg);Ze[476348187]=[0,Xe,mx];jg=class extends Et{constructor(e){super(e)}},qp=class extends Et{constructor(e){super(e)}},Kg=[0,kn,-1],Tx=Li(458105876,class extends Et{constructor(e){super(e)}g(){let e;var t=this.v;let n=0|t[At];return e=On(this,n),t=(function(i,s,r,o){var a=qp;!o&&to(i)&&(r=0|(s=i.v)[At]);var l=Yi(s,2);if(i=!1,l==null){if(o)return Ap();l=[]}else if(l.constructor===qi){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[At])):l=[];if(o){if(!l.length)return Ap();i||(i=!0,ia(l))}else i&&(i=!1,Jo(l),l=Xm(l));return!i&&32&r&&na(l,32),r=$e(s,r,2,o=new qi(l,a,A_,void 0)),i||sr(s,r),o})(this,t,n,e),!e&&qp&&(t.ra=!0),t}});Ze[458105876]=[0,Kg,Q_,[!0,ys,[0,be,-1,un]],[0,la,ze,kn]];fd=class extends Et{constructor(e){super(e)}},t0=Li(458105758,fd);Ze[458105758]=[0,Xe,be,Kg];su=class extends Et{constructor(e){super(e)}},Yp=[0,j_,-1,Ks],Ax=class extends Et{constructor(e){super(e)}},e0=class extends Et{constructor(e){super(e)}},xu=[1,2];e0.prototype.g=Pl([0,xu,Be,Yp,Be,[0,tn,Yp]]);n0=class extends Et{constructor(e){super(e)}},Ex=Li(443442058,n0);Ze[443442058]=[0,Xe,be,en,We,un,-1,ze,We],Ze[514774813]=dd;i0=class extends Et{constructor(e){super(e)}},Cx=Li(516587230,i0);Ze[516587230]=[0,Xe,dd,_u,We],Ze[518928384]=_u;Ix=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);Lr=class{};Lr.forVisionTasks=function(e){return Vo("vision",e)},Lr.forTextTasks=function(e){return Vo("text",e)},Lr.forGenAiExperimentalTasks=function(e){return Vo("genai_experimental",e)},Lr.forGenAiTasks=function(e){return Vo("genai",e)},Lr.forAudioTasks=function(e){return Vo("audio",e)},Lr.isSimdSupported=function(){return o0()};Mu=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(oe(this.baseOptions,fl,1)?.g()||oe(this.baseOptions,fl,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=oe(i.baseOptions,Wp,3);if(!r){var o=r=new Wp,a=new Bp;Yo(o,4,il,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new ix,Yo(s,2,il,o)):(s=r,o=new Bp,Yo(s,4,il,o))),Ft(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),ru(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)ru(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{ru(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=sx(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,Kp(this)}finishProcessing(){this.g.finishProcessing(),Kp(this)}close(){this.B=void 0,this.g.closeGraph()}};Mu.prototype.close=Mu.prototype.close;bu=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};ao=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=xn(e.createProgram(),"Failed to create WebGL program"),this.X=tm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=tm(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}},Lx=class extends ao{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=Ms(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=Ms(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.P=xn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=xn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.M=xn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.M,0),e.uniform1i(this.P,1),e.uniform1i(this.U,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},Dx=class extends ao{H(){return`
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
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=Ms(this,e),e.activeTexture(e.TEXTURE2),this.C=Ms(this,e)}m(){super.m();let e=this.g;this.M=xn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.P=xn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=xn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.M,1),e.uniform1i(this.P,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};Ye=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--nm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Xi(this,0)}ka(){return!!Xi(this,1)}R(){return!!Xi(this,2)}ja(){return(t=Xi(e=this,0))||(t=Su(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return Su(this)}N(){return c0(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=qr(this),s=vd(this);i.activeTexture(i.TEXTURE1),n=Ms(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=h0(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Ol(s,i,n),ha(s,i,!1,(()=>{u0(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),wu(this)})),gd(s),wu(this)}}e.push(n)}return new Ye(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&qr(this).deleteTexture(Xi(this,2)),nm=-1}};Ye.prototype.close=Ye.prototype.close,Ye.prototype.clone=Ye.prototype.clone,Ye.prototype.getAsWebGLTexture=Ye.prototype.N,Ye.prototype.getAsFloat32Array=Ye.prototype.ia,Ye.prototype.getAsUint8Array=Ye.prototype.ja,Ye.prototype.hasWebGLTexture=Ye.prototype.R,Ye.prototype.hasFloat32Array=Ye.prototype.ka,Ye.prototype.hasUint8Array=Ye.prototype.Fa;nm=250,Fx={color:"white",lineWidth:4,radius:6};Tn=class{constructor(e,t){typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}ya(e,t){if(e){var n=Go(this);t=ou(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Wi(t.fillColor,{index:s,from:r}),n.strokeStyle=Wi(t.color,{index:s,from:r}),n.lineWidth=Wi(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Wi(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}xa(e,t,n){if(e&&t){var i=Go(this);n=ou(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Wi(n.color,{index:r,from:t,to:a}),i.lineWidth=Wi(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}ua(e,t){let n=Go(this);t=ou(t),n.save(),n.beginPath(),n.lineWidth=Wi(t.lineWidth,{}),n.strokeStyle=Wi(t.color,{}),n.fillStyle=Wi(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}va(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=ea(i);sm(i,s,(l=>{rm(i,l,r,o),(l=Go(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,n,t):rm(this,e.N(),n,t)}wa(e,t,n){this.l?(function(i,s,r,o){let a=ea(i);sm(i,s,(l=>{om(i,l,r,o),(l=Go(i)).drawImage(a.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,e,t,n):om(this,e.N(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};Tn.prototype.close=Tn.prototype.close,Tn.prototype.drawConfidenceMask=Tn.prototype.wa,Tn.prototype.drawCategoryMask=Tn.prototype.va,Tn.prototype.drawBoundingBox=Tn.prototype.ua,Tn.prototype.drawConnectors=Tn.prototype.xa,Tn.prototype.drawLandmarks=Tn.prototype.ya,Tn.lerp=function(e,t,n,i,s){return im(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},Tn.clamp=im;an=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--lm===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ea(){return!!Ai(this,0)}la(){return!!Ai(this,1)}R(){return!!Ai(this,2)}Ca(){return d0(this)}Ba(){var e=Ai(this,1);return e||(sl(this),rl(this),e=am(this),Xo(this),this.g.push(e),this.j=!0),e}N(){return sl(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Yr(this),s=Bl(this);i.activeTexture(i.TEXTURE1),n=Ms(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Ol(s,i,n),ha(s,i,!1,(()=>{rl(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Xo(this)})),gd(s),Xo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);sl(this),rl(this),n=am(this),Xo(this)}e.push(n)}return new an(e,this.la(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ai(this,1).close(),this.m&&Yr(this).deleteTexture(Ai(this,2)),lm=-1}};an.prototype.close=an.prototype.close,an.prototype.clone=an.prototype.clone,an.prototype.getAsWebGLTexture=an.prototype.N,an.prototype.getAsImageBitmap=an.prototype.Ba,an.prototype.getAsImageData=an.prototype.Ca,an.prototype.hasWebGLTexture=an.prototype.R,an.prototype.hasImageBitmap=an.prototype.la,an.prototype.hasImageData=an.prototype.Ea;lm=250;Ux=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((cm=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:a0()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),It(this,i||"input_audio",(r=>{It(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){wi(this,"__graph_config__",(t=>{e(t)})),It(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),It(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){It(this,t,(i=>{let[s,r]=Jp(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){It(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){It(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){It(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){It(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){It(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){It(this,t,(i=>{It(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){It(this,t,(i=>{jp(this,Object.keys(e),(s=>{jp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){It(this,n,(s=>{It(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){It(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){It(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){It(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){It(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){It(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){It(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){It(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)It(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){It(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){It(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){It(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){It(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){It(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){It(this,t,(n=>{It(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){It(this,n,(i=>{It(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){It(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){It(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){It(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){It(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){It(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){It(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)It(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){wi(this,e,t),It(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){gs(this,e,t),It(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){wi(this,e,t),It(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){gs(this,e,t),It(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){wi(this,e,t),It(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){gs(this,e,t),It(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){wi(this,e,t),It(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){gs(this,e,t),It(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){wi(this,e,t),It(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){gs(this,e,t),It(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){wi(this,e,t),It(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){gs(this,e,t),It(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){wi(this,e,t),It(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){gs(this,e,t),It(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),wi(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),It(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends cm{get ga(){return this.i}pa(e,t,n){It(this,t,(i=>{let[s,r]=Jp(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){wi(this,e,t),It(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){gs(this,e,t),It(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}})),fi=class extends Ux{};zn=class extends Mu{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new ao}l(e,t=!0){if("runningMode"in e&&_e(this.baseOptions,2,Ko(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};zn.prototype.close=zn.prototype.close;Jn=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ft(e=this.h=new Dl,0,1,t=new Ue),Lt(this.h,2,.5),Lt(this.h,3,.3)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Lt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Lt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},pi(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Di(this,e,n,t),this.j}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"norm_rect_in"),ce(e,"detections");let t=new Vn;Pi(t,gx,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect_in"),ee(n,"DETECTIONS:detections"),n.o(t),ni(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Dg(r),this.j.detections.push(r0(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Jn.prototype.detectForVideo=Jn.prototype.G,Jn.prototype.detect=Jn.prototype.F,Jn.prototype.setOptions=Jn.prototype.o,Jn.createFromModelPath=async function(e,t){return ie(Jn,e,{baseOptions:{modelAssetPath:t}})},Jn.createFromModelBuffer=function(e,t){return ie(Jn,e,{baseOptions:{modelAssetBuffer:t}})},Jn.createFromOptions=function(e,t){return ie(Jn,e,t)};_d=di([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),xd=di([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),yd=di([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),p0=di([474,475],[475,476],[476,477],[477,474]),Md=di([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),bd=di([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),m0=di([469,470],[470,471],[471,472],[472,469]),Sd=di([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),g0=[..._d,...xd,...yd,...Md,...bd,...Sd],v0=di([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Fe=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ft(e=this.h=new Vg,0,1,t=new Ue),this.A=new zg,Ft(this.h,0,3,this.A),this.u=new Dl,Ft(this.h,0,2,this.u),Zi(this.u,4,1),Lt(this.u,2,.5),Lt(this.A,2,.5),Lt(this.h,4,.5)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numFaces"in e&&Zi(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Lt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Lt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return hm(this),pi(this,e,t),this.j}G(e,t,n){return hm(this),Di(this,e,n,t),this.j}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"norm_rect"),ce(e,"face_landmarks");let t=new Vn;Pi(t,_x,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),ee(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),ni(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=ca(r),this.j.faceLandmarks.push(Fl(i));Mt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Mt(this,i)})),this.outputFaceBlendshapes&&(ce(e,"blendshapes"),ee(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Ll(r),this.j.faceBlendshapes.push(pd(i.g()??[]));Mt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Mt(this,i)}))),this.outputFacialTransformationMatrixes&&(ce(e,"face_geometry"),ee(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=oe(i=vx(r),lx,2))&&this.j.facialTransformationMatrixes.push({rows:ti(i,1)??0??0,columns:ti(i,2)??0??0,data:$s(i,3,Ei,Ys()).slice()??[]});Mt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Mt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fe.prototype.detectForVideo=Fe.prototype.G,Fe.prototype.detect=Fe.prototype.F,Fe.prototype.setOptions=Fe.prototype.o,Fe.createFromModelPath=function(e,t){return ie(Fe,e,{baseOptions:{modelAssetPath:t}})},Fe.createFromModelBuffer=function(e,t){return ie(Fe,e,{baseOptions:{modelAssetBuffer:t}})},Fe.createFromOptions=function(e,t){return ie(Fe,e,t)},Fe.FACE_LANDMARKS_LIPS=_d,Fe.FACE_LANDMARKS_LEFT_EYE=xd,Fe.FACE_LANDMARKS_LEFT_EYEBROW=yd,Fe.FACE_LANDMARKS_LEFT_IRIS=p0,Fe.FACE_LANDMARKS_RIGHT_EYE=Md,Fe.FACE_LANDMARKS_RIGHT_EYEBROW=bd,Fe.FACE_LANDMARKS_RIGHT_IRIS=m0,Fe.FACE_LANDMARKS_FACE_OVAL=Sd,Fe.FACE_LANDMARKS_CONTOURS=g0,Fe.FACE_LANDMARKS_TESSELATION=v0;wd=di([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Ln=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ft(e=this.j=new Wg,0,1,t=new Ue),this.u=new hd,Ft(this.j,0,2,this.u),this.D=new cd,Ft(this.u,0,3,this.D),this.A=new Hg,Ft(this.u,0,2,this.A),this.h=new xx,Ft(this.j,0,3,this.h),Lt(this.A,2,.5),Lt(this.u,4,.5),Lt(this.D,2,.5)}get baseOptions(){return oe(this.j,Ue,1)}set baseOptions(e){Ft(this.j,0,1,e)}o(e){if(Zi(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Lt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Lt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Pr,n=t,i=yu(e.cannedGesturesClassifierOptions,oe(this.h,Pr,3)?.l());Ft(n,0,2,i),Ft(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&oe(this.h,Pr,3)?.g();return e.customGesturesClassifierOptions?(Ft(n=t=new Pr,0,2,i=yu(e.customGesturesClassifierOptions,oe(this.h,Pr,4)?.l())),Ft(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&oe(this.h,Pr,4)?.g(),this.l(e)}Ha(e,t){return um(this),pi(this,e,t),dm(this)}Ia(e,t,n){return um(this),Di(this,e,n,t),dm(this)}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"norm_rect"),ce(e,"hand_gestures"),ce(e,"hand_landmarks"),ce(e,"world_hand_landmarks"),ce(e,"handedness");let t=new Vn;Pi(t,yx,this.j);let n=new En;Bn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),ee(n,"HAND_GESTURES:hand_gestures"),ee(n,"LANDMARKS:hand_landmarks"),ee(n,"WORLD_LANDMARKS:world_hand_landmarks"),ee(n,"HANDEDNESS:handedness"),n.o(t),ni(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=ca(r);let o=[];for(let a of $i(i,Ug,1))o.push({x:ke(a,1)??0,y:ke(a,2)??0,z:ke(a,3)??0,visibility:ke(a,4)??0});this.landmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Ur(r);let o=[];for(let a of $i(i,Fg,1))o.push({x:ke(a,1)??0,y:ke(a,2)??0,z:ke(a,3)??0,visibility:ke(a,4)??0});this.worldLandmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...fm(i,!1)),Mt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...fm(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ln.prototype.recognizeForVideo=Ln.prototype.Ia,Ln.prototype.recognize=Ln.prototype.Ha,Ln.prototype.setOptions=Ln.prototype.o,Ln.createFromModelPath=function(e,t){return ie(Ln,e,{baseOptions:{modelAssetPath:t}})},Ln.createFromModelBuffer=function(e,t){return ie(Ln,e,{baseOptions:{modelAssetBuffer:t}})},Ln.createFromOptions=function(e,t){return ie(Ln,e,t)},Ln.HAND_CONNECTIONS=wd;_n=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ft(e=this.h=new hd,0,1,t=new Ue),this.u=new cd,Ft(this.h,0,3,this.u),this.j=new Hg,Ft(this.h,0,2,this.j),Zi(this.j,3,1),Lt(this.j,2,.5),Lt(this.u,2,.5),Lt(this.h,4,.5)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numHands"in e&&Zi(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Lt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Lt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],pi(this,e,t),pm(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Di(this,e,n,t),pm(this)}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"norm_rect"),ce(e,"hand_landmarks"),ce(e,"world_hand_landmarks"),ce(e,"handedness");let t=new Vn;Pi(t,Mx,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),ee(n,"LANDMARKS:hand_landmarks"),ee(n,"WORLD_LANDMARKS:world_hand_landmarks"),ee(n,"HANDEDNESS:handedness"),n.o(t),ni(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=ca(r),this.landmarks.push(Fl(i));Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Ur(r),this.worldLandmarks.push(Zo(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let l of i){i=Ll(l);let c=[];for(let h of i.g())c.push({score:ke(h,2)??0,index:ti(h,1)??0??-1,categoryName:ln(Ee(h,3))??""??"",displayName:ln(Ee(h,4))??""??""});a.push(c)}o.call(r,...a),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};_n.prototype.detectForVideo=_n.prototype.G,_n.prototype.detect=_n.prototype.F,_n.prototype.setOptions=_n.prototype.o,_n.createFromModelPath=function(e,t){return ie(_n,e,{baseOptions:{modelAssetPath:t}})},_n.createFromModelBuffer=function(e,t){return ie(_n,e,{baseOptions:{modelAssetBuffer:t}})},_n.createFromOptions=function(e,t){return ie(_n,e,t)},_n.HAND_CONNECTIONS=wd;_0=di([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Ae=class extends zn{constructor(e,t){super(new fi(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ft(e=this.j=new Zg,0,1,t=new Ue),this.I=new cd,Ft(this.j,0,2,this.I),this.W=new bx,Ft(this.j,0,3,this.W),this.u=new Dl,Ft(this.j,0,4,this.u),this.O=new zg,Ft(this.j,0,5,this.O),this.A=new Yg,Ft(this.j,0,6,this.A),this.M=new $g,Ft(this.j,0,7,this.M),Lt(this.u,2,.5),Lt(this.u,3,.3),Lt(this.O,2,.5),Lt(this.A,2,.5),Lt(this.A,3,.3),Lt(this.M,2,.5),Lt(this.I,2,.5)}get baseOptions(){return oe(this.j,Ue,1)}set baseOptions(e){Ft(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Lt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Lt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Lt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Lt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Lt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Lt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Lt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,mm(this),pi(this,e,i),gm(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,mm(this),Di(this,e,s,t),gm(this)}m(){var e=new Gn;Pe(e,"input_frames_image"),ce(e,"pose_landmarks"),ce(e,"pose_world_landmarks"),ce(e,"face_landmarks"),ce(e,"left_hand_landmarks"),ce(e,"left_hand_world_landmarks"),ce(e,"right_hand_landmarks"),ce(e,"right_hand_world_landmarks");let t=new Vn,n=new Fp;Bn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))_e(s,2,yl(r,0,ta));else{if(!(typeof r=="string"||r instanceof Ci||Iu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");vs(s,2,Lu(r,!1),tr())}})(n,this.j.g());let i=new En;Bn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Yu(i,8,Fp,n),Ce(i,"IMAGE:input_frames_image"),ee(i,"POSE_LANDMARKS:pose_landmarks"),ee(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ee(i,"FACE_LANDMARKS:face_landmarks"),ee(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ee(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ee(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ee(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),ni(e,i),Ul(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{el(s,this.h.poseLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Ur(s),o.push(Zo(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Mt(this,s)})),this.outputPoseSegmentationMasks&&(ee(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Xr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[$r(this,s,!0,!this.D)],Mt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Mt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{el(s,this.h.faceLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Mt(this,s)})),this.outputFaceBlendshapes&&(ce(e,"extra_blendshapes"),ee(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ll(s),o.push(pd(s.g()??[]))),Mt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Mt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{el(s,this.h.leftHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Ur(s),o.push(Zo(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{el(s,this.h.rightHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Ur(s),o.push(Zo(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Mt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ae.prototype.detectForVideo=Ae.prototype.G,Ae.prototype.detect=Ae.prototype.F,Ae.prototype.setOptions=Ae.prototype.o,Ae.createFromModelPath=function(e,t){return ie(Ae,e,{baseOptions:{modelAssetPath:t}})},Ae.createFromModelBuffer=function(e,t){return ie(Ae,e,{baseOptions:{modelAssetBuffer:t}})},Ae.createFromOptions=function(e,t){return ie(Ae,e,t)},Ae.HAND_CONNECTIONS=wd,Ae.POSE_CONNECTIONS=_0,Ae.FACE_LANDMARKS_LIPS=_d,Ae.FACE_LANDMARKS_LEFT_EYE=xd,Ae.FACE_LANDMARKS_LEFT_EYEBROW=yd,Ae.FACE_LANDMARKS_LEFT_IRIS=p0,Ae.FACE_LANDMARKS_RIGHT_EYE=Md,Ae.FACE_LANDMARKS_RIGHT_EYEBROW=bd,Ae.FACE_LANDMARKS_RIGHT_IRIS=m0,Ae.FACE_LANDMARKS_FACE_OVAL=Sd,Ae.FACE_LANDMARKS_CONTOURS=g0,Ae.FACE_LANDMARKS_TESSELATION=v0;jn=class extends zn{constructor(e,t){super(new fi(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ft(e=this.h=new Qg,0,1,t=new Ue)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return Ft(this.h,0,2,yu(e,oe(this.h,ad,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},pi(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Di(this,e,n,t),this.j}m(){var e=new Gn;Pe(e,"input_image"),Pe(e,"norm_rect"),ce(e,"classifications");let t=new Vn;Pi(t,Sx,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ce(n,"IMAGE:input_image"),Ce(n,"NORM_RECT:norm_rect"),ee(n,"CLASSIFICATIONS:classifications"),n.o(t),ni(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=Rx(ux(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};jn.prototype.classifyForVideo=jn.prototype.ta,jn.prototype.classify=jn.prototype.sa,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=function(e,t){return ie(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return ie(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return ie(jn,e,t)};Dn=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect",!0),this.h=new Jg,this.embeddings={embeddings:[]},Ft(e=this.h,0,1,t=new Ue)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){var t=this.h,n=oe(this.h,Hp,2);return n=n?n.clone():new Hp,e.l2Normalize!==void 0?_e(n,1,Ko(e.l2Normalize)):"l2Normalize"in e&&_e(n,1),e.quantize!==void 0?_e(n,2,Ko(e.quantize)):"quantize"in e&&_e(n,2),Ft(t,0,2,n),this.l(e)}za(e,t){return pi(this,e,t),this.embeddings}Aa(e,t,n){return Di(this,e,n,t),this.embeddings}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"norm_rect"),ce(e,"embeddings_out");let t=new Vn;Pi(t,wx,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),ee(n,"EMBEDDINGS:embeddings_out"),n.o(t),ni(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=px(i),this.embeddings=(function(r){return{embeddings:$i(r,fx,1).map((o=>{let a={headIndex:ti(o,3)??0??-1,headName:ln(Ee(o,4))??""??""};var l=o.v;return Ym(l,0|l[At],Gp,tu(o,1))!==void 0?(o=$s(o=oe(o,Gp,tu(o,1),void 0),1,Ei,Ys()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=oe(o,dx,tu(o,2),void 0)?.na()?.h()??l),a})),timestampMs:s0(Qm(r))}})(i),Mt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Dn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Zp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Zp($p(e.quantizedEmbedding),$p(t.quantizedEmbedding))}return e},Dn.prototype.embedForVideo=Dn.prototype.Aa,Dn.prototype.embed=Dn.prototype.za,Dn.prototype.setOptions=Dn.prototype.o,Dn.createFromModelPath=function(e,t){return ie(Dn,e,{baseOptions:{modelAssetPath:t}})},Dn.createFromModelBuffer=function(e,t){return ie(Dn,e,{baseOptions:{modelAssetBuffer:t}})},Dn.createFromOptions=function(e,t){return ie(Dn,e,t)};Tu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Tu.prototype.close=Tu.prototype.close;An=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new fd,this.A=new jg,Ft(this.h,0,3,this.A),Ft(e=this.h,0,1,t=new Ue)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?_e(this.h,2,oa(e.displayNamesLocale)):"displayNamesLocale"in e&&_e(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){Nx(this)}segment(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,vm(this),pi(this,e,i),_m(this)}La(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,vm(this),Di(this,e,s,t),_m(this)}Da(){return this.u}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"norm_rect");let t=new Vn;Pi(t,t0,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),n.o(t),ni(e,n),Ul(this,e),this.outputConfidenceMasks&&(ce(e,"confidence_masks"),ee(n,"CONFIDENCE_MASKS:confidence_masks"),Xr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>$r(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(ce(e,"category_mask"),ee(n,"CATEGORY_MASK:category_mask"),Xr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=$r(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),ce(e,"quality_scores"),ee(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};An.prototype.getLabels=An.prototype.Da,An.prototype.segmentForVideo=An.prototype.La,An.prototype.segment=An.prototype.segment,An.prototype.setOptions=An.prototype.o,An.createFromModelPath=function(e,t){return ie(An,e,{baseOptions:{modelAssetPath:t}})},An.createFromModelBuffer=function(e,t){return ie(An,e,{baseOptions:{modelAssetBuffer:t}})},An.createFromOptions=function(e,t){return ie(An,e,t)};Au=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Au.prototype.close=Au.prototype.close;Ti=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new fd,this.u=new jg,Ft(this.h,0,3,this.u),Ft(e=this.h,0,1,t=new Ue)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){let s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new e0,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new su;vs(r,3,Ko(!0),!1),vs(r,1,Wo(t.keypoint.x),0),vs(r,2,Wo(t.keypoint.y),0),Yo(i,1,xu,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{let a=new Ax;for(r of t.scribble)vs(t=new su,3,Ko(!0),!1),vs(t,1,Wo(r.x),0),vs(t,2,Wo(r.y),0),Yu(a,1,su,t);Yo(i,2,xu,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),pi(this,e,s);t:{try{let a=new Au(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Nl(this)}o=void 0}return o}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"roi_in"),Pe(e,"norm_rect_in");let t=new Vn;Pi(t,t0,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ce(n,"IMAGE:image_in"),Ce(n,"ROI:roi_in"),Ce(n,"NORM_RECT:norm_rect_in"),n.o(t),ni(e,n),Ul(this,e),this.outputConfidenceMasks&&(ce(e,"confidence_masks"),ee(n,"CONFIDENCE_MASKS:confidence_masks"),Xr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>$r(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(ce(e,"category_mask"),ee(n,"CATEGORY_MASK:category_mask"),Xr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=$r(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),ce(e,"quality_scores"),ee(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ti.prototype.segment=Ti.prototype.segment,Ti.prototype.setOptions=Ti.prototype.o,Ti.createFromModelPath=function(e,t){return ie(Ti,e,{baseOptions:{modelAssetPath:t}})},Ti.createFromModelBuffer=function(e,t){return ie(Ti,e,{baseOptions:{modelAssetBuffer:t}})},Ti.createFromOptions=function(e,t){return ie(Ti,e,t)};Kn=class extends zn{constructor(e,t){super(new fi(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ft(e=this.h=new n0,0,1,t=new Ue)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?_e(this.h,2,oa(e.displayNamesLocale)):"displayNamesLocale"in e&&_e(this.h,2),e.maxResults!==void 0?Zi(this.h,3,e.maxResults):"maxResults"in e&&_e(this.h,3),e.scoreThreshold!==void 0?Lt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&_e(this.h,4),e.categoryAllowlist!==void 0?cl(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&_e(this.h,5),e.categoryDenylist!==void 0?cl(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&_e(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},pi(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Di(this,e,n,t),this.j}m(){var e=new Gn;Pe(e,"input_frame_gpu"),Pe(e,"norm_rect"),ce(e,"detections");let t=new Vn;Pi(t,Ex,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ce(n,"IMAGE:input_frame_gpu"),Ce(n,"NORM_RECT:norm_rect"),ee(n,"DETECTIONS:detections"),n.o(t),ni(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Dg(r),this.j.detections.push(r0(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Kn.prototype.detectForVideo=Kn.prototype.G,Kn.prototype.detect=Kn.prototype.F,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=async function(e,t){return ie(Kn,e,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(e,t){return ie(Kn,e,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(e,t){return ie(Kn,e,t)};Eu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};Eu.prototype.close=Eu.prototype.close;Fn=class extends zn{constructor(e,t){super(new fi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ft(e=this.h=new i0,0,1,t=new Ue),this.A=new $g,Ft(this.h,0,3,this.A),this.j=new Yg,Ft(this.h,0,2,this.j),Zi(this.j,4,1),Lt(this.j,2,.5),Lt(this.A,2,.5),Lt(this.h,4,.5)}get baseOptions(){return oe(this.h,Ue,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numPoses"in e&&Zi(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Lt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Lt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Lt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,xm(this),pi(this,e,i),ym(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,xm(this),Di(this,e,s,t),ym(this)}m(){var e=new Gn;Pe(e,"image_in"),Pe(e,"norm_rect"),ce(e,"normalized_landmarks"),ce(e,"world_landmarks"),ce(e,"segmentation_masks");let t=new Vn;Pi(t,Cx,this.h);let n=new En;Bn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ce(n,"IMAGE:image_in"),Ce(n,"NORM_RECT:norm_rect"),ee(n,"NORM_LANDMARKS:normalized_landmarks"),ee(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),ni(e,n),Ul(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=ca(r),this.landmarks.push(Fl(i));Mt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Mt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Ur(r),this.worldLandmarks.push(Zo(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Mt(this,i)})),this.outputSegmentationMasks&&(ee(n,"SEGMENTATION_MASK:segmentation_masks"),Xr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>$r(this,r,!0,!this.u))),Mt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Mt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fn.prototype.detectForVideo=Fn.prototype.G,Fn.prototype.detect=Fn.prototype.F,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=function(e,t){return ie(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return ie(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return ie(Fn,e,t)},Fn.POSE_CONNECTIONS=_0});var y0={};Zv(y0,{createHandDetector:()=>Ox});function Ox({loader:e,wasm:t,model:n},i){return _n.createFromOptions({wasmLoaderPath:e,wasmBinaryPath:t},{baseOptions:{modelAssetPath:n,delegate:"CPU"},canvas:i,runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})}var M0=lp(()=>{x0()});var Zh={"DM Sans":"fonts/dm-sans.woff2",Cormorant:"fonts/cormorant.woff2","Great Vibes":"fonts/great-vibes.woff2","Slide Xia Xing":"fonts/slide-xia-xing.ttf"};var No={worker:"vision/offline-worker.js",loader:"vision/vision_wasm_nosimd_internal.js",wasm:"vision/vision_wasm_nosimd_internal.wasm",model:"vision/hand_landmarker.task"},cp="vision/hand-worker.mjs";async function hp(e){return Promise.allSettled(Object.entries(Zh).map(async([t,n])=>{let i=await e.url(n);if(!i)return;let s=new FontFace(t,`url("${i}")`);document.fonts.add(await s.load())}))}function up(e,t){let n=new Map;async function i(s){if(!e[s])return new URL(t[s]??s,document.baseURI).href;if(!n.has(s)){let{data:r,mime:o}=e[s],a=Uint8Array.fromBase64?.(r)??Uint8Array.from(atob(r),l=>l.charCodeAt(0));n.set(s,URL.createObjectURL(new Blob([a],{type:o})))}return n.get(s)}return{url:i,offline:!0}}var Oo={track1:"audio/jingle-bells.mp3",track2:"audio/silent-night.mp3",track3:"audio/away-in-a-manger.mp3",track4:"audio/o-christmas-tree.mp3"};var ko={rose:["#eb4c88","#ffe0ad"],gold:["#ef913b","#fff3b8"],ice:["#5581fc","#bbf7ff"],aurora:["#4de4c2","#c5a5ff"]},Xs={gold:"#f4c978",rose:"#f7a9bd",ice:"#eaf4ff",champagne:"#efd9b0"},Cr={night:"art/night.webp",snow:"art/snow.webp",cabin:"art/cabin.webp"};var Qv={subtitle:["Gift studio","\u8D3A\u5361\u5DE5\u4F5C\u5BA4"],dedication:["For someone special","\u9001\u7ED9\u7279\u522B\u7684\u4F60"],blessing:["May the quiet glow of Christmas stay with you long after the snow has melted.","\u613F\u5723\u8BDE\u7684\u6696\u5149\u957F\u4F34\u4F60\u5DE6\u53F3\uFF0C\u5373\u4F7F\u51AC\u96EA\u878D\u5316\uFF0C\u5FC3\u4E2D\u4F9D\u7136\u6E29\u67D4\u660E\u4EAE\u3002"],signature:["With love","\u5E26\u7740\u7231"],address:["Dear","\u4EB2\u7231\u7684"],edition:["A Christmas letter","\u4E00\u5C01\u5723\u8BDE\u6765\u4FE1"],settings:["Settings","\u8BBE\u7F6E"],color:["Tree colour","\u5723\u8BDE\u6811\u989C\u8272"],background:["Background","\u80CC\u666F"],music:["Music","\u97F3\u4E50"],rose:["Rose","\u73AB\u7470"],gold:["Gold","\u9999\u69DF\u91D1"],ice:["Ice","\u51B0\u84DD"],aurora:["Aurora","\u6781\u5149"],custom:["Custom","\u81EA\u5B9A\u4E49"],night:["Starlight","\u661F\u591C"],snow:["Snow","\u96EA\u666F"],cabin:["Cabin","\u6728\u5C4B"],track1:["Jingle Bells","\u94C3\u513F\u54CD\u53EE\u5F53"],track2:["Silent Night","\u5E73\u5B89\u591C"],track3:["Away in a Manger","\u9A6C\u69FD\u5723\u5A74"],track4:["O Christmas Tree","\u5723\u8BDE\u6811"],customMusic:["Choose audio\u2026","\u9009\u62E9\u97F3\u9891\u2026"],customBackground:["Choose image\u2026","\u9009\u62E9\u56FE\u7247\u2026"],low:["First colour","\u8D77\u59CB\u989C\u8272"],high:["Second colour","\u672B\u7AEF\u989C\u8272"],camera:["Hand gestures","\u624B\u52BF\u63A7\u5236"],meteor:["Shooting stars","\u6D41\u661F"],openGift:["Click to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],tapGift:["Tap to open your gift","\u70B9\u51FB\u5F00\u542F\u793C\u7269"],ink:["Text colour","\u6587\u5B57\u989C\u8272"],champagne:["Champagne","\u9999\u69DF"],inkGold:["Warm gold","\u6696\u91D1"],inkRose:["Rose","\u73AB\u7470"],inkIce:["Ice white","\u51B0\u767D"],swipeUp:["Swipe up for your letter","\u4E0A\u6ED1\u67E5\u770B\u795D\u798F"],touchHints:["Drag to turn \xB7 Pinch to zoom \xB7 Double-tap to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],cameraTitle:["Turn on hand gestures?","\u542F\u7528\u624B\u52BF\u63A7\u5236\uFF1F"],cameraNote:["Video is processed on this device. Move one hand to orbit or use both hands to resize.","\u89C6\u9891\u4EC5\u5728\u672C\u673A\u5904\u7406\u3002\u79FB\u52A8\u4E00\u53EA\u624B\u53EF\u65CB\u8F6C\uFF0C\u53CC\u624B\u5F00\u5408\u53EF\u7F29\u653E\u3002"],cameraPoses:["Palm to scatter, fist to gather, peace sign for a heart, point to select a photo.","\u5F20\u624B\u6563\u5F00\uFF0C\u63E1\u62F3\u805A\u62E2\uFF0C\u6BD4\u8036\u53D8\u6210\u7231\u5FC3\uFF0C\u4F38\u51FA\u98DF\u6307\u9009\u62E9\u7167\u7247\u3002"],enable:["Enable camera","\u542F\u7528\u6444\u50CF\u5934"],stop:["Stop camera","\u5173\u95ED\u6444\u50CF\u5934"],starting:["Starting camera\u2026","\u6B63\u5728\u542F\u52A8\u6444\u50CF\u5934\u2026"],ready:["Hand gestures active","\u624B\u52BF\u63A7\u5236\u5DF2\u5F00\u542F"],cameraFile:["For hand gestures, open the tree launcher (Everlight.exe or Everlight.app) in the extracted folder. You can use your mouse here.","\u8981\u4F7F\u7528\u624B\u52BF\uFF0C\u8BF7\u6253\u5F00\u89E3\u538B\u6587\u4EF6\u5939\u4E2D\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF08Everlight.exe \u6216 Everlight.app\uFF09\u3002\u5F53\u524D\u9875\u9762\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],cameraDenied:["Camera access was blocked. Allow it in your browser and system settings, or keep using your mouse.","\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u548C\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnavailable:["The camera could not open. Check that it is connected and free, or keep using your mouse.","\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\u3002\u8BF7\u68C0\u67E5\u662F\u5426\u5DF2\u8FDE\u63A5\u6216\u88AB\u5360\u7528\uFF0C\u4E5F\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraUnsupported:["This browser cannot request a camera here. Open the tree launcher for an extracted gift, or keep using your mouse.","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5728\u6B64\u7533\u8BF7\u6444\u50CF\u5934\u6743\u9650\u3002\u8BF7\u4F7F\u7528\u89E3\u538B\u540E\u7684\u5723\u8BDE\u6811\u542F\u52A8\u5668\uFF0C\u6216\u7EE7\u7EED\u4F7F\u7528\u9F20\u6807\u3002"],cameraModelError:["Hand tracking could not start. Check that the entire gift is extracted. You can keep using your mouse.","\u65E0\u6CD5\u542F\u52A8\u624B\u52BF\u8BC6\u522B\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B8C\u6574\u89E3\u538B\u793C\u7269\u3002\u4F60\u4ECD\u53EF\u4F7F\u7528\u9F20\u6807\u3002"],play:["Play music","\u64AD\u653E\u97F3\u4E50"],pause:["Pause music","\u6682\u505C\u97F3\u4E50"],muteError:["Audio could not be played.","\u65E0\u6CD5\u64AD\u653E\u8BE5\u97F3\u9891\u3002"],heart:["Heart","\u7231\u5FC3"],burst:["Scatter","\u6563\u5F00"],gather:["Gather","\u805A\u62E2"],reset:["Reset view","\u91CD\u7F6E\u89C6\u89D2"],close:["Close","\u5173\u95ED"],previous:["Previous photo","\u4E0A\u4E00\u5F20\u7167\u7247"],next:["Next photo","\u4E0B\u4E00\u5F20\u7167\u7247"],photo:["Photo","\u7167\u7247"],hints:["Drag to orbit \xB7 Scroll to zoom \xB7 Double-click to scatter","\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u6563\u5F00"],replay:["Replay","\u91CD\u64AD"],skip:["Skip animation","\u8DF3\u8FC7\u52A8\u753B"],webgl:["The tree needs WebGL 2. Your letter is still here.","\u5723\u8BDE\u6811\u9700\u8981 WebGL 2\uFF0C\u4ECD\u53EF\u9605\u8BFB\u8D3A\u5361\u3002"],credit:["Made by Jingluoyun","Jingluoyun \u51FA\u54C1"],back:["Back to studio","\u8FD4\u56DE\u5DE5\u4F5C\u5BA4"],licenses:["Licences","\u8BB8\u53EF\u534F\u8BAE"]};function Bo(e,t){return Qv[t]?.[e==="zh"?1:0]??""}function dp(e){let t=e.language;return[{role:"title",text:"Merry Christmas"},{role:"to",text:e.to?t==="zh"?`\u4EB2\u7231\u7684${e.to}\uFF1A`:`Dear ${e.to},`:Bo(t,"dedication")},{role:"message",text:e.message||Bo(t,"blessing")},{role:"from",text:e.signature||Bo(t,"signature")}]}var Qh=(e,t)=>typeof e=="string"?e.normalize("NFC").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/gu,"").trim().slice(0,t):"",Jh=(e,t)=>typeof t=="string"&&Object.hasOwn(e,t),Jv=["star","heart","snowflake","custom"];function Rr(e={}){let t=Array.isArray(e.shape)?e.shape.slice(0,5184).filter(s=>Array.isArray(s)&&s.length===2&&s.every(r=>Number.isFinite(r)&&Math.abs(r)<=1)):[],n=Jv.includes(e.topper)&&(e.topper!=="custom"||t.length)?e.topper:"heart",i=Array.isArray(e.colors)&&e.colors.length===2&&e.colors.every(s=>/^#[0-9a-f]{6}$/i.test(s))?[...e.colors]:ko.rose;return{version:1,language:e.language==="zh"?"zh":"en",to:Qh(e.to,64),message:Qh(e.message,600),signature:Qh(e.signature,64),topper:n,shape:t,colors:i,palette:Jh(ko,e.palette)?e.palette:e.palette==="custom"?"custom":"rose",background:Jh(Cr,e.background)||e.background==="custom"?e.background:"night",track:Jh(Oo,e.track)||e.track==="custom"?e.track:"track1",ink:typeof e.ink=="string"&&/^#[0-9a-f]{6}$/i.test(e.ink)?e.ink.toLowerCase():Xs.gold,photos:Array.isArray(e.photos)?e.photos.filter(s=>/^photo-\d+$/u.test(s)):[]}}function b0(e){e?.getTracks().forEach(t=>t.stop())}var kl=class{constructor(t,n,i,s){this.video=t,this.resolveSource=n,this.onState=i,this.onHands=s,this.closed=!1,this.pending=!1,this.lastFrame=-1/0}async start(){if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.fail("cameraUnsupported");let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},facingMode:"user"}})}catch(n){let i=n.name==="NotAllowedError"||n.name==="SecurityError";return this.fail(i?"cameraDenied":"cameraUnavailable")}if(this.closed)return b0(t);this.stream=t,this.video.srcObject=t,t.getVideoTracks()[0]?.addEventListener("ended",()=>this.fail("cameraUnavailable"),{once:!0}),this.timer=setTimeout(()=>this.fail("cameraUnavailable"),15e3);try{await this.video.play()}catch{return this.fail("cameraUnavailable")}if(!this.closed){clearTimeout(this.timer);try{this.source=await this.resolveSource()}catch{return this.fail("cameraModelError")}this.closed||this.startWorker()}}startWorker(){try{let t=new Worker(this.source.worker);this.worker=t,this.timer=setTimeout(()=>this.useMainThread(),12e3),t.addEventListener("error",()=>this.useMainThread()),t.addEventListener("message",({data:n})=>{this.worker!==t||this.closed||(n.type==="ready"?(clearTimeout(this.timer),this.queueFrame()):n.type==="frame"?(clearTimeout(this.timer),this.pending=!1,this.deliver(n.hands,n.time)):n.type==="error"&&this.useMainThread())}),t.postMessage({type:"init",assets:this.source.settings})}catch{this.useMainThread()}}async useMainThread(){if(!(this.closed||this.usingMainThread)){this.usingMainThread=!0,this.worker?.terminate(),this.worker=void 0,this.cancelFrame(),clearTimeout(this.timer),this.pending=!1,this.timer=setTimeout(()=>this.fail("cameraModelError"),2e4);try{let{createHandDetector:t}=await Promise.resolve().then(()=>(M0(),y0));if(this.closed)return;let n=await t(this.source.settings,document.createElement("canvas"));if(this.closed)return n.close();this.detector=n,clearTimeout(this.timer),this.queueFrame()}catch{this.fail("cameraModelError")}}}deliver(t,n){this.ready||(this.ready=!0,this.onState("ready")),performance.now()-n<220&&this.onHands(t,n)}queueFrame(){let t=n=>{if(this.closed)return;let i=this.detector?80:32;!this.pending&&this.video.readyState>=2&&n-this.lastFrame>=i&&!document.hidden&&this.processFrame(n),!this.closed&&(this.worker||this.detector)&&this.queueFrame()};this.callback=this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(t):requestAnimationFrame(t)}processFrame(t){if(this.lastFrame=t,this.detector){try{let{landmarks:i}=this.detector.detectForVideo(this.video,t);this.deliver(i,t)}catch{this.fail("cameraModelError")}return}let n=this.worker;n&&(this.pending=!0,this.timer=setTimeout(()=>this.useMainThread(),5e3),this.sendFrame(n,t))}async sendFrame(t,n){let i;try{if(i=await createImageBitmap(this.video),this.closed||this.worker!==t)return;t.postMessage({type:"frame",bitmap:i,time:n},[i]),i=void 0}catch{this.worker===t&&this.useMainThread()}finally{i?.close()}}cancelFrame(){this.callback!==void 0&&(this.video.cancelVideoFrameCallback?this.video.cancelVideoFrameCallback(this.callback):cancelAnimationFrame(this.callback),this.callback=void 0)}fail(t){this.closed||(this.stop(),this.onState(t))}stop(){this.closed||(this.closed=!0,clearTimeout(this.timer),this.cancelFrame(),this.worker?.terminate(),b0(this.stream),this.video.srcObject===this.stream&&(this.video.srcObject=null),this.detector?.close())}};var Ji=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function S0(e,t,n){let i=t.x-e.x,s=t.y-e.y,r=(t.z??0)-(e.z??0),o=n.x-t.x,a=n.y-t.y,l=(n.z??0)-(t.z??0),c=Math.hypot(i,s,r)*Math.hypot(o,a,l);return c?(i*o+s*a+r*l)/c:-1}function Bx(e){if(!e||e.length!==21)return null;let t=e[0],n=Ji(e[5],e[17]),i=Ji(t,e[9]);if(i<.025)return null;let[s,r,o,a]=[5,9,13,17].map(c=>{let[h,f,u,d]=e.slice(c,c+4);return S0(h,f,d)>.54&&S0(f,u,d)>.36&&Ji(t,d)>Ji(t,f)+i*.12}),l=Ji(e[8],e[12])>n*.29;return s&&r&&o&&a?"palm":s&&r&&!o&&!a&&l?"peace":s&&!r&&!o&&!a?"point":!s&&!r&&!o&&!a&&[8,12,16,20].every(c=>Ji(e[c],e[9])<i*.9)?"fist":null}var ua=class{constructor(t){this.trigger=t,this.reset()}reset(){this.pose=null,this.since=0,this.sent=!1,this.previous=null}update(t,n){this.previous!==null&&n-this.previous>200&&this.reset(),this.previous=n,t!==this.pose&&(this.pose=t,this.since=n,this.sent=!1),t&&!this.sent&&n-this.since>=300&&(this.sent=!0,this.trigger(t))}},w0=200,kx=.035,zx=e=>Math.max(0,Math.min(1,e));function T0(e){let t=[0,5,9,13,17];return{x:1-t.reduce((n,i)=>n+e[i].x,0)/t.length,y:t.reduce((n,i)=>n+e[i].y,0)/t.length}}var zl=class{constructor({onPose:t,onOrbit:n,onScale:i,onLost:s}){this.hold=new ua(t),this.onOrbit=n,this.onScale=i,this.onLost=s,this.reset()}reset(){this.lastSample=null,this.topology=0,this.topologySince=0,this.reanchor()}reanchor(){this.anchor=this.center=null,this.span=null,this.movingUntil=0,this.pointTarget=this.cursor=null,this.lastPose=this.firedPose=null,this.hold.reset()}receive(t,n,i,s){this.lastSample!==null&&n-this.lastSample>w0&&this.lose();let r=t.filter(f=>f.length===21),o=Math.min(r.length,2);if(this.lastSample=n,o!==this.topology&&(this.reanchor(),this.topology=o,this.topologySince=n,o||this.onLost()),!o||n-this.topologySince<65)return;let a=T0(r[0]);if(o===2){let f=Math.max(.1,Ji(a,T0(r[1])));!s&&this.span&&Math.abs(Math.log(f/this.span))>.025&&(this.onScale(f/this.span),this.span=f),this.span??=f;return}let l=Bx(r[0]),c=i&&l==="point";if(l!==this.lastPose&&(this.firedPose=null),this.lastPose=l,this.anchor??=a,this.center??=a,Ji(a,this.anchor)>kx){let f=n<this.movingUntil?this.center:this.anchor;!c&&!s&&this.onOrbit(a.x-f.x,a.y-f.y),this.anchor=a,this.movingUntil=n+110}else n<this.movingUntil&&Ji(a,this.center)>.009&&(!c&&!s&&this.onOrbit(a.x-this.center.x,a.y-this.center.y),this.anchor=a,this.movingUntil=n+110);this.center=a;let h=n>=this.movingUntil&&l!=="point"&&l!==this.firedPose;if(this.hold.update(h?l:null,n),this.hold.sent&&(this.firedPose=l),c){let f=r[0][8],u=d=>zx((d-.12)/.76);this.pointTarget={x:u(1-f.x),y:u(f.y)}}else this.pointTarget=this.cursor=null}lose(){this.reset(),this.onLost()}frame(t,n){if(this.lastSample!==null&&t-this.lastSample>w0&&this.lose(),!this.pointTarget)return null;this.cursor??={...this.pointTarget};let i=1-Math.exp(-n*23);return this.cursor.x+=(this.pointTarget.x-this.cursor.x)*i,this.cursor.y+=(this.pointTarget.y-this.cursor.y)*i,this.cursor}};var q0=0,tf=1,Y0=2;var Na=1,$0=2,Eo=3,rs=0,Sn=1,Rn=2,si=0,ur=1,gn=2,ef=3,nf=4,Z0=5;var Is=100,Q0=101,J0=102,j0=103,K0=104,t1=200,e1=201,n1=202,i1=203,hc=204,uc=205,s1=206,r1=207,o1=208,a1=209,l1=210,c1=211,h1=212,u1=213,d1=214,dc=0,fc=1,pc=2,dr=3,mc=4,gc=5,vc=6,_c=7,sf=0,f1=1,p1=2,xi=0,rf=1,of=2,af=3,lf=4,cf=5,hf=6,uf=7;var df=300,Bs=301,gr=302,Hc=303,Wc=304,Oa=306,xc=1e3,Ni=1001,yc=1002,Ge=1003,m1=1004;var Ba=1005;var cn=1006,Xc=1007;var ks=1008;var Qn=1009,ff=1010,pf=1011,Co=1012,qc=1013,yi=1014,Mi=1015,ri=1016,Yc=1017,$c=1018,Ro=1020,mf=35902,gf=35899,vf=1021,_f=1022,oi=1023,Oi=1026,zs=1027,xf=1028,Zc=1029,vr=1030,Qc=1031;var Jc=1033,ka=33776,za=33777,Va=33778,Ga=33779,jc=35840,Kc=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,rh=37488,oh=37489,ah=37490,lh=37491,ch=37808,hh=37809,uh=37810,dh=37811,fh=37812,ph=37813,mh=37814,gh=37815,vh=37816,_h=37817,xh=37818,yh=37819,Mh=37820,bh=37821,Sh=36492,wh=36494,Th=36495,Ah=36283,Eh=36284,Ch=36285,Rh=36286;var _a=2300,Mc=2301,cc=2302,qd=2303,Yd=2400,$d=2401,Zd=2402;var g1=3200;var v1=0,_1=1,ls="",Xn="srgb",fr="srgb-linear",xa="linear",de="srgb";var hr=7680;var Qd=519,x1=512,y1=513,M1=514,Ih=515,b1=516,S1=517,Ph=518,w1=519,Jd=35044,Lh=35048;var Io="300 es",_i=2e3,ya=2001;function Vx(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Gx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ma(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function T1(){let e=Ma("canvas");return e.style.display="block",e}var A0={},So=null;function yf(...e){let t="THREE."+e.shift();So?So("log",t,...e):console.log(t,...e)}function A1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Bt(...e){e=A1(e);let t="THREE."+e.shift();if(So)So("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ot(...e){e=A1(e);let t="THREE."+e.shift();if(So)So("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ba(...e){let t=e.join(" ");t in A0||(A0[t]=!0,Bt(...e))}function E1(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var C1={[dc]:fc,[pc]:vc,[mc]:_c,[dr]:gc,[fc]:dc,[vc]:pc,[_c]:mc,[gc]:dr},os=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],E0=1234567,ga=Math.PI/180,wo=180/Math.PI;function Po(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function Jt(e,t,n){return Math.max(t,Math.min(n,e))}function Mf(e,t){return(e%t+t)%t}function Hx(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Wx(e,t,n){return e!==t?(n-e)/(t-e):0}function va(e,t,n){return(1-n)*e+n*t}function Xx(e,t,n,i){return va(e,t,1-Math.exp(-n*i))}function qx(e,t=1){return t-Math.abs(Mf(e,t*2)-t)}function Yx(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function $x(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Zx(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Qx(e,t){return e+Math.random()*(t-e)}function Jx(e){return e*(.5-Math.random())}function jx(e){e!==void 0&&(E0=e);let t=E0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kx(e){return e*ga}function ty(e){return e*wo}function ey(e){return(e&e-1)===0&&e!==0}function ny(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function iy(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function sy(e,t,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*g,l*d,a*c);break;case"YXY":e.set(l*d,a*h,l*g,a*c);break;case"ZYZ":e.set(l*g,l*d,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Mn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var _r={DEG2RAD:ga,RAD2DEG:wo,generateUUID:Po,clamp:Jt,euclideanModulo:Mf,mapLinear:Hx,inverseLerp:Wx,lerp:va,damp:Xx,pingpong:qx,smoothstep:Yx,smootherstep:$x,randInt:Zx,randFloat:Qx,randFloatSpread:Jx,seededRandom:jx,degToRad:Kx,radToDeg:ty,isPowerOfTwo:ey,ceilPowerOfTwo:ny,floorPowerOfTwo:iy,setQuaternionFromProperEuler:sy,normalize:Mn,denormalize:Mo},Ht=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Jt(this.x,t.x,n.x),this.y=Jt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Jt(this.x,t,n),this.y=Jt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);p=Math.sin(p*y)/T,a=Math.sin(a*y)/T,l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+_*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+g*a,f=f*p+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[n]=a*g+h*f+l*d-c*u,t[n+1]=l*g+h*u+c*f-a*d,t[n+2]=c*g+h*d+a*u-l*f,t[n+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-n;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(C0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(C0.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Jt(this.x,t.x,n.x),this.y=Jt(this.y,t.y,n.y),this.z=Jt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Jt(this.x,t,n),this.y=Jt(this.y,t,n),this.z=Jt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Td.copy(this).projectOnVector(t),this.sub(Td)}reflect(t){return this.sub(Td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Td=new F,C0=new Bi,Xt=class e{constructor(t,n,i,s,r,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],T=s[4],w=s[7],C=s[2],S=s[5],R=s[8];return r[0]=o*_+a*y+l*C,r[3]=o*m+a*T+l*S,r[6]=o*p+a*w+l*R,r[1]=c*_+h*y+f*C,r[4]=c*m+h*T+f*S,r[7]=c*p+h*w+f*R,r[2]=u*_+d*y+g*C,r[5]=u*m+d*T+g*S,r[8]=u*p+d*w+g*R,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=n*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*n-s*l)*_,t[5]=(s*r-a*n)*_,t[6]=d*_,t[7]=(i*l-c*n)*_,t[8]=(o*n-i*r)*_,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Ad.makeScale(t,n)),this}rotate(t){return this.premultiply(Ad.makeRotation(-t)),this}translate(t,n){return this.premultiply(Ad.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ad=new Xt,R0=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ry(){let e={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=bo(s.r),s.g=bo(s.g),s.b=bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ba("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ba("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[fr]:{primaries:t,whitePoint:i,transfer:xa,toXYZ:R0,fromXYZ:I0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:i,transfer:de,toXYZ:R0,fromXYZ:I0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),e}var ne=ry();function ss(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function bo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var lo,bc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lo===void 0&&(lo=Ma("canvas")),lo.width=t.width,lo.height=t.height;let s=lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ma("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ss(n[i]/255)*255):n[i]=ss(n[i]);return{data:n,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},oy=0,To=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ed(s[o].image)):r.push(Ed(s[o]))}else r=Ed(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Ed(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?bc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var ay=0,Cd=new F,Cn=class e extends os{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ni,s=Ni,r=cn,o=ks,a=oi,l=Qn,c=e.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Po(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cd).x}get height(){return this.source.getSize(Cd).y}get depth(){return this.source.getSize(Cd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Bt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Bt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xc:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xc:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=df;Cn.DEFAULT_ANISOTROPY=1;var Re=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(c+1)/2,w=(d+1)/2,C=(p+1)/2,S=(h+u)/4,R=(f+_)/4,x=(g+m)/4;return T>w&&T>C?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=R/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=x/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=x/r),this.set(i,s,r,n),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Jt(this.x,t.x,n.x),this.y=Jt(this.y,t.y,n.y),this.z=Jt(this.z,t.z,n.z),this.w=Jt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Jt(this.x,t,n),this.y=Jt(this.y,t,n),this.z=Jt(this.z,t,n),this.w=Jt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends os{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Re(0,0,t,n),this.scissorTest=!1,this.viewport=new Re(0,0,t,n),this.textures=[];let s={width:t,height:n,depth:i.depth},r=new Cn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new To(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Sc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Sa=class extends Cn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends Cn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class e{constructor(t,n,i,s,r,o,a,l,c,h,f,u,d,g,_,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,f,u,d,g,_,m)}set(t,n,i,s,r,o,a,l,c,h,f,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let n=this.elements,i=t.elements,s=1/co.setFromMatrixColumn(t,0).length(),r=1/co.setFromMatrixColumn(t,1).length(),o=1/co.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,_=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=d+g*c,n[5]=u-_*c,n[9]=-a*l,n[2]=_-u*c,n[6]=g+d*c,n[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,_=c*f;n[0]=u+_*a,n[4]=g*a-d,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=d*a-g,n[6]=_+u*a,n[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,_=c*f;n[0]=u-_*a,n[4]=-o*f,n[8]=g+d*a,n[1]=d+g*a,n[5]=o*h,n[9]=_-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,_=a*f;n[0]=l*h,n[4]=g*c-d,n[8]=u*c+_,n[1]=l*f,n[5]=_*c+u,n[9]=d*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=_-u*f,n[8]=g*f+d,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=d*f+g,n[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,_=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=u*f+_,n[5]=o*h,n[9]=d*f-g,n[2]=g*f-d,n[6]=a*h,n[10]=_*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ly,t,cy)}lookAt(t,n,i){let s=this.elements;return Hn.subVectors(t,n),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Ss.crossVectors(i,Hn),Ss.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Ss.crossVectors(i,Hn)),Ss.normalize(),Vl.crossVectors(Hn,Ss),s[0]=Ss.x,s[4]=Vl.x,s[8]=Hn.x,s[1]=Ss.y,s[5]=Vl.y,s[9]=Hn.y,s[2]=Ss.z,s[6]=Vl.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],T=i[7],w=i[11],C=i[15],S=s[0],R=s[4],x=s[8],b=s[12],W=s[1],E=s[5],O=s[9],N=s[13],G=s[2],H=s[6],k=s[10],z=s[14],it=s[3],K=s[7],ft=s[11],pt=s[15];return r[0]=o*S+a*W+l*G+c*it,r[4]=o*R+a*E+l*H+c*K,r[8]=o*x+a*O+l*k+c*ft,r[12]=o*b+a*N+l*z+c*pt,r[1]=h*S+f*W+u*G+d*it,r[5]=h*R+f*E+u*H+d*K,r[9]=h*x+f*O+u*k+d*ft,r[13]=h*b+f*N+u*z+d*pt,r[2]=g*S+_*W+m*G+p*it,r[6]=g*R+_*E+m*H+p*K,r[10]=g*x+_*O+m*k+p*ft,r[14]=g*b+_*N+m*z+p*pt,r[3]=y*S+T*W+w*G+C*it,r[7]=y*R+T*E+w*H+C*K,r[11]=y*x+T*O+w*k+C*ft,r[15]=y*b+T*N+w*z+C*pt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15],y=l*d-c*u,T=a*d-c*f,w=a*u-l*f,C=o*d-c*h,S=o*u-l*h,R=o*f-a*h;return n*(_*y-m*T+p*w)-i*(g*y-m*C+p*S)+s*(g*T-_*C+p*R)-r*(g*w-_*S+m*R)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=n*a-i*o,T=n*l-s*o,w=n*c-r*o,C=i*l-s*a,S=i*c-r*a,R=s*c-r*l,x=h*_-f*g,b=h*m-u*g,W=h*p-d*g,E=f*m-u*_,O=f*p-d*_,N=u*p-d*m,G=y*N-T*O+w*E+C*W-S*b+R*x;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=(a*N-l*O+c*E)*H,t[1]=(s*O-i*N-r*E)*H,t[2]=(_*R-m*S+p*C)*H,t[3]=(u*S-f*R-d*C)*H,t[4]=(l*W-o*N-c*b)*H,t[5]=(n*N-s*W+r*b)*H,t[6]=(m*w-g*R-p*T)*H,t[7]=(h*R-u*w+d*T)*H,t[8]=(o*O-a*W+c*x)*H,t[9]=(i*W-n*O-r*x)*H,t[10]=(g*S-_*w+p*y)*H,t[11]=(f*w-h*S-d*y)*H,t[12]=(a*b-o*E-l*x)*H,t[13]=(n*E-i*b+s*x)*H,t[14]=(_*T-g*C-m*y)*H,t[15]=(h*C-f*T+u*y)*H,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,_=o*h,m=o*f,p=a*f,y=l*c,T=l*h,w=l*f,C=i.x,S=i.y,R=i.z;return s[0]=(1-(_+p))*C,s[1]=(d+w)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(u+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+T)*R,s[9]=(m-y)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),n.identity(),this;let o=co.set(s[0],s[1],s[2]).length(),a=co.set(s[4],s[5],s[6]).length(),l=co.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,n.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,n,i,s,r,o,a=_i,l=!1){let c=this.elements,h=2*r/(n-t),f=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ya)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=_i,l=!1){let c=this.elements,h=2/(n-t),f=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===_i)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ya)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},co=new F,mi=new Ve,ly=new F(0,0,0),cy=new F(1,1,1),Ss=new F,Vl=new F,Hn=new F,P0=new Ve,L0=new Bi,ki=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return P0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(P0,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return L0.setFromEuler(this),this.setFromQuaternion(L0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hy=0,D0=new F,ho=new Bi,ji=new Ve,Gl=new F,da=new F,uy=new F,dy=new Bi,F0=new F(1,0,0),U0=new F(0,1,0),N0=new F(0,0,1),O0={type:"added"},fy={type:"removed"},uo={type:"childadded",child:null},Rd={type:"childremoved",child:null},qn=class e extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new ki,i=new Bi,s=new F(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return ho.setFromAxisAngle(t,n),this.quaternion.multiply(ho),this}rotateOnWorldAxis(t,n){return ho.setFromAxisAngle(t,n),this.quaternion.premultiply(ho),this}rotateX(t){return this.rotateOnAxis(F0,t)}rotateY(t){return this.rotateOnAxis(U0,t)}rotateZ(t){return this.rotateOnAxis(N0,t)}translateOnAxis(t,n){return D0.copy(t).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(F0,t)}translateY(t){return this.translateOnAxis(U0,t)}translateZ(t){return this.translateOnAxis(N0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Gl.copy(t):Gl.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(da,Gl,this.up):ji.lookAt(Gl,da,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),ho.setFromRotationMatrix(ji),this.quaternion.premultiply(ho.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(O0),uo.child=t,this.dispatchEvent(uo),uo.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(fy),Rd.child=t,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(O0),uo.child=t,this.dispatchEvent(uo),uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,uy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,dy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};qn.DEFAULT_UP=new F(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var is=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},py={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=n.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(py)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new is;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},R1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function Id(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ae=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ne.workingColorSpace){return this.r=t,this.g=n,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ne.workingColorSpace){if(t=Mf(t,1),n=Jt(n,0,1),i=Jt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Id(o,r,t+1/3),this.g=Id(o,r,t),this.b=Id(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,n=Xn){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Xn){let i=R1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return ne.workingToColorSpace(fn.copy(this),t),Math.round(Jt(fn.r*255,0,255))*65536+Math.round(Jt(fn.g*255,0,255))*256+Math.round(Jt(fn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ne.workingColorSpace){ne.workingToColorSpace(fn.copy(this),n);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ne.workingColorSpace){return ne.workingToColorSpace(fn.copy(this),n),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Xn){ne.workingToColorSpace(fn.copy(this),t);let n=fn.r,i=fn.g,s=fn.b;return t!==Xn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+n,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ws),t.getHSL(Hl);let i=va(ws.h,Hl.h,n),s=va(ws.s,Hl.s,n),r=va(ws.l,Hl.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ae;ae.NAMES=R1;var Ps=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},gi=new F,Ki=new F,Pd=new F,ts=new F,fo=new F,po=new F,B0=new F,Ld=new F,Dd=new F,Fd=new F,Ud=new Re,Nd=new Re,Od=new Re,Rs=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),gi.subVectors(t,n),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){gi.subVectors(s,n),Ki.subVectors(i,n),Pd.subVectors(t,n);let o=gi.dot(gi),a=gi.dot(Ki),l=gi.dot(Pd),c=Ki.dot(Ki),h=Ki.dot(Pd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return Ud.setScalar(0),Nd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(t,n),Nd.fromBufferAttribute(t,i),Od.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ud,r.x),o.addScaledVector(Nd,r.y),o.addScaledVector(Od,r.z),o}static isFrontFacing(t,n,i,s){return gi.subVectors(i,n),Ki.subVectors(t,n),gi.cross(Ki).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),gi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),po.subVectors(r,i),Ld.subVectors(t,i);let l=fo.dot(Ld),c=po.dot(Ld);if(l<=0&&c<=0)return n.copy(i);Dd.subVectors(t,s);let h=fo.dot(Dd),f=po.dot(Dd);if(h>=0&&f<=h)return n.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(fo,o);Fd.subVectors(t,r);let d=fo.dot(Fd),g=po.dot(Fd);if(g>=0&&d<=g)return n.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(po,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return B0.subVectors(r,s),a=(f-h)/(f-h+(d-g)),n.copy(s).addScaledVector(B0,a);let p=1/(m+_+u);return o=_*p,a=u*p,n.copy(i).addScaledVector(fo,o).addScaledVector(po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ls=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(vi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=vi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(t.matrixWorld),this.union(Wl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),Xl.subVectors(this.max,fa),mo.subVectors(t.a,fa),go.subVectors(t.b,fa),vo.subVectors(t.c,fa),Ts.subVectors(go,mo),As.subVectors(vo,go),or.subVectors(mo,vo);let n=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-or.z,or.y,Ts.z,0,-Ts.x,As.z,0,-As.x,or.z,0,-or.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-or.y,or.x,0];return!Bd(n,mo,go,vo,Xl)||(n=[1,0,0,0,1,0,0,0,1],!Bd(n,mo,go,vo,Xl))?!1:(ql.crossVectors(Ts,As),n=[ql.x,ql.y,ql.z],Bd(n,mo,go,vo,Xl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new F,new F,new F,new F,new F,new F,new F,new F],vi=new F,Wl=new Ls,mo=new F,go=new F,vo=new F,Ts=new F,As=new F,or=new F,fa=new F,Xl=new F,ql=new F,ar=new F;function Bd(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){ar.fromArray(e,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=n.dot(ar),h=i.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new F,Yl=new Ht,my=0,Zt=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:my++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Jd,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Yl.fromBufferAttribute(this,n),Yl.applyMatrix3(t),this.setXY(n,Yl.x,Yl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyMatrix3(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyMatrix4(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.applyNormalMatrix(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)qe.fromBufferAttribute(this,n),qe.transformDirection(t),this.setXYZ(n,qe.x,qe.y,qe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Mo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Mo(n,this.array)),n}setX(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Mo(n,this.array)),n}setY(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Mo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Mo(n,this.array)),n}setW(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),s=Mn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jd&&(t.usage=this.usage),t}};var Ta=class extends Zt{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Aa=class extends Zt{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var mn=class extends Zt{constructor(t,n,i){super(new Float32Array(t),n,i)}},gy=new Ls,pa=new F,kd=new F,pr=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):gy.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let n=pa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(kd)),this.expandByPoint(pa.copy(t.center).sub(kd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vy=0,ii=new Ve,zd=new qn,_o=new F,Wn=new Ls,ma=new Ls,sn=new F,xe=class e extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vx(t)?Aa:Ta)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,n,i){return ii.makeTranslation(t,n,i),this.applyMatrix4(ii),this}scale(t,n,i){return ii.makeScale(t,n,i),this.applyMatrix4(ii),this}lookAt(t){return zd.lookAt(t),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Wn.min,ma.min),Wn.expandByPoint(sn),sn.addVectors(Wn.max,ma.max),Wn.expandByPoint(sn)):(Wn.expandByPoint(ma.min),Wn.expandByPoint(ma.max))}Wn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(_o.fromBufferAttribute(t,c),sn.add(_o)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new F,l[x]=new F;let c=new F,h=new F,f=new F,u=new Ht,d=new Ht,g=new Ht,_=new F,m=new F;function p(x,b,W){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,W),u.fromBufferAttribute(r,x),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,W),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[x].add(_),a[b].add(_),a[W].add(_),l[x].add(m),l[b].add(m),l[W].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let x=0,b=y.length;x<b;++x){let W=y[x],E=W.start,O=W.count;for(let N=E,G=E+O;N<G;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let T=new F,w=new F,C=new F,S=new F;function R(x){C.fromBufferAttribute(s,x),S.copy(C);let b=a[x];T.copy(b),T.sub(C.multiplyScalar(C.dot(b))).normalize(),w.crossVectors(S,b);let E=w.dot(l[x])<0?-1:1;o.setXYZW(x,T.x,T.y,T.z,E)}for(let x=0,b=y.length;x<b;++x){let W=y[x],E=W.start,O=W.count;for(let N=E,G=E+O;N<G;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)sn.fromBufferAttribute(t,n),sn.normalize(),t.setXYZ(n,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Zt(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _y=0,Ds=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=ur,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Bt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Bt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new F,Vd=new F,$l=new F,Es=new F,Gd=new F,Zl=new F,Hd=new F,Ea=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ns.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,n),ns.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Vd.copy(t).add(n).multiplyScalar(.5),$l.copy(n).sub(t).normalize(),Es.copy(this.origin).sub(Vd);let r=t.distanceTo(n)*.5,o=-this.direction.dot($l),a=Es.dot(this.direction),l=-Es.dot($l),c=Es.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vd).addScaledVector($l,u),d}intersectSphere(t,n){ns.subVectors(t.center,this.origin);let i=ns.dot(this.direction),s=ns.dot(ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,n,i,s,r){Gd.subVectors(n,t),Zl.subVectors(i,t),Hd.crossVectors(Gd,Zl);let o=this.direction.dot(Hd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Es.subVectors(this.origin,t);let l=a*this.direction.dot(Zl.crossVectors(Es,Zl));if(l<0)return null;let c=a*this.direction.dot(Gd.cross(Es));if(c<0||l+c>o)return null;let h=-a*Es.dot(Hd);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},k0=new Ve,lr=new Ea,Ql=new pr,z0=new F,Jl=new F,jl=new F,Kl=new F,Wd=new F,tc=new F,V0=new F,ec=new F,Ne=class extends qn{constructor(t=new xe,n=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Wd.fromBufferAttribute(f,t),o?tc.addScaledVector(Wd,h):tc.addScaledVector(Wd.sub(n),h))}n.add(tc)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Ql.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Ql,z0)===null||lr.origin.distanceToSquared(z0)>(t.far-t.near)**2))&&(k0.copy(r).invert(),lr.copy(t.ray).applyMatrix4(k0),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,lr)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let w=y,C=T;w<C;w+=3){let S=a.getX(w),R=a.getX(w+1),x=a.getX(w+2);s=nc(this,p,t,i,c,h,f,S,R,x),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),T=a.getX(m+1),w=a.getX(m+2);s=nc(this,o,t,i,c,h,f,y,T,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=y,C=T;w<C;w+=3){let S=w,R=w+1,x=w+2;s=nc(this,p,t,i,c,h,f,S,R,x),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=m,T=m+1,w=m+2;s=nc(this,o,t,i,c,h,f,y,T,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function xy(e,t,n,i,s,r,o,a){let l;if(t.side===Sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;ec.copy(a),ec.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ec);return c<n.near||c>n.far?null:{distance:c,point:ec.clone(),object:e}}function nc(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,Jl),e.getVertexPosition(l,jl),e.getVertexPosition(c,Kl);let h=xy(e,t,n,i,Jl,jl,Kl,V0);if(h){let f=new F;Rs.getBarycoord(V0,Jl,jl,Kl,f),s&&(h.uv=Rs.getInterpolatedAttribute(s,a,l,c,f,new Ht)),r&&(h.uv1=Rs.getInterpolatedAttribute(r,a,l,c,f,new Ht)),o&&(h.normal=Rs.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Rs.getNormal(Jl,jl,Kl,u.normal),h.face=u,h.barycoord=f}return h}var Tc=class extends Cn{constructor(t=null,n=1,i=1,s,r,o,a,l,c=Ge,h=Ge,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xd=new F,yy=new F,My=new Xt,Ui=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Xd.subVectors(i,n).cross(yy.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Xd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||My.getNormalMatrix(t),s=this.coplanarPoint(Xd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new pr,by=new Ht(.5,.5),ic=new F,Ra=class{constructor(t=new Ui,n=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=_i,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],T=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,d-h,p-g,C-y).normalize(),s[1].setComponents(c+o,d+h,p+g,C+y).normalize(),s[2].setComponents(c+a,d+f,p+_,C+T).normalize(),s[3].setComponents(c-a,d-f,p-_,C-T).normalize(),i)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,d-u,p-m,C-w).normalize();else if(s[4].setComponents(c-l,d-u,p-m,C-w).normalize(),n===_i)s[5].setComponents(c+l,d+u,p+m,C+w).normalize();else if(n===ya)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let n=by.distanceTo(t.center);return cr.radius=.7071067811865476+n,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ac=class extends Ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},G0=new Ve,jd=new Ea,sc=new pr,rc=new F,Yn=class extends qn{constructor(t=new xe,n=new Ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,t.ray.intersectsSphere(sc)===!1)return;G0.copy(s).invert(),jd.copy(t.ray).applyMatrix4(G0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,_=d;g<_;g++){let m=c.getX(g);rc.fromBufferAttribute(f,m),H0(rc,m,l,s,t,n,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,_=d;g<_;g++)rc.fromBufferAttribute(f,g),H0(rc,g,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function H0(e,t,n,i,s,r,o){let a=jd.distanceSqToPoint(e);if(a<n){let l=new F;jd.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ia=class extends Cn{constructor(t=[],n=Bs,i,s,r,o,a,l,c,h){super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Fs=class extends Cn{constructor(t,n,i=yi,s,r,o,a=Ge,l=Ge,c,h=Oi,f=1){if(h!==Oi&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new To(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ec=class extends Fs{constructor(t,n=yi,i=Bs,s,r,o=Ge,a=Ge,l,c=Oi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,n,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pa=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class e extends xe{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(f,2));function g(_,m,p,y,T,w,C,S,R,x,b){let W=w/R,E=C/x,O=w/2,N=C/2,G=S/2,H=R+1,k=x+1,z=0,it=0,K=new F;for(let ft=0;ft<k;ft++){let pt=ft*E-N;for(let mt=0;mt<H;mt++){let Gt=mt*W-O;K[_]=Gt*y,K[m]=pt*T,K[p]=G,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),f.push(mt/R),f.push(1-ft/x),z+=1}}for(let ft=0;ft<x;ft++)for(let pt=0;pt<R;pt++){let mt=u+pt+H*ft,Gt=u+pt+H*(ft+1),ue=u+(pt+1)+H*(ft+1),fe=u+(pt+1)+H*ft;l.push(mt,Gt,fe),l.push(Gt,ue,fe),it+=6}a.addGroup(d,it,b),d+=it,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var La=class e extends xe{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/n,f=new F,u=new Ht,d=new F,g=new F,_=new F,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=n;y++){let T=i+y*h*s,w=Math.sin(T),C=Math.cos(T);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*w,f.y=t[S].y,f.z=t[S].x*C,o.push(f.x,f.y,f.z),u.x=y/n,u.y=S/(t.length-1),a.push(u.x,u.y);let R=l[3*S+0]*w,x=l[3*S+1],b=l[3*S+0]*C;c.push(R,x,b)}}for(let y=0;y<n;y++)for(let T=0;T<t.length-1;T++){let w=T+y*t.length,C=w,S=w+t.length,R=w+t.length+1,x=w+1;r.push(C,S,x),r.push(R,x,S)}this.setIndex(r),this.setAttribute("position",new mn(o,3)),this.setAttribute("uv",new mn(a,2)),this.setAttribute("normal",new mn(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var as=class e extends xe{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=n/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*u-o;for(let T=0;T<c;T++){let w=T*f-r;g.push(w,-y,0),_.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let T=y+c*p,w=y+c*(p+1),C=y+1+c*(p+1),S=y+1+c*p;d.push(T,w,S),d.push(w,C,S)}this.setIndex(d),this.setAttribute("position",new mn(g,3)),this.setAttribute("normal",new mn(_,3)),this.setAttribute("uv",new mn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function xr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function vn(e){let t={};for(let n=0;n<e.length;n++){let i=xr(e[n]);for(let s in i)t[s]=i[s]}return t}function Sy(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var I1={clone:xr,merge:vn},wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wy,this.fragmentShader=Ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Sy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Cc=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Rc=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function oc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var Us=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends Us{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $d:r=t,a=2*n-i;break;case Zd:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $d:o=t,l=2*i-n;break;case Zd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-n)/(s-n),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-d)*m+(1.5+d)*_+.5*g,w=d*m-d*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+y*o[c+C]+T*o[l+C]+w*o[f+C];return r}},Lc=class extends Us{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(s-n),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Dc=class extends Us{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fc=class extends Us{interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let _=(i-n)/(s-n),m=1-_;for(let p=0;p!==a;++p)r[p]=o[c+p]*m+o[l+p]*_;return r}let d=a*2,g=t-1;for(let _=0;_!==a;++_){let m=o[c+_],p=o[l+_],y=g*d+_*2,T=u[y],w=u[y+1],C=t*d+_*2,S=f[C],R=f[C+1],x=(i-n)/(s-n),b,W,E,O,N;for(let G=0;G<8;G++){b=x*x,W=b*x,E=1-x,O=E*E,N=O*E;let k=N*n+3*O*x*T+3*E*b*S+W*s-i;if(Math.abs(k)<1e-10)break;let z=3*O*(T-n)+6*E*x*(S-T)+3*b*(s-S);if(Math.abs(z)<1e-10)break;x=x-k/z,x=Math.max(0,Math.min(1,x))}r[_]=N*m+3*O*x*w+3*E*b*R+W*p}return r}},Zn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oc(n,this.TimeBufferType),this.values=oc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:oc(t.times,Array),values:oc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Fc(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.settings=this.settings),n}setInterpolation(t){let n;switch(t){case _a:n=this.InterpolantFactoryMethodDiscrete;break;case Mc:n=this.InterpolantFactoryMethodLinear;break;case cc:n=this.InterpolantFactoryMethodSmooth;break;case qd:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let _=n[f+g];if(_!==n[u+g]||_!==n[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)n[u+d]=n[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Mc;var Ns=class extends Zn{constructor(t,n,i){super(t,n,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=_a;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}};Uc.prototype.ValueTypeName="color";var Nc=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}};Nc.prototype.ValueTypeName="number";var Oc=class extends Us{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=t*a;for(let h=c+a;c!==h;c+=4)Bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Da=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Zn{constructor(t,n,i){super(t,n,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=_a;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Zn{constructor(t,n,i,s){super(t,n,i,s)}};Bc.prototype.ValueTypeName="vector";var kc=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P1=new kc,zc=class{constructor(t){this.manager=t!==void 0?t:P1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ac=new F,lc=new Bi,Fi=new F,mr=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ac,lc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorld.decompose(ac,lc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new F,W0=new Ht,X0=new Ht,pn=class extends mr{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,n){return this.getViewBounds(t,W0,X0),n.subVectors(X0,W0)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(ga*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Fa=class extends mr{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Ua=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xo=-90,yo=1,Vc=class extends qn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(xo,yo,t,n);s.layers=this.layers,this.add(s);let r=new pn(xo,yo,t,n);r.layers=this.layers,this.add(r);let o=new pn(xo,yo,t,n);o.layers=this.layers,this.add(o);let a=new pn(xo,yo,t,n);a.layers=this.layers,this.add(a);let l=new pn(xo,yo,t,n);l.layers=this.layers,this.add(l);let c=new pn(xo,yo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Gc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Sf="\\[\\]\\.:\\/",Ay=new RegExp("["+Sf+"]","g"),wf="[^"+Sf+"]",Ey="[^"+Sf.replace("\\.","")+"]",Cy=/((?:WC+[\/:])*)/.source.replace("WC",wf),Ry=/(WCOD+)?/.source.replace("WCOD",Ey),Iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),Py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),Ly=new RegExp("^"+Cy+Ry+Iy+Py+"$"),Dy=["material","materials","bones","map"],Kd=class{constructor(t,n,i){let s=i||Te.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Te=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ay,"")}static parseTrackName(t){let n=Ly.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=n.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Kd;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YT=new Float32Array(1);function Tf(e,t,n,i){let s=Fy(i);switch(n){case vf:return e*t;case xf:return e*t/s.components*s.byteLength;case Zc:return e*t/s.components*s.byteLength;case vr:return e*t*2/s.components*s.byteLength;case Qc:return e*t*2/s.components*s.byteLength;case _f:return e*t*3/s.components*s.byteLength;case oi:return e*t*4/s.components*s.byteLength;case Jc:return e*t*4/s.components*s.byteLength;case ka:case za:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Va:case Ga:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Kc:case eh:return Math.max(e,16)*Math.max(t,8)/4;case jc:case th:return Math.max(e,8)*Math.max(t,8)/2;case nh:case ih:case rh:case oh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sh:case ah:case lh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case vh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _h:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Sh:case wh:case Th:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ah:case Eh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ch:case Rh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Fy(e){switch(e){case Qn:case ff:return{byteLength:1,components:1};case Co:case pf:case ri:return{byteLength:2,components:1};case Yc:case $c:return{byteLength:2,components:4};case yi:case qc:case Mi:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function tv(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Gy(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,a),f.length===0)e.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wy=`#ifdef USE_ALPHAHASH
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
#endif`,Xy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$y=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zy=`#ifdef USE_AOMAP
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
#endif`,Qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jy=`#ifdef USE_BATCHING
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
#endif`,jy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n2=`#ifdef USE_IRIDESCENCE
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
#endif`,i2=`#ifdef USE_BUMPMAP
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
#endif`,s2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d2=`#define PI 3.141592653589793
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
} // validated`,f2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p2=`vec3 transformedNormal = objectNormal;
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
#endif`,m2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x2="gl_FragColor = linearToOutputTexel( gl_FragColor );",y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M2=`#ifdef USE_ENVMAP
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
#endif`,b2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,S2=`#ifdef USE_ENVMAP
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
#endif`,w2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I2=`#ifdef USE_GRADIENTMAP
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
}`,P2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F2=`uniform bool receiveShadow;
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
#endif`,U2=`#ifdef USE_ENVMAP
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
#endif`,N2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z2=`PhysicalMaterial material;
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
#endif`,V2=`uniform sampler2D dfgLUT;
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
}`,G2=`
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
#endif`,H2=`#if defined( RE_IndirectDiffuse )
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
#endif`,W2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j2=`#if defined( USE_POINTS_UV )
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
#endif`,K2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s3=`#ifdef USE_MORPHTARGETS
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
#endif`,r3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u3=`#ifdef USE_NORMALMAP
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
#endif`,d3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E3=`float getShadowMask() {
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
}`,C3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R3=`#ifdef USE_SKINNING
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
#endif`,I3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,L3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N3=`#ifdef USE_TRANSMISSION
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
#endif`,O3=`#ifdef USE_TRANSMISSION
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
#endif`,B3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H3=`uniform sampler2D t2D;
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
}`,W3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$3=`#include <common>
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
}`,Z3=`#if DEPTH_PACKING == 3200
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
}`,Q3=`#define DISTANCE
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
}`,J3=`#define DISTANCE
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
}`,j3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`uniform float scale;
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
}`,eM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 diffuse;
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
}`,sM=`#define LAMBERT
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
}`,rM=`#define LAMBERT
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
}`,oM=`#define MATCAP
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
}`,aM=`#define MATCAP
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
}`,lM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,hM=`#define PHONG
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
}`,uM=`#define PHONG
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
}`,dM=`#define STANDARD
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
}`,fM=`#define STANDARD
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
}`,pM=`#define TOON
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
}`,mM=`#define TOON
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
}`,gM=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,xM=`uniform vec3 color;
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
}`,yM=`uniform float rotation;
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
}`,MM=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Hy,alphahash_pars_fragment:Wy,alphamap_fragment:Xy,alphamap_pars_fragment:qy,alphatest_fragment:Yy,alphatest_pars_fragment:$y,aomap_fragment:Zy,aomap_pars_fragment:Qy,batching_pars_vertex:Jy,batching_vertex:jy,begin_vertex:Ky,beginnormal_vertex:t2,bsdfs:e2,iridescence_fragment:n2,bumpmap_pars_fragment:i2,clipping_planes_fragment:s2,clipping_planes_pars_fragment:r2,clipping_planes_pars_vertex:o2,clipping_planes_vertex:a2,color_fragment:l2,color_pars_fragment:c2,color_pars_vertex:h2,color_vertex:u2,common:d2,cube_uv_reflection_fragment:f2,defaultnormal_vertex:p2,displacementmap_pars_vertex:m2,displacementmap_vertex:g2,emissivemap_fragment:v2,emissivemap_pars_fragment:_2,colorspace_fragment:x2,colorspace_pars_fragment:y2,envmap_fragment:M2,envmap_common_pars_fragment:b2,envmap_pars_fragment:S2,envmap_pars_vertex:w2,envmap_physical_pars_fragment:U2,envmap_vertex:T2,fog_vertex:A2,fog_pars_vertex:E2,fog_fragment:C2,fog_pars_fragment:R2,gradientmap_pars_fragment:I2,lightmap_pars_fragment:P2,lights_lambert_fragment:L2,lights_lambert_pars_fragment:D2,lights_pars_begin:F2,lights_toon_fragment:N2,lights_toon_pars_fragment:O2,lights_phong_fragment:B2,lights_phong_pars_fragment:k2,lights_physical_fragment:z2,lights_physical_pars_fragment:V2,lights_fragment_begin:G2,lights_fragment_maps:H2,lights_fragment_end:W2,logdepthbuf_fragment:X2,logdepthbuf_pars_fragment:q2,logdepthbuf_pars_vertex:Y2,logdepthbuf_vertex:$2,map_fragment:Z2,map_pars_fragment:Q2,map_particle_fragment:J2,map_particle_pars_fragment:j2,metalnessmap_fragment:K2,metalnessmap_pars_fragment:t3,morphinstance_vertex:e3,morphcolor_vertex:n3,morphnormal_vertex:i3,morphtarget_pars_vertex:s3,morphtarget_vertex:r3,normal_fragment_begin:o3,normal_fragment_maps:a3,normal_pars_fragment:l3,normal_pars_vertex:c3,normal_vertex:h3,normalmap_pars_fragment:u3,clearcoat_normal_fragment_begin:d3,clearcoat_normal_fragment_maps:f3,clearcoat_pars_fragment:p3,iridescence_pars_fragment:m3,opaque_fragment:g3,packing:v3,premultiplied_alpha_fragment:_3,project_vertex:x3,dithering_fragment:y3,dithering_pars_fragment:M3,roughnessmap_fragment:b3,roughnessmap_pars_fragment:S3,shadowmap_pars_fragment:w3,shadowmap_pars_vertex:T3,shadowmap_vertex:A3,shadowmask_pars_fragment:E3,skinbase_vertex:C3,skinning_pars_vertex:R3,skinning_vertex:I3,skinnormal_vertex:P3,specularmap_fragment:L3,specularmap_pars_fragment:D3,tonemapping_fragment:F3,tonemapping_pars_fragment:U3,transmission_fragment:N3,transmission_pars_fragment:O3,uv_pars_fragment:B3,uv_pars_vertex:k3,uv_vertex:z3,worldpos_vertex:V3,background_vert:G3,background_frag:H3,backgroundCube_vert:W3,backgroundCube_frag:X3,cube_vert:q3,cube_frag:Y3,depth_vert:$3,depth_frag:Z3,distance_vert:Q3,distance_frag:J3,equirect_vert:j3,equirect_frag:K3,linedashed_vert:tM,linedashed_frag:eM,meshbasic_vert:nM,meshbasic_frag:iM,meshlambert_vert:sM,meshlambert_frag:rM,meshmatcap_vert:oM,meshmatcap_frag:aM,meshnormal_vert:lM,meshnormal_frag:cM,meshphong_vert:hM,meshphong_frag:uM,meshphysical_vert:dM,meshphysical_frag:fM,meshtoon_vert:pM,meshtoon_frag:mM,points_vert:gM,points_frag:vM,shadow_vert:_M,shadow_frag:xM,sprite_vert:yM,sprite_frag:MM},ct={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Vi={basic:{uniforms:vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:vn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:vn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:vn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new ae(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:vn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:vn([ct.points,ct.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:vn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:vn([ct.common,ct.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:vn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:vn([ct.sprite,ct.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:vn([ct.common,ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:vn([ct.lights,ct.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Vi.physical={uniforms:vn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Dh={r:0,b:0,g:0},yr=new ki,bM=new Ve;function SM(e,t,n,i,s,r){let o=new ae(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let w=y.backgroundBlurriness>0;T=t.get(T,w)}return T}function g(y){let T=!1,w=d(y);w===null?m(o,a):w&&w.isColor&&(m(w,1),T=!0);let C=e.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(y,T){let w=d(T);w&&(w.isCubeTexture||w.mapping===Oa)?(c===void 0&&(c=new Ne(new $n(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:xr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),yr.copy(T.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bM.makeRotationFromEuler(yr)),c.material.toneMapped=ne.getTransfer(w.colorSpace)!==de,(h!==w||f!==w.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,u=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ne(new as(2,2),new he({name:"BackgroundMaterial",uniforms:xr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ne.getTransfer(w.colorSpace)!==de,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,u=e.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(Dh,bf(e)),n.buffers.color.setClear(Dh.r,Dh.g,Dh.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:_,dispose:p}}function wM(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(E,O,N,G,H){let k=!1,z=f(E,G,N,O);r!==z&&(r=z,c(r.object)),k=d(E,G,N,H),k&&g(E,G,N,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,w(E,O,N,G),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function c(E){return e.bindVertexArray(E)}function h(E){return e.deleteVertexArray(E)}function f(E,O,N,G){let H=G.wireframe===!0,k=i[O.id];k===void 0&&(k={},i[O.id]=k);let z=E.isInstancedMesh===!0?E.id:0,it=k[z];it===void 0&&(it={},k[z]=it);let K=it[N.id];K===void 0&&(K={},it[N.id]=K);let ft=K[H];return ft===void 0&&(ft=u(l()),K[H]=ft),ft}function u(E){let O=[],N=[],G=[];for(let H=0;H<n;H++)O[H]=0,N[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:G,object:E,attributes:{},index:null}}function d(E,O,N,G){let H=r.attributes,k=O.attributes,z=0,it=N.getAttributes();for(let K in it)if(it[K].location>=0){let pt=H[K],mt=k[K];if(mt===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(mt=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(mt=E.instanceColor)),pt===void 0||pt.attribute!==mt||mt&&pt.data!==mt.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function g(E,O,N,G){let H={},k=O.attributes,z=0,it=N.getAttributes();for(let K in it)if(it[K].location>=0){let pt=k[K];pt===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(pt=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(pt=E.instanceColor));let mt={};mt.attribute=pt,pt&&pt.data&&(mt.data=pt.data),H[K]=mt,z++}r.attributes=H,r.attributesNum=z,r.index=G}function _(){let E=r.newAttributes;for(let O=0,N=E.length;O<N;O++)E[O]=0}function m(E){p(E,0)}function p(E,O){let N=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;N[E]=1,G[E]===0&&(e.enableVertexAttribArray(E),G[E]=1),H[E]!==O&&(e.vertexAttribDivisor(E,O),H[E]=O)}function y(){let E=r.newAttributes,O=r.enabledAttributes;for(let N=0,G=O.length;N<G;N++)O[N]!==E[N]&&(e.disableVertexAttribArray(N),O[N]=0)}function T(E,O,N,G,H,k,z){z===!0?e.vertexAttribIPointer(E,O,N,H,k):e.vertexAttribPointer(E,O,N,G,H,k)}function w(E,O,N,G){_();let H=G.attributes,k=N.getAttributes(),z=O.defaultAttributeValues;for(let it in k){let K=k[it];if(K.location>=0){let ft=H[it];if(ft===void 0&&(it==="instanceMatrix"&&E.instanceMatrix&&(ft=E.instanceMatrix),it==="instanceColor"&&E.instanceColor&&(ft=E.instanceColor)),ft!==void 0){let pt=ft.normalized,mt=ft.itemSize,Gt=t.get(ft);if(Gt===void 0)continue;let ue=Gt.buffer,fe=Gt.type,$=Gt.bytesPerElement,st=fe===e.INT||fe===e.UNSIGNED_INT||ft.gpuType===qc;if(ft.isInterleavedBufferAttribute){let ot=ft.data,zt=ot.stride,Dt=ft.offset;if(ot.isInstancedInterleavedBuffer){for(let Nt=0;Nt<K.locationSize;Nt++)p(K.location+Nt,ot.meshPerAttribute);E.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<K.locationSize;Nt++)m(K.location+Nt);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let Nt=0;Nt<K.locationSize;Nt++)T(K.location+Nt,mt/K.locationSize,fe,pt,zt*$,(Dt+mt/K.locationSize*Nt)*$,st)}else{if(ft.isInstancedBufferAttribute){for(let ot=0;ot<K.locationSize;ot++)p(K.location+ot,ft.meshPerAttribute);E.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ot=0;ot<K.locationSize;ot++)m(K.location+ot);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let ot=0;ot<K.locationSize;ot++)T(K.location+ot,mt/K.locationSize,fe,pt,mt*$,mt/K.locationSize*ot*$,st)}}else if(z!==void 0){let pt=z[it];if(pt!==void 0)switch(pt.length){case 2:e.vertexAttrib2fv(K.location,pt);break;case 3:e.vertexAttrib3fv(K.location,pt);break;case 4:e.vertexAttrib4fv(K.location,pt);break;default:e.vertexAttrib1fv(K.location,pt)}}}}y()}function C(){b();for(let E in i){let O=i[E];for(let N in O){let G=O[N];for(let H in G){let k=G[H];for(let z in k)h(k[z].object),delete k[z];delete G[H]}}delete i[E]}}function S(E){if(i[E.id]===void 0)return;let O=i[E.id];for(let N in O){let G=O[N];for(let H in G){let k=G[H];for(let z in k)h(k[z].object),delete k[z];delete G[H]}}delete i[E.id]}function R(E){for(let O in i){let N=i[O];for(let G in N){let H=N[G];if(H[E.id]===void 0)continue;let k=H[E.id];for(let z in k)h(k[z].object),delete k[z];delete H[E.id]}}}function x(E){for(let O in i){let N=i[O],G=E.isInstancedMesh===!0?E.id:0,H=N[G];if(H!==void 0){for(let k in H){let z=H[k];for(let it in z)h(z[it].object),delete z[it];delete H[k]}delete N[G],Object.keys(N).length===0&&delete i[O]}}}function b(){W(),o=!0,r!==s&&(r=s,c(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:W,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function TM(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];n.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function AM(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==oi&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let x=R===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Qn&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Mi&&!x)}function l(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:C,samples:S}}function EM(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Ui,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=e.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,T=y*4,w=p.clippingState||null;l.value=w,w=h(g,u,T,d);for(let C=0;C!==T;++C)w[C]=n[C];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,w=d;T!==_;++T,w+=4)o.copy(f[T]).applyMatrix4(y,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Vs=4,L1=[.125,.215,.35,.446,.526,.582],br=20,CM=256,Ha=new Fa,D1=new ae,Af=null,Ef=0,Cf=0,Rf=!1,RM=new F,Uh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=RM}=r;Af=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),Cf=this._renderer.getActiveMipmapLevel(),Rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Af,Ef,Cf),this._renderer.xr.enabled=Rf,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Bs||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Af=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),Cf=this._renderer.getActiveMipmapLevel(),Rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ri,format:oi,colorSpace:fr,depthBuffer:!1},s=F1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=F1(t,n,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=IM(r)),this._blurMaterial=LM(r,t,n),this._ggxMaterial=PM(r,t,n)}return s}_compileMaterial(t){let n=new Ne(new xe,t);this._renderer.compile(n,Ha)}_sceneToCubeUV(t,n,i,s,r){let l=new pn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(D1),f.toneMapping=xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ne(new $n,new Ca({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,p=!0):(m.color.copy(D1),p=!0);for(let T=0;T<6;T++){let w=T%3;w===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):w===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let C=this._cubeSize;Lo(s,w*C,T>2?C:0,C,C),f.setRenderTarget(s),p&&f.render(_,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=y}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Bs||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=N1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Lo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Ha)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);n.autoClear=i}_applyGGXFilter(t,n,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-Vs?i-g+Vs:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-n,Lo(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,Ha),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Lo(t,m,p,3*_,2*_),s.setRenderTarget(t),s.render(a,Ha)}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ot("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*br-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):br;m>br&&Bt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${br}`);let p=[],y=0;for(let R=0;R<br;++R){let x=R/_,b=Math.exp(-x*x/2);p.push(b),R===0?y+=b:R<m&&(y+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:T}=this;u.dTheta.value=g,u.mipInt.value=T-i;let w=this._sizeLods[s],C=3*w*(s>T-Vs?s-T+Vs:0),S=4*(this._cubeSize-w);Lo(n,C,S,3*w,2*w),l.setRenderTarget(n),l.render(f,Ha)}};function IM(e){let t=[],n=[],i=[],s=e,r=e-Vs+1+L1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>e-Vs?l=L1[o-e+Vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),T=new Float32Array(m*g*d),w=new Float32Array(p*g*d);for(let S=0;S<d;S++){let R=S%3*2/3-1,x=S>2?0:-1,b=[R,x,0,R+2/3,x,0,R+2/3,x+1,0,R,x,0,R+2/3,x+1,0,R,x+1,0];y.set(b,_*g*S),T.set(u,m*g*S);let W=[S,S,S,S,S,S];w.set(W,p*g*S)}let C=new xe;C.setAttribute("position",new Zt(y,_)),C.setAttribute("uv",new Zt(T,m)),C.setAttribute("faceIndex",new Zt(w,p)),i.push(new Ne(C,null)),s>Vs&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function F1(e,t,n){let i=new bn(e,t,n);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lo(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function PM(e,t,n){return new he({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:CM,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function LM(e,t,n){let i=new Float32Array(br),s=new F(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function U1(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function N1(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}var Nh=class extends bn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ia(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:si});r.uniforms.tEquirect.value=n;let o=new Ne(s,r),a=n.minFilter;return n.minFilter===ks&&(n.minFilter=cn),new Vc(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}};function DM(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Hc||d===Wc)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Nh(g.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,g=d===Hc||d===Wc,_=d===Bs||d===gr;if(g||_){let m=n.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Uh(e)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Uh(e)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===Hc?u.mapping=Bs:d===Wc&&(u.mapping=gr),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=n.get(d);g!==void 0&&(n.delete(d),g.dispose())}function f(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function FM(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ba("WebGLRenderer: "+i+" extension not supported."),s}}}function UM(e,t,n,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],e.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,_=0;if(g===void 0)return;if(d!==null){let y=d.array;_=d.version;for(let T=0,w=y.length;T<w;T+=3){let C=y[T+0],S=y[T+1],R=y[T+2];u.push(C,S,S,R,R,C)}}else{let y=g.array;_=g.version;for(let T=0,w=y.length/3-1;T<w;T+=3){let C=T+0,S=T+1,R=T+2;u.push(C,S,S,R,R,C)}}let m=new(g.count>=65535?Aa:Ta)(u,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function NM(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,g){g!==0&&(e.drawElementsInstanced(i,d,r,u*o,g),n.update(d,i,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];n.update(m,i,1)}function f(u,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*_[y];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function OM(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function BM(e,t,n){let i=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let w=a.attributes.position.count*T,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*C*4*f),R=new Sa(S,w,C,f);R.type=Mi,R.needsUpdate=!0;let x=T*4;for(let W=0;W<f;W++){let E=m[W],O=p[W],N=y[W],G=w*C*4*W;for(let H=0;H<E.count;H++){let k=H*x;d===!0&&(s.fromBufferAttribute(E,H),S[G+k+0]=s.x,S[G+k+1]=s.y,S[G+k+2]=s.z,S[G+k+3]=0),g===!0&&(s.fromBufferAttribute(O,H),S[G+k+4]=s.x,S[G+k+5]=s.y,S[G+k+6]=s.z,S[G+k+7]=0),_===!0&&(s.fromBufferAttribute(N,H),S[G+k+8]=s.x,S[G+k+9]=s.y,S[G+k+10]=s.z,S[G+k+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Ht(w,C)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function kM(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var zM={[rf]:"LINEAR_TONE_MAPPING",[of]:"REINHARD_TONE_MAPPING",[af]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function VM(e,t,n,i,s){let r=new bn(t,n,{type:e,depthBuffer:i,stencilBuffer:s}),o=new bn(t,n,{type:ri,depthBuffer:!1,stencilBuffer:!1}),a=new xe;a.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new mn([0,2,0,0,2,0],2));let l=new Cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ne(a,l),h=new Fa(-1,1,1,-1,0,1),f=null,u=null,d=!1,g,_=null,m=[],p=!1;this.setSize=function(y,T){r.setSize(y,T),o.setSize(y,T);for(let w=0;w<m.length;w++){let C=m[w];C.setSize&&C.setSize(y,T)}},this.setEffects=function(y){m=y,p=m.length>0&&m[0].isRenderPass===!0;let T=r.width,w=r.height;for(let C=0;C<m.length;C++){let S=m[C];S.setSize&&S.setSize(T,w)}},this.begin=function(y,T){if(d||y.toneMapping===xi&&m.length===0)return!1;if(_=T,T!==null){let w=T.width,C=T.height;(r.width!==w||r.height!==C)&&this.setSize(w,C)}return p===!1&&y.setRenderTarget(r),g=y.toneMapping,y.toneMapping=xi,!0},this.hasRenderPass=function(){return p},this.end=function(y,T){y.toneMapping=g,d=!0;let w=r,C=o;for(let S=0;S<m.length;S++){let R=m[S];if(R.enabled!==!1&&(R.render(y,C,w,T),R.needsSwap!==!1)){let x=w;w=C,C=x}}if(f!==y.outputColorSpace||u!==y.toneMapping){f=y.outputColorSpace,u=y.toneMapping,l.defines={},ne.getTransfer(f)===de&&(l.defines.SRGB_TRANSFER="");let S=zM[u];S&&(l.defines[S]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(_),y.render(c,h),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var ev=new Cn,Lf=new Fs(1,1),nv=new Sa,iv=new wc,sv=new Ia,O1=[],B1=[],k1=new Float32Array(16),z1=new Float32Array(9),V1=new Float32Array(4);function Fo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=O1[s];if(r===void 0&&(r=new Float32Array(s),O1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Je(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function je(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function kh(e,t){let n=B1[t];n===void 0&&(n=new Int32Array(t),B1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function GM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function HM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2fv(this.addr,t),je(n,t)}}function WM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Je(n,t))return;e.uniform3fv(this.addr,t),je(n,t)}}function XM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4fv(this.addr,t),je(n,t)}}function qM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),je(n,t)}else{if(Je(n,i))return;V1.set(i),e.uniformMatrix2fv(this.addr,!1,V1),je(n,i)}}function YM(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),je(n,t)}else{if(Je(n,i))return;z1.set(i),e.uniformMatrix3fv(this.addr,!1,z1),je(n,i)}}function $M(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),je(n,t)}else{if(Je(n,i))return;k1.set(i),e.uniformMatrix4fv(this.addr,!1,k1),je(n,i)}}function ZM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function QM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2iv(this.addr,t),je(n,t)}}function JM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3iv(this.addr,t),je(n,t)}}function jM(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4iv(this.addr,t),je(n,t)}}function KM(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2uiv(this.addr,t),je(n,t)}}function eb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3uiv(this.addr,t),je(n,t)}}function nb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4uiv(this.addr,t),je(n,t)}}function ib(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(Lf.compareFunction=n.isReversedDepthBuffer()?Ph:Ih,r=Lf):r=ev,n.setTexture2D(t||r,s)}function sb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||iv,s)}function rb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||sv,s)}function ob(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||nv,s)}function ab(e){switch(e){case 5126:return GM;case 35664:return HM;case 35665:return WM;case 35666:return XM;case 35674:return qM;case 35675:return YM;case 35676:return $M;case 5124:case 35670:return ZM;case 35667:case 35671:return QM;case 35668:case 35672:return JM;case 35669:case 35673:return jM;case 5125:return KM;case 36294:return tb;case 36295:return eb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return ob}}function lb(e,t){e.uniform1fv(this.addr,t)}function cb(e,t){let n=Fo(t,this.size,2);e.uniform2fv(this.addr,n)}function hb(e,t){let n=Fo(t,this.size,3);e.uniform3fv(this.addr,n)}function ub(e,t){let n=Fo(t,this.size,4);e.uniform4fv(this.addr,n)}function db(e,t){let n=Fo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fb(e,t){let n=Fo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pb(e,t){let n=Fo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mb(e,t){e.uniform1iv(this.addr,t)}function gb(e,t){e.uniform2iv(this.addr,t)}function vb(e,t){e.uniform3iv(this.addr,t)}function _b(e,t){e.uniform4iv(this.addr,t)}function xb(e,t){e.uniform1uiv(this.addr,t)}function yb(e,t){e.uniform2uiv(this.addr,t)}function Mb(e,t){e.uniform3uiv(this.addr,t)}function bb(e,t){e.uniform4uiv(this.addr,t)}function Sb(e,t,n){let i=this.cache,s=t.length,r=kh(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),je(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Lf:o=ev;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function wb(e,t,n){let i=this.cache,s=t.length,r=kh(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||iv,r[o])}function Tb(e,t,n){let i=this.cache,s=t.length,r=kh(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||sv,r[o])}function Ab(e,t,n){let i=this.cache,s=t.length,r=kh(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||nv,r[o])}function Eb(e){switch(e){case 5126:return lb;case 35664:return cb;case 35665:return hb;case 35666:return ub;case 35674:return db;case 35675:return fb;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return vb;case 35669:case 35673:return _b;case 5125:return xb;case 36294:return yb;case 36295:return Mb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}var Df=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ab(n.type)}},Ff=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Eb(n.type)}},Uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},If=/(\w+)(\])?(\[|\.)?/g;function G1(e,t){e.seq.push(t),e.map[t.id]=t}function Cb(e,t,n){let i=e.name,s=i.length;for(If.lastIndex=0;;){let r=If.exec(i),o=If.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){G1(n,c===void 0?new Df(a,e,t):new Ff(a,e,t));break}else{let f=n.map[a];f===void 0&&(f=new Uf(a),G1(n,f)),n=f}}}var Do=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);Cb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function H1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Rb=37297,Ib=0;function Pb(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var W1=new Xt;function Lb(e){ne._getMatrix(W1,ne.workingColorSpace,e);let t=`mat3( ${W1.elements.map(n=>n.toFixed(4))} )`;switch(ne.getTransfer(e)){case xa:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function X1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Pb(e.getShaderSource(t),a)}else return r}function Db(e,t){let n=Lb(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var Fb={[rf]:"Linear",[of]:"Reinhard",[af]:"Cineon",[lf]:"ACESFilmic",[hf]:"AgX",[uf]:"Neutral",[cf]:"Custom"};function Ub(e,t){let n=Fb[t];return n===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Fh=new F;function Nb(){ne.getLuminanceCoefficients(Fh);let e=Fh.x.toFixed(4),t=Fh.y.toFixed(4),n=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ob(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Bb(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function kb(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Xa(e){return e!==""}function q1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Y1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(e){return e.replace(zb,Gb)}var Vb=new Map;function Gb(e,t){let n=Yt[t];if(n===void 0){let i=Vb.get(t);if(i!==void 0)n=Yt[i],Bt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Nf(n)}var Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $1(e){return e.replace(Hb,Wb)}function Wb(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Z1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Xb={[Na]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function qb(e){return Xb[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yb={[Bs]:"ENVMAP_TYPE_CUBE",[gr]:"ENVMAP_TYPE_CUBE",[Oa]:"ENVMAP_TYPE_CUBE_UV"};function $b(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Yb[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var Zb={[gr]:"ENVMAP_MODE_REFRACTION"};function Qb(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Zb[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jb={[sf]:"ENVMAP_BLENDING_MULTIPLY",[f1]:"ENVMAP_BLENDING_MIX",[p1]:"ENVMAP_BLENDING_ADD"};function jb(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Jb[e.combine]||"ENVMAP_BLENDING_NONE"}function Kb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function tS(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=qb(n),c=$b(n),h=Qb(n),f=jb(n),u=Kb(n),d=Ob(n),g=Bb(r),_=s.createProgram(),m,p,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Xa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Xa).join(`
`),p.length>0&&(p+=`
`)):(m=[Z1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),p=[Z1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xi?"#define TONE_MAPPING":"",n.toneMapping!==xi?Yt.tonemapping_pars_fragment:"",n.toneMapping!==xi?Ub("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Db("linearToOutputTexel",n.outputColorSpace),Nb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xa).join(`
`)),o=Nf(o),o=q1(o,n),o=Y1(o,n),a=Nf(a),a=q1(a,n),a=Y1(a,n),o=$1(o),a=$1(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=y+m+o,w=y+p+a,C=H1(s,s.VERTEX_SHADER,T),S=H1(s,s.FRAGMENT_SHADER,w);s.attachShader(_,C),s.attachShader(_,S),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(E){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(C)||"",G=s.getShaderInfoLog(S)||"",H=O.trim(),k=N.trim(),z=G.trim(),it=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(it=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,C,S);else{let ft=X1(s,C,"vertex"),pt=X1(s,S,"fragment");Ot("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+ft+`
`+pt)}else H!==""?Bt("WebGLProgram: Program Info Log:",H):(k===""||z==="")&&(K=!1);K&&(E.diagnostics={runnable:it,programLog:H,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(C),s.deleteShader(S),x=new Do(s,_),b=kb(s,_)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let W=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(_,Rb)),W},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ib++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=S,this}var eS=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Bf(t),n.set(t,i)),i}},Bf=class{constructor(t){this.id=eS++,this.code=t,this.usedTimes=0}};function nS(e,t,n,i,s,r){let o=new wa,a=new Of,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,b,W,E,O){let N=E.fog,G=O.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||H,k),it=z&&z.mapping===Oa?z.image.height:null,K=d[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=ft!==void 0?ft.length:0,mt=0;G.morphAttributes.position!==void 0&&(mt=1),G.morphAttributes.normal!==void 0&&(mt=2),G.morphAttributes.color!==void 0&&(mt=3);let Gt,ue,fe,$;if(K){let se=Vi[K];Gt=se.vertexShader,ue=se.fragmentShader}else Gt=x.vertexShader,ue=x.fragmentShader,a.update(x),fe=a.getVertexShaderID(x),$=a.getFragmentShaderID(x);let st=e.getRenderTarget(),ot=e.state.buffers.depth.getReversed(),zt=O.isInstancedMesh===!0,Dt=O.isBatchedMesh===!0,Nt=!!x.map,Le=!!x.matcap,jt=!!z,Kt=!!x.aoMap,le=!!x.lightMap,qt=!!x.bumpMap,Se=!!x.normalMap,I=!!x.displacementMap,we=!!x.emissiveMap,Qt=!!x.metalnessMap,pe=!!x.roughnessMap,_t=x.anisotropy>0,A=x.clearcoat>0,v=x.dispersion>0,D=x.iridescence>0,Z=x.sheen>0,Q=x.transmission>0,Y=_t&&!!x.anisotropyMap,bt=A&&!!x.clearcoatMap,rt=A&&!!x.clearcoatNormalMap,Ct=A&&!!x.clearcoatRoughnessMap,wt=D&&!!x.iridescenceMap,J=D&&!!x.iridescenceThicknessMap,nt=Z&&!!x.sheenColorMap,xt=Z&&!!x.sheenRoughnessMap,gt=!!x.specularMap,dt=!!x.specularColorMap,Vt=!!x.specularIntensityMap,L=Q&&!!x.transmissionMap,at=Q&&!!x.thicknessMap,et=!!x.gradientMap,lt=!!x.alphaMap,j=x.alphaTest>0,q=!!x.alphaHash,yt=!!x.extensions,kt=xi;x.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(kt=e.toneMapping);let me={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:ue,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&O._colorsTexture!==null,instancing:zt,instancingColor:zt&&O.instanceColor!==null,instancingMorph:zt&&O.morphTexture!==null,outputColorSpace:st===null?e.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fr,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:Le,envMap:jt,envMapMode:jt&&z.mapping,envMapCubeUVHeight:it,aoMap:Kt,lightMap:le,bumpMap:qt,normalMap:Se,displacementMap:I,emissiveMap:we,normalMapObjectSpace:Se&&x.normalMapType===_1,normalMapTangentSpace:Se&&x.normalMapType===v1,metalnessMap:Qt,roughnessMap:pe,anisotropy:_t,anisotropyMap:Y,clearcoat:A,clearcoatMap:bt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Ct,dispersion:v,iridescence:D,iridescenceMap:wt,iridescenceThicknessMap:J,sheen:Z,sheenColorMap:nt,sheenRoughnessMap:xt,specularMap:gt,specularColorMap:dt,specularIntensityMap:Vt,transmission:Q,transmissionMap:L,thicknessMap:at,gradientMap:et,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:j,alphaHash:q,combine:x.combine,mapUv:Nt&&g(x.map.channel),aoMapUv:Kt&&g(x.aoMap.channel),lightMapUv:le&&g(x.lightMap.channel),bumpMapUv:qt&&g(x.bumpMap.channel),normalMapUv:Se&&g(x.normalMap.channel),displacementMapUv:I&&g(x.displacementMap.channel),emissiveMapUv:we&&g(x.emissiveMap.channel),metalnessMapUv:Qt&&g(x.metalnessMap.channel),roughnessMapUv:pe&&g(x.roughnessMap.channel),anisotropyMapUv:Y&&g(x.anisotropyMap.channel),clearcoatMapUv:bt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:rt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:xt&&g(x.sheenRoughnessMap.channel),specularMapUv:gt&&g(x.specularMap.channel),specularColorMapUv:dt&&g(x.specularColorMap.channel),specularIntensityMapUv:Vt&&g(x.specularIntensityMap.channel),transmissionMapUv:L&&g(x.transmissionMap.channel),thicknessMapUv:at&&g(x.thicknessMap.channel),alphaMapUv:lt&&g(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Se||_t),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Nt||lt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&W.length>0,shadowMapType:e.shadowMap.type,toneMapping:kt,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===de,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===de,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rn,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:yt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&x.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function m(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let W in x.defines)b.push(W),b.push(x.defines[W]);return x.isRawShaderMaterial===!1&&(p(b,x),y(b,x),b.push(e.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function y(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),x.push(o.mask)}function T(x){let b=d[x.type],W;if(b){let E=Vi[b];W=I1.clone(E.uniforms)}else W=x.uniforms;return W}function w(x,b){let W=h.get(b);return W!==void 0?++W.usedTimes:(W=new tS(e,b,x,s),c.push(W),h.set(b,W)),W}function C(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:T,acquireProgram:w,releaseProgram:C,releaseShaderCache:S,programs:c,dispose:R}}function iS(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function sS(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Q1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function J1(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,_,m,p){let y=e[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},e[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=g,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=p),t++,y}function l(u,d,g,_,m,p){let y=a(u,d,g,_,m,p);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):n.push(y)}function c(u,d,g,_,m,p){let y=a(u,d,g,_,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):n.unshift(y)}function h(u,d){n.length>1&&n.sort(u||sS),i.length>1&&i.sort(d||Q1),s.length>1&&s.sort(d||Q1)}function f(){for(let u=t,d=e.length;u<d;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function rS(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new J1,e.set(i,[o])):s>=r.length?(o=new J1,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function oS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new ae};break;case"SpotLight":n={position:new F,direction:new F,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new ae,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":n={color:new ae,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function aS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var lS=0;function cS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function hS(e){let t=new oS,n=aS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Ve,o=new Ve;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,T=0,w=0,C=0,S=0,R=0;c.sort(cS);for(let b=0,W=c.length;b<W;b++){let E=c[b],O=E.color,N=E.intensity,G=E.distance,H=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===vr?H=E.shadow.map.texture:H=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=O.r*N,f+=O.g*N,u+=O.b*N;else if(E.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(E.sh.coefficients[k],N);R++}else if(E.isDirectionalLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,it=n.get(E);it.shadowIntensity=z.intensity,it.shadowBias=z.bias,it.shadowNormalBias=z.normalBias,it.shadowRadius=z.radius,it.shadowMapSize=z.mapSize,i.directionalShadow[d]=it,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=E.shadow.matrix,y++}i.directional[d]=k,d++}else if(E.isSpotLight){let k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(O).multiplyScalar(N),k.distance=G,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,i.spot[_]=k;let z=E.shadow;if(E.map&&(i.spotLightMap[C]=E.map,C++,z.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[_]=z.matrix,E.castShadow){let it=n.get(E);it.shadowIntensity=z.intensity,it.shadowBias=z.bias,it.shadowNormalBias=z.normalBias,it.shadowRadius=z.radius,it.shadowMapSize=z.mapSize,i.spotShadow[_]=it,i.spotShadowMap[_]=H,w++}_++}else if(E.isRectAreaLight){let k=t.get(E);k.color.copy(O).multiplyScalar(N),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=k,m++}else if(E.isPointLight){let k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let z=E.shadow,it=n.get(E);it.shadowIntensity=z.intensity,it.shadowBias=z.bias,it.shadowNormalBias=z.normalBias,it.shadowRadius=z.radius,it.shadowMapSize=z.mapSize,it.shadowCameraNear=z.camera.near,it.shadowCameraFar=z.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=E.shadow.matrix,T++}i.point[g]=k,g++}else if(E.isHemisphereLight){let k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(N),k.groundColor.copy(E.groundColor).multiplyScalar(N),i.hemi[p]=k,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let x=i.hash;(x.directionalLength!==d||x.pointLength!==g||x.spotLength!==_||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==y||x.numPointShadows!==T||x.numSpotShadows!==w||x.numSpotMaps!==C||x.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=w+C-S,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,x.directionalLength=d,x.pointLength=g,x.spotLength=_,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=y,x.numPointShadows=T,x.numSpotShadows=w,x.numSpotMaps=C,x.numLightProbes=R,i.version=lS++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let T=c[p];if(T.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(T.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(T.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){let w=i.hemi[_];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function j1(e){let t=new hS(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function uS(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;return o===void 0?(a=new j1(e),t.set(s,[a])):r>=o.length?(a=new j1(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var dS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fS=`uniform sampler2D shadow_pass;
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
}`,pS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],mS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],K1=new Ve,Wa=new F,Pf=new F;function gS(e,t,n){let i=new Ra,s=new Ht,r=new Ht,o=new Re,a=new Rc,l=new Ic,c={},h=n.maxTextureSize,f={[rs]:Sn,[Sn]:rs,[Rn]:Rn},u=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:dS,fragmentShader:fS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ne(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let p=this.type;this.render=function(S,R,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===$0&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Na);let b=e.getRenderTarget(),W=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),O=e.state;O.setBlending(si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=p!==this.type;N&&R.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=S.length;G<H;G++){let k=S[G],z=k.shadow;if(z===void 0){Bt("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let it=z.getFrameExtents();s.multiply(it),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,z.mapSize.y=r.y));let K=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Eo){if(k.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new bn(s.x,s.y,{format:vr,type:ri,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new Fs(s.x,s.y,Mi),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge}else k.isPointLight?(z.map=new Nh(s.x),z.map.depthTexture=new Ec(s.x,yi)):(z.map=new bn(s.x,s.y),z.map.depthTexture=new Fs(s.x,s.y,yi)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===Na?(z.map.depthTexture.compareFunction=K?Ph:Ih,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ge,z.map.depthTexture.magFilter=Ge);z.camera.updateProjectionMatrix()}let ft=z.map.isWebGLCubeRenderTarget?6:1;for(let pt=0;pt<ft;pt++){if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,pt),e.clear();else{pt===0&&(e.setRenderTarget(z.map),e.clear());let mt=z.getViewport(pt);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),O.viewport(o)}if(k.isPointLight){let mt=z.camera,Gt=z.matrix,ue=k.distance||mt.far;ue!==mt.far&&(mt.far=ue,mt.updateProjectionMatrix()),Wa.setFromMatrixPosition(k.matrixWorld),mt.position.copy(Wa),Pf.copy(mt.position),Pf.add(pS[pt]),mt.up.copy(mS[pt]),mt.lookAt(Pf),mt.updateMatrixWorld(),Gt.makeTranslation(-Wa.x,-Wa.y,-Wa.z),K1.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(K1,mt.coordinateSystem,mt.reversedDepth)}else z.updateMatrices(k);i=z.getFrustum(),w(R,x,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===Eo&&y(z,x),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(b,W,E)};function y(S,R){let x=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new bn(s.x,s.y,{format:vr,type:ri})),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(R,null,x,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(R,null,x,d,_,null)}function T(S,R,x,b){let W=null,E=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)W=E;else if(W=x.isPointLight===!0?l:a,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=W.uuid,N=R.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let H=G[N];H===void 0&&(H=W.clone(),G[N]=H,R.addEventListener("dispose",C)),W=H}if(W.visible=R.visible,W.wireframe=R.wireframe,b===Eo?W.side=R.shadowSide!==null?R.shadowSide:R.side:W.side=R.shadowSide!==null?R.shadowSide:f[R.side],W.alphaMap=R.alphaMap,W.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,W.map=R.map,W.clipShadows=R.clipShadows,W.clippingPlanes=R.clippingPlanes,W.clipIntersection=R.clipIntersection,W.displacementMap=R.displacementMap,W.displacementScale=R.displacementScale,W.displacementBias=R.displacementBias,W.wireframeLinewidth=R.wireframeLinewidth,W.linewidth=R.linewidth,x.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let O=e.properties.get(W);O.light=x}return W}function w(S,R,x,b,W){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&W===Eo)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let N=t.update(S),G=S.material;if(Array.isArray(G)){let H=N.groups;for(let k=0,z=H.length;k<z;k++){let it=H[k],K=G[it.materialIndex];if(K&&K.visible){let ft=T(S,K,b,W);S.onBeforeShadow(e,S,R,x,N,ft,it),e.renderBufferDirect(x,null,N,ft,S,it),S.onAfterShadow(e,S,R,x,N,ft,it)}}}else if(G.visible){let H=T(S,G,b,W);S.onBeforeShadow(e,S,R,x,N,H,null),e.renderBufferDirect(x,null,N,H,S,null),S.onAfterShadow(e,S,R,x,N,H,null)}}let O=S.children;for(let N=0,G=O.length;N<G;N++)w(O[N],R,x,b,W)}function C(S){S.target.removeEventListener("dispose",C);for(let x in c){let b=c[x],W=S.target.uuid;W in b&&(b[W].dispose(),delete b[W])}}}function vS(e,t){function n(){let L=!1,at=new Re,et=null,lt=new Re(0,0,0,0);return{setMask:function(j){et!==j&&!L&&(e.colorMask(j,j,j,j),et=j)},setLocked:function(j){L=j},setClear:function(j,q,yt,kt,me){me===!0&&(j*=kt,q*=kt,yt*=kt),at.set(j,q,yt,kt),lt.equals(at)===!1&&(e.clearColor(j,q,yt,kt),lt.copy(at))},reset:function(){L=!1,et=null,lt.set(-1,0,0,0)}}}function i(){let L=!1,at=!1,et=null,lt=null,j=null;return{setReversed:function(q){if(at!==q){let yt=t.get("EXT_clip_control");q?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),at=q;let kt=j;j=null,this.setClear(kt)}},getReversed:function(){return at},setTest:function(q){q?st(e.DEPTH_TEST):ot(e.DEPTH_TEST)},setMask:function(q){et!==q&&!L&&(e.depthMask(q),et=q)},setFunc:function(q){if(at&&(q=C1[q]),lt!==q){switch(q){case dc:e.depthFunc(e.NEVER);break;case fc:e.depthFunc(e.ALWAYS);break;case pc:e.depthFunc(e.LESS);break;case dr:e.depthFunc(e.LEQUAL);break;case mc:e.depthFunc(e.EQUAL);break;case gc:e.depthFunc(e.GEQUAL);break;case vc:e.depthFunc(e.GREATER);break;case _c:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}lt=q}},setLocked:function(q){L=q},setClear:function(q){j!==q&&(j=q,at&&(q=1-q),e.clearDepth(q))},reset:function(){L=!1,et=null,lt=null,j=null,at=!1}}}function s(){let L=!1,at=null,et=null,lt=null,j=null,q=null,yt=null,kt=null,me=null;return{setTest:function(se){L||(se?st(e.STENCIL_TEST):ot(e.STENCIL_TEST))},setMask:function(se){at!==se&&!L&&(e.stencilMask(se),at=se)},setFunc:function(se,ci,P){(et!==se||lt!==ci||j!==P)&&(e.stencilFunc(se,ci,P),et=se,lt=ci,j=P)},setOp:function(se,ci,P){(q!==se||yt!==ci||kt!==P)&&(e.stencilOp(se,ci,P),q=se,yt=ci,kt=P)},setLocked:function(se){L=se},setClear:function(se){me!==se&&(e.clearStencil(se),me=se)},reset:function(){L=!1,at=null,et=null,lt=null,j=null,q=null,yt=null,kt=null,me=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,T=null,w=null,C=null,S=null,R=new ae(0,0,0),x=0,b=!1,W=null,E=null,O=null,N=null,G=null,H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,it=e.getParameter(e.VERSION);it.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(it)[1]),k=z>=1):it.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),k=z>=2);let K=null,ft={},pt=e.getParameter(e.SCISSOR_BOX),mt=e.getParameter(e.VIEWPORT),Gt=new Re().fromArray(pt),ue=new Re().fromArray(mt);function fe(L,at,et,lt){let j=new Uint8Array(4),q=e.createTexture();e.bindTexture(L,q),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let yt=0;yt<et;yt++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(at,0,e.RGBA,1,1,lt,0,e.RGBA,e.UNSIGNED_BYTE,j):e.texImage2D(at+yt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,j);return q}let $={};$[e.TEXTURE_2D]=fe(e.TEXTURE_2D,e.TEXTURE_2D,1),$[e.TEXTURE_CUBE_MAP]=fe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[e.TEXTURE_2D_ARRAY]=fe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),$[e.TEXTURE_3D]=fe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(e.DEPTH_TEST),o.setFunc(dr),qt(!1),Se(tf),st(e.CULL_FACE),Kt(si);function st(L){h[L]!==!0&&(e.enable(L),h[L]=!0)}function ot(L){h[L]!==!1&&(e.disable(L),h[L]=!1)}function zt(L,at){return f[L]!==at?(e.bindFramebuffer(L,at),f[L]=at,L===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=at),L===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=at),!0):!1}function Dt(L,at){let et=d,lt=!1;if(L){et=u.get(at),et===void 0&&(et=[],u.set(at,et));let j=L.textures;if(et.length!==j.length||et[0]!==e.COLOR_ATTACHMENT0){for(let q=0,yt=j.length;q<yt;q++)et[q]=e.COLOR_ATTACHMENT0+q;et.length=j.length,lt=!0}}else et[0]!==e.BACK&&(et[0]=e.BACK,lt=!0);lt&&e.drawBuffers(et)}function Nt(L){return g!==L?(e.useProgram(L),g=L,!0):!1}let Le={[Is]:e.FUNC_ADD,[Q0]:e.FUNC_SUBTRACT,[J0]:e.FUNC_REVERSE_SUBTRACT};Le[j0]=e.MIN,Le[K0]=e.MAX;let jt={[t1]:e.ZERO,[e1]:e.ONE,[n1]:e.SRC_COLOR,[hc]:e.SRC_ALPHA,[l1]:e.SRC_ALPHA_SATURATE,[o1]:e.DST_COLOR,[s1]:e.DST_ALPHA,[i1]:e.ONE_MINUS_SRC_COLOR,[uc]:e.ONE_MINUS_SRC_ALPHA,[a1]:e.ONE_MINUS_DST_COLOR,[r1]:e.ONE_MINUS_DST_ALPHA,[c1]:e.CONSTANT_COLOR,[h1]:e.ONE_MINUS_CONSTANT_COLOR,[u1]:e.CONSTANT_ALPHA,[d1]:e.ONE_MINUS_CONSTANT_ALPHA};function Kt(L,at,et,lt,j,q,yt,kt,me,se){if(L===si){_===!0&&(ot(e.BLEND),_=!1);return}if(_===!1&&(st(e.BLEND),_=!0),L!==Z0){if(L!==m||se!==b){if((p!==Is||w!==Is)&&(e.blendEquation(e.FUNC_ADD),p=Is,w=Is),se)switch(L){case ur:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gn:e.blendFunc(e.ONE,e.ONE);break;case ef:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case nf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ot("WebGLState: Invalid blending: ",L);break}else switch(L){case ur:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ef:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nf:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",L);break}y=null,T=null,C=null,S=null,R.set(0,0,0),x=0,m=L,b=se}return}j=j||at,q=q||et,yt=yt||lt,(at!==p||j!==w)&&(e.blendEquationSeparate(Le[at],Le[j]),p=at,w=j),(et!==y||lt!==T||q!==C||yt!==S)&&(e.blendFuncSeparate(jt[et],jt[lt],jt[q],jt[yt]),y=et,T=lt,C=q,S=yt),(kt.equals(R)===!1||me!==x)&&(e.blendColor(kt.r,kt.g,kt.b,me),R.copy(kt),x=me),m=L,b=!1}function le(L,at){L.side===Rn?ot(e.CULL_FACE):st(e.CULL_FACE);let et=L.side===Sn;at&&(et=!et),qt(et),L.blending===ur&&L.transparent===!1?Kt(si):Kt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let lt=L.stencilWrite;a.setTest(lt),lt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),we(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(e.SAMPLE_ALPHA_TO_COVERAGE):ot(e.SAMPLE_ALPHA_TO_COVERAGE)}function qt(L){W!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),W=L)}function Se(L){L!==q0?(st(e.CULL_FACE),L!==E&&(L===tf?e.cullFace(e.BACK):L===Y0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ot(e.CULL_FACE),E=L}function I(L){L!==O&&(k&&e.lineWidth(L),O=L)}function we(L,at,et){L?(st(e.POLYGON_OFFSET_FILL),(N!==at||G!==et)&&(N=at,G=et,o.getReversed()&&(at=-at),e.polygonOffset(at,et))):ot(e.POLYGON_OFFSET_FILL)}function Qt(L){L?st(e.SCISSOR_TEST):ot(e.SCISSOR_TEST)}function pe(L){L===void 0&&(L=e.TEXTURE0+H-1),K!==L&&(e.activeTexture(L),K=L)}function _t(L,at,et){et===void 0&&(K===null?et=e.TEXTURE0+H-1:et=K);let lt=ft[et];lt===void 0&&(lt={type:void 0,texture:void 0},ft[et]=lt),(lt.type!==L||lt.texture!==at)&&(K!==et&&(e.activeTexture(et),K=et),e.bindTexture(L,at||$[L]),lt.type=L,lt.texture=at)}function A(){let L=ft[K];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{e.compressedTexImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function D(){try{e.compressedTexImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Z(){try{e.texSubImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Q(){try{e.texSubImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function bt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function rt(){try{e.texStorage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Ct(){try{e.texStorage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function wt(){try{e.texImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function J(){try{e.texImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function nt(L){Gt.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),Gt.copy(L))}function xt(L){ue.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),ue.copy(L))}function gt(L,at){let et=c.get(at);et===void 0&&(et=new WeakMap,c.set(at,et));let lt=et.get(L);lt===void 0&&(lt=e.getUniformBlockIndex(at,L.name),et.set(L,lt))}function dt(L,at){let lt=c.get(at).get(L);l.get(at)!==lt&&(e.uniformBlockBinding(at,lt,L.__bindingPointIndex),l.set(at,lt))}function Vt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},K=null,ft={},f={},u=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,T=null,w=null,C=null,S=null,R=new ae(0,0,0),x=0,b=!1,W=null,E=null,O=null,N=null,G=null,Gt.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:ot,bindFramebuffer:zt,drawBuffers:Dt,useProgram:Nt,setBlending:Kt,setMaterial:le,setFlipSided:qt,setCullFace:Se,setLineWidth:I,setPolygonOffset:we,setScissorTest:Qt,activeTexture:pe,bindTexture:_t,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:wt,texImage3D:J,updateUBOMapping:gt,uniformBlockBinding:dt,texStorage2D:rt,texStorage3D:Ct,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:bt,scissor:nt,viewport:xt,reset:Vt}}function _S(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return d?new OffscreenCanvas(A,v):Ma("canvas")}function _(A,v,D){let Z=1,Q=_t(A);if((Q.width>D||Q.height>D)&&(Z=D/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(Z*Q.width),bt=Math.floor(Z*Q.height);f===void 0&&(f=g(Y,bt));let rt=v?g(Y,bt):f;return rt.width=Y,rt.height=bt,rt.getContext("2d").drawImage(A,0,0,Y,bt),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+bt+")."),rt}else return"data"in A&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){e.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(A,v,D,Z,Q=!1){if(A!==null){if(e[A]!==void 0)return e[A];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=v;if(v===e.RED&&(D===e.FLOAT&&(Y=e.R32F),D===e.HALF_FLOAT&&(Y=e.R16F),D===e.UNSIGNED_BYTE&&(Y=e.R8)),v===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.R8UI),D===e.UNSIGNED_SHORT&&(Y=e.R16UI),D===e.UNSIGNED_INT&&(Y=e.R32UI),D===e.BYTE&&(Y=e.R8I),D===e.SHORT&&(Y=e.R16I),D===e.INT&&(Y=e.R32I)),v===e.RG&&(D===e.FLOAT&&(Y=e.RG32F),D===e.HALF_FLOAT&&(Y=e.RG16F),D===e.UNSIGNED_BYTE&&(Y=e.RG8)),v===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.RG8UI),D===e.UNSIGNED_SHORT&&(Y=e.RG16UI),D===e.UNSIGNED_INT&&(Y=e.RG32UI),D===e.BYTE&&(Y=e.RG8I),D===e.SHORT&&(Y=e.RG16I),D===e.INT&&(Y=e.RG32I)),v===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),D===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),D===e.UNSIGNED_INT&&(Y=e.RGB32UI),D===e.BYTE&&(Y=e.RGB8I),D===e.SHORT&&(Y=e.RGB16I),D===e.INT&&(Y=e.RGB32I)),v===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),D===e.UNSIGNED_INT&&(Y=e.RGBA32UI),D===e.BYTE&&(Y=e.RGBA8I),D===e.SHORT&&(Y=e.RGBA16I),D===e.INT&&(Y=e.RGBA32I)),v===e.RGB&&(D===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),v===e.RGBA){let bt=Q?xa:ne.getTransfer(Z);D===e.FLOAT&&(Y=e.RGBA32F),D===e.HALF_FLOAT&&(Y=e.RGBA16F),D===e.UNSIGNED_BYTE&&(Y=bt===de?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function w(A,v){let D;return A?v===null||v===yi||v===Ro?D=e.DEPTH24_STENCIL8:v===Mi?D=e.DEPTH32F_STENCIL8:v===Co&&(D=e.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===yi||v===Ro?D=e.DEPTH_COMPONENT24:v===Mi?D=e.DEPTH_COMPONENT32F:v===Co&&(D=e.DEPTH_COMPONENT16),D}function C(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ge&&A.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function S(A){let v=A.target;v.removeEventListener("dispose",S),x(v),v.isVideoTexture&&h.delete(v)}function R(A){let v=A.target;v.removeEventListener("dispose",R),W(v)}function x(A){let v=i.get(A);if(v.__webglInit===void 0)return;let D=A.source,Z=u.get(D);if(Z){let Q=Z[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(A),Object.keys(Z).length===0&&u.delete(D)}i.remove(A)}function b(A){let v=i.get(A);e.deleteTexture(v.__webglTexture);let D=A.source,Z=u.get(D);delete Z[v.__cacheKey],o.memory.textures--}function W(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let Q=0;Q<v.__webglFramebuffer[Z].length;Q++)e.deleteFramebuffer(v.__webglFramebuffer[Z][Q]);else e.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)e.deleteFramebuffer(v.__webglFramebuffer[Z]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=A.textures;for(let Z=0,Q=D.length;Z<Q;Z++){let Y=i.get(D[Z]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(D[Z])}i.remove(A)}let E=0;function O(){E=0}function N(){let A=E;return A>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),E+=1,A}function G(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function H(A,v){let D=i.get(A);if(A.isVideoTexture&&Qt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&D.__version!==A.version){let Z=A.image;if(Z===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(D,A,v);return}}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+v)}function k(A,v){let D=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){$(D,A,v);return}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+v)}function z(A,v){let D=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){$(D,A,v);return}n.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+v)}function it(A,v){let D=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&D.__version!==A.version){st(D,A,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+v)}let K={[xc]:e.REPEAT,[Ni]:e.CLAMP_TO_EDGE,[yc]:e.MIRRORED_REPEAT},ft={[Ge]:e.NEAREST,[m1]:e.NEAREST_MIPMAP_NEAREST,[Ba]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[Xc]:e.LINEAR_MIPMAP_NEAREST,[ks]:e.LINEAR_MIPMAP_LINEAR},pt={[x1]:e.NEVER,[w1]:e.ALWAYS,[y1]:e.LESS,[Ih]:e.LEQUAL,[M1]:e.EQUAL,[Ph]:e.GEQUAL,[b1]:e.GREATER,[S1]:e.NOTEQUAL};function mt(A,v){if(v.type===Mi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===cn||v.magFilter===Xc||v.magFilter===Ba||v.magFilter===ks||v.minFilter===cn||v.minFilter===Xc||v.minFilter===Ba||v.minFilter===ks)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,K[v.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,K[v.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,K[v.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,ft[v.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,ft[v.minFilter]),v.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ge||v.minFilter!==Ba&&v.minFilter!==ks||v.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Gt(A,v){let D=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",S));let Z=v.source,Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));let Y=G(v);if(Y!==A.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Q[Y].usedTimes++;let bt=Q[A.__cacheKey];bt!==void 0&&(Q[A.__cacheKey].usedTimes--,bt.usedTimes===0&&b(v)),A.__cacheKey=Y,A.__webglTexture=Q[Y].texture}return D}function ue(A,v,D){return Math.floor(Math.floor(A/D)/v)}function fe(A,v,D,Z){let Y=A.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,D,Z,v.data);else{Y.sort((J,nt)=>J.start-nt.start);let bt=0;for(let J=1;J<Y.length;J++){let nt=Y[bt],xt=Y[J],gt=nt.start+nt.count,dt=ue(xt.start,v.width,4),Vt=ue(nt.start,v.width,4);xt.start<=gt+1&&dt===Vt&&ue(xt.start+xt.count-1,v.width,4)===dt?nt.count=Math.max(nt.count,xt.start+xt.count-nt.start):(++bt,Y[bt]=xt)}Y.length=bt+1;let rt=e.getParameter(e.UNPACK_ROW_LENGTH),Ct=e.getParameter(e.UNPACK_SKIP_PIXELS),wt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let J=0,nt=Y.length;J<nt;J++){let xt=Y[J],gt=Math.floor(xt.start/4),dt=Math.ceil(xt.count/4),Vt=gt%v.width,L=Math.floor(gt/v.width),at=dt,et=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,Vt,L,at,et,D,Z,v.data)}A.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,rt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(e.UNPACK_SKIP_ROWS,wt)}}function $(A,v,D){let Z=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=e.TEXTURE_3D);let Q=Gt(A,v),Y=v.source;n.bindTexture(Z,A.__webglTexture,e.TEXTURE0+D);let bt=i.get(Y);if(Y.version!==bt.__version||Q===!0){n.activeTexture(e.TEXTURE0+D);let rt=ne.getPrimaries(ne.workingColorSpace),Ct=v.colorSpace===ls?null:ne.getPrimaries(v.colorSpace),wt=v.colorSpace===ls||rt===Ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let J=_(v.image,!1,s.maxTextureSize);J=pe(v,J);let nt=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),gt=T(v.internalFormat,nt,xt,v.colorSpace,v.isVideoTexture);mt(Z,v);let dt,Vt=v.mipmaps,L=v.isVideoTexture!==!0,at=bt.__version===void 0||Q===!0,et=Y.dataReady,lt=C(v,J);if(v.isDepthTexture)gt=w(v.format===zs,v.type),at&&(L?n.texStorage2D(e.TEXTURE_2D,1,gt,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,gt,J.width,J.height,0,nt,xt,null));else if(v.isDataTexture)if(Vt.length>0){L&&at&&n.texStorage2D(e.TEXTURE_2D,lt,gt,Vt[0].width,Vt[0].height);for(let j=0,q=Vt.length;j<q;j++)dt=Vt[j],L?et&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,dt.width,dt.height,nt,xt,dt.data):n.texImage2D(e.TEXTURE_2D,j,gt,dt.width,dt.height,0,nt,xt,dt.data);v.generateMipmaps=!1}else L?(at&&n.texStorage2D(e.TEXTURE_2D,lt,gt,J.width,J.height),et&&fe(v,J,nt,xt)):n.texImage2D(e.TEXTURE_2D,0,gt,J.width,J.height,0,nt,xt,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&at&&n.texStorage3D(e.TEXTURE_2D_ARRAY,lt,gt,Vt[0].width,Vt[0].height,J.depth);for(let j=0,q=Vt.length;j<q;j++)if(dt=Vt[j],v.format!==oi)if(nt!==null)if(L){if(et)if(v.layerUpdates.size>0){let yt=Tf(dt.width,dt.height,v.format,v.type);for(let kt of v.layerUpdates){let me=dt.data.subarray(kt*yt/dt.data.BYTES_PER_ELEMENT,(kt+1)*yt/dt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,kt,dt.width,dt.height,1,nt,me)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,dt.width,dt.height,J.depth,nt,dt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,gt,dt.width,dt.height,J.depth,0,dt.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?et&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,dt.width,dt.height,J.depth,nt,xt,dt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,j,gt,dt.width,dt.height,J.depth,0,nt,xt,dt.data)}else{L&&at&&n.texStorage2D(e.TEXTURE_2D,lt,gt,Vt[0].width,Vt[0].height);for(let j=0,q=Vt.length;j<q;j++)dt=Vt[j],v.format!==oi?nt!==null?L?et&&n.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,dt.width,dt.height,nt,dt.data):n.compressedTexImage2D(e.TEXTURE_2D,j,gt,dt.width,dt.height,0,dt.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?et&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,dt.width,dt.height,nt,xt,dt.data):n.texImage2D(e.TEXTURE_2D,j,gt,dt.width,dt.height,0,nt,xt,dt.data)}else if(v.isDataArrayTexture)if(L){if(at&&n.texStorage3D(e.TEXTURE_2D_ARRAY,lt,gt,J.width,J.height,J.depth),et)if(v.layerUpdates.size>0){let j=Tf(J.width,J.height,v.format,v.type);for(let q of v.layerUpdates){let yt=J.data.subarray(q*j/J.data.BYTES_PER_ELEMENT,(q+1)*j/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,q,J.width,J.height,1,nt,xt,yt)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,nt,xt,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,gt,J.width,J.height,J.depth,0,nt,xt,J.data);else if(v.isData3DTexture)L?(at&&n.texStorage3D(e.TEXTURE_3D,lt,gt,J.width,J.height,J.depth),et&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,nt,xt,J.data)):n.texImage3D(e.TEXTURE_3D,0,gt,J.width,J.height,J.depth,0,nt,xt,J.data);else if(v.isFramebufferTexture){if(at)if(L)n.texStorage2D(e.TEXTURE_2D,lt,gt,J.width,J.height);else{let j=J.width,q=J.height;for(let yt=0;yt<lt;yt++)n.texImage2D(e.TEXTURE_2D,yt,gt,j,q,0,nt,xt,null),j>>=1,q>>=1}}else if(Vt.length>0){if(L&&at){let j=_t(Vt[0]);n.texStorage2D(e.TEXTURE_2D,lt,gt,j.width,j.height)}for(let j=0,q=Vt.length;j<q;j++)dt=Vt[j],L?et&&n.texSubImage2D(e.TEXTURE_2D,j,0,0,nt,xt,dt):n.texImage2D(e.TEXTURE_2D,j,gt,nt,xt,dt);v.generateMipmaps=!1}else if(L){if(at){let j=_t(J);n.texStorage2D(e.TEXTURE_2D,lt,gt,j.width,j.height)}et&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,nt,xt,J)}else n.texImage2D(e.TEXTURE_2D,0,gt,nt,xt,J);m(v)&&p(Z),bt.__version=Y.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function st(A,v,D){if(v.image.length!==6)return;let Z=Gt(A,v),Q=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+D);let Y=i.get(Q);if(Q.version!==Y.__version||Z===!0){n.activeTexture(e.TEXTURE0+D);let bt=ne.getPrimaries(ne.workingColorSpace),rt=v.colorSpace===ls?null:ne.getPrimaries(v.colorSpace),Ct=v.colorSpace===ls||bt===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let wt=v.isCompressedTexture||v.image[0].isCompressedTexture,J=v.image[0]&&v.image[0].isDataTexture,nt=[];for(let q=0;q<6;q++)!wt&&!J?nt[q]=_(v.image[q],!0,s.maxCubemapSize):nt[q]=J?v.image[q].image:v.image[q],nt[q]=pe(v,nt[q]);let xt=nt[0],gt=r.convert(v.format,v.colorSpace),dt=r.convert(v.type),Vt=T(v.internalFormat,gt,dt,v.colorSpace),L=v.isVideoTexture!==!0,at=Y.__version===void 0||Z===!0,et=Q.dataReady,lt=C(v,xt);mt(e.TEXTURE_CUBE_MAP,v);let j;if(wt){L&&at&&n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Vt,xt.width,xt.height);for(let q=0;q<6;q++){j=nt[q].mipmaps;for(let yt=0;yt<j.length;yt++){let kt=j[yt];v.format!==oi?gt!==null?L?et&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt,0,0,kt.width,kt.height,gt,kt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt,Vt,kt.width,kt.height,0,kt.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt,0,0,kt.width,kt.height,gt,dt,kt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt,Vt,kt.width,kt.height,0,gt,dt,kt.data)}}}else{if(j=v.mipmaps,L&&at){j.length>0&&lt++;let q=_t(nt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,lt,Vt,q.width,q.height)}for(let q=0;q<6;q++)if(J){L?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,nt[q].width,nt[q].height,gt,dt,nt[q].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Vt,nt[q].width,nt[q].height,0,gt,dt,nt[q].data);for(let yt=0;yt<j.length;yt++){let me=j[yt].image[q].image;L?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt+1,0,0,me.width,me.height,gt,dt,me.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt+1,Vt,me.width,me.height,0,gt,dt,me.data)}}else{L?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,gt,dt,nt[q]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Vt,gt,dt,nt[q]);for(let yt=0;yt<j.length;yt++){let kt=j[yt];L?et&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt+1,0,0,gt,dt,kt.image[q]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt+1,Vt,gt,dt,kt.image[q])}}}m(v)&&p(e.TEXTURE_CUBE_MAP),Y.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ot(A,v,D,Z,Q,Y){let bt=r.convert(D.format,D.colorSpace),rt=r.convert(D.type),Ct=T(D.internalFormat,bt,rt,D.colorSpace),wt=i.get(v),J=i.get(D);if(J.__renderTarget=v,!wt.__hasExternalTextures){let nt=Math.max(1,v.width>>Y),xt=Math.max(1,v.height>>Y);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,Y,Ct,nt,xt,v.depth,0,bt,rt,null):n.texImage2D(Q,Y,Ct,nt,xt,0,bt,rt,null)}n.bindFramebuffer(e.FRAMEBUFFER,A),we(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,Q,J.__webglTexture,0,I(v)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,Q,J.__webglTexture,Y),n.bindFramebuffer(e.FRAMEBUFFER,null)}function zt(A,v,D){if(e.bindRenderbuffer(e.RENDERBUFFER,A),v.depthBuffer){let Z=v.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,Y=w(v.stencilBuffer,Q),bt=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(v)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(v),Y,v.width,v.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(v),Y,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,Y,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,A)}else{let Z=v.textures;for(let Q=0;Q<Z.length;Q++){let Y=Z[Q],bt=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),Ct=T(Y.internalFormat,bt,rt,Y.colorSpace);we(v)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(v),Ct,v.width,v.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(v),Ct,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,Ct,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Dt(A,v,D){let Z=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(v.depthTexture);if(Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,v.depthTexture.addEventListener("dispose",S)),Q.__webglTexture===void 0){Q.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),mt(e.TEXTURE_CUBE_MAP,v.depthTexture);let wt=r.convert(v.depthTexture.format),J=r.convert(v.depthTexture.type),nt;v.depthTexture.format===Oi?nt=e.DEPTH_COMPONENT24:v.depthTexture.format===zs&&(nt=e.DEPTH24_STENCIL8);for(let xt=0;xt<6;xt++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,nt,v.width,v.height,0,wt,J,null)}}else H(v.depthTexture,0);let Y=Q.__webglTexture,bt=I(v),rt=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,Ct=v.depthTexture.format===zs?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===Oi)we(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ct,rt,Y,0,bt):e.framebufferTexture2D(e.FRAMEBUFFER,Ct,rt,Y,0);else if(v.depthTexture.format===zs)we(v)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ct,rt,Y,0,bt):e.framebufferTexture2D(e.FRAMEBUFFER,Ct,rt,Y,0);else throw new Error("Unknown depthTexture format")}function Nt(A){let v=i.get(A),D=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Z}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(D)for(let Z=0;Z<6;Z++)Dt(v.__webglFramebuffer[Z],A,Z);else{let Z=A.texture.mipmaps;Z&&Z.length>0?Dt(v.__webglFramebuffer[0],A,0):Dt(v.__webglFramebuffer,A,0)}else if(D){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=e.createRenderbuffer(),zt(v.__webglDepthbuffer[Z],A,!1);else{let Q=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,Y)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),zt(v.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(A,v,D){let Z=i.get(A);v!==void 0&&ot(Z.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&Nt(A)}function jt(A){let v=A.texture,D=i.get(A),Z=i.get(v);A.addEventListener("dispose",R);let Q=A.textures,Y=A.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=v.version,o.memory.textures++),Y){D.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[rt]=[];for(let Ct=0;Ct<v.mipmaps.length;Ct++)D.__webglFramebuffer[rt][Ct]=e.createFramebuffer()}else D.__webglFramebuffer[rt]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)D.__webglFramebuffer[rt]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(bt)for(let rt=0,Ct=Q.length;rt<Ct;rt++){let wt=i.get(Q[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=e.createTexture(),o.memory.textures++)}if(A.samples>0&&we(A)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let Ct=Q[rt];D.__webglColorRenderbuffer[rt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let wt=r.convert(Ct.format,Ct.colorSpace),J=r.convert(Ct.type),nt=T(Ct.internalFormat,wt,J,Ct.colorSpace,A.isXRRenderTarget===!0),xt=I(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,xt,nt,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,D.__webglColorRenderbuffer[rt])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),zt(D.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),mt(e.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ct=0;Ct<v.mipmaps.length;Ct++)ot(D.__webglFramebuffer[rt][Ct],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ct);else ot(D.__webglFramebuffer[rt],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(v)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(bt){for(let rt=0,Ct=Q.length;rt<Ct;rt++){let wt=Q[rt],J=i.get(wt),nt=e.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(nt,J.__webglTexture),mt(nt,wt),ot(D.__webglFramebuffer,A,wt,e.COLOR_ATTACHMENT0+rt,nt,0),m(wt)&&p(nt)}n.unbindTexture()}else{let rt=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(rt,Z.__webglTexture),mt(rt,v),v.mipmaps&&v.mipmaps.length>0)for(let Ct=0;Ct<v.mipmaps.length;Ct++)ot(D.__webglFramebuffer[Ct],A,v,e.COLOR_ATTACHMENT0,rt,Ct);else ot(D.__webglFramebuffer,A,v,e.COLOR_ATTACHMENT0,rt,0);m(v)&&p(rt),n.unbindTexture()}A.depthBuffer&&Nt(A)}function Kt(A){let v=A.textures;for(let D=0,Z=v.length;D<Z;D++){let Q=v[D];if(m(Q)){let Y=y(A),bt=i.get(Q).__webglTexture;n.bindTexture(Y,bt),p(Y),n.unbindTexture()}}}let le=[],qt=[];function Se(A){if(A.samples>0){if(we(A)===!1){let v=A.textures,D=A.width,Z=A.height,Q=e.COLOR_BUFFER_BIT,Y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=i.get(A),rt=v.length>1;if(rt)for(let wt=0;wt<v.length;wt++)n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+wt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+wt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);let Ct=A.texture.mipmaps;Ct&&Ct.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let wt=0;wt<v.length;wt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),rt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);let J=i.get(v[wt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,D,Z,0,0,D,Z,Q,e.NEAREST),l===!0&&(le.length=0,qt.length=0,le.push(e.COLOR_ATTACHMENT0+wt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(le.push(Y),qt.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,qt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<v.length;wt++){n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+wt,e.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);let J=i.get(v[wt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+wt,e.TEXTURE_2D,J,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let v=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function I(A){return Math.min(s.maxSamples,A.samples)}function we(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Qt(A){let v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function pe(A,v){let D=A.colorSpace,Z=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||D!==fr&&D!==ls&&(ne.getTransfer(D)===de?(Z!==oi||Q!==Qn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",D)),v}function _t(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=it,this.rebindTextures=Le,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=we,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function xS(e,t){function n(i,s=ls){let r,o=ne.getTransfer(s);if(i===Qn)return e.UNSIGNED_BYTE;if(i===Yc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return e.UNSIGNED_SHORT_5_5_5_1;if(i===mf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===gf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ff)return e.BYTE;if(i===pf)return e.SHORT;if(i===Co)return e.UNSIGNED_SHORT;if(i===qc)return e.INT;if(i===yi)return e.UNSIGNED_INT;if(i===Mi)return e.FLOAT;if(i===ri)return e.HALF_FLOAT;if(i===vf)return e.ALPHA;if(i===_f)return e.RGB;if(i===oi)return e.RGBA;if(i===Oi)return e.DEPTH_COMPONENT;if(i===zs)return e.DEPTH_STENCIL;if(i===xf)return e.RED;if(i===Zc)return e.RED_INTEGER;if(i===vr)return e.RG;if(i===Qc)return e.RG_INTEGER;if(i===Jc)return e.RGBA_INTEGER;if(i===ka||i===za||i===Va||i===Ga)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Kc||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nh||i===ih)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rh)return r.COMPRESSED_R11_EAC;if(i===oh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ah)return r.COMPRESSED_RG11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===vh||i===_h||i===xh||i===yh||i===Mh||i===bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===wh||i===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sh)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Eh||i===Ch||i===Rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var yS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MS=`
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

}`,kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Pa(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new he({vertexShader:yS,fragmentShader:MS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ne(new as(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends os{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new kf,p={},y=n.getContextAttributes(),T=null,w=null,C=[],S=[],R=new Ht,x=null,b=new pn;b.viewport=new Re;let W=new pn;W.viewport=new Re;let E=[b,W],O=new Gc,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=C[$];return st===void 0&&(st=new Ao,C[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=C[$];return st===void 0&&(st=new Ao,C[$]=st),st.getGripSpace()},this.getHand=function($){let st=C[$];return st===void 0&&(st=new Ao,C[$]=st),st.getHandSpace()};function H($){let st=S.indexOf($.inputSource);if(st===-1)return;let ot=C[st];ot!==void 0&&(ot.update($.inputSource,$.frame,c||o),ot.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let $=0;$<C.length;$++){let st=S[$];st!==null&&(S[$]=null,C[$].disconnect(st))}N=null,G=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(T),d=null,u=null,f=null,s=null,w=null,fe.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await n.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,zt=null,Dt=null;y.depth&&(Dt=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ot=y.stencil?zs:Oi,zt=y.stencil?Ro:yi);let Nt={colorFormat:n.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new bn(u.textureWidth,u.textureHeight,{format:oi,type:Qn,depthTexture:new Fs(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new bn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z($){for(let st=0;st<$.removed.length;st++){let ot=$.removed[st],zt=S.indexOf(ot);zt>=0&&(S[zt]=null,C[zt].disconnect(ot))}for(let st=0;st<$.added.length;st++){let ot=$.added[st],zt=S.indexOf(ot);if(zt===-1){for(let Nt=0;Nt<C.length;Nt++)if(Nt>=S.length){S.push(ot),zt=Nt;break}else if(S[Nt]===null){S[Nt]=ot,zt=Nt;break}if(zt===-1)break}let Dt=C[zt];Dt&&Dt.connect(ot)}}let it=new F,K=new F;function ft($,st,ot){it.setFromMatrixPosition(st.matrixWorld),K.setFromMatrixPosition(ot.matrixWorld);let zt=it.distanceTo(K),Dt=st.projectionMatrix.elements,Nt=ot.projectionMatrix.elements,Le=Dt[14]/(Dt[10]-1),jt=Dt[14]/(Dt[10]+1),Kt=(Dt[9]+1)/Dt[5],le=(Dt[9]-1)/Dt[5],qt=(Dt[8]-1)/Dt[0],Se=(Nt[8]+1)/Nt[0],I=Le*qt,we=Le*Se,Qt=zt/(-qt+Se),pe=Qt*-qt;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pe),$.translateZ(Qt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let _t=Le+Qt,A=jt+Qt,v=I-pe,D=we+(zt-pe),Z=Kt*jt/A*_t,Q=le*jt/A*_t;$.projectionMatrix.makePerspective(v,D,Z,Q,_t,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function pt($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,ot=$.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),O.near=W.near=b.near=st,O.far=W.far=b.far=ot,(N!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),N=O.near,G=O.far),O.layers.mask=$.layers.mask|6,b.layers.mask=O.layers.mask&-5,W.layers.mask=O.layers.mask&-3;let zt=$.parent,Dt=O.cameras;pt(O,zt);for(let Nt=0;Nt<Dt.length;Nt++)pt(Dt[Nt],zt);Dt.length===2?ft(O,b,W):O.projectionMatrix.copy(b.projectionMatrix),mt($,O,zt)};function mt($,st,ot){ot===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(ot.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return p[$]};let Gt=null;function ue($,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let zt=!1;ot.length!==O.cameras.length&&(O.cameras.length=0,zt=!0);for(let jt=0;jt<ot.length;jt++){let Kt=ot[jt],le=null;if(d!==null)le=d.getViewport(Kt);else{let Se=f.getViewSubImage(u,Kt);le=Se.viewport,jt===0&&(t.setRenderTargetTextures(w,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(w))}let qt=E[jt];qt===void 0&&(qt=new pn,qt.layers.enable(jt),qt.viewport=new Re,E[jt]=qt),qt.matrix.fromArray(Kt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Kt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(le.x,le.y,le.width,le.height),jt===0&&(O.matrix.copy(qt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),zt===!0&&O.cameras.push(qt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let jt=f.getDepthInformation(ot[0]);jt&&jt.isValid&&jt.texture&&m.init(jt,s.renderState)}if(Dt&&Dt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let jt=0;jt<ot.length;jt++){let Kt=ot[jt].camera;if(Kt){let le=p[Kt];le||(le=new Pa,p[Kt]=le);let qt=f.getCameraImage(Kt);le.sourceTexture=qt}}}}for(let ot=0;ot<C.length;ot++){let zt=S[ot],Dt=C[ot];zt!==null&&Dt!==void 0&&Dt.update(zt,st,c||o)}Gt&&Gt($,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}let fe=new tv;fe.setAnimationLoop(ue),this.setAnimationLoop=function($){Gt=$},this.dispose=function(){}}},Mr=new ki,bS=new Ve;function SS(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bf(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,T,w){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),T=y.envMap,w=y.envMapRotation;T&&(m.envMap.value=T,Mr.copy(w),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),m.envMapRotation.value.setFromMatrix4(bS.makeRotationFromEuler(Mr)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=T*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wS(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){let w=T.program;i.uniformBlockBinding(y,w)}function c(y,T){let w=s[y.id];w===void 0&&(g(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(y,C);let S=t.render.frame;r[y.id]!==S&&(u(y),r[y.id]=S)}function h(y){let T=f();y.__bindingPointIndex=T;let w=e.createBuffer(),C=y.__size,S=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,C,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,w),w}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let T=s[y.id],w=y.uniforms,C=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let S=0,R=w.length;S<R;S++){let x=Array.isArray(w[S])?w[S]:[w[S]];for(let b=0,W=x.length;b<W;b++){let E=x[b];if(d(E,S,b,C)===!0){let O=E.__offset,N=Array.isArray(E.value)?E.value:[E.value],G=0;for(let H=0;H<N.length;H++){let k=N[H],z=_(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,O+G,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,G),G+=z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,E.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(y,T,w,C){let S=y.value,R=T+"_"+w;if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:C[R]=S.clone(),!0;{let x=C[R];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return C[R]=S,!0}else if(x.equals(S)===!1)return x.copy(S),!0}return!1}function g(y){let T=y.uniforms,w=0,C=16;for(let R=0,x=T.length;R<x;R++){let b=Array.isArray(T[R])?T[R]:[T[R]];for(let W=0,E=b.length;W<E;W++){let O=b[W],N=Array.isArray(O.value)?O.value:[O.value];for(let G=0,H=N.length;G<H;G++){let k=N[G],z=_(k),it=w%C,K=it%z.boundary,ft=it+K;w+=K,ft!==0&&C-ft<z.storage&&(w+=C-ft),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=w,w+=z.storage}}}let S=w%C;return S>0&&(w+=C-S),y.__size=w,y.__cache={},this}function _(y){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Bt("WebGLRenderer: Unsupported uniform value type.",y),T}function m(y){let T=y.target;T.removeEventListener("dispose",m);let w=o.indexOf(T.__bindingPointIndex);o.splice(w,1),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let y in s)e.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var TS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function AS(){return zi===null&&(zi=new Tc(TS,16,16,vr,ri),zi.name="DFG_LUT",zi.minFilter=cn,zi.magFilter=cn,zi.wrapS=Ni,zi.wrapT=Ni,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Oh=class{constructor(t={}){let{canvas:n=T1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Qn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,m=new Set([Jc,Qc,Zc]),p=new Set([Qn,yi,Co,Ro,Yc,$c]),y=new Uint32Array(4),T=new Int32Array(4),w=null,C=null,S=[],R=[],x=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,W=!1;this._outputColorSpace=Xn;let E=0,O=0,N=null,G=-1,H=null,k=new Re,z=new Re,it=null,K=new ae(0),ft=0,pt=n.width,mt=n.height,Gt=1,ue=null,fe=null,$=new Re(0,0,pt,mt),st=new Re(0,0,pt,mt),ot=!1,zt=new Ra,Dt=!1,Nt=!1,Le=new Ve,jt=new F,Kt=new Re,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Se(){return N===null?Gt:1}let I=i;function we(M,U){return n.getContext(M,U)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"183"}`),n.addEventListener("webglcontextlost",yt,!1),n.addEventListener("webglcontextrestored",kt,!1),n.addEventListener("webglcontextcreationerror",me,!1),I===null){let U="webgl2";if(I=we(U,M),I===null)throw we(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw Ot("WebGLRenderer: "+M.message),M}let Qt,pe,_t,A,v,D,Z,Q,Y,bt,rt,Ct,wt,J,nt,xt,gt,dt,Vt,L,at,et,lt;function j(){Qt=new FM(I),Qt.init(),at=new xS(I,Qt),pe=new AM(I,Qt,t,at),_t=new vS(I,Qt),pe.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),A=new OM(I),v=new iS,D=new _S(I,Qt,_t,v,pe,at,A),Z=new DM(b),Q=new Gy(I),et=new wM(I,Q),Y=new UM(I,Q,A,et),bt=new kM(I,Y,Q,et,A),dt=new BM(I,pe,D),nt=new EM(v),rt=new nS(b,Z,Qt,pe,et,nt),Ct=new SS(b,v),wt=new rS,J=new uS(Qt),gt=new SM(b,Z,_t,bt,g,l),xt=new gS(b,bt,pe),lt=new wS(I,A,pe,_t),Vt=new TM(I,Qt,A),L=new NM(I,Qt,A),A.programs=rt.programs,b.capabilities=pe,b.extensions=Qt,b.properties=v,b.renderLists=wt,b.shadowMap=xt,b.state=_t,b.info=A}j(),_!==Qn&&(x=new VM(_,n.width,n.height,s,r));let q=new zf(b,I);this.xr=q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=Qt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Qt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Gt},this.setPixelRatio=function(M){M!==void 0&&(Gt=M,this.setSize(pt,mt,!1))},this.getSize=function(M){return M.set(pt,mt)},this.setSize=function(M,U,X=!0){if(q.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=M,mt=U,n.width=Math.floor(M*Gt),n.height=Math.floor(U*Gt),X===!0&&(n.style.width=M+"px",n.style.height=U+"px"),x!==null&&x.setSize(n.width,n.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(pt*Gt,mt*Gt).floor()},this.setDrawingBufferSize=function(M,U,X){pt=M,mt=U,Gt=X,n.width=Math.floor(M*X),n.height=Math.floor(U*X),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(_===Qn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(k)},this.getViewport=function(M){return M.copy($)},this.setViewport=function(M,U,X,V){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,U,X,V),_t.viewport(k.copy($).multiplyScalar(Gt).round())},this.getScissor=function(M){return M.copy(st)},this.setScissor=function(M,U,X,V){M.isVector4?st.set(M.x,M.y,M.z,M.w):st.set(M,U,X,V),_t.scissor(z.copy(st).multiplyScalar(Gt).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(M){_t.setScissorTest(ot=M)},this.setOpaqueSort=function(M){ue=M},this.setTransparentSort=function(M){fe=M},this.getClearColor=function(M){return M.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,X=!0){let V=0;if(M){let B=!1;if(N!==null){let ht=N.texture.format;B=m.has(ht)}if(B){let ht=N.texture.type,vt=p.has(ht),ut=gt.getClearColor(),St=gt.getClearAlpha(),Rt=ut.r,Wt=ut.g,$t=ut.b;vt?(y[0]=Rt,y[1]=Wt,y[2]=$t,y[3]=St,I.clearBufferuiv(I.COLOR,0,y)):(T[0]=Rt,T[1]=Wt,T[2]=$t,T[3]=St,I.clearBufferiv(I.COLOR,0,T))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),X&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",yt,!1),n.removeEventListener("webglcontextrestored",kt,!1),n.removeEventListener("webglcontextcreationerror",me,!1),gt.dispose(),wt.dispose(),J.dispose(),v.dispose(),Z.dispose(),bt.dispose(),et.dispose(),lt.dispose(),rt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Me),q.removeEventListener("sessionend",wn),rn.stop()};function yt(M){M.preventDefault(),yf("WebGLRenderer: Context Lost."),W=!0}function kt(){yf("WebGLRenderer: Context Restored."),W=!1;let M=A.autoReset,U=xt.enabled,X=xt.autoUpdate,V=xt.needsUpdate,B=xt.type;j(),A.autoReset=M,xt.enabled=U,xt.autoUpdate=X,xt.needsUpdate=V,xt.type=B}function me(M){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function se(M){let U=M.target;U.removeEventListener("dispose",se),ci(U)}function ci(M){P(M),v.remove(M)}function P(M){let U=v.get(M).programs;U!==void 0&&(U.forEach(function(X){rt.releaseProgram(X)}),M.isShaderMaterial&&rt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,X,V,B,ht){U===null&&(U=le);let vt=B.isMesh&&B.matrixWorld.determinant()<0,ut=Gv(M,U,X,V,B);_t.setMaterial(V,vt);let St=X.index,Rt=1;if(V.wireframe===!0){if(St=Y.getWireframeAttribute(X),St===void 0)return;Rt=2}let Wt=X.drawRange,$t=X.attributes.position,Pt=Wt.start*Rt,ge=(Wt.start+Wt.count)*Rt;ht!==null&&(Pt=Math.max(Pt,ht.start*Rt),ge=Math.min(ge,(ht.start+ht.count)*Rt)),St!==null?(Pt=Math.max(Pt,0),ge=Math.min(ge,St.count)):$t!=null&&(Pt=Math.max(Pt,0),ge=Math.min(ge,$t.count));let Oe=ge-Pt;if(Oe<0||Oe===1/0)return;et.setup(B,V,ut,X,St);let De,ve=Vt;if(St!==null&&(De=Q.get(St),ve=L,ve.setIndex(De)),B.isMesh)V.wireframe===!0?(_t.setLineWidth(V.wireframeLinewidth*Se()),ve.setMode(I.LINES)):ve.setMode(I.TRIANGLES);else if(B.isLine){let hn=V.linewidth;hn===void 0&&(hn=1),_t.setLineWidth(hn*Se()),B.isLineSegments?ve.setMode(I.LINES):B.isLineLoop?ve.setMode(I.LINE_LOOP):ve.setMode(I.LINE_STRIP)}else B.isPoints?ve.setMode(I.POINTS):B.isSprite&&ve.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ba("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ve.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let hn=B._multiDrawStarts,Tt=B._multiDrawCounts,Pn=B._multiDrawCount,re=St?Q.get(St).bytesPerElement:1,hi=v.get(V).currentProgram.getUniforms();for(let Si=0;Si<Pn;Si++)hi.setValue(I,"_gl_DrawID",Si),ve.render(hn[Si]/re,Tt[Si])}else if(B.isInstancedMesh)ve.renderInstances(Pt,Oe,B.count);else if(X.isInstancedBufferGeometry){let hn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,hn);ve.renderInstances(Pt,Oe,Tt)}else ve.render(Pt,Oe)};function tt(M,U,X){M.transparent===!0&&M.side===Rn&&M.forceSinglePass===!1?(M.side=Sn,M.needsUpdate=!0,Ja(M,U,X),M.side=rs,M.needsUpdate=!0,Ja(M,U,X),M.side=Rn):Ja(M,U,X)}this.compile=function(M,U,X=null){X===null&&(X=M),C=J.get(X),C.init(U),R.push(C),X.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(C.pushLight(B),B.castShadow&&C.pushShadow(B))}),M!==X&&M.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(C.pushLight(B),B.castShadow&&C.pushShadow(B))}),C.setupLights();let V=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ht=B.material;if(ht)if(Array.isArray(ht))for(let vt=0;vt<ht.length;vt++){let ut=ht[vt];tt(ut,X,B),V.add(ut)}else tt(ht,X,B),V.add(ht)}),C=R.pop(),V},this.compileAsync=function(M,U,X=null){let V=this.compile(M,U,X);return new Promise(B=>{function ht(){if(V.forEach(function(vt){v.get(vt).currentProgram.isReady()&&V.delete(vt)}),V.size===0){B(M);return}setTimeout(ht,10)}Qt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ut=null;function te(M){Ut&&Ut(M)}function Me(){rn.stop()}function wn(){rn.start()}let rn=new tv;rn.setAnimationLoop(te),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(M){Ut=M,q.setAnimationLoop(M),M===null?rn.stop():rn.start()},q.addEventListener("sessionstart",Me),q.addEventListener("sessionend",wn),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;let X=q.enabled===!0&&q.isPresenting===!0,V=x!==null&&(N===null||X)&&x.begin(b,N);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,U,N),C=J.get(M,R.length),C.init(U),R.push(C),Le.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),zt.setFromProjectionMatrix(Le,_i,U.reversedDepth),Nt=this.localClippingEnabled,Dt=nt.init(this.clippingPlanes,Nt),w=wt.get(M,S.length),w.init(),S.push(w),q.enabled===!0&&q.isPresenting===!0){let vt=b.xr.getDepthSensingMesh();vt!==null&&Hs(vt,U,-1/0,b.sortObjects)}Hs(M,U,0,b.sortObjects),w.finish(),b.sortObjects===!0&&w.sort(ue,fe),qt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,qt&&gt.addToRenderList(w,M),this.info.render.frame++,Dt===!0&&nt.beginShadows();let B=C.state.shadowsArray;if(xt.render(B,M,U),Dt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(V&&x.hasRenderPass())===!1){let vt=w.opaque,ut=w.transmissive;if(C.setupLights(),U.isArrayCamera){let St=U.cameras;if(ut.length>0)for(let Rt=0,Wt=St.length;Rt<Wt;Rt++){let $t=St[Rt];ip(vt,ut,M,$t)}qt&&gt.render(M);for(let Rt=0,Wt=St.length;Rt<Wt;Rt++){let $t=St[Rt];np(w,M,$t,$t.viewport)}}else ut.length>0&&ip(vt,ut,M,U),qt&&gt.render(M),np(w,M,U)}N!==null&&O===0&&(D.updateMultisampleRenderTarget(N),D.updateRenderTargetMipmap(N)),V&&x.end(b),M.isScene===!0&&M.onAfterRender(b,M,U),et.resetDefaultState(),G=-1,H=null,R.pop(),R.length>0?(C=R[R.length-1],Dt===!0&&nt.setGlobalState(b.clippingPlanes,C.state.camera)):C=null,S.pop(),S.length>0?w=S[S.length-1]:w=null};function Hs(M,U,X,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)C.pushLight(M),M.castShadow&&C.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||zt.intersectsSprite(M)){V&&Kt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Le);let vt=bt.update(M),ut=M.material;ut.visible&&w.push(M,vt,ut,X,Kt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||zt.intersectsObject(M))){let vt=bt.update(M),ut=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Kt.copy(M.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Kt.copy(vt.boundingSphere.center)),Kt.applyMatrix4(M.matrixWorld).applyMatrix4(Le)),Array.isArray(ut)){let St=vt.groups;for(let Rt=0,Wt=St.length;Rt<Wt;Rt++){let $t=St[Rt],Pt=ut[$t.materialIndex];Pt&&Pt.visible&&w.push(M,vt,Pt,X,Kt.z,$t)}}else ut.visible&&w.push(M,vt,ut,X,Kt.z,null)}}let ht=M.children;for(let vt=0,ut=ht.length;vt<ut;vt++)Hs(ht[vt],U,X,V)}function np(M,U,X,V){let{opaque:B,transmissive:ht,transparent:vt}=M;C.setupLightsView(X),Dt===!0&&nt.setGlobalState(b.clippingPlanes,X),V&&_t.viewport(k.copy(V)),B.length>0&&Qa(B,U,X),ht.length>0&&Qa(ht,U,X),vt.length>0&&Qa(vt,U,X),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ip(M,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[V.id]===void 0){let Pt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[V.id]=new bn(1,1,{generateMipmaps:!0,type:Pt?ri:Qn,minFilter:ks,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ht=C.state.transmissionRenderTarget[V.id],vt=V.viewport||k;ht.setSize(vt.z*b.transmissionResolutionScale,vt.w*b.transmissionResolutionScale);let ut=b.getRenderTarget(),St=b.getActiveCubeFace(),Rt=b.getActiveMipmapLevel();b.setRenderTarget(ht),b.getClearColor(K),ft=b.getClearAlpha(),ft<1&&b.setClearColor(16777215,.5),b.clear(),qt&&gt.render(X);let Wt=b.toneMapping;b.toneMapping=xi;let $t=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),C.setupLightsView(V),Dt===!0&&nt.setGlobalState(b.clippingPlanes,V),Qa(M,X,V),D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ge=0,Oe=U.length;ge<Oe;ge++){let De=U[ge],{object:ve,geometry:hn,material:Tt,group:Pn}=De;if(Tt.side===Rn&&ve.layers.test(V.layers)){let re=Tt.side;Tt.side=Sn,Tt.needsUpdate=!0,sp(ve,X,V,hn,Tt,Pn),Tt.side=re,Tt.needsUpdate=!0,Pt=!0}}Pt===!0&&(D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht))}b.setRenderTarget(ut,St,Rt),b.setClearColor(K,ft),$t!==void 0&&(V.viewport=$t),b.toneMapping=Wt}function Qa(M,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let B=0,ht=M.length;B<ht;B++){let vt=M[B],{object:ut,geometry:St,group:Rt}=vt,Wt=vt.material;Wt.allowOverride===!0&&V!==null&&(Wt=V),ut.layers.test(X.layers)&&sp(ut,U,X,St,Wt,Rt)}}function sp(M,U,X,V,B,ht){M.onBeforeRender(b,U,X,V,B,ht),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(b,U,X,V,M,ht),B.transparent===!0&&B.side===Rn&&B.forceSinglePass===!1?(B.side=Sn,B.needsUpdate=!0,b.renderBufferDirect(X,U,V,B,M,ht),B.side=rs,B.needsUpdate=!0,b.renderBufferDirect(X,U,V,B,M,ht),B.side=Rn):b.renderBufferDirect(X,U,V,B,M,ht),M.onAfterRender(b,U,X,V,B,ht)}function Ja(M,U,X){U.isScene!==!0&&(U=le);let V=v.get(M),B=C.state.lights,ht=C.state.shadowsArray,vt=B.state.version,ut=rt.getParameters(M,B.state,ht,U,X),St=rt.getProgramCacheKey(ut),Rt=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Wt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=Z.get(M.envMap||V.environment,Wt),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",se),Rt=new Map,V.programs=Rt);let $t=Rt.get(St);if($t!==void 0){if(V.currentProgram===$t&&V.lightsStateVersion===vt)return op(M,ut),$t}else ut.uniforms=rt.getUniforms(M),M.onBeforeCompile(ut,b),$t=rt.acquireProgram(ut,St),Rt.set(St,$t),V.uniforms=ut.uniforms;let Pt=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pt.clippingPlanes=nt.uniform),op(M,ut),V.needsLights=Wv(M),V.lightsStateVersion=vt,V.needsLights&&(Pt.ambientLightColor.value=B.state.ambient,Pt.lightProbe.value=B.state.probe,Pt.directionalLights.value=B.state.directional,Pt.directionalLightShadows.value=B.state.directionalShadow,Pt.spotLights.value=B.state.spot,Pt.spotLightShadows.value=B.state.spotShadow,Pt.rectAreaLights.value=B.state.rectArea,Pt.ltc_1.value=B.state.rectAreaLTC1,Pt.ltc_2.value=B.state.rectAreaLTC2,Pt.pointLights.value=B.state.point,Pt.pointLightShadows.value=B.state.pointShadow,Pt.hemisphereLights.value=B.state.hemi,Pt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pt.spotLightMatrix.value=B.state.spotLightMatrix,Pt.spotLightMap.value=B.state.spotLightMap,Pt.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=$t,V.uniformsList=null,$t}function rp(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Do.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function op(M,U){let X=v.get(M);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Gv(M,U,X,V,B){U.isScene!==!0&&(U=le),D.resetTextureUnits();let ht=U.fog,vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ut=N===null?b.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:fr,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Rt=Z.get(V.envMap||vt,St),Wt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$t=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!X.morphAttributes.position,ge=!!X.morphAttributes.normal,Oe=!!X.morphAttributes.color,De=xi;V.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(De=b.toneMapping);let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,hn=ve!==void 0?ve.length:0,Tt=v.get(V),Pn=C.state.lights;if(Dt===!0&&(Nt===!0||M!==H)){let Ke=M===H&&V.id===G;nt.setState(V,M,Ke)}let re=!1;V.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Pn.state.version||Tt.outputColorSpace!==ut||B.isBatchedMesh&&Tt.batching===!1||!B.isBatchedMesh&&Tt.batching===!0||B.isBatchedMesh&&Tt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Tt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Tt.instancing===!1||!B.isInstancedMesh&&Tt.instancing===!0||B.isSkinnedMesh&&Tt.skinning===!1||!B.isSkinnedMesh&&Tt.skinning===!0||B.isInstancedMesh&&Tt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Tt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Tt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Tt.instancingMorph===!1&&B.morphTexture!==null||Tt.envMap!==Rt||V.fog===!0&&Tt.fog!==ht||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Wt||Tt.vertexTangents!==$t||Tt.morphTargets!==Pt||Tt.morphNormals!==ge||Tt.morphColors!==Oe||Tt.toneMapping!==De||Tt.morphTargetsCount!==hn)&&(re=!0):(re=!0,Tt.__version=V.version);let hi=Tt.currentProgram;re===!0&&(hi=Ja(V,U,B));let Si=!1,Ws=!1,Ar=!1,ye=hi.getUniforms(),on=Tt.uniforms;if(_t.useProgram(hi.program)&&(Si=!0,Ws=!0,Ar=!0),V.id!==G&&(G=V.id,Ws=!0),Si||H!==M){_t.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ye.setValue(I,"projectionMatrix",M.projectionMatrix),ye.setValue(I,"viewMatrix",M.matrixWorldInverse);let ps=ye.map.cameraPosition;ps!==void 0&&ps.setValue(I,jt.setFromMatrixPosition(M.matrixWorld)),pe.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),H!==M&&(H=M,Ws=!0,Ar=!0)}if(Tt.needsLights&&(Pn.state.directionalShadowMap.length>0&&ye.setValue(I,"directionalShadowMap",Pn.state.directionalShadowMap,D),Pn.state.spotShadowMap.length>0&&ye.setValue(I,"spotShadowMap",Pn.state.spotShadowMap,D),Pn.state.pointShadowMap.length>0&&ye.setValue(I,"pointShadowMap",Pn.state.pointShadowMap,D)),B.isSkinnedMesh){ye.setOptional(I,B,"bindMatrix"),ye.setOptional(I,B,"bindMatrixInverse");let Ke=B.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ye.setValue(I,"boneTexture",Ke.boneTexture,D))}B.isBatchedMesh&&(ye.setOptional(I,B,"batchingTexture"),ye.setValue(I,"batchingTexture",B._matricesTexture,D),ye.setOptional(I,B,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",B._indirectTexture,D),ye.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",B._colorsTexture,D));let fs=X.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&dt.update(B,X,hi),(Ws||Tt.receiveShadow!==B.receiveShadow)&&(Tt.receiveShadow=B.receiveShadow,ye.setValue(I,"receiveShadow",B.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=AS()),Ws&&(ye.setValue(I,"toneMappingExposure",b.toneMappingExposure),Tt.needsLights&&Hv(on,Ar),ht&&V.fog===!0&&Ct.refreshFogUniforms(on,ht),Ct.refreshMaterialUniforms(on,V,Gt,mt,C.state.transmissionRenderTarget[M.id]),Do.upload(I,rp(Tt),on,D)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Do.upload(I,rp(Tt),on,D),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(I,"center",B.center),ye.setValue(I,"modelViewMatrix",B.modelViewMatrix),ye.setValue(I,"normalMatrix",B.normalMatrix),ye.setValue(I,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ke=V.uniformsGroups;for(let ps=0,Er=Ke.length;ps<Er;ps++){let ap=Ke[ps];lt.update(ap,hi),lt.bind(ap,hi)}}return hi}function Hv(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Wv(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,U,X){let V=v.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),v.get(M.texture).__webglTexture=U,v.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let X=v.get(M);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0};let Xv=I.createFramebuffer();this.setRenderTarget=function(M,U=0,X=0){N=M,E=U,O=X;let V=null,B=!1,ht=!1;if(M){let ut=v.get(M);if(ut.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(I.FRAMEBUFFER,ut.__webglFramebuffer),k.copy(M.viewport),z.copy(M.scissor),it=M.scissorTest,_t.viewport(k),_t.scissor(z),_t.setScissorTest(it),G=-1;return}else if(ut.__webglFramebuffer===void 0)D.setupRenderTarget(M);else if(ut.__hasExternalTextures)D.rebindTextures(M,v.get(M.texture).__webglTexture,v.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Wt=M.depthTexture;if(ut.__boundDepthTexture!==Wt){if(Wt!==null&&v.has(Wt)&&(M.width!==Wt.image.width||M.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(M)}}let St=M.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ht=!0);let Rt=v.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?V=Rt[U][X]:V=Rt[U],B=!0):M.samples>0&&D.useMultisampledRTT(M)===!1?V=v.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?V=Rt[X]:V=Rt,k.copy(M.viewport),z.copy(M.scissor),it=M.scissorTest}else k.copy($).multiplyScalar(Gt).floor(),z.copy(st).multiplyScalar(Gt).floor(),it=ot;if(X!==0&&(V=Xv),_t.bindFramebuffer(I.FRAMEBUFFER,V)&&_t.drawBuffers(M,V),_t.viewport(k),_t.scissor(z),_t.setScissorTest(it),B){let ut=v.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,ut.__webglTexture,X)}else if(ht){let ut=U;for(let St=0;St<M.textures.length;St++){let Rt=v.get(M.textures[St]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+St,Rt.__webglTexture,X,ut)}}else if(M!==null&&X!==0){let ut=v.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ut.__webglTexture,X)}G=-1},this.readRenderTargetPixels=function(M,U,X,V,B,ht,vt,ut=0){if(!(M&&M.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=v.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){_t.bindFramebuffer(I.FRAMEBUFFER,St);try{let Rt=M.textures[ut],Wt=Rt.format,$t=Rt.type;if(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ut),!pe.textureFormatReadable(Wt)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable($t)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&X>=0&&X<=M.height-B&&I.readPixels(U,X,V,B,at.convert(Wt),at.convert($t),ht)}finally{let Rt=N!==null?v.get(N).__webglFramebuffer:null;_t.bindFramebuffer(I.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,U,X,V,B,ht,vt,ut=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=v.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(U>=0&&U<=M.width-V&&X>=0&&X<=M.height-B){_t.bindFramebuffer(I.FRAMEBUFFER,St);let Rt=M.textures[ut],Wt=Rt.format,$t=Rt.type;if(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ut),!pe.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),I.readPixels(U,X,V,B,at.convert(Wt),at.convert($t),0);let ge=N!==null?v.get(N).__webglFramebuffer:null;_t.bindFramebuffer(I.FRAMEBUFFER,ge);let Oe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await E1(I,Oe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(Pt),I.deleteSync(Oe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,X=0){let V=Math.pow(2,-X),B=Math.floor(M.image.width*V),ht=Math.floor(M.image.height*V),vt=U!==null?U.x:0,ut=U!==null?U.y:0;D.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,vt,ut,B,ht),_t.unbindTexture()};let qv=I.createFramebuffer(),Yv=I.createFramebuffer();this.copyTextureToTexture=function(M,U,X=null,V=null,B=0,ht=0){let vt,ut,St,Rt,Wt,$t,Pt,ge,Oe,De=M.isCompressedTexture?M.mipmaps[ht]:M.image;if(X!==null)vt=X.max.x-X.min.x,ut=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Rt=X.min.x,Wt=X.min.y,$t=X.isBox3?X.min.z:0;else{let on=Math.pow(2,-B);vt=Math.floor(De.width*on),ut=Math.floor(De.height*on),M.isDataArrayTexture?St=De.depth:M.isData3DTexture?St=Math.floor(De.depth*on):St=1,Rt=0,Wt=0,$t=0}V!==null?(Pt=V.x,ge=V.y,Oe=V.z):(Pt=0,ge=0,Oe=0);let ve=at.convert(U.format),hn=at.convert(U.type),Tt;U.isData3DTexture?(D.setTexture3D(U,0),Tt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(D.setTexture2DArray(U,0),Tt=I.TEXTURE_2D_ARRAY):(D.setTexture2D(U,0),Tt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let Pn=I.getParameter(I.UNPACK_ROW_LENGTH),re=I.getParameter(I.UNPACK_IMAGE_HEIGHT),hi=I.getParameter(I.UNPACK_SKIP_PIXELS),Si=I.getParameter(I.UNPACK_SKIP_ROWS),Ws=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,De.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,De.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$t);let Ar=M.isDataArrayTexture||M.isData3DTexture,ye=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let on=v.get(M),fs=v.get(U),Ke=v.get(on.__renderTarget),ps=v.get(fs.__renderTarget);_t.bindFramebuffer(I.READ_FRAMEBUFFER,Ke.__webglFramebuffer),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,ps.__webglFramebuffer);for(let Er=0;Er<St;Er++)Ar&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,v.get(M).__webglTexture,B,$t+Er),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,v.get(U).__webglTexture,ht,Oe+Er)),I.blitFramebuffer(Rt,Wt,vt,ut,Pt,ge,vt,ut,I.DEPTH_BUFFER_BIT,I.NEAREST);_t.bindFramebuffer(I.READ_FRAMEBUFFER,null),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||v.has(M)){let on=v.get(M),fs=v.get(U);_t.bindFramebuffer(I.READ_FRAMEBUFFER,qv),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yv);for(let Ke=0;Ke<St;Ke++)Ar?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,B,$t+Ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,B),ye?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fs.__webglTexture,ht,Oe+Ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fs.__webglTexture,ht),B!==0?I.blitFramebuffer(Rt,Wt,vt,ut,Pt,ge,vt,ut,I.COLOR_BUFFER_BIT,I.NEAREST):ye?I.copyTexSubImage3D(Tt,ht,Pt,ge,Oe+Ke,Rt,Wt,vt,ut):I.copyTexSubImage2D(Tt,ht,Pt,ge,Rt,Wt,vt,ut);_t.bindFramebuffer(I.READ_FRAMEBUFFER,null),_t.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ye?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Tt,ht,Pt,ge,Oe,vt,ut,St,ve,hn,De.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Tt,ht,Pt,ge,Oe,vt,ut,St,ve,De.data):I.texSubImage3D(Tt,ht,Pt,ge,Oe,vt,ut,St,ve,hn,De):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ht,Pt,ge,vt,ut,ve,hn,De.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ht,Pt,ge,De.width,De.height,ve,De.data):I.texSubImage2D(I.TEXTURE_2D,ht,Pt,ge,vt,ut,ve,hn,De);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,re),I.pixelStorei(I.UNPACK_SKIP_PIXELS,hi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Si),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ws),ht===0&&U.generateMipmaps&&I.generateMipmap(Tt),_t.unbindTexture()},this.initRenderTarget=function(M){v.get(M).__webglFramebuffer===void 0&&D.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?D.setTextureCube(M,0):M.isData3DTexture?D.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?D.setTexture2DArray(M,0):D.setTexture2D(M,0),_t.unbindTexture()},this.resetState=function(){E=0,O=0,N=null,_t.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),n.unpackColorSpace=ne._getUnpackColorSpace()}};function rv(e,t){let n=Math.min(.9999,e)*7,i=Math.floor(n),s=n-i,r=2.88*(1-i/7)**.88,o=.92+.1*Math.cos(t*7+i*1.47)+.055*Math.cos(t*13-i*.82),a=s*s*(3-2*s),l=Math.max(0,(e-.89)/.11);return(r*o*(1-a*.51)+.055)*(1-l*l*.87)}var zh=`
  float firRadius(float h, float a) {
    float step = min(.9999, h) * 7.;
    float tier = floor(step);
    float phase = fract(step);
    float shoulder = 2.88 * pow(1. - tier / 7., .88);
    float lobes = .92 + .10 * cos(a * 7. + tier * 1.47) + .055 * cos(a * 13. - tier * .82);
    float tip = max(0., (h - .89) / .11);
    return (shoulder * lobes * (1. - smoothstep(0., 1., phase) * .51) + .055) * (1. - tip * tip * .87);
  }`;var ov=Math.PI*2,{lerp:Vf,smoothstep:Gf}=_r,Uo=[4,4,4,3,3,2,1].flatMap((e,t)=>Array.from({length:e},(n,i)=>{let s=(t+(t===0?.34:.12)+.1*(i%3))/7,r=i*ov/e+t*2.39+.24,o=(.79+.08*((i+t*2)%4))*(1-t*.047);return{height:s,angle:r,size:o,radius:rv(s,r)*.95+.035,y:-3.36+s*6.5-.244*o}})),Vh=class extends Yn{constructor(){let t=new xe,n=new Float32Array(Uo.length*3),i=new Float32Array(Uo.length*4);Uo.forEach(({size:s},r)=>i.set([(r*2+Math.floor(r/4))%3,(r+Math.floor(r/3))%3,r*1.873,s],r*4)),t.setAttribute("position",new Zt(n,3).setUsage(Lh)),t.setAttribute("style",new Zt(i,4)),t.setAttribute("reveal",new Zt(new Float32Array(Uo.length),1).setUsage(Lh)),super(t,new he({transparent:!0,depthWrite:!1,uniforms:{focal:{value:1},time:{value:0},openness:{value:0}},vertexShader:`
        uniform float focal, time, openness;
        attribute vec4 style;
        attribute float reveal;
        varying vec4 vStyle;
        varying float vVisibility, vPulse, vSwing;
        void main() {
          vec4 eye = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * eye;
          float depth = max(1., -eye.z);
          float pulse = pow(.5 + .5 * sin(time * (1.1 + mod(style.z, 1.4)) + style.z), 3.);
          gl_PointSize = max(1., focal / depth * style.w * .91 * reveal);
          vVisibility = reveal * mix(1., clamp(1.41 - depth * .042, .47, 1.), openness);
          vPulse = pulse;
          vSwing = sin(time * (.98 + mod(style.z, .56)) + style.z) * (.085 + .045 * mod(style.z, 1.))
            * mix(1., 2.35, openness);
          vStyle = style;
        }`,fragmentShader:`
        varying vec4 vStyle;
        varying float vVisibility, vPulse, vSwing;
        float coverage(float distance) { return 1. - smoothstep(-.022, .018, distance); }
        void main() {
          if (vVisibility < .01) discard;
          vec2 pivot = vec2(0., .535);
          vec2 point = vec2(gl_PointCoord.x * 2. - 1., 1. - gl_PointCoord.y * 2.) - pivot;
          float c = cos(vSwing), s = sin(vSwing);
          vec2 p = mat2(c, -s, s, c) * point + pivot;
          vec2 q = p - vec2(0., -.07);
          float r = length(q);
          float a = atan(q.y, q.x);
          float kind = vStyle.x;
          float body = coverage(r - .30);
          float ring = coverage(abs(length(q - vec2(0., .339)) - .041) - .013);
          float trim = coverage(max(abs(q.x) - .097, abs(q.y - .28) - .034));
          float string = coverage(max(abs(q.x) - .012, max(.37 - q.y, q.y - .61)));
          if (kind > .5 && kind < 1.5) {
            float points = abs(fract((a - 1.5708) * .795775 + .5) - .5);
            body = coverage(r - mix(.34, .146, points * 2.));
            trim = 0.;
          } else if (kind > 1.5) {
            float bell = mix(.25, .137, smoothstep(-.22, .32, q.y));
            body = coverage(max(abs(q.x) - bell, max(q.y - .255, -.22 - q.y)));
            body = max(body, coverage(length((q + vec2(0., .253)) * vec2(1., 2.6)) - .267));
            trim = coverage(length(q + vec2(0., .316)) - .052);
          }
          vec3 gold = vec3(1., .73, .37);
          vec3 tint = vStyle.y < .5 ? gold : vStyle.y < 1.5 ? vec3(1., .49, .69) : vec3(.50, .80, 1.);
          float dome = sqrt(max(0., 1. - r * r * 10.));
          float rim = pow(1. - dome, 3.) * .32;
          float gleam = exp(-19. * length(q - vec2(-.109, .09)));
          float goldBounce = exp(-pow((q.y + .103 - q.x * .21) * 11., 2.)) * .19;
          float icyStrip = exp(-pow((q.x + q.y * .37 + .137) * 23., 2.)) * smoothstep(-.28, .27, q.y) * .40;
          float shading = .32 + .48 * (1. - smoothstep(-.26, .42, q.x - q.y * .42)) + gleam * .56;
          vec2 flare = p - vec2(-.095, .055);
          float cross = exp(-abs(flare.x) * 53. - abs(flare.y) * (4.6 - vPulse * 1.9));
          cross += exp(-abs(flare.y) * 53. - abs(flare.x) * (4.1 - vPulse * 1.8));
          float glow = exp(-dot(flare, flare) * 11.) * (.11 + vPulse * .18);
          float rays = (glow + cross * (.24 + .49 * vPulse)) * (1. - smoothstep(.63, .99, length(p)));
          float hardware = max(max(ring, trim), string * .71);
          vec3 enclosure = tint * shading + vec3(.64, .82, .95) * (icyStrip + rim) + gold * goldBounce + gleam * .21;
          vec3 solid = mix(enclosure, gold * (.74 + icyStrip * .62), hardware);
          float mask = max(body, hardware);
          vec3 color = mix(mix(tint, vec3(1., .94, .84), .51), solid, mask * (1. - rays * .66));
          gl_FragColor = vec4(color, max(mask * .95, rays) * vVisibility);
        }`})),this.frustumCulled=!1,this.renderOrder=1}update(t,n,i,s,r){let o=Gf(s.z,.012,.988),a=Gf(s.x,.012,.988);if(this.visible=r>.12&&a>0||o>0,!this.visible)return;let l=this.material.uniforms;l.time.value=t,l.openness.value=o;let c=this.geometry.attributes.position,h=this.geometry.attributes.reveal,{spin:f,sin:u,cos:d,radiusX:g,radiusZ:_}=i;Uo.forEach(({angle:m,radius:p,y,height:T},w)=>{let C=m+n,S=f+w*ov/Uo.length+.75,R=w%2?.9:1.02,x=Math.sin(S)*g*R,b=Math.cos(S)*_*R,W=.36+Math.sin(w*2.4)*1.25+Math.sin(t*.76+w)*.12;c.setXYZ(w,Vf(Math.cos(C)*p,x*d+b*u,o),Vf(y,W,o)+Math.sin(Math.PI*o)*.28,Vf(Math.sin(C)*p,b*d-x*u,o)),h.setX(w,Math.max(Gf(r,T+.075,T+.2)*a,o))}),c.needsUpdate=h.needsUpdate=!0}};var lv=1e6,Sr=1e3,ES=new as(2,2),Hf=new mr,CS=`out vec2 uvScreen;
  void main() { uvScreen = uv; gl_Position = vec4(position.xy, 0., 1.); }`,av=`
  const float TAU = 6.2831853;
  uniform vec3 uWeights;
  uniform float uTime, uBuild, uTurn, uBurstAge;
  ${zh}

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
    float r = firRadius(h, angle);
    if (kind > .978) {
      r = .3 + 3.4 * h;
      y = -3.46 + noise.z * .15;
      h *= .095;
    } else {
      float needle = random(id + 53101u);
      r *= mix(.19, 1.03, pow(needle, .35));
      y += (random(id + 8443u) - .5) * .20 - pow(needle, 2.) * .16;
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
    // Burst: a fast outward blast that overshoots, then a slow widening drift.
    float blast = 1. + .42 * exp(-uBurstAge * 2.6) * (1. - exp(-uBurstAge * 14.)) + .14 * (1. - exp(-uBurstAge * .2));
    // Independent angle and radius per point keep the cloud an even, rounded volume.
    float swirl = random(id + 9127u) * TAU + uTurn + uBurstAge * .035;
    float spread = pow(random(id + 5531u), .6);
    // The burst fills the whole screen.
    float orbit = (.8 + 7.2 * spread) * blast;
    float height = (random(id + 13221u) - .5) * 11. * (1.08 - .38 * spread * spread);
    vec3 cloud = vec3(cos(swirl) * orbit, height * (1. + (blast - 1.) * .6), sin(swirl) * orbit);
    cloud += vec3(sin(uTime*.56 + a*11.), cos(uTime*.72 + a*3.), sin(uTime*.62 + a*4.)) * .17;
    return vec4(tree * uWeights.x + heart * uWeights.y + cloud * uWeights.z,
      mix(1., appeared, uWeights.x));
  }`;function Wf(e,t,n=!1){let i=new Ps,s=new he({glslVersion:Io,uniforms:t,vertexShader:CS,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:n?gn:si,transparent:n}),r=new Ne(ES,s);return r.frustumCulled=!1,i.add(r),i}function Xf(e,t,n){return new bn(e,t,{depthBuffer:!1,...n})}var Gh=class{constructor(t){this.renderer=t,this.uniforms={uWeights:{value:new F(1,0,0)},uTime:{value:0},uTurn:{value:0},uBuild:{value:2},uBurstAge:{value:99},uDpr:{value:1},uCount:{value:0},uGpu:{value:!1},uLow:{value:new F(.69,.11,.34)},uHigh:{value:new F(1,.73,.4)},uPositions:{value:null}};let n=t.getContext();this.gpu=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),this.gpu&&(this.buffers=Array.from({length:2},()=>Xf(Sr,Sr,{type:ri,minFilter:Ge,magFilter:Ge})),t.setRenderTarget(this.buffers[0]),this.gpu=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null),this.gpu||this.buffers.forEach(s=>s.dispose())),this.uniforms.uGpu.value=this.gpu,this.sim={...this.uniforms,uPrevious:{value:null},uPreviousCount:{value:0},uBlend:{value:1}},this.gpu&&(this.simulation=Wf(`${av}
      uniform sampler2D uPrevious;
      uniform int uPreviousCount;
      uniform float uBlend;
      out vec4 pixel;
      void main() {
        ivec2 cell = ivec2(gl_FragCoord.xy);
        int index = cell.y * ${Sr} + cell.x;
        uint id = uint(index);
        vec4 destination = target(id, noiseFor(id));
        pixel = destination;
        if (index < uPreviousCount && destination.w > 0.) {
          vec4 old = texelFetch(uPrevious, cell, 0);
          pixel.xyz = mix(old.xyz, destination.xyz, old.w > 0. ? uBlend : 1.);
        }
      }`,this.sim)),this.points=this.createPoints(!1),this.glow=this.createPoints(!0),this.glowScene=new Ps,this.glowScene.add(this.glow),this.glowBuffer=Xf(1,1),this.blurBuffer=Xf(1,1);let i=`in vec2 uvScreen;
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
      }`;this.blurUniforms={source:{value:this.glowBuffer.texture},stepSize:{value:new Ht}},this.spread=Wf(i,this.blurUniforms),this.compositeUniforms={source:{value:this.blurBuffer.texture},stepSize:{value:new Ht}},this.composite=Wf(i.replace("vec4(glow, 1.)","vec4(glow / max(strength, .001), strength * 1.10)"),this.compositeUniforms,!0),this.index=0,this.previousCount=0}createPoints(t){let n=new Ua;n.setAttribute("position",new Zt(new Float32Array(3),3)),n.instanceCount=0;let i={...this.uniforms,uGlow:{value:t},uGlowDpr:{value:.4}},s=new he({uniforms:i,glslVersion:Io,transparent:!0,blending:gn,depthTest:!t,depthWrite:!1,vertexShader:`${av}
        uniform sampler2D uPositions;
        uniform bool uGpu, uGlow;
        uniform float uDpr, uCount, uGlowDpr;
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
          vec4 p = uGpu ? texelFetch(uPositions, ivec2(index % ${Sr}, index / ${Sr}), 0) : target(id, noise);
          if (p.w <= 0.) {
            gl_Position = vec4(2., 2., 2., 1.);
            gl_PointSize = 1.;
            light = vec4(0.);
            return;
          }
          vec4 eye = modelViewMatrix * vec4(p.xyz, 1.);
          gl_Position = projectionMatrix * eye;
          float density = clamp(sqrt(42000. / max(1., uCount)), .22, 1.7);
          bool rim = noise.x < .18;
          bool jewel = noise.x > .945 && noise.x < .953;
          float sparkling = pow(.54 + .46 * sin(uTime * (1.8 + noise.z * 4.) + noise.x * 91.), 4.);
          float size = jewel ? (2.15 + 2.1 * sparkling) : (rim ? 1.52 : 1.02) + noise.z * .68;
          float opacity = (jewel ? .92 : rim ? .54 : .39) * (.68 + .55 * sparkling);
          if (uGlow) {
            size = (jewel ? 28. : rim ? 14. : 7.) * uGlowDpr;
            opacity = (jewel ? .25 : rim ? .106 : .034) * max(.19, density);
          } else {
            size *= uDpr * max(.61, density);
            opacity *= max(.38, density);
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
          float frost = (rim ? .47 : .30) + .21 * (1. - noise.y);
          color = mix(color, mix(vec3(.30, .65, .73), vec3(.72, .90, .91), noise.y), uWeights.x * frost);
          if (jewel) color = mix(color, vec3(1., .93, .78), .73);
          else if (!uGlow) opacity *= 1. + uWeights.x * .13;
          light = vec4(color, opacity * p.w);
        }`,fragmentShader:`in vec4 light;
        out vec4 pixel;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float d = dot(p, p);
          pixel = vec4(light.rgb, light.a * (1. - smoothstep(.02, 1., d)) * exp(-d * 1.9));
        }`}),r=new Yn(n,s);return r.frustumCulled=!1,r}resize(t,n,i,s){this.uniforms.uDpr.value=i,this.glow.material.uniforms.uGlowDpr.value=s*i,this.glowBuffer.setSize(Math.ceil(t*i*s),Math.ceil(n*i*s)),this.blurBuffer.setSize(this.glowBuffer.width,this.glowBuffer.height),this.blurUniforms.stepSize.value.set(1/this.glowBuffer.width,0),this.compositeUniforms.stepSize.value.set(0,1/this.glowBuffer.height)}render(t,n,i,s,r){let o=this.renderer;if(this.gpu){let a=this.buffers[this.index];a.scissor.set(0,0,Sr,Math.ceil(i/Sr)),a.scissorTest=!0,this.sim.uPreviousCount.value=this.previousCount,this.sim.uBlend.value=1-Math.exp(-Math.max(.001,r)*18),this.sim.uPrevious.value=this.buffers[1-this.index].texture,o.setRenderTarget(a),o.render(this.simulation,Hf),this.uniforms.uPositions.value=a.texture,this.previousCount=i,this.index=1-this.index}this.uniforms.uCount.value=i,this.points.geometry.instanceCount=i,this.glow.geometry.instanceCount=Math.min(11e3,Math.ceil(i/13)),this.glow.scale.setScalar(s),o.setRenderTarget(this.glowBuffer),o.render(this.glowScene,n),o.setRenderTarget(this.blurBuffer),o.render(this.spread,Hf),o.setRenderTarget(null),o.render(t,n),o.autoClear=!1,o.render(this.composite,Hf),o.autoClear=!0}};var qa=new F;function ai(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;qa.copy(t),qa[i]=0,qa.normalize();let c=.5*o/(o+a),h=1-qa.angleTo(e)/l;return Math.sign(qa[n])===1?h*c:a/(o+a)+c+c*(1-h)}var Hh=class e extends $n{constructor(t=1,n=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,n/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,_=new F,m=.5/o;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[y+0]=ai(_,c,"z","y",r,i),d[y+1]=1-ai(_,c,"y","z",r,n);break;case 1:_.set(-1,0,0),d[y+0]=1-ai(_,c,"z","y",r,i),d[y+1]=1-ai(_,c,"y","z",r,n);break;case 2:_.set(0,1,0),d[y+0]=1-ai(_,c,"x","z",r,t),d[y+1]=ai(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[y+0]=1-ai(_,c,"x","z",r,t),d[y+1]=1-ai(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[y+0]=1-ai(_,c,"x","y",r,t),d[y+1]=1-ai(_,c,"y","x",r,n);break;case 5:_.set(0,0,-1),d[y+0]=ai(_,c,"x","y",r,t),d[y+1]=1-ai(_,c,"y","x",r,n);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function hv(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},o={},a=e[0].morphTargetsRelative,l=new xe,c=0;for(let h=0;h<e.length;++h){let f=e[h],u=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(n)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(n){let h=0,f=[];for(let u=0;u<e.length;++u){let d=e[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=e[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=cv(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let g=cv(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function cv(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let o=new t(r),a=new Zt(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let f=l/n;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<n;g++){let _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,l);l+=h.count*n}return s!==void 0&&(a.gpuType=s),a}var pv=Math.PI*2,{lerp:qf,smoothstep:uv}=_r,Gi=[[.82,.65,.74],[.58,.91,.58],[1,.38,.7],[.68,.56,.68,!0],[.75,.6,.68],[.53,.77,.52],[.92,.47,.72],[.6,.53,.6,!0],[.77,.7,.68]],RS=Gi.map((e,t)=>{let n=t*pv/Gi.length+.35+Math.sin(t*2.3)*.12,i=2.16+t%3*.23;return{angle:n,radius:i,turn:n*1.7+t}});function dv(e,t){return new La([[0,0],[e-.039,0],[e-.013,.01],[e,.036],[e,t-.031],[e-.009,t-.011],[e-.027,t],[0,t]].map(([n,i])=>new Ht(n,i)),28)}function fv(e,t,n){let i=[],s=[],r=[];for(let a=0;a<=e;a++){let l=a/e,[c,h,f,u]=t(l);for(let d of[-1,1]){let g=n(l)*d;i.push(c,h+Math.sin(u)*g,f+Math.cos(u)*g),s.push(d*.5+.5,l)}if(a){let d=(a-1)*2;r.push(d,d+1,d+2,d+2,d+1,d+3)}}let o=new xe;return o.setAttribute("position",new Zt(new Float32Array(i),3)),o.setAttribute("uv",new Zt(new Float32Array(s),2)),o.setIndex(r),o.computeVertexNormals(),o}function IS(){let e=[];return Gi.forEach(([t,n,i,s],r)=>{let o=(h,f,u=0,d=0,g=0)=>{let _=h.index?h.toNonIndexed():h;_.translate(u,d,g);let m=_.attributes.position.count,p=new Float32Array(m*3),y=[r,f,n];for(let T=0;T<p.length;T+=3)p.set(y,T);_.setAttribute("part",new Zt(p,3)),e.push(_)},l=Math.min(t,i)*.18,c=(h,f,u,d)=>new Hh(h,f,u,2,d);o(s?dv(t/2,n-.095):c(t,n-.095,i,.06),0,0,s?0:(n-.095)/2),o(s?dv(t/2+.028,.095):c(t+.056,.095,i+.056,.03),.18,0,s?n-.095:n-.095/2),o(new $n(t+.035,.012,l),1,0,n+.005),s||o(new $n(l,.011,i+.038),1,0,n+.01);for(let h of[-1,1]){o(new $n(.013,n-.033,l),1,h*(t/2+.008),n/2),s||o(new $n(l,n-.033,.013),1,0,n/2,h*(i/2+.008));let f=t*(h===1?.41:.36);o(fv(26,u=>{let d=Math.sin(Math.PI*u),g=Math.sin(pv*u);return[h*(.018+f*d),n+.043+d*(.151+.133*Math.cos(Math.PI*u)),g*(.053+l*.46)+h*.027*d,h*(.32+g*.84+(.5-u)*1.1)]},u=>l*(.3+.35*Math.sin(Math.PI*u))),2),o(fv(15,u=>[h*u*f*.86,n+.045+.051*Math.sin(Math.PI*u)-u*u*.039,u*(h>0?.22:.18),h*(.43+u*.75)],u=>l*(u>.94?.22:.47)),2)}o(c(l*1.02,.078,l*.76,.031),1,0,n+.051)}),hv(e)}function PS(e,t){let n=[],i=[],s=[];for(let l=0;l<Gi.length;l++)for(let[c,h]of[[-1,-1],[1,1],[1,-1],[-1,-1],[-1,1],[1,1]])n.push(c*Gi[l][0]*1.18,0,h*Gi[l][2]*1.28),i.push(c,h),s.push(l);let r=new xe;r.setAttribute("position",new Zt(new Float32Array(n),3)),r.setAttribute("corner",new Zt(new Float32Array(i),2)),r.setAttribute("box",new Zt(new Float32Array(s),1));let o=new he({transparent:!0,depthWrite:!1,uniforms:{poses:{value:e},grounded:t},vertexShader:`
      attribute vec2 corner;
      attribute float box;
      uniform vec4 poses[${Gi.length}];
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
        vec3 tint = hue < .5 ? vec3(.73, .36, .47) : hue < 1.5 ? vec3(.40, .65, .77) : vec3(.48, .42, .75);
        float reflection = (shine * .21 + spill) * (1. - smoothstep(.55, 1., length(p)));
        vec3 color = mix(vec3(.047, .029, .077), tint, reflection / max(.001, shadow + reflection));
        gl_FragColor = vec4(color, min(1., shadow + reflection) * grounded);
      }`}),a=new Ne(r,o);return a.frustumCulled=!1,a.renderOrder=1,a}var Wh=class extends Ne{constructor(){let t=Gi.map(()=>new Re);super(IS(),new he({side:Rn,uniforms:{poses:{value:t},scales:{value:new Float32Array(t.length)},openness:{value:0},tint:{value:new F}},vertexShader:`
        attribute vec3 part;
        uniform vec4 poses[${Gi.length}];
        uniform float scales[${Gi.length}];
        varying vec3 vNormal, vView, vLocal, vPart;
        varying vec2 vUv;
        void main() {
          int index = int(part.x + .5);
          vec4 pose = poses[index];
          mat2 turn = mat2(cos(pose.w), -sin(pose.w), sin(pose.w), cos(pose.w));
          vec3 p = position * scales[index];
          p.xz = turn * p.xz;
          vec3 n = normal;
          n.xz = turn * n.xz;
          vec4 view = modelViewMatrix * vec4(p + pose.xyz, 1.);
          vNormal = normalMatrix * n;
          vView = -view.xyz;
          vLocal = position;
          vPart = part;
          vUv = uv;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform vec3 tint;
        uniform float openness;
        varying vec3 vNormal, vView, vLocal, vPart;
        varying vec2 vUv;
        float hash(vec3 p) { return fract(sin(dot(p, vec3(17.341, 67.429, 121.073))) * 43758.55); }
        void main() {
          vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
          vec3 eye = normalize(vView);
          vec3 key = normalize(vec3(-.58, .85, .64));
          float light = max(0., dot(n, key));
          float facing = clamp(dot(n, eye), 0., 1.);
          float fresnel = .053 + .69 * pow(1. - facing, 4.0);
          vec3 reflection = reflect(-eye, n);
          vec3 through = refract(-eye, n, .685);
          float softbox = pow(max(0., dot(reflection, key)), 8.);
          float sky = smoothstep(-.28, .70, reflection.y);
          float horizon = exp(-pow((reflection.y + .20) * 4.6, 2.));
          float strip = exp(-pow((reflection.x + reflection.y * .43 + .34) * 6.1, 2.))
            * smoothstep(-.28, .59, reflection.y);
          float height = clamp(vLocal.y / vPart.z, 0., 1.);
          vec3 rose = mix(vec3(.48, .21, .34), tint * .57, .28);
          vec3 celadon = vec3(.25, .44, .53);
          vec3 lilac = vec3(.36, .28, .55);
          float hue = mod(vPart.x, 3.);
          vec3 frost = hue < .5 ? rose : hue < 1.5 ? celadon : lilac;
          vec3 amber = vec3(1., .67, .39);
          vec3 blue = vec3(.42, .65, .91);
          vec3 roseLight = mix(vec3(.83, .37, .65), tint, .33);
          vec3 room = mix(roseLight * .52, blue * .91, sky) + roseLight * horizon * .28 + vec3(1., .91, .80) * strip * .36;
          vec2 exitRay = vLocal.xz + through.xz * (.30 + height * .27);
          float core = exp(-7.2 * dot(exitRay, exitRay) - 10. * pow(height - .25, 2.));
          float refractedBand = exp(-pow((height + through.y * .25 - .27 - length(exitRay) * .22) * 10.5, 2.));
          vec3 cell = vLocal * 103.;
          float sparkle = step(.975, hash(floor(cell))) * exp(-17. * dot(fract(cell) - .5, fract(cell) - .5));
          float grain = hash(floor(cell * .64)) * .028;
          vec3 glass = frost * (.34 + light * .42 + grain) + mix(frost, amber, .56) * core * .65;
          glass += mix(blue, amber, hue * .27) * refractedBand * (.12 + .09 * light);
          glass += room * (.11 + fresnel * .72 + vPart.y * .19) + vec3(.93, .87, .80) * softbox * (.19 + fresnel * .17);
          glass += sparkle * (.24 + light * .36 + fresnel * .6);
          float edge = smoothstep(.36, .50, abs(vUv.x - .5));
          float brush = .92 + .08 * sin(vUv.x * 291. + .52 * sin(vUv.y * 27.));
          float sheen = pow(max(0., dot(n, normalize(vec3(-.38, .55, .78) + eye))), 9.);
          vec3 satin = mix(vec3(.26, .126, .049), vec3(.90, .57, .251), clamp(.34 + light * .58 + sheen * .18, 0., 1.));
          satin += vec3(1., .82, .54) * brush * (.32 * sheen + .19 * strip + (.11 + step(1.5, vPart.y) * .13) * edge);
          float distanceShade = mix(1., clamp(1.32 - length(vView) * .035, .54, 1.), openness);
          gl_FragColor = vec4((vPart.y < .5 ? glass : satin) * distanceShade, 1.);
        }`})),this.poses=t,this.grounded={value:0},this.reflections=PS(t,this.grounded),this.frustumCulled=!1}update(t,n,i,s,r,o){let a=s.x,l=Math.max(r,1-a);if(this.visible=l>.01,this.grounded.value=r*uv(a,.77,.99),this.reflections.visible=this.grounded.value>.01,!this.visible)return;let c=uv(1-a,.012,.988),h=this.material.uniforms,f=h.scales.value;h.openness.value=c,h.tint.value.copy(o);let{spin:u,sin:d,cos:g,radiusX:_,radiusZ:m}=i;RS.forEach(({angle:p,radius:y,turn:T},w)=>{let C=p+u*(1-s.y),S=Math.sin(C)*_*.88,R=Math.cos(C)*m*.84;this.poses[w].set(qf(Math.sin(p-n)*y,S*g+R*d,c),-3.4+c*(2.1+Math.sin(w*1.7)*.88+Math.sin(t*.8+w)*.12),qf(Math.cos(p-n)*y,R*g-S*d,c),T-n*a+c*(t*.24+w)),f[w]=l*qf(1,.76,c)})}};var LS=Math.PI*2;function Yf(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function DS(e){let t=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[16*Math.sin(e)**3/5.6,t/5.55+.46]}var Ya=Array.from({length:257},(e,t)=>DS(t/256*LS)),wr=[0];for(let e=1;e<Ya.length;e++){let[t,n]=Ya[e],[i,s]=Ya[e-1];wr.push(wr[e-1]+Math.hypot(t-i,n-s))}function mv(e){let t=e*wr[256],n=0,i=256;for(;i-n>1;){let r=n+i>>>1;wr[r]<t?n=r:i=r}let s=(t-wr[n])/(wr[i]-wr[n]);return Ya[n].map((r,o)=>r+(Ya[i][o]-r)*s)}function gv(){let e=Yf(2736),t=520,n=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)n.set([(e()-.5)*19,(e()-.5)*14,e()*16-10],a*3),i[a]=e()**4;let s=new xe;s.setAttribute("position",new Zt(n,3)),s.setAttribute("aSize",new Zt(i,1));let r=new he({uniforms:{uTime:{value:0},uDpr:{value:1},uSnow:{value:1}},transparent:!0,depthWrite:!1,blending:gn,vertexShader:`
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
    `}),o=new Yn(s,r);return o.frustumCulled=!1,o}var $f=2*Math.PI,vv=Array.from({length:10},(e,t)=>{let n=t*$f/10,i=t%2?.39:1;return[Math.sin(n)*i,Math.cos(n)*i]});function FS(e){let t=e()*10,n=vv[Math.floor(t)],i=vv[(Math.floor(t)+1)%10],s=t%1,r=e()<.55?.87+e()*.13:Math.sqrt(e());return[(n[0]+(i[0]-n[0])*s)*r,(n[1]+(i[1]-n[1])*s)*r]}function US(e){let t=e()*$f,n=Math.sqrt(e());return[Math.sin(t)**3*n,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+2)/16*n]}function NS(e){let t=Math.floor(e()*6)*$f/6,n=0,i=e();if(e()<.65){let s=e()*.32;i=(e()<.52?.42:.65)+s*.65,n=s*(e()<.5?1:-1)}return n+=(e()-.5)*.06,[Math.sin(t)*i+Math.cos(t)*n,Math.cos(t)*i-Math.sin(t)*n]}function Zf(e,t,n=1450){let i=Yf(937153),s=new Float32Array((n+1)*3),r=new Float32Array(n+1),o=e==="heart"?US:e==="snowflake"?NS:FS;r[0]=-1;for(let l=1;l<=n;l++){let[c,h]=e==="custom"&&t?.length?t[Math.floor(i()*t.length)]:o(i);s.set([c,h,(i()-.5)*.012],l*3),r[l]=i()}let a=new xe;return a.setAttribute("position",new Zt(s,3)),a.setAttribute("seed",new Zt(r,1)),a}function Qf(e,t){let n=new he({transparent:!0,depthWrite:!1,depthTest:!1,blending:gn,uniforms:{time:{value:0},opacity:{value:1},dpr:{value:1},tint:{value:new F(1,.72,.44)},flare:{value:1}},vertexShader:`attribute float seed;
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
      }`}),i=new Yn(Zf(e,null,t),n);return i.frustumCulled=!1,i}function cs(e,t,n){let i=9241,s=()=>(i=i*1664525+1013904223>>>0)/4294967296,r=new Float32Array(e*t);for(let a=0;a<e;a++)r.set(n(s,a),a*t);let o=new xe;return o.setAttribute("position",new Zt(new Float32Array(e*3),3)),o.setAttribute("seed",new Zt(r,t)),o}function hs(e,t,n,i){let s=new Yn(e,new he({uniforms:t,vertexShader:n,fragmentShader:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn}));return s.frustumCulled=!1,s}var Jf=5100;function _v(){let e=hs(cs(Jf,3,t=>[t(),t(),t()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
    attribute vec3 seed;
    uniform float uTime, uDpr, uAlpha;
    varying vec3 tint;
    varying float light;
    void main() {
      float turn = floor(seed.x * 3.);
      float a = seed.y * 6.283185 + uTime * (.14 - turn * .072);
      float w = sin(seed.z * 7. + a * 2.) * .24 + (seed.z - .5) * (.72 + turn * .20);
      float r = 3.18 + turn * 1.33 + w;
      vec3 p = vec3(cos(a) * r, -3.43 + seed.z * .057, sin(a) * r * (.96 - turn * .12));
      vec4 eye = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * eye;
      gl_PointSize = uDpr * (1.05 + seed.z * 1.5) * clamp(15. / -eye.z, .55, 1.38);
      float arms = .47 + .53 * pow(.5 + .5 * cos(a * 3. + turn * 1.7 - uTime * .53), 3.);
      light = arms * (1. - smoothstep(.07, .68, abs(w))) * uAlpha * .78;
      tint = turn < .5 ? vec3(1., .72, .36) : turn < 1.5 ? vec3(.96, .42, .65) : vec3(.35, .64, .96);
    }`,`
    varying vec3 tint;
    varying float light;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      float d = dot(p, p);
      gl_FragColor = vec4(tint, light * exp(-2.7 * d) * (1. - smoothstep(.51, 1., d)));
    }`);return e.material.depthTest=!0,e}function xv(){return hs(cs(2048,3,(t,n)=>[n%4,Math.floor(n/4)/(2048/4),t()]),{uBuild:{value:0},uDpr:{value:1},uAlpha:{value:1},uTime:{value:0}},`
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
    }`)}function yv(){return hs(cs(100,4,e=>[e(),e(),e(),e()]),{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}var jf=1100;function Mv(){let e=cs(jf,4,t=>[2.3+t()*4.4,t()*6.2832,t(),t()**2.5]);return hs(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uFocus:{value:13.85}},`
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
    }`)}function bv(){let e=cs(64,4,t=>[t()*6.2832,.35+t()*.55,t(),t()]);return hs(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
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
    }`)}function Sv(){let e=cs(900,4,t=>{let n=t()*1.7-.7,i=t()*6.2832,s=Math.sqrt(1-n*n);return[Math.cos(i)*s,n,Math.sin(i)*s,t()]});return hs(e,{uTime:{value:-1},uDpr:{value:1},uClock:{value:0},uOrigin:{value:new F(0,3.5,0)}},`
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
    }`)}var OS="float coneRadius(float h) { return 2.9 * pow(max(0., 1. - h), .84) + .07; }",Kf=7e3;function wv(){let e=cs(Kf,4,t=>[t(),t()*6.2832,6+t()*7,t()]);return hs(e,{uBuild:{value:-1},uDpr:{value:1},uTime:{value:0},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
    attribute vec4 seed;
    uniform float uBuild, uDpr, uTime;
    varying float vLight, vMix;
    ${OS}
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
    }`)}function Tv(){let e=cs(3200,2,t=>[t(),t()<.5?0:1]);return hs(e,{uBuild:{value:0},uDpr:{value:1},uTime:{value:0},uAlpha:{value:1},uLow:{value:new F(1,.5,.6)},uHigh:{value:new F(1,.85,.6)}},`
    attribute vec2 seed;
    uniform float uBuild, uDpr, uTime, uAlpha;
    varying float vLight, vSide;
    ${zh}
    void main() {
      float side = seed.y * 2. - 1.;
      float tier = floor(seed.x * 7.);
      float a = fract(seed.x * 7.) * 6.283185 + seed.y * 3.1416;
      float h = (tier + .16 + .06 * sin(a * 3. + tier)) / 7.;
      float r = firRadius(h, a) * .89;
      vec4 view = modelViewMatrix * vec4(cos(a) * r, -3.42 + 6.56 * h, sin(a) * r, 1.);
      gl_Position = projectionMatrix * view;
      float depth = clamp((view.z + 17.) / 6., .25, 1.);
      gl_PointSize = uDpr * (1.6 + 1.2 * depth) * clamp(15. / -view.z, .6, 1.6);
      float pulse = pow(.5 + .5 * sin(a * 2. - uTime * 1.3 + tier + side), 3.);
      vSide = seed.y;
      vLight = uAlpha * step(h + .12, uBuild) * pulse * depth * .37;
    }`,`
    uniform vec3 uLow, uHigh;
    varying float vLight, vSide;
    void main() {
      vec2 p = gl_PointCoord * 2. - 1.;
      vec3 c = vSide > .5 ? mix(uHigh, vec3(1., .93, .8), .5) : mix(vec3(1., .86, .6), vec3(1.), .4);
      gl_FragColor = vec4(c, vLight * exp(-dot(p, p) * 3.));
    }`)}function Av(){let e=cs(56,4,t=>[3.1+t()*2.4,t()*6.2832,t()*6-3.2,t()]);return hs(e,{uTime:{value:0},uDpr:{value:1},uAlpha:{value:0}},`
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
    }`)}function Ev(e,t,n,i){let s=new xe;s.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));let r=new Ne(s,new he({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!1,blending:gn,vertexShader:`varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * ${e.toFixed(2)}, position.y * ${t.toFixed(2)}, 0., 1.);
      }`,fragmentShader:i}));return r.frustumCulled=!1,r}function Cv(){let e=Ev(3.4,3.7,{uAlpha:{value:0},uLow:{value:new F},uHigh:{value:new F}},`
    uniform float uAlpha;
    uniform vec3 uLow, uHigh;
    varying vec2 vPos;
    void main() {
      float h = vPos.y * .5 + .5;
      float width = max(.04, (1. - h) * .85);
      float d = abs(vPos.x) / width;
      float glow = exp(-d * d * 2.6) * smoothstep(0., .12, h) * (1. - smoothstep(.85, 1., h));
      gl_FragColor = vec4(mix(uLow, uHigh, h * .7) * .9 + .1, glow * uAlpha * .16);
    }`);return e.position.y=-.1,e}function Rv(){return Ev(3.6,3.6,{uAge:{value:-1},uTime:{value:0},uAlpha:{value:1}},`
    uniform float uAge, uTime, uAlpha;
    varying vec2 vPos;
    void main() {
      vec2 p = vPos * 3.6;
      float r = length(p);
      float ignite = uAge < 0. ? 0. : smoothstep(0., .1, uAge) * exp(-uAge * .9);
      float rest = .37 + .028 * sin(uTime * 1.25);
      float k = ignite * .94 + rest;
      float core = exp(-r * r * 3.3) * .78;
      float streak = exp(-abs(p.y) * 26.) * exp(-abs(p.x) * 1.28) * (.48 + ignite * 1.2);
      float rays = pow(abs(cos(atan(p.y, p.x) * 4. + uTime * .10)), 31.) * exp(-r * 1.85) * (ignite * 1.12 + .38);
      float ring = length(vec2((p.x + p.y * .34) * 1.16, p.y * 1.85));
      float halo = exp(-pow((ring - .82) * 7., 2.)) * (.23 + .082 * sin(atan(p.y,p.x) * 2. - uTime * .8));
      vec3 color = vec3(1., .9, .72) * (core + rays + halo) + vec3(.75, .85, 1.) * streak;
      // Alpha follows brightness so the quad never darkens the backdrop behind the canvas.
      float light = max(color.r, max(color.g, color.b));
      gl_FragColor = vec4(color / max(light, .001), clamp(light * k * uAlpha, 0., 1.) * (1. - smoothstep(2.6, 3.6, r)));
    }`)}function Iv(){let e=new xe;e.setAttribute("position",new Zt(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),3));let t=new Ne(e,new he({uniforms:{uAge:{value:-1},uBurst:{value:-1},uAlpha:{value:0},uTime:{value:0},uTint:{value:new F(1,.7,.7)},uView:{value:new Ht(1,1)}},transparent:!0,depthWrite:!1,depthTest:!1,blending:gn,side:Rn,vertexShader:`varying vec2 vPos;
      void main() { vPos = position.xz * 30.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 30., 1.); }`,fragmentShader:`
      uniform float uAge, uBurst, uAlpha, uTime;
      uniform vec3 uTint;
      uniform vec2 uView;
      varying vec2 vPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float shock(float r, float age, float speed) {
        return age < 0. ? 0. : exp(-pow((r - age * speed) * 2.4, 2.)) * exp(-age * .45);
      }
      float disc(float radius, float flatten) {
        vec2 p = vec2(vPos.x, vPos.y / flatten);
        float edge = abs(length(p) - radius);
        return (1. - smoothstep(0., .49, edge)) * .18
          + (1. - smoothstep(0., .16, edge)) * .062;
      }
      void main() {
        // Rings are wide flat ellipses: they travel mostly sideways, with little depth.
        vec2 wide = vec2(vPos.x, vPos.y * 2.6);
        float angle = atan(wide.y, wide.x);
        float r0 = length(wide);
        // A faint water-surface wobble bends the whole floor glow.
        float r = r0 + sin(angle * 6. + uTime * 1.3) * .06 + sin(r0 * 2.6 - uTime * 2.2) * .07;
        float wave = shock(r, uAge, 4.2) + shock(r, uBurst, 5.) * .9;
        vec2 cell = floor(vPos * 9.);
        float glitter = step(.93, hash(cell + floor(uTime * 6.))) * wave * 2.2;
        float pool = exp(-r * r * .2) * .09 * (1. + .18 * sin(r0 * 3.4 - uTime * 2.6)) * uAlpha;
        // A new ring leaves the base every 1.2 s, easing outward and thinning as it fades.
        float ripple = 0.;
        for (int k = 0; k < 8; k++) {
          float phase = (fract(uTime / 1.2) + float(k)) / 8.;
          float travel = 1. - pow(1. - phase, 2.2);
          float radius = 1.2 + travel * 19. + sin(angle * 5. + uTime + float(k)) * .12 * phase;
          float width = mix(1.1, 2.4, phase);
          ripple += exp(-pow((r - radius) * width, 2.)) * pow(1. - phase, 1.25) * smoothstep(0., .05, phase);
        }
        ripple *= .31 * uAlpha * (1. + wave * 2.5);
        vec3 orbitTint = vec3(1., .67, .28) * disc(3.18, .96)
          + vec3(.91, .35, .63) * disc(4.51, .84) + vec3(.31, .62, 1.) * disc(5.84, .72);
        float arm = .77 + .23 * cos(angle * 3. - uTime * .35);
        vec3 color = uTint * (pool + wave * .6 + ripple) + vec3(1., .94, .82) * glitter + orbitTint * uAlpha * arm;
        float light = max(color.r, max(color.g, color.b));
        // Feather to zero long before the quad's edge and at the canvas edges, so no seam can show.
        vec2 screen = gl_FragCoord.xy / uView;
        float edge = smoothstep(0., .1, screen.x) * smoothstep(1., .9, screen.x) * smoothstep(1., .8, screen.y);
        gl_FragColor = vec4(color / max(light, .001), clamp(light, 0., 1.) * (1. - smoothstep(14., 24., length(vPos))) * (1. - smoothstep(16., 26., r0)) * edge);
      }`}));return t.position.y=-3.44,t.frustumCulled=!1,t}var $a=2300,Lv=3850,Za=$a+Lv+450,BS={tree:[1,0,0],heart:[0,1,0],cloud:[0,0,1]},Pv=15.6,Xh=Math.tan(Math.PI*35/360),{clamp:bi,damp:Tr,lerp:us,smoothstep:In}=_r;function kS(){let e=new Ne(new as(8.25,8.25),new he({transparent:!0,depthWrite:!1,blending:gn,uniforms:{alpha:{value:1},hue:{value:new F(1,.3,.4)},time:{value:0}},vertexShader:`varying vec2 uvPlane;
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
      }`}));return e.rotation.x=-Math.PI/2,e.position.y=-3.42,e}var qh=class{constructor(t,n,i={}){if(this.stage=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.settings=i,this.renderer=new Oh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.world=new Ps,this.camera=new pn(35,1,.1,75),this.field=new Gh(this.renderer),this.weights=this.field.uniforms.uWeights.value,this.targetWeights=new F(1,0,0),this.low=this.field.uniforms.uLow.value.clone(),this.high=this.field.uniforms.uHigh.value.clone(),this.display=new is,this.world.add(this.display),this.air=gv(),this.world.add(this.air),this.ground=kS(),this.wakes=xv(),this.stars=Array.from({length:5},()=>Qf("star",350)),this.topper=Qf("heart"),this.swirl=Mv(),this.streaks=bv(),this.burst=Sv(),this.galaxy=wv(),this.ribbons=Tv(),this.ribbons.material.depthTest=!0,this.ornaments=new Vh,this.rings=_v(),this.firework=yv(),this.flies=Av(),this.glow=Cv(),this.flare=Rv(),this.floor=Iv(),this.floor.material.depthTest=this.ground.material.depthTest=!0,this.gifts=new Wh,this.fx=[this.swirl,this.streaks,this.burst,this.galaxy,this.ribbons,this.flies,this.rings,this.wakes,this.firework],this.display.add(this.floor,this.ground,this.rings,this.firework,this.glow,this.swirl,this.galaxy,this.field.points,this.ribbons,this.ornaments,this.gifts,this.gifts.reflections,this.streaks,this.wakes,...this.stars,this.topper,this.flies,this.burst,this.flare),this.state="tree",this.snow=0,this.pointer=this.turn=0,this.spin=this.spinVelocity=0,this.orbit=new Ht,this.orbitGoal=new Ht,this.cameraDistance=Pv,this.gestureScale=this.scaleTarget=this.zoom=1,this.phone=!!i.phone,this.count=i.fixedCount||(this.phone?24e3:56e3),this.dprScale=i.dprScale||1,this.bloomScale=i.bloomScale||.38,this.intervals=[],this.orbs=[],this.carousel={spin:0,sin:0,cos:1,radiusX:4.65,radiusZ:5.35},this.photoPosition=new F,this.dock=t.querySelector?.(".gift-dock"),this.started=this.previous=performance.now(),this.resize(),i.still)return;new ResizeObserver(()=>this.resize()).observe(t),this.dock&&new ResizeObserver(()=>{this.dockTop=this.dock.offsetTop}).observe(this.dock),document.addEventListener("visibilitychange",()=>{this.previous=performance.now(),this.intervals.length=0}),this.renderer.setAnimationLoop(r=>this.frame(r))}setTopper(t,n){this.topper.geometry.dispose(),this.topper.geometry=Zf(t,n)}setColors(t,n=!1){for(let[i,s]of[this.low,this.high].entries()){let r=Number.parseInt(t[i].slice(1),16);s.set((r>>16)/255,(r>>8&255)/255,(r&255)/255)}n&&(this.field.uniforms.uLow.value.copy(this.low),this.field.uniforms.uHigh.value.copy(this.high))}setState(t){t==="cloud"&&this.state!=="cloud"&&(this.waveAt=(performance.now()-this.started)/1e3),this.state=t,this.targetWeights.fromArray(BS[t])}setBackground(t){this.snow=+(t==="snow")}resetView(){this.zoom=this.scaleTarget=1,this.orbitGoal.x=Math.round(this.orbit.x/(Math.PI*2))*Math.PI*2,this.orbitGoal.y=0}orbitBy(t,n){if(this.state==="cloud"){this.spinVelocity=bi(this.spinVelocity+t*16,-7,7);return}this.orbitGoal.x-=t*7.8,this.orbitGoal.y=bi(this.orbitGoal.y+n*4.6,-.23,.35)}scaleBy(t){this.scaleTarget=bi(this.scaleTarget*t,.67,1.3)}zoomBy(t){this.zoom=bi(this.zoom*Math.exp(t*85e-5),.69,1.6)}setOrbs(t){this.orbs=t.map(n=>({button:n,x:0,y:0,radius:0,depth:0,active:!1}))}findOrb(t,n){let i;for(let s of this.orbs)s.active&&Math.hypot(t-s.x,n-s.y)<=s.radius+11&&(!i||s.depth<i.depth)&&(i=s);return i?.button}replay(t){this.showStart=t,this.burstAt=void 0,this.field.previousCount=0,this.setState("tree"),this.weights.copy(this.targetWeights),this.resetView()}skip(){this.showStart=void 0,this.field.previousCount=0}resize(){this.width=Math.max(1,this.stage.clientWidth),this.height=Math.max(1,this.stage.clientHeight),this.dockTop=this.dock?.offsetTop,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix();let t=Math.min(devicePixelRatio,this.phone?1.3:1.5,Math.sqrt(185e4/(this.width*this.height)));this.dpr=Math.max(.48,Math.round(t*this.dprScale*100)/100),this.renderer.setDrawingBufferSize(this.width,this.height,this.dpr),this.field.resize(this.width,this.height,this.dpr,this.bloomScale),this.renderer.getDrawingBufferSize(this.floor.material.uniforms.uView.value),this.air.material.uniforms.uDpr.value=this.dpr,this.ornaments.material.uniforms.focal.value=this.height*this.dpr/(2*Xh);for(let n of[...this.stars,this.topper])n.material.uniforms.dpr.value=this.dpr;for(let n of this.fx)n.material.uniforms.uDpr.value=this.dpr}adapt(t,n){if(this.settings.fixedCount||t<=0||(this.intervals.push(t+(this.settings.simulatedFrameCost||0)),this.intervals.length<10||n-(this.lastQuality??this.started)<275))return;this.lastQuality=n,this.intervals.sort((a,l)=>a-l);let i=this.intervals[Math.floor(this.intervals.length*.85)];this.intervals.length=0;let s=this.dprScale,r=this.bloomScale,o=Math.min(this.field.gpu?lv:3e5,this.phone?14e4:1/0);i>20.7?(this.count=Math.max(15e3,Math.round(this.count*(i>29?.61:.79)/1e3)*1e3),this.bloomScale=Math.max(.23,this.bloomScale-.032),this.dprScale=Math.max(.63,this.dprScale-.055),this.slowUntil=n+950):i<17.65&&n>(this.slowUntil||0)&&(this.count=Math.min(o,Math.round((this.count*1.31+9e3)/1e3)*1e3),this.bloomScale=Math.min(.44,this.bloomScale+.018),this.dprScale=Math.min(1,this.dprScale+.028)),(s!==this.dprScale||r!==this.bloomScale)&&this.resize()}frame(t){if(document.hidden&&!this.settings.still)return;let n=t-this.previous,i=bi(n/1e3,0,.05);this.previous=t;let s=this.reduced?12:(t-this.started)/1e3,r=this.showStart===void 0?1/0:t-this.showStart,o=this.reduced?2:bi((r-$a)/Lv*1.1,-.07,2);this.adapt(n,t);let a=this.burstAt===void 0?0:In(s-this.burstAt,0,4.2),l=this.showStart!==void 0,c=l?us(.95,1,a):1,h=l?us(us(-.32,.14,bi(o,0,1)),0,a):0;this.orbit.x=Tr(this.orbit.x,this.orbitGoal.x,9,i),this.orbit.y=Tr(this.orbit.y,this.orbitGoal.y,9,i),this.sweep=Tr(this.sweep??0,h,3,i),this.gestureScale=Tr(this.gestureScale,this.scaleTarget,7,i),this.display.scale.setScalar(this.gestureScale);let f=.1+this.orbit.y,u=this.phone?-.46:-.22,d=Math.sin(f),g=Math.cos(f),_=3.16*this.gestureScale,m=-3.4*this.gestureScale-u,p=bi(2*((this.dockTop??this.height-65)-12)/this.height-1,.4,.9),y=_*g+m*d+(_*d-m*g)/(Xh*p),T=Pv*c*this.zoom*Math.max(1,(this.phone?.65:.8)/this.camera.aspect);this.cameraDistance=Tr(this.cameraDistance,T,l?2.2:7,i),this.state==="tree"&&(this.cameraDistance=Math.max(this.cameraDistance,y));let w=this.cameraDistance*g,C=this.orbit.x+this.sweep;this.camera.position.set(Math.sin(C)*w,u+d*this.cameraDistance,Math.cos(C)*w),this.camera.lookAt(0,u,0),this.camera.updateMatrixWorld();let S=this.reduced?1:1-Math.exp(-4.5*i);this.weights.lerp(this.targetWeights,S),this.turn=Tr(this.turn,s*.068+this.pointer*.33,3.1,i);let R=this.field.uniforms;R.uBuild.value=o,R.uTime.value=s,R.uTurn.value=this.turn,R.uBurstAge.value=this.waveAt===void 0?99:Math.max(0,s-this.waveAt),this.spinVelocity*=Math.exp(-i*1.1),this.spin+=(.2+this.spinVelocity)*i,this.carousel.spin=this.spin,this.carousel.sin=Math.sin(C),this.carousel.cos=Math.cos(C),this.carousel.radiusX=Math.min(4.65,this.cameraDistance*Xh*this.camera.aspect*(this.phone?.74:.76)),R.uLow.value.lerp(this.low,S),R.uHigh.value.lerp(this.high,S),this.air.material.uniforms.uTime.value=s,this.air.material.uniforms.uSnow.value=Tr(this.air.material.uniforms.uSnow.value,this.snow,2,i);let x=this.ground.material.uniforms;x.hue.value.copy(R.uLow.value).lerp(R.uHigh.value,.38),x.alpha.value=(.3+.7*this.weights.x)*In(o,-.045,.18),x.time.value=s,this.updateStars(s,o),this.updateEffects(s,o,r,i),this.field.render(this.world,this.camera,this.count,this.gestureScale,i),this.positionOrbs(s),this.onFrame?.(t,i,r)}updateStars(t,n){let i=n>-.046&&n<1.15,s=In(n,-.045,.03)*(1-In(n,1.045,1.15));this.wakes.visible=i,this.wakes.material.uniforms.uBuild.value=n,this.wakes.material.uniforms.uTime.value=t,this.wakes.material.uniforms.uAlpha.value=s;for(let[a,l]of this.stars.entries()){let c=bi(n-a*.034,0,1),h=n*Math.PI*6.5+a*Math.PI*.4+.6,f=(2.9*(1-c)**.84+.07)*(1-In(n,1.05,1.14)),u=In(n,-.045,.034);l.visible=i,l.position.set(us((a-2)*.32,Math.cos(h)*f,u),us(-.8,-3.42+6.56*c,u),Math.sin(h)*f*u),l.scale.setScalar(.25+(1-c)*.075),l.rotation.set(l.position.z*-.017,this.orbit.x,t*.6+a*2.1);let d=l.material.uniforms;d.opacity.value=s,d.time.value=t,d.flare.value=.83,d.tint.value.set(1,.85-a*.053,.49+a*.065)}let r=In(n,1.025,1.25);this.topper.visible=r*this.weights.x>.001,this.topper.position.set(0,3.51-(1-r)*.49,0),this.topper.scale.setScalar(.68*(.55+.45*r)),this.topper.rotation.y=this.orbit.x+Math.sin(t*.56)*.2;let o=this.topper.material.uniforms;o.time.value=t,o.opacity.value=1.65*this.weights.x*r,o.flare.value=.79}updateEffects(t,n,i,s){let r=this.weights.x,o=In(n,1,1.3)*r,a=bi(this.count/16e4,.25,1);this.swirl.geometry.setDrawRange(0,Math.round(jf*a));let l=this.swirl.material.uniforms;l.uTime.value=t,l.uAlpha.value=In(n,.15,.9),l.uFocus.value=this.cameraDistance;let c=this.streaks.material.uniforms;c.uTime.value=t,c.uAlpha.value=o,c.uLow.value.copy(this.field.uniforms.uLow.value),c.uHigh.value.copy(this.field.uniforms.uHigh.value),this.showStart!==void 0&&n>=1.07&&this.burstAt===void 0&&(this.burstAt=t);let h=this.burst.material.uniforms,f=this.burstAt===void 0?-1:t-this.burstAt;this.burst.visible=f>=0&&f<4.5,h.uTime.value=f,h.uClock.value=t,h.uOrigin.value.set(0,3.5,0);let u=this.field.uniforms.uLow.value,d=this.field.uniforms.uHigh.value,g=this.galaxy.material.uniforms;this.galaxy.visible=this.showStart!==void 0&&n>-.07&&n<1.12,this.galaxy.geometry.setDrawRange(0,Math.round(Kf*a)),g.uBuild.value=n,g.uTime.value=t;let _=this.ribbons.material.uniforms;_.uBuild.value=n,_.uTime.value=t,_.uAlpha.value=r,this.ornaments.update(t,this.turn,this.carousel,this.weights,n);let m=this.flies.material.uniforms;m.uTime.value=t,m.uAlpha.value=o;for(let S of[g,_])S.uLow.value.copy(u),S.uHigh.value.copy(d);let p=this.glow.material.uniforms;p.uAlpha.value=In(n,.2,1.1)*r,p.uLow.value.copy(u),p.uHigh.value.copy(d),this.glow.quaternion.copy(this.camera.quaternion);let y=this.flare.material.uniforms;this.flare.position.set(0,3.52,0),this.flare.quaternion.copy(this.camera.quaternion),this.flare.visible=this.topper.visible,y.uAge.value=f,y.uTime.value=t,y.uAlpha.value=r;let T=this.floor.material.uniforms;T.uAge.value=f,T.uBurst.value=this.waveAt===void 0||this.reduced?-1:t-this.waveAt,T.uTime.value=t,T.uAlpha.value=In(n,.1,1)*r,T.uTint.value.copy(u).lerp(d,.4),this.gifts.update(t,this.turn,this.carousel,this.weights,o,u);let w=this.rings.material.uniforms;this.rings.geometry.setDrawRange(0,Math.round(Jf*(this.phone?.48:.72+.28*a))),w.uTime.value=t,w.uAlpha.value=In(n,-.06,.57)*(.15+.85*r);let C=(t+1.5)%11.7;if(this.firework.visible=!this.reduced&&!this.settings.still&&n>1.05&&r>.96&&C<1.85,this.firework.visible){let S=Math.floor((t+1.5)/11.7)%2?1:-1,{sin:R,cos:x}=this.carousel,b=S*(this.phone?2.75:5.2);this.firework.position.set(b*x-5.3*R,1.6+S*.55,-5.3*x-b*R),this.firework.material.uniforms.uTime.value=C,this.firework.material.uniforms.uAlpha.value=.49}}positionOrbs(t){let n=this.orbs.length,i=1-this.weights.x;if(i<.012&&this.state==="tree"){if(this.orbsVisible)for(let u of this.orbs)u.active=!1,u.button.style.opacity=0;this.orbsVisible=!1;return}this.orbsVisible=!0;let s=this.weights.y/Math.max(i,.001),r=this.height/(2*Xh),{spin:o,sin:a,cos:l,radiusX:c,radiusZ:h}=this.carousel,f=Math.min(1,4/Math.sqrt(n));for(let u=0;u<n;u++){let d=this.orbs[u],g=u*2.39996,[_,m]=mv((u+.53)/n),p=o+u*Math.PI*2/n+.38,y=Math.sin(p),T=Math.cos(p),w=y*c,C=T*h,S=(u%3-1)*.5+Math.sin(t*.7+g)*.13,R=us(C*l-w*a,1.5+Math.cos(g+t*.42)*.33,s),x=us(w*l+C*a,_*.91,s),b=us(S,m*.9+.13,s);this.photoPosition.set(x*i,b*i,R).multiplyScalar(this.gestureScale).applyMatrix4(this.camera.matrixWorldInverse);let W=-this.photoPosition.z;this.photoPosition.applyMatrix4(this.camera.projectionMatrix);let E=bi(r*.48*this.gestureScale/W*f,13,this.phone?46:76);d.x=(this.photoPosition.x*.5+.5)*this.width,d.y=(-this.photoPosition.y*.5+.5)*this.height,d.radius=E,d.depth=this.photoPosition.z,d.active=i>.62&&this.state!=="tree";let O=E/45*(.28+i*.72),N=In(i,.14,.72)*us(.58+.42*In(T,-1,.78),1,s),G=y*-25*(1-s);d.button.style.transform=`translate3d(${d.x-45}px,${d.y-45}px,0) perspective(450px) rotateY(${G}deg) scale(${O})`,d.button.style.opacity=N.toFixed(3),d.button.style.zIndex=Math.round((1-d.depth)*1e4)}}};var zS="http://www.w3.org/2000/svg",Fv=/[，。！？；、：,.!?;:—…]/u,tp=/\p{Script=Han}/u,VS=new Intl.Segmenter(["en","zh"],{granularity:"grapheme"}),Uv=e=>Array.from(VS.segment(e),({segment:t})=>t),Yh=document.createElement("canvas").getContext("2d"),Nv='"Great Vibes", "Slide Xia Xing", "Kaiti SC", KaiTi, cursive',GS={a:"M0 .82Q.16 .18 .69 .22Q.94 .3 .85 .49Q.67 .93 .29 .89Q.04 .87 .18 .54 M.91 .24Q.52 1.11 1 .68",b:"M0 .87Q.45 .41 .65 .06Q.7 -.19 .49 .12Q.13 .63 .15 .87Q.47 1 .79 .61Q1 .27 .65 .34L.24 .7",c:"M0 .82Q.36 .23 .79 .29Q1 .32 .79 .52 M.77 .29Q.31 .29 .22 .72Q.19 1 .69 .93L1 .73",d:"M0 .8Q.28 .24 .64 .33Q.85 .4 .73 .68Q.51 .97 .2 .83Q.06 .69 .38 .41 M1 .02Q.5 .87 .7 .92L1 .71",e:"M0 .83Q.34 .63 .72 .44Q.99 .23 .67 .25Q.36 .28 .23 .65Q.05 1 .62 .92L1 .71",f:"M0 .81Q.81 .28 .84 .03Q.85 -.16 .6 .05Q.36 .21 .31 .67Q.22 1.05 .02 1.14Q-.06 1.27 .3 1.02Q.55 .75 1 .61",g:"M0 .82Q.25 .32 .72 .29Q.95 .37 .77 .63Q.49 1 .21 .86Q.06 .68 .44 .41 M.95 .29Q.55 1.36 .23 1.15Q.13 1.04 1 .71",h:"M0 .82Q.48 .45 .68 .1Q.9 -.15 .58 .08Q.29 .29 .06 .9Q.42 .39 .8 .42Q.98 .45 .7 .79Q.61 1 1 .72",i:"M0 .84Q.41 .62 .57 .34Q.18 .98 .7 .91L1 .71 M.72 .14l.03 -.05",j:"M0 .83Q.42 .61 .64 .34Q.35 1.19 .05 1.17Q-.13 1.13 .2 1.01L1 .7 M.8 .14l.02 -.05",k:"M0 .83Q.6 .27 .68 .07Q.74 -.14 .51 .14Q.23 .57 .12 .91 M.25 .75Q.81 .25 .94 .43Q1 .62 .39 .65Q.67 1.08 1 .73",l:"M0 .83Q.84 .36 .86 .03Q.78 -.14 .56 .11Q.15 .59 .24 .83Q.28 1 1 .75",m:"M0 .84Q.19 .65 .29 .36L.09 .9Q.39 .35 .58 .39Q.65 .45 .46 .82Q.72 .34 .9 .44Q1 .53 .82 .79Q.77 .96 1 .74",n:"M0 .83Q.32 .57 .43 .35L.13 .92Q.65 .35 .88 .39Q1 .43 .76 .77Q.64 1.02 1 .72",o:"M0 .83Q.33 .26 .73 .33Q.99 .39 .73 .74Q.48 1 .21 .84Q.03 .65 .47 .4 M.7 .38Q.65 .64 1 .62",p:"M0 .83Q.61 .32 .58 .27L.13 1.17 M.28 .82Q.72 .32 .98 .39Q1.11 .57 .76 .83Q.49 1 .27 .86L1 .69",q:"M0 .8Q.36 .29 .73 .31Q.97 .37 .73 .7Q.51 .98 .19 .84Q.04 .63 .46 .38 M.96 .24Q.7 .83 .45 1.14Q.66 .86 1 .72",r:"M0 .85Q.33 .61 .45 .3Q.4 .46 .8 .43Q.58 .77 .66 .86Q.78 1 1 .7",s:"M0 .79Q.28 .59 .65 .29Q.58 .43 .73 .62Q.84 .84 .53 .94Q.2 1 .26 .81Q.41 .73 1 .72",t:"M0 .83Q.66 .36 .8 .09Q.36 .71 .39 .88Q.53 1 1 .7 M.23 .51L.94 .46",u:"M0 .84Q.35 .57 .48 .35Q.05 .93 .31 .93Q.61 .93 .87 .39Q.58 .9 .74 .91L1 .73",v:"M0 .82Q.44 .54 .46 .35Q.20 .95 .42 .93Q.61 .96 .84 .48Q.83 .34 .87 .35Q.9 .63 1 .61",w:"M0 .82Q.22 .59 .27 .38Q.12 .9 .22 .93Q.4 1 .59 .44Q.44 .94 .58 .93Q.76 .97 .89 .46Q.86 .33 .92 .36Q.98 .53 1 .56",x:"M0 .82Q.35 .37 .51 .41Q.64 .52 .65 .81Q.73 1 1 .71 M.94 .32Q.63 .64 .25 .95",y:"M0 .82Q.36 .64 .51 .34Q.15 .95 .44 .93Q.69 .96 .94 .42Q.57 1.28 .26 1.17Q.07 1.04 1 .71",z:"M0 .84Q.39 .29 .77 .42Q1 .52 .28 .81Q.8 .69 .68 .96Q.49 1.21 .23 1.13L1 .72"},HS={A:"M.02 .97Q.28 .73 .64 .02L.85 .91L1 .81 M.24 .65L.83 .57",B:"M.04 .98Q.48 .55 .61 .05 M.2 .22Q.69 -.03 .97 .22Q.99 .49 .53 .51Q1 .45 .89 .73Q.8 1 .15 .98",C:"M.9 .22Q.98 -.06 .58 .05Q.21 .15 .08 .66Q.04 1.11 .57 .95Q.87 .82 .99 .68",D:"M.08 .98Q.45 .52 .59 .11 M.17 .22Q.64 -.04 .91 .25Q1 .53 .72 .83Q.44 1 .08 .98",E:"M.94 .13Q.58 -.10 .37 .17Q.22 .35 .58 .44Q.08 .42 .1 .78Q.12 1.05 .59 .91L1 .7",G:"M.88 .26Q.95 -.05 .57 .09Q.13 .27 .10 .70Q.21 1 .64 .86L.88 .55L.51 .59",H:"M.02 .96Q.29 .68 .55 .04 M.42 .6L.78 .55 M.96 .05Q.62 .65 .64 .91L1 .77",I:"M.11 .18Q.39 -.01 .8 .10L.58 .35Q.35 1 .11 .96Q.57 .99 .91 .78",J:"M.09 .18Q.45 -.02 .92 .10Q.67 .14 .61 .68Q.44 1.11 .04 .89Q-.03 .74 .24 .65",L:"M.12 .94Q.40 .60 .56 .15Q.77 -.11 .8 .16Q.71 .41 .32 .68 M.12 .94Q.48 .75 .77 .91Q.88 .98 1 .82",M:"M.03 .96L.4 .03Q.51 .39 .48 .76L.89 .06L.79 .94L1 .74",N:"M.03 .96L.41 .05Q.51 .1 .53 .69Q.58 1.03 .75 .87Q.79 .51 .98 .04",O:"M.67 .07Q.26 .05 .10 .48Q-.04 1 .46 .97Q.89 .92 .96 .46Q.94 .08 .67 .07Q.52 .15 .69 .29",P:"M.03 .96Q.43 .56 .62 .09 M.17 .23Q.63 -.02 .93 .17Q1 .51 .45 .56",S:"M.88 .28Q.97 -.05 .58 .1Q.23 .22 .45 .42Q.77 .57 .72 .72Q.62 1.08 .14 .96Q-.07 .82 .24 .65",T:"M.04 .22Q.53 -.06 .98 .15 M.61 .12Q.45 .54 .25 .92L.83 .76",W:"M.14 .15Q.15 .61 .13 .91Q.26 1 .49 .22Q.43 .86 .57 .96Q.69 .94 .99 .06"};function Gs(e,t={},n){let i=document.createElementNS(zS,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n!==void 0&&(i.textContent=n),i}function WS(e,t,n,i){Yh.font=`${n}px ${Nv}`;let s=o=>Yh.measureText(o).width+(i?i*Array.from(o).length:0),r=[];for(let o of e.split(`
`)){let a="",l=o.match(/\s+|[\p{Script=Han}][，。！？；、：…）》」』】,.!?;:]*|[^\s\p{Script=Han}]+/gu)??[];for(let c of l){a&&s(a+c)>t&&c.trim()&&(r.push(a.trimEnd()),a="");for(let h of s(c)>t?Uv(c):[c])a&&s(a+h)>t&&(r.push(a.trimEnd()),a=""),(a||h.trim())&&(a+=h)}r.push(a.trimEnd())}return r}function XS(e,t){let n=t?.[e];if(n)return n.map(r=>r.map(([o,a],l)=>`${l?"L":"M"}${(o/1024).toFixed(3)} ${((900-a)/1024).toFixed(3)}`).join(" "));let i=e.normalize("NFD")[0],s=HS[i]||GS[i?.toLowerCase()];return s?s.split(" M").map((r,o)=>o?`M${r}`:r):["M.05 .22Q.3 .26 .86 .23","M.12 .64Q.42 .61 .94 .69","M.35 .24L.50 .89"]}var Dv=e=>Fv.test(e)?255:tp.test(e)?155:/^\s+$/u.test(e)?32:71,qS=0,$h=class{constructor(t){this.viewport=t.querySelector(".letter-scroll"),this.container=t.querySelector(".ink"),this.accessible=t.querySelector(".letter-text"),this.quill=t.querySelector(".ink-quill"),this.id=++qS,this.elapsed=1/0,this.scrollTop=0,this.lines=[],new ResizeObserver(()=>this.layout()).observe(this.viewport),this.viewport.addEventListener("scroll",()=>{this.scrollTop=this.viewport.scrollTop,this.tip&&this.elapsed!==1/0&&this.placeQuill()},{passive:!0})}update(t,n){this.content=t,this.medians=n,this.accessible.textContent=t.map(({text:i})=>i).join(`
`),this.layout(!0)}layout(t=!1){let n=this.viewport.clientWidth-3;if(!this.content||n<100)return;if(this.viewportHeight=this.viewport.clientHeight,!t&&n===this.width){this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.setElapsed(this.elapsed);return}this.width=n,this.lines=[],this.container.replaceChildren(),this.current=null;let i=Gs("svg",{width:n,"aria-hidden":"true"}),s=Gs("defs");i.append(s);let r=Gs("g");i.append(r),this.container.append(i);let o=(h,f,u)=>{let d=f==="title",g=tp.test(h),_=d?'"Cormorant", Georgia, serif':Nv,m=.055,p=Math.min(g?39:40,n*.14)+(f==="from"?2:0);if(d){Yh.font=`57px ${_}`;let C=Yh.measureText(h);p=57*Math.min(1,(n-22)/(Math.max(C.width,C.actualBoundingBoxRight)+57*m*h.length))}p*=u;let y=d?p*m:g?p*-.085:0,T=Math.round(p*(d?1.24:g?1.32:1.25));return{title:d,family:_,size:p,height:T,spacing:y,lines:d?[h]:WS(h,n-16,p,y)}},a=1;for(;a>.5;a*=.94){let h=8;for(let{text:f,role:u}of this.content){if(!f)continue;let{title:d,height:g,lines:_}=o(f,u,a);u==="from"&&(h+=11*a);for(let m of _)h+=m?g:g*.65;d&&(h+=7*a),u==="to"&&(h+=6*a)}if(h<=this.viewportHeight)break}let l=0,c=0;for(let{text:h,role:f}of this.content){if(!h)continue;let{title:u,family:d,size:g,height:_,spacing:m,lines:p}=o(h,f,a);f==="from"&&(l+=11*a);for(let y of p){if(!y){l+=_*.65,c+=225;continue}let T=`ink-${this.id}-${this.lines.length}`,w=Gs("mask",{id:T,x:0,y:l-5,width:n,height:_+15,maskUnits:"userSpaceOnUse"}),C=Gs("rect",{x:0,y:l-5,width:0,height:_+15,fill:"white"}),S=Gs("g",{fill:"none",stroke:"white","stroke-linecap":"round","stroke-linejoin":"round"});w.append(C,S),s.append(w);let R=l+g*.9,x=Gs("text",{x:8,y:R,"font-family":d,"font-size":g,"letter-spacing":m,class:`ink-${f}`,mask:`url(#${T})`,"xml:space":"preserve"},y);r.append(x);let b=[],W=0;for(let E of Uv(y)){let O=x.getNumberOfChars(),N=x.getStartPositionOfChar(Math.min(W,O-1))?.x??8,G=x.getEndPositionOfChar(Math.min(W+E.length-1,O-1))?.x??N+g*.55;b.push({glyph:E,offset:W,start:N,end:G,from:c,duration:Dv(E)}),c+=Dv(E),W+=E.length}this.lines.push({label:x,completed:C,animated:S,letters:b,y:l,size:g,baseline:R,height:_,end:c,visible:-1}),l+=_,c+=140}u&&(l+=7*a),f==="to"&&(l+=6*a)}i.setAttribute("height",Math.max(18,l+8)),this.maxScroll=this.viewport.scrollHeight-this.viewportHeight,this.scrollTop=this.viewport.scrollTop,this.total=c,this.setElapsed(this.elapsed)}prepareGlyph(t,n){if(t.animated.replaceChildren(),this.current=n,this.paths=[],this.length=0,!n.glyph.trim())return;let i=tp.test(n.glyph),s=Math.max(3,n.end-n.start),r=n.start-(i?0:t.size*.1),o=s+(i?0:t.size*.24),a=t.baseline-t.size*(i?.88:.74),l=t.size*(i?1:.8);this.strokeBox={x:r,top:a,width:o,height:l};let c=XS(n.glyph,this.medians);Fv.test(n.glyph)&&(c=["M.27 .71Q.68 .68 .64 .94"]);for(let h of c){let f=Gs("path",{d:h,transform:`translate(${r} ${a}) scale(${o} ${l})`,"stroke-width":i?.22:.31,visibility:"hidden"});t.animated.append(f);let u=Math.max(.01,f.getTotalLength());f.setAttribute("stroke-dasharray",`${u} ${u+.02}`),this.paths.push({path:f,length:u}),this.length+=u}}setElapsed(t){this.elapsed=t;let n;for(let d of this.lines){if(t>=d.end){d.visible!==d.letters.length&&(d.completed.setAttribute("width",this.width),d.animated.replaceChildren(),d.visible=d.letters.length);continue}let g=d.letters.findIndex(p=>t<p.from+p.duration),_=d.letters[g];if(!_)continue;let m=t>=_.from?g:-1;m!==d.visible&&(d.completed.setAttribute("width",m>0?_.start+d.size*.035:0),d.animated.replaceChildren(),d.visible=m),m>=0&&!n&&(n={line:d,letter:_})}if(!n)return;let{line:i,letter:s}=n;this.current!==s&&this.prepareGlyph(i,s);let r=this.length*Math.min(1,(t-s.from)/s.duration*1.08),o;for(let{path:d,length:g}of this.paths)d.setAttribute("visibility",r>.001?"visible":"hidden"),d.setAttribute("stroke-dashoffset",Math.max(0,g-r)),r>0&&(o={path:d,distance:Math.min(g,r)}),r-=g;if(!o)return;let a=o.path.getPointAtLength(o.distance),{x:l,top:c,width:h,height:f}=this.strokeBox;this.tip||this.quill.classList.add("is-writing"),this.tip={x:l+a.x*h,y:c+a.y*f};let u=Math.min(this.maxScroll,Math.ceil(i.y+i.height-this.viewportHeight+10));u>this.scrollTop&&(this.scrollTop=u,this.viewport.scrollTop=u),this.placeQuill()}placeQuill(){this.quill.style.transform=`translate3d(${this.tip.x}px, ${this.tip.y-this.scrollTop}px, 0)`}parkQuill(){this.tip=void 0,this.quill.classList.remove("is-writing")}start(){this.current=null,this.parkQuill(),this.scrollTop=0,this.viewport.scrollTop=0,this.setElapsed(0)}finish(){this.setElapsed(1/0),this.parkQuill()}};var YS={meteor:'<path d="m8 13 10-10m-6 11 8-8m-9 5 4-7"/><circle cx="6" cy="16" r="2.3"/>',sparkle:'<path d="M12 1.5c.8 6.9 3.5 9.6 10.5 10.5-7 .8-9.7 3.5-10.5 10.5C11.1 15.5 8.4 12.8 1.5 12 8.4 11.1 11.1 8.4 12 1.5Z"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.2" cy="9.2" r="1.4"/><path d="m21 16-5.8-5.6L6 20"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',snow:'<path d="M12 2v20M3.4 7l17.2 10m0-10L3.4 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',moon:'<path d="M20.5 14.8A8.8 8.8 0 0 1 9.1 3.4a8.9 8.9 0 1 0 11.4 11.4Z"/><path d="M17.5 3v5M15 5.5h5"/>',cabin:'<path d="m3 11 9-7 9 7M5 10v10h14V10m-9 10v-6h4v6m2-14V3h3v5"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 6v4"/>',hand:'<path d="M8 13V6.5a1.4 1.4 0 0 1 2.8 0V11 4.5a1.4 1.4 0 1 1 2.8 0V11 6a1.4 1.4 0 1 1 2.8 0v5-3a1.4 1.4 0 1 1 2.8 0v6c0 4-2.1 6.6-5.6 6.6h-1.5c-2.6 0-4-1.9-6.7-6.3a1.5 1.5 0 0 1 2.5-1.5l1.1 1.7"/>',heart:'<path d="M20.5 5.6a4.8 4.8 0 0 0-6.8 0L12 7.2l-1.7-1.6a4.8 4.8 0 0 0-6.8 6.8L12 21l8.5-8.6a4.8 4.8 0 0 0 0-6.8Z"/>',tree:'<path d="m12 2-5 6h2l-5 6h3l-4 5h18l-4-5h3l-5-6h2l-5-6Zm0 17v3"/>',burst:'<path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.8 4.8l3.5 3.5m7.4 7.4 3.5 3.5m0-14.4-3.5 3.5m-7.4 7.4-3.5 3.5"/><circle cx="12" cy="12" r="2"/>',replay:'<path d="M4 10a8 8 0 1 1 1.3 6M4 4v6h6"/>',edit:'<path d="m13.5 6.5 4 4M3 21l4.8-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21Z"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 0 1 5.6 0c0 2-2.8 2.3-2.8 4m0 3h.01"/>',refresh:'<path d="M20 12a8 8 0 1 1-3-6m3-3v6h-6"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',play:'<path d="m9 5 11 7-11 7Z"/>',pause:'<path d="M9 5v14m6-14v14"/>',volume:'<path d="M4 9v6h4l4 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>'};function Hi(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${YS[e]}</svg>`}var Ov=780,Bv={star:["Star","\u7ECF\u5178\u661F\u661F","sparkle"],heart:["Heart topper","\u7231\u5FC3\u6811\u9876","heart"],snowflake:["Snowflake","\u96EA\u82B1","snow"],custom:["My shape","\u81EA\u5B9A\u4E49\u5F62\u72B6","image"]};function ep(e){return e.map(t=>`<option value="${t}" data-text="${t}"></option>`).join("")}function li(e,t,n=e){return`<button class="round-action" type="button" id="${e}" data-label="${n}">${Hi(t)}</button>`}function $S(e){return`
    <div class="gift-backdrop" aria-hidden="true"><span class="shooting-star"></span></div>
    <header class="gift-header">
      <div class="brand">${Hi("sparkle")}<span>Everlight</span></div>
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
          ${li("stop-camera","close","stop")}
        </div>
        <div class="gift-dock" id="gift-dock">
          <div class="dock-settings" id="dock-settings" hidden>
            <label data-label="color">${Hi("sparkle")}
              <select id="gift-palette" data-label="color">${ep([...Object.keys(ko),"custom"])}</select>
            </label>
            <span id="gift-colors" class="swatches" hidden>
              <input type="color" id="gift-low" data-label="low" />
              <input type="color" id="gift-high" data-label="high" />
            </span>
            <label data-label="background">${Hi("moon")}
              <select id="gift-background" data-label="background">${ep([...Object.keys(Cr),"custom"])}</select>
            </label>
            <label data-label="music">${Hi("volume")}
              <select id="gift-track" data-label="music">${ep([...Object.keys(Oo),"custom"])}</select>
            </label>
            <label data-label="ink">${Hi("sparkle")}
              <select id="gift-ink" data-label="ink">${Object.keys(Xs).map(t=>`<option value="${t}"></option>`).join("")}<option value="custom" data-text="custom"></option></select>
              <input type="color" id="gift-ink-color" data-label="ink" />
            </label>
            <label data-label="topper">${Hi("sparkle")}
              <select id="gift-topper" data-label="topper">${Object.keys(Bv).map(t=>`<option value="${t}"></option>`).join("")}</select>
            </label>
          </div>
          <button type="button" class="swipe-hint" id="swipe-hint" data-text="swipeUp" aria-controls="gift-letter" hidden></button>
          <div class="dock-actions">
            ${li("dock-toggle","sliders","settings")}
            ${li("play-audio","play","play")}
            ${li("gesture-toggle","hand","camera")}
            ${li("meteor-toggle","meteor","meteor")}
            ${li("shape-heart","heart","heart")}
            ${li("shape-burst","burst","burst")}
            ${li("view-reset","refresh","reset")}
            ${li("replay-show","replay","replay")}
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
      <div class="credit-ornament" aria-hidden="true">${Hi("sparkle")}</div>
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
        ${li("memory-previous","left","previous")}
        <output id="memory-counter"></output>
        ${li("memory-next","right","next")}
        ${li("memory-close","close","close")}
      </div>
    </dialog>
    <audio id="gift-audio" preload="none" loop></audio>`}function kv(e,t,n,i={}){let s=!!i.creator,r=!s&&matchMedia("(pointer: coarse) and (max-width: 900px)").matches;e.classList.add("everlight"),e.dataset.device=r?"phone":"desktop",r&&(e.dataset.card="hidden"),e.dataset.view=s?"studio":"gift",e.dataset.phase=s?"complete":"credit",e.innerHTML=$S(s);let o=P=>e.querySelector(`#${P}`),a=o("gift-stage"),l=e.querySelector(".gift-backdrop"),c=new $h(o("gift-letter")),h=o("memory-dialog"),f=o("gesture-dialog");n.offline&&location.protocol==="file:"&&(f.querySelector('[data-text="cameraFile"]').hidden=!1,f.querySelector('[data-text="cameraNote"]').hidden=!0,f.querySelector('[data-text="cameraPoses"]').hidden=!0,o("start-camera").hidden=!0),(r||i.hosted)&&(o("gesture-toggle").hidden=!0);let u=o("gift-orbs"),d=o("gift-audio"),g=o("dock-settings"),_=o("swipe-hint"),m=matchMedia("(prefers-reduced-motion: reduce)").matches,p=o("meteor-toggle"),y=e.querySelector(".shooting-star"),T=!m,w,C,S=Rr(t),R={...i.custom},x=i.medians,b,W,E,O,N="tree",G=[],H=-1,k=null,z=0,it=0,K=0,ft,pt=P=>P==="topper"?S.language==="zh"?"\u6811\u9876\u88C5\u9970":"Tree topper":Bo(S.language,P);function mt(P,tt){let Ut=pt(tt);P.dataset.label=tt,P.setAttribute("aria-label",Ut),P.closest(".dock-actions")?P.dataset.tooltip=Ut:P.tagName!=="LABEL"&&(P.title=Ut)}function Gt(){clearTimeout(w),C?.cancel()}function ue(){Gt(),p.setAttribute("aria-pressed",String(T)),!(!T||document.hidden)&&(w=setTimeout(()=>{ue();let P=14+Math.random()*42,tt=Math.random()<.5?P:180-P,Ut=22+Math.random()*20,te=Math.cos(tt*Math.PI/180)*Ut,Me=Math.sin(tt*Math.PI/180)*Ut,wn=tt+180;y.style.left=`${8+Math.random()*84}%`,y.style.top=`${4+Math.random()*42}%`,y.style.width=`${70+Math.random()*150}px`,C=y.animate([{transform:`translate3d(0, 0, 0) rotate(${wn}deg)`,opacity:0},{opacity:.72,offset:.22},{opacity:.5,offset:.6},{transform:`translate3d(${te}vw, ${Me}vw, 0) rotate(${wn}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:"cubic-bezier(.3, .1, .5, 1)"})},2e3))}p.addEventListener("click",()=>{T=!T,ue()}),document.addEventListener("visibilitychange",ue),window.addEventListener("pagehide",Gt),window.addEventListener("pageshow",ue),ue();function fe(){document.documentElement.lang=S.language==="zh"?"zh-CN":"en",e.querySelectorAll("[data-text]").forEach(tt=>{tt.textContent=pt(tt.dataset.text)}),e.querySelectorAll("[data-label]").forEach(tt=>mt(tt,tt.dataset.label));for(let tt of u.children)tt.setAttribute("aria-label",dt(Number(tt.dataset.index)));let P={gold:"inkGold",rose:"inkRose",ice:"inkIce",champagne:"champagne"};for(let tt of o("gift-ink").options)P[tt.value]&&(tt.textContent=pt(P[tt.value]));r&&(o("credit-open").textContent=pt("tapGift"));for(let tt of o("gift-topper").options)tt.textContent=Bv[tt.value][S.language==="zh"?1:0];le(),s||(document.title=S.language==="zh"?"Everlight \xB7 \u5723\u8BDE\u6765\u4FE1":"Everlight \xB7 A Christmas letter")}let $;function st(){c.update(dp(S),x),O==="awaiting-letter"?c.start():E===void 0&&c.finish()}async function ot(P){let tt=++z,Ut=await(P==="custom"?R.background:n.url(Cr[P]));tt===z&&(e.dataset.background=P,Ut&&l.style.setProperty("--scenery",`url("${Ut}")`),b?.setBackground(P))}async function zt(P,tt=!1){let Ut=++K,te=await(P==="custom"?R.music:n.url(Oo[P]));if(!(Ut!==K||!te)){if(d.getAttribute("src")!==te&&(d.src=te),!tt)return!1;try{return await d.play(),!0}catch(Me){return Me.name!=="NotAllowedError"&&Kt("muteError"),!1}}}let Dt;async function Nt(){cancelAnimationFrame(Dt),d.volume=0;let P=await zt(S.track,!0),tt=performance.now(),Ut=te=>{d.volume=Math.max(0,Math.min(1,(te-tt)/2e3)),d.volume<1&&(Dt=requestAnimationFrame(Ut))};return P?Dt=requestAnimationFrame(Ut):d.volume=1,P}let Le=!1;async function jt(){if(await Nt()||m){J();return}J(),Le=!0,e.dataset.gate="waiting",o("credit-open").hidden=!1;let P=tt=>{tt.type==="keydown"&&["Shift","Control","Alt","Meta"].includes(tt.key)||(window.removeEventListener("pointerdown",P,!0),window.removeEventListener("keydown",P,!0),Le=!1,delete e.dataset.gate,o("credit-open").hidden=!0,Nt(),J())};window.addEventListener("pointerdown",P,!0),window.addEventListener("keydown",P,!0)}function Kt(P){let tt=o("input-status");tt.textContent=P?pt(P):"",tt.hidden=!P}function le(){let P=o("play-audio"),tt=d.paused?"play":"pause";P.innerHTML=Hi(tt),P.toggleAttribute("data-playing",!d.paused),mt(P,tt)}function qt(){e.style.setProperty("--ink",S.ink),o("gift-ink").value=Object.keys(Xs).find(P=>Xs[P]===S.ink)??"custom",o("gift-ink-color").value=S.ink}function Se(){qt(),o("gift-palette").value=S.palette,o("gift-low").value=S.colors[0],o("gift-high").value=S.colors[1],o("gift-colors").hidden=S.palette!=="custom";for(let[P,tt,Ut]of[["gift-background","background",S.background],["gift-track","music",S.track],["gift-topper","shape",S.topper]]){let te=o(P);te.querySelector('option[value="custom"]').hidden=tt==="shape"?!S.shape.length&&!R.shape?.length:!R[tt],te.value=Ut}}let I=S.shape,we=()=>R.shape?.length?R.shape:I;function Qt(P){S=Rr({...S,...P,shape:we()}),Se(),i.onSettings?.(S)}function pe(){m||E!==void 0||O==="awaiting-letter"||($=void 0,c.start(),E=performance.now()-Za-Ov,wt("writing"))}function _t(P){let tt=N==="cloud"&&P==="tree";N=P,tt&&pe(),e.dataset.shape=P,b?.setState(P),u.inert=P==="tree",o("shape-heart").setAttribute("aria-pressed",String(P==="heart")),o("shape-burst").setAttribute("aria-pressed",String(P==="cloud"));let Ut=P==="cloud"?"gather":"burst";mt(o("shape-burst"),Ut),rt(),A(null)}function A(P){k!==P&&(k?.classList.remove("targeted"),k=P,k?.classList.add("targeted"))}let v=new ua(A),D=new zl({onPose(P){if(!f.open){if(h.open){P==="fist"&&h.close();return}P==="palm"&&N==="cloud"&&k?Vt(Number(k.dataset.index)):P==="palm"?gt("cloud"):P==="fist"?gt("tree"):P==="peace"&&gt("heart")}},onOrbit(P,tt){b?.orbitBy(P,tt)},onScale(P){b?.scaleBy(P)},onLost(){v.reset(),A(null)}});function Z(P){if(P==="ready"){e.dataset.camera="ready",o("gesture-status").textContent=pt("ready");return}Q(),Kt(P)}function Q(){W?.stop(),W=void 0,e.dataset.camera="off",o("gesture-preview").hidden=!0,o("gesture-toggle").setAttribute("aria-pressed","false"),o("gesture-cursor").hidden=!0,D.lose()}function Y(){Q(),Kt(),o("gesture-preview").hidden=!1,o("gesture-status").textContent=pt("starting"),o("gesture-toggle").setAttribute("aria-pressed","true"),e.dataset.camera="starting",W=new kl(o("gesture-video"),async()=>{let[P,tt,Ut,te]=await Promise.all([n.url(n.offline?No.worker:cp),n.url(No.loader),n.url(No.wasm),n.url(No.model)]);return{worker:P,settings:{loader:tt,wasm:Ut,model:te}}},Z,(P,tt)=>D.receive(P,tt,N==="cloud",h.open)),W.start()}function bt(P,tt){if(!W||!b)return;let Ut=D.frame(P,tt),te=o("gesture-cursor");if(te.hidden=!Ut||N!=="cloud"||h.open,te.hidden){v.reset();return}let Me=Ut.x*b.width,wn=Ut.y*b.height;te.style.transform=`translate(${Me}px, ${wn}px)`;let rn=b.findOrb(Me,wn);v.update(rn??null,P)}function rt(){_.hidden=!r||e.dataset.card!=="hidden"||N!=="tree"||!["awaiting-letter","letter-in","writing","complete"].includes(O)}function Ct(P){e.dataset.card=P?"shown":"hidden",P&&O==="awaiting-letter"&&(E=performance.now()-Za,wt("letter-in")),rt()}function wt(P){O!==P&&(O=P,e.dataset.phase=P,o("show-credit").hidden=P!=="credit"&&P!=="dissolve",o("skip-show").hidden=P==="complete"||P==="awaiting-letter",rt(),P==="complete"&&($=void 0,c.finish(),o("letter-scroll").scrollTop=0))}function J(){if(Kt(),_t("tree"),m){nt();return}E=performance.now(),b?.replay(E),$=void 0,c.start(),wt("credit")}function nt(){E=void 0,b?.skip(),wt("complete")}function xt(P){let tt=Math.min(.05,(P-(ft??P))/1e3);if(ft=P,Le&&E!==void 0&&(E=P,b&&(b.showStart=P)),E!==void 0&&!document.hidden){let Ut=P-E;if(Ut<$a-200)wt("credit");else if(Ut<$a+100)wt("dissolve");else if(Ut<Za)wt("climb");else if(r&&e.dataset.card==="hidden"&&!["letter-in","writing"].includes(O))E=void 0,wt("awaiting-letter");else if(Ut<Za+Ov)wt("letter-in");else{wt("writing"),$??=P;let te=P-$;c.setElapsed(te),te>=(c.total??2e3)&&nt()}}bt(P,tt),requestAnimationFrame(xt)}function gt(P){(E!==void 0||O==="awaiting-letter")&&nt(),_t(P)}let dt=P=>`${pt("photo")} ${P+1}`;function Vt(P){if(!G[P])return;H=P;let tt=o("memory-image");tt.src=G[P],tt.alt=dt(P),o("memory-counter").value=`${P+1} / ${G.length}`,o("memory-previous").hidden=o("memory-next").hidden=G.length<2,h.open||h.showModal()}async function L(P){let tt=++it,Ut=(await Promise.all(P.map(Me=>typeof Me=="object"?Me.url:n.url(Me)))).filter(Boolean);if(tt!==it)return;G=Ut;let te=G.map((Me,wn)=>{let rn=document.createElement("button");rn.type="button",rn.className="memory-orb",rn.dataset.index=wn,rn.setAttribute("aria-label",dt(wn));let Hs=new Image;return Hs.src=Me,Hs.alt="",rn.append(Hs),rn.addEventListener("click",()=>Vt(wn)),rn});u.replaceChildren(...te),b?.setOrbs(te)}function at(P,tt,Ut={}){let te=S,Me=R;R={...R,...Ut},S=Rr(P),S.shape.length&&(I=S.shape),te.language!==S.language&&fe(),(te.topper!==S.topper||S.topper==="custom"&&Me.shape!==R.shape)&&b?.setTopper(S.topper,we()),b?.setColors(S.colors),Se(),st(),(te.background!==S.background||Me.background!==R.background)&&ot(S.background),(te.track!==S.track||Me.music!==R.music)&&d.hasAttribute("src")&&zt(S.track,!d.paused),tt&&L(tt)}o("gift-palette").addEventListener("change",P=>{let tt=P.target.value,Ut=ko[tt]??S.colors;Qt({palette:tt,colors:Ut}),b?.setColors(Ut)});for(let P of["gift-low","gift-high"])o(P).addEventListener("input",()=>{let tt=[o("gift-low").value,o("gift-high").value];Qt({colors:tt,palette:"custom"}),b?.setColors(tt)});o("gift-ink").addEventListener("change",P=>{Xs[P.target.value]?Qt({ink:Xs[P.target.value]}):o("gift-ink-color").click()}),o("gift-ink-color").addEventListener("input",P=>Qt({ink:P.target.value})),o("gift-background").addEventListener("change",P=>{Qt({background:P.target.value}),ot(S.background)}),o("gift-track").addEventListener("change",P=>{Qt({track:P.target.value}),zt(S.track,!d.paused)}),o("gift-topper").addEventListener("change",P=>{Qt({topper:P.target.value}),b?.setTopper(S.topper,we())}),o("dock-toggle").setAttribute("aria-expanded","false"),o("dock-toggle").setAttribute("aria-controls","dock-settings"),o("dock-toggle").addEventListener("click",()=>{g.hidden=!g.hidden,o("dock-toggle").setAttribute("aria-expanded",String(!g.hidden))}),o("play-audio").addEventListener("click",()=>{Kt(),d.paused?zt(S.track,!0):d.pause()}),d.addEventListener("play",le),d.addEventListener("pause",le),d.addEventListener("error",()=>Kt("muteError")),o("skip-show").addEventListener("click",nt),o("replay-show").addEventListener("click",J),o("shape-heart").addEventListener("click",()=>gt(N==="heart"?"tree":"heart")),o("shape-burst").addEventListener("click",()=>gt(N==="cloud"?"tree":"cloud")),o("view-reset").addEventListener("click",()=>b?.resetView()),o("gesture-toggle").addEventListener("click",()=>W?Q():f.showModal()),o("start-camera").addEventListener("click",()=>{f.close(),Y()}),o("stop-camera").addEventListener("click",Q),e.querySelector('[data-close="gesture-dialog"]').addEventListener("click",()=>f.close()),o("memory-close").addEventListener("click",()=>h.close()),o("memory-previous").addEventListener("click",()=>Vt((H+G.length-1)%G.length)),o("memory-next").addEventListener("click",()=>Vt((H+1)%G.length)),h.addEventListener("click",P=>{P.target===h&&h.close()}),h.addEventListener("keydown",P=>{P.key==="ArrowLeft"&&o("memory-previous").click(),P.key==="ArrowRight"&&o("memory-next").click()}),h.addEventListener("close",()=>A(null));let et=o("gift-world"),lt=new Map,j,q,yt=-1/0,kt=()=>{let[P,tt]=[...lt.values()];return Math.hypot(P.x-tt.x,P.y-tt.y)};et.addEventListener("pointerdown",P=>{W||P.button!==0||(et.setPointerCapture(P.pointerId),lt.set(P.pointerId,{x:P.clientX,y:P.clientY,x0:P.clientX,y0:P.clientY,t0:P.timeStamp}),j=lt.size===2?kt():void 0)}),et.addEventListener("pointermove",P=>{if(!b||W)return;let tt=lt.get(P.pointerId);if(!tt){b.pointer=(P.offsetX/a.clientWidth-.5)*2;return}let[Ut,te]=[P.clientX-tt.x,P.clientY-tt.y];if(tt.x=P.clientX,tt.y=P.clientY,lt.size===2&&j){let Me=kt();b.zoomBy(-Math.log(Me/j)/85e-5),j=Me}else lt.size===1&&(r?Math.abs(tt.x-tt.x0)>Math.abs(tt.y-tt.y0)&&b.orbitBy(Ut/a.clientWidth,0):b.orbitBy(Ut/a.clientWidth,te/a.clientHeight))});let me=P=>{let tt=lt.get(P.pointerId);if(!tt||(lt.delete(P.pointerId),j=void 0,P.type!=="pointerup"||P.pointerType!=="touch"||lt.size))return;let Ut=Math.hypot(P.clientX-tt.x0,P.clientY-tt.y0);P.timeStamp-tt.t0<280&&Ut<14&&(q&&P.timeStamp-q.t<340&&Math.hypot(P.clientX-q.x,P.clientY-q.y)<40?(q=void 0,yt=P.timeStamp,gt(N==="cloud"?"tree":"cloud")):q={t:P.timeStamp,x:P.clientX,y:P.clientY})};for(let P of["pointerup","pointercancel","lostpointercapture"])et.addEventListener(P,me);if(r){let P;_.addEventListener("click",()=>Ct(!0)),e.addEventListener("touchstart",tt=>{P=tt.touches.length===1?{x:tt.touches[0].clientX,y:tt.touches[0].clientY,t:tt.timeStamp}:void 0},{passive:!0}),e.addEventListener("touchend",tt=>{let Ut=tt.changedTouches[0];if(!P||!Ut||tt.touches.length)return;let te=Ut.clientX-P.x,Me=Ut.clientY-P.y,wn=tt.timeStamp-P.t>900;P=void 0,!(wn||Math.abs(Me)<56||Math.abs(Me)<Math.abs(te)*1.6)&&(["credit","dissolve","climb"].includes(O)||h.open||Ct(Me<0))},{passive:!0})}a.addEventListener("wheel",P=>{!b||P.ctrlKey||P.target.closest(".gift-dock")||(P.preventDefault(),b.zoomBy(P.deltaY*(P.deltaMode?18:1)))},{passive:!1}),a.addEventListener("dblclick",P=>{P.timeStamp-yt<800||!W&&!P.target.closest("button, .gift-dock")&&gt(N==="cloud"?"tree":"cloud")}),et.addEventListener("contextmenu",P=>{W||(P.preventDefault(),gt(N==="heart"?"tree":"heart"))}),window.addEventListener("pagehide",Q);function se(P){e.dataset.view=P?"preview":"studio",o("leave-preview").hidden=!P,P?jt():(nt(),Q(),_t("tree"),d.pause())}o("leave-preview")?.addEventListener("click",()=>se(!1)),fe(),Se(),st(),_t("tree"),ot(S.background),L(S.photos),s||jt();let ci=hp(n).then(()=>st());return requestAnimationFrame(xt),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{b=new qh(a,et,{...i.performance,phone:r}),b.setTopper(S.topper,we()),b.setColors(S.colors,!0),b.setBackground(S.background),b.setState(N),b.setOrbs([...u.children]),E!==void 0&&b.replay(E),i.profile&&i.profile(b)}catch(P){console.warn(P),o("stage-error").hidden=!1}})),{preview:se,setData:at,setMedians(P){x=P,st()},fontsReady:ci,get data(){return S}}}var ds=window.everlightGift;delete window.everlightGift;var zv=window.everlightStrokeMedians;delete window.everlightStrokeMedians;var Vv=document.getElementById("app");if(ds?.card&&ds.folderPaths&&zv&&document.getElementById("gift-css").sheet&&Object.values(Zh).every(e=>ds.fonts?.[e])){let e=up(ds.fonts,ds.folderPaths),t=Rr(ds.card),n=ds.folderPaths["custom-background"]?e.url("custom-background"):void 0,i=ds.folderPaths["custom-music"]?e.url("custom-music"):void 0;kv(Vv,t,e,{custom:{background:n,music:i},medians:zv,autoplay:!0,hosted:!!ds.hosted}),Vv.setAttribute("data-gift-ready","");let s=t.background==="custom"?n:e.url(Cr[t.background]);for(let r of[s,...t.photos.map(o=>e.url(o))])Promise.resolve(r).then(o=>{let a=new Image;a.onerror=()=>window.dispatchEvent(new Event("everlight:incomplete")),a.src=o});if(location.protocol==="http:"&&location.hostname==="127.0.0.1"){let r=()=>fetch("./_keepalive",{method:"HEAD",cache:"no-store"}).catch(()=>{}),o,a=()=>{clearInterval(o),r(),o=setInterval(r,25e3)};window.addEventListener("pageshow",a),window.addEventListener("pagehide",()=>clearInterval(o)),document.addEventListener("visibilitychange",()=>{document.hidden||r()}),a()}}})();
